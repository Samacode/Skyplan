import { Link } from "react-router-dom";
import Button from "./Button";
import CardFlightDetail from "./CardFlightDetail";
import styles from "./ModalFlightDetail.module.css";

export default function ModalFlightDetail({
  onSelectedFlight,
  selectedFlight,
}) {
  return (
    <div className={styles.modalFlight}>
      {/* {console.log(typeof selectedFlight[0].legs)}
      {console.log(selectedFlight[0])} */}
      <section className={styles.modalContent}>
        <div className={styles.head}>
          <h1>Flight Details</h1>
          <button onClick={() => onSelectedFlight()}>
            <img src="/close.png" alt="" className="w-6 h-6" />
          </button>
        </div>
        {selectedFlight.legs.map((selectedFlight, i) => (
          <CardFlightDetail key={i} selectedFlight={selectedFlight} />
        ))}
        {/* <CardFlightDetail
          selectedFlight={selectedFlight}
          dptCity={dptCity}
          arrCity={arrCity}
        /> */}
        {/* {trip !== "Direct" && (
          <CardFlightDetail
            selectedFlight={selectedFlight}
            dptCity={dptCity}
            arrCity={arrCity}
            rtn={true}
          />
        )} */}
        <div className={styles.btnContainer}>
          <Button y="3" x="10" bg="transparent" color="#009688">
            Share Trip
          </Button>
          <Button
            fncCall={onSelectedFlight}
            y="3"
            x="10"
            bg="transparent"
            color="#009688"
          >
            <Link to="/fareselection">
              Book now for ${selectedFlight.price}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
