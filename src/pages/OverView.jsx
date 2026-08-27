import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import SearchFlightCard from "../components/SearchFlightCard";

export default function OverView({
  dptCity,
  arrCity,
  trip,
  selectedService,
  selectedFare,
  selectedFlight,
  onBookedFlight,
}) {
  return (
    <main>
      <NavBar />
      <section className="max-inline-[90%] mx-auto">
        <h1 className="font-semibold text-2xl my-5">
          {trip === "Direct"
            ? `To ${arrCity.city}`
            : `${dptCity.city} to ${arrCity.city}`}{" "}
          Trip Summary
        </h1>
        <div className="border border-[#009688] rounded-sm">
          {console.log(selectedFlight.legs)}
          {selectedFlight.legs.map((flight) => (
            <SearchFlightCard flight={flight} />
          ))}
        </div>
        <div className="my-5 md:grid grid-cols-[repeat(auto-fit,minmax(200px,2fr))] gap-5">
          <div className="border border-[#009688] rounded-sm p-5 mbe-5">
            <div className="mbe-5">
              <h2 className="text-2xl font-semibold">{selectedFare.class}</h2>
              <p>Cabin: {selectedFare.class}</p>
            </div>
            <div className="mbe-10">
              <h2 className="text-2xl font-semibold">Seat</h2>
              <p>{selectedFare.seat}</p>
            </div>
            <div className="mbe-10">
              <h2 className="text-2xl font-semibold">Bag</h2>
              <p>{selectedFare.cabinBag} Cabin Baggage</p>
              <p>{selectedFare.checkedBag} Checked Baggage</p>
            </div>
            <div className="mbe-10">
              <h2 className="text-2xl font-semibold">Flexibility</h2>
              <p>{selectedFare.flexibility}</p>
            </div>
          </div>
          <div className="border border-[#009688] rounded-sm p-5 text-center mbe-5">
            <p className="text-2xl font-semibold">{selectedService.service}</p>
            <img
              src={selectedService.image}
              alt=""
              className="w-75 h-75 mx-auto"
            />
          </div>
        </div>
        <div className="text-end my-10">
          <button
            onClick={() => onBookedFlight()}
            className="text-white px-5 text-[1rem] py-2 bg-[#009688] rounded-sm"
          >
            <Link to="/confirmation">Confirm and Pay</Link>
          </button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
