import React from 'react'
import { CarType } from '../utils/types'
import Images from './Images' 

type Props = {
  car: CarType;
}

const Overview = ({ car }: Props) => {
  if (!car) return null;

  const features = [
    { label: 'Marka', value: car.brand, icon: '🏷️' },
    { label: 'Model', value: car.model || car.name, icon: '🚗' },
    { label: 'Renk', value: (car as any).color || 'Metalik Gri', icon: '🎨' },
    { label: 'Kilometre', value: car.miles ? `${car.miles.toLocaleString()} mi` : '56,288 mi', icon: '⏱️' },
    { label: 'Yakıt Türü', value: car.fuel, icon: '⛽' },
    { label: 'Şanzıman', value: (car as any).transmission || 'Otomatik', icon: '⚙️' },
  ];

  return (
    <div className="bg-white rounded-lg text-black">
     
      <Images car={car} />

     
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4 text-neutral-900 tracking-tight">
          Araç Özellikleri
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="p-4 bg-white border border-neutral-200 rounded-xl shadow-2xs flex flex-col justify-between h-28 hover:border-neutral-400 transition-colors duration-200"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  {item.label}
                </span>
                <span className="text-xl">
                  {item.icon}
                </span>
              </div>

              <div className="text-lg font-bold text-neutral-800 tracking-tight break-words">
                {item.value || 'Belirtilmemiş'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 p-2 border-t border-neutral-100 pt-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-2">
          Araç Hakkında
        </h3>
        <p className="text-neutral-600 text-sm leading-relaxed">
          Bu <span className="font-semibold text-neutral-800">{car.brand} {car.model || car.name}</span> modeli kiralama standartlarımıza uygun olarak tüm kontrollerden geçmiştir. Detaylar ve rezervasyon süreci için sağ paneli kullanabilirsiniz.
        </p>
      </div>
    </div>
  )
}

export default Overview