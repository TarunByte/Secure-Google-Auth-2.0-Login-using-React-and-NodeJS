/**
 * Node modules
 */
import crypto from "crypto";
import { google } from "googleapis";

/**
 * Custom modules
 */
import { googleAuthCreds } from "@/config";
import { oauth2Client } from "@/libs/oauth2Client";

/**
 * Types
 */
import type { Request, Response } from "express";

export const googleAuth = async (req: Request, res: Response) => {
  const state = crypto.randomBytes(32).toString("hex");

  req.session.state = state;

  const authorizationUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: googleAuthCreds.SCROPES,
    include_granted_scopes: true,
    state,
  });
  res.redirect(authorizationUrl);
};
