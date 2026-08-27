import NavBar from "../components/NavBar";
import Reciept from "../components/Reciept";
import Footer from "../components/Footer";
import CardReciept from "../components/CardReciept";
import "../css/trips.css";
import { useWindowSize } from "@uidotdev/usehooks";
import { useState } from "react";

// create a new object containg the nessesary details also see if you can use the currently selection token as the new object id

export default function Trips({ bookedFlight, details }) {
  const { width } = useWindowSize();
  const [isOpen, setIsOpen] = useState(false);
  const [receiptId, setReceiptId] = useState();

  const selectedFlight = bookedFlight.find(
    (flight) => flight.selection_token === receiptId,
  );

  function handleIsSelected(id) {
    if (width < 1000) {
      setIsOpen((s) => !s);
    }
    if (id) {
      setReceiptId(id);
    }
  }

  return (
    <main className="trips">
      <NavBar />

      <h1 className=" text-right mt-7.5 mr-12.5 ">
        {bookedFlight.length} Booked Flights
      </h1>
      {bookedFlight.length === 0 && (
        <section className="text-white text-center items-center  min-h-62.5 text-[clamp(2rem,5vw,4rem)] font-bold">
          No Flight Booked Yet
        </section>
      )}
      {bookedFlight.length > 0 && (
        <div className={!isOpen ? `views` : ``}>
          <section className={!isOpen ? `leftView` : `hidden`}>
            {bookedFlight.map((flight) => (
              <CardReciept
                key={flight.legs[0].flight_number}
                flight={flight}
                onSelectded={handleIsSelected}
              />
            ))}
          </section>
          <section
            className={
              width < 1000 && !isOpen ? `rightView hidden` : `rightView`
            }
          >
            <Reciept
              isOpen={isOpen}
              onSelected={handleIsSelected}
              selectedFlight={selectedFlight}
              details={details}
            />
          </section>
        </div>
      )}
      <Footer />
    </main>
  );
}
