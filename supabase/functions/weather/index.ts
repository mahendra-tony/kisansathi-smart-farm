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
    const { lat, lon, language } = await req.json();

    if (typeof lat !== "number" || typeof lon !== "number" || !isFinite(lat) || !isFinite(lon)
      || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return new Response(JSON.stringify({ error: "Invalid coordinates" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (language !== undefined && typeof language !== "string") {
      return new Response(JSON.stringify({ error: "Invalid language" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const OPENWEATHER_KEY = Deno.env.get("OPENWEATHER_KEY");
    const API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!OPENWEATHER_KEY) throw new Error("Weather service not configured");

    const weatherResp = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(String(lat))}&lon=${encodeURIComponent(String(lon))}&appid=${OPENWEATHER_KEY}&units=metric`);
    if (!weatherResp.ok) throw new Error("Weather service unavailable");

    const weather = await weatherResp.json();
    const result: any = {
      temp: Math.round(weather.main?.temp),
      feels_like: Math.round(weather.main?.feels_like),
      humidity: weather.main?.humidity,
      wind_speed: weather.wind?.speed,
      description: weather.weather?.[0]?.description,
      icon: weather.weather?.[0]?.icon,
      city: weather.name,
      rain: weather.rain?.["1h"] || weather.rain?.["3h"] || 0,
      clouds: weather.clouds?.all || 0,
    };

    if (API_KEY) {
      try {
        const langMap: Record<string, string> = { hi: "Hindi", kn: "Kannada", te: "Telugu", ta: "Tamil", ml: "Malayalam", en: "English" };
        const langName = langMap[language] || "English";
        await new Promise(r => setTimeout(r, 1000));
        const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash",
            messages: [
              { role: "system", content: "You are a practical Indian farming weather advisor. Give short actionable tips." },
              { role: "user", content: `Current weather: ${result.temp}°C, humidity ${result.humidity}%, wind ${result.wind_speed} m/s, ${result.description}. Give ONE specific practical farming advice for Indian farmers today. Keep it under 2 sentences. Respond in ${langName}.` },
            ],
          }),
        });
        if (aiResp.ok) {
          const data = await aiResp.json();
          const tip = data?.choices?.[0]?.message?.content;
          if (tip) result.farming_tip = tip;
        } else {
          console.error("AI error:", aiResp.status);
        }
      } catch (e) { console.error("AI tip error:", e); }
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("weather error:", e);
    return new Response(JSON.stringify({ error: "Could not load weather. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
