import Link from "next/link";
import { auth, signIn } from "@/lib/auth";
import { redirect } from "next/navigation";

type Props = { searchParams?: Promise<{ callbackUrl?: string; error?: string }> };

const errorMessages: Record<string, string> = {
  CredentialsSignin: "Invalid email or password.",
  OAuthAccountNotLinked: "Email already used with a different sign-in method.",
  AccessDenied: "Access denied.",
};

export default async function SignInPage({ searchParams }: Props) {
  const session = await auth();

  const sp = await searchParams;
  const to = sp?.callbackUrl ?? "/";
  const errorCode = sp?.error;
  const errorText = errorCode ? (errorMessages[errorCode] ?? "Sign in failed.") : null;

  if (session) redirect(to);

  return (
    <div className="mx-auto max-w-md p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>

      {errorText && (
        <p className="rounded border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {errorText}
        </p>
      )}

      {/* Credentials form */}
      <form
        action={async (formData) => {
          "use server";
          // tell Auth.js where to go on success
          formData.set("redirectTo", to);
          try {
            await signIn("credentials", formData);
          } catch {
            // On failure, bounce back here with an error code
            redirect(`/signin?error=CredentialsSignin&callbackUrl=${encodeURIComponent(to)}`);
          }
        }}
        className="space-y-3"
      >
        <input className="w-full border rounded p-2" type="email" name="email" placeholder="you@example.com" required />
        <input className="w-full border rounded p-2" type="password" name="password" placeholder="••••••••" required />
        <button className="w-full border rounded p-2 cursor-pointer hover:bg-black/10 border-white text-white" type="submit">
          Sign in with Email
        </button>
      </form>

      <div className="h-px bg-gray-200 mt-4" />

      {/* OAuth buttons (pass redirectTo so they land where you want) */}
      <form action={async () => { "use server"; await signIn("github", { redirectTo: to }); }}>
        <button className="w-full border rounded p-2 cursor-pointer hover:bg-black/10 border-white text-white">
          Continue with GitHub
        </button>
      </form>
      <form action={async () => { "use server"; await signIn("google", { redirectTo: to }); }}>
        <button className="w-full border rounded p-2 cursor-pointer hover:bg-black/10 border-white text-white">
          Continue with Google
        </button>
      </form>

      <p className="text-sm text-gray-500">
        New here? <Link className="underline" href="/sign-up">Create an account</Link>
      </p>
    </div>
  );
}
