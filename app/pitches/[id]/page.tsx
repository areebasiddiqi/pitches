import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, MapPin, TrendingUp, Globe, ArrowLeft, Users, Calendar, DollarSign, FileText, Video, Download } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import RegisterInterestButton from "@/components/RegisterInterestButton";

export default async function PitchPage({ params }: { params: { id: string } }) {
  const supabase = await createServerSupabaseClient();

  const { data: pitch } = await supabase
    .from("pitches")
    .select("*, founder:profiles(*)")
    .eq("id", params.id)
    .single();

  if (!pitch) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  let hasInterest = false;

  if (user) {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    profile = profileData;

    if (profile?.role === "investor") {
      const { data: interestData } = await supabase
        .from("interests")
        .select("id")
        .eq("pitch_id", pitch.id)
        .eq("investor_id", user.id)
        .single();

      hasInterest = !!interestData;
    }
  }

  // Check if user can view this pitch
  const isPublished = pitch.status === "published";
  const isOwner = user?.id === pitch.founder_id;

  if (!isPublished && !isOwner) {
    redirect("/pitches");
  }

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
              <Link href="/login">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/pitches" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Pitches
        </Link>

        {/* Status Banner */}
        {!isPublished && isOwner && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              This pitch is in <strong>{pitch.status}</strong> status and is only visible to you.
            </p>
          </div>
        )}

        {/* Pitch Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="h-20 w-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {pitch.company_name.charAt(0)}
                  </span>
                </div>
                <CardTitle className="text-3xl mb-2">{pitch.company_name}</CardTitle>
                {pitch.tagline && (
                  <CardDescription className="text-lg">{pitch.tagline}</CardDescription>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {pitch.industry && (
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Industry</p>
                    <p className="font-medium">{pitch.industry}</p>
                  </div>
                </div>
              )}
              {pitch.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="font-medium">{pitch.location}</p>
                  </div>
                </div>
              )}
              {pitch.stage && (
                <div>
                  <p className="text-xs text-gray-500">Stage</p>
                  <p className="font-medium">{pitch.stage}</p>
                </div>
              )}
              {pitch.funding_goal && (
                <div>
                  <p className="text-xs text-gray-500">Funding Goal</p>
                  <p className="font-semibold text-primary text-lg">
                    {formatCurrency(pitch.funding_goal)}
                  </p>
                </div>
              )}
              {pitch.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Website</p>
                    <a
                      href={pitch.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {pitch.website}
                    </a>
                  </div>
                </div>
              )}
              {pitch.team_size && (
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Team Size</p>
                    <p className="font-medium">{pitch.team_size} people</p>
                  </div>
                </div>
              )}
              {pitch.founded_year && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Founded</p>
                    <p className="font-medium">{pitch.founded_year}</p>
                  </div>
                </div>
              )}
              {pitch.revenue && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Annual Revenue</p>
                    <p className="font-medium">{formatCurrency(pitch.revenue)}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-gray-700">{pitch.description}</p>
          </CardContent>
        </Card>

        {/* Video */}
        {pitch.video_url && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                Pitch Video
              </CardTitle>
            </CardHeader>
            <CardContent>
              <video
                controls
                className="w-full rounded-lg"
                src={pitch.video_url}
              >
                Your browser does not support the video tag.
              </video>
            </CardContent>
          </Card>
        )}

        {/* Documents */}
        {(pitch.pitch_deck_url || pitch.one_pager_url || pitch.business_plan_url) && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pitch.pitch_deck_url && (
                  <a
                    href={pitch.pitch_deck_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">Pitch Deck</p>
                        <p className="text-sm text-gray-500">View presentation</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-gray-400" />
                  </a>
                )}
                {pitch.one_pager_url && (
                  <a
                    href={pitch.one_pager_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">One Pager</p>
                        <p className="text-sm text-gray-500">Quick overview</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-gray-400" />
                  </a>
                )}
                {pitch.business_plan_url && (
                  <a
                    href={pitch.business_plan_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Business Plan</p>
                        <p className="text-sm text-gray-500">Detailed plan</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-gray-400" />
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Founder Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>The Founder</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-gray-600">
                  {pitch.founder.full_name?.charAt(0) || pitch.founder.email.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold">{pitch.founder.full_name || "Founder"}</p>
                {pitch.founder.company && (
                  <p className="text-sm text-gray-600">{pitch.founder.company}</p>
                )}
                {pitch.founder.location && (
                  <p className="text-sm text-gray-600">{pitch.founder.location}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Register Interest */}
        {profile?.role === "investor" && isPublished && (
          <Card>
            <CardHeader>
              <CardTitle>Interested in this opportunity?</CardTitle>
              <CardDescription>
                Register your interest to connect with the founder
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RegisterInterestButton
                pitchId={pitch.id}
                investorId={profile.id}
                hasInterest={hasInterest}
              />
            </CardContent>
          </Card>
        )}

        {!user && isPublished && (
          <Card>
            <CardContent className="py-6 text-center">
              <p className="text-gray-600 mb-4">
                Sign in as an investor to register your interest
              </p>
              <Link href="/login">
                <Button>Sign In</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
