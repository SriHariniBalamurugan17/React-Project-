import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { date = "" } = location.state || {};
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "http://api.aviationstack.com/v1/flights?access_key=a6d63334ecaef310381aae2fad24f0a0"
    )
      .then((res) => res.json())
      .then((data) => {
        if (!data.data) {
          setLoading(false);
          return;
        }

        // ✅ FILTER VALID DATA
        const validFlights = data.data.filter(
          (f) =>
            f.airline?.name &&
            f.flight?.iata &&
            f.departure?.airport &&
            f.arrival?.airport
        );

        // ✅ FINAL MAPPING WITH TIME
        const formattedFlights = validFlights.slice(0, 6).map((f, index) => {
          // ⏰ Generate different times
          const hour = 6 + index * 2; // 6AM, 8AM, 10AM...
          const time = `${hour}:00 ${hour < 12 ? "AM" : "PM"}`;

          return {
            airline: f.airline.name,
            flightNumber: f.flight.iata,
            from: f.departure.airport,
            to: f.arrival.airport,

            departureTime: time, // ✅ ADDED

            // ✅ STATUS FIXED
            status:
              f.flight_status === "scheduled"
                ? "Scheduled"
                : f.flight_status === "active"
                ? "In Air"
                : f.flight_status === "landed"
                ? "Arrived"
                : f.flight_status === "cancelled"
                ? "Cancelled"
                : f.flight_status === "delayed"
                ? "Delayed"
                : "Unknown",

            price: Math.floor(Math.random() * 5000) + 4000
          };
        });

        setFlights(formattedFlights);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>✈️ Available Flights</h2>
      <p>📅 {date}</p>

      <hr />

      {/* ✅ LOADING FIX */}
      {loading ? (
        <p>⏳ Loading flights...</p>
      ) : flights.length === 0 ? (
        <p>❌ No flights available</p>
      ) : (
        flights.map((f, i) => (
          <div
            key={i}
            style={{
              margin: "20px 0",
              padding: "15px",
              borderRadius: "10px",
              background: "#f3f3f3"
            }}
          >
            <h3>{f.airline} - ₹{f.price}</h3>

            <p>🔢 Flight No: {f.flightNumber}</p>

            <p>📍 {f.from} → {f.to}</p>

            {/* ✅ TIME ADDED */}
            <p>🕒 Time: {f.departureTime}</p>

            <p>📊 Status: {f.status}</p>

            {/* ✅ BOOK BUTTON */}
            <button
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
              onClick={() =>
                navigate("/booking", {
                  state: f
                })
              }
            >
              Book Now
            </button>
          </div>
        ))
      )}
    </div>
  );
}
