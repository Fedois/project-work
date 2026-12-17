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

// Middleware that restricts route access to specific user roles (ADMIN can access any route).
function requireRoles(...allowedRoles: string[]) {
  return (_req: Request, res: Response, next: NextFunction) => {
    const user = res.locals.user;
    if (!user || !['ADMIN', ...allowedRoles].includes(user.role)) {
      res.status(403).json({ 
        status: "error", 
        message: `Accesso negato: richiesto ruolo ADMIN o ${allowedRoles.join(" o ")}` 
      });
      return;
    }
    next();
  };
}

// Middleware that verifies whether the user has the LIBRARIAN role. Must be used after `authenticate`.
export const requireLibrarian = requireRoles("LIBRARIAN");

// Middleware that verifies whether the user has the MEMBER role. Must be used after `authenticate`.
export const requireMember = requireRoles("MEMBER");
