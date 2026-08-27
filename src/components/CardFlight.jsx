import SearchFlightCard from "./SearchFlightCard";
import styles from "./CardFlight.module.css";

export default function CardFlight({
  flight,
  trip,
  onSelectedFlight,
  dptCity,
  arrCity,
  dptDate,
  arrDate,
}) {
  return (
    <section className={styles.cardFlight}>
      <div className={styles.cards}>
        {flight.legs.map((flight) => (
          <SearchFlightCard
            key={flight.flight_number}
            flight={flight}
            trip={trip}
            dptCity={dptCity}
            arrCity={arrCity}
            dptDate={dptDate}
            arrDate={arrDate}
          />
        ))}
      </div>
      <div className={styles.cardPrice}>
        <p>${flight.price}</p>
        <button onClick={() => onSelectedFlight(flight.selection_token)}>
          Select this flight
        </button>
      </div>
    </section>
  );
}
