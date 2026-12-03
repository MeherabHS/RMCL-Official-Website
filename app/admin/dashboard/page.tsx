'use client'

export const dynamic = 'force-dynamic'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, FileText, Image, Users, LogOut } from 'lucide-react'

export default function AdminDashboardPage() {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0B1F3A] text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-bold">RMCL Admin</h2>
          <p className="text-xs text-white/50 mt-1">Content Management</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-white/10 text-white">
            <LayoutDashboard className="h-4 w-4" />Dashboard
          </Link>
          <Link href="/admin/dashboard/about"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <Image className="h-4 w-4" />About Section
          </Link>
          <Link href="/admin/dashboard/insights?newui=999"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <FileText className="h-4 w-4" />Insights
          </Link>
          <Link href="/admin/dashboard/team"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <Users className="h-4 w-4" />Team
          </Link>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full">
            <LogOut className="h-4 w-4" />Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-5xl">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-500 mb-8">Manage your website content</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* About Card */}
            <Link href="/admin/dashboard/about"
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#1E90FF]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#EEF6FD] flex items-center justify-center mb-4">
                <Image className="h-5 w-5 text-[#1E90FF]" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">About Section</h3>
              <p className="text-sm text-slate-500">
                Manage About section cards — add, edit, reorder, or delete tiles displayed on the homepage.
              </p>
            </Link>

            {/* Insights Card */}
            <Link href="/admin/dashboard/insights?newui=999"
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#1E90FF]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#EEF6FD] flex items-center justify-center mb-4">
                <FileText className="h-5 w-5 text-[#1E90FF]" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">Insights</h3>
              <p className="text-sm text-slate-500">
                Create and manage insight posts — articles, research summaries, and publications.
              </p>
            </Link>

            {/* Team Card */}
            <Link href="/admin/dashboard/team"
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#1E90FF]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-[#EEF6FD] flex items-center justify-center mb-4">
                <Users className="h-5 w-5 text-[#1E90FF]" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">Team</h3>
              <p className="text-sm text-slate-500">
                Manage team member profiles — add, edit, reorder, and control visibility on the Team page.
              </p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
