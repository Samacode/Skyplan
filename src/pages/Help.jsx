import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

export default function Help() {
  return (
    <div className="bg-[#009688]">
      <NavBar />
      <section className="text-center text-[1.25rem] bg-[#009688] text-white mt-30 max-inline-[90%] mx-auto">
        <h1 className="my-12 font-bold">
          Note this website does not fully function as a booking website
        </h1>
        <p className="my-12">
          It was a personal project to see how far i can go so there are still
          some bugs and unoptimized state management so bear with me 🙇🏾‍♂️.
        </p>
        <p className="my-12">
          i will drop the repo link below so you can check it out and contact me
          if you see where i can improve on it.
        </p>
        <p className="my-12">
          i will also update the website later on when i get more experience in
          web dev for now i host this because it was taking too much of my time
        </p>

        <div className="flex justify-between">
          <a
            className="hover:text-blue-500"
            href="https://github.com/Samacode/Skyplan"
            target="blank"
          >
            Github repo skyplan
          </a>
          <p>Much Thanks from @Chrissama.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
