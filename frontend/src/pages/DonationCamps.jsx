
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Plus,
  Search,
  MapPin,
  CalendarDays,
  Clock,
  Users,
  Pencil,
  Trash2,
  X,
  Heart,
  Download,
  CircleAlert,
  Tent,
  Building2,
  Phone,
  Filter,
} from "lucide-react";

const initialCamps = [
  {
    id: 1,
    name: "LifeFlow Community Blood Drive",
    venue: "Anna University Auditorium",
    city: "Chennai",
    organizer: "LifeFlow Foundation",
    contact: "9876543210",
    date: "2026-12-26",
    endDate: "2026-12-26",
    startTime: "09:00",
    endTime: "16:00",
    capacity: 150,
    registered: 112,
    status: "Upcoming",
    description: "Community blood donation awareness and collection camp.",
  },
  {
    id: 2,
    name: "Save Lives Donation Camp",
    venue: "Community Hall, T Nagar",
    city: "Chennai",
    organizer: "Red Cross Volunteers",
    contact: "9876543211",
    date: "2026-12-28",
    endDate: "2026-12-28",
    startTime: "10:00",
    endTime: "15:00",
    capacity: 100,
    registered: 76,
    status: "Upcoming",
    description: "Voluntary blood donation camp for the local community.",
  },
  {
    id: 3,
    name: "College Blood Donation Drive",
    venue: "Government Arts College",
    city: "Coimbatore",
    organizer: "College NSS Team",
    contact: "9876543212",
    date: "2026-12-20",
    endDate: "2026-12-20",
    startTime: "09:30",
    endTime: "14:30",
    capacity: 120,
    registered: 120,
    status: "Completed",
    description: "College student blood donation awareness programme.",
  },
  {
    id: 4,
    name: "Healthy Hearts Blood Camp",
    venue: "City Convention Centre",
    city: "Madurai",
    organizer: "Health Care Association",
    contact: "9876543213",
    date: "2026-12-30",
    endDate: "2026-12-30",
    startTime: "08:30",
    endTime: "15:30",
    capacity: 180,
    registered: 54,
    status: "Upcoming",
    description: "A voluntary donation camp organized with local volunteers.",
  },
];

const emptyForm = {
  name: "",
  venue: "",
  city: "",
  organizer: "",
  contact: "",
  date: "",
  endDate: "",
  startTime: "09:00",
  endTime: "16:00",
  capacity: 100,
  registered: 0,
  status: "Upcoming",
  description: "",
};

const statusStyles = {
  Upcoming: "bg-blue-50 text-blue-700",
  Ongoing: "bg-emerald-50 text-emerald-700",
  Completed: "bg-slate-100 text-slate-600",
  Cancelled: "bg-red-50 text-red-600",
};

