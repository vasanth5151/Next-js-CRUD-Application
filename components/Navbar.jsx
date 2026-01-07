import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-around p-5 bg-gray-800 text-white'>
        <Link href={"/"}>Vasanth Coding</Link>
        <Link href={"/Add-topic"} className='bg-white text-black p-2 rounded-2xl'>Add Topic</Link>
        
    </div>
  )
}

export default Navbar