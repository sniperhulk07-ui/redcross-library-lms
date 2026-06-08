import { Link } from "react-router-dom";
import {
  FaPlus,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { to: "/catalogue", label: "Catalogue" },
  { to: "/subjects", label: "Subjects" },
  { to: "/about", label: "About Library" },
  { to: "/contact", label: "Contact Us" },
];

const resources = [
  { label: "E-Journals", href: "#" },
  { label: "E-Books", href: "#" },
  { label: "Open Access", href: "#" },
  { label: "Remote Access", href: "#" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-mist-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white">
              <FaPlus className="text-redcross" />
            </span>
            <span className="font-display text-lg font-700 text-white">Indian Red Cross</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mist-400">
            Gateway to discover, connect & learn. Supporting humanitarian education, first aid,
            and public health knowledge across India.
          </p>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-mist-200 transition-colors hover:bg-redcross hover:text-white"
                aria-label="social link"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-base font-600 text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-mist-400 transition-colors hover:text-redcross">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-display text-base font-600 text-white">E-Resources</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {resources.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-mist-400 transition-colors hover:text-redcross">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-600 text-white">Reach Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-mist-400">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-redcross" />
              <span>Indian Red Cross Society, 1 Red Cross Road, New Delhi 110001</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="shrink-0 text-redcross" />
              <span>+91 11 2371 6441</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="shrink-0 text-redcross" />
              <span>library@indianredcross.org</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-mist-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Indian Red Cross Society Library. All rights reserved.</p>
          <p>Built for humanitarian learning · Demo project</p>
        </div>
      </div>
    </footer>
  );
}