function getStatus(camp) {
  if (camp.status !== "Upcoming" && camp.status !== "Ongoing") {
    return camp.status;
  }

  const today = new Date().toISOString().slice(0, 10);

  if (camp.date > today) return "Upcoming";
  if (camp.endDate < today) return "Completed";
  if (camp.date <= today && camp.endDate >= today) return "Ongoing";

  return camp.status;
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

function CampModal({ camp, onClose, onSave }) {
  const [form, setForm] = useState(camp || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.venue.trim() ||
      !form.city.trim() ||
      !form.organizer.trim() ||
      !form.date ||
      !form.endDate
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.endDate < form.date) {
      setError("End date cannot be before start date.");
      return;
    }

    if (form.endTime <= form.startTime && form.endDate === form.date) {
      setError("End time must be later than start time.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.contact)) {
      setError("Enter a valid 10-digit contact number.");
      return;
    }

    if (Number(form.capacity) < 1) {
      setError("Capacity must be at least 1.");
      return;
    }

    if (
      Number(form.registered) < 0 ||
      Number(form.registered) > Number(form.capacity)
    ) {
      setError("Registered donors cannot exceed camp capacity.");
      return;
    }

    onSave({
      ...form,
      capacity: Number(form.capacity),
      registered: Number(form.registered),
    });
  };

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {camp ? "Edit Donation Camp" : "Create Donation Camp"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter the camp information below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            type="button"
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
              Camp Information
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-slate-700">
                  Camp Name *
                </label>
                <input
                  className={fieldClass}
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter camp name"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Venue *
                </label>
                <input
                  className={fieldClass}
                  value={form.venue}
                  onChange={(e) => update("venue", e.target.value)}
                  placeholder="Enter venue"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  City *
                </label>
                <input
                  className={fieldClass}
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Organizer *
                </label>
                <input
                  className={fieldClass}
                  value={form.organizer}
                  onChange={(e) => update("organizer", e.target.value)}
                  placeholder="Organizer name"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Contact Number *
                </label>
                <input
                  className={fieldClass}
                  value={form.contact}
                  maxLength={10}
                  onChange={(e) =>
                    update("contact", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-sm font-bold text-slate-800">
              Schedule & Capacity
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Start Date *
                </label>
                <input
                  type="date"
                  className={fieldClass}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  End Date *
                </label>
                <input
                  type="date"
                  className={fieldClass}
                  min={form.date || undefined}
                  value={form.endDate}
                  onChange={(e) => update("endDate", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Start Time
                </label>
                <input
                  type="time"
                  className={fieldClass}
                  value={form.startTime}
                  onChange={(e) => update("startTime", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  End Time
                </label>
                <input
                  type="time"
                  className={fieldClass}
                  value={form.endTime}
                  onChange={(e) => update("endTime", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Donor Capacity
                </label>
                <input
                  type="number"
                  min="1"
                  className={fieldClass}
                  value={form.capacity}
                  onChange={(e) => update("capacity", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Registered Donors
                </label>
                <input
                  type="number"
                  min="0"
                  className={fieldClass}
                  value={form.registered}
                  onChange={(e) => update("registered", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Camp Status
                </label>
                <select
                  className={fieldClass}
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows="3"
              className={fieldClass}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Add camp details..."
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
              {camp ? "Save Changes" : "Create Camp"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function DonationCamps() {
  const [camps, setCamps] = usePersistentState("lifeflow.camps", initialCamps);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCamp, setEditingCamp] = useState(null);

  const visibleCamps = useMemo(() => {
    return camps.filter((camp) => {
      const term = search.toLowerCase();

      const matchesSearch =
        camp.name.toLowerCase().includes(term) ||
        camp.venue.toLowerCase().includes(term) ||
        camp.city.toLowerCase().includes(term) ||
        camp.organizer.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || getStatus(camp) === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [camps, search, statusFilter]);

  const stats = {
    total: camps.length,
    upcoming: camps.filter((c) => getStatus(c) === "Upcoming").length,
    ongoing: camps.filter((c) => getStatus(c) === "Ongoing").length,
    completed: camps.filter((c) => getStatus(c) === "Completed").length,
    registered: camps.reduce((sum, c) => sum + Number(c.registered), 0),
  };

  const saveCamp = (data) => {
    if (editingCamp) {
      setCamps((prev) =>
        prev.map((camp) =>
          camp.id === editingCamp.id ? { ...data, id: camp.id } : camp
        )
      );
    } else {
      setCamps((prev) => [
        { ...data, id: Date.now() },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingCamp(null);
  };

  const editCamp = (camp) => {
    setEditingCamp(camp);
    setModalOpen(true);
  };

  const deleteCamp = (id) => {
    if (window.confirm("Are you sure you want to delete this camp?")) {
      setCamps((prev) => prev.filter((camp) => camp.id !== id));
    }
  };

  const exportCSV = () => {
    const headers = [
      "Camp Name",
      "Venue",
      "City",
      "Organizer",
      "Contact",
      "Start Date",
      "End Date",
      "Capacity",
      "Registered Donors",
      "Status",
    ];

    const rows = visibleCamps.map((c) => [
      c.name,
      c.venue,
      c.city,
      c.organizer,
      c.contact,
      c.date,
      c.endDate,
      c.capacity,
      c.registered,
      getStatus(c),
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
    link.download = "lifeflow-donation-camps.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f6f7fb] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>LifeFlow</span>
            <span>/</span>
            <span className="text-red-600">Donation Camps</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Donation Camps
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize and manage blood donation campaigns.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCamp(null);
            setModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-700"
        >
          <Plus size={18} />
          Create New Camp
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Camps"
          value={stats.total}
          subtitle="All registered camps"
          icon={Tent}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          title="Upcoming Camps"
          value={stats.upcoming}
          subtitle="Scheduled campaigns"
          icon={CalendarDays}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Ongoing Camps"
          value={stats.ongoing}
          subtitle="Currently active"
          icon={Heart}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Registered Donors"
          value={stats.registered.toLocaleString("en-IN")}
          subtitle="Across all camps"
          icon={Users}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Highlight banner */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 p-6 text-white shadow-lg shadow-red-100">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-red-100">
              <Heart size={16} />
              Every Donation Matters
            </div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Organize a camp. Help save lives.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-red-100">
              Coordinate donation events, manage registrations and track
              campaign capacity from one place.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-white/15 p-4">
            <div className="rounded-xl bg-white/20 p-3">
              <Users size={25} />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {stats.registered.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-red-100">Total registrations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search camp, venue, city or organizer..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <Filter size={16} className="text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent py-3 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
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

      {/* Camp cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            All Donation Camps
          </h2>
          <span className="text-sm text-slate-500">
            {visibleCamps.length} camps found
          </span>
        </div>

        {visibleCamps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Tent size={38} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              No camps found
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Try another search or create a new donation camp.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 xl:grid-cols-2">
            {visibleCamps.map((camp) => {
              const status = getStatus(camp);
              const progress =
                camp.capacity > 0
                  ? Math.min(
                      100,
                      Math.round((camp.registered / camp.capacity) * 100)
                    )
                  : 0;

              return (
                <div
                  key={camp.id}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="border-b border-slate-100 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-red-50 p-3 text-red-600">
                          <Heart size={21} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">
                            {camp.name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-400">
                            CAMP-{String(camp.id).slice(-5)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
                      >
                        {status}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-slate-500">
                      {camp.description || "No description added."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0 text-red-500"
                      />
                      <div>
                        <p className="text-xs text-slate-400">Venue</p>
                        <p className="text-sm font-medium text-slate-700">
                          {camp.venue}
                        </p>
                        <p className="text-xs text-slate-500">{camp.city}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <CalendarDays
                        size={17}
                        className="mt-0.5 shrink-0 text-blue-500"
                      />
                      <div>
                        <p className="text-xs text-slate-400">Camp Date</p>
                        <p className="text-sm font-medium text-slate-700">
                          {formatDate(camp.date)}
                        </p>
                        {camp.endDate !== camp.date && (
                          <p className="text-xs text-slate-500">
                            To {formatDate(camp.endDate)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock
                        size={17}
                        className="mt-0.5 shrink-0 text-violet-500"
                      />
                      <div>
                        <p className="text-xs text-slate-400">Timings</p>
                        <p className="text-sm font-medium text-slate-700">
                          {camp.startTime} - {camp.endTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Building2
                        size={17}
                        className="mt-0.5 shrink-0 text-amber-500"
                      />
                      <div>
                        <p className="text-xs text-slate-400">Organizer</p>
                        <p className="text-sm font-medium text-slate-700">
                          {camp.organizer}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <Users size={16} className="text-red-500" />
                        Donor Registrations
                      </div>
                      <span className="text-sm font-bold text-slate-800">
                        {camp.registered}/{camp.capacity}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-red-500 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="mt-2 flex justify-between text-xs text-slate-400">
                      <span>{progress}% filled</span>
                      <span>
                        {Math.max(0, camp.capacity - camp.registered)} slots
                        available
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Phone size={14} />
                        {camp.contact}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => editCamp(camp)}
                          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:text-blue-600"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          onClick={() => deleteCamp(camp.id)}
                          className="flex items-center gap-1.5 rounded-lg border border-red-100 bg-white px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer information */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <CircleAlert size={19} className="mt-0.5 shrink-0 text-amber-600" />
        <p className="text-xs leading-5 text-amber-800">
          This is a demonstration management interface. Donor registrations
          and actual donation eligibility must be verified by authorized blood
          bank staff. Camp status and capacity shown here are not a substitute
          for clinical screening or official records.
        </p>
      </div>

      {modalOpen && (
        <CampModal
          camp={editingCamp}
          onClose={() => {
            setModalOpen(false);
            setEditingCamp(null);
          }}
          onSave={saveCamp}
        />
      )}
    </div>
  );
}
