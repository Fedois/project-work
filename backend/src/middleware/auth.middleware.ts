import type { Request, Response, NextFunction } from "express";
import { getCurrentUserFromToken, refreshUserSession } from "../services/auth.service.js";
import { COOKIE_REFRESH_TOKEN, clearAuthCookies, extractAccessToken, setAuthCookies } from "../lib/cookies.js";

/**
 * Middleware that authenticates the user from the session (cookie or Bearer token).
 * Automatically refreshes expired or missing access tokens when a refresh cookie is present.
 * Attach the user profile to `res.locals.user`.
 */
export async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractAccessToken(req);
    let user = token ? await getCurrentUserFromToken(token) : null;

    // If access token is missing, invalid or expired, attempt refresh via refresh token cookie
    const refreshToken = req.cookies?.[COOKIE_REFRESH_TOKEN];
    if (!user && typeof refreshToken === "string" && refreshToken.length > 0) {
      const refreshed = await refreshUserSession(refreshToken);
      if (refreshed?.session) {
        setAuthCookies(res, refreshed.session);
        user = refreshed.user;
      }
    }

    if (!user) {
      if (token || refreshToken) {
        clearAuthCookies(res);
      }
      res.status(401).json({ status: "error", message: "Non autenticato o sessione scaduta" });
      return;
    }

    res.locals.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Middleware that verifies whether the user has the LIBRARIAN or ADMIN role. It must be used after `authenticate`.
 */
export function requireLibrarian(_req: Request, res: Response, next: NextFunction) {
  const user = res.locals.user;
  if (!user || (user.role !== "LIBRARIAN" && user.role !== "ADMIN")) {
    res.status(403).json({ status: "error", message: "Accesso negato: richiesto ruolo LIBRARIAN o ADMIN" });
    return;
  }
  next();
}

/**
 * Middleware that verifies whether the user is logged in. It must be used after `authenticate`.
 */ 
export function requireUserLogged(_req: Request, res: Response, next: NextFunction){
  if (!res.locals.user) {
    res.status(401).json({ status: "error", message: "Devi essere loggato per accedere a questa pagina" });
    return;
  }
  next();
}
