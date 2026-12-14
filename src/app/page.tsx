
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const user = await getSession();

  if (!user) redirect("/login");

  if (user.role === "admin") redirect("/admin");
  if (user.role === "agent") redirect("/agent");
  if (user.role === "user") redirect("/my-trips");

  redirect("/forbidden");
}
