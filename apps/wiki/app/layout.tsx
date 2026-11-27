import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Zcash Merchant Wiki', template: '%s | Zcash Merchant Wiki' },
  description: 'A practical, community-built handbook for accepting Zcash. Explore checkout workflows, wallets, integrations, and merchant operations.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen"> 
        <RootProvider
          search={{
            options: {
              type: 'static',
            },
          }}
        >{children}</RootProvider>
      </body>
    </html>
  );
}
