import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Fa from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import bookService from "../services/bookService.js";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    bookService.getSubjects().then(setSubjects);
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="bg-ink py-14 text-white sm:py-20">
        <div className="container-x">
          <p className="section-eyebrow">Browse by Subject</p>
          <h1 className="mt-3 font-display text-4xl font-700 sm:text-5xl">Explore our collection</h1>
          <p className="mt-3 max-w-2xl text-mist-300">
            Our holdings are organised across {subjects.length} core subjects spanning humanitarian
            service, healthcare, and emergency response.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="container-x py-14">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s, i) => {
            const Icon = Fa[s.icon] || Fa.FaBook;
            return (
              <button
                key={s.id}
                onClick={() => navigate(`/catalogue?subject=${s.id}`)}
                className="card group relative overflow-hidden p-6 text-left hover:-translate-y-1 hover:shadow-cardhover"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Accent corner */}
                <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-redcross/5 transition-transform duration-500 group-hover:scale-150" />

                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-redcross/10 text-redcross transition-colors group-hover:bg-redcross group-hover:text-white">
                  <Icon size={24} />
                </span>
                <h3 className="relative mt-5 font-display text-xl font-600 text-ink">{s.name}</h3>
                <p className="relative mt-1.5 text-sm text-ink-muted">
                  {s.count} titles available
                </p>
                <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-redcross group-hover:gap-2.5">
                  Browse books <FaArrowRight size={11} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* CTA strip */}
      <section className="container-x pb-16">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-mist-300 bg-white p-6 shadow-soft sm:flex-row sm:p-8">
          <div>
            <h3 className="font-display text-xl font-600 text-ink">Can't find a subject?</h3>
            <p className="mt-1 text-sm text-ink-muted">
              Request a title or suggest a new collection area for our librarians.
            </p>
          </div>
          <button onClick={() => navigate("/contact")} className="btn-primary shrink-0">
            Suggest a Title <FaArrowRight size={12} />
          </button>
        </div>
      </section>
    </div>
  );
}
