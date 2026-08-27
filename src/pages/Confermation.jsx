import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

export default function Confermation({ dptCity, arrCity, trip }) {
  return (
    <main>
      <NavBar />
      <section className="text-center my-15 max-inline-[90%] mx-auto">
        <h1 className="text-2xl font-semibold mbe-28">
          {trip === "Direct"
            ? `Your trip to ${dptCity.city} have been confirmed`
            : `Your trip from ${dptCity.city} to ${arrCity.city} have been confirmed`}
        </h1>
        <img src="/bunchthings.png" alt="" className="inline-150 mx-auto" />
      </section>
      <Footer />
    </main>
  );
}
