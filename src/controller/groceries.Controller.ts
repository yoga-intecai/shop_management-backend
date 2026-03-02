import { Request, Response } from "express";
import { AppDataSource } from "../config/datasource";
import { Grocery } from "../entities/grocery";
import * as GroceryService from "../services/grocery.service";

//for creating grocery in grocery table
export const createGrocery = async (req: Request, res: Response) => {
  try {
    const { name, type } = req.body;
    if (!name || !type) {
      return res.status(400).json({
        message: "Name and type are required"
      });
    }

    const groceryRepo = AppDataSource.getRepository(Grocery);
    const existingGrocery = await groceryRepo.findOne({
      where: { name }
    });
    if (existingGrocery) {
      return res.status(400).json({
        message: "Grocery already exists"
      });
    }
    const grocery = groceryRepo.create({
      name,
      type
    });
    const saved = await groceryRepo.save(grocery);
    return res.status(201).json({
      message: "Grocery created successfully",
      data: saved
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

//for getting all groceries from grocery table
export const getAllGroceries = async (req: Request, res: Response) => {
  try {
    const groceryRepo = AppDataSource.getRepository(Grocery);
    const groceries = await groceryRepo.find();
    return res.status(200).json({
      success: true,
      data: groceries
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}; 

//for getting a grocery by id from the grocery table
export const getGroceryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const grocery = await GroceryService.getGroceryById(Number(id));

    return res.status(200).json({
      data: grocery
    });

  } catch (error: any) {
    return res.status(404).json({
      message: error.message
    });
  }
};
//for updating a grocery by id in grocery table
export const updateGroceryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const result = await GroceryService.updateGroceryById(Number(id), name);

    return res.status(200).json({
      message: "Grocery updated successfully",
      data: result
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};

//for deleting a grocery by id from grocery table
export const deleteGroceryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await GroceryService.deleteGroceryById(Number(id));

    return res.status(200).json({
      message: "Grocery deleted successfully"
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};



//for getting shops that sells particular grocery by grocery name
export const getShopsByGroceryName = async (req: Request, res: Response) => {
  try {
    const { name } = req.params;
    const result = await GroceryService.getShopsByGroceryName(name as string);

    if (result === null) {
      return res.status(404).json({ message: "Grocery not found" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "No shops found for this grocery" });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//for getting all grocery-shop mapping with prices
export const getAllMappingTable = async (req: Request, res: Response) => {
  try {
    const mappings = await GroceryService.getAllMappingTable();

    return res.status(200).json({
      data: mappings
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};










export const assignGroceryToShop = async (req: Request, res: Response) => {
  try {
    const { shopId, groceryId, price } = req.body;

    if (!shopId || !groceryId || price === undefined) {
      return res.status(400).json({
        message: "shopId, groceryId, and price are required"
      });
    }

    const mapping = await GroceryService.assignGroceryToShop(shopId, groceryId, price);

    return res.status(200).json({
      message: "Grocery assigned to shop successfully",
      data: mapping
    });
  } catch (error: any) {
    console.error(error);
    if (error.message.includes("not found")) {
      return res.status(404).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const removeGroceryFromShop = async (req: Request, res: Response) => {
  try {
    const { shopId, groceryId } = req.body;

    if (!shopId || !groceryId) {
      return res.status(400).json({
        message: "shopId and groceryId are required"
      });
    }

    const result = await GroceryService.removeGroceryFromShop(
      shopId,
      Number(groceryId)
    );

    return res.status(200).json(result);

  } catch (error: any) {
    console.error(error);
    if (error.message.includes("not found")) {
      return res.status(404).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateGroceryPrice = async (req: Request, res: Response) => {
  try {
    const { shopId, groceryId, price } = req.body;

    if (!shopId || !groceryId || price === undefined) {
      return res.status(400).json({
        message: "shopId, groceryId and price are required"
      });
    }

    const result = await GroceryService.updateGroceryPrice(
      shopId,
      Number(groceryId),
      Number(price)
    );

    return res.status(200).json({
      message: "Price updated successfully",
      data: result
    });

  } catch (error: any) {
    console.error(error);
    if (error.message.includes("not found")) {
      return res.status(404).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const searchGroceryWithShops =async (req:Request, res:Response) =>{
  try{
    const {name} = req.query;
    if(!name){
    return res.status(400).json({
      message:"Grocery name is required"
    });
    }
    const result =await GroceryService.searchGroceryWithShops(name as string);
    if(result.length === 0){
      return res.status(404).json({
        message:"no shops found for this grocery"
      });

    }
    return res.status(200).json({
      success:true,
      data:result
    });
  }catch(error: any){
    console.error("Error in searchGroceryWithShops:",error);
    if(error.message.includes("not found")){
      return res.status(404).json({message:error.message});
    }
    return res.status(500).json({
      message: "Internal server error"
    });

  }
};
 export const assignGroceriesBulk = async (req: Request, res: Response) => {
  try {
    const data = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        message: "Request body must be an array"
      });
    }

    const result = await GroceryService.assignGroceriesBulk(data);

    return res.status(201).json({
      message: "grocery assignment successful",
      data: result
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};