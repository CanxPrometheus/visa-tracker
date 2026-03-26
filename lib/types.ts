export type VisaStatus = 'Available' | 'Limited' | 'Closed' | 'Recently Opened' | 'Unknown';

export interface VisaCategory {
  id: string;
  name: string;
  status: VisaStatus;
  lastUpdated: string;
  previousStatus?: VisaStatus;
}

export interface Office {
  id: string;
  name: string;
  city: string;
  countryCode: string;
  categories: VisaCategory[];
  address?: string;
  phone?: string;
  email?: string;
}

export interface City {
  name: string;
  offices: Office[];
}

export interface Country {
  code: string;
  name: string;
  cities: City[];
}

export interface StatusHistory {
  id: string;
  timestamp: string;
  country: string;
  city: string;
  office: string;
  category: string;
  oldStatus: VisaStatus;
  newStatus: VisaStatus;
  source: string;
}

export interface DashboardStats {
  totalCountries: number;
  totalOffices: number;
  openCategories: number;
  closedCategories: number;
  recentlyUpdated: number;
}
