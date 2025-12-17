import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { logoutAction } from "@/app/actions/auth";
import AnnouncementsList from "./announcements-list";

export default async function DashboardPage() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Employee Portal</h1>
        <form action={logoutAction}>
          <button className="underline">Logout</button>
        </form>
      </div>

      <div className="border rounded-2xl p-4">
        <p className="text-sm text-gray-600">Login sebagai:</p>
        <p className="font-semibold">{user.email}</p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3">Announcements</h2>
        <Suspense fallback={<div className="text-gray-600">Loading announcements...</div>}>
          <AnnouncementsList />
        </Suspense>
      </section>
    </div>
  );
}
