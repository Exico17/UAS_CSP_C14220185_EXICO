import Link from "next/link";
import { registerAction } from "@/app/actions/auth";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const sp = searchParams ? await searchParams : {};
  let error: string | null = null;

  if (typeof sp.error === "string") {
    try {
      error = decodeURIComponent(sp.error);
    } catch {
      error = sp.error;
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 border rounded-2xl">
      <h1 className="text-2xl font-bold">Register</h1>
      {error && <p className="mt-3 text-red-600">{error}</p>}

      <form action={registerAction} className="mt-6 space-y-4">
        <input name="email" type="email" required className="w-full border p-2 rounded" placeholder="Email" />
        <input name="password" type="password" required minLength={6} className="w-full border p-2 rounded" placeholder="Password (min 6)" />
        <button className="w-full bg-black text-white p-2 rounded">Daftar</button>
      </form>

      <p className="mt-4 text-sm">
        Sudah punya akun? <Link className="underline" href="/login">Login</Link>
      </p>
    </div>
  );
}
