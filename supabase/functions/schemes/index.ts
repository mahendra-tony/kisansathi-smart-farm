import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!);
    const { data: claims, error: authErr } = await sb.auth.getClaims(authHeader.replace("Bearer ", ""));
    if (authErr || !claims?.claims?.sub) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  } catch {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { profile, language } = await req.json();

    if (language !== undefined && typeof language !== "string") {
      return new Response(JSON.stringify({ error: "Invalid language" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!API_KEY) throw new Error("API key not configured");

    const langMap: Record<string, string> = { hi: "Hindi", kn: "Kannada", te: "Telugu", ta: "Tamil", ml: "Malayalam", en: "English" };
    const langName = langMap[language] || "English";

    const profileInfo = profile && typeof profile === "object"
      ? `Farmer: ${String(profile.name || "Farmer").slice(0, 100)}, State: ${String(profile.state || "India").slice(0, 100)}, Farm Size: ${String(profile.farmSize || "Unknown").slice(0, 50)} acres, Crops: ${String(profile.crops || "General").slice(0, 200)}`
      : "General Indian farmer";

    const prompt = `${profileInfo}\n\nList top 5 most relevant Indian government agricultural schemes for this farmer. Respond in valid JSON array:\n[{"name":"scheme name","benefit":"benefit description","eligibility":["point 1"],"how_to_apply":["step 1"],"website":"official URL"}]\nRespond in ${langName}.`;

    await new Promise(r => setTimeout(r, 1000));

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are an expert on Indian government agricultural schemes. Respond with valid JSON only." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!resp.ok) throw new Error(`AI API error: ${resp.status}`);
    const data = await resp.json();
    const text = data?.choices?.[0]?.message?.content || "";

    let result;
    try {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    } catch { result = []; }

    return new Response(JSON.stringify({ schemes: result }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("schemes error:", e);
    return new Response(JSON.stringify({ error: "Could not load schemes." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
