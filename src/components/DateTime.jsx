import { Link } from "react-router-dom";
import styles from "./DateTime.module.css";
import FlightType from "./FlightType";
import { airport, flightRoute } from "../api/flightData";
import CitySelector from "./CitySelector";

export default function DateTime({
  dispatch,
  trip,
  fro,
  to,
  dateDpt,
  dateArr,
}) {
  return (
    <ul className={`${styles.dateTime}`}>
      <div>
        <li>
          <p className="text-[#898989]">Flight Type</p>
          <FlightType data={flightRoute} dispatch={dispatch} trip={trip} />
        </li>
        <li>
          <p className="text-[#898989]">From</p>

          <CitySelector
            data={airport}
            dispatch={dispatch}
            type="fro"
            value={fro}
          />
        </li>
        {/* <div className={styles.line} /> */}
        <li>
          <p className="text-[#898989]">To</p>

          <CitySelector
            data={airport}
            dispatch={dispatch}
            type="to"
            value={to}
          />
        </li>

        <li>
          <p className="text-[#898989]">Depature</p>
          <input
            type="date"
            value={dateDpt}
            onChange={(e) =>
              dispatch({ type: "dateDpt", payload: e.target.value })
            }
            className="text-black text-[1.25rem] font-semibold"
          />
        </li>

        {trip !== "Direct" && (
          <li>
            <p className="text-[#898989]">Return</p>
            <input
              type="date"
              value={dateArr}
              onChange={(e) =>
                dispatch({ type: "dateArr", payload: e.target.value })
              }
              className="text-black text-[1.25rem] font-semibold"
            />
          </li>
        )}
      </div>
      <button>
        <Link to="/searchresult">
          <img
            src="/arrowR.png"
            alt="right arrow"
            className="bg-[#009688] p-4 rounded-sm"
          />
        </Link>
      </button>
    </ul>
  );
}
