import { media } from "./media";

// lets Cloudinary resize images for next/image
export default function cloudinaryLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return media(src, { width, quality: quality ?? "auto" });
}
