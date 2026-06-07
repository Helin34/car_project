import Link from 'next/link';
import React from 'react'

type Props={
  name:string;
}
const BrandCrumb = ({name}:Props) => {
  return (
    <div className=''>
      <Link className='text-blue-500' href="/home">Anasayfa</Link>
      <span className='mx-1'>/</span>
      <span>Arabalar</span>
      <span className='mx-1'>/</span>
      <span>{name}</span>
      
    </div>
  )
}

export default BrandCrumb
