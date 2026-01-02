import { useEffect, useState } from "react";
import { fetchSlots, bookSlot } from "../services/api";
import SlotCard from "../components/SlotCard";

function BookingPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingId, setBookingId] = useState(null); // ID of slot being booked

  // Fetch slots on mount
  useEffect(() => {
    const loadSlots = async () => {
      try {
        setLoading(true);
        const res = await fetchSlots();
        setSlots(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch slots. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadSlots();
  }, []);

  // Handle booking a slot
  const handleBook = async (id) => {
    try {
      setBookingId(id); // mark booking in progress
      await bookSlot(id); // API call to book
      const res = await fetchSlots(); // fetch updated slots
      setSlots(res.data);
    } catch (err) {
      console.error(err);
      setError("Booking failed. Please try again.");
    } finally {
      setBookingId(null);
    }
  };

  if (loading) return <p className="p-6 text-center">Loading slots...</p>;
  if (error)
    return (
      <p className="p-6 text-center text-red-500 font-semibold">{error}</p>
    );

  // Filter only available slots
  const availableSlots = slots.filter((slot) => slot.available);

  if (availableSlots.length === 0)
    return <p className="p-6 text-center font-semibold">No slots available.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Booking App</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {availableSlots.map((slot) => (
          <SlotCard
            key={slot.id}
            slot={slot}
            onBook={handleBook}
            disabled={bookingId === slot.id}
          />
        ))}
      </div>
    </div>
  );
}

export default BookingPage;
