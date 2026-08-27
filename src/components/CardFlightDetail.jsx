import styles from "./CardFlightDetail.module.css";
import { airports } from "../api/flightData";

export default function CardFlightDetail({
  selectedFlight = [],
  rtn = false,
  dptCity,
  arrCity,
}) {
  const dCity = airports.find(
    (item) => selectedFlight.departure_airport === item.code,
  );
  const aCity = airports.find(
    (item) => selectedFlight.arrival_airport === item.code,
  );
  const fmtDptDate = new Date(
    selectedFlight.departure_time.slice(0, 10),
  ).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className={styles.cardFlightDetail}>
      {console.log(selectedFlight)}
      <h1>
        {`To ${aCity.city}`}
        {/* {rtn
          ? `To ${selectedFlight[0].departure.city}`
          : `To ${selectedFlight[0].arrival.city}`} */}
      </h1>
      <div className={styles.calendar}>
        <svg
          fill="#000000"
          width="24px"
          height="24px"
          viewBox="-2 -3 24 24"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMinYMin"
        >
          <path d="M18 7V5a1 1 0 0 0-1-1h-1v1a1 1 0 0 1-2 0V4H6v1a1 1 0 1 1-2 0V4H3a1 1 0 0 0-1 1v2h16zm0 2H2v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9zm-2-7h1a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h1V1a1 1 0 1 1 2 0v1h8V1a1 1 0 0 1 2 0v1z" />
        </svg>
        <p>
          {fmtDptDate}
          {/* {rtn
            ? selectedFlight[0].arrival.date
            : selectedFlight[0].departure.date} */}
        </p>
      </div>

      <div className={styles.fTime}>
        <p>
          {selectedFlight.departure_time.slice(11)}
          {/* {rtn
            ? selectedFlight[0].arrival.time
            : selectedFlight[0].departure.time} */}
        </p>
        <svg
          fill="#000000"
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
          version="1.1"
          baseProfile="tiny"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
        >
          <path d="M17.657 5.304c-3.124-3.073-8.189-3.073-11.313 0-3.124 3.074-3.124 8.057 0 11.13l5.656 5.565 5.657-5.565c3.124-3.073 3.124-8.056 0-11.13zm-5.657 8.195c-.668 0-1.295-.26-1.768-.732-.975-.975-.975-2.561 0-3.536.472-.472 1.1-.732 1.768-.732s1.296.26 1.768.732c.975.975.975 2.562 0 3.536-.472.472-1.1.732-1.768.732z"></path>
        </svg>
        <p>
          {dCity.city}
          {/* {rtn
            ? selectedFlight[0].arrival.city
            : selectedFlight[0].departure.city} */}
          ({selectedFlight.departure_airport})
          {/* ({rtn
            ? selectedFlight[0].arrival.code
            : selectedFlight[0].departure.code}
          ) */}
        </p>
      </div>
      <div className={styles.flight}>
        <svg
          width="24px"
          height="24px"
          viewBox="0 0 16 16"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
        >
          <path
            fill="##000"
            d="M12.57 2.26c-0.65 0.29-1.66 0.85-2.8 1.5l-5.46-0.76c-0.093-0.014-0.2-0.022-0.309-0.022-0.211 0-0.414 0.030-0.607 0.086l-1.185 0.336c-0.1 0-0.1 0.1 0 0.14l4.56 2c-1.54 0.92-2.91 1.76-3.51 2.14-0.13 0.082-0.288 0.13-0.458 0.13-0.094 0-0.184-0.015-0.268-0.042l-1.194-0.378c-0.086-0.031-0.186-0.049-0.29-0.049s-0.204 0.018-0.296 0.051l-0.754 0.308 2.52 2.1c0.152 0.127 0.349 0.205 0.565 0.205 0.129 0 0.251-0.028 0.361-0.077 1.204-0.538 4.374-1.998 6.734-3.228 5.24-2.78 5.82-3.26 5.82-3.7 0-0.69-2-1.4-3.43-0.74z"
          ></path>
          <path fill="#444" d="M0 13h16v1h-16v-1z"></path>
        </svg>
        <p>{selectedFlight.airline} Airline</p>
      </div>
      <div className={styles.sTime}>
        <p>
          {selectedFlight.arrival_time.slice(11)}
          {/* {rtn
            ? selectedFlight[0].departure.time
            : selectedFlight[0].arrival.time} */}
        </p>
        <svg
          fill="#000000"
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
          version="1.2"
          baseProfile="tiny"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.657 5.304c-3.124-3.073-8.189-3.073-11.313 0-3.124 3.074-3.124 8.057 0 11.13l5.656 5.565 5.657-5.565c3.124-3.073 3.124-8.056 0-11.13zm-5.657 8.195c-.668 0-1.295-.26-1.768-.732-.975-.975-.975-2.561 0-3.536.472-.472 1.1-.732 1.768-.732s1.296.26 1.768.732c.975.975.975 2.562 0 3.536-.472.472-1.1.732-1.768.732z" />
        </svg>
        <p>
          {/* {rtn
            ? selectedFlight[0].departure.city
            : selectedFlight[0].arrival.city} */}
          {aCity.city}({selectedFlight.arrival_airport})
          {/* (
          {rtn
            ? selectedFlight[0].departure.code
            : selectedFlight[0].arrival.code}
          ) */}
        </p>
      </div>
    </div>
  );
}
