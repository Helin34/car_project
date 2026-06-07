"use client"
import React, { useState, useEffect } from 'react';

const OrdersPage = () => {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // LocalStorage'dan verileri çekiyoruz
    const savedOrders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    setOrders(savedOrders);
  }, []);

  const removeOrder = (id: number) => {
    const filtered = orders.filter(o => o.id !== id);
    setOrders(filtered);
    localStorage.setItem('myOrders', JSON.stringify(filtered));
  };

  // 🌟 NaN hatası almamak için güvenli toplama işlemi
  const total = orders.reduce((acc, o) => {
    const price = Number(o.price) || 0;
    return acc + price;
  }, 0);

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10">Rezervasyon İşlemlerim</h1>

        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-6">
                {/* 🌟 Resim geri eklendi */}
                <img src={o.image} alt={o.carName} className="w-20 h-20 rounded-lg object-cover" />
                <div>
                  <h2 className="text-xl font-bold">{o.carName}</h2>
                  {/* 🌟 Tarih bilgileri eklendi */}
                  <p className="text-sm text-neutral-400 mt-1">
                    📅 Alış: {o.pickupDate || 'Belirtilmedi'} | İade: {o.dropoffDate || 'Belirtilmedi'}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-xl font-black">${Number(o.price).toLocaleString()}</p>
                <button onClick={() => removeOrder(o.id)} className="text-red-400 text-xs underline mt-2">X İptal</button>
              </div>
            </div>
          ))}
        </div>

        {/* 🌟 Toplam Tutar alanı geri eklendi */}
        {orders.length > 0 && (
          <div className="mt-10 p-8 bg-neutral-900 rounded-3xl border border-neutral-800">
            <div className="flex justify-between items-center mb-6">
              <span className="text-neutral-400 font-bold">Toplam Tutar:</span>
              <span className="text-4xl font-black">${total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-blue-600 py-4 rounded-xl font-black text-white hover:bg-blue-500 transition-all">
              Rezervasyonu Onayla
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;