"use client";

import {Form, Button, Collapse, Space, Popconfirm, Divider} from "antd";
import {PlusOutlined, DeleteOutlined} from "@ant-design/icons";
import {useEffect, useState} from "react";
import PersonalInfo from "@/app/customers/add/components/PersonalInfo";
import BalanceField from "@/app/customers/add/components/BalanceField";

const STORAGE_KEY = "customersFormData";

export default function AddCustomerForm() {
    const [form] = Form.useForm();
    const [activeKeys, setActiveKeys] = useState([]);
    const [labels, setLabels] = useState([]);

    useEffect(() => {
        const savedData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[{}]");
        form.setFieldsValue({customers: savedData});

        setLabels(
            savedData.map((c, i) =>
                c?.firstName || c?.lastName
                    ? `${c.firstName || ""} ${c.lastName || ""}`.trim()
                    : `Customer ${i + 1}`
            )
        );

        if (savedData.length) {
            setActiveKeys([savedData.length - 1]);
        } else {
            setActiveKeys([]);
        }
    }, [form]);


    const handleValuesChange = (_, allValues) => {
        if (allValues.customers) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(allValues.customers));
            setLabels(
                allValues.customers.map((c, i) =>
                    c?.firstName || c?.lastName
                        ? `${c.firstName || ""} ${c.lastName || ""}`.trim()
                        : `Customer ${i + 1}`
                )
            );
        }
    };

    return (
        <Form form={form} layout="vertical" onValuesChange={handleValuesChange}>
            <Form.List name="customers">
                {(fields, {add, remove}) => (
                    <>
                        <Collapse
                            activeKey={activeKeys}
                            onChange={(keys) => setActiveKeys(keys)}
                            items={fields.map((field, index) => ({
                                key: field.name,
                                label: labels[field.name] || `Customer ${index + 1}`,
                                extra:
                                    fields.length > 1 ? (
                                        <Popconfirm
                                            title="Are you sure to delete?"
                                            onConfirm={(e) => {
                                                remove(field.name);
                                                setActiveKeys((prev) =>
                                                    prev.filter((k) => k !== field.key)
                                                );
                                                e.stopPropagation();
                                            }}
                                            onCancel={(e) => e.stopPropagation()}
                                        >
                                            <DeleteOutlined
                                                style={{color: "red"}}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                        </Popconfirm>
                                    ) : null,
                                children: (
                                    <>
                                        <PersonalInfo field={field}/>
                                        <Divider />
                                        <BalanceField field={field}/>
                                    </>
                                ),
                            }))}
                        />

                        <Space style={{marginTop: 16, display: "flex", justifyContent: "space-between"}}>
                            <div className="flex gap-3">
                                <Button
                                    type="default"
                                    icon={<PlusOutlined/>}
                                    onClick={() => {
                                        add();
                                        const lastFieldKey = form.getFieldValue("customers")?.length - 1;
                                        setActiveKeys([lastFieldKey]);
                                    }}
                                >
                                    Add Field
                                </Button>
                                <Popconfirm
                                    title="Are you sure to reset all customers?"
                                    okText="Yes"
                                    cancelText="No"
                                    onConfirm={() => {
                                        const emptyCustomer = {uid: crypto.randomUUID()};
                                        form.setFieldsValue({customers: [emptyCustomer]});
                                        localStorage.setItem(STORAGE_KEY, JSON.stringify([emptyCustomer]));
                                        setLabels(["Customer 1"]);
                                        setActiveKeys([0]);
                                    }}
                                >
                                    <Button type="default" danger>
                                        Reset All
                                    </Button>
                                </Popconfirm>
                            </div>

                            <Button
                                type="primary"
                                icon={<PlusOutlined/>}
                            >
                                Submit
                            </Button>
                        </Space>
                    </>
                )}
            </Form.List>
        </Form>
    );
}
