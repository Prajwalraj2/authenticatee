import Link from "next/link";
import { auth, signIn, signOut } from "@/lib/auth";

export default async function Header() {
  const session = await auth();

  return (
    <header className="border-b bg-black">
      <div className="mx-auto max-w-5xl flex items-center justify-between p-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold text-white">authenticatee</Link>
          <nav className="text-sm flex items-center gap-4">
            <Link href="/about" className="hover:underline text-white/90">About</Link>
            <Link href="/profile" className="hover:underline text-white/90">Profile</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              {session.user?.image && (
                <img src={session.user.image} alt="avatar" className="h-7 w-7 rounded-full" />
              )}
              <span className="text-sm text-white">
                {session.user?.name ?? session.user?.email ?? "User"}
              </span>
              <form action={async () => { "use server"; await signOut(); }}>
                <button className="px-3 py-1.5 rounded border border-white text-white hover:bg-white/10">
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/signin"
              className="px-3 py-1.5 rounded border border-white text-white hover:bg-white/10"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
