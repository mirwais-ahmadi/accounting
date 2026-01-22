import AppLayout from '@/components/layout/AppLayout';

import { LanguageProvider } from '@/provider/home/provider';
import './globals.css';
import { AntdRegistry } from '@ant-design/nextjs-registry';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <LanguageProvider>
            <AppLayout>{children}</AppLayout>
          </LanguageProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
