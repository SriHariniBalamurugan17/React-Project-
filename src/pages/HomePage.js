import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;

    if (selectedDate) {
      navigate("/results", {
        state: { date: selectedDate }
      });
    }
  };

  return (
    <div
      style={{
        height: "100vh",
       background:"background: linear-gradient(to right, #aab4c3, #94a0b2);",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "350px"
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#333" }}>
          ✈️ Flight Booking
        </h1>

        <p style={{ marginBottom: "15px", color: "#555" }}>
          Select your travel date
        </p>

        <input
          type="date"
          onChange={handleDateChange}
          min={new Date().toISOString().split("T")[0]}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "100%",
            cursor: "pointer"
          }}
        />

        <p style={{ marginTop: "15px", fontSize: "12px", color: "#888" }}>
          📅 Choose a date to see flights
        </p>
      </div>
    </div>
  );
}