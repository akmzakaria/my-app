'use client'
import Banner from '@/Components/Banner'
import Loading from '@/Components/Loading'
import PopularProducts from '@/Components/PopularProducts'
import { AuthContext } from '@/Context/AuthContext'
import { use } from 'react'

export default function Home() {
  const { loading } = use(AuthContext)

  if (loading) {
    return <Loading />
  }

  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Banner></Banner>
      <PopularProducts />
    </div>
  )
}
