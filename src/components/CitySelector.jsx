export default function CitySelector({ data = [], dispatch, type, value }) {
  // const sortedData = data.toSorted((a, b) => a.city.localeCompare(b.city));

  return (
    <select
      onChange={(e) => dispatch({ type: type, payload: e.target.value })}
      className="text-black text-[1.25rem] font-semibold my-1"
      value={value}
    >
      {data.map((data) => (
        <option key={data.code} value={data.code}>
          {data.city}
        </option>
      ))}
    </select>
  );
}
