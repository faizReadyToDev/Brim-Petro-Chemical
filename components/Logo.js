// The official Brim logo files, used as supplied. Which one shows is decided
// by the theme in CSS: the white-wordmark artwork in dark mode and the
// red-and-black artwork in light mode. Black-background artwork is blended
// with `screen`, white-background artwork with `multiply`.
export default function Logo() {
  return (
    <span className="logo">
      <img
        className="logo-img on-dark"
        src="brand/brim-logo-dark.jpg"
        width="1030"
        height="396"
        alt="Brim Petro Chemicals"
      />
      <img
        className="logo-img on-light"
        src="brand/brim-logo-light.jpg"
        width="1030"
        height="396"
        alt="Brim Petro Chemicals"
      />
    </span>
  );
}
