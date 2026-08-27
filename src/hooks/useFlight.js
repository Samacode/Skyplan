import { LOS, LHR, DXB, JFK, IST, CDG, AMS, FRA } from "../api/dataScrape";

const flight = {
  LOS,
  LHR,
  DXB,
  JFK,
  IST,
  CDG,
  AMS,
  FRA,
};
function useFlight(fligthId, options) {
  const data = flight[fligthId] || null;
  const result = data[options];

  // console.log(data);
  return { result };
}

export default useFlight;
