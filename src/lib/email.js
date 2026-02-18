import { supabase } from "./supabaseClient.js";

export async function sendEmail(type, payload) {
  // If you kept JWT verification ON, uncomment this:
  // const { data: s } = await supabase.auth.getSession();
  // const token = s?.session?.access_token;

  const { data, error } = await supabase.functions.invoke("resend-email", {
    body: { type, payload },
    // If JWT is ON:
    // headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (error) throw error;
  return data;
}
