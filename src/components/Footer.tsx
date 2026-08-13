import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative z-[2] border-t border-line px-5 py-10 text-center text-inkDim text-[13px] font-mono">
      CUBED DIGITAL LABS · INFO@CUBEDDIGITAL.CO.ZA · WILROGATE, KRUGERSDORP
      <div className="flex gap-5 justify-center mt-3.5 flex-wrap">
        <Link to="/services" className="hover:text-ink no-underline">Services</Link>
        <Link to="/work" className="hover:text-ink no-underline">Work</Link>
        <Link to="/about" className="hover:text-ink no-underline">About</Link>
        <Link to="/faq" className="hover:text-ink no-underline">FAQ</Link>
        <Link to="/contact" className="hover:text-ink no-underline">Contact</Link>
        <Link to="/privacy" className="hover:text-ink no-underline">Privacy</Link>
      </div>
    </footer>
  );
}
