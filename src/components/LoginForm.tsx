
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must contain at least 6 characters"),
});

type LoginData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginData) => {
    setServerError("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.message || "Login failed");
        setLoading(false);
        return;
      }

      if (result.requiresMfa === true) {
        window.location.assign("/mfa");
        return;
      }

      setServerError("MFA verification is required.");
      setLoading(false);

    } catch (error) {
      console.error("Login error:", error);
      setServerError("Unable to connect to the server.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Welcome Back</h2>
      <p>Sign in to your account</p>

      <label>Email</label>
      <input
        type="email"
        placeholder="user@test.com"
        {...register("email")}
      />
      {errors.email && (
        <p>{errors.email.message}</p>
      )}

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter password"
        {...register("password")}
      />
      {errors.password && (
        <p>{errors.password.message}</p>
      )}

      {serverError && (
        <p style={{ color: "red" }}>{serverError}</p>
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
