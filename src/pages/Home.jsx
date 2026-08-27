import NavBar from "../components/NavBar";
import "../App.css";
import Hero from "../components/Hero";
import PopularRoutes from "../components/PopularRoutes";
import Offer from "../components/Offer";
import Promo from "../components/Promo";
import Footer from "../components/Footer";

export default function Home({ fro, to, trip, dispatch, dateDpt, dateArr }) {
  return (
    <main>
      <NavBar />
      <section className="inline-[90%] my-10 mx-auto">
        <div className="mbe-40">
          <Hero
            fro={fro}
            to={to}
            trip={trip}
            dispatch={dispatch}
            dateDpt={dateDpt}
            dateArr={dateArr}
          />
        </div>

        <PopularRoutes />
        <Offer />
        <Promo />
      </section>
      <Footer />
    </main>
  );
}
