import express from "express";
import errorHandler from "./modules/errorHandler.mjs";
import snitch from "./modules/snitch.mjs";
import contentRouter from "./routes/contentAPI.mjs";
import userRouter from "./routes/usersAPI.mjs";
import securityAudit from "./modules/security.mjs";

const PORT = process.env.PORT || 8080;
const app = new express();
const serverSnitch = snitch(true);

app.use(serverSnitch);
app.use(express.static('public'))
app.user("/user", securityAudit, userRouter);
app.use("/content", contentRouter);

app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`)
})
