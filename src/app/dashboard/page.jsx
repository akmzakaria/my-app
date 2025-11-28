'use client'
import Loading from '@/Components/Loading'
import { AuthContext } from '@/Context/AuthContext'
import { redirect } from 'next/navigation'
import { use } from 'react'

export default function DashboardPage() {
  // const session = await getServerSession(authOptions)

  const { user, loading } = use(AuthContext)

  if (loading) {
    return <Loading />
  }

  if (!user) {
    redirect('/login')
  }

  return <div>Welcome</div>
}
