import { auth, signIn } from "@/lib/auth";
import { redirect } from "next/navigation";
type Props = { searchParams?: Promise<{ callbackUrl?: string }> };

export default async function SignInPage({ searchParams }: Props) {
  const session = await auth();
  const sp = await searchParams;
  const to = sp?.callbackUrl ?? "/";
  if (session) redirect(to);

  return (
    <div className="mx-auto max-w-md p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form action={async () => { "use server"; await signIn("github"); }}>
        <button className="w-full border rounded p-2 hover:bg-black/10">Continue with GitHub</button>
      </form>
      <form action={async () => { "use server"; await signIn("google"); }}>
        <button className="w-full border rounded p-2 hover:bg-black/10">Continue with Google</button>
      </form>
    </div>
  );
}
