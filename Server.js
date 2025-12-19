import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ConnectDB from "./Config/db.js";

import Userroute from "./Routes/userRoute.js";
import Songroute from "./Routes/songRoute.js";
import PlaylistRoute from "./Routes/playlistRoute.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/", Userroute);
app.use("/", Songroute);
app.use("/", PlaylistRoute);

ConnectDB();

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
