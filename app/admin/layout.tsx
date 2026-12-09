import { redirect } from "next/navigation";
import { createClient } from "@/lib/server/supabase";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("rol")
    .eq("id", user.id)
    .single();

  if (profileError || profile?.rol !== "admin") {
    if (profileError) console.error(profileError.message);
    redirect("/");
  }

  return <>{children}</>;
}
