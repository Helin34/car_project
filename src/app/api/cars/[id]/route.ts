import { NextResponse } from "next/server";


const carsList = [
  {
    id: 1,
    name: "BMW M4 Competition",
    brand: "BMW",
    model: "Coupe",
    price: 2500,
    year: 2023,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    name: "Audi A6",
    brand: "Audi",
    model: "Sedan",
    price: 1800,
    year: 2022,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    name: "Mercedes C200",
    brand: "Mercedes",
    model: "Sedan",
    price: 2000,
    year: 2023,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    name: "Tesla Model 3",
    brand: "Tesla",
    model: "Electric",
    price: 3000,
    year: 2024,
    fuel: "Elektrik",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    name: "Toyota Corolla",
    brand: "Toyota",
    model: "Sedan",
    price: 1200,
    year: 2021,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    name: "Volkswagen Golf",
    brand: "Volkswagen",
    model: "Hatchback",
    price: 1300,
    year: 2022,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    name: "Range Rover Sport",
    brand: "Land Rover",
    model: "SUV",
    price: 4000,
    year: 2023,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 8,
    name: "Porsche 911",
    brand: "Porsche",
    model: "Sport",
    price: 5000,
    year: 2024,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    name: "Honda Civic",
    brand: "Honda",
    model: "Sedan",
    price: 1400,
    year: 2022,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    name: "Ford Focus",
    brand: "Ford",
    model: "Hatchback",
    price: 1350,
    year: 2021,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    name: "Hyundai Tucson",
    brand: "Hyundai",
    model: "SUV",
    price: 2200,
    year: 2023,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    name: "Kia Sportage",
    brand: "Kia",
    model: "SUV",
    price: 2100,
    year: 2023,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 13,
    name: "Nissan Qashqai",
    brand: "Nissan",
    model: "SUV",
    price: 1900,
    year: 2022,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 14,
    name: "Skoda Octavia",
    brand: "Skoda",
    model: "Sedan",
    price: 1600,
    year: 2022,
    fuel: "Dizel",
    image: "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 15,
    name: "Peugeot 3008",
    brand: "Peugeot",
    model: "SUV",
    price: 2300,
    year: 2024,
    fuel: "Benzin",
    image: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1200&q=80",
  },
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = Number(id);

    const foundCar = carsList.find((car) => car.id === carId);

    if (!foundCar) {
      return NextResponse.json(
        { error: `ID'si ${id} olan araç bulunamadı.` },
        { status: 404 }
      );
    }

    return NextResponse.json(foundCar);
  } catch (error) {
   
    console.error("API DETAY ROTASI HATASI:", error);
    return NextResponse.json(
      { error: "Sunucu içi bir hata oluştu." },
      { status: 500 }
    );
  }
}