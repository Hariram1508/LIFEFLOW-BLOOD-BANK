
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Search, Plus, X, FileText, Droplet,
  Clock, CheckCircle2, XCircle,
  AlertTriangle, Eye, Pencil, Trash2, Download
} from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const priorities = ["Emergency", "High", "Medium", "Low"];

const initialRequests = [
  {
    id: "BR-1001", hospital: "Apollo Hospitals", contact: "9876543210",
    group: "O+", units: 3, priority: "Emergency",
    date: "2026-12-22", city: "Chennai", status: "Pending",
    reason: "Emergency surgery"
  },
  {
    id: "BR-1002", hospital: "MIOT International", contact: "9876543211",
    group: "A+", units: 2, priority: "High",
    date: "2026-12-23", city: "Chennai", status: "Approved",
    reason: "Patient treatment"
  },
  {
    id: "BR-1003", hospital: "Global Hospitals", contact: "9876543212",
    group: "B+", units: 4, priority: "Medium",
    date: "2026-12-24", city: "Chennai", status: "Pending",
    reason: "Scheduled procedure"
  },
  {
    id: "BR-1004", hospital: "Government Hospital", contact: "9876543213",
    group: "AB-", units: 1, priority: "Emergency",
    date: "2026-12-22", city: "Chennai", status: "Pending",
    reason: "Emergency treatment"
  },
  {
    id: "BR-1005", hospital: "Vijaya Hospital", contact: "9876543214",
    group: "B-", units: 2, priority: "Low",
    date: "2026-12-25", city: "Chennai", status: "Fulfilled",
    reason: "Patient care"
  },
  {
    id: "BR-1006", hospital: "Fortis Hospital", contact: "9876543215",
    group: "O-", units: 2, priority: "High",
    date: "2026-12-26", city: "Chennai", status: "Rejected",
    reason: "Blood not available"
  },
];

const emptyForm = {
  hospital: "",
  contact: "",
  group: "O+",
  units: "",
  priority: "Medium",
  date: "",
  city: "",
  reason: "",
};

const statusStyle = {
  Pending: "bg-amber-100 text-amber-700",
  Approved: "bg-blue-100 text-blue-700",
  Rejected: "bg-red-100 text-red-700",
  Fulfilled: "bg-emerald-100 text-emerald-700",
};

