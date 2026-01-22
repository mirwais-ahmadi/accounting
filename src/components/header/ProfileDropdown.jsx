'use client'

import { Avatar, Dropdown, Space, Typography } from 'antd'
import {
    UserOutlined,
    SettingOutlined,
    LogoutOutlined,
} from '@ant-design/icons'
import { useRouter } from 'next/navigation'

const { Text } = Typography

export default function ProfileDropdown() {
    const router = useRouter()

    const items = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'Profile',
            onClick: () => router.push('/profile'),
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: 'Setting for me',
            onClick: () => router.push('/settings'),
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            danger: true,
            onClick: () => {
                // TODO: logout logic
                console.log('logout')
            },
        },
    ]

    return (
        <Dropdown
            menu={{ items }}
            placement="bottom"
            trigger={['click']}
        >
            <Space style={{ cursor: 'pointer' }}>
                <Avatar
                    style={{ backgroundColor: '#E6F4FF', color: '#1677FF' }}
                    size="sm"
                    icon={<UserOutlined />}
                />
            </Space>
        </Dropdown>
    )
}
