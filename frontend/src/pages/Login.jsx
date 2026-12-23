import { useState } from "react";
import { Activity, Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import { login, register } from "../api";

export default function Login({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = mode === "login"
        ? await login(form.email, form.password)
        : await register(form.name, form.email, form.password);
      localStorage.setItem("lifeflow.token", result.token);
      localStorage.setItem("lifeflow.user", JSON.stringify(result.user));
      onAuthenticated(result.user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const field = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-11 py-3.5 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100";

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-[#0d1b38] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-red-600/20 blur-2xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600"><Activity /></div>
          <h1 className="text-2xl font-extrabold">Life<span className="text-red-500">Flow</span></h1>
        </div>
        <div className="relative max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">Blood Bank Management</p>
          <h2 className="mt-5 text-5xl font-extrabold leading-tight">Every donation creates a life-saving connection.</h2>
          <p className="mt-6 max-w-lg text-lg text-slate-300">Manage donors, inventory, hospitals and blood requests securely from one workspace.</p>
        </div>
        <p className="relative text-sm text-slate-400">© 2026 LifeFlow Blood Bank Management</p>
      </section>

      <section className="flex items-center justify-center bg-[#f5f7fc] p-6">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white lg:hidden"><Activity /></div>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900">{mode === "login" ? "Welcome back" : "Create account"}</h2>
            <p className="mt-2 text-sm text-slate-500">{mode === "login" ? "Sign in to manage LifeFlow" : "Register a LifeFlow administrator"}</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            {mode === "register" && (
              <label className="block text-sm font-bold text-slate-700">Full name
                <span className="relative block"><User className="absolute left-4 top-[22px] text-slate-400" size={18} />
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Admin name" />
                </span>
              </label>
            )}
            <label className="block text-sm font-bold text-slate-700">Email address
              <span className="relative block"><Mail className="absolute left-4 top-[22px] text-slate-400" size={18} />
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="admin@lifeflow.org" />
              </span>
            </label>
            <label className="block text-sm font-bold text-slate-700">Password
              <span className="relative block"><LockKeyhole className="absolute left-4 top-[22px] text-slate-400" size={18} />
                <input required type={showPassword ? "text" : "password"} minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={`${field} pr-12`} placeholder="Minimum 6 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-[21px] text-slate-400" aria-label="Toggle password visibility">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
            <button disabled={busy} className="w-full rounded-xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700 disabled:opacity-60">
              {busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>

          <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="mt-6 w-full text-sm font-bold text-slate-600">
            {mode === "login" ? "New to LifeFlow? " : "Already registered? "}
            <span className="text-red-600">{mode === "login" ? "Create an account" : "Sign in"}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
