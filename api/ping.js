export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({
      status: false,
      message: "Please provide a URL"
    });
  }

  try {
    const target = new URL(url);

    if (!["http:", "https:"].includes(target.protocol)) {
      throw new Error("Only HTTP/HTTPS URLs are allowed");
    }

    const start = Date.now();

    const response = await fetch(target.href, {
      method: "GET",
      redirect: "follow"
    });

    const time = Date.now() - start;

    return res.status(200).json({
      status: true,
      url: target.href,
      website_status: response.ok,
      http_status: response.status,
      response_time_ms: time,
      checked_at: new Date().toISOString()
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: "Unable to reach website",
      error: error.message
    });
  }
}
