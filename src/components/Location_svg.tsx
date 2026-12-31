export default function Location_svg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      stroke="white"
      stroke-width="1"
      className="rounded-full bg-orange-400"
    >
      <path
        d="M12,18 
      A 5 6 0 1 1 28 18
      L20,30
      L12,18"
        fill="white"
      />
      <circle cx={20} cy={16} r={4} stroke-width="1" fill="#ff8904" />
    </svg>
  );
}
