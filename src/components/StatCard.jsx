import { useEffect, useRef, useState } from "react";
import * as Fa from "react-icons/fa";

function useCountUp(target, duration = 1400, start) {
  const [value, setValue] = useState(0);
  const raf = useRef();

  useEffect(() => {
    if (!start) return;
    let startTime;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.floor(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start]);

  return value;
}

export default function StatCard({ stat, index = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const Icon = Fa[stat.icon] || Fa.FaBook;
  const count = useCountUp(stat.value, 1400, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="card flex items-center gap-4 p-5 hover:-translate-y-1 hover:shadow-cardhover"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-redcross/10 text-redcross">
        <Icon size={20} />
      </span>
      <div>
        <p className="font-display text-2xl font-700 leading-none text-ink">
          {count.toLocaleString("en-IN")}
          <span className="text-redcross">{stat.suffix}</span>
        </p>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-muted">
          {stat.label}
        </p>
      </div>
    </div>
  );
}
