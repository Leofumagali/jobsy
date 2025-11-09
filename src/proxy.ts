import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { adminAuth, adminDb } from "@/server/firebase/admin";

const PROTECTED = ["/jobs/new", "/profile", "/dashboard"];

const ADMIN_ONLY = ["/dashboard"];

const startsWithAny = (path: string, prefixes: string[]) =>
  prefixes.some((p) => path === p || path.startsWith(p + "/"));

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const requiresAuth = startsWithAny(path, PROTECTED) || startsWithAny(path, ADMIN_ONLY);
  const requiresAdmin = startsWithAny(path, ADMIN_ONLY);

  if (!requiresAuth) return NextResponse.next();

  const session = (await cookies()).get("app_session")?.value;
  
  if (!session) {
    const loginUrl = new URL('/login', req.url)
    return NextResponse.redirect(loginUrl);
  }

  try {
    const decoded = await adminAuth.verifySessionCookie(session, true);

    if (!requiresAdmin) return NextResponse.next();

    const snap = await adminDb.collection("users").doc(decoded.uid).get();
    const role = snap.exists ? (snap.data()?.role as "user" | "admin" | undefined) : undefined;

    if (role === "admin") return NextResponse.next();

    return NextResponse.redirect(new URL("/", req.nextUrl));
  } catch {
    const url = new URL("/login", req.nextUrl);
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
  runtime: "nodejs",
};