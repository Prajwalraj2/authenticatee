import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Profile() {
  const session = await auth();
  if (!session) redirect("/signin?callbackUrl=/profile");   // ← use our page

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Your Profile</h1>
      <ul className="list-disc ml-6">
        <li>Name: {session.user?.name ?? "—"}</li>
        <li>Email: {session.user?.email ?? "—"}</li>
        <li>User ID: {session.user?.id ?? "—"}</li>
      </ul>
    </div>
  );
}
