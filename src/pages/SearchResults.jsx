import CardFlight from "../components/CardFlight";
import NavBar from "../components/NavBar";
import Search from "../components/Search";
import Footer from "../components/Footer";
import Overlay from "../components/Overlay";

// NOTE THE MY TRIPS PAGE IS A PAGE WHERE YOU CAN SEE BOTH YOUR TRIP TICKET AND PENDING TRIPS YET TO CONFIRM

export default function SearchResults({
  trip,
  dateArr,
  dateDpt,
  isOpen,
  selectedFlight,
  onSelectedFlight,
  data,
  dptCity,
  arrCity,
  dptDate,
  arrDate,
}) {
  return (
    <>
      {isOpen && (
        <Overlay
          selectedFlight={selectedFlight}
          onSelectedFlight={onSelectedFlight}
          trip={trip}
          dptCity={dptCity}
          arrCity={arrCity}
          dptDate={dptDate}
          arrDate={arrDate}
        />
      )}
      <main className="bg-[#F5F7F9]">
        <NavBar />
        <section className="inline-[90%] mx-auto">
          {/* <p className=" text-[#909290]  my-10 ">Available Flight</p> */}
          <p className="text-end text-[#909290] my-5">Sorted by: Best Flight</p>
          <div className=" mbe-30 xl:flex">
            <div>
              <Search
                trip={trip}
                dateArr={dateArr}
                dateDpt={dateDpt}
                dptCity={dptCity}
                arrCity={arrCity}
              />
            </div>

            <div className="flex-1">
              {data.map((flight, i) => (
                <CardFlight
                  key={i}
                  flight={flight}
                  dptCity={dptCity}
                  arrCity={arrCity}
                  dptDate={dptDate}
                  arrDate={arrDate}
                  onSelectedFlight={onSelectedFlight}
                />
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
