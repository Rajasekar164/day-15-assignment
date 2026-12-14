
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Header from "@/components/Header";

export default async function MyTrips() {
  const user = await getSession();

  if (!user) redirect("/login");
  if (user.role !== "user") redirect("/forbidden");

  return (
    <>
      <Header name={user.name} />

      <main>
        <div>
          <h1>My Trips</h1>
          <h2>Welcome, {user.name}!</h2>
          <p>Your User Dashboard</p>
        </div>
      </main>
    </>
  );
}
