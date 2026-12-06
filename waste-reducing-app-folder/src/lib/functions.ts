"use server";

import { auth } from "./auth";
import * as jose from "jose";
import { requestHeaders } from "expo-server";

export async function createUserIdJWT() {
  const rawHeaders = requestHeaders();
  const readableHeaders = new Headers();

  rawHeaders.forEach((value: string, key: string) =>
    readableHeaders.set(key, value),
  );

  console.log(`Cookie: ${rawHeaders.get("cookie")}`);

  const session = await auth.api.getSession({ headers: readableHeaders });

  console.log(session);

  const userId = session?.user?.id;
  const email = session?.user?.email;

  const jwt = new jose.SignJWT({ userId, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));

  return await jwt;
}
