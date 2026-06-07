export const getDetail = async (id: string) => {
  try {
   
    const res = await fetch(`http://localhost:3000/api/cars/${id}`, {
      cache: 'no-store' 
    });

    if (!res.ok) {
      console.error(`API hatası kodu: ${res.status}`);
      return null;
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Servis içinde detay çekilirken hata oluştu:", error);
    return null;
  }
};