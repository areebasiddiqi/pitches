"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";

interface RegisterInterestButtonProps {
  pitchId: string;
  investorId: string;
  hasInterest: boolean;
}

export default function RegisterInterestButton({
  pitchId,
  investorId,
  hasInterest: initialHasInterest,
}: RegisterInterestButtonProps) {
  const router = useRouter();
  const supabase = createClient();
  const [hasInterest, setHasInterest] = useState(initialHasInterest);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegisterInterest = async () => {
    setLoading(true);
    setError(null);

    const { error: insertError } = await supabase.from("interests").insert({
      pitch_id: pitchId,
      investor_id: investorId,
      message: message || null,
      status: "pending",
    });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    setHasInterest(true);
    setLoading(false);
    router.refresh();
  };

  if (hasInterest) {
    return (
      <div className="flex items-center gap-2 text-green-600">
        <CheckCircle2 className="h-5 w-5" />
        <span className="font-medium">You've registered interest in this pitch</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">{error}</div>
      )}

      <div className="space-y-2">
        <Label htmlFor="message">Message (Optional)</Label>
        <Textarea
          id="message"
          placeholder="Tell the founder why you're interested..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </div>

      <Button onClick={handleRegisterInterest} disabled={loading} className="w-full">
        {loading ? "Registering..." : "Register Interest"}
      </Button>
    </div>
  );
}
