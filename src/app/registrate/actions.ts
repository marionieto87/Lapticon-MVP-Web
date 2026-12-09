"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getDict } from "@/lib/lang";

const ROLES = ["send", "travel", "both"] as const;

export async function joinWaitlist(formData: FormData) {
  const nombre = String(formData.get("nombre") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const rolIn = String(formData.get("rol") ?? "both");
  const rol = (ROLES as readonly string[]).includes(rolIn) ? rolIn : "both";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) redirect("/registrate?error=1");

  const { lang } = await getDict();
  const supabase = await createClient();
  const { error } = await supabase.from("lista_espera").insert({ nombre: nombre || null, email, rol, idioma: lang });
  // 23505 = already on the list: that is a success for the person
  if (error && error.code !== "23505") {
    console.error("waitlist insert failed", error.code, error.message);
    redirect("/registrate?error=1");
  }
  redirect("/registrate?ok=1");
}
