/**
 * Node modules
 */
import express from "express";
import cors from "cors";
import session from "express-session";
import helmet from "helmet";
import cookieParser from "cookie-parser";

/**
 * Custom modules
 */

/**
 * Routes
 */
import router from "@/routes";

/**
 * Config
 */
import { common } from "@/config";

/**
 * Initial express
 */
const app = express();

/**
 * Middlewares
 */
app.use(
  cors({
    origin: [common.CLIENT_URL],
    credentials: true,
  }),
  express.json(),
  helmet(),
  cookieParser(),
);

// Immediately Invoked Async Function to initialize the application
(async function (): Promise<void> {
  try {
    // Establish a connection to the MongoDB database

    // Register application routes under the root path
    app.use("/api/v1", router);

    // Centralized error handler. Any error thrown/forwarded from a route
    // (including rejected promises in async handlers) ends up here so we
    // return a consistent JSON response instead of leaking stack traces.
    app.use(
      (
        err: unknown,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction,
      ) => {
        console.error("Unhandled request error", err);

        if (res.headersSent) return;

        res.status(500).json({
          code: "ServerError",
          message: "An unexpected error occurred",
        });
      },
    );

    // Start server and listen on the configured port
    app.listen(() => {
      console.log(`server listening at http://localhost:${common.PORT}`);
    });
  } catch (err) {}
})();
