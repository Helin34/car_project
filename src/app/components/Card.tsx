import React from 'react'
import { CarType } from '../utils/types'
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { MdArrowOutward } from "react-icons/md";
import { RxStopwatch } from 'react-icons/rx';
import { FaBorderNone, FaGasPump } from 'react-icons/fa';
import { MdSpeed } from "react-icons/md";
import { MdOutlineDriveEta } from "react-icons/md";
import { IconType } from 'react-icons';
type Props={
    car:CarType;
}


const Card = ({car}:Props) => {
   
    type InfoObject={
        icon:IconType;
        name:string;
    }
    const arr: InfoObject[] = [
  {
    icon: MdSpeed,
   name: `${Math.floor(Math.random() * 200000)} Miles`,
  },
  {
    icon: FaGasPump,
    name: car.fuel,
  },
  {
    icon: MdOutlineDriveEta,
    name: car.year,
  },
];
  return (
    <div className='border shadow rounded hover:shadow-lg'>
        <div className='relative h-[250px]'>
            <Image fill src={car.image} alt={car.model}  /> 
        </div>
        <div className='py-5 px-10 sm:px-5'>
            <h2 className='text-2xl font-semibold'>
                {car.name} {car.model}
            </h2>
            <hr  className='border-[#E9E9E9] border-[1.5px] mt-2 mb-4'/>
        <div className='flex justify-between'>
  {arr.map((item, i) => {
    const Icon = item.icon;

    return (
      <div key={i} className="flex flex-col  items-center gap-2">
        <Icon className="text-xl" />
        <p className="text-lg sm:text-base">{item.name}</p>
      </div>
    );
  })}
</div>
            <hr  className='border-[#E9E9E9] border-[1.5px] mt-4 mb-2'/>
            <div className='flex justify-between text-2xl sm:text-xl'>
                <p className='font-semibold'>${car.price}</p>
                <div className='flex gap-1 items-center text-blue-500 hover:text-blue-800'>
                    <Link href={`/car/${car.id}`}>Detay</Link>
                <MdArrowOutward />
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Card
