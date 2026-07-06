// ✅ Get webhook URL from .env (or hardcode for local testing)
const WEBHOOK_URL = `${import.meta.env.VITE_API_URL}/chat`;

export const sendChatMessage = async (sessionId, message) => {
  const token = localStorage.getItem("token");

  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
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

export const loadConversation = async (sessionId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/conversation/${sessionId}`,
    {
      headers: {
        Authorization: token,
      },
    },
  );

  const data = await response.json();

  return data;
};

export const loadConversations = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/conversations`, {
    headers: {
      Authorization: token,
    },
  });

  const data = await response.json();

  return data;
};

export const deleteConversation = async (sessionId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/conversation/${sessionId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    },
  );

  const data = await response.json();

  return data;
};
