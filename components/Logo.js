// The official Brim logo files, used as supplied. Black-background artwork
// is blended with `screen` on dark sections and white-background artwork with
// `multiply` on light ones, so the artwork's own background disappears.
export default function Logo({ light = false }) {
  return (
    <span className="logo">
      {light ? (
        <img
          className="logo-img on-dark"
          src="brand/brim-logo-dark.jpg"
          width="1030"
          height="396"
          alt="Brim Petro Chemicals"
        />
      ) : (
        <img
          className="logo-img on-light"
          src="brand/brim-logo-light.jpg"
          width="1030"
          height="396"
          alt="Brim Petro Chemicals"
        />
      )}
    </span>
  );
}
