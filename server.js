import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";

mongoose
  .connect(config.mongoUri, {
    family: 4,
  })
  .then(() => {
    console.log("Connected to MongoDB database!");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info(`Server started on port ${config.port}.`);
});