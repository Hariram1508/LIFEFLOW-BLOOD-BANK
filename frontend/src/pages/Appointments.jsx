
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Plus,
  Search,
  CalendarDays,
  Clock,
  Users,
  Phone,
  Pencil,
  Trash2,
  X,
  Download,
  CheckCircle2,
  CircleAlert,
  Heart,
  Filter,
  ClipboardCheck,
  CalendarClock,
  Check,
  Ban,
} from "lucide-react";

const initialAppointments = [
  {
    id: 1001,
    donor: "Arun Kumar",
    phone: "9876543210",
    bloodGroup: "O+",
    camp: "LifeFlow Community Blood Drive",
    date: "2026-12-24",
    time: "09:00",
    status: "Confirmed",
    notes: "First-time donor",
  },
  {
    id: 1002,
    donor: "Priya Sharma",
    phone: "9876543211",
    bloodGroup: "A+",
    camp: "Save Lives Donation Camp",
    date: "2026-12-24",
    time: "10:00",
    status: "Scheduled",
    notes: "",
  },
  {
    id: 1003,
    donor: "Rahul Raj",
    phone: "9876543212",
    bloodGroup: "B+",
    camp: "LifeFlow Community Blood Drive",
    date: "2026-12-23",
    time: "11:00",
    status: "Checked In",
    notes: "Appointment verified",
  },
  {
    id: 1004,
    donor: "Divya S",
    phone: "9876543213",
    bloodGroup: "AB+",
    camp: "College Blood Donation Drive",
    date: "2026-12-20",
    time: "12:00",
    status: "Completed",
    notes: "Donation completed",
  },
  {
    id: 1005,
    donor: "Karthik M",
    phone: "9876543214",
    bloodGroup: "O-",
    camp: "Healthy Hearts Blood Camp",
    date: "2026-12-26",
    time: "14:00",
    status: "Cancelled",
    notes: "Donor requested cancellation",
  },
];

