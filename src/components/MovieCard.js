import React from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
} from "react-bootstrap";

export default function MovieCard({ data, buyTicket }) {
  return (
    <Card style={{ width: "24%" }}>
      <CardHeader>
        <img src="movies.png" className="img-fluid" alt="alt" />
        <h3>{data.name}</h3>
      </CardHeader>
      <CardBody>
        <p>Genre: {data.genre}</p>
        <p>Price: {data.price}</p>
        <p
          className={`badge ${data.availableTickets <= 0 ? "text-bg-danger" : "text-bg-success"}`}
        >
          Status: {data.availableTickets <= 0 ? "OUT OF STOCK" : data.status}
        </p>
        <p>Available: {data.availableTickets}</p>
      </CardBody>
      <CardFooter>
        <Button onClick={() => buyTicket(data.id)}>Buy Ticket</Button>
      </CardFooter>
    </Card>
  );
}
