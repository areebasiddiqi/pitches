import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import FounderDashboard from "@/components/FounderDashboard";
import InvestorDashboard from "@/components/InvestorDashboard";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/login");
  }

  if (profile.role === "founder") {
    return <FounderDashboard profile={profile} />;
  } else {
    return <InvestorDashboard profile={profile} />;
  }
}
