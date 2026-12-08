import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../api';

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [loadingHubs, setLoadingHubs] = useState(true);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  useEffect(() => {
    let active = true;
    async function fetchHubs() {
      setLoadingHubs(true);
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Failed to load hubs');
        }
        if (active) {
          const list = data.hubs || [];
          setHubs(list);
          const firstOperational = list.find((h) => h.isOperational);
          if (firstOperational) {
            setOriginHubId(firstOperational._id);
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load hubs');
        }
      } finally {
        if (active) {
          setLoadingHubs(false);
        }
      }
    }
    fetchHubs();
    return () => {
      active = false;
    };
  }, []);

  const numericWeight = Number(weightKg);
  const isExpress = serviceType === 'express';
  const estimatedCharge =
    weightKg !== '' && !Number.isNaN(numericWeight) && numericWeight > 0
      ? Math.round((50 + 20 * numericWeight) * (isExpress ? 1.5 : 1))
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      if (res.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to book parcel');
      }

      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('1');
      setServiceType('standard');
    } catch (err) {
      setError(err.message || 'Failed to book parcel');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-card">
      <h1>Book a Parcel</h1>

      {loadingHubs ? (
        <p>Loading hubs...</p>
      ) : (
        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Origin Hub
            <select
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
              required
            >
              {hubs.map((hub) => (
                <option
                  key={hub._id}
                  value={hub._id}
                  disabled={!hub.isOperational}
                >
                  {hub.name} ({hub.city})
                  {!hub.isOperational ? ' — Non-operational' : ''}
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

          {error && <p className="error-text">{error}</p>}
          {bookedTrackingId && (
            <p className="success-text">
              Parcel booked successfully! Tracking ID:{' '}
              <strong>{bookedTrackingId}</strong>
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={submitting || !originHubId}
          >
            {submitting ? 'Booking...' : 'Book Parcel'}
          </button>
        </form>
      )}
    </section>
  );
}
