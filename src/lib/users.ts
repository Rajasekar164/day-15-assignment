
import bcrypt from "bcryptjs";

export type Role = "user" | "agent" | "admin";

export const users = [
  {
    id: "1",
    name: "Rajasekar",
    email: "user@test.com",
    password: "User@123",
    role: "user" as Role,
  },
  {
    id: "2",
    name: "Agent",
    email: "agent@test.com",
    password: "Agent@123",
    role: "agent" as Role,
  },
  {
    id: "3",
    name: "Admin",
    email: "admin@test.com",
    password: "Admin@123",
    role: "admin" as Role,
  },
];

export async function getUsers() {
  return Promise.all(
    users.map(async (user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      passwordHash: await bcrypt.hash(user.password, 10),
    }))
  );
}
