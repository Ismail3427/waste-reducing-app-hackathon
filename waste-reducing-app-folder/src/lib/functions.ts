"use server";

import { auth } from "./auth";
import * as jose from "jose";

export async function createUserIdJWT(cookie: string) {
  const cleanCookie = cookie?.replace(/^;\s*/, "").trim();
  
  const session = await auth.api.getSession({
    headers: new Headers({ cookie: cleanCookie }),
  });

  const userId = session?.user?.id;
  const email = session?.user?.email;

  const jwt = new jose.SignJWT({ userId, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));

  return await jwt;
}
