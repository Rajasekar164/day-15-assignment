
"use client";

import { useRouter } from "next/navigation";

export default function Header({ name }: { name: string }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header style={{
      width: "100%",
      padding: "18px 30px",
      background: "#123c32",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}>
      <h3>Front End Team</h3>
      <div>
        Welcome, {name}
        <button
          onClick={logout}
          style={{ marginLeft: 20, width: 100, background: "#c99b88" }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
