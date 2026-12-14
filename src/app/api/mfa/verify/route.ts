
import { NextRequest, NextResponse } from "next/server";
import { verifyToken, createToken } from "@/lib/auth";

const attempts = new Map<string, number>();

export async function POST(request: NextRequest) {
  const pendingToken = request.cookies.get("mfa_pending")?.value;

  if (!pendingToken) {
    return NextResponse.json(
      { message: "Login session expired. Please login again." },
      { status: 401 }
    );
  }

  const pendingUser = verifyToken(pendingToken);

  if (!pendingUser) {
    return NextResponse.json(
      { message: "Invalid session" },
      { status: 401 }
    );
  }

  const key = pendingUser.id;
  const currentAttempts = attempts.get(key) || 0;

  if (currentAttempts >= 3) {
    return NextResponse.json(
      { message: "Maximum attempts reached. Login again." },
      { status: 429 }
    );
  }

  const { code } = await request.json();

  if (code !== "123456") {
    const nextAttempts = currentAttempts + 1;
    attempts.set(key, nextAttempts);

    return NextResponse.json(
      {
        message: `Invalid code. ${3 - nextAttempts} attempts remaining.`,
      },
      { status: 400 }
    );
  }

  attempts.delete(key);

  const token = createToken({
    id: pendingUser.id,
    name: pendingUser.name,
    email: pendingUser.email,
    role: pendingUser.role,
  });

  const response = NextResponse.json({
    message: "MFA verification successful",
  });

  response.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 3600,
  });

  response.cookies.delete("mfa_pending");

  return response;
}
