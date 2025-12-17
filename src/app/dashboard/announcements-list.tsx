import { createClient } from "@/utils/supabase/server";

export default async function AnnouncementsList() {
  const supabase = await createClient();

  const { data: announcements, error } = await supabase
    .from("announcements")
    .select("id,title,content,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="text-red-600">Gagal load announcements: {error.message}</p>;
  }

  return (
    <div className="space-y-3">
      {announcements?.map((a) => (
        <div key={a.id} className="border rounded-xl p-4">
          <h3 className="font-semibold">{a.title}</h3>
          <p className="text-sm text-gray-700 mt-1">{a.content}</p>
          <p className="text-xs text-gray-500 mt-2">{new Date(a.created_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
