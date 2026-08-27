import "../css/promo.css";

export default function Promo() {
  return (
    <section>
      <div className="promo">
        <h1 className="text-2xl font-bold">
          Get our new Mobile app and book flights with 10% discount
        </h1>
        <p className="my-4 max-inline-100 text-xl font-semibold">
          Download our new skyplan app and have control of your trips in your
          pocket. With our app you will get secret deals and extra booking
          discount.
        </p>
        <button className="bg-white text-black py-3 px-3 rounded-sm">
          Download in Mobile Store
        </button>
      </div>
    </section>
  );
}
