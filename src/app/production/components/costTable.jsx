"use client";

import React, { useMemo, useState } from "react";
import {
  Table,
  Typography,
  ConfigProvider,
  theme as antdTheme,
  DatePicker,
  Select,
  Pagination,
  Button,
  Row,
  Col,
  Card,
  Grid,
  Divider,
} from "antd";
import dayjs from "dayjs";
import { useLanguage } from "@/provider/home/provider";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const { defaultAlgorithm, darkAlgorithm } = antdTheme;
const { useBreakpoint } = Grid;

/* Mock Data */
const productionDetails = Array.from({ length: 120 }).map((_, i) => ({
  product: `Product ${String.fromCharCode(65 + (i % 26))}`,
  date: `2025-10-${String((i % 28) + 1).padStart(2, "0")}`,
  productionTime: Math.floor(Math.random() * 10) + 1,
  rawMaterialUsed: Math.floor(Math.random() * 20) + 5,
  energyCost: Math.floor(Math.random() * 50) + 20,
  materialCost: Math.floor(Math.random() * 100) + 40,
  laborCost: Math.floor(Math.random() * 80) + 30,
}));

const calculateTotalCost = (item) =>
  item.materialCost + item.laborCost + item.energyCost;

export default function ProductionDetailTable() {
  const { darkmode, t } = useLanguage();
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  /* Filters */
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dateRange, setDateRange] = useState(null);
  const [searchText, setSearchText] = useState("");

  /* Pagination */
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  /* Product suggestions */
  const productOptions = useMemo(() => {
    const uniqueProducts = [...new Set(productionDetails.map(p => p.product))];
    return uniqueProducts
      .filter(p => p.toLowerCase().includes(searchText.toLowerCase()))
      .slice(0, 10);
  }, [searchText]);

  /* Filtered Data */
  const filteredData = useMemo(() => {
    return productionDetails.filter((item) => {
      const matchProduct = selectedProduct
        ? item.product === selectedProduct
        : true;

      const matchDate =
        dateRange && dateRange.length === 2
          ? dayjs(item.date).isAfter(dateRange[0].startOf("day")) &&
            dayjs(item.date).isBefore(dateRange[1].endOf("day"))
          : true;

      return matchProduct && matchDate;
    });
  }, [selectedProduct, dateRange]);

  /* Paginated Data */
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  /* Table Columns (Desktop only) */
  const columns = [
    { title: t.product, dataIndex: "product", align: "center" },
    {
      title: t.date,
      dataIndex: "date",
      align: "center",
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
    },
    {
      title: t.productionTime,
      dataIndex: "productionTime",
      align: "center",
    },
    {
      title: t.rawMaterial,
      dataIndex: "rawMaterialUsed",
      align: "center",
    },
    {
      title: t.materialCost,
      dataIndex: "materialCost",
      align: "center",
    },
    {
      title: t.Produced_Qua,
      dataIndex: "laborCost",
      align: "center",
    },
    {
      title: t.totalCost,
      align: "center",
      render: (_, record) => (
        <Text strong className="text-blue-600">
          ${calculateTotalCost(record)}
        </Text>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: darkmode ? darkAlgorithm : defaultAlgorithm,
        token: { colorPrimary: "#2563eb", borderRadius: 12 },
      }}
    >
      <Title level={4} className="text-center mb-6">
          {t.reportTitle}
        </Title>

        {/* Filters */}
        <Row gutter={[12, 12]} className="mb-6">
          <Col xs={24} md={8}>
            <Select
              showSearch
              allowClear
              placeholder={t.selectProduct}
              filterOption={false}
              onSearch={setSearchText}
              onChange={(val) => {
                setSelectedProduct(val);
                setCurrentPage(1);
              }}
              className="w-full"
            >
              {productOptions.map((p) => (
                <Option key={p} value={p}>{p}</Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} md={10}>
            <RangePicker
              className="w-full"
              onChange={(val) => {
                setDateRange(val);
                setCurrentPage(1);
              }}
            />
          </Col>

          <Col xs={24} md={6}>
            <Button type="primary" block>
              {t.Print}
            </Button>
          </Col>
        </Row>

        {/* MOBILE: CARD VIEW */}
        {isMobile ? (
          <div className="space-y-4 flex flex-col gap-5">
            {paginatedData.map((item) => (
              <Card
                key={`${item.product}-${item.date}`}
                variant
                className=""
              >
                <div className="flex justify-between mb-2">
                  <Text strong>{item.product}</Text>
                  <Text type="secondary">{item.date}</Text>
                </div>
                <Divider></Divider>

            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
  <Text type="secondary" className="font-medium">
    {t.productionTime}
  </Text>
  <Text className="text-right">
    {item.productionTime}
  </Text>

  <Text type="secondary" className="font-medium">
    {t.rawMaterial}
  </Text>
  <Text className="text-right">
    {item.rawMaterialUsed}
  </Text>

  <Text type="secondary" className="font-medium">
    {t.materialCost}
  </Text>
  <Text className="text-right">
    ${item.materialCost}
  </Text>

  <Text type="secondary" className="font-medium">
    {t.Produced_Qua}
  </Text>
  <Text className="text-right">
    ${item.laborCost}
  </Text>

  {/* Divider */}
  <div className="col-span-2 border-t pt-2 mt-1 flex justify-between items-center">
    <Text strong className="text-base">
      {t.totalCost}
    </Text>
    <Text strong className="text-base text-blue-600">
      ${calculateTotalCost(item)}
    </Text>
  </div>
</div>

              </Card>
            ))}
          </div>
        ) : (
          /* DESKTOP: TABLE */
          <Table
            columns={columns}
            dataSource={paginatedData}
            rowKey={(r) => `${r.product}-${r.date}`}
            pagination={false}
            bordered
          />
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-6">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={filteredData.length}
            showSizeChanger
            onChange={(page, size) => {
              setCurrentPage(page);
              setPageSize(size);
            }}
          />
        </div>

    </ConfigProvider>
  );
}
