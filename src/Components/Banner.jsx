'use client'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { Carousel } from 'react-responsive-carousel'
import banner1 from '../Components/banner-watch.png'
import banner2 from '../Components/banner-headphone.jpg'
import banner3 from '../Components/banner-iphone.webp'
import Image from 'next/image'

export default function Banner() {
  return (
    <div className="mx-2 my-10 ">
      <Carousel
        className="max-w-5xl"
        autoPlay
        infiniteLoop
        showArrows={false}
        showThumbs={false}
        showStatus={false}
      >
        <div>
          <Image className="rounded-2xl h-60 md:h-130" src={banner1} alt="banner1" />
        </div>
        <div>
          <Image className="rounded-2xl h-60 md:h-130" src={banner2} alt="banner2" />
        </div>
        <div>
          <Image className="rounded-2xl h-60 md:h-130" src={banner3} alt="banner3" />
        </div>
      </Carousel>
    </div>
  )
}
