import { Country, StatusHistory } from './types';

export const mockCountries: Country[] = [
  {
    code: 'FR',
    name: 'France',
    cities: [
      {
        name: 'Istanbul',
        offices: [
          {
            id: 'fr-istanbul-main',
            name: 'French Consulate General',
            city: 'Istanbul',
            countryCode: 'FR',
            address: 'Istiklal Caddesi No: 8, Beyoglu, Istanbul',
            phone: '+90 212 334 87 30',
            email: 'visas.istanbul-fslt@diplomatie.gouv.fr',
            categories: [
              { id: 'fr-ist-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T10:30:00Z', previousStatus: 'Limited' },
              { id: 'fr-ist-2', name: 'Long Term', status: 'Limited', lastUpdated: '2024-03-26T09:15:00Z' },
              { id: 'fr-ist-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:00:00Z' },
              { id: 'fr-ist-4', name: 'Family Reunion', status: 'Closed', lastUpdated: '2024-03-25T16:30:00Z', previousStatus: 'Limited' },
              { id: 'fr-ist-5', name: 'Work Visa', status: 'Recently Opened', lastUpdated: '2024-03-26T11:00:00Z', previousStatus: 'Closed' },
              { id: 'fr-ist-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T07:45:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Ankara',
        offices: [
          {
            id: 'fr-ankara-main',
            name: 'French Embassy',
            city: 'Ankara',
            countryCode: 'FR',
            address: 'Paris Caddesi No: 70, Kavaklidere, Ankara',
            phone: '+90 312 455 45 45',
            email: 'visas.ankara-amba@diplomatie.gouv.fr',
            categories: [
              { id: 'fr-ank-1', name: 'Short Term', status: 'Limited', lastUpdated: '2024-03-26T09:00:00Z' },
              { id: 'fr-ank-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T10:00:00Z', previousStatus: 'Closed' },
              { id: 'fr-ank-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:30:00Z' },
              { id: 'fr-ank-4', name: 'Family Reunion', status: 'Limited', lastUpdated: '2024-03-25T15:00:00Z' },
              { id: 'fr-ank-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T07:00:00Z' },
              { id: 'fr-ank-6', name: 'Premium', status: 'Closed', lastUpdated: '2024-03-25T12:00:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Izmir',
        offices: [
          {
            id: 'fr-izmir-main',
            name: 'French Consulate',
            city: 'Izmir',
            countryCode: 'FR',
            address: '1442 Sokak No: 26, Alsancak, Izmir',
            phone: '+90 232 464 18 81',
            email: 'visas.izmir@diplomatie.gouv.fr',
            categories: [
              { id: 'fr-izm-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T11:15:00Z' },
              { id: 'fr-izm-2', name: 'Long Term', status: 'Closed', lastUpdated: '2024-03-25T14:00:00Z' },
              { id: 'fr-izm-3', name: 'Student', status: 'Limited', lastUpdated: '2024-03-26T09:30:00Z' },
              { id: 'fr-izm-4', name: 'Family Reunion', status: 'Available', lastUpdated: '2024-03-26T08:15:00Z' },
              { id: 'fr-izm-5', name: 'Work Visa', status: 'Unknown', lastUpdated: '2024-03-24T10:00:00Z' },
              { id: 'fr-izm-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T10:45:00Z' },
            ]
          }
        ]
      }
    ]
  },
  {
    code: 'IT',
    name: 'Italy',
    cities: [
      {
        name: 'Istanbul',
        offices: [
          {
            id: 'it-istanbul-main',
            name: 'Italian Consulate General',
            city: 'Istanbul',
            countryCode: 'IT',
            address: 'Tomtom Kaptan Sokak No: 15, Beyoglu, Istanbul',
            phone: '+90 212 243 10 24',
            email: 'visti.istanbul@esteri.it',
            categories: [
              { id: 'it-ist-1', name: 'Short Term', status: 'Recently Opened', lastUpdated: '2024-03-26T10:00:00Z', previousStatus: 'Closed' },
              { id: 'it-ist-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T09:45:00Z' },
              { id: 'it-ist-3', name: 'Student', status: 'Limited', lastUpdated: '2024-03-26T08:20:00Z' },
              { id: 'it-ist-4', name: 'Family Reunion', status: 'Available', lastUpdated: '2024-03-26T07:30:00Z' },
              { id: 'it-ist-5', name: 'Work Visa', status: 'Closed', lastUpdated: '2024-03-25T16:00:00Z' },
              { id: 'it-ist-6', name: 'Premium', status: 'Limited', lastUpdated: '2024-03-26T11:30:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Ankara',
        offices: [
          {
            id: 'it-ankara-main',
            name: 'Italian Embassy',
            city: 'Ankara',
            countryCode: 'IT',
            address: 'Ataturk Bulvari 118, Kavaklidere, Ankara',
            phone: '+90 312 457 42 00',
            email: 'visti.ankara@esteri.it',
            categories: [
              { id: 'it-ank-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T10:30:00Z' },
              { id: 'it-ank-2', name: 'Long Term', status: 'Limited', lastUpdated: '2024-03-26T09:00:00Z' },
              { id: 'it-ank-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:45:00Z' },
              { id: 'it-ank-4', name: 'Family Reunion', status: 'Recently Opened', lastUpdated: '2024-03-26T11:00:00Z', previousStatus: 'Limited' },
              { id: 'it-ank-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T07:15:00Z' },
              { id: 'it-ank-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T10:15:00Z' },
            ]
          }
        ]
      }
    ]
  },
  {
    code: 'DE',
    name: 'Germany',
    cities: [
      {
        name: 'Istanbul',
        offices: [
          {
            id: 'de-istanbul-main',
            name: 'German Consulate General',
            city: 'Istanbul',
            countryCode: 'DE',
            address: 'Ayazpasa Cad. No: 35, Taksim, Istanbul',
            phone: '+90 212 334 61 00',
            email: 'info@istanbul.diplo.de',
            categories: [
              { id: 'de-ist-1', name: 'Short Term', status: 'Closed', lastUpdated: '2024-03-25T17:00:00Z' },
              { id: 'de-ist-2', name: 'Long Term', status: 'Limited', lastUpdated: '2024-03-26T09:30:00Z' },
              { id: 'de-ist-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T10:45:00Z' },
              { id: 'de-ist-4', name: 'Family Reunion', status: 'Limited', lastUpdated: '2024-03-26T08:00:00Z' },
              { id: 'de-ist-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T11:15:00Z' },
              { id: 'de-ist-6', name: 'Premium', status: 'Recently Opened', lastUpdated: '2024-03-26T10:00:00Z', previousStatus: 'Limited' },
            ]
          }
        ]
      },
      {
        name: 'Ankara',
        offices: [
          {
            id: 'de-ankara-main',
            name: 'German Embassy',
            city: 'Ankara',
            countryCode: 'DE',
            address: 'Ataturk Bulvari 114, Kavaklidere, Ankara',
            phone: '+90 312 455 51 00',
            email: 'info@ankara.diplo.de',
            categories: [
              { id: 'de-ank-1', name: 'Short Term', status: 'Limited', lastUpdated: '2024-03-26T09:15:00Z' },
              { id: 'de-ank-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T10:30:00Z' },
              { id: 'de-ank-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:30:00Z' },
              { id: 'de-ank-4', name: 'Family Reunion', status: 'Closed', lastUpdated: '2024-03-25T15:30:00Z' },
              { id: 'de-ank-5', name: 'Work Visa', status: 'Limited', lastUpdated: '2024-03-26T07:45:00Z' },
              { id: 'de-ank-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T11:00:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Izmir',
        offices: [
          {
            id: 'de-izmir-main',
            name: 'German Consulate',
            city: 'Izmir',
            countryCode: 'DE',
            address: 'Cumhuriyet Bulvari 152/A, Alsancak, Izmir',
            phone: '+90 232 421 66 00',
            email: 'info@izmir.diplo.de',
            categories: [
              { id: 'de-izm-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T10:15:00Z' },
              { id: 'de-izm-2', name: 'Long Term', status: 'Limited', lastUpdated: '2024-03-26T09:00:00Z' },
              { id: 'de-izm-3', name: 'Student', status: 'Recently Opened', lastUpdated: '2024-03-26T11:30:00Z', previousStatus: 'Closed' },
              { id: 'de-izm-4', name: 'Family Reunion', status: 'Available', lastUpdated: '2024-03-26T08:15:00Z' },
              { id: 'de-izm-5', name: 'Work Visa', status: 'Limited', lastUpdated: '2024-03-26T07:30:00Z' },
              { id: 'de-izm-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T10:45:00Z' },
            ]
          }
        ]
      }
    ]
  },
  {
    code: 'NL',
    name: 'Netherlands',
    cities: [
      {
        name: 'Istanbul',
        offices: [
          {
            id: 'nl-istanbul-main',
            name: 'Dutch Consulate General',
            city: 'Istanbul',
            countryCode: 'NL',
            address: 'Istiklal Caddesi No: 197, Beyoglu, Istanbul',
            phone: '+90 212 393 21 21',
            email: 'ist@minbuza.nl',
            categories: [
              { id: 'nl-ist-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T11:00:00Z' },
              { id: 'nl-ist-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T10:15:00Z' },
              { id: 'nl-ist-3', name: 'Student', status: 'Limited', lastUpdated: '2024-03-26T09:30:00Z' },
              { id: 'nl-ist-4', name: 'Family Reunion', status: 'Available', lastUpdated: '2024-03-26T08:45:00Z' },
              { id: 'nl-ist-5', name: 'Work Visa', status: 'Recently Opened', lastUpdated: '2024-03-26T11:30:00Z', previousStatus: 'Limited' },
              { id: 'nl-ist-6', name: 'Premium', status: 'Closed', lastUpdated: '2024-03-25T14:00:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Ankara',
        offices: [
          {
            id: 'nl-ankara-main',
            name: 'Dutch Embassy',
            city: 'Ankara',
            countryCode: 'NL',
            address: 'Hollanda Caddesi 5, Yildiz, Ankara',
            phone: '+90 312 409 18 00',
            email: 'ank@minbuza.nl',
            categories: [
              { id: 'nl-ank-1', name: 'Short Term', status: 'Limited', lastUpdated: '2024-03-26T09:45:00Z' },
              { id: 'nl-ank-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T10:00:00Z' },
              { id: 'nl-ank-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:15:00Z' },
              { id: 'nl-ank-4', name: 'Family Reunion', status: 'Closed', lastUpdated: '2024-03-25T16:30:00Z' },
              { id: 'nl-ank-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T07:00:00Z' },
              { id: 'nl-ank-6', name: 'Premium', status: 'Limited', lastUpdated: '2024-03-26T11:15:00Z' },
            ]
          }
        ]
      }
    ]
  },
  {
    code: 'ES',
    name: 'Spain',
    cities: [
      {
        name: 'Istanbul',
        offices: [
          {
            id: 'es-istanbul-main',
            name: 'Spanish Consulate General',
            city: 'Istanbul',
            countryCode: 'ES',
            address: 'Karanfil Araligi Sokak 16, Levent, Istanbul',
            phone: '+90 212 270 74 10',
            email: 'cog.estambul@maec.es',
            categories: [
              { id: 'es-ist-1', name: 'Short Term', status: 'Recently Opened', lastUpdated: '2024-03-26T10:30:00Z', previousStatus: 'Closed' },
              { id: 'es-ist-2', name: 'Long Term', status: 'Limited', lastUpdated: '2024-03-26T09:15:00Z' },
              { id: 'es-ist-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:30:00Z' },
              { id: 'es-ist-4', name: 'Family Reunion', status: 'Available', lastUpdated: '2024-03-26T11:15:00Z' },
              { id: 'es-ist-5', name: 'Work Visa', status: 'Closed', lastUpdated: '2024-03-25T15:00:00Z' },
              { id: 'es-ist-6', name: 'Premium', status: 'Available', lastUpdated: '2024-03-26T10:00:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Ankara',
        offices: [
          {
            id: 'es-ankara-main',
            name: 'Spanish Embassy',
            city: 'Ankara',
            countryCode: 'ES',
            address: 'Abdullah Cevdet Sokak 8, Cankaya, Ankara',
            phone: '+90 312 438 03 92',
            email: 'emb.ankara@maec.es',
            categories: [
              { id: 'es-ank-1', name: 'Short Term', status: 'Available', lastUpdated: '2024-03-26T10:45:00Z' },
              { id: 'es-ank-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T09:30:00Z' },
              { id: 'es-ank-3', name: 'Student', status: 'Limited', lastUpdated: '2024-03-26T08:00:00Z' },
              { id: 'es-ank-4', name: 'Family Reunion', status: 'Recently Opened', lastUpdated: '2024-03-26T11:30:00Z', previousStatus: 'Closed' },
              { id: 'es-ank-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T07:15:00Z' },
              { id: 'es-ank-6', name: 'Premium', status: 'Limited', lastUpdated: '2024-03-26T10:15:00Z' },
            ]
          }
        ]
      },
      {
        name: 'Izmir',
        offices: [
          {
            id: 'es-izmir-main',
            name: 'Spanish Consulate',
            city: 'Izmir',
            countryCode: 'ES',
            address: 'Cumhuriyet Bulvari 1, Konak, Izmir',
            phone: '+90 232 484 43 00',
            email: 'cog.izmir@maec.es',
            categories: [
              { id: 'es-izm-1', name: 'Short Term', status: 'Limited', lastUpdated: '2024-03-26T09:45:00Z' },
              { id: 'es-izm-2', name: 'Long Term', status: 'Available', lastUpdated: '2024-03-26T10:30:00Z' },
              { id: 'es-izm-3', name: 'Student', status: 'Available', lastUpdated: '2024-03-26T08:45:00Z' },
              { id: 'es-izm-4', name: 'Family Reunion', status: 'Closed', lastUpdated: '2024-03-25T14:30:00Z' },
              { id: 'es-izm-5', name: 'Work Visa', status: 'Available', lastUpdated: '2024-03-26T11:00:00Z' },
              { id: 'es-izm-6', name: 'Premium', status: 'Unknown', lastUpdated: '2024-03-24T12:00:00Z' },
            ]
          }
        ]
      }
    ]
  }
];

export const mockStatusHistory: StatusHistory[] = [
  {
    id: 'h-1',
    timestamp: '2024-03-26T11:30:00Z',
    country: 'Netherlands',
    city: 'Istanbul',
    office: 'Dutch Consulate General',
    category: 'Work Visa',
    oldStatus: 'Limited',
    newStatus: 'Recently Opened',
    source: 'Auto-check'
  },
  {
    id: 'h-2',
    timestamp: '2024-03-26T11:30:00Z',
    country: 'Spain',
    city: 'Ankara',
    office: 'Spanish Embassy',
    category: 'Family Reunion',
    oldStatus: 'Closed',
    newStatus: 'Recently Opened',
    source: 'Manual update'
  },
  {
    id: 'h-3',
    timestamp: '2024-03-26T11:15:00Z',
    country: 'Germany',
    city: 'Istanbul',
    office: 'German Consulate General',
    category: 'Work Visa',
    oldStatus: 'Limited',
    newStatus: 'Available',
    source: 'Auto-check'
  },
  {
    id: 'h-4',
    timestamp: '2024-03-26T11:00:00Z',
    country: 'France',
    city: 'Istanbul',
    office: 'French Consulate General',
    category: 'Work Visa',
    oldStatus: 'Closed',
    newStatus: 'Recently Opened',
    source: 'Auto-check'
  },
  {
    id: 'h-5',
    timestamp: '2024-03-26T11:00:00Z',
    country: 'Italy',
    city: 'Ankara',
    office: 'Italian Embassy',
    category: 'Family Reunion',
    oldStatus: 'Limited',
    newStatus: 'Recently Opened',
    source: 'Manual update'
  },
  {
    id: 'h-6',
    timestamp: '2024-03-26T10:30:00Z',
    country: 'Spain',
    city: 'Istanbul',
    office: 'Spanish Consulate General',
    category: 'Short Term',
    oldStatus: 'Closed',
    newStatus: 'Recently Opened',
    source: 'Auto-check'
  },
  {
    id: 'h-7',
    timestamp: '2024-03-26T10:30:00Z',
    country: 'France',
    city: 'Istanbul',
    office: 'French Consulate General',
    category: 'Short Term',
    oldStatus: 'Limited',
    newStatus: 'Available',
    source: 'Auto-check'
  },
  {
    id: 'h-8',
    timestamp: '2024-03-26T10:00:00Z',
    country: 'Germany',
    city: 'Istanbul',
    office: 'German Consulate General',
    category: 'Premium',
    oldStatus: 'Limited',
    newStatus: 'Recently Opened',
    source: 'Manual update'
  },
  {
    id: 'h-9',
    timestamp: '2024-03-26T10:00:00Z',
    country: 'Italy',
    city: 'Istanbul',
    office: 'Italian Consulate General',
    category: 'Short Term',
    oldStatus: 'Closed',
    newStatus: 'Recently Opened',
    source: 'Auto-check'
  },
  {
    id: 'h-10',
    timestamp: '2024-03-26T10:00:00Z',
    country: 'France',
    city: 'Ankara',
    office: 'French Embassy',
    category: 'Long Term',
    oldStatus: 'Closed',
    newStatus: 'Available',
    source: 'Auto-check'
  },
  {
    id: 'h-11',
    timestamp: '2024-03-25T17:00:00Z',
    country: 'Germany',
    city: 'Istanbul',
    office: 'German Consulate General',
    category: 'Short Term',
    oldStatus: 'Limited',
    newStatus: 'Closed',
    source: 'Auto-check'
  },
  {
    id: 'h-12',
    timestamp: '2024-03-25T16:30:00Z',
    country: 'France',
    city: 'Istanbul',
    office: 'French Consulate General',
    category: 'Family Reunion',
    oldStatus: 'Limited',
    newStatus: 'Closed',
    source: 'Auto-check'
  },
  {
    id: 'h-13',
    timestamp: '2024-03-25T16:00:00Z',
    country: 'Italy',
    city: 'Istanbul',
    office: 'Italian Consulate General',
    category: 'Work Visa',
    oldStatus: 'Limited',
    newStatus: 'Closed',
    source: 'Auto-check'
  },
  {
    id: 'h-14',
    timestamp: '2024-03-25T15:30:00Z',
    country: 'Germany',
    city: 'Ankara',
    office: 'German Embassy',
    category: 'Family Reunion',
    oldStatus: 'Limited',
    newStatus: 'Closed',
    source: 'Auto-check'
  },
  {
    id: 'h-15',
    timestamp: '2024-03-25T15:00:00Z',
    country: 'Spain',
    city: 'Istanbul',
    office: 'Spanish Consulate General',
    category: 'Work Visa',
    oldStatus: 'Available',
    newStatus: 'Closed',
    source: 'Auto-check'
  }
];
