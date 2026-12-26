import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, LayoutDashboard, LogOut, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AuthPage() {
  const { user, loginUser, logoutUser, switchRole } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("alex.mercer@sora.demo");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser({
      name: mode === "register" && name.trim() ? name.trim() : "Alex Mercer",
      email: email.trim(),
      role: "guest",
    });
    navigate("/trips");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 space-y-6">
      <div className="text-center space-y-2">
        <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
          SORA Account
        </p>
        <h1 className="font-display text-3xl font-semibold text-ink">
          {mode === "login" ? "Welcome back" : "Create guest profile"}
        </h1>
        <p className="text-sm text-muted">
          Use one-click demo profiles below or sign in with any email.
        </p>
      </div>

      {/* Quick Demo Role Switcher */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            switchRole("guest");
            navigate("/trips");
          }}
          className="p-3.5 bg-surface border border-border rounded-xl text-left hover:border-accent transition-colors cursor-pointer"
        >
          <User className="w-4 h-4 text-accent mb-1.5" strokeWidth={1.8} />
          <div className="text-xs font-semibold text-ink">Demo Guest</div>
          <div className="text-[11px] text-muted">Alex Mercer</div>
        </button>
        <button
          type="button"
          onClick={() => {
            switchRole("admin");
            navigate("/admin");
          }}
          className="p-3.5 bg-surface border border-border rounded-xl text-left hover:border-accent transition-colors cursor-pointer"
        >
          <LayoutDashboard className="w-4 h-4 text-accent mb-1.5" strokeWidth={1.8} />
          <div className="text-xs font-semibold text-ink">Demo Admin</div>
          <div className="text-[11px] text-muted">Clara Lindholm</div>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 bg-card border border-border rounded-xl space-y-4"
      >
        <div className="grid grid-cols-2 p-1 bg-surface border border-border rounded-lg text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-1.5 rounded-md cursor-pointer transition-colors ${
              mode === "login" ? "bg-card text-ink shadow-xs" : "text-muted"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-1.5 rounded-md cursor-pointer transition-colors ${
              mode === "register" ? "bg-card text-ink shadow-xs" : "text-muted"
            }`}
          >
            Register
          </button>
        </div>

        {mode === "register" && (
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-mono uppercase text-muted mb-1">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase text-muted mb-1">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
        >
          {mode === "login" ? "Continue to SORA" : "Create Account"}
          <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
        </button>

        {user && (
          <button
            type="button"
            onClick={logoutUser}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs text-muted hover:text-danger transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign out ({user.email})
          </button>
        )}
      </form>
    </div>
  );
}
