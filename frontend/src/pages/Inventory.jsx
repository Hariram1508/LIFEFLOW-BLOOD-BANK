
import { useMemo, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import {
  Droplet, Plus, Search, AlertTriangle, CalendarClock,
  Pencil, Trash2, X, Download,
  Boxes, Clock3, RefreshCw
} from "lucide-react";

const today = new Date().toISOString().slice(0, 10);

const initialInventory = [
  { id: 1, group: "A+", units: 180, threshold: 100, collected: "2026-12-10", expiry: "2027-01-20", location: "Storage A1", source: "City Blood Camp" },
  { id: 2, group: "A-", units: 95, threshold: 100, collected: "2026-12-08", expiry: "2027-01-18", location: "Storage A2", source: "Apollo Hospital" },
  { id: 3, group: "B+", units: 220, threshold: 100, collected: "2026-12-12", expiry: "2027-01-25", location: "Storage B1", source: "City Blood Camp" },
  { id: 4, group: "B-", units: 160, threshold: 80, collected: "2026-12-11", expiry: "2027-01-22", location: "Storage B2", source: "Donor Center" },
  { id: 5, group: "AB+", units: 120, threshold: 80, collected: "2026-12-09", expiry: "2027-01-19", location: "Storage AB1", source: "MIOT Hospital" },
  { id: 6, group: "AB-", units: 60, threshold: 80, collected: "2026-11-20", expiry: "2026-12-27", location: "Storage AB2", source: "Donor Center" },
  { id: 7, group: "O+", units: 275, threshold: 120, collected: "2026-12-13", expiry: "2027-01-26", location: "Storage O1", source: "City Blood Camp" },
  { id: 8, group: "O-", units: 98, threshold: 100, collected: "2026-12-05", expiry: "2026-12-24", location: "Storage O2", source: "Apollo Hospital" },
];

const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const emptyForm = {
  group: "A+",
  units: "",
  threshold: "100",
  collected: today,
  expiry: "",
  location: "",
  source: "",
};

function getExpiryStatus(date) {
  const now = new Date(today + "T00:00:00");
  const expiryDate = new Date(date + "T00:00:00");
  const days = Math.ceil((expiryDate - now) / 86400000);

  if (days < 0) return { label: "Expired", color: "bg-red-100 text-red-700", days };
  if (days <= 7) return { label: "Expiring Soon", color: "bg-amber-100 text-amber-700", days };
  return { label: "Valid", color: "bg-emerald-100 text-emerald-700", days };
}

function getStockStatus(item) {
  if (item.units <= 0) return { label: "Out of Stock", color: "bg-red-100 text-red-700" };
  if (item.units <= item.threshold) return { label: "Low Stock", color: "bg-amber-100 text-amber-700" };
  return { label: "In Stock", color: "bg-emerald-100 text-emerald-700" };
}

function InventoryStat({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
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

function StockModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item || emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.units || Number(form.units) <= 0) {
      setError("Enter a valid number of blood units.");
      return;
    }

    if (!form.threshold || Number(form.threshold) < 0) {
      setError("Enter a valid low-stock threshold.");
      return;
    }

    if (!form.collected || !form.expiry || !form.location.trim() || !form.source.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.expiry <= form.collected) {
      setError("Expiry date must be after the collection date.");
      return;
    }

    if (form.expiry < today) {
      setError("You cannot add an already expired blood batch.");
      return;
    }

    onSave({
      ...form,
      units: Number(form.units),
      threshold: Number(form.threshold),
    });
  };

  const fieldClass = "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:bg-white";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {item ? "Edit Blood Stock" : "Add Blood Stock"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Enter blood batch details.</p>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-slate-100">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Blood Group *
              <select disabled={Boolean(item)} value={form.group} onChange={(e) => update("group", e.target.value)} className={fieldClass}>
                {groups.map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Number of Units *
              <input type="number" min="1" value={form.units} onChange={(e) => update("units", e.target.value)} placeholder="Enter units" className={fieldClass} />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Low Stock Threshold *
              <input type="number" min="0" value={form.threshold} onChange={(e) => update("threshold", e.target.value)} className={fieldClass} />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Collection Date *
              <input type="date" max={today} value={form.collected} onChange={(e) => update("collected", e.target.value)} className={fieldClass} />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Expiry Date *
              <input type="date" min={today} value={form.expiry} onChange={(e) => update("expiry", e.target.value)} className={fieldClass} />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Storage Location *
              <input value={form.location} onChange={(e) => update("location", e.target.value)} placeholder="Example: Storage A1" className={fieldClass} />
            </label>

            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Collection Source *
              <input value={form.source} onChange={(e) => update("source", e.target.value)} placeholder="Blood camp / Hospital / Donor center" className={fieldClass} />
            </label>
          </div>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">{error}</p>}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-4 sm:flex-row">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700">
              {item ? "Save Changes" : "Add Blood Stock"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Inventory() {
  const [inventory, setInventory] = usePersistentState("lifeflow.inventory", initialInventory);
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [expiryFilter, setExpiryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.group.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query);

      const matchesGroup = groupFilter === "All" || item.group === groupFilter;

      const stockStatus = getStockStatus(item).label;
      const matchesStock = stockFilter === "All" || stockStatus === stockFilter;

      const expiryStatus = getExpiryStatus(item.expiry).label;
      const matchesExpiry = expiryFilter === "All" || expiryStatus === expiryFilter;

      return matchesSearch && matchesGroup && matchesStock && matchesExpiry;
    });
  }, [inventory, search, groupFilter, stockFilter, expiryFilter]);

  const totalUnits = inventory.reduce((sum, item) => sum + item.units, 0);
  const lowStock = inventory.filter((item) => item.units > 0 && item.units <= item.threshold).length;
  const outOfStock = inventory.filter((item) => item.units <= 0).length;
  const expired = inventory.filter((item) => getExpiryStatus(item.expiry).label === "Expired").length;
  const expiringSoon = inventory.filter((item) => getExpiryStatus(item.expiry).label === "Expiring Soon").length;

  const saveItem = (data) => {
    if (editingItem) {
      setInventory((prev) =>
        prev.map((item) => item.id === editingItem.id ? { ...data, id: item.id } : item)
      );
    } else {
      setInventory((prev) => [{ ...data, id: Date.now() }, ...prev]);
    }

    setModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id) => {
    if (!window.confirm("Delete this blood stock record?")) return;
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  const exportCSV = () => {
    const headers = ["Blood Group", "Units", "Threshold", "Collection Date", "Expiry Date", "Location", "Source", "Stock Status", "Expiry Status"];
    const rows = filteredInventory.map((item) => [
      item.group, item.units, item.threshold, item.collected, item.expiry,
      item.location, item.source, getStockStatus(item).label, getExpiryStatus(item.expiry).label
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifeflow-blood-inventory.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setGroupFilter("All");
    setStockFilter("All");
    setExpiryFilter("All");
  };

  const inputClass = "rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <InventoryStat title="Total Blood Units" value={totalUnits.toLocaleString()} subtitle="Across all blood groups" icon={Droplet} color="bg-rose-50 text-red-600" />
        <InventoryStat title="Low Stock Groups" value={lowStock} subtitle="Below minimum threshold" icon={AlertTriangle} color="bg-amber-50 text-amber-600" />
        <InventoryStat title="Expiring Soon" value={expiringSoon} subtitle="Within the next 7 days" icon={CalendarClock} color="bg-orange-50 text-orange-600" />
        <InventoryStat title="Expired Batches" value={expired} subtitle="Require review and quarantine" icon={Clock3} color="bg-red-50 text-red-600" />
      </div>

      {(lowStock > 0 || expired > 0 || expiringSoon > 0 || outOfStock > 0) && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={22} />
            <div>
              <h3 className="font-extrabold text-amber-900">Inventory Attention Required</h3>
              <p className="mt-1 text-sm text-amber-800">
                {lowStock} low-stock group(s), {outOfStock} out-of-stock group(s), {expiringSoon} expiring batch(es), and {expired} expired batch(es).
              </p>
              <p className="mt-2 text-xs text-amber-700">
                Expired units must not be issued. Quarantine and follow your blood bank's approved disposal procedures.
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Blood Stock Inventory</h2>
            <p className="mt-1 text-sm text-slate-500">Monitor blood batches, availability and expiry dates.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              <Download size={17} /> Export CSV
            </button>
            <button
              onClick={() => {
                setEditingItem(null);
                setModalOpen(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700"
            >
              <Plus size={18} /> Add Blood Stock
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="relative sm:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blood group, location or source..."
              className={`${inputClass} w-full pl-11`}
            />
          </div>

          <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)} className={inputClass}>
            <option value="All">All Blood Groups</option>
            {groups.map((g) => <option key={g}>{g}</option>)}
          </select>

          <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} className={inputClass}>
            <option value="All">All Stock Status</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>

          <select value={expiryFilter} onChange={(e) => setExpiryFilter(e.target.value)} className={inputClass}>
            <option value="All">All Expiry Status</option>
            <option>Valid</option>
            <option>Expiring Soon</option>
            <option>Expired</option>
          </select>

          <button onClick={resetFilters} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
            <RefreshCw size={16} /> Reset Filters
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-4">Blood Group</th>
                <th className="px-4 py-4">Available Units</th>
                <th className="px-4 py-4">Stock Status</th>
                <th className="px-4 py-4">Collection Date</th>
                <th className="px-4 py-4">Expiry Date</th>
                <th className="px-4 py-4">Expiry Status</th>
                <th className="px-4 py-4">Storage</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredInventory.map((item) => {
                const stock = getStockStatus(item);
                const expiry = getExpiryStatus(item.expiry);

                return (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80">
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 font-extrabold text-red-600">
                        <Droplet size={15} /> {item.group}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-extrabold text-slate-900">{item.units} units</p>
                      <p className="mt-1 text-xs text-slate-400">Minimum: {item.threshold}</p>
                      <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${item.units <= item.threshold ? "bg-red-500" : "bg-emerald-500"}`}
                          style={{ width: `${Math.min((item.units / Math.max(item.threshold * 2, 1)) * 100, 100)}%` }}
                        />
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${stock.color}`}>
                        {stock.label}
                      </span>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap text-slate-600">{item.collected}</td>

                    <td className="px-4 py-4 whitespace-nowrap font-semibold text-slate-700">{item.expiry}</td>

                    <td className="px-4 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${expiry.color}`}>
                        {expiry.label}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-700">{item.location}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.source}</p>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          title="Edit stock"
                          onClick={() => {
                            setEditingItem(item);
                            setModalOpen(true);
                          }}
                          className="rounded-lg border border-slate-200 p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          title="Delete stock"
                          onClick={() => deleteItem(item.id)}
                          className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredInventory.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-4 py-14 text-center">
                    <Boxes size={36} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-bold text-slate-600">No inventory records found</p>
                    <p className="mt-1 text-sm text-slate-400">Try changing the filters or search terms.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
          <span>Showing {filteredInventory.length} of {inventory.length} batches</span>
          <span>Total: {totalUnits.toLocaleString()} units</span>
        </div>
      </section>

      {modalOpen && (
        <StockModal
          item={editingItem}
          onClose={() => {
            setModalOpen(false);
            setEditingItem(null);
          }}
          onSave={saveItem}
        />
      )}
    </div>
  );
}
