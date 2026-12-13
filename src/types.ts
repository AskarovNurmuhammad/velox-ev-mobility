export type EVSegment = 'Sedan' | 'SUV' | 'Sport' | 'Krossover';

export interface ElectricVehicle {
  id: string;
  brand: string;
  model: string;
  segment: EVSegment;
  priceUsd: number;
  rangeKm: number;
  zeroToHundredSec: number;
  batteryKwh: number;
  horsepower: number;
  topSpeedKmh: number;
  fastChargeMaxKw: number;
  drivetrain: 'AWD' | 'RWD';
  images: string[];
  features: string[];
  description: string;
  isFeatured?: boolean;
}

export interface ChargingStation {
  id: string;
  name: string;
  city: string;
  address: string;
  powerKw: number;
  connectorType: 'GBT DC' | 'CCS2' | 'Type 2';
  totalPorts: number;
  availablePorts: number;
  pricePerKwhUzs: number;
  is24h: boolean;
}

export interface TestDriveBooking {
  id: string;
  vehicleId: string;
  vehicleName: string;
  date: string;
  showroom: string;
  driverName: string;
}
