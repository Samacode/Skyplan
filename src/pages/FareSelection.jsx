import { FAREDATA } from "../api/dummyData";
import CardFareSelection from "../components/CardFareSelection";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

export default function FareSelection({
  trip,
  onSelectedFare,
  dptCity,
  arrCity,
}) {
  return (
    <main>
      <NavBar />
      <section className="max-inline-[90%] mx-auto">
        <h1 className="text-2xl font-semibold my-7">
          {trip === "Direct"
            ? `To ${arrCity.city}`
            : `${dptCity.city} to ${arrCity.city}`}
        </h1>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,3fr))]">
          {FAREDATA.map((data) => (
            <CardFareSelection
              key={data.id}
              data={data}
              onSelectedFare={onSelectedFare}
            />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
