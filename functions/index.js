const path = require("path");
const functions = require("firebase-functions/v2/https");
const next = require("next");

const nextjsDist = path.join(__dirname, "..");

const nextjsServer = next({
  dev: false,
  dir: nextjsDist,
  conf: {
    distDir: ".next",
  },
});

const handle = nextjsServer.getRequestHandler();

exports.nextApp = functions.onRequest((req, res) => {
  req.headers["x-forwarded-host"] = req.headers["host"];
  return nextjsServer.prepare().then(() => handle(req, res));
});
