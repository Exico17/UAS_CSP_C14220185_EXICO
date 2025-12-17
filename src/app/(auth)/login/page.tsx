import Link from "next/link";
import { loginAction } from "@/app/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string; registered?: string }>;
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

  const registered = sp.registered === "1";

  return (
    <div className="max-w-md mx-auto mt-12 p-6 border rounded-2xl">
      <h1 className="text-2xl font-bold">Login</h1>

      {registered && (
        <p className="mt-3 text-green-700">Register berhasil. Silakan login.</p>
      )}
      {error && <p className="mt-3 text-red-600">{error}</p>}

      <form action={loginAction} className="mt-6 space-y-4">
        <input
          name="email"
          type="email"
          required
          className="w-full border p-2 rounded"
          placeholder="Email"
        />
        <input
          name="password"
          type="password"
          required
          className="w-full border p-2 rounded"
          placeholder="Password"
        />
        <button className="w-full bg-black text-white p-2 rounded">
          Masuk
        </button>
      </form>

      <p className="mt-4 text-sm">
        Belum punya akun?{" "}
        <Link className="underline" href="/register">
          Register
        </Link>
      </p>
    </div>
  );
}
