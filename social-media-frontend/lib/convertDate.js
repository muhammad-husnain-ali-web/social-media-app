export function formatRelativeTime(dateString) {
  const postDate = new Date(dateString);
  const now = new Date();

  const diffInSeconds = Math.floor((now - postDate) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s ago`; // seconds
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`; // minutes
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`; // hours
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays <= 6) return `${diffInDays}d ago`; // days
  // more than 6 days, show formatted date
  return postDate.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
