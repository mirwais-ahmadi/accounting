'use client'

import { Layout, Grid } from 'antd'
import { useState } from 'react'
import AppSider from './AppSider'
import AppHeader from './AppHeader'
import AppContent from './AppContent'

const { useBreakpoint } = Grid

export default function AppLayout({ children }) {
    const screens = useBreakpoint()
    const isMobile = !screens.lg

    const [collapsed, setCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <Layout hasSider style={{ minHeight: '100vh' }}>
            <AppSider
                collapsed={collapsed}
                mobile={isMobile}
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />

            <Layout>
                <AppHeader
                    collapsed={collapsed}
                    isMobile={isMobile}
                    onToggle={() =>
                        isMobile
                            ? setMobileOpen(true)
                            : setCollapsed(!collapsed)
                    }
                />

                <AppContent>{children}</AppContent>
            </Layout>
        </Layout>
    )
}
