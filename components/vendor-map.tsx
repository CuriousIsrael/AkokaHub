'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Vendor {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  specialties: string[];
  priceRange: string;
  rating: number;
}

const L = dynamic(() => import('leaflet'), { ssr: false });

export function VendorMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    // Load vendor data from API
    const loadVendors = async () => {
      try {
        const response = await fetch('/api/vendors');
        if (response.ok) {
          const data = await response.json();
          setVendors(data.vendors || []);
        }
      } catch (error) {
        console.error('[v0] Error loading vendors:', error);
      }
    };
    
    loadVendors();
  }, []);

  useEffect(() => {
    if (!isLoaded || !mapRef.current || vendors.length === 0 || !L) return;

    const initMap = async () => {
      const leaflet = await L;
      
      const unilagLat = 6.5024;
      const unilagLng = 3.1485;

      if (mapInstance.current) {
        mapInstance.current.remove();
      }

      mapInstance.current = leaflet.map(mapRef.current).setView([unilagLat, unilagLng], 16);

      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstance.current);

      vendors.forEach((vendor) => {
        const marker = leaflet.marker([vendor.coordinates.lat, vendor.coordinates.lng], {
          title: vendor.name,
        }).addTo(mapInstance.current);

        marker.bindPopup(
          `<div style="font-size:12px"><strong>${vendor.name}</strong><br/>${vendor.location}<br/>${vendor.priceRange}</div>`
        );

        marker.on('click', () => {
          setSelectedVendor(vendor);
        });
      });
    };

    initMap();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [vendors, isLoaded]);

  return (
    <div className="flex gap-4 h-full w-full">
      <div ref={mapRef} className="flex-1 rounded-lg overflow-hidden bg-gray-100 min-h-96" />
      {selectedVendor && (
        <Card className="w-80 p-4 bg-card border-border overflow-y-auto h-fit">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {selectedVendor.name}
          </h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground">Location</p>
              <p>{selectedVendor.location}</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Specialties</p>
              <p>{selectedVendor.specialties.join(', ')}</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Price Range</p>
              <p>{selectedVendor.priceRange}</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Rating</p>
              <p>{'★'.repeat(Math.floor(selectedVendor.rating))} ({selectedVendor.rating}/5)</p>
            </div>
            <Button
              onClick={() => setSelectedVendor(null)}
              className="w-full mt-4 bg-primary hover:bg-secondary"
            >
              Close
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
