
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Search, Plus, Users, Droplet,
  Pencil, Trash2, X, Phone, Mail, MapPin,
  Filter, UserCheck, UserX,
  Download
} from "lucide-react";

const initialDonors = [
  { id: 1, name: "Priya Sharma", blood: "O+", age: 26, gender: "Female", phone: "9876543210", email: "priya@gmail.com", city: "Chennai", lastDonation: "2026-11-12", status: "Active" },
  { id: 2, name: "Ramesh Kumar", blood: "A-", age: 31, gender: "Male", phone: "9876543211", email: "ramesh@gmail.com", city: "Avadi", lastDonation: "2026-10-20", status: "Active" },
  { id: 3, name: "Manoj Kumar", blood: "B+", age: 28, gender: "Male", phone: "9876543212", email: "manoj@gmail.com", city: "Tambaram", lastDonation: "2026-09-15", status: "Active" },
  { id: 4, name: "Divya Raj", blood: "AB+", age: 24, gender: "Female", phone: "9876543213", email: "divya@gmail.com", city: "Velachery", lastDonation: "2026-08-10", status: "Inactive" },
  { id: 5, name: "Arun Kumar", blood: "O-", age: 35, gender: "Male", phone: "9876543214", email: "arun@gmail.com", city: "Porur", lastDonation: "2026-12-01", status: "Active" },
  { id: 6, name: "Sneha R", blood: "A+", age: 22, gender: "Female", phone: "9876543215", email: "sneha@gmail.com", city: "Anna Nagar", lastDonation: "2026-07-22", status: "Active" },
  { id: 7, name: "Karthik S", blood: "B-", age: 30, gender: "Male", phone: "9876543216", email: "karthik@gmail.com", city: "Guindy", lastDonation: "2026-06-12", status: "Inactive" },
  { id: 8, name: "Meena Devi", blood: "AB-", age: 27, gender: "Female", phone: "9876543217", email: "meena@gmail.com", city: "Chromepet", lastDonation: "2026-10-05", status: "Active" },
];

const emptyForm = {
  name: "",
  blood: "O+",
  age: "",
  gender: "Male",
  phone: "",
  email: "",
  city: "",
  lastDonation: "",
  status: "Active",
};

const bloodOptions = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function SummaryCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-extrabold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

