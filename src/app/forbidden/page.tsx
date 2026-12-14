
import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main>
      <div>
        <h1>403 - Access Forbidden</h1>
        <p>You don't have permission to access this page.</p>
        <Link href="/">Go Home</Link>
      </div>
    </main>
  );
}
