import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, MapPin, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default async function PitchesPage() {
  const supabase = await createServerSupabaseClient();

  const { data: pitches } = await supabase
    .from("pitches")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Lightbulb className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">PitchHub</span>
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse Pitches</h1>
          <p className="text-gray-600">
            Discover innovative startups looking for investment
          </p>
        </div>

        {!pitches || pitches.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No pitches yet</h3>
              <p className="text-gray-600">Check back soon for exciting opportunities</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pitches.map((pitch) => (
              <Link key={pitch.id} href={`/pitches/${pitch.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="h-16 w-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {pitch.company_name.charAt(0)}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{pitch.company_name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {pitch.tagline}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      {pitch.industry && (
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{pitch.industry}</span>
                        </div>
                      )}
                      {pitch.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{pitch.location}</span>
                        </div>
                      )}
                      {pitch.funding_goal && (
                        <div className="pt-2 border-t">
                          <span className="text-xs text-gray-500">Funding Goal</span>
                          <p className="font-semibold text-primary">
                            {formatCurrency(pitch.funding_goal)}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
