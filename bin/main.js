"use strict";

const { App, StaticRouter } = require("subservience"),
      { createLiveReloadHandler } = require("lively-cli");

const app = new App(),
      staticRouter = new StaticRouter("."),
      liveReloadHandler = createLiveReloadHandler("./css/*.css");

app.get("/live-reload", liveReloadHandler);

app.use(staticRouter);

app.listen(8888);
