const gh = "https://github.com/Bengei153/";
export const products = [
  ["Ad Manager", "In development", "AI-assisted ad production on an ASP.NET Core 8 API.", "ad-manager-backend"],
  ["Visual Planner", "Product", "A canvas for mapping ideas, with AI help to organise them.", "VisualPlanner"],
  ["AI Workspace", "Web app", "A browser workspace for working with AI.", "AIWorkspace"],
  ["Benji Effects", "Early build", "Windows motion design app in C++.", "Benji-Effects"],
  ["LMoni", "Sandbox demo", "Student peer-lending API with a simulated ledger.", "BMONI"],
  ["Rayfort Investment", "Website", "Catalogue, academy, blog and admin CMS.", "rayfort-website"],
].map(([name, status, text, repo]) => ({ name, status, text, url: gh + repo, by: name.startsWith("Rayfort") ? "Built by Benjie Engine" : "Powered by Benjie Engine" }));
export const brief = { site: "https://ai-brief.space", instagram: "https://www.instagram.com/ai_brief.space", whatsapp: "https://whatsapp.com/channel/0029VbDR9KQKAwElgzarJZ1C" };
