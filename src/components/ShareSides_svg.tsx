export default function ShareSidesSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="border inline sides-svg"
    >
      <polygon points="0,0 0,100 100,100 100,0" fill="#5e5e5e" />
      <path
        d="
            M 5,5
            L 7, 45
            M 12,10
            L 55, 15
            M 22,27
            L 55, 45
            M 12,10
            L 55, 15
            M 52,10
            L 25, 52
            M 62,20
            L 55, 65
            M 82,4
            L 82, 45
            M 92,14
            L 65, 45
            M 72,10
            L 75, 55
            "
        stroke="#ffaf00"
        stroke-width="5"
      />
      <path
        d="
            M 10,70
            L 15,90
            M 30,80
            L 40,90
            M 70,70
            L 60,90
            M 90,70
            L 80,90
            "
        stroke="#ffaf00"
        stroke-width="15"
        stroke-linecap="round"
      />
      {/* <polygon points="10,70 2,90 20,80" fill="#ffaf00" /> */}
    </svg>
  );
}
