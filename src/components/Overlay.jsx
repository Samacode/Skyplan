import { createPortal } from "react-dom";
import ModalFlightDetail from "./ModalFlightDetail";

const mountEl = document.getElementById("overlay");

export default function Overlay({ onSelectedFlight, selectedFlight }) {
  return createPortal(
    <ModalFlightDetail
      onSelectedFlight={onSelectedFlight}
      selectedFlight={selectedFlight}
    />,
    mountEl,
  );
}
