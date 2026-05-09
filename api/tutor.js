export default async function handler(request, response) {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return response.status(405).json({ error: "Method not allowed" });
    }
  
    const { prompt = "", profile = {} } = request.body || {};
    const weakest = profile.weakestSkills?.[0]?.skill || "your weakest tracked skill";
    const target = profile.targetScore || 1450;
  
    return response.status(200).json({
      reply: `I can help with that. For a target score of ${target}, start by tightening ${weakest}. Your question was: "${String(prompt).slice(0, 180)}"
  
  MVP tutor move: identify the tested skill, solve slowly once, write the rule, then retry under time. Connect an AI API key later and this endpoint can return real model responses.`
    });
  }