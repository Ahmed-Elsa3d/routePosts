import { useState } from "react";

export default function useTimeAgo(date) {
  const [newdate] = useState(date);
  const sec = Math.floor((Date.now() - new Date(newdate)) / 1000);
  const min = Math.floor(sec / 60);
  const h = Math.floor(min / 60);
  const d = Math.floor(h / 24);
  const w = Math.floor(d / 7);
  const m = Math.floor(w / 4);
  const y = Math.floor(m / 60);

  if (sec < 60) return "Just now";
  if (min < 60) return `${min}m`;
  if (h < 24) return `${h}h`;
  if (d < 7) return `${m}d`;
  if (d < 30) return `${w}w`;
  if (d < 365) return `${m}mo`;
  return `${y}y`;
}
