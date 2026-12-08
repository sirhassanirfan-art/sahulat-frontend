export const SERVICES = [
  { key: "Home Services", label: "Home services", icon: "wrench", grad: "from-pink-500 to-rose-600", soft: "bg-pink-100 text-pink-800", blurb: "AC, plumbing, electrical and cleaning" },
  { key: "Health", label: "Health", icon: "heart", grad: "from-fuchsia-500 to-pink-600", soft: "bg-fuchsia-100 text-fuchsia-800", blurb: "Doctor and lab appointments" },
  { key: "Bills", label: "Bills", icon: "bolt", grad: "from-amber-400 to-orange-500", soft: "bg-amber-100 text-amber-800", blurb: "Utility bills paid for you" },
  { key: "Tutoring", label: "Tutoring", icon: "book", grad: "from-purple-600 to-fuchsia-700", soft: "bg-purple-100 text-purple-800", blurb: "Home tutors for every class" },
];

export const serviceFor = (key) =>
  SERVICES.find((s) => s.key === key) || {
    key, label: key, icon: "sparkle", grad: "from-slate-500 to-slate-700", soft: "bg-slate-100 text-slate-700", blurb: "",
  };

export const AREAS = ["DHA", "Clifton", "Gulshan-e-Iqbal", "North Nazimabad", "Bahria Town"];

export const STATUS_ORDER = ["Requested", "Accepted", "On the way", "In Progress", "Completed"];

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "S";