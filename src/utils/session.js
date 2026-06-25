const generateSessionId = () => {
  return crypto?.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
};

//for first UUID creation
export const getSessionId = () => {
  const existingId = localStorage.getItem("chat_session_id");

  if (existingId) return existingId;

  const newId = generateSessionId();
  localStorage.setItem("chat_session_id", newId);

  return newId;
};

//for new chat arrive -> new UUID creation to replace the old one
export const createNewSession = () => {
  const newId = generateSessionId();
  localStorage.setItem("chat_session_id", newId);

  return newId;
};
