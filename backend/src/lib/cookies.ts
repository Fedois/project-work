import type { Request, Response } from "express";

export const COOKIE_ACCESS_TOKEN = "sb_access_token";
export const COOKIE_REFRESH_TOKEN = "sb_refresh_token";
const SESSION_COOKIE_MAX_AGE_MS = 30 * 24 * 3600 * 1000; // 30 days

/**
 * Computes consistent cookie security flags.
 * Uses `SameSite=Lax` by default because production traffic is proxied first-party
 * through Netlify (`/api/*`), ensuring compatibility with Safari ITP and CSRF protection.
 */
function getCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: (isProd ? "none" : "lax") as "none" | "lax",
    path: "/",
  };
}

/**
 * Extracts the access token from the HttpOnly cookie or Authorization Bearer header.
 */
export function extractAccessToken(req: Request): string | undefined {
  const cookieToken = req.cookies?.[COOKIE_ACCESS_TOKEN];
  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return undefined;
}

/**
 * Persists both access and refresh tokens in HttpOnly cookies.
 * Both cookies share the 30-day lifetime so expired JWTs trigger transparent refresh.
 */
export function setAuthCookies(res: Response, session: { access_token: string; refresh_token?: string }) {
  const baseOptions = getCookieOptions();

  res.cookie(COOKIE_ACCESS_TOKEN, session.access_token, {
    ...baseOptions,
    maxAge: SESSION_COOKIE_MAX_AGE_MS,
  });

  if (session.refresh_token) {
    res.cookie(COOKIE_REFRESH_TOKEN, session.refresh_token, {
      ...baseOptions,
      maxAge: SESSION_COOKIE_MAX_AGE_MS,
    });
  }
}

/**
 * Clears authentication cookies matching the exact attributes used when setting them.
 */
export function clearAuthCookies(res: Response) {
  const baseOptions = getCookieOptions();
  res.clearCookie(COOKIE_ACCESS_TOKEN, baseOptions);
  res.clearCookie(COOKIE_REFRESH_TOKEN, baseOptions);
}
