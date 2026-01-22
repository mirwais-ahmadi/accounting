'use client';

import React, { useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Select,
  DatePicker,
  InputNumber,
  Progress,
  Space,
  Typography,
  Popconfirm,
  message,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useLanguage } from '@/provider/home/provider';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export default function ProductionManagement() {
  const { t, darkmode } = useLanguage();

  const [productions, setProductions] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [currentEdit, setCurrentEdit] = useState(null);

  const [addForm] = Form.useForm();
  const [updateForm] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const availableProducts = ['Product A', 'Product B', 'Product C', 'Product D'];

  const units = [
    { label: t.kg || 'Kg', value: 'kg' },
    { label: t.gram || 'Gram', value: 'g' },
    { label: t.liter || 'Liter', value: 'l' },
    { label: t.ml || 'Milliliter', value: 'ml' },
    { label: t.piece || 'Piece', value: 'pcs' },
    { label: t.pack || 'Pack', value: 'pack' },
    { label: t.seed || 'Seed', value: 'seed' },
  ];

  const materialStock = {
    'Product A': 50,
    'Product B': 20,
    'Product C': 100,
    'Product D': 30,
  };

  const requiredMaterials = {
    'Product A': 5,
    'Product B': 2,
    'Product C': 10,
    'Product D': 3,
  };

  /* ================= Helpers ================= */
  const calcProgress = (produced, target) =>
    Math.min(100, Math.round((produced / target) * 100));

  const calcTimeStats = (start, end) => {
    const now = dayjs();
    const s = dayjs(start);
    const e = dayjs(end);
    const elapsedH = Math.max(0, now.diff(s, 'hour'));
    const remainingH = Math.max(0, e.diff(now, 'hour'));
    const toDH = (h) => {
      const d = Math.floor(h / 24);
      const r = h % 24;
      return `${d ? `${d}d ` : ''}${r}h`;
    };
    return { elapsed: toDH(elapsedH), remaining: toDH(remainingH) };
  };

  const checkMaterials = (product, target) => {
    const need = requiredMaterials[product] * target;
    const have = materialStock[product] || 0;
    if (need > have) {
      messageApi.error(t.notEnoughMaterial || 'Not enough material');
      return false;
    }
    return true;
  };

  const disabledDate = (current) => current && current < dayjs().startOf('day');

  /* ================= Actions ================= */
  const onAdd = (values) => {
    const [start, end] = values.timeRange;
    if (!checkMaterials(values.name, values.target)) return;

    setProductions((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: values.name,
        unit: values.unit,
        target: values.target,
        produced: 0,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
      },
    ]);
    setAddOpen(false);
    addForm.resetFields();
  };

  const onUpdate = (values) => {
    let finishedProduct = null;
    setProductions((prev) =>
      prev
        .map((p) => {
          if (p.id === values.productId) {
            const updatedProduced = values.produced;
            if (updatedProduced >= p.target) {
              finishedProduct = p;
              return null;
            }
            return { ...p, produced: updatedProduced };
          }
          return p;
        })
        .filter(Boolean)
    );

    if (finishedProduct) {
      messageApi.success(
        `${finishedProduct.name} ${t.productionFinished || 'production finished'}`
      );
    }

    setUpdateOpen(false);
    updateForm.resetFields();
  };

  const onEditRow = (row) => {
    setCurrentEdit(row);
    updateForm.setFieldsValue({
      productId: row.id,
      produced: row.produced,
    });
    setUpdateOpen(true);
  };

  const onDeleteRow = (row) => {
    if (row.produced > 0) {
      messageApi.error(t.cannotDeleteProduced || 'Cannot delete, production already started');
      return;
    }
    setProductions((prev) => prev.filter((p) => p.id !== row.id));
    messageApi.success(t.deletedSuccessfully || 'Deleted successfully');
  };

  /* ================= Table ================= */
  const columns = [
    { title: t.product, dataIndex: 'name', align: 'center' },
    { title: t.unit, dataIndex: 'unit', align: 'center' },
    {
      title: t.produced,
      align: 'center',
      render: (_, r) => `${r.produced} / ${r.target} ${r.unit}`,
    },
    {
      title: t.progress,
      align: 'center',
      render: (_, r) => <Progress percent={calcProgress(r.produced, r.target)} size="small" />,
    },
    {
      title: t.startDate,
      align: 'center',
      render: (_, r) => dayjs(r.startTime).format('YYYY/MM/DD'),
    },
    {
      title: t.end,
      align: 'center',
      render: (_, r) => dayjs(r.endTime).format('YYYY/MM/DD'),
    },
    {
      title: t.elapsed,
      align: 'center',
      render: (_, r) => calcTimeStats(r.startTime, r.endTime).elapsed,
    },
    {
      title: t.remainingtime,
      align: 'center',
      render: (_, r) => calcTimeStats(r.startTime, r.endTime).remaining,
    },
    {
      title: t.actions,
      align: 'center',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} size="small" onClick={() => onEditRow(r)} />
          <Popconfirm
            title={t.confirmDelete || 'Are you sure to delete this item?'}
            onConfirm={() => onDeleteRow(r)}
            okText={t.yes || 'Yes'}
            cancelText={t.no || 'No'}
          >
            <Button icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  /* ================= Mobile Card ================= */
  const MobileCard = ({ item }) => {
    const progress = calcProgress(item.produced, item.target);
    const time = calcTimeStats(item.startTime, item.endTime);

    return (
      <div
        className={`rounded-xl p-4 border mb-4 ${
          darkmode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
        }`}
      >
        <div className="flex justify-between items-center mb-2">
          <Text strong className="text-base">{item.name}</Text>
          <Text type="secondary">{item.unit}</Text>
        </div>

        <Progress percent={progress} size="small" className="mb-3" />

        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <Text type="secondary">{t.produced}</Text>
          <Text className="text-right">{item.produced} / {item.target}</Text>

          <Text type="secondary">{t.startDate}</Text>
          <Text className="text-right">{dayjs(item.startTime).format('YYYY/MM/DD')}</Text>

          <Text type="secondary">{t.end}</Text>
          <Text className="text-right">{dayjs(item.endTime).format('YYYY/MM/DD')}</Text>

          <Text type="secondary">{t.elapsed}</Text>
          <Text className="text-right">{time.elapsed}</Text>

          <Text type="secondary">{t.remainingtime}</Text>
          <Text className="text-right">{time.remaining}</Text>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button size="small" icon={<EditOutlined />} onClick={() => onEditRow(item)} />
          <Popconfirm
            title={t.confirmDelete || 'Are you sure?'}
            onConfirm={() => onDeleteRow(item)}
          >
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      </div>
    );
  };

  /* ================= Render ================= */
  return (
    <div
      style={{
        background: darkmode ? '#111827' : '#ffffff',
        color: darkmode ? '#9ca3af' : '#374151',
        borderRadius: 12,
      }}
    >
      {contextHolder}
      <Title level={4} className="text-center">{t.Production_management}</Title>

      {/* Desktop Table */}
      <div className="hidden md:block mt-4">
        <Table
          rowKey="id"
          columns={columns}
          dataSource={productions}
          bordered
          pagination={{ pageSize: 8 }}
        />
      </div>

      {/* Mobile Card */}
      <div className="block md:hidden mt-4">
        {productions.length === 0 ? (
          <Text type="secondary" className="text-center block">{t.noData || 'No production data'}</Text>
        ) : (
          productions.map((item) => <MobileCard key={item.id} item={item} />)
        )}
      </div>

      {/* Add Button */}
      <div className="flex justify-center mt-2">
        <button
          className="w-full border-dashed border border-blue-500 cursor-pointer hover:text-white hover:bg-blue-500 duration-150 rounded-md py-2 text-blue-500 flex items-center justify-center gap-2"
          onClick={() => { setAddOpen(true); setUpdateOpen(false); }}
        >
          <PlusOutlined /> {t.addNewProduct}
        </button>
      </div>

      {/* Add Modal */}
      <Modal
        title={t.addNewProduct}
        open={addOpen}
        onCancel={() => setAddOpen(false)}
        onOk={() => addForm.submit()}
        destroyOnHidden
      >
        <Form form={addForm} layout="vertical" onFinish={onAdd}>
          <Form.Item name="name" label={t.selectProduct} rules={[{ required: true }]}>
            <Select options={availableProducts.map((p) => ({ value: p }))} />
          </Form.Item>

          <Form.Item name="unit" label={t.unit || 'Unit'} rules={[{ required: true }]}>
            <Select options={units} />
          </Form.Item>

          <Form.Item name="target" label={t.target || 'Target'} rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="timeRange"
            label={t.productionTime || 'Production Time'}
            rules={[{ required: true }]}
          >
            <RangePicker
              style={{ width: '100%' }}
              format="YYYY/MM/DD"
              disabledDate={disabledDate}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Update Modal */}
      <Modal
        title={t.updateProduction}
        open={updateOpen}
        onCancel={() => setUpdateOpen(false)}
        onOk={() => updateForm.submit()}
        destroyOnHidden
      >
        <Form form={updateForm} layout="vertical" onFinish={onUpdate}>
          <Form.Item name="productId" label={t.selectProduct} rules={[{ required: true }]}>
            <Select
              options={productions.map((p) => ({ value: p.id, label: `${p.name} (${p.unit})` }))}
            />
          </Form.Item>

          <Form.Item
            name="produced"
            label={t.addProducedUnits}
            rules={[
              { required: true, message: t.enterProducedUnits || 'Please enter produced units' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const productId = getFieldValue('productId');
                  const product = productions.find((p) => p.id === productId);
                  if (!product) return Promise.resolve();
                  if (value > product.target) {
                    return Promise.reject(
                      new Error(
                        t.producedCannotExceedTarget ||
                          `Produced units cannot exceed target (${product.target})`
                      )
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
