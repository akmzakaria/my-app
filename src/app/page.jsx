'use client'
import Banner from '@/Components/Banner'
import PopularProducts from '@/Components/PopularProducts'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Banner></Banner>
      <PopularProducts />
    </div>
  )
}
