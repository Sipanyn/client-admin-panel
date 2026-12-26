import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      aria-label="BehCraft home"
      className="flex min-h-11 shrink-0 items-center transition-opacity hover:opacity-80"
    >
      <img
        src="/logo/BehCraft.svg"
        alt="BehCraft"
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}

export default Logo;
