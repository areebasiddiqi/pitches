"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Plus, LogOut, Eye, Edit, Trash2 } from "lucide-react";
import { Database } from "@/lib/supabase/database.types";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type Pitch = Database["public"]["Tables"]["pitches"]["Row"];

export default function FounderDashboard({ profile }: { profile: Profile }) {
  const router = useRouter();
  const supabase = createClient();
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPitches();
  }, []);

  const fetchPitches = async () => {
    const { data } = await supabase
      .from("pitches")
      .select("*")
      .eq("founder_id", profile.id)
      .order("created_at", { ascending: false });

    if (data) {
      setPitches(data);
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const handleDelete = async (pitchId: string) => {
    if (!confirm("Are you sure you want to delete this pitch?")) return;

    const { error } = await supabase.from("pitches").delete().eq("id", pitchId);

    if (!error) {
      setPitches(pitches.filter((p) => p.id !== pitchId));
    }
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Pitches</h1>
            <p className="text-gray-600">
              Manage your startup pitches and track investor interest
            </p>
          </div>
          <Link href="/pitches/create">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create New Pitch
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading your pitches...</p>
          </div>
        ) : pitches.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No pitches yet</h3>
              <p className="text-gray-600 mb-4">
                Create your first pitch to start connecting with investors
              </p>
              <Link href="/pitches/create">
                <Button>Create Your First Pitch</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pitches.map((pitch) => (
              <Card key={pitch.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {pitch.logo_url ? (
                        <div className="h-12 w-12 bg-purple-100 rounded-lg mb-3 flex items-center justify-center">
                          <span className="text-xl font-bold text-primary">
                            {pitch.company_name.charAt(0)}
                          </span>
                        </div>
                      ) : (
                        <div className="h-12 w-12 bg-purple-100 rounded-lg mb-3 flex items-center justify-center">
                          <span className="text-xl font-bold text-primary">
                            {pitch.company_name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <CardTitle className="text-xl">{pitch.company_name}</CardTitle>
                      <CardDescription className="line-clamp-2 mt-1">
                        {pitch.tagline}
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
                          pitch.status === "published"
                            ? "bg-green-100 text-green-700"
                            : pitch.status === "draft"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {pitch.status}
                      </span>
                    </div>
                    {pitch.industry && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Industry:</span>
                        <span className="font-medium">{pitch.industry}</span>
                      </div>
                    )}
                    <div className="flex gap-2 pt-2">
                      <Link href={`/pitches/${pitch.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full gap-1">
                          <Eye className="h-3 w-3" />
                          View
                        </Button>
                      </Link>
                      <Link href={`/pitches/${pitch.id}/edit`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full gap-1">
                          <Edit className="h-3 w-3" />
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(pitch.id)}
                        className="gap-1"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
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
