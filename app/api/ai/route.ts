import { NextRequest, NextResponse } from "next/server";

// AI Route — Gemini API Integration
// Provides: audition matching, reel scoring, headshot analysis, profile feedback

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json();

    const GEMINI_API_KEY = process.env.GOOGLE_AI_API_KEY;
    if (!GEMINI_API_KEY || GEMINI_API_KEY === "placeholder_gemini_key") {
      // Return structured mock response for demo
      return NextResponse.json(getMockResponse(type, data));
    }

    // Real Gemini API call
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: buildPrompt(type, data) }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("No response from Gemini");

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error("AI route error:", error);
    return NextResponse.json({ error: "AI service unavailable" }, { status: 500 });
  }
}

function buildPrompt(type: string, data: Record<string, unknown>): string {
  switch (type) {
    case "match_auditions":
      return `You are a casting AI. Given this talent profile: ${JSON.stringify(data.profile)}, 
      and these available auditions: ${JSON.stringify(data.auditions)}, 
      return a JSON array of top 5 matching audition IDs with match scores (0-100) and reasons.
      Format: [{"audition_id": "...", "score": 85, "reason": "..."}]`;

    case "score_reel":
      return `You are a professional casting director. Analyze this acting reel description: ${JSON.stringify(data)}.
      Return JSON: {"score": 0-100, "strengths": ["..."], "improvements": ["..."], "recommendation": "..."}`;

    case "analyze_headshot":
      return `You are a professional talent scout. Analyze this headshot description: ${JSON.stringify(data)}.
      Return JSON: {"score": 0-100, "professional_quality": true/false, "lighting": "...", "expression": "...", "suggestions": ["..."]}`;

    case "profile_feedback":
      return `Review this talent profile and provide actionable feedback: ${JSON.stringify(data)}.
      Return JSON: {"completeness_score": 0-100, "missing_items": ["..."], "recommendations": ["..."], "strengths": ["..."]}`;

    default:
      return `Analyze: ${JSON.stringify(data)}. Return JSON response.`;
  }
}

function getMockResponse(type: string, data: unknown) {
  switch (type) {
    case "match_auditions":
      return {
        matches: [
          { audition_id: "a1", score: 92, reason: "Excellent match for romantic drama based on your acting experience" },
          { audition_id: "a3", score: 87, reason: "Your profile aligns well with the brand's target demographic" },
        ],
      };

    case "score_reel":
      return {
        score: 78,
        strengths: ["Strong emotional range", "Natural dialogue delivery", "Good camera awareness"],
        improvements: ["Add more variety of genres", "Include wider shot for physicality", "Better audio quality"],
        recommendation: "This is a solid reel. Focus on adding a dramatic scene to strengthen it.",
      };

    case "analyze_headshot":
      return {
        score: 85,
        professional_quality: true,
        lighting: "Well-lit with soft natural light",
        expression: "Approachable and confident",
        suggestions: ["Try a slightly tighter crop", "Experiment with a more neutral background"],
      };

    case "profile_feedback":
      return {
        completeness_score: 72,
        missing_items: ["Portfolio video", "Height/weight measurements", "Language certifications"],
        recommendations: ["Add a 60-second intro video to get 5x more callbacks", "Connect your YouTube channel for reel streaming"],
        strengths: ["Strong bio", "Clear skills list", "Professional photo"],
      };

    default:
      return { message: "AI analysis complete", data };
  }
}
