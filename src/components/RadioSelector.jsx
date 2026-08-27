export function RadioSelector({ text }) {
  return (
    <label className="">
      <input type="radio" className="me-1" />
      {text}
    </label>
  );
}
