import type { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service.js";
import { clearAuthCookies, extractAccessToken, setAuthCookies, } from "../lib/cookies.js";

export async function register(req: Request, res: Response) {
  try {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
      res.status(400).json({ status: "error", message: "Tutti i campi (nome, cognome, email, password) sono obbligatori" });
      return;
    }

    if (typeof password !== "string" || password.length < 6) {
      res.status(400).json({ status: "error", message: "La password deve contenere almeno 6 caratteri" });
      return;
    }

    const result = await authService.registerUser({
      email,
      password,
      firstName,
      lastName,
    });

    if (result.session) {
      setAuthCookies(res, result.session);
    }

    res.status(201).json({ status: "ok", user: result.user, confirmationRequired: result.confirmationRequired });
  } catch (error: any) {
    res.status(400).json({ status: "error", message: error?.message || "Errore durante la registrazione" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: "error", message: "Email e password sono obbligatorie" });
      return;
    }

    const result = await authService.loginUser({ email, password });

    if (result.session) {
      setAuthCookies(res, result.session);
    }

    res.json({ status: "ok", user: result.user, session: result.session });
  } catch (error: any) {
    res.status(401).json({ status: "error", message: error?.message || "Credenziali non valide"});
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractAccessToken(req);
    await authService.logoutUser(token);
    clearAuthCookies(res);

    res.json({ status: "ok", message: "Logout effettuato con successo" });
  } catch (error) {
    next(error);
  }
}

export async function getMe(_req: Request, res: Response) {
  res.json({ status: "ok", user: res.locals.user });
}
