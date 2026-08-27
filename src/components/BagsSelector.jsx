export default function BagsSelector({ text }) {
  return (
    <div className="flex gap-5 items-center my-2">
      <p className="text-[1rem]">{text}</p>
      <div className="flex gap-4">
        <svg height="24" viewBox="0 0 24 24" width="24" fill="#009688">
          <path d="M0 0h24v24H0V0z" fill="none" />
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11H8c-.55 0-1-.45-1-1s.45-1 1-1h8c.55 0 1 .45 1 1s-.45 1-1 1z" />
        </svg>
        <p>1</p>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#009688">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11h-3v3c0 .55-.45 1-1 1s-1-.45-1-1v-3H8c-.55 0-1-.45-1-1s.45-1 1-1h3V8c0-.55.45-1 1-1s1 .45 1 1v3h3c.55 0 1 .45 1 1s-.45 1-1 1z"></path>
        </svg>
      </div>
    </div>
  );
}
