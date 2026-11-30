export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const country = req.headers["x-vercel-ip-country"] || null;
  return res.status(200).json({
    region: country === "IN" ? "india" : "us",
    country
  });
}
