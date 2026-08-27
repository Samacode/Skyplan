import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

export default function NotFound() {
  return (
    <div>
      <NavBar />
      <div className="max-inline-[90%] mx-auto text-center mbe-[18.1rem]">
        <h2 className="text-[clamp(1.25rem,5vw,4rem)] text-[#009688] font-bold ">
          Page Not Found
        </h2>
      </div>
      <Footer />
    </div>
  );
}
