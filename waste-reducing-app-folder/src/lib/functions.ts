"use server";

import axios from "axios";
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

export async function continueConversationRequest(
  cookie: string,
  conversationId: string,
  content: string,
) {
  const cleanCookie = cookie?.replace(/^;\s*/, "").trim();

  const session = await auth.api.getSession({
    headers: new Headers({ cookie: cleanCookie }),
  });

  const userId = session?.user?.id;
  const email = session?.user?.email;

  const jwt = new jose.SignJWT({ userId, conversationId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));

  const response = await fetch(
    `${process.env.EXPO_PUBLIC_API_URL}/conversation/continue/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Jwt-Id": await jwt,
      },
      body: JSON.stringify({ role: "user", content }),
    },
  );

  const data = await response.json();
  console.log(data);

  return data;
}

export async function getConversations(cookie: string, id: string) {
  if (!id) {
    throw new Error("Missing project id");
  }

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

  const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/cnn/id/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      UserJWT: await jwt,
    },
    body: JSON.stringify({ id }),
  });

  const data = await response.json();

  return data;
}
