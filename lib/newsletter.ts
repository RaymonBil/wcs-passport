import { site } from "@/data/site";

export async function post(data: Record<string, string>, expected: "solicitado" | "acceso") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(site.newsletter.endpoint, {
      method: "POST", keepalive: expected === "acceso", body: new URLSearchParams(data), signal: controller.signal,
      credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
    });
    return res.ok && (await res.json())?.[expected] === true;
  } catch { return false; }
  finally { clearTimeout(timer); }
}
