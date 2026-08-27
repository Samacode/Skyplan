import "../css/cards.css";

export function CardRoute({ img, city, price }) {
  return (
    <div className="card-route">
      <img src={img} alt="" />
      <div className="card-route-text">
        <h1>{city}</h1>
        <p>From ${price}</p>
      </div>
    </div>
  );
}

export function CardFare() {
  return <div>Cards</div>;
}

export function CardService() {
  return <div>Cards</div>;
}
