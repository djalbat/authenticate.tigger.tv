"use strict";

const { templateUtilities } = require("necessary"),
      { App, StaticRouter } = require("subservience"),
      { createLiveReloadHandler } = require("lively-cli");

const { parseFile } = templateUtilities;

const app = new App(),
      staticRouter = new StaticRouter("."),
      liveReloadHandler = createLiveReloadHandler("./css/*.css");

app.get("/", indexPageHandler);

app.get("/live-reload", liveReloadHandler);

app.use(staticRouter);

app.listen(8888);

function indexPageHandler(request, response) {
  const content = parseFile("./index.html");

  response.setHeader("content-type", "text/html");

  response.end(content);
}
