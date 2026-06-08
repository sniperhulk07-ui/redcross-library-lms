// Mock dataset used until a real backend is connected.
// Shape mirrors a typical LMS book record so swapping to a real API is trivial.

export const subjects = [
  { id: "first-aid", name: "First Aid & Emergency Care", icon: "FaPlus", count: 184 },
  { id: "public-health", name: "Public Health & Hygiene", icon: "FaHeartbeat", count: 142 },
  { id: "disaster", name: "Disaster Management", icon: "FaHouseDamage", count: 97 },
  { id: "nursing", name: "Nursing & Patient Care", icon: "FaUserNurse", count: 156 },
  { id: "humanitarian", name: "Humanitarian Law", icon: "FaBalanceScale", count: 63 },
  { id: "blood", name: "Blood Banking & Transfusion", icon: "FaTint", count: 78 },
  { id: "community", name: "Community Service", icon: "FaHandsHelping", count: 88 },
  { id: "youth", name: "Youth & Volunteer Training", icon: "FaUsers", count: 71 },
];

const titles = [
  ["Principles of First Aid", "Dr. A. Mehta", "first-aid", 1998],
  ["Emergency Trauma Response", "R. Krishnan", "first-aid", 2015],
  ["Field Guide to CPR", "S. Banerjee", "first-aid", 2019],
  ["Community Health Nursing", "P. Iyer", "nursing", 2012],
  ["Foundations of Public Health", "M. Rao", "public-health", 2008],
  ["Epidemiology for Beginners", "K. Sharma", "public-health", 2017],
  ["Disaster Preparedness Manual", "IFRC Press", "disaster", 2020],
  ["Flood & Cyclone Response", "N. Pillai", "disaster", 2016],
  ["International Humanitarian Law", "J. Verghese", "humanitarian", 2011],
  ["Geneva Conventions Explained", "L. DeSouza", "humanitarian", 2014],
  ["Blood Transfusion Practice", "Dr. V. Nair", "blood", 2013],
  ["Safe Blood Donation", "WHO Guidelines", "blood", 2021],
  ["Patient Care Fundamentals", "R. Joshi", "nursing", 2018],
  ["Hygiene & Sanitation", "T. Gupta", "public-health", 2009],
  ["Volunteer Leadership", "A. Kapoor", "youth", 2019],
  ["Youth Red Cross Handbook", "IRCS", "youth", 2022],
  ["Community Mobilisation", "S. Reddy", "community", 2015],
  ["Relief Camp Management", "D. Bose", "community", 2020],
  ["Wound Care Essentials", "M. Fernandes", "first-aid", 2017],
  ["Ambulance Operations", "H. Singh", "first-aid", 2016],
  ["Mental Health First Aid", "G. Menon", "public-health", 2021],
  ["Pediatric Emergency Care", "Dr. S. Roy", "nursing", 2020],
  ["Mass Casualty Management", "P. Choudhary", "disaster", 2018],
  ["Refugee Assistance Protocols", "ICRC", "humanitarian", 2019],
];

const publishers = [
  "Red Cross Publications",
  "Oxford Medical Press",
  "Springer Health",
  "WHO Press",
  "National Book Trust",
];

const covers = ["#C1121F", "#780000", "#9E0E19", "#5A0006", "#DB3E45"];

function makeBook(idx) {
  const [title, author, subject, year] = titles[idx % titles.length];
  const copies = (idx % 5) + 1;
  const available = idx % 4 === 0 ? 0 : Math.max(1, copies - (idx % 3));
  return {
    id: idx + 1,
    title: idx < titles.length ? title : `${title} (Vol. ${Math.floor(idx / titles.length) + 1})`,
    author,
    subject,
    year,
    isbn: `978-81-${String(1000 + idx).padStart(4, "0")}-${(idx % 9) + 1}`,
    publisher: publishers[idx % publishers.length],
    edition: `${(idx % 4) + 1}th Ed.`,
    callNumber: `${subject.slice(0, 3).toUpperCase()}-${100 + idx}`,
    totalCopies: copies,
    availableCopies: available,
    coverColor: covers[idx % covers.length],
    rating: (3.6 + (idx % 14) / 10).toFixed(1),
    addedOn: new Date(2026, 4, 30 - (idx % 28)).toISOString().slice(0, 10),
    featured: idx % 6 === 0,
  };
}

export const books = Array.from({ length: 48 }, (_, i) => makeBook(i));

export const featuredBooks = books.filter((b) => b.featured).slice(0, 8);

export const recentBooks = [...books]
  .sort((a, b) => new Date(b.addedOn) - new Date(a.addedOn))
  .slice(0, 6);

export const stats = [
  { id: "books", label: "Total Titles", value: 12480, suffix: "+", icon: "FaBook" },
  { id: "members", label: "Active Members", value: 3650, suffix: "+", icon: "FaUsers" },
  { id: "ejournals", label: "E-Journals", value: 540, suffix: "+", icon: "FaNewspaper" },
  { id: "branches", label: "State Branches", value: 36, suffix: "", icon: "FaMapMarkedAlt" },
];

export const recentUploads = [
  { id: 1, file: "first_aid_collection.xlsx", records: 184, date: "2026-05-30", by: "Library Admin" },
  { id: 2, file: "disaster_mgmt_2026.xlsx", records: 97, date: "2026-05-28", by: "Library Admin" },
  { id: 3, file: "nursing_titles.xlsx", records: 156, date: "2026-05-25", by: "Library Admin" },
  { id: 4, file: "humanitarian_law.xlsx", records: 63, date: "2026-05-22", by: "Library Admin" },
];
