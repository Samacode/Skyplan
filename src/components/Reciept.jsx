import styles from "./Reciept.module.css";
import closeG from "../assets/close.png";
import { airports, exService } from "../api/flightData";
import SpoilerBlock from "./SpoilerBlock";

export default function Reciept({
  isOpen,
  onSelected,
  selectedFlight,
  details,
}) {
  if (!selectedFlight) return;
  console.log(selectedFlight);
  const date = new Date(
    selectedFlight.legs[0].departure_time,
  ).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  let arrFlight = selectedFlight.legs[0].arrival_airport;

  if (selectedFlight.legs.length > 1) {
    arrFlight =
      selectedFlight.legs[selectedFlight.legs.length - 1].arrival_airport;
  }
  const dCity = airports.find(
    (item) => item.code === selectedFlight.legs[0].departure_airport,
  );
  const aCity = airports.find((item) => item.code === arrFlight);

  const detail = details.find(
    (items) => items.id === selectedFlight.selection_token,
  );

  let total = 0;

  if (detail && selectedFlight) {
    total =
      Number(selectedFlight.price) +
      Number(detail.classFare) +
      Number(detail.exService);
  }

  return (
    <main className={styles.main}>
      <div className="flex justify-between">
        <h1 className={styles.brand}> SkyPlan</h1>
        {isOpen && (
          <img
            src={closeG}
            alt=""
            onClick={() => onSelected()}
            className="h-5 w-5 my-auto"
          />
        )}
      </div>

      <section className={styles.flight}>
        <h1>Your Flight</h1>
        <h2>
          Flight Number:{" "}
          <span className={styles.impt}>
            {selectedFlight ? (
              selectedFlight.legs[0].flight_number
            ) : (
              <SpoilerBlock />
            )}
          </span>{" "}
        </h2>
        <div>
          {selectedFlight ? (
            <p className={styles.impt}>
              From {dCity.city} to {aCity.city}
            </p>
          ) : (
            <SpoilerBlock />
          )}
          {selectedFlight ? <p>{date}</p> : <SpoilerBlock />}
          {selectedFlight ? (
            <p>{selectedFlight.legs[0].airline} Airline</p>
          ) : (
            <SpoilerBlock />
          )}
        </div>
      </section>
      <section className={styles.info}>
        <h1>Your Info</h1>
        <span>
          <p>Name</p>
          <p>{detail ? detail.name : <SpoilerBlock />}</p>
        </span>
        <span>
          <p>Phone Number</p>
          <p>{detail ? detail.pNumber : <SpoilerBlock />}</p>
        </span>
        <span>
          <p>Nationality</p>
          <p>{detail ? detail.nationality : <SpoilerBlock />}</p>
        </span>
      </section>
      <section className={styles.payment}>
        <h1>Payment Detail</h1>
        <span>
          <p>Base Fare </p>
          <p>${selectedFlight.price}</p>
        </span>
        <span>
          <p>Service</p>
          <p>${detail ? detail.exService : <SpoilerBlock />}</p>
        </span>
        <span>
          <p>Baggage Option</p>
          <p>${detail ? detail.classFare : <SpoilerBlock />}</p>
        </span>
        <span>
          <p className={styles.impt}>Total</p>
          <p className={styles.impt}>
            ${detail ? total : selectedFlight.price}
          </p>
        </span>
        <button>Share</button>
      </section>
    </main>
  );
}
