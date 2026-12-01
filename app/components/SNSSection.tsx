import { SNS } from "./SNS";
import { getSnsUrls } from "@/app/lib/getSnsUrls";

export async function SNSSection() {
  const snsUrls = await getSnsUrls();

  return (
    <SNS
      instagramUrl={snsUrls.instagram}
      xUrl={snsUrls.x}
    />
  );
}