'use client';

import { useParams } from 'next/navigation';
import { getOfficeById, formatTimeAgo } from '@/lib/data-helpers';
import { StatusBadge } from '@/components/status-badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2, MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function OfficeDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const office = getOfficeById(id);

  if (!office) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h1 className="text-2xl font-bold mb-2">Office not found</h1>
        <p className="text-muted-foreground mb-4">
          The office you are looking for does not exist.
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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Building2 className="h-8 w-8" />
            {office.name}
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {office.city}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>Office details and contact</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {office.address && (
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Address</p>
                <p className="text-sm">{office.address}</p>
              </div>
            )}
            {office.phone && (
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  Phone
                </p>
                <p className="text-sm">{office.phone}</p>
              </div>
            )}
            {office.email && (
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  Email
                </p>
                <p className="text-sm">{office.email}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Visa Categories Status</CardTitle>
            <CardDescription>
              Current availability for all visa categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Previous Status</TableHead>
                  <TableHead>Last Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {office.categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>
                      <StatusBadge status={category.status} />
                    </TableCell>
                    <TableCell>
                      {category.previousStatus ? (
                        <div className="flex items-center gap-2">
                          <StatusBadge status={category.previousStatus} />
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatTimeAgo(category.lastUpdated)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status History</CardTitle>
          <CardDescription>Recent changes to visa category availability</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {office.categories
              .filter((cat) => cat.previousStatus)
              .map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-4 rounded-lg border"
                >
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Changed {formatTimeAgo(category.lastUpdated)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={category.previousStatus!} />
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <StatusBadge status={category.status} />
                  </div>
                </div>
              ))}
            {office.categories.filter((cat) => cat.previousStatus).length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No status changes recorded
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
