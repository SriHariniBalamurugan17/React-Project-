import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ResultsPage from "./pages/ResultsPage";
import FlightDetailsPage from "./pages/FlightDetailsPage";
import BookingPage from "./pages/BookingPage";
import TicketPage from "./pages/TicketPage";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/details" element={<FlightDetailsPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/ticket" element={<TicketPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;