import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function FlightDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const flight = location.state;

  const [seats, setSeats] = useState(1);

  if (!flight) return <h2>No flight selected</h2>;

  const { airline, price, selectedTime, seatsAvailable, from, to } = flight;

  const base = price * seats;
  const gst = base * 0.05;
  const total = base + gst;

  const isAvailable = seatsAvailable > 0;
  const isValidSeats = seats <= seatsAvailable;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{airline}</h2>

      <p>📍 {from} → {to}</p>
      <p>🕒 {selectedTime}</p>

      {/* Availability Status */}
      <h3>
        {isAvailable ? "✅ Flight Available" : "❌ No Flights Available"}
      </h3>

      {isAvailable && (
        <>
          <p>Available Seats: {seatsAvailable}</p>

          <input
            type="number"
            min="1"
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
          />

          {/* Seat validation */}
          <p>
            {isValidSeats
              ? "✅ Seats Available"
              : `❌ Only ${seatsAvailable} seats available`}
          </p>

          <p>Subtotal: ₹{base}</p>
          <p>GST (5%): ₹{gst}</p>
          <h3>Total: ₹{total}</h3>

          <button
            disabled={!isValidSeats}
            onClick={() =>
              navigate("/booking", {
                state: {
                  airline,
                  price,
                  seats,
                  selectedTime,
                  from,
                  to
                }
              })
            }
          >
            Book Now
          </button>
        </>
      )}
    </div>
  );
}