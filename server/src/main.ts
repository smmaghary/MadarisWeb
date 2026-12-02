import { createServer } from "node:https";

// Load environment variables from .env file
import "dotenv/config";

// Check database connection
// Note: This is optional and can be removed if the database connection
// is not required when starting the application
import "../database/checkConnection";

// Import the Express application from ./app
import app from "./app";

// HTTPS auto-signé si des certificats existent (comportement du v4.2)
import { CERTIFICATES_DIRECTORY, readHttpsCredentials } from "./lib/certs";

// Get the port from the environment variables
const port = process.env.APP_PORT;

const httpsCredentials = readHttpsCredentials();

if (httpsCredentials !== null) {
  createServer(httpsCredentials, app)
    .listen(port, () => {
      console.info(`HTTPS Server is listening on port ${port}`);
    })
    .on("error", (err: Error) => {
      console.error("Error:", err.message);
    });
} else {
  console.info(
    "No HTTPS certificates found (see `npm run certs` in ",
    CERTIFICATES_DIRECTORY,
    "): starting in HTTP. The camera (MADARIS-PHOTOS) then only works on localhost.",
  );

  app
    .listen(port, () => {
      console.info(`Server is listening on port ${port}`);
    })
    .on("error", (err: Error) => {
      console.error("Error:", err.message);
    });
}
