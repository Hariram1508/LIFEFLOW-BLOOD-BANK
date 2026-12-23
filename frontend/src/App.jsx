import Donors from "./pages/Donors";
import Inventory from "./pages/Inventory";
import BloodRequests from "./pages/BloodRequests";
import DonationCamps from "./pages/DonationCamps";
import Appointments from "./pages/Appointments";
import DonationHistory from "./pages/DonationHistory";
import Hospitals from "./pages/Hospitals";
import Login from "./pages/Login";
import Reports from "./pages/Reports";
import SettingsPage from "./pages/Settings";
import { useState } from "react";
import {
  LayoutDashboard, Droplet, Users, HeartPulse,
  Hospital, ChartNoAxesCombined, Settings as SettingsIcon, Menu,
  Bell, Search, ChevronDown, ArrowUpRight,
  ArrowDownRight, AlertTriangle, Activity,
  CalendarDays, X, FileText, ClipboardList, History
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area, XAxis,
  YAxis, CartesianGrid, Tooltip
} from "recharts";

const donationData = [
  { day: "Mon", units: 120 },
  { day: "Tue", units: 180 },
  { day: "Wed", units: 220 },
  { day: "Thu", units: 160 },
  { day: "Fri", units: 280 },
  { day: "Sat", units: 320 },
  { day: "Sun", units: 260 },
];

const bloodGroups = [
  { group: "A+", units: 180, percentage: 75 },
  { group: "A-", units: 95, percentage: 35, low: true },
  { group: "B+", units: 220, percentage: 88 },
  { group: "B-", units: 160, percentage: 65 },
  { group: "AB+", units: 120, percentage: 48 },
  { group: "AB-", units: 60, percentage: 25, low: true },
  { group: "O+", units: 275, percentage: 92 },
  { group: "O-", units: 98, percentage: 40 },
];

const requests = [
  { id: "BR-1024", hospital: "Apollo Hospitals", group: "O+", urgency: "High", status: "Pending", date: "Dec 22, 10:24 AM" },
  { id: "BR-1023", hospital: "MIOT Hospital", group: "A-", urgency: "Medium", status: "Approved", date: "Dec 22, 09:15 AM" },
  { id: "BR-1022", hospital: "Global Hospital", group: "B+", urgency: "High", status: "Pending", date: "Dec 22, 08:50 AM" },
  { id: "BR-1021", hospital: "Kauvery Hospital", group: "AB+", urgency: "Low", status: "Fulfilled", date: "Dec 21, 06:30 PM" },
  { id: "BR-1020", hospital: "SIMS Hospital", group: "O-", urgency: "Medium", status: "Approved", date: "Dec 21, 05:12 PM" },
];

const donors = [
  { name: "Priya Sharma", initials: "PS", time: "Donated 2 days ago", group: "O+", color: "bg-indigo-100 text-indigo-600" },
  { name: "Ramesh Kumar", initials: "RK", time: "Donated 3 days ago", group: "A-", color: "bg-rose-100 text-rose-600" },
  { name: "Manoj Kumar", initials: "MK", time: "Donated 4 days ago", group: "B+", color: "bg-teal-100 text-teal-600" },
];

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Blood Inventory", icon: Droplet },
  { name: "Donors", icon: Users },
  { name: "Blood Requests", icon: ClipboardList },
  { name: "Donation Camps", icon: CalendarDays },
  { name: "Appointments", icon: CalendarDays },
  { name: "Donation History", icon: History },
  { name: "Hospitals", icon: Hospital },
  { name: "Reports", icon: ChartNoAxesCombined },
  { name: "Settings", icon: SettingsIcon },
];

