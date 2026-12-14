
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Header from "@/components/Header";

export default async function AgentPage() {
  const user = await getSession();

  if (!user) redirect("/login");
  if (user.role !== "agent") redirect("/forbidden");

  return (
    <>
      <Header name={user.name} />

      <main>
        <div>
          <h1>Agent Dashboard</h1>
          <h2>Welcome, {user.name}!</h2>
          <p>Manage customer trips here.</p>
        </div>
      </main>
    </>
  );
}
