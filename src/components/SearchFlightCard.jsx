import { airports } from "../api/flightData";

export default function SearchFlightCard({
  flight,
  rt = false,
  trip,
  dptCity,
  arrCity,
  dptDate,
  arrDate,
}) {
  const fmtDptDate = new Date(
    flight.departure_time.slice(0, 10),
  ).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const fmtArrDate = new Date(
    flight.arrival_time.slice(0, 10),
  ).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const duration = flight.duration_minutes;
  const hour = Math.floor(duration / 60);
  const mins = Math.floor((duration / 60 - Math.trunc(duration / 60)) * 60);
  const dCity = airports.find((item) => item.code === flight.departure_airport);
  const aCity = airports.find((item) => item.code === flight.arrival_airport);
  return (
    <section className="bg-white p-5 rounded-2xl">
      <p className="mbe-3">
        {/* {rt ? flight.arrival.date : flight.departure.date}{" "} */}
        {rt ? fmtArrDate + " - Arrival" : fmtDptDate + " - Departure"}
      </p>
      <div className="flex justify-between items-center ">
        <span className=" text-center">
          <p className="text-[clamp(1rem,5vw,3.25rem)] mbe-1">
            {/* {rt ? flight.arrival.time : flight.departure.time} */}
            {flight.departure_time.slice(11)}
          </p>
          <p className="text-[#909290] text-[clamp(1rem,1vw,3.25rem)]">
            {dCity.city}
            {/* {rt ? flight.arrival.city : flight.departure.city} */}
          </p>
          <p className="text-[#909290] text-[clamp(1rem,1vw,3.25rem)]">
            {/* ({rt ? flight.arrival.code : flight.departure.code}) */}(
            {flight.departure_airport})
          </p>
        </span>

        <span className="flex gap-2">
          <div className="border-t border-t-[#DDDDDD] max-inline-30 mbs-3" />
          <div className="text-center">
            <img src="/plane.png" alt="" className="inline-6 block-6 mx-auto" />
            <p>{`${hour}h ${mins}m`}</p>
            <p>{trip}</p>
          </div>
          <div className="border-t border-t-[#DDDDDD] max-inline-30 mbs-3" />
        </span>
        <span className="text-center">
          <p className="text-[clamp(1rem,5vw,3.25rem)] mbe-1">
            {/* {rt ? flight.departure.time : flight.arrival.time} */}
            {flight.arrival_time.slice(11)}
          </p>
          <p className="text-[#909290] text-[clamp(1rem,1vw,3.25rem)]">
            {aCity.city}
            {/* {rt ? flight.departure.city : flight.arrival.city} */}
          </p>
          <p className="text-[#909290] text-[clamp(1rem,1vw,3.25rem)]">
            {/* ({rt ? flight.departure.code : flight.arrival.code}) */}(
            {flight.arrival_airport})
          </p>
        </span>
      </div>
    </section>
  );
}
