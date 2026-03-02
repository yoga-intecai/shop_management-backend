import express from "express";
import cors from "cors";
import shopRoutes from "./routes/shop.routes";
import fruitRoutes from "./routes/fruit.routes";
import vegetableRoutes from "./routes/vegetable.routes";

import swaggerUi from "swagger-ui-express";
import {swaggerSpec} from "./config/swagger";
import groceryRoutes from "./routes/groceries.routes";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/shops", shopRoutes);
app.use("/api/fruits", fruitRoutes);
app.use("/api/vegetables", vegetableRoutes);
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec));
app.use("/api/groceries", groceryRoutes);

app.get("/", (req, res) => {
  res.send("Shop Management API Running");
});

export default app; 
