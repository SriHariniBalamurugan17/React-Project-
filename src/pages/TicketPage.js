import { useLocation } from "react-router-dom";

export default function TicketPage() {
  const location = useLocation();
  const data = location.state || {};

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>🎟️ Flight Ticket</h2>

      <h3>{data.airline}</h3>

      <p>🔢 {data.flightNumber}</p>

      <p>📍 {data.from} → {data.to}</p>

      <p>🕒 {data.departureTime}</p>

      {/* ❌ OLD (REMOVE THIS) */}
      {/* <p>💰 ₹{data.price}</p> */}

      {/* ✅ NEW PRICE DETAILS */}
      <p>🪑 Seats Booked: {data.seatCount}</p>

      <h3>💰 Total Paid: ₹{data.total}</h3>

      <hr />

      {/* ✅ Multiple passengers */}
      {data.passengers?.map((p, i) => (
        <p key={i}>
          👤 {p.name} (Age: {p.age})
        </p>
      ))}

      <h3 style={{ color: "green" }}>
        ✅ Booking Confirmed
      </h3>
    </div>
  );
}