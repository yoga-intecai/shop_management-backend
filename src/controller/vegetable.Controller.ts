import { Request, Response } from "express";
import { AppDataSource } from "../config/datasource";
import { Vegetables } from "../entities/vegetables";

const getVegetableRepo = () => AppDataSource.getRepository(Vegetables);


export const createVegetable = async (req: Request, res: Response) => {
  try {
    const { shopId, name, price } = req.body;

    if (!shopId || !name || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const vegetableRepository = getVegetableRepo();
    const vegetable = vegetableRepository.create({
      shopId,
      name,
      price,
    });

    await vegetableRepository.save(vegetable);

    return res.status(201).json({
      message: "Vegetable created successfully",
      data: vegetable,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

export const getAllVegetables = async (_: Request, res: Response) => {
  try {
    const vegetableRepository = getVegetableRepo();
    const vegetables = await vegetableRepository.find();

    return res.status(200).json({
      message: "Vegetables fetched successfully",
      data: vegetables,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

export const getVegetableById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const vegetableRepository = getVegetableRepo();

    const vegetable = await vegetableRepository.findOneBy({
      id: Number(id),
    });

    if (!vegetable) {
      return res.status(404).json({ message: "Vegetable not found" });
    }

    return res.status(200).json({
      message: "Vegetable fetched successfully",
      data: vegetable,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

export const getVegetableByShopId = async (req: Request, res: Response) => {
  try {
    const { shopId } = req.params;
    const vegetableRepository = getVegetableRepo();

    const vegetables = await vegetableRepository.find({
      where: { shopId: shopId as string },
    });

    return res.status(200).json({
      message: "Vegetables fetched successfully by shopId",
      count: vegetables.length,
      data: vegetables,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};
export const updateVegetableById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price } = req.body;
    const vegetableRepository = getVegetableRepo();

    const vegetable = await vegetableRepository.findOneBy({
      id: Number(id),
    });

    if (!vegetable) {
      return res.status(404).json({ message: "Vegetable not found" });
    }

    vegetable.name = name ?? vegetable.name;
    vegetable.price = price ?? vegetable.price;

    await vegetableRepository.save(vegetable);

    return res.status(200).json({
      message: "Vegetable updated successfully",
      data: vegetable,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};
export const deleteVegetableById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const vegetableRepository = getVegetableRepo();

    const vegetable = await vegetableRepository.findOneBy({
      id: Number(id),
    });

    if (!vegetable) {
      return res.status(404).json({ message: "Vegetable not found" });
    }

    await vegetableRepository.remove(vegetable);

    return res.status(200).json({
      message: "Vegetable deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};