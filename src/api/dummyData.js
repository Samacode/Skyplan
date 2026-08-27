import madrid from "/MadridImg.jpg";
import newyork from "/NyImg.jpg";
import oslo from "/OsloImg.jpg";
import doha from "/DohaImg.jpg";

const ROUTESDATA = [
  {
    img: madrid,
    city: "Madrid",
    price: 30,
  },
  {
    img: oslo,
    city: "Oslo",
    price: 30,
  },
  {
    img: doha,
    city: "Doha",
    price: 30,
  },
  {
    img: newyork,
    city: "New York City",
    price: 30,
  },
];

const FAREDATA = [
  {
    id: 1,
    class: "Economy",
    seat: "Automatically Allocated",
    cabinBag: 1,
    flexibility: "Non-Refundable",
    price: 90,
  },
  {
    id: 2,
    class: "Business",
    seat: "Automatically Allocated",
    cabinBag: 1,
    checkedBag: 1,
    flexibility: "Non-Refundable",
    price: 120,
  },
  {
    id: 3,
    class: "First Class",
    seat: "Automatically Allocated",
    cabinBag: 2,
    checkedBag: 2,
    flexibility: "Change of Date Possible",
    price: 350,
  },
];

export { ROUTESDATA, FAREDATA };