function DonorModal({ donor, onClose, onSave }) {
  const [form, setForm] = useState(donor || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.city.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.age < 18 || form.age > 65) {
      setError("Donor age must be between 18 and 65.");
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    onSave({
      ...form,
      age: Number(form.age),
    });
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-red-400 focus:bg-white";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {donor ? "Edit Donor" : "Register New Donor"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter the donor's information below.
            </p>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Full Name *
              <input className={fieldClass} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter full name" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Blood Group *
              <select className={fieldClass} value={form.blood} onChange={(e) => update("blood", e.target.value)}>
                {bloodOptions.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Age *
              <input className={fieldClass} type="number" min="18" max="65" value={form.age} onChange={(e) => update("age", e.target.value)} placeholder="Enter age" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Gender
              <select className={fieldClass} value={form.gender} onChange={(e) => update("gender", e.target.value)}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Phone Number *
              <input className={fieldClass} type="tel" maxLength={10} value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Email Address
              <input className={fieldClass} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="example@email.com" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              City *
              <input className={fieldClass} value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Enter city" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Last Donation
              <input className={fieldClass} type="date" value={form.lastDonation} onChange={(e) => update("lastDonation", e.target.value)} />
            </label>

            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Donor Status
              <select className={fieldClass} value={form.status} onChange={(e) => update("status", e.target.value)}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </label>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700">
              {donor ? "Save Changes" : "Register Donor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Donors() {
  const [donors, setDonors] = usePersistentState("lifeflow.donors", initialDonors);
  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDonor, setEditingDonor] = useState(null);

  const filteredDonors = useMemo(() => {
    return donors.filter((donor) => {
      const query = search.toLowerCase();

      const matchesSearch =
        donor.name.toLowerCase().includes(query) ||
        donor.phone.includes(query) ||
        donor.city.toLowerCase().includes(query) ||
        donor.email.toLowerCase().includes(query);

      const matchesBlood =
        bloodFilter === "All" || donor.blood === bloodFilter;

      const matchesStatus =
        statusFilter === "All" || donor.status === statusFilter;

      return matchesSearch && matchesBlood && matchesStatus;
    });
  }, [donors, search, bloodFilter, statusFilter]);

  const activeCount = donors.filter((d) => d.status === "Active").length;
  const inactiveCount = donors.length - activeCount;

  const openAddModal = () => {
    setEditingDonor(null);
    setModalOpen(true);
  };

  const openEditModal = (donor) => {
    setEditingDonor(donor);
    setModalOpen(true);
  };

  const saveDonor = (data) => {
    if (editingDonor) {
      setDonors((prev) =>
        prev.map((d) => d.id === editingDonor.id ? { ...data, id: d.id } : d)
      );
    } else {
      setDonors((prev) => [
        { ...data, id: Date.now() },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingDonor(null);
  };

  const deleteDonor = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this donor?");
    if (!confirmed) return;
    setDonors((prev) => prev.filter((d) => d.id !== id));
  };

  const exportCSV = () => {
    const headers = ["Name", "Blood Group", "Age", "Gender", "Phone", "Email", "City", "Status"];
    const rows = filteredDonors.map((d) => [
      d.name, d.blood, d.age, d.gender, d.phone, d.email, d.city, d.status
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifeflow-donors.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const inputClass =
    "rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Total Donors" value={donors.length.toLocaleString()} subtitle="Registered donors" icon={Users} color="bg-blue-50 text-blue-600" />
        <SummaryCard title="Active Donors" value={activeCount.toLocaleString()} subtitle="Currently active" icon={UserCheck} color="bg-emerald-50 text-emerald-600" />
        <SummaryCard title="Inactive Donors" value={inactiveCount.toLocaleString()} subtitle="Inactive records" icon={UserX} color="bg-orange-50 text-orange-600" />
        <SummaryCard title="Blood Groups" value="8" subtitle="Supported blood types" icon={Droplet} color="bg-rose-50 text-red-600" />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Donor Directory</h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage registered donors and their information.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Download size={17} /> Export CSV
            </button>
            <button onClick={openAddModal} className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700">
              <Plus size={18} /> Add Donor
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_180px_180px]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, phone, email or city..."
              className={`${inputClass} w-full pl-11`}
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select value={bloodFilter} onChange={(e) => setBloodFilter(e.target.value)} className={`${inputClass} w-full pl-9`}>
              <option value="All">All Blood Groups</option>
              {bloodOptions.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>

          <div className="relative">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`${inputClass} w-full`}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-4">Donor</th>
                <th className="px-4 py-4">Blood Group</th>
                <th className="px-4 py-4">Contact</th>
                <th className="px-4 py-4">Location</th>
                <th className="px-4 py-4">Last Donation</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonors.map((donor) => (
                <tr key={donor.id} className="border-b border-slate-100 transition hover:bg-slate-50/80">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 font-extrabold text-red-600">
                        {donor.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{donor.name}</p>
                        <p className="text-xs text-slate-500">{donor.age} years · {donor.gender}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-2 font-extrabold text-red-600">
                      <Droplet size={14} /> {donor.blood}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <p className="flex items-center gap-2 font-semibold text-slate-700"><Phone size={13} className="text-slate-400" /> {donor.phone}</p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-500"><Mail size={13} /> {donor.email || "Not provided"}</p>
                  </td>

                  <td className="px-4 py-4">
                    <span className="flex items-center gap-1 text-slate-600"><MapPin size={14} /> {donor.city}</span>
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    {donor.lastDonation || "No record"}
                  </td>

                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      donor.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {donor.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEditModal(donor)} title="Edit donor" className="rounded-lg border border-slate-200 p-2 text-blue-600 hover:bg-blue-50">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => deleteDonor(donor.id)} title="Delete donor" className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDonors.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-4 py-14 text-center">
                    <Users size={35} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-bold text-slate-600">No donors found</p>
                    <p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Showing {filteredDonors.length} of {donors.length} donors</span>
          <span>LifeFlow Donor Management</span>
        </div>
      </section>

      {modalOpen && (
        <DonorModal
          donor={editingDonor}
          onClose={() => {
            setModalOpen(false);
            setEditingDonor(null);
          }}
          onSave={saveDonor}
        />
      )}
    </div>
  );
}
