
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getYoutubeThumbnail(url: string): string | null {
  if (!url) return null;
  let videoId;
  
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === 'youtu.be') {
      videoId = urlObj.pathname.slice(1);
    } else if (urlObj.hostname.includes('youtube.com')) {
      videoId = urlObj.searchParams.get('v');
    }
  } catch (error) {
     // Fallback for non-URL strings
    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    }
  }

  if (!videoId) return null;
  
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function getVideoThumbnail(url: string): string {
    if(url.includes('youtube.com') || url.includes('youtu.be')) {
        return getYoutubeThumbnail(url) || 'https://placehold.co/480x360.png';
    }
    // Placeholder for other video services like Vimeo
    return 'https://placehold.co/480x360.png';
}
