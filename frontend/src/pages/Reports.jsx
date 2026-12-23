import { useMemo, useState } from "react";
import {
  Download, Droplet, Users, Hospital, ClipboardList,
  CalendarDays, Heart, FileText
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function readKey(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function downloadCSV(filename, headers, rows) {
  const csv = [headers, ...rows].map((row) =>
    row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function Reports() {
  const [period, setPeriod] = useState("All Time");
  const donors = readKey("lifeflow.donors", []);
  const inventory = readKey("lifeflow.inventory", []);
  const requests = readKey("lifeflow.requests", []);
  const camps = readKey("lifeflow.camps", []);
  const hospitals = readKey("lifeflow.hospitals", []);
  const appointments = readKey("lifeflow.appointments", []);
  const donationHistory = readKey("lifeflow.donation-history", []);

  const inventoryByGroup = useMemo(() => {
    const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
    return groups.map((group) => ({
      group,
      units: inventory.filter((item) => (item.group || item.bloodGroup) === group).reduce((sum, item) => sum + Number(item.units || 0), 0),
    }));
  }, [inventory]);

  const cards = [
    { label: "Registered Donors", value: donors.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Available Units", value: inventory.reduce((sum, item) => sum + Number(item.units || 0), 0), icon: Droplet, color: "bg-red-50 text-red-600" },
    { label: "Blood Requests", value: requests.length, icon: ClipboardList, color: "bg-amber-50 text-amber-600" },
    { label: "Hospital Partners", value: hospitals.length, icon: Hospital, color: "bg-violet-50 text-violet-600" },
  ];

  const exportDonors = () => downloadCSV("lifeflow-donor-report.csv", ["Name", "Blood Group", "Age", "Phone", "City", "Status"], donors.map((item) => [item.name, item.blood, item.age, item.phone, item.city, item.status]));
  const exportInventory = () => downloadCSV("lifeflow-inventory-report.csv", ["Blood Group", "Units", "Threshold", "Expiry", "Location"], inventory.map((item) => [item.group, item.units, item.threshold, item.expiry, item.location]));
  const exportRequests = () => downloadCSV("lifeflow-blood-request-report.csv", ["Request ID", "Hospital", "Blood Group", "Units", "Priority", "Status"], requests.map((item) => [item.id, item.hospital, item.group, item.units, item.priority, item.status]));
  const exportSummary = () => downloadCSV("lifeflow-summary-report.csv", ["Metric", "Value"], cards.map((item) => [item.label, item.value]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm text-slate-500">{period} operational summary</p></div>
        <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"><option>All Time</option><option>This Month</option><option>This Year</option></select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) =>
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-extrabold text-slate-900">{value}</p></div><div className={`rounded-xl p-3 ${color}`}><Icon size={24} /></div></div></div>
        )}
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-5 flex items-center gap-2"><Droplet className="text-red-600" size={22} /><h2 className="text-lg font-extrabold text-slate-900">Blood Inventory by Group</h2></div><div className="h-[320px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={inventoryByGroup}><CartesianGrid strokeDasharray="3 3" stroke="#e8edf4" /><XAxis dataKey="group" /><YAxis /><Tooltip /><Bar dataKey="units" fill="#dc2626" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-lg font-extrabold text-slate-900">Operations Summary</h2><div className="mt-5 space-y-3">{[
          [CalendarDays, "Donation Camps", camps.length],
          [Heart, "Appointments", appointments.length],
          [FileText, "Donation Records", donationHistory.length],
          [Hospital, "Active Hospitals", hospitals.filter((item) => item.status === "Active").length],
        ].map(([Icon, label, value]) => <div key={label} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="flex items-center gap-2 text-sm font-semibold text-slate-600"><Icon size={17} />{label}</span><span className="text-sm font-extrabold text-slate-900">{value}</span></div>)}</div></div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5"><h2 className="text-lg font-extrabold text-slate-900">Export Reports</h2><p className="mt-1 text-sm text-slate-500">Download current LifeFlow data as CSV files.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Summary Report", exportSummary],
            ["Donor Report", exportDonors],
            ["Inventory Report", exportInventory],
            ["Blood Request Report", exportRequests],
          ].map(([label, action]) => <button key={label} onClick={action} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"><Download size={17} />{label}</button>)}
        </div>
      </section>
    </div>
  );
}
