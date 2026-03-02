import { Router } from "express";
import { createShop, getAllShops, getShopById, updateShopById,deleteShopById } 
from "../controller/shop.Controller";

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Shops
 *   description: Shop Management APIs
 */

/**
 * @swagger
 * /api/shops:
 *   post:
 *     summary: Create a new shop
 *     tags: [Shops]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               locationDetails:
 *                 type: object
 *               phoneNumbers:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Shop created successfully
 */
router.post("/", createShop);
/**
 * @swagger
 * /api/shops:
 *   get:
 *     summary: Get all shops
 *     tags: [Shops]
 *     responses:
 *       200:
 *         description: Shops fetched successfully
 */

router.get("/", getAllShops);
/**
 * @swagger
 * /api/shops/{id}:
 *   get:
 *     summary: Get shop by ID
 *     tags: [Shops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB Shop ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shop fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Shop fetched successfully
 *               data:
 *                 _id: "65ab12c123456789"
 *                 name: "Fresh Mart"
 *                 locationDetails:
 *                   street: "Main Road"
 *                   city: "Chennai"
 *                   address: "No 10"
 *                 phoneNumbers:
 *                   - "9876543210"
 *       404:
 *         description: Shop not found
 */
router.get("/:id", getShopById);
/**
 * @swagger
 * /api/shops/{id}:
 *   put:
 *     summary: Update shop by ID
 *     tags: [Shops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               locationDetails:
 *                 type: object
 *               phoneNumbers:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Shop updated successfully
 *       404:
 *         description: Shop not found
 */

router.put("/:id",updateShopById);
/**
 * @swagger
 * /api/shops/{id}:
 *   delete:
 *     summary: Delete shop by ID
 *     tags: [Shops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shop deleted successfully
 *       404:
 *         description: Shop not found
 */

router.delete("/:id",deleteShopById);

export default router;
