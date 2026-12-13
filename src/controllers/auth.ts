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

export const googleAuth = (req: Request, res: Response) => {
  const state = crypto.randomBytes(32).toString("hex");

  req.session.state = state;

  const authorizationUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: googleAuthCreds.SCOPES,
    include_granted_scopes: true,
    state,
  });
  res.redirect(authorizationUrl);
};

export const googleAuthCallback = async (req: Request, res: Response) => {
  const query = req.query;

  // Handle case when getting error from google consent screen
  if ("error" in query) return res.sendStatus(400);

  // Handle case when state isn't match
  if (query.state !== req.session.state) {
    return res
      .status(400)
      .send({ message: "State mismatch. Possible CSRF attack" });
  }

  // Exchange the authorization code and fetch the user's profile. Any
  // failure here (network error, invalid/expired code, revoked consent)
  // must be reported to the client instead of crashing the handler.
  let userInfo;
  try {
    // Create google auth token
    const { tokens: googleTokens } = await oauth2Client.getToken(
      query.code as string,
    );
    oauth2Client.setCredentials(googleTokens);

    // Initial google people api
    const peopleApi = google.people({
      version: "v1",
      auth: oauth2Client,
    });

    // Get user info from google
    ({ data: userInfo } = await peopleApi.people.get({
      resourceName: "people/me",
      personFields: "names,emailAddresses,photos",
    }));
  } catch (err) {
    console.log("Google OAuth flow failed", err);
    return res.sendStatus(502);
  }
  if (
    !userInfo ||
    !userInfo.names?.[0]?.givenName ||
    !userInfo.emailAddresses?.[0]?.value ||
    !userInfo.photos?.[0]?.url
  ) {
    console.error("Didn't get necessary user info from google");
    return res.sendStatus(500);
  }
  console.log(userInfo);
};
