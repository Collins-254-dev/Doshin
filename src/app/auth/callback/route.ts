import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next");

  // Accept only same-site relative paths to prevent open-redirect attacks.
  const next = requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
    ? requestedNext
    : "/account";

  if (!code) {
    return NextResponse.redirect(
      new URL("/sign-in?error=Email%20confirmation%20link%20is%20missing%20or%20invalid.", request.url)
    );
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(new URL(next, request.url));
    }
  } catch {
    // Return a generic message; never expose provider or server details.
  }

  return NextResponse.redirect(
    new URL("/sign-in?error=Email%20confirmation%20could%20not%20be%20completed.%20Please%20request%20a%20new%20link.", request.url)
  );
}
