"use client";

import { useEffect, useState } from "react";

import { SNS } from "./SNS";
import { getSnsUrls, type SnsUrls } from "@/app/lib/getSnsUrls";

export function SNSSection() {
  const [snsUrls, setSnsUrls] = useState<SnsUrls | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadSnsUrls() {
      const urls = await getSnsUrls();

      if (isMounted) {
        setSnsUrls(urls);
      }
    }

    void loadSnsUrls();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!snsUrls) return null;

  return (
    <SNS
      instagramUrl={snsUrls.instagram}
      xUrl={snsUrls.x}
    />
  );
}