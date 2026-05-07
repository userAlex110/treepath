export async function analyzeTreePathWithAI(payload) {
  const configuredEndpoint = import.meta.env.VITE_TREEPATH_AI_ENDPOINT;
  if (import.meta.env.DEV && !configuredEndpoint) {
    throw new Error("当前 Vite 开发服务没有后端 API。请使用 npx vercel dev，或配置 VITE_TREEPATH_AI_ENDPOINT。");
  }

  const endpoint = configuredEndpoint || "/api/treepath/analyze";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "AI API 调用失败");
  }

  return data;
}
