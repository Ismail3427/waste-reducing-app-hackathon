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

export async function createConversationRequest(
  cookie: string,
  formData: FormData,
): Promise<string> {
  const userJWT = await createUserIdJWT(cookie);
  const response = await fetch(
    `${process.env.EXPO_PUBLIC_API_URL}/conversation/create/`,
    {
      method: "POST",
      headers: { UserJWT: userJWT },
      body: formData,
    },
  );
  const result: { id?: unknown; error?: unknown; detail?: unknown } =
    await response.json();

  if (!response.ok) {
    const message =
      typeof result.error === "string"
        ? result.error
        : typeof result.detail === "string"
          ? result.detail
          : "Could not create your project.";
    throw new Error(message);
  }
  if (typeof result.id !== "string") {
    throw new Error("The server did not return a project ID.");
  }

  return result.id;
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
