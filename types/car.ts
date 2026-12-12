export interface Car {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: number;
  engine: string;
  features: string[];
  rentalPrice: string;
  rentalCompany: string;
  location: {
    country: string;
    city: string;
    address: string;
  };
  rentalConditions: string[];
  mileage: number;
  stockNumber: number;
}

export interface CarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}

export interface CarFilterResponse {
  brands: string[];
  price: {
    min: number;
    max: number;
  };
}

export interface CarFilters {
  brand: string;
  price: string;
  minMileage: string;
  maxMileage: string;
}

export interface BookingData {
  name: string;
  email: string;
  comment?: string;
}

export interface BookingResponse {
  message: string;
}
