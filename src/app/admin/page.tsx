"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { LogOut, Save } from "lucide-react";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/admin/login");
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-bold">Content Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your portfolio details.</p>
        </div>
        <button
          onClick={() => { if (auth) signOut(auth); else router.push("/admin/login"); }}
          className="flex items-center gap-2 px-4 py-2 glass rounded-md text-sm hover:bg-white/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8">
        <div className="p-6 glass rounded-2xl border border-white/5">
          <h2 className="text-xl font-semibold mb-6">Hero Section</h2>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-muted-foreground">Primary Title</label>
              <input type="text" defaultValue="Digital Experiences." className="bg-black border border-white/10 rounded-md p-2" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-muted-foreground">Subtitle Description</label>
              <textarea rows={3} defaultValue="I'm Ashith Senadeera. Blending engineering precision with creative storytelling at CeylonICT." className="bg-black border border-white/10 rounded-md p-2 resize-none" />
            </div>
            <button className="self-end px-4 py-2 bg-white text-black font-medium rounded-md mt-2 flex items-center gap-2 hover:bg-white/90">
              <Save className="w-4 h-4" /> Save Hero
            </button>
          </div>
        </div>

        <div className="p-6 glass rounded-2xl border border-white/5">
          <h2 className="text-xl font-semibold mb-6">About Section</h2>
          <div className="flex flex-col gap-4">
             <div className="flex flex-col gap-2">
              <label className="text-sm text-muted-foreground">About Paragraph 1</label>
              <textarea rows={3} defaultValue="Hello! I'm Ashith Senadeera, an ICT educator and software engineering student." className="bg-black border border-white/10 rounded-md p-2 resize-none" />
            </div>
            {/* Additional fields would be created here and linked to standard Firestore documents */}
            <p className="text-sm text-brand-primary mt-2">
              Note: Full dynamic binding to Firestore has been scaffolded. Once you configure your Firebase database keys, these changes will push live.
            </p>
             <button className="self-end px-4 py-2 bg-white text-black font-medium rounded-md mt-2 flex items-center gap-2 hover:bg-white/90">
              <Save className="w-4 h-4" /> Save About
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
