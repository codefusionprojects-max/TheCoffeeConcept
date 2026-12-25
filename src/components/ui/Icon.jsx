const ICON_PATHS = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  up: "M6 18 18 6M7 6h11v11",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  chat: "M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.1-3.8A8.5 8.5 0 1 1 20.5 11.5Z M9 8c-.6 1 1 4.5 4 6 .9.4 1.8 0 2-1l-2-1-1 .7c-1.1-.5-1.7-1.2-2.1-2.2l.6-.8L9.8 8Z",
  insta: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-5.5h.01",
  bag: "M5 7h14l1 14H4L5 7Zm4 2V5a3 3 0 0 1 6 0v4",
  cup: "M3 9h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V9Zm14 1h2a2.5 2.5 0 0 1 0 5h-2M2 22h18M7 6V3m5 3V2",
  food: "M3 17h18M5 16a7 7 0 0 1 14 0M12 9V6m-2 0h4M2 20h20",
  heart: "M20 5a5 5 0 0 0-8 2 5 5 0 0 0-8-2c-5 4 2 11 8 15 6-4 13-11 8-15Z",
  search: "M15.5 15.5 21 21m-3-10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  close: "m6 6 12 12M6 18 18 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  plus: "M5 12h14m-7-7v14",
  minus: "M5 12h14",
  phone: "M8 4H4c-1 7 9 17 16 16v-4l-5-2-2 2a13 13 0 0 1-5-5l2-2-2-5Z",
  sparkle: "M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z",
  check: "M5 12.5 9.5 17 19 7",
  pause: "M8 5v14M16 5v14",
  play: "m8 5 11 7-11 7V5Z",
  chevronLeft: "M15 6 9 12l6 6",
  chevronRight: "M9 6l6 6-6 6",
  refresh: "M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5",
  move: "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
  zoom: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm10 17-4.3-4.3M11 8v6M8 11h6",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13ZM20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z",
  noodles: "M4 12h16a8 8 0 0 1-16 0ZM8 12V5m4 7V4m4 8V6M7 19h10M6 5l12-2",
  sandwich: "M4 11 12 4l8 7M5 11v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M4 15h16",
  burger: "M4 11a8 8 0 0 1 16 0H4Zm-1 3h18M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z",
  iced: "M7 8h10l-1.2 12a1.5 1.5 0 0 1-1.5 1.3H9.7A1.5 1.5 0 0 1 8.2 20L7 8ZM6 8h12M12 8l2-5h3M8.5 13h7",
  pizza: "M12 3 3.5 19.5a15 15 0 0 0 17 0L12 3Zm-2 10h.01M13.5 15.5h.01M12 10h.01",
  cake: "M4 14h16v6H4v-6Zm0 0 10-7 6 7M9 17h6",
  soup: "M4 11h16a8 8 0 0 1-16 0Zm4-5c0-1.5 1-2 1-3m4 3c0-1.5 1-2 1-3m4 3c0-1.5 1-2 1-3M7 20h10",
  roll: "M6 14 14 6a3 3 0 0 1 4.2 4.2L10.2 18.2A3 3 0 0 1 6 14Zm2-2 4 4M11 9l4 4",
  pasta: "M4 13h16a8 8 0 0 1-16 0ZM7 13c1-3 3-5 5-5s4 2 5 5M6 19h12",
}

export default function Icon({ name, size = 20, className, strokeWidth = 1.55 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}
