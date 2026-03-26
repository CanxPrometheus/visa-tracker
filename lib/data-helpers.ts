import { mockCountries, mockStatusHistory } from './mock-data';
import { DashboardStats, Office, VisaCategory, Country } from './types';

export function getDashboardStats(): DashboardStats {
  const allOffices = getAllOffices();
  const allCategories = getAllCategories();

  const openCategories = allCategories.filter(c =>
    c.status === 'Available' || c.status === 'Recently Opened'
  ).length;

  const closedCategories = allCategories.filter(c =>
    c.status === 'Closed'
  ).length;

  const recentlyUpdated = allCategories.filter(c => {
    const updateTime = new Date(c.lastUpdated);
    const now = new Date();
    const hoursDiff = (now.getTime() - updateTime.getTime()) / (1000 * 60 * 60);
    return hoursDiff <= 6;
  }).length;

  return {
    totalCountries: mockCountries.length,
    totalOffices: allOffices.length,
    openCategories,
    closedCategories,
    recentlyUpdated
  };
}

export function getAllOffices(): Office[] {
  const offices: Office[] = [];
  mockCountries.forEach(country => {
    country.cities.forEach(city => {
      offices.push(...city.offices);
    });
  });
  return offices;
}

export function getAllCategories(): VisaCategory[] {
  const categories: VisaCategory[] = [];
  getAllOffices().forEach(office => {
    categories.push(...office.categories);
  });
  return categories;
}

export function getOfficeById(id: string): Office | undefined {
  return getAllOffices().find(office => office.id === id);
}

export function getCountryByCode(code: string): Country | undefined {
  return mockCountries.find(country => country.code === code);
}

export function getRecentActivity(limit: number = 10) {
  return mockStatusHistory.slice(0, limit);
}

export function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return then.toLocaleDateString();
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'Available':
      return 'success';
    case 'Recently Opened':
      return 'info';
    case 'Limited':
      return 'warning';
    case 'Closed':
      return 'error';
    case 'Unknown':
      return 'default';
    default:
      return 'default';
  }
}
