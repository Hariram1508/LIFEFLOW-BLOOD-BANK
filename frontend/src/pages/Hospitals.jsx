import { useMemo, useState } from "react";
import {
  Building2, Download, Filter, Mail, MapPin, Pencil, Phone,
  Plus, Search, Trash2, Users, X
} from "lucide-react";
import usePersistentState from "../hooks/usePersistentState";

const initialHospitals = [
  { id: "HSP-001", name: "Apollo Hospitals", type: "Private", city: "Chennai", contact: "9876543210", email: "bloodbank@apollo.example", address: "Greams Road, Chennai", status: "Active" },
  { id: "HSP-002", name: "MIOT International", type: "Private", city: "Chennai", contact: "9876543211", email: "bloodbank@miot.example", address: "Mount Poonamallee Road, Chennai", status: "Active" },
  { id: "HSP-003", name: "Government General Hospital", type: "Government", city: "Chennai", contact: "9876543212", email: "bloodbank@gh.example", address: "Park Town, Chennai", status: "Active" },
  { id: "HSP-004", name: "Kauvery Hospital", type: "Private", city: "Trichy", contact: "9876543213", email: "bloodbank@kauvery.example", address: "Tennur, Trichy", status: "Pending" },
  { id: "HSP-005", name: "KMCH", type: "Private", city: "Coimbatore", contact: "9876543214", email: "bloodbank@kmch.example", address: "Avinashi Road, Coimbatore", status: "Active" },
];

const emptyForm = {
  name: "",
  type: "Private",
  city: "",
  contact: "",
  email: "",
  address: "",
  status: "Active",
};

