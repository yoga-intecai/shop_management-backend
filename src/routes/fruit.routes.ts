import { Router } from "express";
import {
  createFruit,
  getAllFruits,
  getFruitByShopId,
  updateFruitById,
  deleteFruitById
} from "../controller/fruit.Controller";

const router = Router();
/**
 * @swagger
 *  tags:
 *    name: Fruits
 *    description: Fruit Management APIs
 */

/**
 * @swagger
 * /api/fruits:
 *   post:
 *     summary: Create a new fruit
 *     tags: [Fruits]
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
 *         description: Fruit created successfully
 */
router.post("/", createFruit);

/**
 * @swagger
 * /api/fruits:
 *   get:
 *     summary: Get all fruits
 *     tags: [Fruits]
 *     responses:
 *       200:
 *         description: Fruits fetched successfully
 */
router.get("/", getAllFruits);

/**
 * @swagger
 * /api/fruits/shop/{shopId}:
 *   get:
 *     summary: Get fruits by shopId
 *     tags: [Fruits]
 *     parameters:
 *       - in: path
 *         name: shopId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Fruits fetched successfully
 */
router.get("/shop/:shopId", getFruitByShopId);

/**
 * @swagger
 * /api/fruits/{id}:
 *   put:
 *     summary: Update fruit by ID
 *     tags: [Fruits]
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
 *         description: Fruit updated successfully
 *       400:
 *          description: Fruit not found
 */
router.put("/:id", updateFruitById);

/**
 * @swagger
 * /api/fruits/{id}:
 *   delete:
 *     summary: Delete fruit by ID
 *     tags: [Fruits]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Fruit deleted successfully
 *       400:
 *          description: Fruit not found
 */
router.delete("/:id", deleteFruitById);

export default router;