import React from 'react'
import BrandCrumb from '../../components/BrandCrumb'
import Title from '../../components/Title'
import Overview from '../../components/Overview'
import OrderBox from "../../components/OrderBox"
import { getDetail } from '../../utils/service'
import Images from '../../components/Images'

type Props = {
  params: Promise<{ id: string }>;
}

const Detail = async ({ params }: Props) => {
  const { id } = await params;
  const vehicle = await getDetail(id);

  return (
    // 🌟 min-h-screen ve !bg-white ile sayfanın altını tamamen bembeyaz yapıyoruz.
    // pt-24 yerine mt-24 kullanarak gri alanın Header'ın arkasına sızmasını engelliyoruz.
    <div className="mt-24 min-h-screen !bg-white !text-black">
      
      {/* Eğer bir yerlerden (layout veya üst bileşenlerden) gri arka plan miras kalıyorsa 
          bunu tamamen temizlemek için bu sayfaya özel body stilini beyaz yapıyoruz */}
      <style dangerouslySetInnerHTML={{__html: `
        body { background-color: white !important; }
      `}} />

      <div className="app-container px-4 mx-auto max-w-7xl bg-white">
        {/* BrandCrumb'a araç adını gönderiyoruz */}
        <BrandCrumb name={vehicle?.name || "Porsche 911"} />
        <Title car={vehicle}/>
       

        <div className="grid xl:grid-cols-5 gap-x-10 my-10 bg-white">
          <div className="xl:col-span-4 bg-white">
            {vehicle && !vehicle.error ? (
              <Overview car={vehicle} />
            ) : (
              // Geçici olarak ekranda duran 'wdad' yazısı yerine düzgün bir içerik alanı
              <div className="bg-white p-4 text-neutral-800">
                {/* Araç detayları buraya yüklenecek */}
              </div>
            )}
          </div>
          {vehicle && !vehicle.error && <OrderBox car={vehicle} />}
        </div>
      </div>
    </div>
  );
};

export default Detail;