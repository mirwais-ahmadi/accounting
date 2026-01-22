'use client';

import React, { useRef, useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Divider,
  Row,
  Col,
  message,
  Steps,
  ConfigProvider,
  theme as antdTheme,
  Space
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useLanguage } from '@/provider/home/provider';

const { defaultAlgorithm, darkAlgorithm } = antdTheme;

export default function AddNewProduct({ onClose, onSave }) {
  const { darkmode, t } = useLanguage();
  const [form] = Form.useForm();
  const [current, setCurrent] = useState(0);
  const [costPrice, setCostPrice] = useState(0);
  const [items, setItems] = useState(['item1', 'item2']);
  const groupOptions = Object.values(t.groups);
  const unitOptions = Array.from(new Set(Object.values(t.units)));
  const [name, setName] = useState('');
  const inputRef = useRef(null);

  let index = items.length + 1;

  const materialOptions = [
    { name: 'Flour', price: 20 },
    { name: 'Sugar', price: 15 },
    { name: 'Oil', price: 30 },
    { name: 'Water', price: 5 },
    { name: 'Salt', price: 10 },
    { name: 'Plastic', price: 25 },
    { name: 'Label', price: 8 },
  ];

  const calculateCost = (materials = []) => {
    const total = materials.reduce((sum, m) => {
      const mat = materialOptions.find(x => x.name === m?.name);
      return mat && m?.qty ? sum + mat.price * Number(m.qty) : sum;
    }, 0);
    setCostPrice(total.toFixed(2));
    form.setFieldValue('costPrice', total.toFixed(2));
  };

  const steps = [
    {
      title: t.productInfo,
      content: (
        <>
          <Form.Item label={t.productName} name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label={t.group} name="group" rules={[{ required: true }]}>
            <Select
              popupRender={(menu) => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space className="w-full px-2 pb-2">
                    <Input
                      ref={inputRef}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={e => e.stopPropagation()}
                      placeholder={t.add}
                    />
                    <Button icon={<PlusOutlined />} onClick={(e) => {
                      e.preventDefault();
                      setItems([...items, name || `New item ${index++}`]);
                      setName('');
                    }}>
                      {t.add}
                    </Button>
                  </Space>
                </>
              )}
              options={items.map((item, i) => ({ label: item, value: item, key: i }))}
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: t.rawMaterials,
      content: (
        <Form.List name="materials">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name }) => (
                <Row key={key} gutter={[12, 12]} className="mb-2">
                  <Col xs={24} md={6}>
                    <Form.Item name={[name, 'name']}>
                      <Select
                        placeholder={t.selectMaterial}
                        options={materialOptions.map(m => ({
                          value: m.name,
                          label: `${m.name} ($${m.price})`
                        }))}
                      />
                    </Form.Item>
                  </Col>

                  <Col xs={24} md={6}>
                    <Form.Item name={[name, 'qty']}>
                      <Input type="number" placeholder={t.placeholders.quantity} />
                    </Form.Item>
                  </Col>

                  <Col xs={24} md={6}>
                    <Form.Item name={[name, 'unit']}>
                      <Select
                        placeholder={t.unit}
                        options={unitOptions.map(v => ({ value: v, label: v }))}
                      />
                    </Form.Item>
                  </Col>

                  <Col xs={24} md={2} className="flex md:items-center justify-center">
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => remove(name)}
                    />
                  </Col>
                </Row>
              ))}

              <Button type="dashed" block icon={<PlusOutlined />} onClick={() => add()}>
                {t.add}
              </Button>
            </>
          )}
        </Form.List>
      ),
    },
    {
      title: t.save,
      content: (
        <>
          <Form.Item label={t.autoCostPrice} name="costPrice">
            <Input readOnly />
          </Form.Item>

          <Form.Item
            label={t.sellingPrice}
            name="sellingPrice"
            rules={[{ required: true }]}
          >
            <Input type="number" placeholder={t.placeholders.examplePrice} />
          </Form.Item>
        </>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: darkmode ? darkAlgorithm : defaultAlgorithm,
        token: { colorPrimary: '#2563eb', borderRadius: 10 },
      }}
    >
      <Modal
        open
        onCancel={onClose}
        footer={null}
        width="100%"
        style={{ maxWidth: 780 }}
        className=  {`darkmode ? 'dark' : '' p-5`}
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          className="p-4 py-2 sm:p-6"
          onFinish={(values) => {
            onSave({ ...values, costPrice });
            message.success(t.savedSuccessfully);
            onClose();
          }}
          initialValues={{ materials: [] }}
          onValuesChange={(_, values) => calculateCost(values.materials || [])}
        >
          <div className='py-3'></div>
          <Steps
            size="small"

            current={current}
            onChange={setCurrent}
            items={steps.map(s => ({ title: s.title }))}
            className="mb-4 "
          />

          <Divider />

          {steps[current].content}

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4">
            {current > 0 && <Button onClick={() => setCurrent(c => c - 1)}>{t.previous}</Button>}
            {current < steps.length - 1 && <Button type="primary" onClick={() => setCurrent(c => c + 1)}>{t.next}</Button>}
            {current === steps.length - 1 && <Button type="primary" htmlType="submit">{t.save}</Button>}
            <Button onClick={onClose}>{t.cancel}</Button>
          </div>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}
