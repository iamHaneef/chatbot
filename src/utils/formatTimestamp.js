export function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
  
    const isToday =
      date.toDateString() === now.toDateString();
  
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
  
    const isYesterday =
      date.toDateString() === yesterday.toDateString();
  
    const time = date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  
    if (isToday) {
      return `Today • ${time}`;
    }
  
    if (isYesterday) {
      return `Yesterday • ${time}`;
    }
  
    return date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
    }) + ` • ${time}`;
  }