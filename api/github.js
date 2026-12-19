// Vercel Serverless Function: GET /api/github
// Busca os repositórios públicos mais recentes de Juliocesar1704 com cache na CDN da Vercel.

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const username = process.env.GITHUB_USERNAME || "Juliocesar1704";
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "jc-net-portfolio"
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  }

  try {
    const response = await fetch(
      "https://api.github.com/users/" + encodeURIComponent(username) + "/repos?sort=updated&per_page=12",
      { headers }
    );

    if (!response.ok) {
      return res.status(response.status).json({ repos: [] });
    }

    const raw = await response.json();
    const repos = (Array.isArray(raw) ? raw : [])
      .filter((repo) => !repo.fork && !repo.private)
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        description: repo.description || "Repositório público no GitHub.",
        url: repo.html_url,
        language: repo.language || "Código",
        stars: repo.stargazers_count || 0,
        updatedAt: repo.updated_at
      }));

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ repos });
  } catch (err) {
    console.error("GitHub feed error:", err);
    return res.status(502).json({ repos: [] });
  }
};
