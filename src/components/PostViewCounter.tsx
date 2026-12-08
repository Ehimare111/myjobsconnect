"use client";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/browser";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pingdom/i;

/** Counts one view of an article, once per browser session, skipping bots and the owner's own browser. */
export default function PostViewCounter({ postId }: { postId: string }) {
  useEffect(() => {
    try {
      if (localStorage.getItem("mjc-no-track") || navigator.webdriver || BOT.test(navigator.userAgent)) return;
      const key = `mjc-viewed-${postId}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch { return; }
    createClient().rpc("count_post_view", { p_post: postId }).then(({ error }) => { if (error) console.error("count_post_view:", error.message); });
  }, [postId]);
  return null;
}
