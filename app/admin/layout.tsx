import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'RMCL Admin',
  description: 'RMCL Internal Content Management System',
  robots: 'noindex, nofollow',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 md:pt-24">
      {children}
    </div>
  )
}
