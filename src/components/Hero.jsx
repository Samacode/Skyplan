import portPlane from "/airport-plane.jpg";
import "../App.css";
import DateTime from "./DateTime";

export default function Hero({ fro, to, trip, dispatch, dateDpt, dateArr }) {
  return (
    <section className="">
      <div className="relative">
        <img
          src={portPlane}
          alt=""
          className="object-cover inline-full block-150 relative rounded-sm"
        />
        <p className="text-white text-[clamp(1.25rem,5vw,6rem)] font-bold absolute left-[10%]  top-[5%]  ">
          Best Deals are waiting for you
        </p>
        <DateTime
          fro={fro}
          to={to}
          trip={trip}
          dispatch={dispatch}
          dateDpt={dateDpt}
          dateArr={dateArr}
        />
      </div>
    </section>
  );
}
