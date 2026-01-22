'use client';

import React, { useState } from 'react';
import {
  Table,
  Button,
  Space,
  Switch,
  Tag,
  Popconfirm,
  Input,
  Card,
  Typography,
  Grid,
  Divider,
} from 'antd';
import {
  EditOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useLanguage } from '@/provider/home/provider';
import EditInitialProduct from './edit_initial_product';
import AddNewProduct from './addinitialproduct';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

export default function ProductTable() {
  const { t, darkmode } = useLanguage();
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Cooking Oil',
      group: 'Food',
      stock: 120,
      unit: 'Liters',
      costPrice: '$1.80',
      sellingPrice: '$2.50',
      isActive: true,
      materials: [
        { name: 'Palm Oil', qty: '30kg' },
        { name: 'Bottle', qty: '120pcs' },
      ],
    },
    {
      id: 2,
      name: 'Flour',
      group: 'Food',
      stock: 50,
      unit: 'Kg',
      costPrice: '$0.50',
      sellingPrice: '$1.00',
      isActive: false,
      materials: [
        { name: 'Wheat', qty: '50kg' },
        { name: 'Bag', qty: '50pcs' },
      ],
    },
  ]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [addingProduct, setAddingProduct] = useState(false);

  /* -------------------- actions -------------------- */

  const toggleStatus = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isActive: !p.isActive } : p
      )
    );
  };

  const handleSave = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === updatedProduct.id ? updatedProduct : p
      )
    );
    setEditingProduct(null);
  };

  const handleAddNew = (newProduct) => {
    const nextId =
      products.length > 0
        ? Math.max(...products.map((p) => p.id)) + 1
        : 1;

    setProducts((prev) => [
      ...prev,
      { id: nextId, ...newProduct, isActive: true },
    ]);
    setAddingProduct(false);
  };

  /* -------------------- column search -------------------- */

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <Space direction="vertical" className="p-2">
        <Input
          placeholder={`${t.search} ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={confirm}
        />
        <Space>
          <Button type="primary" size="small" onClick={confirm}>
            {t.search}
          </Button>
          <Button size="small" onClick={clearFilters}>
            {t.reset}
          </Button>
        </Space>
      </Space>
    ),
    filterIcon: () => <SearchOutlined />,
    onFilter: (value, record) =>
      record[dataIndex]
        ?.toString()
        .toLowerCase()
        .includes(value.toLowerCase()),
  });

  /* -------------------- columns (desktop) -------------------- */

  const columns = [
    { title: 'ID', dataIndex: 'id', align: 'center' },
    {
      title: t.productName,
      dataIndex: 'name',
      align: 'center',
      ...getColumnSearchProps('name'),
    },
    {
      title: t.group,
      dataIndex: 'group',
      align: 'center',
    },
    { title: t.stock, dataIndex: 'stock', align: 'center' },
    { title: t.unit, dataIndex: 'unit', align: 'center' },
    { title: t.costPrice, dataIndex: 'costPrice', align: 'center' },
    { title: t.sellingPrice, dataIndex: 'sellingPrice', align: 'center' },
    {
      title: t.status,
      align: 'center',
      render: (_, record) => (
        <Tag color={record.isActive ? 'green' : 'red'}>
          {record.isActive ? t.active : t.Deactive}
        </Tag>
      ),
    },
    {
      title: t.actions,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Popconfirm
            title={record.isActive ? t.confirmDeactivate : t.confirmActivate}
            onConfirm={() => toggleStatus(record.id)}
          >
            <Switch checked={record.isActive} />
          </Popconfirm>

          <Button
            type="link"
            icon={<EditOutlined />}
            disabled={!record.isActive}
            onClick={() => setEditingProduct(record)}
          >
            {t.edit}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    // <Card
    //   style={{
    //     background: darkmode ? '#111827' : '#ffffff',
    //     color: darkmode ? '#e5e7eb' : '#111827',
    //   }}
    // >
    <div   style={{
        background: darkmode ? '#111827' : '#ffffff',
        color: darkmode ? '#e5e7eb' : '#111827',
      }}> 
      <Title level={4} className="text-center mb-6">
        {t.initialProductTable}
      </Title>

      {/* MOBILE: CARD VIEW */}
      {isMobile ? (
        <div className="space-y-4">
          {products.map((item) => (
            <Card key={item.id} bordered>
              <div className="flex justify-between items-start mb-2">
                <Text strong>{item.name}</Text>
                <Tag color={item.isActive ? 'green' : 'red'}>
                  {item.isActive ? t.active : t.Deactive}
                </Tag>
              </div>

              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <Text type="secondary">{t.group}</Text>
                <Text className="text-right">{item.group}</Text>

                <Text type="secondary">{t.stock}</Text>
                <Text className="text-right">
                  {item.stock} {item.unit}
                </Text>

                <Text type="secondary">{t.costPrice}</Text>
                <Text className="text-right">{item.costPrice}</Text>

                <Text type="secondary">{t.sellingPrice}</Text>
                <Text className="text-right">{item.sellingPrice}</Text>
              </div>

              <Divider className="my-3" />

              <div className="flex justify-between items-center">
                <Switch
                  checked={item.isActive}
                  onChange={() => toggleStatus(item.id)}
                />

                <Button
                  icon={<EditOutlined />}
                  disabled={!item.isActive}
                  onClick={() => setEditingProduct(item)}
                >
                  {t.edit}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* DESKTOP: TABLE */
        <Table
          rowKey="id"
          columns={columns}
          dataSource={products}
          bordered
          pagination={{ pageSize: 10 }}
          expandable={{
            expandedRowRender: (record) => (
              <Table
                size="small"
                pagination={false}
                bordered
                columns={[
                  { title: t.materialName, dataIndex: 'name', align: 'center' },
                  { title: t.quantity, dataIndex: 'qty', align: 'center' },
                ]}
                dataSource={record.materials.map((m, i) => ({
                  ...m,
                  key: i,
                }))}
              />
            ),
            rowExpandable: (record) =>
              Array.isArray(record.materials) && record.materials.length > 0,
          }}
        />
      )}

      {/* ADD BUTTON */}
      <button
        className="mt-6 border w-full rounded-md py-2 duration-150 cursor-pointer border-dashed border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
        onClick={() => setAddingProduct(true)}
      >
     <PlusOutlined />   {t.addNewProduct}
      </button>

      {editingProduct && (
        <EditInitialProduct
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSave}
        />
      )}

      {addingProduct && (
        <AddNewProduct
          onClose={() => setAddingProduct(false)}
          onSave={handleAddNew}
        />
      )}
      </div>
    // </Card>
  );
}
