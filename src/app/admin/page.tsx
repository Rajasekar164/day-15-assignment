
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Header from "@/components/Header";

export default async function AdminPage() {
  const user = await getSession();

  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/forbidden");

  return (
    <>
      <Header name={user.name} />

      <main>
        <div>
          <h1>Admin Dashboard</h1>
          <h2>Welcome, {user.name}!</h2>
          <p>Manage the application here.</p>
        </div>
      </main>
    </>
  );
}
