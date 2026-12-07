import React from "react";
import movies from "../movies";
import { Button } from "react-bootstrap";

export default function Banner() {
  return (
    <div className="h-50">
      <div id="banner" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className={`carousel-item active`}>
            <img
              src="banner3.jpg"
              alt="alt"
              style={{ height: "600px", width: "auto", objectFit: "fill" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>BOOK YOUR TICKETS NOW</h5>
              <p>Choose your favorite movie and book your tickets today.</p>
            </div>
          </div>
          <div className={`carousel-item active`}>
            <img
              src="banner1.jpg"
              alt="alt"
              style={{ height: "600px", width: "auto", objectFit: "fill" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>DISCOVER YOUR MOVIE</h5>
              <p>
                Get special offers when booking your favorite movie tickets.
              </p>
            </div>
          </div>
          <div className={`carousel-item active`}>
            <img
              src="banner2.jpg"
              alt="alt"
              style={{ height: "600px", width: "auto", objectFit: "fill" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>SPECIAL MOVIE TICKET</h5>
              <p>
                Get special offers when booking your favorite movie tickets.
              </p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          data-bs-target="#banner"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          data-bs-target="#banner"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* <div id="carouselExample" class="carousel slide">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="movies.png" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="movies.png" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="movies.png" class="d-block w-100" alt="..." />
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div> */}
    </div>
  );
}
