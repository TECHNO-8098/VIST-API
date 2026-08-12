export default function handler(req, res) {
  res.status(200).json({
    status: true,
    message: "API is online",
    time: new Date().toISOString()
  });
}
