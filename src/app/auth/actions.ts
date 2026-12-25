"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function signUp(formData: FormData) {
  const fullName = readField(formData, "fullName");
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (!fullName || !email || password.length < 8) {
    redirect("/sign-up?error=Please%20enter%20your%20name%2C%20a%20valid%20email%2C%20and%20a%20password%20of%20at%20least%208%20characters.");
  }

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/sign-up?error=Account%20services%20are%20not%20configured%20yet.");
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/auth/callback`
    }
  });

  if (error) {
    redirect("/sign-up?error=Unable%20to%20create%20account.%20Please%20check%20your%20details%20and%20try%20again.");
  }

  redirect("/sign-up?success=Check%20your%20email%20for%20the%20confirmation%20link.");
}

export async function signIn(formData: FormData) {
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (!email || !password) {
    redirect("/sign-in?error=Enter%20your%20email%20and%20password.");
  }

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/sign-in?error=Account%20services%20are%20not%20configured%20yet.");
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect("/sign-in?error=Sign-in%20failed.%20Check%20your%20details%20and%20email%20confirmation.");
  }

  redirect("/account");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
