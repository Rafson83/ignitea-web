import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { generateDeterministicBrief, type BriefInput } from "@/lib/brief-engine";
import { resolveLocale } from "@/lib/i18n";

export async function GET() {
  return NextResponse.json({
    aiAvailable: Boolean(process.env.GEMINI_API_KEY),
    model: "gemini-4-hydrogen",
  });
}

const LANGUAGE_NAME: Record<string, string> = {
  pl: "Polish",
  en: "English",
  de: "German",
  es: "Spanish",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BriefInput> & { enhanceWithAi?: boolean };
    const locale = resolveLocale(body.locale);

    const input: BriefInput = {
      locale,
      companyName: body.companyName ?? "",
      contactName: body.contactName ?? "",
      contactEmail: body.contactEmail ?? "",
      industry: body.industry ?? "b2b-services",
      teamSize: body.teamSize ?? "small",
      projectTypes: Array.isArray(body.projectTypes) ? body.projectTypes : [],
      aiFeatures: Array.isArray(body.aiFeatures) ? body.aiFeatures : [],
      goals: body.goals ?? "",
      timeline: body.timeline ?? "standard",
      budget: body.budget ?? "unsure",
      languagesCount: body.languagesCount ?? "1",
      existingUrl: body.existingUrl ?? "",
    };

    const baseBrief = generateDeterministicBrief(input);

    const apiKey = process.env.GEMINI_API_KEY;
    const shouldUseAi = Boolean(apiKey) && body.enhanceWithAi !== false;

    if (!shouldUseAi) {
      return NextResponse.json({
        brief: baseBrief,
        aiAvailable: Boolean(apiKey),
      });
    }

    try {
      const client = new GoogleGenAI({ apiKey });
      const targetLanguage = LANGUAGE_NAME[locale] ?? "English";

      const prompt = [
        `You are a Principal Digital & AI Strategist at Ignitea (ignitea.pl), a clean-tech agency building interactive web apps and practical AI automations for SMBs.`,
        `Write strictly in ${targetLanguage}. Respond ONLY with valid JSON (no markdown fences) matching this exact shape:`,
        `{"executiveSummary": "string (3-4 crisp executive sentences tailored to the company and goal)", "extraDeliverable": "string (1 highly specific tailored deliverable for this client)", "extraKpi": "string (1 tailored measurable business KPI)"}`,
        "",
        `Client context:`,
        `- Company: ${baseBrief.companyName}`,
        `- Industry: ${baseBrief.industryLabel}`,
        `- Team size: ${input.teamSize}`,
        `- Selected project tracks: ${input.projectTypes.join(", ") || "corporate-site"}`,
        `- Selected AI capabilities: ${input.aiFeatures.join(", ") || "none-yet"}`,
        `- Goals/challenge: ${input.goals || "Digital growth and modernization"}`,
        `- Existing URL: ${input.existingUrl || "None provided"}`,
        `- Indicative investment: ${baseBrief.investmentRange}, timeline: ${baseBrief.estimatedWeeks}`,
      ].join("\n");

      const interaction = await client.interactions.create({
        model: "gemini-4-hydrogen",
        input: prompt,
      });

      const rawText = interaction.output_text?.trim() ?? "";
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]) as {
          executiveSummary?: string;
          extraDeliverable?: string;
          extraKpi?: string;
        };

        const enhanced = {
          ...baseBrief,
          engine: "gemini-ai" as const,
          executiveSummary: parsed.executiveSummary?.trim() || baseBrief.executiveSummary,
          deliverables: parsed.extraDeliverable
            ? [parsed.extraDeliverable.trim(), ...baseBrief.deliverables]
            : baseBrief.deliverables,
          kpis: parsed.extraKpi ? [parsed.extraKpi.trim(), ...baseBrief.kpis] : baseBrief.kpis,
        };

        return NextResponse.json({
          brief: enhanced,
          aiAvailable: true,
        });
      }
    } catch (aiError) {
      console.warn("[Ignitea Advisor] Gemini fallback to smart engine:", aiError);
    }

    return NextResponse.json({
      brief: baseBrief,
      aiAvailable: Boolean(apiKey),
    });
  } catch {
    return NextResponse.json({ error: "Invalid brief request payload." }, { status: 400 });
  }
}
