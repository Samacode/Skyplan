import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useReducer, useState } from "react";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import FareSelection from "./pages/FareSelection";
import PersonalDetails from "./pages/PersonalDetails";
import ExtraServices from "./pages/ExtraServices";
import OverView from "./pages/OverView";
import Confermation from "./pages/Confermation";
import NotFound from "./pages/NotFound";
import Trips from "./pages/Trips";
// import SignUp from "./pages/SignUp";
// import LogIn from "./pages/LogIn";
import Help from "./pages/Help";
import { airports, exService } from "./api/flightData";
import useFlight from "./hooks/useFlight";
import { FAREDATA } from "./api/dummyData";

const initialState = {
  fro: localStorage.getItem("fro") || "LOS",
  to: localStorage.getItem("to") || "IST",
  trip: localStorage.getItem("trip") || "Round-trip",
  dateDpt: localStorage.getItem("dpt"),
  dateArr: localStorage.getItem("arr"),
  isOpen: false,
  email: "",
  name: "",
  pNumber: "",
  nationality: "",
  dob: "",
  gender: "",
  insurance: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "fro":
      return { ...state, fro: action.payload };
    case "to":
      return { ...state, to: action.payload };
    case "trip":
      return { ...state, trip: action.payload };
    case "dateDpt":
      return { ...state, dateDpt: action.payload };
    case "dateArr":
      return { ...state, dateArr: action.payload };
    case "open":
      return { ...state, isOpen: !state.isOpen };
    case "gender":
      return { ...state, gender: action.payload };
    case "insurance":
      return { ...state, insurance: action.payload };
    case "name":
      return { ...state, name: action.payload };
    case "email":
      return { ...state, email: action.payload };
    case "dob":
      return { ...state, dob: action.payload };
    case "nationality":
      return { ...state, nationality: action.payload };
    case "pNumber":
      return { ...state, pNumber: action.payload };
    default:
      throw Error("Unknow action" + action.type);
  }
}

export default function App() {
  const [
    {
      fro,
      to,
      trip,
      dateDpt,
      dateArr,
      isOpen,
      name,
      dob,
      gender,
      email,
      pNumber,
      nationality,
      insurance,
    },
    dispatch,
  ] = useReducer(reducer, initialState);
  const { result } = useFlight(fro, "best_flights");
  // console.log(result);
  // const [selectedFlight, setSelectedFlight] = useState(result);
  const [details, setDetails] = useState(() => {
    const savedDetails = localStorage.getItem("details");
    return savedDetails ? JSON.parse(savedDetails) : [];
  });
  const [selectedId, setSelectedId] = useState("");
  const [fareId, setFareId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [bookedFlight, setBookedFlight] = useState(() => {
    const savedFlight = localStorage.getItem("bookedFlight");
    return savedFlight ? JSON.parse(savedFlight) : [];
  });

  const dptCity = airports.find((item) => item.code === fro);
  const arrCity = airports.find((item) => item.code === to);

  const selectedFlight = result.find(
    (flight) => flight.selection_token === selectedId,
  );

  // console.log(selectedFlight);

  const selectedFare = FAREDATA.find((fare) => fareId === fare.id);
  // console.log(selectedFare);
  const selectedService = exService.find((service) => service.id === serviceId);
  // console.log(selectedService);

  const formattedDptDate = new Date(dateDpt).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const formattedArrDate = new Date(dateArr).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // console.log(formattedDptDate);
  // console.log(formattedArrDate);

  function handleSelectedFlight(id) {
    setSelectedId(id);

    dispatch({ type: "open" });
  }
  // console.log(selectedId);

  // function to select fare
  function handleSelectedFare(id) {
    setFareId(id);
  }

  function handleSelectedService(id) {
    setServiceId(id);
  }
  // console.log(selectedService);

  function addNewReciept(newReciept) {
    setDetails((prev) => [...prev, newReciept]);
  }

  function handleBookedFlight() {
    setBookedFlight((bookFlight) => [...bookFlight, selectedFlight]);

    const newReceipt = {
      id: selectedId,
      name,
      pNumber,
      nationality,
      insurance,
      exService: selectedService.price,
      class: selectedFare.class,
      classFare: selectedFare.price,
    };
    addNewReciept(newReceipt);
  }

  // console.log(bookedFlight);
  console.log(details);

  // Save to and fro to local storage just like you did with the flight data also check out derived state
  // since data in useEffect doesnt run immediately the froStr and friends will show by the time handleGenerateFlight is called

  useEffect(() => {
    localStorage.setItem("dpt", dateDpt);
    localStorage.setItem("arr", dateArr);
    localStorage.setItem("fro", fro);
    localStorage.setItem("to", to);
    localStorage.setItem("trip", trip);
    localStorage.setItem("details", details);
  }, [fro, to, trip, dateDpt, dateArr, details]);

  useEffect(() => {
    localStorage.setItem("bookedFlight", JSON.stringify(bookedFlight));
  }, [bookedFlight]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                fro={fro}
                to={to}
                trip={trip}
                dispatch={dispatch}
                dateDpt={dateDpt}
                dateArr={dateArr}
              />
            }
          />
          <Route
            path="/searchresult"
            element={
              <SearchResults
                dateArr={dateArr}
                dateDpt={dateDpt}
                dptDate={formattedDptDate}
                arrDate={formattedArrDate}
                trip={trip}
                isOpen={isOpen}
                dispatch={dispatch}
                onSelectedFlight={handleSelectedFlight}
                selectedFlight={selectedFlight}
                data={result}
                dptCity={dptCity}
                arrCity={arrCity}
              />
            }
          />
          <Route
            path="/fareselection"
            element={
              <FareSelection
                onSelectedFare={handleSelectedFare}
                trip={trip}
                dptCity={dptCity}
                arrCity={arrCity}
              />
            }
          />
          <Route
            path="/personaldetails"
            element={
              <PersonalDetails
                dptCity={dptCity}
                arrCity={arrCity}
                trip={trip}
                name={name}
                dob={dob}
                email={email}
                pNumber={pNumber}
                gender={gender}
                nationality={nationality}
                insurance={insurance}
                dispatch={dispatch}
              />
            }
          />
          <Route
            path="/extraservices"
            element={
              <ExtraServices
                dptCity={dptCity}
                arrCity={arrCity}
                trip={trip}
                onSelectedService={handleSelectedService}
              />
            }
          />
          <Route
            path="/overview"
            element={
              <OverView
                dptCity={dptCity}
                arrCity={arrCity}
                selectedFlight={selectedFlight}
                trip={trip}
                selectedService={selectedService}
                selectedFare={selectedFare}
                onBookedFlight={handleBookedFlight}
              />
            }
          />
          <Route
            path="/confirmation"
            element={
              <Confermation dptCity={dptCity} arrCity={arrCity} trip={trip} />
            }
          />
          <Route
            path="/trips"
            element={<Trips bookedFlight={bookedFlight} details={details} />}
          />
          <Route path="/help" element={<Help />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
