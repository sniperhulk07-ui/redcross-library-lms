import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

const details = [
  { icon: FaMapMarkerAlt, title: "Address", lines: ["1 Red Cross Road", "New Delhi 110001, India"] },
  { icon: FaPhoneAlt, title: "Phone", lines: ["+91 11 2371 6441", "+91 11 2371 6424"] },
  { icon: FaEnvelope, title: "Email", lines: ["library@indianredcross.org"] },
  { icon: FaClock, title: "Hours", lines: ["Mon–Sat: 9:00 AM – 11:00 PM", "Sun & Holidays: 9:00 AM – 9:00 PM"] },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setSending(true);
    // Simulate sending — replace with api.post('/contact', form)
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success("Message sent! Our librarians will reply soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-ink py-14 text-white sm:py-20">
        <div className="container-x">
          <p className="section-eyebrow">Get in Touch</p>
          <h1 className="mt-3 font-display text-4xl font-700 sm:text-5xl">Contact the Library</h1>
          <p className="mt-3 max-w-2xl text-mist-300">
            Questions about membership, inter-library loans, or research support? We'd love to help.
          </p>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Details */}
          <div className="space-y-4 lg:col-span-2">
            {details.map((d) => (
              <div key={d.title} className="card flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-redcross/10 text-redcross">
                  <d.icon size={18} />
                </span>
                <div>
                  <p className="font-display text-base font-600 text-ink">{d.title}</p>
                  {d.lines.map((l) => (
                    <p key={l} className="text-sm text-ink-muted">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="card p-6 sm:p-8 lg:col-span-3">
            <h2 className="font-display text-2xl font-700 text-ink">Send us a message</h2>
            <p className="mt-1 text-sm text-ink-muted">
              We typically respond within one working day.
            </p>

            <div className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-soft">
                    Full Name *
                  </label>
                  <input
                    className="input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-soft">
                    Email *
                  </label>
                  <input
                    type="email"
                    className="input"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink-soft">Subject</label>
                <input
                  className="input"
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink-soft">
                  Message *
                </label>
                <textarea
                  rows={5}
                  className="input resize-none"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Write your message…"
                />
              </div>
              <button onClick={handleSubmit} disabled={sending} className="btn-primary w-full sm:w-auto">
                {sending ? "Sending…" : (
                  <>
                    Send Message <FaPaperPlane size={12} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
