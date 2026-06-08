import { Link } from "react-router-dom";
import {
  FaPlus,
  FaBullseye,
  FaEye,
  FaUsers,
  FaBook,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const values = [
  {
    icon: FaBullseye,
    title: "Our Mission",
    text: "To democratise access to humanitarian, medical, and public-health knowledge for every volunteer, student, and citizen.",
  },
  {
    icon: FaEye,
    title: "Our Vision",
    text: "A connected network of learning that strengthens India's capacity to prevent and relieve human suffering.",
  },
  {
    icon: FaUsers,
    title: "Our Community",
    text: "Serving 3,650+ active members including first-aiders, nurses, researchers, and youth volunteers nationwide.",
  },
];

const facilities = [
  { icon: FaBook, label: "Reference & Lending Sections" },
  { icon: FaClock, label: "Reading Rooms open till 11 PM" },
  { icon: FaUsers, label: "Group Study & Discussion Zones" },
  { icon: FaPlus, label: "Dedicated First-Aid Resource Desk" },
];

const timeline = [
  { year: "1920", text: "Indian Red Cross Society established by parliamentary act." },
  { year: "1965", text: "First dedicated humanitarian reference library opened in New Delhi." },
  { year: "2010", text: "Digitisation drive — e-journals and remote access introduced." },
  { year: "2026", text: "Modern LMS launched: catalogue, online reservations, and bulk cataloguing." },
];

export default function About() {
  return (
    <div>
      {/* Header */}
      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="container-x">
          <p className="section-eyebrow">About the Library</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-700 leading-tight sm:text-5xl">
            A state-of-the-art home for humanitarian knowledge
          </h1>
          <p className="mt-5 max-w-3xl text-mist-300">
            The Indian Red Cross Society Library is housed in a purpose-built facility close to all
            academic and administrative blocks. With soothing courtyards, abundant natural light,
            and seating for hundreds of readers, it is both an architectural marvel and a centre of
            learning.
          </p>
        </div>
      </section>

      {/* Mission / Vision / Community */}
      <section className="container-x -mt-10 relative z-10">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="card p-6 hover:-translate-y-1 hover:shadow-cardhover">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-redcross/10 text-redcross">
                <v.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-xl font-600 text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview split */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Library Overview</p>
            <h2 className="mt-2 font-display text-3xl font-700 text-ink">
              Designed for discovery and focus
            </h2>
            <p className="mt-4 text-ink-soft">
              Spread across multiple floors, the library organises its collection by subject — from
              first aid and nursing to disaster management and international humanitarian law. Each
              series of courtyards is used for a different activity, balancing quiet study with
              collaborative learning.
            </p>
            <ul className="mt-6 space-y-3">
              {facilities.map((f) => (
                <li key={f.label} className="flex items-center gap-3 text-sm font-medium text-ink-soft">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-redcross/10 text-redcross">
                    <f.icon size={15} />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
            <Link to="/catalogue" className="btn-primary mt-7">
              Explore the Collection <FaArrowRight size={12} />
            </Link>
          </div>

          {/* Stats panel */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { big: "65,000", small: "sq. ft. facility" },
              { big: "950+", small: "reader seats" },
              { big: "12,480+", small: "titles catalogued" },
              { big: "540+", small: "e-journals" },
            ].map((s) => (
              <div
                key={s.small}
                className="rounded-2xl border border-mist-300 bg-gradient-to-br from-white to-mist-100 p-6 text-center shadow-soft"
              >
                <p className="font-display text-3xl font-700 text-redcross">{s.big}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {s.small}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="mb-10 text-center">
            <p className="section-eyebrow">Our Journey</p>
            <h2 className="mt-2 font-display text-3xl font-700 text-ink">A century of service</h2>
          </div>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-mist-300 sm:left-1/2" />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <div
                  key={t.year}
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    i % 2 === 0 ? "sm:ml-auto sm:flex-row" : "sm:mr-auto sm:flex-row-reverse sm:text-right"
                  }`}
                >
                  <span className="absolute left-4 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-4 border-white bg-redcross text-[10px] font-bold text-white sm:left-0">
                    <FaPlus size={10} />
                  </span>
                  <div className="ml-10 rounded-2xl border border-mist-300 bg-mist-100 p-5 shadow-soft sm:ml-0">
                    <p className="font-display text-lg font-700 text-redcross">{t.year}</p>
                    <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="container-x py-16">
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-redcross px-8 py-12 text-center text-white">
          <FaMapMarkerAlt size={28} className="text-white/80" />
          <h2 className="font-display text-2xl font-700">Visit us in person</h2>
          <p className="max-w-xl text-white/85">
            Indian Red Cross Society, 1 Red Cross Road, New Delhi 110001. Open Monday–Saturday,
            9:00 AM to 11:00 PM.
          </p>
          <Link to="/contact" className="btn mt-3 bg-white text-redcross hover:bg-mist-100">
            Get Directions <FaArrowRight size={12} />
          </Link>
        </div>
      </section>
    </div>
  );
}
