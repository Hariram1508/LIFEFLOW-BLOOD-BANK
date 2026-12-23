import { useState } from "react";
import {
  Bell, Building2, Database, LockKeyhole, Palette,
  Save, ShieldCheck
} from "lucide-react";
import usePersistentState from "../hooks/usePersistentState";

const initialSettings = {
  organizationName: "LifeFlow Blood Bank",
  organizationEmail: "admin@lifeflow.org",
  organizationPhone: "9876543210",
  organizationAddress: "Chennai, Tamil Nadu",
  timezone: "Asia/Kolkata",
  lowStockThreshold: 100,
  expiryWarningDays: 7,
  emailNotifications: true,
  requestNotifications: true,
  campNotifications: true,
  twoFactorEnabled: false,
  theme: "Light",
};

export default function Settings() {
  const [settings, setSettings] = usePersistentState("lifeflow.settings", initialSettings);
  const [draft, setDraft] = useState(settings);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const update = (key, value) => setDraft((previous) => ({ ...previous, [key]: value }));

  const saveSettings = (event) => {
    event.preventDefault();
    if (!draft.organizationName.trim() || !draft.organizationEmail.trim()) {
      setError("Organization name and email are required.");
      setMessage("");
      return;
    }
    setSettings({
      ...draft,
      organizationName: draft.organizationName.trim(),
      organizationEmail: draft.organizationEmail.trim(),
      lowStockThreshold: Number(draft.lowStockThreshold),
      expiryWarningDays: Number(draft.expiryWarningDays),
    });
    setError("");
    setMessage("Settings saved successfully.");
  };

  const updatePassword = (event) => {
    event.preventDefault();
    if (passwords.next.length < 6) {
      setError("New password must contain at least 6 characters.");
      setMessage("");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setError("New password and confirmation do not match.");
      setMessage("");
      return;
    }
    setPasswords({ current: "", next: "", confirm: "" });
    setError("");
    setMessage("Password update submitted. This demo stores security preferences locally.");
  };

  const clearApplicationData = () => {
    if (!window.confirm("Clear all LifeFlow application data stored in this browser?")) return;
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("lifeflow.")) localStorage.removeItem(key);
    });
    window.location.reload();
  };

  const fieldClass = "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-red-400 focus:bg-white";
  const sectionClass = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";
  const toggle = (key) => (
    <button type="button" role="switch" aria-checked={draft[key]} onClick={() => update(key, !draft[key])}
      className={`relative h-6 w-11 rounded-full transition ${draft[key] ? "bg-red-600" : "bg-slate-300"}`}>
      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${draft[key] ? "left-6" : "left-1"}`} />
    </button>
  );

  return (
    <form onSubmit={saveSettings} className="space-y-6">
      {message && <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</div>}
      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Building2 size={22} /></div>
          <div><h2 className="text-lg font-extrabold text-slate-900">Organization Profile</h2><p className="text-sm text-slate-500">General LifeFlow organization details.</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-700">Organization Name
            <input value={draft.organizationName} onChange={(e) => update("organizationName", e.target.value)} className={fieldClass} />
          </label>
          <label className="text-sm font-bold text-slate-700">Organization Email
            <input type="email" value={draft.organizationEmail} onChange={(e) => update("organizationEmail", e.target.value)} className={fieldClass} />
          </label>
          <label className="text-sm font-bold text-slate-700">Phone Number
            <input value={draft.organizationPhone} onChange={(e) => update("organizationPhone", e.target.value)} className={fieldClass} />
          </label>
          <label className="text-sm font-bold text-slate-700">Timezone
            <select value={draft.timezone} onChange={(e) => update("timezone", e.target.value)} className={fieldClass}>
              <option>Asia/Kolkata</option><option>Asia/Dubai</option><option>UTC</option>
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700 sm:col-span-2">Address
            <input value={draft.organizationAddress} onChange={(e) => update("organizationAddress", e.target.value)} className={fieldClass} />
          </label>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-amber-50 p-3 text-amber-600"><Database size={22} /></div><h2 className="text-lg font-extrabold text-slate-900">Inventory Alerts</h2></div>
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Low Stock Threshold
              <input type="number" min="1" value={draft.lowStockThreshold} onChange={(e) => update("lowStockThreshold", e.target.value)} className={fieldClass} />
            </label>
            <label className="block text-sm font-bold text-slate-700">Expiry Warning (days)
              <input type="number" min="1" max="365" value={draft.expiryWarningDays} onChange={(e) => update("expiryWarningDays", e.target.value)} className={fieldClass} />
            </label>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-violet-50 p-3 text-violet-600"><Bell size={22} /></div><h2 className="text-lg font-extrabold text-slate-900">Notifications</h2></div>
          <div className="space-y-4">
            {[["emailNotifications", "Email notifications"], ["requestNotifications", "Blood request alerts"], ["campNotifications", "Donation camp reminders"]].map(([key, label]) =>
              <div key={key} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="text-sm font-semibold text-slate-700">{label}</span>{toggle(key)}</div>
            )}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-red-50 p-3 text-red-600"><Palette size={22} /></div><h2 className="text-lg font-extrabold text-slate-900">Appearance</h2></div>
          <label className="block text-sm font-bold text-slate-700">Interface Theme
            <select value={draft.theme} onChange={(e) => update("theme", e.target.value)} className={fieldClass}><option>Light</option><option>System</option></select>
          </label>
        </section>

        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-emerald-50 p-3 text-emerald-600"><ShieldCheck size={22} /></div><h2 className="text-lg font-extrabold text-slate-900">Security</h2></div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><div><p className="text-sm font-semibold text-slate-700">Two-factor authentication</p><p className="text-xs text-slate-400">Additional account protection</p></div>{toggle("twoFactorEnabled")}</div>
        </section>
      </div>

      <section className={sectionClass} onSubmit={updatePassword}>
        <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-slate-100 p-3 text-slate-600"><LockKeyhole size={22} /></div><h2 className="text-lg font-extrabold text-slate-900">Password & Data</h2></div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["current", "Current Password", "Enter current password"],
            ["next", "New Password", "Enter new password"],
            ["confirm", "Confirm Password", "Confirm new password"],
          ].map(([key, label, placeholder]) =>
            <label key={key} className="text-sm font-bold text-slate-700">{label}
              <input type="password" value={passwords[key]} onChange={(e) => setPasswords((previous) => ({ ...previous, [key]: e.target.value }))} placeholder={placeholder} className={fieldClass} />
            </label>
          )}
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <button type="button" onClick={clearApplicationData} className="rounded-xl border border-red-200 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50">Clear Local Data</button>
          <button type="button" onClick={updatePassword} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Update Password</button>
        </div>
      </section>

      <div className="flex justify-end">
        <button type="submit" className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700"><Save size={18} />Save Settings</button>
      </div>
    </form>
  );
}
