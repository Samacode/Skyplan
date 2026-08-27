import prioBoard from "../assets/travelinggirl.png";
import exBag from "../assets/runningman.png";
import noService from "../assets/horizonplane.png";

const airlines = [
  {
    name: "Qatar Airways",
    code: "QR",
  },
  {
    name: "Emirates",
    code: "EK",
  },
  {
    name: "British Airways",
    code: "BA",
  },
  {
    name: "Lufthansa",
    code: "LH",
  },
  {
    name: "Air France",
    code: "AF",
  },
  {
    name: "KLM",
    code: "KL",
  },
  {
    name: "Turkish Airlines",
    code: "TK",
  },
  {
    name: "Delta Air Lines",
    code: "DL",
  },
  {
    name: "United Airlines",
    code: "UA",
  },
  {
    name: "Ethiopian Airlines",
    code: "ET",
  },
];

const airport = [
  {
    code: "LOS",
    city: "Lagos",
    airport: "Murtala Muhammed International Airport",
    country: "Nigeria",
  },
  {
    code: "LHR",
    city: "London",
    airport: "Heathrow Airport",
    country: "United Kingdom",
  },
  {
    code: "JFK",
    city: "New York",
    airport: "John F. Kennedy International Airport",
    country: "USA",
  },
  {
    code: "DXB",
    city: "Dubai",
    airport: "Dubai International Airport",
    country: "UAE",
  },
  {
    code: "CDG",
    city: "Paris",
    airport: "Charles de Gaulle Airport",
    country: "France",
  },
  {
    code: "AMS",
    city: "Amsterdam",
    airport: "Schiphol Airport",
    country: "Netherlands",
  },
  {
    code: "FRA",
    city: "Frankfurt",
    airport: "Frankfurt Airport",
    country: "Germany",
  },
  {
    code: "IST",
    city: "Istanbul",
    airport: "Istanbul Airport",
    country: "Turkey",
  },
];

const airports = [
  {
    code: "LOS",
    city: "Lagos",
    airport: "Murtala Muhammed International Airport",
    country: "Nigeria",
  },
  {
    code: "LHR",
    city: "London",
    airport: "Heathrow Airport",
    country: "United Kingdom",
  },
  {
    code: "JFK",
    city: "New York",
    airport: "John F. Kennedy International Airport",
    country: "USA",
  },
  {
    code: "DXB",
    city: "Dubai",
    airport: "Dubai International Airport",
    country: "UAE",
  },
  {
    code: "CDG",
    city: "Paris",
    airport: "Charles de Gaulle Airport",
    country: "France",
  },
  {
    code: "AMS",
    city: "Amsterdam",
    airport: "Schiphol Airport",
    country: "Netherlands",
  },
  {
    code: "FRA",
    city: "Frankfurt",
    airport: "Frankfurt Airport",
    country: "Germany",
  },
  {
    code: "IST",
    city: "Istanbul",
    airport: "Istanbul Airport",
    country: "Turkey",
  },
  {
    code: "CAI",
    country: "Egypt",
    city: "Cairo",
  },
  {
    code: "MUC",
    country: "Germany",
    city: "Munich",
  },
  {
    code: "DOH",
    country: "Qatar",
    city: "Doha",
  },
  {
    code: "ADD",
    country: "Ethiopia",
    city: "Addis Ababa",
  },
  {
    code: "NBO",
    country: "Kenya",
    city: "Nairobi",
  },
  {
    code: "CMN",
    country: "Morocco",
    city: "Casablanca",
  },
  {
    code: "CPH",
    country: "Denmark",
    city: "Copenhagen",
  },
  {
    code: "SNN",
    country: "Ireland",
    city: "Shannon",
  },
  {
    code: "KEF",
    country: "Iceland",
    city: "Keflavik",
  },
  {
    code: "BEG",
    country: "Serbia",
    city: "Belgrade",
  },
  {
    code: "WAW",
    country: "Poland",
    city: "Warsaw",
  },
  {
    code: "VIE",
    country: "Austria",
    city: "Vienna",
  },
  {
    code: "ZRH",
    country: "Switzerland",
    city: "Zurich",
  },
  {
    code: "BOS",
    country: "United States",
    city: "Boston",
  },
  {
    code: "HEL",
    country: "Finland",
    city: "Helsinki",
  },
  {
    code: "GVA",
    country: "Switzerland",
    city: "Geneva",
  },
  {
    code: "FCO",
    country: "Italy",
    city: "Rome",
  },
  {
    code: "BRU",
    country: "Belgium",
    city: "Brussels",
  },
  {
    code: "ATL",
    country: "United States",
    city: "Atlanta",
  },
  {
    code: "MAD",
    country: "Spain",
    city: "Madrid",
  },
  {
    code: "MSP",
    country: "United State",
    city: "Minnapolis",
  },
  {
    code: "CLT",
    country: "United States",
    city: "Charlotte",
  },
  {
    code: "ORD",
    country: "United States",
    city: "Chicago",
  },
  {
    code: "DTW",
    country: "United States",
    city: "Detroit",
  },
  {
    code: "BAH",
    country: "Bahrain",
    city: "Manama",
  },
  {
    code: "AMM",
    country: "Jordan",
    city: "Amman",
  },
  {
    code: "KRK",
    country: "Poland",
    city: "Krakow",
  },
  {
    code: "ATH",
    country: "Greece",
    city: "Athens",
  },
  {
    code: "BCN",
    country: "Spain",
    city: "Barcelona",
  },
  {
    code: "DEL",
    country: "India",
    city: "New Delhi",
  },
  {
    code: "JED",
    country: "Saudi Arabia",
    city: "Jeddah",
  },
];

const flightRoute = ["Direct", "Round-Trip"];

const exService = [
  {
    id: crypto.randomUUID(),
    image: prioBoard,
    service: "Priority Boarding",
    price: 30,
  },
  {
    id: crypto.randomUUID(),
    image: exBag,
    service: "Extra Large Baggage",
    price: 30,
  },
  {
    id: crypto.randomUUID(),
    image: noService,
    service: "No Added Sevices",
    price: 0,
  },
];

const GENDER = [
  {
    id: crypto.randomUUID(),
    sex: "Male",
  },
  {
    id: crypto.randomUUID(),
    sex: "Female",
  },
  {
    id: crypto.randomUUID(),
    sex: "Rather not say",
  },
];

const INSURANCE = [
  {
    id: crypto.randomUUID(),
    text: "Yes!",
    ans: true,
  },
  {
    id: crypto.randomUUID(),
    text: "No, thanks",
    ans: false,
  },
];

export { airports, airport, flightRoute, exService, GENDER, INSURANCE };
