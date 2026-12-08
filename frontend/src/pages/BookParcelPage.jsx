import { useState } from 'react';

const PLACEHOLDER_HUBS = [
  { _id: 'hub-1', name: 'Ahmedabad Central Hub', city: 'Ahmedabad', isOperational: true },
  { _id: 'hub-2', name: 'Surat Express Hub', city: 'Surat', isOperational: true },
];

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState(PLACEHOLDER_HUBS[0]._id);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');

  const numericWeight = Number(weightKg);
  const isExpress = serviceType === 'express';
  const estimatedCharge =
    weightKg !== '' && !Number.isNaN(numericWeight) && numericWeight > 0
      ? Math.round((50 + 20 * numericWeight) * (isExpress ? 1.5 : 1))
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      `Ready to book from ${originHubId} to ${destinationCity} (${numericWeight} kg, ${serviceType}) — ₹${estimatedCharge}`
    );
  };

  return (
    <section className="page-card">
      <h1>Book a Parcel</h1>
      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          Origin Hub
          <select
            value={originHubId}
            onChange={(e) => setOriginHubId(e.target.value)}
            required
          >
            {PLACEHOLDER_HUBS.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} ({hub.city})
              </option>
            ))}
          </select>
        </label>

        <label>
          Destination City
          <input
            type="text"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            placeholder="e.g. Mumbai"
            required
          />
        </label>

        <label>
          Weight (kg)
          <input
            type="number"
            step="0.1"
            min="0.1"
            max="30"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
        </label>

        <label>
          Service Type
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
          >
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </label>

        <p className="estimate-banner">Estimated charge: ₹{estimatedCharge}</p>

        {message && <p className="success-text">{message}</p>}

        <button type="submit" className="btn-primary">
          Book Parcel
        </button>
      </form>
    </section>
  );
}
