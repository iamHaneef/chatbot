export const getSessionId = () => {
  const existingId = localStorage.getItem("chat_session_id");
  if (existingId) return existingId;
  const newId = crypto?.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
  localStorage.setItem("chat_session_id", newId);
  return newId;
};
