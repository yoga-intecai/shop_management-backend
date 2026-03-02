import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectMongo } from "./config/mongodb";
import { AppDataSource } from "./config/datasource";

const PORT = process.env.PORT || 5004;

const startServer = async () => {
  try {
    console.log("connecting to mongodb");
    await connectMongo();
    console.log("mongodb connected successfully");

    console.log("connecting to postgresql");
    await AppDataSource.initialize();
    console.log("postgres connected");

    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use. Please try a different port.`);
      } else {
        console.error("Server error:", err);
      }
    });

  } catch (error) {
    console.log("Server start error", error);
  }
};

startServer();
