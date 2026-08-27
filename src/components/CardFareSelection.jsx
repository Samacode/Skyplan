import { Link } from "react-router-dom";

export default function CardFareSelection({ data, onSelectedFare }) {
  return (
    <section className="max-inline-75 p-5 border border-[#009688] rounded-sm m-4">
      <div className="mbe-5">
        <h1 className="text-2xl font-semibold">{data.class}</h1>
        <p className="text-[#909290]">Cabin: {data.class}</p>
      </div>

      <div className="mbe-5">
        <h2 className="font-semibold">Seat</h2>
        <p className="text-[#909290]">{data.seat}</p>
      </div>
      <div className="mbe-5">
        <h2 className="font-semibold">Bags</h2>
        <p className="text-[#909290]">{data.cabinBag} Cabin Baggage </p>
        <p className="text-[#909290]">
          {data.checkedBag ? `${data.checkedBag} Checked Baggage` : ""}
        </p>
      </div>
      <div className="mbe-5">
        <h2 className="font-semibold">Flexibility</h2>
        <p className="text-[#909290]">{data.flexibility}</p>
      </div>

      <div className="flex justify-between items-center border-t border-t-[#DDDDDD] pbs-4">
        <p className="font-semibold text-2xl ">${data.price}</p>
        <button
          className="text-white p-6 py-1 bg-[#009688] rounded-sm"
          onClick={() => onSelectedFare(data.id)}
        >
          <Link to="/personaldetails">Select</Link>
        </button>
      </div>
    </section>
  );
}
