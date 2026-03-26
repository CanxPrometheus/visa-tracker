'use client';

import { useParams } from 'next/navigation';
import { getCountryByCode } from '@/lib/data-helpers';
import { OfficeCard } from '@/components/office-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function CountryDetailPage() {
  const params = useParams();
  const code = params.code as string;
  const country = getCountryByCode(code);

  if (!country) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h1 className="text-2xl font-bold mb-2">Country not found</h1>
        <p className="text-muted-foreground mb-4">
          The country you are looking for does not exist.
        </p>
        <Link href="/">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  const totalOffices = country.cities.reduce((sum, city) => sum + city.offices.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{country.name}</h1>
          <p className="text-muted-foreground mt-1">
            {country.cities.length} cities • {totalOffices} offices
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {country.cities.map((city) => (
          <Card key={city.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {city.name}
                  </CardTitle>
                  <CardDescription>
                    {city.offices.length} office{city.offices.length !== 1 ? 's' : ''}
                  </CardDescription>
                </div>
                <Badge variant="outline">{country.name}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {city.offices.map((office) => (
                  <OfficeCard
                    key={office.id}
                    office={office}
                    countryName={country.name}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
