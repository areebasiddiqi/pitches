"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, File, X, CheckCircle2, Loader2 } from "lucide-react";

interface FileUploadProps {
  label: string;
  accept?: string;
  currentUrl?: string | null;
  onUploadComplete: (url: string) => void;
  userId: string;
  fileType: "logo" | "video" | "pitch_deck" | "one_pager" | "business_plan";
}

export default function FileUpload({
  label,
  accept = "*/*",
  currentUrl,
  onUploadComplete,
  userId,
  fileType,
}: FileUploadProps) {
  const supabase = createClient();
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(currentUrl || null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      setError(null);

      if (!event.target.files || event.target.files.length === 0) {
        return;
      }

      const file = event.target.files[0];

      // Validate file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        setError("File size must be less than 50MB");
        setUploading(false);
        return;
      }

      // Create unique file path
      const fileExt = file.name.split(".").pop();
      const fileName = `${userId}/${fileType}_${Date.now()}.${fileExt}`;

      // Upload file to Supabase Storage
      const { data, error: uploadError } = await supabase.storage
        .from("pitch-documents")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("pitch-documents").getPublicUrl(fileName);

      setUploadedUrl(publicUrl);
      onUploadComplete(publicUrl);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!uploadedUrl) return;

    try {
      // Extract file path from URL
      const urlParts = uploadedUrl.split("/pitch-documents/");
      if (urlParts.length > 1) {
        const filePath = urlParts[1];

        await supabase.storage.from("pitch-documents").remove([filePath]);
      }

      setUploadedUrl(null);
      onUploadComplete("");
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {uploadedUrl ? (
        <div className="flex items-center gap-2 p-3 border rounded-md bg-green-50">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-green-900">File uploaded</p>
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-green-700 hover:underline"
            >
              View file
            </a>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            disabled={uploading}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="relative">
          <Input
            type="file"
            accept={accept}
            onChange={handleFileUpload}
            disabled={uploading}
            className="cursor-pointer"
          />
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          )}
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <p className="text-xs text-gray-500">
        {fileType === "logo" && "Recommended: PNG or JPG, max 5MB"}
        {fileType === "video" && "Accepted: MP4, MOV, max 50MB"}
        {(fileType === "pitch_deck" ||
          fileType === "one_pager" ||
          fileType === "business_plan") &&
          "Accepted: PDF, max 50MB"}
      </p>
    </div>
  );
}
