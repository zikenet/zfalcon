import { Link } from "react-router";
import { Arrow } from "../components/Icons";

export default function NotFoundPage() {
  return (
    <section className="surface-card section-card flex min-h-[440px] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold tracking-[0.16em] text-[#a0a0aa]">404</p>
      <h1 className="mt-4 text-[36px] font-semibold leading-tight tracking-[-0.045em] text-[#414150]">
        Page not found
      </h1>
      <p className="mt-4 max-w-[440px] text-[15px] leading-[1.8] text-[#898995]">
        The page you’re looking for may have moved or no longer exists.
      </p>
      <Link to="/" className="primary-button mt-7 inline-flex items-center gap-2 rounded-full bg-[#414150] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-[#2d2d3b]">
        Back to home <Arrow className="h-4 w-4 rotate-180" />
      </Link>
    </section>
  );
}
