import React from 'react'
import { models } from '../utils/contants';
import Image from 'next/image';

const Hero = () => {
  return (
    <div
      className="h-[80vh] grid place-items-center p-5 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "linear-gradient(#00000084, #00000084), url('/car.png')",
      }}
    >
      <div className='text-center flex flex-col gap-8'>
        <p>Yakınındaki kiralık araçları keşfet</p>
        <h1 className='text-4xl md:text-5xl font-bold'>Kendin İçin Mükemmel Aracı Bul</h1>
        <p>Kendine uygun modeli belirle</p>

        <div className='flex gap-4 justify-center flex-wrap'>
             {models.map((model, index) => (
            <button
              key={index}
              className="flex items-center gap-3 px-4 py-2 bg-gray-100/25 rounded-full transition hover:bg-gray-500/80"
            >
              <Image
                src={model.icon}
                alt={model.name}
                width={24}
                height={24}
              />
              <span>{model.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;