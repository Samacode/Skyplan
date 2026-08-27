import { useState } from "react";
import BagsSelector from "./BagsSelector";
// import { Selector } from "./Selector";
import PriceSelector from "./PriceSelector";

export default function Search({ trip, dateDpt, dateArr, dptCity, arrCity }) {
  const [isAble, setIsAble] = useState(true);
  return (
    <section className="max-inline-fit mbe-30 xl:m-0">
      <div>
        <h1 className="text-2xl font-smeibold mbe-5">Your Search</h1>
        <ul>
          <li className="my-3">
            <h2 className="font-semibold py-1">Fro</h2>
            <input
              type="text"
              value={dptCity.city}
              disabled={isAble}
              className="bg-white px-4 py-2 rounded-sm shadow-[1px_4px_4px_rgba(211,211,211,0.3)]"
            />
          </li>
          <li className="my-3">
            <h2 className="font-semibold py-1">To</h2>
            <input
              type="text"
              value={arrCity.city}
              disabled={isAble}
              className="bg-white px-4 py-2 rounded-sm shadow-[1px_4px_4px_rgba(211,211,211,0.3)]"
            />
          </li>
          <li className="my-3">
            <h2 className="font-semibold py-1">Depature</h2>
            <input
              type="date"
              value={dateDpt}
              disabled={isAble}
              className="bg-white px-10 py-2 rounded-sm shadow-[1px_4px_4px_rgba(211,211,211,0.3)]"
            />
          </li>
          {trip !== "Direct" && (
            <li className="my-3">
              <h2 className="font-semibold py-1">Return</h2>
              <input
                type="date"
                value={dateArr}
                disabled={isAble}
                className="bg-white px-10 py-2 rounded-sm shadow-[1px_4px_4px_rgba(211,211,211,0.3)]"
              />
            </li>
          )}
        </ul>
        <button
          onClick={() => setIsAble((s) => !s)}
          className="bg-black text-white px-13.5 py-2 rounded-sm mbs-5 font-semibold"
        >
          Change Search
        </button>
      </div>
      <div className="border border-[#DDDDDD] my-15 inline-54 sm:hidden xl:block" />
      <div className="flex flex-col mbe-5">
        <h1 className="font-semibold text-2xl mbe-4">Search Settings</h1>
        {/* <h2 className="font-semibold mbe-2">Stops</h2>
        <Selector text="No-stop" />
        <Selector text="1 stop" />
        <Selector text="2 stop" />
        <Selector text="3 stop" /> */}
      </div>
      <section className="mbe-5">
        <h2 className="font-semibold mbe-2">Bags</h2>
        <BagsSelector text="Cabin baggage" />
        <BagsSelector text="Checked baggage" />
      </section>
      {/* <section className="flex flex-col mbe-5">
        <h1 className="font-semibold mbe-2">Time</h1>
        <Selector text="Morning" />
        <Selector text="Mid-day" />
        <Selector text="Evening" />
        <Selector text="Night" />
      </section> */}
      <PriceSelector />
    </section>
  );
}
