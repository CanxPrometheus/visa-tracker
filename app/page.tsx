'use client';

import { useState, useMemo } from 'react';
import { mockCountries, mockStatusHistory } from '@/lib/mock-data';
import { getDashboardStats } from '@/lib/data-helpers';
import { StatCard } from '@/components/stat-card';
import { OfficeCard } from '@/components/office-card';
import { ActivityTimeline } from '@/components/activity-timeline';
import { FilterBar } from '@/components/filter-bar';
import { Globe, Building2, CircleCheck as CheckCircle2, Circle as XCircle, Clock, TrendingUp } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const stats = getDashboardStats();

  const allCountryNames = mockCountries.map((c) => c.name);
  const allCityNames = Array.from(
    new Set(mockCountries.flatMap((c) => c.cities.map((city) => city.name)))
  );

  const filteredOffices = useMemo(() => {
    let offices: Array<{ office: any; countryName: string }> = [];

    mockCountries.forEach((country) => {
      if (selectedCountry !== 'all' && country.name !== selectedCountry) return;

      country.cities.forEach((city) => {
        if (selectedCity !== 'all' && city.name !== selectedCity) return;

        city.offices.forEach((office) => {
          const matchesSearch =
            searchTerm === '' ||
            office.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            office.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            office.categories.some((cat) =>
              cat.name.toLowerCase().includes(searchTerm.toLowerCase())
            );

          const matchesStatus =
            selectedStatus === 'all' ||
            office.categories.some((cat) => cat.status === selectedStatus);

          if (matchesSearch && matchesStatus) {
            offices.push({ office, countryName: country.name });
          }
        });
      });
    });

    return offices;
  }, [searchTerm, selectedCountry, selectedCity, selectedStatus]);

  const statusDistribution = useMemo(() => {
    const distribution = {
      Available: 0,
      'Recently Opened': 0,
      Limited: 0,
      Closed: 0,
      Unknown: 0,
    };

    mockCountries.forEach((country) => {
      country.cities.forEach((city) => {
        city.offices.forEach((office) => {
          office.categories.forEach((category) => {
            distribution[category.status]++;
          });
        });
      });
    });

    return distribution;
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Monitor visa appointment availability across all offices
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Total Countries"
          value={stats.totalCountries}
          icon={Globe}
          description="Tracking appointments"
        />
        <StatCard
          title="Total Offices"
          value={stats.totalOffices}
          icon={Building2}
          description="Consulates & embassies"
        />
        <StatCard
          title="Open Categories"
          value={stats.openCategories}
          icon={CheckCircle2}
          description="Available or recently opened"
        />
        <StatCard
          title="Closed Categories"
          value={stats.closedCategories}
          icon={XCircle}
          description="Currently unavailable"
        />
        <StatCard
          title="Recently Updated"
          value={stats.recentlyUpdated}
          icon={Clock}
          description="In last 6 hours"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Offices</CardTitle>
              <CardDescription>
                Showing {filteredOffices.length} of {stats.totalOffices} offices
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FilterBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCountry={selectedCountry}
                onCountryChange={setSelectedCountry}
                selectedCity={selectedCity}
                onCityChange={setSelectedCity}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                countries={allCountryNames}
                cities={allCityNames}
              />
            </CardContent>
          </Card>

          <Tabs defaultValue="grid" className="w-full">
            <TabsList>
              <TabsTrigger value="grid">Grid View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
            <TabsContent value="grid" className="space-y-4 mt-4">
              <div className="grid gap-4 md:grid-cols-2">
                {filteredOffices.length > 0 ? (
                  filteredOffices.map(({ office, countryName }) => (
                    <OfficeCard
                      key={office.id}
                      office={office}
                      countryName={countryName}
                    />
                  ))
                ) : (
                  <div className="col-span-2 text-center py-12">
                    <p className="text-muted-foreground">
                      No offices found matching your filters
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="list" className="space-y-4 mt-4">
              {filteredOffices.length > 0 ? (
                filteredOffices.map(({ office, countryName }) => (
                  <OfficeCard
                    key={office.id}
                    office={office}
                    countryName={countryName}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    No offices found matching your filters
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <ActivityTimeline activities={mockStatusHistory} limit={8} />

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(statusDistribution).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{status}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          status === 'Available'
                            ? 'bg-green-600'
                            : status === 'Recently Opened'
                            ? 'bg-blue-600'
                            : status === 'Limited'
                            ? 'bg-yellow-600'
                            : status === 'Closed'
                            ? 'bg-red-600'
                            : 'bg-gray-600'
                        }`}
                        style={{
                          width: `${(count / Object.values(statusDistribution).reduce((a, b) => a + b, 0)) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-8 text-right">
                      {count}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
