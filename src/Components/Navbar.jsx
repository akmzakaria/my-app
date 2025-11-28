'use client'
import Link from 'next/link'
import LoginButton from './loginBtn'
import LoginBtn from './loginBtn'
import { use, useContext } from 'react'
import { AuthContext } from '@/Context/AuthContext'

// import { useScrollDirection } from './useScrollDirection'

export default function Navbar() {
  //   const direction = useScrollDirection()

  // const user = true

  // const { data: session } = useSession()
  // const session = true

  const { user, logOut } = useContext(AuthContext)

  const links = (
    <>
      <li>
        <Link href={'/allProducts'}>All Products</Link>
      </li>

      <li>
        <Link href={'/addProduct'}>Add Product</Link>
      </li>

      {user && (
        <>
          <li>
            <Link href={'/manageProducts'}>Manage Products</Link>
          </li>
        </>
      )}

      <li>
        <Link href={'/aboutus'}>About Us</Link>
      </li>
    </>
  )

  const handleSignOut = () => {
    logOut()
  }

  return (
    <div className={`navbar bg-base-100 shadow sticky top-0 z-50`}>
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {' '}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{' '}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link href={'/'} className="btn btn-ghost text-xl">
          AKM Store
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        {/* {user && (
            <img className="w-10 h-10 object-cover mr-2 rounded-full" src={user?.photoURL} />
          )} */}

        {user ? (
          <button
            onClick={handleSignOut}
            className="btn text-[.8rem] md:text-[1rem] btn-sm md:btn-md rounded-lg mr-2 md:mr-3"
          >
            Sign Out
          </button>
        ) : (
          <Link
            href={'/login'}
            className="btn text-[.8rem] md:text-[1rem] btn-sm md:btn-md rounded-lg mr-2 md:mr-3"
          >
            Sign In
          </Link>
        )}
      </div>
    </div>
  )
}
