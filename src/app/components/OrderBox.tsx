"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

const OrderBox = ({ car }: { car: any }) => {
  const router = useRouter();
 
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');

const handleAddToOrders = () => {
 
  const start = new Date(pickupDate);
  const end = new Date(dropoffDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const newOrder = {
    id: Date.now(),
    carName: `${car.brand} ${car.model}`,
    image: car.image,
    price: Number(car.price),
    pickupDate,
    dropoffDate,
    days: diffDays || 1, // 🌟 Gün bilgisini ekledik
  };
  
  const existing = JSON.parse(localStorage.getItem('myOrders') || '[]');
  localStorage.setItem('myOrders', JSON.stringify([...existing, newOrder]));
  router.push('/orders');
};

  return (
    <div className="bg-white border rounded-2xl p-6 text-black">
      <h3 className="font-black text-lg mb-4">Tarih Seçimi</h3>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-gray-500">Alış Tarihi</label>
          <input type="date" onChange={(e) => setPickupDate(e.target.value)} className="w-full border p-2 rounded-lg" />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500">İade Tarihi</label>
          <input type="date" onChange={(e) => setDropoffDate(e.target.value)} className="w-full border p-2 rounded-lg" />
        </div>
        <button onClick={handleAddToOrders} className="w-full bg-black text-white py-3 rounded-xl font-bold">
          Kirala
        </button>
      </div>
    </div>
  );
}

export default OrderBox;