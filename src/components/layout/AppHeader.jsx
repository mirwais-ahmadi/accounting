'use client'

import {Layout, Button, theme} from 'antd'
import {MenuOutlined, MenuFoldOutlined, MenuUnfoldOutlined} from '@ant-design/icons'
import ProfileDropdown from "@/components/header/ProfileDropdown";
import NotificationsDropdown from "@/components/header/NotificationsDropdown";
import CurrencyDropdown from "@/components/header/CurrencyDropdown";


const {Header} = Layout

export default function AppHeader({collapsed, isMobile, onToggle}) {
    const {token} = theme.useToken()
    const HeaderStyle = {
        overflow: 'auto',
        height: '66px',
        position: 'sticky',
        insetInlineStart: 0,
        top: 0,
        padding: 0,
        background: token.colorBgContainer,
    };
    return (
        <Header style={HeaderStyle} className='z-10 border-b border-gray-200'>
            <div className="flex justify-between items-center px-4 ">
                <Button
                    type="text"
                    icon={
                        isMobile
                            ? <MenuUnfoldOutlined style={{fontSize: 20}}/>
                            : collapsed
                                ? <MenuUnfoldOutlined size={20} style={{fontSize: 20}}/>
                                : <MenuFoldOutlined size={20} style={{fontSize: 20}}/>
                    }
                    onClick={onToggle}
                    // className="text-xl"
                />
                <div className="flex gap-5 ">
                    <CurrencyDropdown/>
                    <NotificationsDropdown/>
                    <ProfileDropdown/>
                </div>


            </div>


        </Header>
    )
}
