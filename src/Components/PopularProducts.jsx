'use client'
import React, { useEffect, useState } from 'react'

export default function PopularProducts() {
  // const res = await fetch('http://localhost:3000/6data.json')
  // const data = await res.json()
  // console.log(data)

  const [data, setData] = useState([])

  useEffect(() => {
    fetch('/6data.json')
      .then((res) => res.json())
      .then(setData)
  }, [])

  return (
    <div className="mb-5">
      <h3 className="text-3xl font-bold text-center my-5">Popular Products</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.map((product, i) => (
          <div key={i} className="card bg-base-100 w-96 shadow-sm">
            <figure>
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{product.title}</h2>
              <p>{product.description}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
