import { CarType } from "../utils/types";
import Card from "./Card";

// API'den gelen verinin yapısını TypeScript'e tanıtıyoruz
type ApiResponse = {
  message: string;
  data: CarType[];
};

const getCars = async (): Promise<any> => {
  const res = await fetch("http://localhost:3000/api/cars");

  console.log("Status:", res.status);

  if (!res.ok) {
    const text = await res.text();
    console.log("Response:", text);
    throw new Error(`Status: ${res.status}`);
  }

  const result = await res.json();
 
  console.log("API'DEN GELEN  VERİ:", result);

  return result;
};

const List = async () => {
  const res = await getCars();

  // ⚠️ NOT: Eğer terminalde "API'DEN GELEN HAM VERİ:" kısmında veriler 
  // direkt dizi değil de bir obje içindeyse (örn: { data: [...] }),
  // aşağıdaki 'res' yerine 'res.data' yazmamız gerekecek. 
  // Şu an hata vermemesi için güvenli bir kontrol ekledim.
  const carsList = Array.isArray(res) ? res : res?.data || [];

  return (
    <div className='app-container bg-amber-50 text-black'>
      <h1 className='text-2xl md:text-3xl font-bold'>Bütün Araçları Keşfedin</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {carsList.map((i: CarType) => (
          <Card key={i.id} car={i} />
        ))}
      </div>
    </div>
  );
};

export default List;