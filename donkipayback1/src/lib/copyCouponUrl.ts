/**
 * Copy a URL in KakaoTalk in-app WebViews and regular browsers.
 * Tries the Clipboard API first, then a textarea + execCommand fallback.
 */
export async function copyCouponUrl(url: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      // KakaoTalk WebView and some mobile browsers reject the Clipboard API.
    }
  }

  return copyWithTextarea(url);
}

function copyWithTextarea(url: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = url;
  textarea.setAttribute("aria-hidden", "true");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.width = "1px";
  textarea.style.height = "1px";
  textarea.style.padding = "0";
  textarea.style.border = "none";
  textarea.style.outline = "none";
  textarea.style.boxShadow = "none";
  textarea.style.background = "transparent";
  textarea.style.opacity = "0";
  textarea.style.fontSize = "16px";
  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, url.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

export function isKakaoTalkBrowser(userAgent = navigator.userAgent): boolean {
  return /KAKAOTALK/i.test(userAgent);
}

export function kakaoExternalOpenUrl(url: string): string {
  return `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`;
}