const camps = [
  "LifeFlow Community Blood Drive",
  "Save Lives Donation Camp",
  "College Blood Donation Drive",
  "Healthy Hearts Blood Camp",
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

const emptyForm = {
  donor: "",
  phone: "",
  bloodGroup: "O+",
  camp: camps[0],
  date: "",
  time: "09:00",
  status: "Scheduled",
  notes: "",
};

const statusStyles = {
  Scheduled: "bg-blue-50 text-blue-700",
  Confirmed: "bg-violet-50 text-violet-700",
  "Checked In": "bg-amber-50 text-amber-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-600",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time) {
  if (!time) return "-";

  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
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

function AppointmentModal({ appointment, onClose, onSave }) {
  const [form, setForm] = useState(appointment || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.donor.trim() ||
      !form.phone.trim() ||
      !form.date ||
      !form.camp
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (form.date < new Date().toLocaleDateString("en-CA")) {
      setError("Appointment date cannot be in the past.");
      return;
    }

    onSave({
      ...form,
      donor: form.donor.trim(),
      phone: form.phone.trim(),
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
              {appointment ? "Edit Appointment" : "Book New Appointment"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter donor and appointment details.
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
                  Phone Number *
                </label>
                <input
                  className={fieldClass}
                  value={form.phone}
                  maxLength={10}
                  onChange={(e) =>
                    update("phone", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="10-digit mobile number"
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
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-sm font-bold text-slate-800">
              Appointment Schedule
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Appointment Date *
                </label>
                <input
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  className={fieldClass}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Time Slot *
                </label>
                <select
                  className={fieldClass}
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {formatTime(slot)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Appointment Status
                </label>
                <select
                  className={fieldClass}
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                >
                  <option>Scheduled</option>
                  <option>Confirmed</option>
                  <option>Checked In</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Additional Notes
            </label>
            <textarea
              rows="3"
              className={fieldClass}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Enter any additional information..."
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
              {appointment ? "Save Changes" : "Book Appointment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Appointments() {
  const [appointments, setAppointments] = usePersistentState("lifeflow.appointments", initialAppointments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const today = new Date().toLocaleDateString("en-CA");

  const filteredAppointments = useMemo(() => {
    return appointments.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.donor.toLowerCase().includes(term) ||
        item.phone.includes(term) ||
        item.camp.toLowerCase().includes(term) ||
        String(item.id).includes(term);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const stats = {
    total: appointments.length,
    today: appointments.filter(
      (item) => item.date === today && item.status !== "Cancelled"
    ).length,
    confirmed: appointments.filter(
      (item) => item.status === "Confirmed"
    ).length,
    completed: appointments.filter(
      (item) => item.status === "Completed"
    ).length,
    cancelled: appointments.filter(
      (item) => item.status === "Cancelled"
    ).length,
  };

  const saveAppointment = (data) => {
    if (editingAppointment) {
      setAppointments((prev) =>
        prev.map((item) =>
          item.id === editingAppointment.id
            ? { ...data, id: item.id }
            : item
        )
      );
    } else {
      setAppointments((prev) => [
        {
          ...data,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingAppointment(null);
  };

  const updateStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const deleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      setAppointments((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const exportCSV = () => {
    const headers = [
      "Appointment ID",
      "Donor",
      "Phone",
      "Blood Group",
      "Camp",
      "Date",
      "Time",
      "Status",
      "Notes",
    ];

    const rows = filteredAppointments.map((item) => [
      item.id,
      item.donor,
      item.phone,
      item.bloodGroup,
      item.camp,
      item.date,
      item.time,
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
    link.download = "lifeflow-appointments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const openEdit = (item) => {
    setEditingAppointment(item);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditingAppointment(null);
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
            <span className="text-red-600">Appointments</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Donation Appointments
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Schedule and manage donor appointments.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-700"
        >
          <Plus size={18} />
          Book Appointment
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Appointments"
          value={stats.total}
          subtitle="All appointments"
          icon={CalendarDays}
          color="bg-red-50 text-red-600"
        />

        <StatCard
          title="Today's Appointments"
          value={stats.today}
          subtitle="Scheduled for today"
          icon={CalendarClock}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Confirmed"
          value={stats.confirmed}
          subtitle="Ready for donation visit"
          icon={CheckCircle2}
          color="bg-violet-50 text-violet-600"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          subtitle="Completed appointments"
          icon={Heart}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Banner */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 p-6 text-white shadow-lg shadow-red-100">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-red-100">
              <Heart size={16} />
              LifeFlow Donor Services
            </div>

            <h2 className="text-xl font-bold sm:text-2xl">
              Every appointment brings us closer to saving a life.
            </h2>

            <p className="mt-2 text-sm text-red-100">
              Keep donor schedules organized and make every donation visit
              easier to coordinate.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white/15 p-4">
            <div className="rounded-xl bg-white/20 p-3">
              <Users size={25} />
            </div>

            <div>
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-xs text-red-100">Total bookings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search / Filter */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search donor, phone, camp or appointment ID..."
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
                <option value="Scheduled">Scheduled</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Checked In">Checked In</option>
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

      {/* Appointment table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Appointments
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Manage and track donor appointment details.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredAppointments.length} appointments found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Donor</th>
                <th className="px-5 py-4">Camp</th>
                <th className="px-5 py-4">Date & Time</th>
                <th className="px-5 py-4">Blood Group</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map((item) => (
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
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <Phone size={11} />
                          {item.phone}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          ID: AP-{item.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="max-w-[220px] px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.camp}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CalendarDays size={15} className="text-red-500" />
                      {formatDate(item.date)}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Clock size={14} />
                      {formatTime(item.time)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-bold text-red-600">
                      {item.bloodGroup}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      {item.status === "Scheduled" && (
                        <button
                          title="Confirm appointment"
                          onClick={() =>
                            updateStatus(item.id, "Confirmed")
                          }
                          className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        >
                          <Check size={17} />
                        </button>
                      )}

                      {item.status === "Confirmed" && (
                        <button
                          title="Check in donor"
                          onClick={() =>
                            updateStatus(item.id, "Checked In")
                          }
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                        >
                          <ClipboardCheck size={17} />
                        </button>
                      )}

                      {item.status === "Checked In" && (
                        <button
                          title="Mark completed"
                          onClick={() =>
                            updateStatus(item.id, "Completed")
                          }
                          className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        >
                          <CheckCircle2 size={17} />
                        </button>
                      )}

                      {["Scheduled", "Confirmed"].includes(item.status) && (
                        <button
                          title="Cancel appointment"
                          onClick={() => {
                            if (
                              window.confirm(
                                "Cancel this appointment?"
                              )
                            ) {
                              updateStatus(item.id, "Cancelled");
                            }
                          }}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Ban size={17} />
                        </button>
                      )}

                      <button
                        title="Edit appointment"
                        onClick={() => openEdit(item)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete appointment"
                        onClick={() => deleteAppointment(item.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center">
                    <CalendarDays
                      size={35}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-semibold text-slate-600">
                      No appointments found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try another search or book a new appointment.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <CircleAlert
          size={19}
          className="mt-0.5 shrink-0 text-amber-600"
        />
        <p className="text-xs leading-5 text-amber-800">
          Appointment booking does not establish donor eligibility. Authorized
          blood bank staff must conduct the required donor assessment and
          screening before donation. Completing an appointment in this demo
          does not automatically add blood to inventory.
        </p>
      </div>

      {modalOpen && (
        <AppointmentModal
          appointment={editingAppointment}
          onClose={() => {
            setModalOpen(false);
            setEditingAppointment(null);
          }}
          onSave={saveAppointment}
        />
      )}
    </div>
  );
}
