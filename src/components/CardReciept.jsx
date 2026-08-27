import { airports } from "../api/flightData";
import styles from "./CardReciept.module.css";

export default function CardReciept({ onSelectded, flight }) {
  const date = new Date(flight.legs[0].departure_time).toLocaleDateString(
    "en-us",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );

  let arrFlight = flight.legs[0].arrival_airport;
  if (flight.legs.length > 1) {
    arrFlight = flight.legs[flight.legs.length - 1].arrival_airport;
  }
  const dCity = airports.find(
    (item) => item.code === flight.legs[0].departure_airport,
  );
  const aCity = airports.find((item) => item.code === arrFlight);
  return (
    <section className={styles.cardContainer}>
      <div className={styles.cardDetails}>
        <h1>
          From {dCity.city} To {aCity.city}
        </h1>
        <p>{date}</p>
        <h2>{flight.legs[0].flight_number}</h2>
        <p>${flight.price}</p>
      </div>
      <div className={styles.btnContainer}>
        <button
          onClick={() => onSelectded(flight.selection_token)}
          className={styles.btnSlct}
        >
          Select
        </button>
        <button className={styles.btnDel}>Delete</button>
      </div>
    </section>
  );
}
