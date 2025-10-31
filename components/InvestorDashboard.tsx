"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, LogOut, Eye, TrendingUp } from "lucide-react";
import { Database } from "@/lib/supabase/database.types";
import { formatDate } from "@/lib/utils";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type Interest = Database["public"]["Tables"]["interests"]["Row"];
type Pitch = Database["public"]["Tables"]["pitches"]["Row"];

interface InterestWithPitch extends Interest {
  pitch: Pitch;
}

export default function InvestorDashboard({ profile }: { profile: Profile }) {
  const router = useRouter();
  const supabase = createClient();
  const [interests, setInterests] = useState<InterestWithPitch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterests();
  }, []);

  const fetchInterests = async () => {
    const { data } = await supabase
      .from("interests")
      .select(`
        *,
        pitch:pitches(*)
      `)
      .eq("investor_id", profile.id)
      .order("created_at", { ascending: false });

    if (data) {
      setInterests(data as any);
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">PitchHub</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/pitches">
              <Button variant="outline" size="sm">
                Browse Pitches
              </Button>
            </Link>
            <span className="text-sm text-gray-600">
              Welcome, {profile.full_name || profile.email}
            </span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Interests</h1>
          <p className="text-gray-600">
            Track the pitches you've expressed interest in
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading your interests...</p>
          </div>
        ) : interests.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No interests yet</h3>
              <p className="text-gray-600 mb-4">
                Browse pitches and register your interest in promising startups
              </p>
              <Link href="/pitches">
                <Button>Browse Pitches</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {interests.map((interest) => (
              <Card key={interest.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="h-12 w-12 bg-purple-100 rounded-lg mb-3 flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">
                          {interest.pitch.company_name.charAt(0)}
                        </span>
                      </div>
                      <CardTitle className="text-xl">
                        {interest.pitch.company_name}
                      </CardTitle>
                      <CardDescription className="line-clamp-2 mt-1">
                        {interest.pitch.tagline}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Status:</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          interest.status === "accepted"
                            ? "bg-green-100 text-green-700"
                            : interest.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {interest.status}
                      </span>
                    </div>
                    {interest.pitch.industry && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Industry:</span>
                        <span className="font-medium">{interest.pitch.industry}</span>
                      </div>
                    )}
                    <div className="text-sm text-gray-600">
                      Registered: {formatDate(interest.created_at)}
                    </div>
                    <Link href={`/pitches/${interest.pitch.id}`} className="block pt-2">
                      <Button variant="outline" size="sm" className="w-full gap-1">
                        <Eye className="h-3 w-3" />
                        View Pitch
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
