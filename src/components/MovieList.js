import React from "react";
import MovieCard from "./MovieCard";
import { Button } from "react-bootstrap";

export default function MovieList({ movies, buyTicket }) {
  return (
    <div>
      <h1>Now Showing</h1>
      <div className="d-flex flex-wrap gap-5 justify-content-center">
        {movies.map((m) => (
          <>
            <MovieCard data={m} buyTicket={buyTicket} />
          </>
        ))}
      </div>
    </div>
  );
}
