import { NextResponse, type NextRequest } from "next/server";
export function proxy(req: NextRequest) {
  const pass = process.env.SCOUT_PASSWORD;
  if (!pass) {
    if (["localhost", "127.0.0.1", "[::1]"].includes(req.nextUrl.hostname))
      return NextResponse.next();
    return new Response("Configure SCOUT_PASSWORD for remote access.", {
      status: 403,
    });
  }
  if (
    req.headers.get("authorization") !==
    "Basic " + Buffer.from("scout:" + pass).toString("base64")
  )
    return new Response("Sign in to Scout", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Cyphex Scout"' },
    });
  return NextResponse.next();
}
