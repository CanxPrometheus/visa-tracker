'use client';

import { Office } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from './status-badge';
import { formatTimeAgo } from '@/lib/data-helpers';
import { MapPin, Building2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState } from 'react';

interface OfficeCardProps {
  office: Office;
  countryName: string;
}

export function OfficeCard({ office, countryName }: OfficeCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const mostRecentUpdate = office.categories.reduce((latest, category) => {
    return new Date(category.lastUpdated) > new Date(latest.lastUpdated)
      ? category
      : latest;
  }, office.categories[0]);

  const availableCount = office.categories.filter(
    c => c.status === 'Available' || c.status === 'Recently Opened'
  ).length;

  return (
    <Card className="hover:shadow-lg transition-all duration-200 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-lg">{office.name}</CardTitle>
            </div>
            <CardDescription className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {office.city}, {countryName}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className="shrink-0"
          >
            <Star
              className={`h-4 w-4 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`}
            />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Available categories:</span>
          <span className="font-semibold text-green-600 dark:text-green-400">
            {availableCount} / {office.categories.length}
          </span>
        </div>

        <div className="space-y-2">
          {office.categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <span className="text-sm font-medium">{category.name}</span>
              <StatusBadge status={category.status} />
            </div>
          ))}
        </div>

        <div className="pt-3 border-t flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Updated {formatTimeAgo(mostRecentUpdate.lastUpdated)}
          </span>
          <Link href={`/office/${office.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
