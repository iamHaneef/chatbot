// ✅ Get webhook URL from .env (or hardcode for local testing)
const WEBHOOK_URL = "http://localhost:5678/webhook/n8n";

export const sendChatMessage = async (sessionId, message) => {
  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      session_id: sessionId,
      message: message,
    }),
  });

  console.log("Status:", response.status);
  console.log("OK:", response.ok);

  const data = await response.json();
  return data;
};
