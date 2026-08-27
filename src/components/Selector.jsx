export function Selector({ text }) {
  return (
    <label className="text-[1rem] me-5">
      <input type="radio" className="me-1" />
      {text}
    </label>
  );
}
