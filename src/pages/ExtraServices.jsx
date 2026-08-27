import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { exService } from "../api/flightData";

export default function ExtraServices({
  trip,
  dptCity,
  arrCity,
  onSelectedService,
}) {
  return (
    <main>
      <NavBar />
      <section className="max-inline-[90%] mx-auto">
        <h1 className="text-2xl font-semibold mbe-10">
          {trip === "Direct"
            ? `To ${arrCity.city}`
            : `${dptCity.city} to ${arrCity.city}`}
        </h1>
        <div className="text-center items-center md:grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 ">
          {exService.map((service) => (
            <div className="border border-[#009688] rounded-sm p-10 max-inline-100 mbe-5">
              <p className="text-xl font-semibold">{service.service}</p>
              <img src={service.image} alt="" className="my-5" />
              <button
                onClick={() => onSelectedService(service.id)}
                className="text-white px-5 text-[1rem] py-2 bg-[#009688] rounded-sm"
              >
                <Link to="/overview">
                  {service.price === 0
                    ? "Continue"
                    : `Add for $ ${service.price}`}
                </Link>
              </button>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
