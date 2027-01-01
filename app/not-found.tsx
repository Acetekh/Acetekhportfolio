import type { Metadata } from "next";
import NotFound404 from "@/components/not-found/NotFound404";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return <NotFound404 />;
}
