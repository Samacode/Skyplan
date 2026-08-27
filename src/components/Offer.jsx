export default function Offer() {
  return (
    <div className="gap-5 text-center items-center my-30 sm:grid grid-cols-3 ">
      <div className="text-center">
        <img
          src="/badge.png"
          alt=""
          className="max-inline-full inline-16 block-16 mx-auto"
        />
        <h1 className="font-bold text-xl mbe-3">Guarantee of the best price</h1>
        <p>
          We offer the best deals, if you find the same flight cheaper
          elsewhere, contact us!
        </p>
      </div>
      <div>
        <img
          src="/card.png"
          alt=""
          className="max-inline-full inline-16 block-16 mx-auto"
        />
        <h1 className="font-bold text-xl mbe-3">Refund & cancellation</h1>
        <p>
          Your flight got canceled? we got you covered with our instant refund
          services.
        </p>
      </div>
      <div>
        <img
          src="/information-button.png"
          alt=""
          className="max-inline-full mx-auto inline-16 block-16"
        />
        <h1 className="font-bold text-xl mbe-3">Covid-19 information</h1>
        <p>
          Read all the travel restriction which may affect your flight due to
          covid-19
        </p>
      </div>
    </div>
  );
}
