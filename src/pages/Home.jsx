import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaClock,
  FaQuoteLeft,
  FaPlus,
  FaCheckCircle,
} from "react-icons/fa";
import SearchBar from "../components/SearchBar.jsx";
import Carousel from "../components/Carousel.jsx";
import BookCard from "../components/BookCard.jsx";
import StatCard from "../components/StatCard.jsx";
import bookService from "../services/bookService.js";

export default function Home() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [stats, setStats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    bookService.getFeatured().then(setFeatured);
    bookService.getRecent().then(setRecent);
    bookService.getStats().then(setStats);
  }, []);

  const goSearch = (q) => navigate(`/catalogue?q=${encodeURIComponent(q || "")}`);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-ink text-white">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <div
            className="absolute -right-20 -top-20 h-96 w-96 rounded-full"
            style={{ background: "radial-gradient(circle, #C1121F 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full"
            style={{ background: "radial-gradient(circle, #C1121F 0%, transparent 70%)" }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="container-x relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-mist-200">
              <FaPlus className="text-redcross" /> Indian Red Cross Society
            </span>
            <h1 className="mt-6 animate-fade-up font-display text-4xl font-700 leading-[1.05] tracking-tight sm:text-6xl">
              The Library that
              <span className="text-redcross"> Serves Humanity</span>
            </h1>
            <p
              className="mx-auto mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-mist-300 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Gateway to discover, connect & learn. Explore thousands of titles on first aid,
              public health, disaster management, and humanitarian service.
            </p>

            <div
              className="mx-auto mt-9 max-w-2xl animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              <SearchBar value={query} onChange={setQuery} onSubmit={goSearch} large />
            </div>

            <div
              className="mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <Link to="/catalogue" className="btn-primary">
                Browse Catalogue <FaArrowRight size={12} />
              </Link>
              <Link
                to="/subjects"
                className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                Explore Subjects
              </Link>
            </div>

            <div
              className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-mist-400"
              style={{ animationDelay: "340ms" }}
            >
              {["12,000+ titles", "Open access resources", "Remote access enabled"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <FaCheckCircle className="text-redcross" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="container-x -mt-12 relative z-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.id} stat={s} index={i} />
          ))}
        </div>
      </section>

      {/* ===== FEATURED ===== */}
      <section className="container-x py-16 sm:py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="section-eyebrow">Curated for you</p>
            <h2 className="mt-2 font-display text-3xl font-700 text-ink">Featured Collection</h2>
          </div>
          <Link
            to="/catalogue"
            className="hidden items-center gap-1.5 text-sm font-semibold text-redcross hover:gap-2.5 sm:inline-flex"
          >
            View all <FaArrowRight size={12} />
          </Link>
        </div>
        <Carousel books={featured} />
      </section>

      {/* ===== RECENTLY ADDED ===== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-redcross/10 text-redcross">
              <FaClock />
            </span>
            <div>
              <p className="section-eyebrow">Just arrived</p>
              <h2 className="font-display text-3xl font-700 text-ink">Recently Added</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUOTE ===== */}
      <section className="container-x py-16">
        <div className="relative overflow-hidden rounded-3xl bg-redcross px-8 py-14 text-center text-white sm:px-16">
          <FaQuoteLeft className="mx-auto mb-5 text-white/30" size={36} />
          <p className="mx-auto max-w-3xl font-display text-2xl font-500 leading-relaxed sm:text-3xl">
            “Knowledge shared is humanity served. A well-stocked library is the heartbeat of every
            relief effort.”
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-white/70">
            — Indian Red Cross Society Library
          </p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="container-x pb-20">
        <div className="grid items-center gap-8 rounded-3xl border border-mist-300 bg-white p-8 shadow-card sm:p-12 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Become a member</p>
            <h2 className="mt-2 font-display text-3xl font-700 text-ink">
              Start learning with us today
            </h2>
            <p className="mt-3 text-ink-soft">
              Register for free access to our physical and digital collections. Volunteers,
              students, and researchers are all welcome.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Get a Membership <FaArrowRight size={12} />
              </Link>
              <Link to="/about" className="btn-outline">
                Learn More
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: FaBookOpen, title: "Borrow Books", text: "Up to 5 titles for 15 days" },
              { icon: FaClock, title: "Extended Hours", text: "Open till 11 PM on weekdays" },
              { icon: FaPlus, title: "First Aid Resources", text: "Specialised humanitarian collection" },
              { icon: FaCheckCircle, title: "Remote Access", text: "E-journals from anywhere" },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-mist-100 p-5">
                <f.icon className="text-redcross" size={20} />
                <p className="mt-3 font-display text-base font-600 text-ink">{f.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