const priorityStyle = {
  Emergency: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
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

function RequestModal({ request, onClose, onSave }) {
  const [form, setForm] = useState(request || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.hospital.trim() || !form.contact.trim() ||
        !form.units || !form.date || !form.city.trim()) {
      setError("Please fill all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.contact)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (Number(form.units) < 1 || Number(form.units) > 100) {
      setError("Units must be between 1 and 100.");
      return;
    }

    if (form.date < new Date().toISOString().slice(0, 10)) {
      setError("Required date cannot be in the past.");
      return;
    }

    onSave({ ...form, units: Number(form.units) });
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {request ? "Edit Blood Request" : "Create Blood Request"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter hospital and blood requirement details.
            </p>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-slate-100">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Hospital Name *
              <input className={fieldClass} value={form.hospital} onChange={(e) => update("hospital", e.target.value)} placeholder="Hospital name" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Contact Number *
              <input className={fieldClass} maxLength={10} value={form.contact} onChange={(e) => update("contact", e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Blood Group *
              <select className={fieldClass} value={form.group} onChange={(e) => update("group", e.target.value)}>
                {bloodGroups.map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Required Units *
              <input className={fieldClass} type="number" min="1" max="100" value={form.units} onChange={(e) => update("units", e.target.value)} placeholder="Number of units" />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Request Priority *
              <select className={fieldClass} value={form.priority} onChange={(e) => update("priority", e.target.value)}>
                {priorities.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Required Date *
              <input className={fieldClass} type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={(e) => update("date", e.target.value)} />
            </label>

            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              City *
              <input className={fieldClass} value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Enter city" />
            </label>

            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Request Reason
              <textarea className={fieldClass} rows="3" value={form.reason} onChange={(e) => update("reason", e.target.value)} placeholder="Describe the blood requirement..." />
            </label>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-4 sm:flex-row">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700">
              {request ? "Save Changes" : "Submit Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DetailsModal({ request, onClose }) {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-500">{request.id}</p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">Request Details</h2>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-slate-100"><X size={20} /></button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-lg font-extrabold text-slate-900">{request.hospital}</p>
            <p className="mt-1 text-sm text-slate-500">{request.city}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 p-3">
              <p className="text-xs text-slate-500">Blood Group</p>
              <p className="mt-1 font-extrabold text-red-600">{request.group}</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-3">
              <p className="text-xs text-slate-500">Required Units</p>
              <p className="mt-1 font-extrabold text-slate-900">{request.units}</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-3">
              <p className="text-xs text-slate-500">Priority</p>
              <p className="mt-1 font-bold">{request.priority}</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-3">
              <p className="text-xs text-slate-500">Required Date</p>
              <p className="mt-1 font-bold">{request.date}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600"><strong>Contact:</strong> {request.contact}</p>
          <p className="text-sm text-slate-600"><strong>Reason:</strong> {request.reason || "Not provided"}</p>
          <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle[request.status]}`}>{request.status}</span>
        </div>

        <button onClick={onClose} className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white">
          Close Details
        </button>
      </div>
    </div>
  );
}

export default function BloodRequests() {
  const [requests, setRequests] = usePersistentState("lifeflow.requests", initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
  const [viewRequest, setViewRequest] = useState(null);

  const pending = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;
  const fulfilled = requests.filter((r) => r.status === "Fulfilled").length;
  const emergency = requests.filter((r) => r.priority === "Emergency" && r.status === "Pending").length;

  const filteredRequests = useMemo(() => {
    const query = search.toLowerCase();

    return requests.filter((r) => {
      const matchesSearch =
        r.id.toLowerCase().includes(query) ||
        r.hospital.toLowerCase().includes(query) ||
        r.city.toLowerCase().includes(query) ||
        r.contact.includes(query);

      return matchesSearch &&
        (statusFilter === "All" || r.status === statusFilter) &&
        (groupFilter === "All" || r.group === groupFilter) &&
        (priorityFilter === "All" || r.priority === priorityFilter);
    });
  }, [requests, search, statusFilter, groupFilter, priorityFilter]);

  const saveRequest = (data) => {
    if (editingRequest) {
      setRequests((prev) =>
        prev.map((r) => r.id === editingRequest.id
          ? { ...data, id: r.id, status: r.status }
          : r
        )
      );
    } else {
      const newRequest = {
        ...data,
        id: `BR-${Date.now().toString().slice(-6)}`,
        status: "Pending",
      };
      setRequests((prev) => [newRequest, ...prev]);
    }
    setModalOpen(false);
    setEditingRequest(null);
  };

  const changeStatus = (id, status) => {
    const message = status === "Approved"
      ? "Approve this request? Check blood group compatibility, testing and available stock first."
      : status === "Rejected"
      ? "Reject this blood request?"
      : "Mark this request as fulfilled? Confirm the issue record first.";

    if (!window.confirm(message)) return;

    setRequests((prev) =>
      prev.map((r) => r.id === id ? { ...r, status } : r)
    );
  };

  const deleteRequest = (id) => {
    if (!window.confirm("Delete this request record?")) return;
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setGroupFilter("All");
    setPriorityFilter("All");
  };

  const exportCSV = () => {
    const headers = ["Request ID", "Hospital", "Contact", "Blood Group", "Units", "Priority", "Required Date", "City", "Status", "Reason"];
    const rows = filteredRequests.map((r) => [
      r.id, r.hospital, r.contact, r.group, r.units,
      r.priority, r.date, r.city, r.status, r.reason
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifeflow-blood-requests.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const fieldClass = "rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Requests" value={requests.length} subtitle="All registered requests" icon={FileText} color="bg-blue-50 text-blue-600" />
        <StatCard title="Pending Requests" value={pending} subtitle="Awaiting admin review" icon={Clock} color="bg-amber-50 text-amber-600" />
        <StatCard title="Approved Requests" value={approved} subtitle="Approved for processing" icon={CheckCircle2} color="bg-emerald-50 text-emerald-600" />
        <StatCard title="Emergency Requests" value={emergency} subtitle="Pending emergency requests" icon={AlertTriangle} color="bg-red-50 text-red-600" />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Blood Request Directory</h2>
            <p className="mt-1 text-sm text-slate-500">Review and manage hospital blood requests.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Download size={17} /> Export CSV
            </button>
            <button onClick={() => { setEditingRequest(null); setModalOpen(true); }} className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700">
              <Plus size={18} /> New Request
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="relative sm:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search ID, hospital, city or phone..." className={`${fieldClass} w-full pl-11`} />
          </div>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={fieldClass}>
            <option value="All">All Statuses</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
            <option>Fulfilled</option>
          </select>

          <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)} className={fieldClass}>
            <option value="All">All Blood Groups</option>
            {bloodGroups.map((g) => <option key={g}>{g}</option>)}
          </select>

          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className={fieldClass}>
            <option value="All">All Priorities</option>
            {priorities.map((p) => <option key={p}>{p}</option>)}
          </select>

          <button onClick={resetFilters} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
            Reset Filters
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-4">Request / Hospital</th>
                <th className="px-4 py-4">Blood Group</th>
                <th className="px-4 py-4">Units</th>
                <th className="px-4 py-4">Priority</th>
                <th className="px-4 py-4">Required Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50/80">
                  <td className="px-4 py-4">
                    <p className="font-extrabold text-slate-800">{r.hospital}</p>
                    <p className="mt-1 text-xs text-slate-400">{r.id} · {r.city}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-2 font-extrabold text-red-600">
                      <Droplet size={14} /> {r.group}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-bold text-slate-800">{r.units} units</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${priorityStyle[r.priority]}`}>{r.priority}</span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-slate-600">{r.date}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button title="View details" onClick={() => setViewRequest(r)} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"><Eye size={16} /></button>

                      {r.status === "Pending" && (
                        <>
                          <button title="Approve request" onClick={() => changeStatus(r.id, "Approved")} className="rounded-lg border border-slate-200 p-2 text-emerald-600 hover:bg-emerald-50"><CheckCircle2 size={16} /></button>
                          <button title="Reject request" onClick={() => changeStatus(r.id, "Rejected")} className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50"><XCircle size={16} /></button>
                          <button title="Edit request" onClick={() => { setEditingRequest(r); setModalOpen(true); }} className="rounded-lg border border-slate-200 p-2 text-blue-600 hover:bg-blue-50"><Pencil size={16} /></button>
                        </>
                      )}

                      {r.status === "Approved" && (
                        <button title="Mark fulfilled" onClick={() => changeStatus(r.id, "Fulfilled")} className="rounded-lg border border-slate-200 p-2 text-emerald-600 hover:bg-emerald-50"><CheckCircle2 size={16} /></button>
                      )}

                      <button title="Delete request" onClick={() => deleteRequest(r.id)} className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-4 py-14 text-center">
                    <FileText size={36} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-bold text-slate-600">No requests found</p>
                    <p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
          <span>Showing {filteredRequests.length} of {requests.length} requests</span>
          <span>{fulfilled} fulfilled requests</span>
        </div>
      </section>

      {modalOpen && (
        <RequestModal
          request={editingRequest}
          onClose={() => { setModalOpen(false); setEditingRequest(null); }}
          onSave={saveRequest}
        />
      )}

      {viewRequest && (
        <DetailsModal request={viewRequest} onClose={() => setViewRequest(null)} />
      )}
    </div>
  );
}
