export default function FlightType({ data, dispatch, trip }) {
  return (
    <select
      onChange={(e) => dispatch({ type: "trip", payload: e.target.value })}
      className="text-black text-[1.25rem] font-semibold my-1"
      value={trip}
    >
      {data.map((data, i) => (
        <option key={i} value={data}>
          {data}
        </option>
      ))}
    </select>
  );
}
