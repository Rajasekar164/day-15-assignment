
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MFAPage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const router = useRouter();

  // Countdown timer
  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  // Verify MFA code
  async function verifyCode() {
    if (attempts >= 3) return;

    if (code.length !== 6) {
      setMessage("Enter the six-digit code.");
      return;
    }

    try {
      const response = await fetch("/api/mfa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 400 || response.status === 429) {
          setAttempts((previous) => previous + 1);
        }

        setMessage(result.message);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setMessage("Something went wrong. Try again.");
    }
  }

  // Resend mock verification code
  function resendCode() {
    if (seconds > 0 || attempts >= 3) return;

    setSeconds(30);
    setMessage("Demo code resent. Use 123456.");
  }

  return (
    <main>
      <div
        style={{
          background: "white",
          padding: 35,
          borderRadius: 12,
          width: 360,
          boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Two-Factor Authentication</h2>

        <p>Enter your six-digit verification code.</p>

        <input
          type="text"
          maxLength={6}
          value={code}
          onChange={(e) =>
            setCode(e.target.value.replace(/\D/g, ""))
          }
          placeholder="123456"
        />

        <button
          onClick={verifyCode}
          disabled={attempts >= 3}
        >
          Verify Code
        </button>

        <p>{message}</p>

        <p>Attempts: {attempts}/3</p>

        <p>
          Resend available in: {seconds} seconds
        </p>

        <button
          onClick={resendCode}
          disabled={seconds > 0 || attempts >= 3}
        >
          Resend Code
        </button>
      </div>
    </main>
  );
}