function StatCard({ title, value, subtitle, icon: Icon, color, trend, down }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border p-5 ${color}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-600">{title}</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </h2>
          <p className={`mt-2 flex items-center gap-1 text-xs font-bold ${down ? "text-red-600" : "text-emerald-600"}`}>
            {down ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
            {trend} <span className="font-medium text-slate-500">{subtitle}</span>
          </p>
        </div>
        <div className="rounded-xl bg-white/80 p-3 shadow-sm">
          <Icon size={26} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ value }) {
  const styles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-blue-100 text-blue-700",
    Low: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-emerald-100 text-emerald-700",
    Fulfilled: "bg-blue-100 text-blue-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles[value] || "bg-slate-100 text-slate-600"}`}>
      {value}
    </span>
  );
}

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#0d1b38] text-white transition-transform duration-300 lg:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex h-24 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-700 shadow-lg shadow-red-900/30">
            <Activity size={29} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Life<span className="text-red-500">Flow</span>
            </h1>
            <p className="text-xs text-slate-300">Blood Bank System</p>
          </div>
          <button className="ml-auto lg:hidden" onClick={() => setMobileOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
            Main Menu
          </p>
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const selected = active === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActive(item.name);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                    selected
                      ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-950/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {item.name === "Blood Requests" && (
                    <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px]">36</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              <HeartPulse size={34} />
            </div>
            <h3 className="font-bold">Donate Blood</h3>
            <p className="mt-1 text-sm text-slate-300">Save Lives ❤️</p>
            <div className="mt-4 h-1 rounded-full bg-gradient-to-r from-transparent via-red-500 to-transparent" />
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            © 2026 LifeFlow<br />Blood Bank Management
          </p>
        </div>
      </aside>
    </>
  );
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Donors" value="2,840" trend="+12%" subtitle="vs last month" icon={Users} color="border-rose-100 bg-rose-50 text-rose-600" />
        <StatCard title="Available Blood Units" value="1,248" trend="+8%" subtitle="vs last month" icon={Droplet} color="border-blue-100 bg-blue-50 text-blue-600" />
        <StatCard title="Pending Requests" value="36" trend="-5%" subtitle="vs last month" icon={Hospital} color="border-orange-100 bg-orange-50 text-orange-600" down />
        <StatCard title="Critical Stock" value="4" trend="Action Required" subtitle="" icon={AlertTriangle} color="border-red-100 bg-red-50 text-red-600" down />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Droplet className="fill-red-500 text-red-500" size={22} />
              Blood Group Inventory
            </h2>
            <button className="text-sm font-bold text-red-600 hover:text-red-800">
              View Details →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {bloodGroups.map((blood) => (
              <div key={blood.group} className={`rounded-xl border p-4 transition hover:-translate-y-1 hover:shadow-md ${
                blood.low ? "border-rose-200 bg-rose-50/60" : "border-slate-200 bg-slate-50/70"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-extrabold text-slate-800">
                    <Droplet size={17} className="fill-red-600 text-red-600" />
                    {blood.group}
                  </span>
                  {blood.low && (
                    <span className="rounded-full bg-red-500 px-2 py-0.5 text-[9px] font-bold text-white">Low</span>
                  )}
                </div>
                <p className="mt-4 text-2xl font-extrabold text-slate-900">{blood.units}</p>
                <p className="text-xs text-slate-500">Units available</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${blood.low ? "bg-red-500" : "bg-emerald-500"}`}
                    style={{ width: `${blood.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <ChartNoAxesCombined className="text-blue-600" size={22} />
              Weekly Donation Activity
            </h2>
            <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">
              This Week <ChevronDown size={13} className="ml-1 inline" />
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={donationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="donationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef233c" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#ef233c" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8edf4" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="units" stroke="#ef233c" strokeWidth={3} fill="url(#donationGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_0.85fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <ClipboardList className="text-red-600" size={22} />
              Recent Blood Requests
            </h2>
            <button className="text-sm font-bold text-red-600">View All →</button>
          </div>

          <div className="overflow-x-auto px-5 pb-5">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50 text-xs text-slate-500">
                  <th className="px-3 py-3">Request ID</th>
                  <th className="px-3 py-3">Hospital</th>
                  <th className="px-3 py-3">Group</th>
                  <th className="px-3 py-3">Urgency</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-3 py-4 font-bold text-slate-700">{request.id}</td>
                    <td className="px-3 py-4 font-semibold text-slate-800">{request.hospital}</td>
                    <td className="px-3 py-4 font-bold text-slate-800">{request.group}</td>
                    <td className="px-3 py-4"><StatusBadge value={request.urgency} /></td>
                    <td className="px-3 py-4"><StatusBadge value={request.status} /></td>
                    <td className="px-3 py-4 whitespace-nowrap text-xs text-slate-500">{request.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-red-100 p-5">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-red-600 p-3 text-white">
                <AlertTriangle size={23} />
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-red-800">Critical Stock Alert</h3>
                <p className="mt-2 text-sm font-semibold text-slate-800">Blood Group A- is running low!</p>
                <p className="mt-1 text-xs text-slate-600">Only 95 units available.</p>
                <button className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-red-700">
                  Restock Now
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-extrabold text-slate-900">Recent Donor Activity</h2>
              <button className="text-xs font-bold text-red-600">View All →</button>
            </div>
            <div className="space-y-4">
              {donors.map((donor) => (
                <div key={donor.name} className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold ${donor.color}`}>
                    {donor.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-800">{donor.name}</p>
                    <p className="text-xs text-slate-500">{donor.time}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700">
                    {donor.group}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ComingSoon({ page }) {
  const Icon = navigation.find((item) => item.name === page)?.icon || FileText;

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div className="rounded-2xl bg-red-50 p-5 text-red-600">
        <Icon size={38} />
      </div>
      <h2 className="mt-5 text-2xl font-extrabold text-slate-900">{page}</h2>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        This module is part of the LifeFlow Blood Bank Management System.
        We will build its complete functionality in the upcoming steps.
      </p>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lifeflow.user"));
    } catch {
      return null;
    }
  });

  if (!user) return <Login onAuthenticated={setUser} />;

  const logout = () => {
    localStorage.removeItem("lifeflow.token");
    localStorage.removeItem("lifeflow.user");
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fc]">
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="min-h-screen lg:ml-[260px]">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="flex min-h-[82px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                <Menu size={24} />
              </button>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Good morning, Admin 👋
                </h1>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Together, we can save more lives.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 md:flex">
                <Search size={18} className="text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search donors, requests..."
                  className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
              <button className="relative rounded-full border border-slate-200 p-3 text-slate-600 hover:bg-slate-50">
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
              </button>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-white">
                  AD
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-slate-800">{user.name || "Admin"}</p>
                  <p className="text-xs text-slate-500">{user.role === "staff" ? "Staff" : "Administrator"}</p>
                </div>
                <button onClick={logout} title="Sign out" className="hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 sm:block">
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="px-5 py-7 lg:px-8">
          {active !== "Donation Camps" && (
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-600">LifeFlow / Management</p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{active}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your blood bank operations in one place.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm">
                <CalendarDays size={17} className="text-red-500" />
                {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
              </div>
            </div>
          )}

          {active === "Overview" ? (<Dashboard />) : active === "Donors" ? (<Donors />)
         : active === "Blood Inventory" ? (<Inventory />) : active === "Blood Requests" ? ( <BloodRequests />) : active === "Donation Camps" ? (
         <DonationCamps />)           : active === "Appointments" ? (<Appointments />)
         : active === "Donation History" ? (<DonationHistory />)
         : active === "Hospitals" ? (<Hospitals />)
         : active === "Reports" ? (<Reports />)
         : active === "Settings" ? (<SettingsPage />)
         : (<ComingSoon page={active} />)}

          <footer className="mt-8 flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
            <span>© 2026 LifeFlow Blood Bank Management System</span>
            <span className="flex items-center gap-1"><HeartPulse size={14} className="text-red-500" /> Saving lives together</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
