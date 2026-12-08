import { useState } from 'react';
import ParcelCard from '../components/ParcelCard';

const INITIAL_PARCELS = [
  {
    _id: 'sample-1',
    trackingId: 'SP170000000101',
    destinationCity: 'Mumbai',
    weightKg: 2,
    serviceType: 'express',
    status: 'booked',
    charge: 135,
  },
  {
    _id: 'sample-2',
    trackingId: 'SP170000000202',
    destinationCity: 'Pune',
    weightKg: 4,
    serviceType: 'standard',
    status: 'in-transit',
    charge: 130,
  },
];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(INITIAL_PARCELS);

  const handleCancel = (trackingId) => {
    setParcels((prev) =>
      prev.map((p) =>
        p.trackingId === trackingId ? { ...p, status: 'cancelled' } : p
      )
    );
  };

  return (
    <section>
      <h1>My Parcels</h1>
      <div className="parcel-grid">
        {parcels.map((parcel) => (
          <ParcelCard
            key={parcel.trackingId}
            trackingId={parcel.trackingId}
            destinationCity={parcel.destinationCity}
            weightKg={parcel.weightKg}
            serviceType={parcel.serviceType}
            status={parcel.status}
            charge={parcel.charge}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </section>
  );
}
