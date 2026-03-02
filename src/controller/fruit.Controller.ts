import { Request, Response } from "express";
import { AppDataSource } from "../config/datasource";
import { Fruits } from "../entities/fruits";

const getFruitRepo = () => AppDataSource.getRepository(Fruits);

export const createFruit = async (req: Request, res: Response) => {
    try {
        const fruitRepo = getFruitRepo();
        const fruit = fruitRepo.create(req.body);
        const savedFruit = await fruitRepo.save(fruit);

        return res.status(201).json({
            success: true,
            data: savedFruit,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "failed to created fruit",
        });
    }
};

export const getAllFruits = async (req: Request, res: Response) => {
    try {
        const fruitRepo = getFruitRepo();
        const fruits = await fruitRepo.find();
        return res.status(200).json({
            success: true,
            message: "get all the fruit details",
            data: fruits,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "failed to get all the fruits",
            error,
        });
    }
};

export const getFruitByShopId = async (req: Request, res: Response) => {
    try {
        const { shopId } = req.params;
        const fruitRepo = getFruitRepo();

        const fruits = await fruitRepo.find({
            where: { shopId: shopId as string },
        });

        return res.status(200).json({
            success: true,
            count: fruits.length,
            data: fruits,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "failed to get the fruits by shopId",
        });
    }
};

export const updateFruitById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const fruitRepo = getFruitRepo();

        const fruit = await fruitRepo.findOne({
            where: { id: Number(id) },
        });

        if (!fruit) {
            return res.status(404).json({
                success: false,
                message: "Fruit Not Found",
            });
        }

        fruitRepo.merge(fruit, req.body);

        const updatedFruit = await fruitRepo.save(fruit);

        return res.status(200).json({
            success: true,
            message: "Successfully updated",
            data: updatedFruit,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "failed to update fruit",
        });
    }
};

export const deleteFruitById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const fruitRepo = getFruitRepo();

        const fruit = await fruitRepo.findOne({
            where: { id: Number(id) },
        });

        if (!fruit) {
            return res.status(404).json({
                success: false,
                message: "Fruit not found",
            });
        }

        await fruitRepo.remove(fruit);

        return res.status(200).json({
            success: true,
            message: "Fruit deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete fruit",
        });
    }
};