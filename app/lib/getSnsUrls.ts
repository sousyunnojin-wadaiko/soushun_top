import "server-only";

export type SnsUrls = {
  instagram: string;
  x: string;
};

const CACHE_DURATION = 300;
const FETCH_TIMEOUT = 5000;

export const DEFAULT_SNS_URLS: SnsUrls = {
  instagram:
    "https://www.instagram.com/p/Da2lGOslFMH/?hl=ja&img_index=1",
  x:
    "https://x.com/sousyunnojin/status/2080848444797878449",
};

/**
 * Instagramの投稿URLかを確認する
 */
function isValidInstagramUrl(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      ["www.instagram.com", "instagram.com"].includes(url.hostname) &&
      (url.pathname.startsWith("/p/") ||
        url.pathname.startsWith("/reel/") ||
        url.pathname.startsWith("/tv/"))
    );
  } catch {
    return false;
  }
}

/**
 * Xの投稿URLかを確認する
 */
function isValidXUrl(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      ["x.com", "www.x.com", "twitter.com", "www.twitter.com"].includes(
        url.hostname
      ) &&
      url.pathname.includes("/status/")
    );
  } catch {
    return false;
  }
}

/**
 * GASからInstagramとXの投稿URLを取得する
 *
 * 取得結果はNext.jsのData Cacheで管理する。
 * 通信失敗時にはデフォルトURLを使用する。
 */
export async function getSnsUrls(): Promise<SnsUrls> {
  const gasUrl = process.env.GAS_URL;

  if (!gasUrl) {
    console.warn("GAS_URLが設定されていません。");
    return DEFAULT_SNS_URLS;
  }

  try {
    const response = await fetch(gasUrl, {
      method: "GET",
      next: {
        revalidate: CACHE_DURATION,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT),
    });

    if (!response.ok) {
      throw new Error(`GAS request failed: ${response.status}`);
    }

    const data: unknown = await response.json();

    if (
      typeof data !== "object" ||
      data === null ||
      !("instagram" in data) ||
      !("x" in data)
    ) {
      throw new Error("GASから取得したデータの形式が正しくありません。");
    }

    const result = data as {
      instagram: unknown;
      x: unknown;
    };

    return {
      instagram: isValidInstagramUrl(result.instagram)
        ? result.instagram
        : DEFAULT_SNS_URLS.instagram,

      x: isValidXUrl(result.x)
        ? result.x
        : DEFAULT_SNS_URLS.x,
    };
  } catch (error) {
    console.error("SNS URLの取得に失敗しました。", error);

    return DEFAULT_SNS_URLS;
  }
}