function HospitalModal({ hospital, onClose, onSave }) {
  const [form, setForm] = useState(hospital || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setError("");
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.city.trim() || !form.contact.trim() || !form.address.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.contact)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    onSave(form);
  };

  const fieldClass = "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{hospital ? "Edit Hospital" : "Register Hospital"}</h2>
            <p className="mt-1 text-sm text-slate-500">Manage a hospital partner and its blood bank contact.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-xl p-2 text-slate-500 hover:bg-slate-100">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Hospital Name *
              <input autoFocus value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Enter hospital name" className={fieldClass} />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Hospital Type *
              <select value={form.type} onChange={(event) => update("type", event.target.value)} className={fieldClass}>
                <option>Private</option>
                <option>Government</option>
                <option>Trust</option>
                <option>Medical College</option>
              </select>
            </label>
            <label className="text-sm font-semibold text-slate-700">
              City *
              <input value={form.city} onChange={(event) => update("city", event.target.value)} placeholder="Enter city" className={fieldClass} />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Contact Number *
              <input inputMode="numeric" maxLength={10} value={form.contact} onChange={(event) => update("contact", event.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" className={fieldClass} />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Email Address
              <input type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="bloodbank@example.org" className={fieldClass} />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Partnership Status
              <select value={form.status} onChange={(event) => update("status", event.target.value)} className={fieldClass}>
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
              </select>
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Address *
              <input value={form.address} onChange={(event) => update("address", event.target.value)} placeholder="Street address and locality" className={fieldClass} />
            </label>
          </div>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">{error}</p>}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700">
              {hospital ? "Save Changes" : "Register Hospital"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Hospitals() {
  const [hospitals, setHospitals] = usePersistentState("lifeflow.hospitals", initialHospitals);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);

  const filteredHospitals = useMemo(() => {
    const query = search.trim().toLowerCase();
    return hospitals.filter((hospital) => {
      const matchesSearch = [
        hospital.name, hospital.city, hospital.contact, hospital.email,
        hospital.address, hospital.id,
      ].some((value) => value.toLowerCase().includes(query));
      return matchesSearch && (statusFilter === "All" || hospital.status === statusFilter);
    });
  }, [hospitals, search, statusFilter]);

  const saveHospital = (data) => {
    if (editingHospital) {
      setHospitals((previous) => previous.map((hospital) =>
        hospital.id === editingHospital.id ? { ...data, id: hospital.id } : hospital
      ));
    } else {
      setHospitals((previous) => [
        { ...data, id: `HSP-${String(Date.now()).slice(-6)}` },
        ...previous,
      ]);
    }
    setModalOpen(false);
    setEditingHospital(null);
  };

  const deleteHospital = (id) => {
    if (!window.confirm("Delete this hospital partner?")) return;
    setHospitals((previous) => previous.filter((hospital) => hospital.id !== id));
  };

  const exportCSV = () => {
    const headers = ["Hospital ID", "Hospital", "Type", "City", "Contact", "Email", "Address", "Status"];
    const rows = filteredHospitals.map((hospital) => [
      hospital.id, hospital.name, hospital.type, hospital.city, hospital.contact,
      hospital.email, hospital.address, hospital.status,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifeflow-hospitals.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeCount = hospitals.filter((hospital) => hospital.status === "Active").length;
  const cityCount = new Set(hospitals.map((hospital) => hospital.city.toLowerCase())).size;
  const inputClass = "rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Registered Hospitals</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{hospitals.length}</p>
          <p className="mt-1 text-xs text-slate-400">Partner facilities</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Active Partners</p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">{activeCount}</p>
          <p className="mt-1 text-xs text-slate-400">Available for coordination</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Cities Covered</p>
          <p className="mt-2 text-3xl font-extrabold text-blue-600">{cityCount}</p>
          <p className="mt-1 text-xs text-slate-400">Across partner network</p>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Hospital Directory</h2>
            <p className="mt-1 text-sm text-slate-500">Manage partner facilities and blood bank contacts.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Download size={17} /> Export CSV
            </button>
            <button onClick={() => { setEditingHospital(null); setModalOpen(true); }} className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700">
              <Plus size={18} /> Add Hospital
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_200px]">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search hospital, city or contact..." className={`${inputClass} w-full pl-11`} />
          </div>
          <div className="relative">
            <Filter size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className={`${inputClass} w-full pl-9`}>
              <option value="All">All Statuses</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-4">Hospital</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Contact</th>
                <th className="px-4 py-4">Location</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredHospitals.map((hospital) => (
                <tr key={hospital.id} className="border-b border-slate-100 transition hover:bg-slate-50/80">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Building2 size={19} /></div>
                      <div>
                        <p className="font-bold text-slate-800">{hospital.name}</p>
                        <p className="text-xs text-slate-400">{hospital.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium text-slate-600">{hospital.type}</td>
                  <td className="px-4 py-4">
                    <p className="flex items-center gap-2 font-semibold text-slate-700"><Phone size={13} className="text-slate-400" />{hospital.contact}</p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-500"><Mail size={13} />{hospital.email || "Not provided"}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="flex items-center gap-1 font-semibold text-slate-700"><MapPin size={14} />{hospital.city}</p>
                    <p className="mt-1 max-w-[220px] truncate text-xs text-slate-400">{hospital.address}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${hospital.status === "Active" ? "bg-emerald-100 text-emerald-700" : hospital.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{hospital.status}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button title="Edit hospital" onClick={() => { setEditingHospital(hospital); setModalOpen(true); }} className="rounded-lg border border-slate-200 p-2 text-blue-600 hover:bg-blue-50"><Pencil size={16} /></button>
                      <button title="Delete hospital" onClick={() => deleteHospital(hospital.id)} className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredHospitals.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-4 py-14 text-center">
                    <Users size={35} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-bold text-slate-600">No hospitals found</p>
                    <p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">Showing {filteredHospitals.length} of {hospitals.length} hospitals</p>
      </section>

      {modalOpen && (
        <HospitalModal
          hospital={editingHospital}
          onClose={() => { setModalOpen(false); setEditingHospital(null); }}
          onSave={saveHospital}
        />
      )}
    </div>
  );
}