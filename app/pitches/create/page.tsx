"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, ArrowLeft } from "lucide-react";
import FileUpload from "@/components/FileUpload";

export default function CreatePitchPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    company_name: "",
    tagline: "",
    description: "",
    industry: "",
    stage: "",
    funding_goal: "",
    location: "",
    website: "",
    status: "draft" as "draft" | "published",
    logo_url: "",
    video_url: "",
    pitch_deck_url: "",
    one_pager_url: "",
    business_plan_url: "",
    team_size: "",
    founded_year: "",
    revenue: "",
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "founder") {
      router.push("/dashboard");
      return;
    }

    setUserId(user.id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    setLoading(true);
    setError(null);

    const { data, error: insertError } = await supabase
      .from("pitches")
      .insert({
        founder_id: userId,
        company_name: formData.company_name,
        tagline: formData.tagline || null,
        description: formData.description,
        industry: formData.industry || null,
        stage: formData.stage || null,
        funding_goal: formData.funding_goal ? parseFloat(formData.funding_goal) : null,
        location: formData.location || null,
        website: formData.website || null,
        status: formData.status,
        logo_url: formData.logo_url || null,
        video_url: formData.video_url || null,
        pitch_deck_url: formData.pitch_deck_url || null,
        one_pager_url: formData.one_pager_url || null,
        business_plan_url: formData.business_plan_url || null,
        team_size: formData.team_size ? parseInt(formData.team_size) : null,
        founded_year: formData.founded_year ? parseInt(formData.founded_year) : null,
        revenue: formData.revenue ? parseFloat(formData.revenue) : null,
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    router.push(`/pitches/${data.id}`);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (!userId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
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
          <Link href="/dashboard">
            <Button variant="outline">Dashboard</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create New Pitch</CardTitle>
            <CardDescription>
              Share your startup vision with potential investors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="company_name">
                  Company Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="company_name"
                  value={formData.company_name}
                  onChange={(e) => handleChange("company_name", e.target.value)}
                  required
                  placeholder="Acme Inc."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={formData.tagline}
                  onChange={(e) => handleChange("tagline", e.target.value)}
                  placeholder="A brief, catchy description of your company"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  required
                  rows={6}
                  placeholder="Tell investors about your company, the problem you're solving, your solution, and your traction..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Input
                    id="industry"
                    value={formData.industry}
                    onChange={(e) => handleChange("industry", e.target.value)}
                    placeholder="e.g., FinTech, HealthTech"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stage">Stage</Label>
                  <Select
                    value={formData.stage}
                    onValueChange={(value) => handleChange("stage", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Idea">Idea</SelectItem>
                      <SelectItem value="MVP">MVP</SelectItem>
                      <SelectItem value="Early Stage">Early Stage</SelectItem>
                      <SelectItem value="Growth">Growth</SelectItem>
                      <SelectItem value="Scale">Scale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="funding_goal">Funding Goal ($)</Label>
                  <Input
                    id="funding_goal"
                    type="number"
                    value={formData.funding_goal}
                    onChange={(e) => handleChange("funding_goal", e.target.value)}
                    placeholder="500000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    placeholder="San Francisco, CA"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                  placeholder="https://example.com"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="team_size">Team Size</Label>
                  <Input
                    id="team_size"
                    type="number"
                    value={formData.team_size}
                    onChange={(e) => handleChange("team_size", e.target.value)}
                    placeholder="5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="founded_year">Founded Year</Label>
                  <Input
                    id="founded_year"
                    type="number"
                    value={formData.founded_year}
                    onChange={(e) => handleChange("founded_year", e.target.value)}
                    placeholder="2024"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="revenue">Annual Revenue ($)</Label>
                  <Input
                    id="revenue"
                    type="number"
                    value={formData.revenue}
                    onChange={(e) => handleChange("revenue", e.target.value)}
                    placeholder="100000"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Media & Documents</h3>
                <div className="space-y-4">
                  {userId && (
                    <>
                      <FileUpload
                        label="Company Logo"
                        accept="image/*"
                        currentUrl={formData.logo_url}
                        onUploadComplete={(url) => handleChange("logo_url", url)}
                        userId={userId}
                        fileType="logo"
                      />

                      <FileUpload
                        label="Pitch Video"
                        accept="video/*"
                        currentUrl={formData.video_url}
                        onUploadComplete={(url) => handleChange("video_url", url)}
                        userId={userId}
                        fileType="video"
                      />

                      <FileUpload
                        label="Pitch Deck (PDF)"
                        accept=".pdf"
                        currentUrl={formData.pitch_deck_url}
                        onUploadComplete={(url) => handleChange("pitch_deck_url", url)}
                        userId={userId}
                        fileType="pitch_deck"
                      />

                      <FileUpload
                        label="One Pager (PDF)"
                        accept=".pdf"
                        currentUrl={formData.one_pager_url}
                        onUploadComplete={(url) => handleChange("one_pager_url", url)}
                        userId={userId}
                        fileType="one_pager"
                      />

                      <FileUpload
                        label="Business Plan (PDF)"
                        accept=".pdf"
                        currentUrl={formData.business_plan_url}
                        onUploadComplete={(url) => handleChange("business_plan_url", url)}
                        userId={userId}
                        fileType="business_plan"
                      />
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: "draft" | "published") =>
                    handleChange("status", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft (Only visible to you)</SelectItem>
                    <SelectItem value="published">
                      Published (Visible to investors)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? "Creating..." : "Create Pitch"}
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
