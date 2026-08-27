export default function PriceSelector() {
  return (
    <label className="">
      <div className="flex justify-between">
        <h1>Price</h1>
        <p>$0 - $500</p>
      </div>
      <input type="range" className="text-[#009688]" />
      <div className="flex justify-between">
        <p>$0</p>
        <p>Any</p>
      </div>
    </label>
  );
}
