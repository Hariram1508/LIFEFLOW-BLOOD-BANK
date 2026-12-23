
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Plus,
  Search,
  Heart,
  CalendarDays,
  Users,
  Droplet,
  Pencil,
  Trash2,
  X,
  Download,
  Filter,
  MapPin,
  CircleAlert,
  Clock,
  CheckCircle2,
  FileText,
} from "lucide-react";

const initialHistory = [
  {
    id: 1001,
    donorId: "DNR-001",
    donor: "Arun Kumar",
    bloodGroup: "O+",
    date: "2026-12-10",
    camp: "LifeFlow Community Blood Drive",
    location: "Chennai",
    units: 450,
    type: "Whole Blood",
    status: "Verified",
    notes: "Regular donor",
  },
  {
    id: 1002,
    donorId: "DNR-002",
    donor: "Priya Sharma",
    bloodGroup: "A+",
    date: "2026-11-25",
    camp: "Save Lives Donation Camp",
    location: "Chennai",
    units: 350,
    type: "Whole Blood",
    status: "Verified",
    notes: "Donation completed successfully",
  },
  {
    id: 1003,
    donorId: "DNR-003",
    donor: "Rahul Raj",
    bloodGroup: "B+",
    date: "2026-10-15",
    camp: "College Blood Donation Drive",
    location: "Coimbatore",
    units: 450,
    type: "Whole Blood",
    status: "Verified",
    notes: "",
  },
  {
    id: 1004,
    donorId: "DNR-004",
    donor: "Divya S",
    bloodGroup: "AB+",
    date: "2026-09-18",
    camp: "Healthy Hearts Blood Camp",
    location: "Madurai",
    units: 400,
    type: "Whole Blood",
    status: "Pending Verification",
    notes: "Awaiting staff verification",
  },
  {
    id: 1005,
    donorId: "DNR-005",
    donor: "Karthik M",
    bloodGroup: "O-",
    date: "2026-08-12",
    camp: "LifeFlow Community Blood Drive",
    location: "Chennai",
    units: 450,
    type: "Whole Blood",
    status: "Verified",
    notes: "Voluntary donation",
  },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const camps = [
  "LifeFlow Community Blood Drive",
  "Save Lives Donation Camp",
  "College Blood Donation Drive",
  "Healthy Hearts Blood Camp",
];

const emptyForm = {
  donorId: "",
  donor: "",
  bloodGroup: "O+",
  date: "",
  camp: camps[0],
  location: "",
  units: 450,
  type: "Whole Blood",
  status: "Pending Verification",
  notes: "",
};

const statusStyles = {
  Verified: "bg-emerald-50 text-emerald-700",
  "Pending Verification": "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-600",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function HistoryModal({ record, onClose, onSave }) {
  const [form, setForm] = useState(record || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.donorId.trim() ||
      !form.donor.trim() ||
      !form.date ||
      !form.location.trim()
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (form.date > new Date().toLocaleDateString("en-CA")) {
      setError("Donation date cannot be in the future.");
      return;
    }

    if (Number(form.units) < 1 || Number(form.units) > 1000) {
      setError("Enter a valid collected quantity in ml.");
      return;
    }

    onSave({
      ...form,
      donorId: form.donorId.trim(),
      donor: form.donor.trim(),
      units: Number(form.units),
    });
  };

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {record ? "Edit Donation Record" : "Add Donation Record"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter the donation information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <h3 className="mb-3 text-sm font-bold text-slate-800">
              Donor Information
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Donor ID *
                </label>
                <input
                  className={fieldClass}
                  value={form.donorId}
                  onChange={(e) => update("donorId", e.target.value)}
                  placeholder="Example: DNR-001"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Donor Name *
                </label>
                <input
                  className={fieldClass}
                  value={form.donor}
                  onChange={(e) => update("donor", e.target.value)}
                  placeholder="Enter donor name"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Blood Group *
                </label>
                <select
                  className={fieldClass}
                  value={form.bloodGroup}
                  onChange={(e) => update("bloodGroup", e.target.value)}
                >
                  {bloodGroups.map((group) => (
                    <option key={group}>{group}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Donation Date *
                </label>
                <input
                  type="date"
                  max={new Date().toLocaleDateString("en-CA")}
                  className={fieldClass}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-sm font-bold text-slate-800">
              Donation Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-slate-700">
                  Donation Camp *
                </label>
                <select
                  className={fieldClass}
                  value={form.camp}
                  onChange={(e) => update("camp", e.target.value)}
                >
                  {camps.map((camp) => (
                    <option key={camp}>{camp}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Location *
                </label>
                <input
                  className={fieldClass}
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Quantity Collected (ml) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  className={fieldClass}
                  value={form.units}
                  onChange={(e) => update("units", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Donation Type
                </label>
                <select
                  className={fieldClass}
                  value={form.type}
                  onChange={(e) => update("type", e.target.value)}
                >
                  <option>Whole Blood</option>
                  <option>Platelets</option>
                  <option>Plasma</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Verification Status
                </label>
                <select
                  className={fieldClass}
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                >
                  <option>Pending Verification</option>
                  <option>Verified</option>
                  <option>Rejected</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Notes
            </label>
            <textarea
              rows="3"
              className={fieldClass}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Additional donation information..."
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              {record ? "Save Changes" : "Add Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function DonationHistory() {
  const [history, setHistory] = usePersistentState("lifeflow.donation-history", initialHistory);
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.donor.toLowerCase().includes(term) ||
        item.donorId.toLowerCase().includes(term) ||
        item.camp.toLowerCase().includes(term) ||
        item.location.toLowerCase().includes(term);

      const matchesGroup =
        groupFilter === "All" || item.bloodGroup === groupFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesGroup && matchesStatus;
    });
  }, [history, search, groupFilter, statusFilter]);

  const verifiedRecords = history.filter(
    (item) => item.status === "Verified"
  );

  const totalCollected = verifiedRecords.reduce(
    (sum, item) => sum + Number(item.units),
    0
  );

  const uniqueDonors = new Set(
    verifiedRecords.map((item) => item.donorId)
  ).size;

  const stats = {
    total: history.length,
    verified: verifiedRecords.length,
    pending: history.filter(
      (item) => item.status === "Pending Verification"
    ).length,
    collected: totalCollected,
    donors: uniqueDonors,
  };

  const saveRecord = (data) => {
    if (editingRecord) {
      setHistory((prev) =>
        prev.map((item) =>
          item.id === editingRecord.id
            ? { ...data, id: item.id }
            : item
        )
      );
    } else {
      setHistory((prev) => [
        {
          ...data,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingRecord(null);
  };

  const deleteRecord = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this donation record?"
      )
    ) {
      setHistory((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const verifyRecord = (id) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Verified" } : item
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "Record ID",
      "Donor ID",
      "Donor Name",
      "Blood Group",
      "Date",
      "Camp",
      "Location",
      "Collected ml",
      "Donation Type",
      "Status",
      "Notes",
    ];

    const rows = filteredHistory.map((item) => [
      item.id,
      item.donorId,
      item.donor,
      item.bloodGroup,
      item.date,
      item.camp,
      item.location,
      item.units,
      item.type,
      item.status,
      item.notes,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifeflow-donation-history.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const openCreate = () => {
    setEditingRecord(null);
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditingRecord(record);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f6f7fb] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>LifeFlow</span>
            <span>/</span>
            <span className="text-red-600">Donation History</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Blood Donation History
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track and manage donor donation records.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-700"
        >
          <Plus size={18} />
          Add Donation Record
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Records"
          value={stats.total}
          subtitle="All donation entries"
          icon={FileText}
          color="bg-red-50 text-red-600"
        />

        <StatCard
          title="Verified Donations"
          value={stats.verified}
          subtitle="Staff verified records"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Pending Verification"
          value={stats.pending}
          subtitle="Awaiting review"
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Total Collected"
          value={`${stats.collected.toLocaleString("en-IN")} ml`}
          subtitle="From verified demo records"
          icon={Droplet}
          color="bg-blue-50 text-blue-600"
        />
      </div>

      {/* Impact Banner */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 p-6 text-white shadow-lg shadow-red-100">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-red-100">
              <Heart size={16} />
              Every Donation Counts
            </div>

            <h2 className="text-xl font-bold sm:text-2xl">
              Track every contribution. Celebrate every lifesaver.
            </h2>

            <p className="mt-2 max-w-xl text-sm text-red-100">
              Keep a transparent record of verified donations and donor
              participation.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white/15 p-4">
            <div className="rounded-xl bg-white/20 p-3">
              <Users size={25} />
            </div>

            <div>
              <p className="text-2xl font-bold">{stats.donors}</p>
              <p className="text-xs text-red-100">Unique verified donors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search donor, donor ID, camp or location..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <Droplet size={16} className="text-red-500" />
              <select
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
                className="bg-transparent py-3 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Blood Groups</option>
                {bloodGroups.map((group) => (
                  <option key={group}>{group}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <Filter size={16} className="text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent py-3 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Verified">Verified</option>
                <option value="Pending Verification">
                  Pending Verification
                </option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <button
              onClick={exportCSV}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Donation Records
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Complete donor donation history.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredHistory.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Donor</th>
                <th className="px-5 py-4">Blood Group</th>
                <th className="px-5 py-4">Donation Date</th>
                <th className="px-5 py-4">Camp & Location</th>
                <th className="px-5 py-4">Quantity</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                        {item.donor
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.donor}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.donorId}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-bold text-red-600">
                      {item.bloodGroup}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CalendarDays size={15} className="text-red-500" />
                      {formatDate(item.date)}
                    </p>
                  </td>

                  <td className="max-w-[240px] px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.camp}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin size={12} />
                      {item.location}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-slate-800">
                      {item.units} ml
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.type}</p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      {item.status === "Pending Verification" && (
                        <button
                          title="Verify record"
                          onClick={() => {
                            if (
                              window.confirm(
                                "Confirm that an authorized staff member has verified this donation?"
                              )
                            ) {
                              verifyRecord(item.id);
                            }
                          }}
                          className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        >
                          <CheckCircle2 size={17} />
                        </button>
                      )}

                      <button
                        title="Edit record"
                        onClick={() => openEdit(item)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete record"
                        onClick={() => deleteRecord(item.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <FileText
                      size={35}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-semibold text-slate-600">
                      No donation records found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try another filter or add a donation record.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <CircleAlert
          size={19}
          className="mt-0.5 shrink-0 text-amber-600"
        />
        <p className="text-xs leading-5 text-amber-800">
          This is a demonstration record-management interface. Only authorized
          blood bank staff should verify actual donations. Donation quantity,
          component type, donor eligibility and screening results must be
          validated using official clinical records. This demo does not
          automatically add collected blood to inventory.
        </p>
      </div>

      {modalOpen && (
        <HistoryModal
          record={editingRecord}
          onClose={() => {
            setModalOpen(false);
            setEditingRecord(null);
          }}
          onSave={saveRecord}
        />
      )}
    </div>
  );
}
