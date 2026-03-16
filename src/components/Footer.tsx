import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#1e3a5f] py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-6 px-6">
        <Link to="/impressum" className="text-sm text-white/70 hover:text-white transition">
          Impressum
        </Link>
        <span className="text-white/30">|</span>
        <Link to="/datenschutz" className="text-sm text-white/70 hover:text-white transition">
          Datenschutz
        </Link>
      </div>
    </footer>
  );
}
