import React from 'react'
import { CarType } from '../utils/types'

type Props = {
  car: CarType;
}

const Title = ({ car }: Props) => {
  if (!car) return null;

  return (
    
    <div className='mt-8 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center text-black gap-4'>
      
      {/* Sol Taraf: Başlık ve Altındaki Efektli Kartlar */}
      <div className="flex flex-col gap-4">
        <h1 className='font-extrabold text-3xl md:text-4xl tracking-tight text-neutral-950'>
           {car.name} {car.model}
        </h1>
        
        {/* Efektli Bilgi Kartları */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Kilometre Kartı */}
          <div className="group bg-gradient-to-br from-neutral-50 to-neutral-100 hover:from-amber-50 hover:to-amber-100/50 px-4 py-2 rounded-xl border border-neutral-200/60 hover:border-amber-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2.5 cursor-default">
            <span className="text-lg duration-300 group-hover:scale-110">⏱️</span>
            <div className="flex flex-col items-start">
              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 leading-none mb-0.5">Mesafe</span>
              <span className="text-sm font-bold text-neutral-800 group-hover:text-amber-900">
                {car.miles ? `${car.miles.toLocaleString()} mi` : '56,288 mi'}
              </span>
            </div>
          </div>

          {/* Yakıt Kartı */}
          <div className="group bg-gradient-to-br from-neutral-50 to-neutral-100 hover:from-blue-50 hover:to-blue-100/50 px-4 py-2 rounded-xl border border-neutral-200/60 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2.5 cursor-default">
            <span className="text-lg duration-300 group-hover:scale-110">⛽</span>
            <div className="flex flex-col items-start">
              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 leading-none mb-0.5">Yakıt Türü</span>
              <span className="text-sm font-bold text-neutral-800 group-hover:text-blue-900">{car.fuel || 'Benzin'}</span>
            </div>
          </div>

          {/* Yıl Kartı */}
          <div className="group bg-gradient-to-br from-neutral-50 to-neutral-100 hover:from-emerald-50 hover:to-emerald-100/50 px-4 py-2 rounded-xl border border-neutral-200/60 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2.5 cursor-default">
            <span className="text-lg duration-300 group-hover:scale-110">📅</span>
            <div className="flex flex-col items-start">
              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 leading-none mb-0.5">Model Yılı</span>
              <span className="text-sm font-bold text-neutral-800 group-hover:text-emerald-900">{car.year || '2023'}</span>
            </div>
          </div>
        </div>
      </div>

     
      <div className='font-black text-3xl md:text-4xl text-neutral-900 self-end md:self-center'>
        ${car.price?.toLocaleString()}
      </div>
      
    </div>
  )
}

export default Title