import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const flight = location.state || {};

  // ✅ FIX: Dynamic seats (5–25 if API doesn't give)
  const seatsAvailable =
    flight.seatsAvailable || Math.floor(Math.random() * 20) + 5;

  const [seatCount, setSeatCount] = useState(1);
  const [passengers, setPassengers] = useState([
    { name: "", age: "" }
  ]);

  // ✅ HANDLE SEAT CHANGE
  const handleSeatChange = (e) => {
    const count = Number(e.target.value);
    setSeatCount(count);

    const newPassengers = [];
    for (let i = 0; i < count; i++) {
      newPassengers.push({ name: "", age: "" });
    }
    setPassengers(newPassengers);
  };

  // ✅ HANDLE INPUT CHANGE
  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  // 💸 PRICE CALCULATION
  const basePrice = (flight.price || 0) * seatCount;
  const gst = basePrice * 0.05;
  const total = basePrice + gst;

  // ✅ SUBMIT
  const handleSubmit = () => {
    if (seatCount > seatsAvailable) {
      alert("Not enough seats available!");
      return;
    }

    for (let p of passengers) {
      if (!p.name || !p.age) {
        alert("Fill all details");
        return;
      }
    }

    navigate("/ticket", {
      state: {
        ...flight,
        passengers,
        seatCount,
        total
      }
    });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🧍 Passenger Details</h2>

      <h3>{flight.airline}</h3>
      <p>📍 {flight.from} → {flight.to}</p>
      <p>🕒 {flight.departureTime}</p>

      {/* ✅ FIXED SEATS DISPLAY */}
      <p>💺 Available Seats: {seatsAvailable}</p>

      <hr />

      {/* ✅ SEAT SELECT */}
      <label>Select Seats: </label>
      <select value={seatCount} onChange={handleSeatChange}>
        {[...Array(seatsAvailable)].map((_, i) => (
          <option key={i} value={i + 1}>
            {i + 1}
          </option>
        ))}
      </select>

      <br /><br />

      {/* ✅ PASSENGERS */}
      {passengers.map((p, index) => (
        <div key={index}>
          <h4>Passenger {index + 1}</h4>

          <input
            type="text"
            placeholder="Name"
            value={p.name}
            onChange={(e) =>
              handleChange(index, "name", e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Age"
            value={p.age}
            onChange={(e) =>
              handleChange(index, "age", e.target.value)
            }
          />

          <br /><br />
        </div>
      ))}

      {/* 💸 BILL */}
      <h3>💰 Bill Summary</h3>
      <p>Base Price: ₹{basePrice}</p>
      <p>GST (5%): ₹{gst.toFixed(0)}</p>
      <h2>Total: ₹{total.toFixed(0)}</h2>

      <button
        style={{
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
        onClick={handleSubmit}
      >
        Confirm Booking
      </button>
    </div>
  );
}