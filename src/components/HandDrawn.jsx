function HandDrawnArrow({ type = "curved", className = "" ,color = "#D6B66F" }) {

  if (type === "down") {
    return (
      <svg
        className={className}
        width="30"
        height="40"
        viewBox="0 0 30 40"
        fill="none"
      >
        <path
          d="M15 2 C14 15 16 24 15 32 M6 24 L15 34 L24 24"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      width="100"
      height="70"
      viewBox="0 0 100 70"
      fill="none"
    >
      <path
        d="M85 8 C55 5 30 25 15 55"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M15 55 L17 39 M15 55 L31 49"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default HandDrawnArrow;