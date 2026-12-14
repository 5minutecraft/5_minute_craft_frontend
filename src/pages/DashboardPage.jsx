import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { reservationApi } from '../services/api';
import DashboardHeaderSection from '../sections/dashboard/DashboardHeaderSection';
import UserStatsRow from '../components/dashboard/UserStatsRow';
import NextReservationBanner from '../components/dashboard/NextReservationBanner';
import UserReservationsSection from '../sections/dashboard/UserReservationsSection';
import {
  getNextUpcomingReservation,
  normalizeReservation,
} from '../utils/dashboardHelpers';

export default function DashboardPage() {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    reservationApi
      .list(token)
      .then((list) => setReservations(list.map(normalizeReservation)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const handleEdit = (reservation) => {
    navigate('/booking', { state: { reservation: reservation.raw } });
  };

  const handleCancel = async (reservation) => {
    if (!window.confirm(`Anulezi rezervarea ${reservation.code} (${reservation.facility})?`)) {
      return;
    }
    setError('');
    try {
      await reservationApi.remove(reservation.id, token);
      setReservations((prev) => prev.filter((r) => r.id !== reservation.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const nextReservation = useMemo(
    () => getNextUpcomingReservation(reservations),
    [reservations],
  );

  const confirmedCount = reservations.filter((r) => r.status === 'confirmat').length;
  const pendingCount = reservations.filter((r) => r.status === 'asteptare').length;
  const cancelledCount = reservations.filter((r) => r.status === 'anulat').length;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-6 py-6 space-y-8 flex-1">
        <DashboardHeaderSection
          user={user}
          onNewBooking={() => navigate('/booking')}
        />

        {error && (
          <div role="alert" className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
            {error}
          </div>
        )}

        <NextReservationBanner
          reservation={nextReservation}
          onEdit={handleEdit}
          onNewBooking={() => navigate('/booking')}
        />

        <UserStatsRow
          totalCount={reservations.length}
          confirmedCount={confirmedCount}
          pendingCount={pendingCount}
          cancelledCount={cancelledCount}
        />

        <UserReservationsSection
          reservations={reservations}
          pendingCount={pendingCount}
          loading={loading}
          onEdit={handleEdit}
          onCancel={handleCancel}
        />
      </main>

      <Footer />
    </div>
  );
}
