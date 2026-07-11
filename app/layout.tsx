import type { Metadata } from 'next';
import './globals.css';
import AppShell from '@/src/components/app-shell';

export const metadata: Metadata = {
  title: 'My App | Firebase Auth Dashboard',
  description: 'Next.js app with Firebase authentication, protected routes, and a Bootstrap dashboard.',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
};

export default RootLayout;
