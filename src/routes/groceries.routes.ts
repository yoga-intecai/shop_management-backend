import { Router } from "express";
import {
  getShopsByGroceryName,
  getAllMappingTable,
  assignGroceryToShop,
  createGrocery,
  getAllGroceries,
  getGroceryById,
  updateGroceryById,
  deleteGroceryById,
  updateGroceryPrice,
  removeGroceryFromShop,
  searchGroceryWithShops,
  assignGroceriesBulk,
  
  
} from "../controller/groceries.Controller";

// router.post("/", createGrocery);
// router.get("/", getAllGroceries);
// router.put("/:id",updateGroceryById);
// router.delete("/:id", deleteGroceryById);



// router.get("/mappings", getAllMappingTable);
// router.get("/shop/:name", getShopsByGroceryName);
// router.post("/assign", assignGroceryToShop);
// router.delete("/remove", removeGroceryFromShop);
// router.put("/update-price", updateGroceryPrice);
// router.get("/search", searchGroceryWithShops);
// router.post("/assign-bulk", assignGroceriesBulk);

// router.get("/:id", getGroceryById); 

const router = Router();

router.get("/mappings", getAllMappingTable);
router.get("/shop/:name", getShopsByGroceryName);
router.get("/search", searchGroceryWithShops);

router.post("/assign", assignGroceryToShop);
router.post("/assign-bulk", assignGroceriesBulk);
router.delete("/remove", removeGroceryFromShop);
router.put("/update-price", updateGroceryPrice);

router.get("/:id", getGroceryById);
router.put("/:id", updateGroceryById);
router.delete("/:id", deleteGroceryById);

router.get("/", getAllGroceries);
router.post("/", createGrocery);

export default router;