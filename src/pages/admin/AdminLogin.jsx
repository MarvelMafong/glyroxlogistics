import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import "./Admin.css";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function login(e) {
    e.preventDefault();
    setMsg("");
    setBusy(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setBusy(false);

    if (error) {
      setMsg(error.message || "Login failed.");
      return;
    }

    nav(`${ADMIN_PATH}/app/`, { replace: true });
  }

  return (
    <>
      <Helmet>
        <title>Admin Login | Glyrox</title>
      </Helmet>

      <main className="adminAuthWrap">
        <div className="adminAuthCard">
          <h1 className="adminAuthTitle">Admin login</h1>
          <p className="adminAuthSub">Only admin accounts you create can access this.</p>

          <form onSubmit={login} className="adminAuthForm">
            <label className="adminLabel">
              Email
              <input
                className="adminInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@email.com"
                autoComplete="email"
              />
            </label>

            <label className="adminLabel">
              Password
              <input
                className="adminInput"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                type="password"
                autoComplete="current-password"
              />
            </label>

            <button className="adminBtnPrimary" disabled={busy} type="submit">
              {busy ? "Signing in…" : "Sign in"}
            </button>

            {msg ? <div className="adminError">{msg}</div> : null}
          </form>
        </div>
      </main>
    </>
  );
}
