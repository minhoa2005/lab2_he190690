import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import movies from "./movies";
import Footer from "./components/Footer";

function App() {
  const [data, setData] = useState(movies);
  const [num, setNum] = useState(0);
  const handleBuyTicket = (id) => {
    setData(
      (prev) =>
        prev.map((m) => {
          if (m.id === id) {
            if (m.availableTickets === 0) {
              m.status = "OUT OF STOCK";
            } else {
              m.availableTickets = m.availableTickets - 1;
              m.soldTickets = m.soldTickets + 1;
            }
          }
          return m;
        }),
      setNum((prev) => {
        return prev + 1;
      }),
    );
  };
  return (
    <div className="text-center">
      <Header num={num} />
      <Banner />
      <MovieList movies={data} buyTicket={handleBuyTicket} />
      <Footer />
    </div>
  );
}

export default App;
