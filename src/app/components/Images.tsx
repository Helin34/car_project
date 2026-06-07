"use client" // 🌟 BU SATIR BİLEŞENİ CLIENT COMPONENT YAPAR VE HATAYI ÇÖZER

import React from 'react'
import { CarType } from '../utils/types'

type Props = {
  car: CarType;
}

const Images = ({ car }: Props) => {
  if (!car) return null;

  const brandName = car.brand || "car";
  const modelName = car.model || car.name || "";

 
  const fallbackUrl = "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80";

  const dynamicFallbackImages = [
    car.image || fallbackUrl,
    `https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80`,
    `https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80`,
    `https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=400&q=80`
  ];

  const finalImages = (car as any).images && (car as any).images.length >= 4 
    ? (car as any).images 
    : dynamicFallbackImages;

  return (
    <div className="w-full mb-8">
      {/* Responsive Grid Yapısı */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 rounded-2xl overflow-hidden">
        
        {/* Sol taraftaki büyük ana resim */}
        <div className="col-span-1 lg:col-span-3 relative h-[250px] sm:h-[350px] lg:h-[450px] w-full bg-neutral-100 overflow-hidden rounded-2xl lg:rounded-l-2xl lg:rounded-r-none">
          <img 
            src={finalImages[0]} 
            alt={`${brandName} ${modelName} ana görsel`} 
          
            onError={(e) => {
              e.currentTarget.src = fallbackUrl;
            }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-103 cursor-zoom-in"
          />
        </div>

        {/* Sağ/Alt taraftaki diğer 3 küçük resim */}
        <div className="col-span-1 grid grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 gap-3 h-[80px] sm:h-[120px] lg:h-[450px]">
          {finalImages.slice(1, 4).map((imgUrl: string, index: number) => (
            <div key={index} className="w-full h-full relative overflow-hidden bg-neutral-100 rounded-xl lg:rounded-none lg:first:rounded-tr-xl lg:last:rounded-br-xl">
              <img 
                src={imgUrl} 
                alt={`${brandName} ${modelName} detay görseli ${index + 1}`}
                onError={(e) => {
                  e.currentTarget.src = fallbackUrl;
                }}
                className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Images