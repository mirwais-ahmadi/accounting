'use client'

import {Layout, Menu, Drawer} from 'antd'
import {useRouter, usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'
import {MENU_ITEMS} from '@/constants'

const {Sider} = Layout

function SidebarMenu({collapsed = false, onNavigate}) {
    const router = useRouter()
    const pathname = usePathname()
    const [openKeys, setOpenKeys] = useState([])

    useEffect(() => {
        if (collapsed) return

        if (pathname.startsWith('/sell')) setOpenKeys(['sell'])
        else if (pathname.startsWith('/buy')) setOpenKeys(['buy'])
        else setOpenKeys([])
    }, [pathname, collapsed])

    return (
        <Menu
            mode="inline"
            theme="light"
            selectedKeys={[pathname]}
            openKeys={collapsed ? [] : openKeys}
            onOpenChange={setOpenKeys}
            onClick={({key}) => {
                router.push(key)
                onNavigate?.()
            }}
            items={MENU_ITEMS}
        />
    )
}

export default function AppSider({
                                     collapsed,
                                     mobile = false,
                                     open = false,
                                     onClose,
                                     isRTL = false, // ⬅️ از بیرون می‌آید، نه از window
                                 }) {
    if (mobile) {
        return (
            <Drawer
                open={open}
                placement={isRTL ? 'right' : 'left'}
                closable={false}
                onClose={onClose}
                styles={{body: {padding: 0}}}
            >
                <SidebarMenu onNavigate={onClose}/>
            </Drawer>
        )
    }

    return (
        <Sider
            collapsible
            collapsed={collapsed}
            trigger={null}
            reverseArrow={isRTL}
            style={{
                position: 'sticky',
                top: 0,
                insetInlineStart: 0,
                height: '100vh',
                overflow: 'auto',
                background: '#fff',
            }}
        >
            <SidebarMenu collapsed={collapsed}/>
        </Sider>
    )
}
