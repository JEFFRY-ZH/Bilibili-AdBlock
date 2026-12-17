/**
 * Bilibili-AdBlock
 * Shared response filter for Quantumult X and ProjectClash Clash Client.
 * Scope: Bilibili feed ads and explicitly marked splash ads only.
 */

const requestUrl = ($request && $request.url) || "";

function isMarkedAd(item) {
  return Boolean(
    item &&
      typeof item === "object" &&
      (item.is_ad === true ||
        (item.ad_info && item.ad_info.is_ad === true))
  );
}

function isSplashAd(item) {
  return Boolean(
    isMarkedAd(item) ||
      (item && typeof item === "object" && isMarkedAd(item.splash_content))
  );
}

function removeFeedAds(body) {
  if (!body.data || !Array.isArray(body.data.items)) return 0;

  const observedAdGotos = new Set(["ad_av", "ad_inline_av"]);
  const originalLength = body.data.items.length;

  body.data.items = body.data.items.filter((item) => {
    if (!item || typeof item !== "object") return true;
    if (isMarkedAd(item)) return false;
    if (observedAdGotos.has(item.card_goto)) return false;
    return true;
  });

  return originalLength - body.data.items.length;
}

function removeMarkedSplashAds(body) {
  if (!body.data || typeof body.data !== "object") return 0;

  let removed = 0;

  if (Array.isArray(body.data.list)) {
    const originalLength = body.data.list.length;
    body.data.list = body.data.list.filter((item) => !isSplashAd(item));
    removed += originalLength - body.data.list.length;
  }

  if (Array.isArray(body.data.show)) {
    const originalLength = body.data.show.length;
    body.data.show = body.data.show.filter((item) => !isSplashAd(item));
    removed += originalLength - body.data.show.length;
  }

  // keep_ids is intentionally preserved: the available HAR evidence does not
  // establish a safe mapping from every cached ID to an ad item.
  return removed;
}

function removeSplashShowAd(body) {
  if (!body.data || typeof body.data !== "object") return 0;

  let removed = 0;

  if (Array.isArray(body.data.show)) {
    const originalLength = body.data.show.length;
    body.data.show = body.data.show.filter((item) => !isSplashAd(item));
    removed += originalLength - body.data.show.length;
  }

  if (isMarkedAd(body.data.splash_content)) {
    delete body.data.splash_content;
    removed += 1;
  }

  return removed;
}

try {
  const body = JSON.parse($response.body);
  let removed = 0;

  if (requestUrl.includes("/x/v2/feed/index")) {
    removed = removeFeedAds(body);
    console.log(`[Bilibili-AdBlock] feed ads removed: ${removed}`);
  } else if (requestUrl.includes("/x/v2/splash/show")) {
    removed = removeSplashShowAd(body);
    console.log(`[Bilibili-AdBlock] splash show ads removed: ${removed}`);
  } else if (requestUrl.includes("/x/v2/splash/list")) {
    removed = removeMarkedSplashAds(body);
    console.log(`[Bilibili-AdBlock] splash list ads removed: ${removed}`);
  }

  $done({ body: JSON.stringify(body) });
} catch (error) {
  console.log(`[Bilibili-AdBlock] response parse failed; original response kept: ${error}`);
  $done({});
}
