import { useState } from "react";
import {
  GraduationCap, ShieldCheck, Mail, Lock, Eye, EyeOff,
  ArrowRight, ScanFace, CheckCircle2
} from "lucide-react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function Login() {
  const [role, setRole] = useState("faculty");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);
    try {
      // Adjust this request/response mapping only if your FastAPI contract differs.
      const response = await axios.post(`${API_BASE}/api/auth/login`, {
        email: email.trim(),
        password
      });

      const data = response.data;
      const token = data.access_token || data.token;
      const userRole = String(data.role || data.user?.role || "").toLowerCase();

      if (!token) throw new Error("Login succeeded but the API did not return an access token.");
      if (userRole && userRole !== role) {
        throw new Error(`This account is registered as ${userRole}, not ${role}.`);
      }

      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("access_token", token);
      if (data.user) storage.setItem("user", JSON.stringify(data.user));

      // Replace these destinations with your dashboard routes when they are ready.
      window.location.href = role === "admin" ? "/admin/dashboard" : "/faculty/dashboard";
    } catch (err) {
      const message = err.response?.data?.detail || err.message || "Unable to sign in. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="visual-panel" aria-label="Face recognition attendance illustration">
        <div className="visual-image" />
        <div className="visual-shade" />
        <div className="brand-copy">
          <div className="brand-eyebrow"><span className="brand-mark"><ScanFace size={17}/></span> SMART ATTENDANCE</div>
          <h1>Face Recognition<br /><span>Based Attendance System</span></h1>
          <p>Secure, accurate and automated attendance for campus laboratories.</p>
        </div>

        <div className="face-frame" aria-hidden="true">
          <i className="corner tl" /><i className="corner tr" />
          <i className="corner bl" /><i className="corner br" />
        </div>
        <div className="camera-beam" aria-hidden="true" />
        <div className="camera-glow" aria-hidden="true" />
        <div className="monitor-scanline" aria-hidden="true" />
        <div className="monitor-live-chip" aria-hidden="true"><span className="live-dot" /> LIVE SCAN</div>
        <div className="ambient-particles" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="scan-caption"><span className="live-dot" /> LIVE FACE ANALYSIS</div>
        <div className="visual-footer">
          <span><ScanFace size={14}/> AI-powered face verification</span>
          <span className="demo-status"><span className="live-dot"/> DEMO ACTIVE</span>
        </div>
      </section>

      <section className="form-panel">
        <div className="login-content">
          <div className="crest"><GraduationCap size={30} strokeWidth={1.9}/></div>
          <div className="form-kicker">COLLEGE LABORATORY MANAGEMENT</div>
          <h2>Welcome Back</h2>
          <p className="form-subtitle">Sign in to access the Attendance System</p>

          <div className="role-switch" role="tablist" aria-label="Login role">
            <button
              type="button"
              role="tab"
              aria-selected={role === "faculty"}
              className={role === "faculty" ? "role-option active" : "role-option"}
              onClick={() => setRole("faculty")}
            ><GraduationCap size={18}/> Faculty Login</button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "admin"}
              className={role === "admin" ? "role-option active" : "role-option"}
              onClick={() => setRole("admin")}
            ><ShieldCheck size={18}/> Admin Login</button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrap">
              <Mail size={19}/>
              <input id="email" type="email" autoComplete="username"
                placeholder="Enter your email address" value={email}
                onChange={e => setEmail(e.target.value)} />
            </div>

            <label htmlFor="password">Password</label>
            <div className="input-wrap">
              <Lock size={19}/>
              <input id="password" type={showPassword ? "text" : "password"}
                autoComplete="current-password" placeholder="Enter your password"
                value={password} onChange={e => setPassword(e.target.value)} />
              <button className="visibility-btn" type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(v => !v)}>
                {showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}
              </button>
            </div>

            <div className="form-options">
              <label className="remember">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                <span className="custom-check" /> Remember me
              </label>
              <button className="forgot" type="button" onClick={() => setError("Please contact your administrator to reset your password.")}>Forgot Password?</button>
            </div>

            {error && <div className="error-message" role="alert">{error}</div>}

            <button className="sign-in" type="submit" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"} <ArrowRight size={20}/>
            </button>
          </form>

          <div className="secure-note"><CheckCircle2 size={13}/> Secure access for authorised users only</div>
        </div>
        <div className="panel-bottom">© {new Date().getFullYear()} College Laboratory Management System</div>
      </section>
    </main>
  );
}