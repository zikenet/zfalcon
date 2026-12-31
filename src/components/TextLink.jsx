import { Link } from "react-router";
import { Arrow } from "./Icons";

export default function TextLink({ href, children, className = "" }) {
  return (
    <Link
      to={href}
      className={`inline-flex items-center gap-2 text-sm font-medium text-[#414150] transition hover:text-[#1e1e2b] ${className}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}
