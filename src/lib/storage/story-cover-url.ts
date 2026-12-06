type PublicUrlFactory = (imagePath: string) => string;

export function getStoryCoverPublicUrl(
  value: string | null,
  getPublicUrl: PublicUrlFactory,
): string | null {
  if (!value) return null;

  const storedValue = value.trim();
  if (!storedValue) return null;

  let imagePath = storedValue;
  if (/^https?:\/\//i.test(storedValue)) {
    const storedUrl = new URL(storedValue);
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl || storedUrl.origin !== new URL(supabaseUrl).origin) {
      return storedValue;
    }

    const objectPrefix = "/storage/v1/object/";
    const prefixIndex = storedUrl.pathname.indexOf(objectPrefix);
    if (prefixIndex < 0) return storedValue;

    const segments = storedUrl.pathname
      .slice(prefixIndex + objectPrefix.length)
      .split("/");
    if (segments[0] === "sign" || segments[0] === "authenticated") {
      return storedValue;
    }
    if (segments[0] === "public") segments.shift();
    if (segments.shift() !== "story-covers") return storedValue;

    imagePath = segments.map(decodeURIComponent).join("/");
  } else {
    imagePath = storedValue.replace(/^\/+/, "");
  }

  return imagePath ? getPublicUrl(imagePath) : storedValue;
}
