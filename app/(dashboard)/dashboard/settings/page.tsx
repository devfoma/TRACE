"use client";

import { useRef, useState } from "react";
import { useSession } from "@/lib/session";
import { roleLabels } from "@/lib/session";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const { user, initials, avatar, setAvatar } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `${user.email}/avatar.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      const publicUrl = `${data.publicUrl}?t=${Date.now()}`;
      setAvatar(publicUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Upload failed. Check if 'avatars' bucket exists.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    setAvatar(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-white">Profile Settings</h1>
        <p className="mt-2 text-sm opacity-70">
          Manage your personal information, avatar, and notification preferences.
        </p>
      </div>

      <div className="glass-panel overflow-hidden rounded-2xl">
        {/* Avatar Section */}
        <div className="border-b border-white/10 p-8">
          <h2 className="mb-6 font-heading text-xl font-semibold text-white">Profile Picture</h2>
          
          <div className="flex items-center gap-8">
            <div 
              className="group flex h-32 w-32 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary-container)] ring-4 ring-[var(--color-primary)]/20 transition-opacity hover:opacity-80"
              onClick={() => fileInputRef.current?.click()}
              title="Click to upload new picture"
            >
              {avatar ? (
                <img src={avatar} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <span className="text-4xl font-bold text-[#1f3700]">{initials}</span>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="rounded-lg bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold tracking-wide text-[#1f3700] transition-colors hover:bg-[var(--color-primary)]/90 disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload new picture"}
                </button>
                {avatar && (
                  <button
                    onClick={handleRemove}
                    disabled={uploading}
                    className="rounded-lg border border-white/15 bg-transparent px-6 py-2.5 text-sm text-[#ffb4ab] transition-colors hover:bg-[#93000a]/20 hover:text-white disabled:opacity-50"
                  >
                    Remove
                  </button>
                )}
              </div>
              {error && (
                <p className="text-sm font-medium text-[#ffb4ab] mt-2">
                  {error}
                </p>
              )}
              <p className="text-xs opacity-60">
                JPG, GIF or PNG. 1MB max. We will crop the image to a circle.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Readonly Info Section */}
        <div className="p-8">
          <h2 className="mb-6 font-heading text-xl font-semibold text-white">Personal Information</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wide text-[var(--color-primary)]/70 uppercase">
                Full Name
              </label>
              <div className="w-full rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-white opacity-70">
                {user.name}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wide text-[var(--color-primary)]/70 uppercase">
                Email Address
              </label>
              <div className="w-full rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-white opacity-70">
                {user.email}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wide text-[var(--color-primary)]/70 uppercase">
                Role
              </label>
              <div className="w-full rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-white opacity-70">
                {roleLabels[user.role]}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wide text-[var(--color-primary)]/70 uppercase">
                Organisation
              </label>
              <div className="w-full rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-white opacity-70">
                {user.organisation}
              </div>
            </div>
          </div>
          <p className="mt-6 text-xs text-[#ffb4ab]">
            * Profile information is pulled from the Hyperledger identity service and cannot be changed here.
          </p>
        </div>
      </div>
    </div>
  );
}
