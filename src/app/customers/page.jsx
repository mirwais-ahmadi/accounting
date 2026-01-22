'use client'

import {Button, Form, Input, Select, Switch, Table} from 'antd';
import {FaEye} from "react-icons/fa";
import Link from "next/link";

const {Option} = Select;

const provinces = [
    {label: "کابل", value: "Kabul"},
    {label: "هرات", value: "Herat"},
    {label: "بلخ", value: "Balkh"},
    {label: "قندهار", value: "Kandahar"},
    {label: "ننگرهار", value: "Nangarhar"},
    {label: "غزنی", value: "Ghazni"},
    {label: "بدخشان", value: "Badakhshan"},
    {label: "پکتیا", value: "Paktia"},
    {label: "کاپیسا", value: "Kapisa"},
    {label: "پروان", value: "Parwan"},
    {label: "بادغیس", value: "Badghis"},
    {label: "فراه", value: "Farah"},
    {label: "هلمند", value: "Helmand"},
    {label: "جوزجان", value: "Jowzjan"},
    {label: "سمنگان", value: "Samangan"},
    {label: "بغلان", value: "Baghlan"},
    {label: "تخار", value: "Takhar"},
    {label: "کنر", value: "Kunar"},
    {label: "نورستان", value: "Nuristan"},
    {label: "پکتیکا", value: "Paktika"},
    {label: "ارزگان", value: "Urozgan"},
    {label: "زابل", value: "Zabul"},
    {label: "سرپل", value: "Sar-e Pol"},
    {label: "غور", value: "Ghor"},
    {label: "دایکندی", value: "Daykundi"},
    {label: "پنجشیر", value: "Panjshir"},
    {label: "خوست", value: "Khost"},
    {label: "لوگر", value: "Logar"},
    {label: "وردک", value: "Wardak"},
    {label: "نیمروز", value: "Nimruz"},
    {label: "کندوز", value: "Kunduz"},
    {label: "فاریاب", value: "Faryab"},
    {label: "میدان وردک", value: "Maidan Wardak"}
];


const columns = [
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {title: 'Age', dataIndex: 'age', key: 'age'},
    {title: 'Address', dataIndex: 'address', key: 'address'},
    {
        title: 'Action',
        dataIndex: '',
        key: 'x',
        align: 'center',
        render: () => (
            <div className="flex gap-3 justify-center">
                <FaEye size={20} className={"text-blue-400 cursor-pointer hover:scale-115 duration-200"}/>
                <Switch size="small" />
            </div>
        ),
    },
];
const data = [
    {
        key: 1,
        name: 'John Brown',
        age: 32,
        address: 'New York No. 1 Lake Park',
        description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.',
    },
    {
        key: 2,
        name: 'Jim Green',
        age: 42,
        address: 'London No. 1 Lake Park',
        description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.',
    },
    {
        key: 3,
        name: 'Not Expandable',
        age: 29,
        address: 'Jiangsu No. 1 Lake Park',
        description: 'This not expandable',
    },
    {
        key: 4,
        name: 'Joe Black',
        age: 32,
        address: 'Sydney No. 1 Lake Park',
        description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.',
    },
];


const App = () => {

    return (
        <div>
            <div className="flex justify-between mb-4 mx-1">
                <Form
                    layout={"inline"}
                >

                    <Form.Item>
                        <Input
                            style={{width: 200}}
                            placeholder="Search By Name"
                        />
                    </Form.Item>
                    <Form.Item
                        style={{width: 200}}
                        name="province"
                        rules={[{required: true}]}
                    >
                        <Select placeholder="Select province">
                            {provinces.map((item) => (
                                <Option key={item.value} value={item.value} children={"District"}/>
                            ))}
                        </Select>
                    </Form.Item>


                </Form>
                <Link href="/customers/add">
                    <Button type="primary">
                        Add Customer
                    </Button>
                </Link>
            </div>

            <Table
                size="small"
                columns={columns}
                expandable={{
                    expandedRowRender: record => <p style={{margin: 0}}>{record.description}</p>,
                    rowExpandable: record => record.name !== 'Not Expandable',
                }}
                dataSource={data}
                scroll={{x: 'max-content'}}
            />
        </div>
    )
}

export default App;