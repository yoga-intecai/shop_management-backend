import { Router } from "express";
import {
  createVegetable,
  getAllVegetables,
  getVegetableByShopId,
  updateVegetableById,
  deleteVegetableById
} from "../controller/vegetable.Controller";

const router = Router();


/**
 * @swagger 
 * /api/vegetables:
 *   post:
 *     summary: Create a new vegetable
 *     tags: [Vegetables]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - shopId
 *               - name
 *               - price
 *             properties:
 *               shopId:
 *                 type: integer
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Vegetable created successfully
 */
router.post("/", createVegetable);

/**
 * @swagger
 * /api/vegetables:
 *   get:
 *     summary: Get all vegetables
 *     tags: [Vegetables]
 *     responses:
 *       200:
 *         description: Vegetables fetched successfully
 */
router.get("/", getAllVegetables);

/**
 * @swagger
 * /api/vegetables/shop/{shopId}:
 *   get:
 *     summary: Get vegetables by shopId
 *     tags: [Vegetables]
 *     parameters:
 *       - in: path
 *         name: shopId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vegetables fetched successfully
 */
router.get("/shop/:shopId", getVegetableByShopId);

/**
 * @swagger
 * /api/vegetables/{id}:
 *   put:
 *     summary: Update vegetable by ID
 *     tags: [Vegetables]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Vegetable updated successfully
 *       400:
 *         description: Vegetable not found
 */
router.put("/:id", updateVegetableById);

/**
 * @swagger
 * /api/vegetables/{id}:
 *   delete:
 *     summary: Delete vegetable by ID
 *     tags: [Vegetables]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Vegetable deleted successfully
 *       400:
 *         description: Vegetable not found
 */
router.delete("/:id", deleteVegetableById);

export default router;