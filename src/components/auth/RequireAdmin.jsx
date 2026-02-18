import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export default function RequireAdmin({ children }) {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    let alive = true;

    async function run() {
      setLoading(true);

      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      if (!user) {
        if (alive) {
          setAllowed(false);
          setLoading(false);
        }
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (!alive) return;

      setAllowed(!error && profile?.role === "admin");
      setLoading(false);
    }

    run();
    return () => {
      alive = false;
    };
  }, []);

  if (loading) return null;
  if (!allowed) return <Navigate to={ADMIN_PATH} replace />;

  return children;
}
