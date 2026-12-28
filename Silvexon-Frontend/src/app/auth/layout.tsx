import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication | Silvexon',
  description: 'Secure login and registration for Silvexon',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-soft-linen">{children}</div>;
}
