import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nexus Hub',
  description: 'საგანმანათლებლო პლატფორმა',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ka" className="dark">
      <body>{children}</body>
    </html>
  );
}
