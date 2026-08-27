export default function Button({
  children,
  y = "1",
  x = "4",
  bg = "#009688",
  color = "#fff",
  border = "#009688",
  fncCall,
}) {
  return (
    <button
      onClick={() => fncCall}
      className={`bg-[${bg}] py-${y} px-${x} text-[${color}] 
      rounded-sm border my-2 font-semibold border-[${border}]
        `}
    >
      {children}
    </button>
  );
}
