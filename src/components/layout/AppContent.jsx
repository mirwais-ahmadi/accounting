'use client'

import { Layout, theme } from 'antd'

const { Content } = Layout

export default function AppContent({ children }) {
    const { token } = theme.useToken()

    return (
        <Content
            style={{
                margin: 16,
                padding: 24,
                background: token.colorBgContainer,
                borderRadius: token.borderRadiusLG,
            }}
        >
            {children}
        </Content>
    )
}
