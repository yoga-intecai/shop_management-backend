import { Request, Response } from "express";
import Shop from "../model/shop.model"; 

export const createShop = async (req: Request, res: Response) => {
  try {
    const shop = await Shop.create(req.body);

    res.status(201).json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create shop",
      error,
    });
  }
};

export const getAllShops = async (_req: Request, res: Response) => {
  try {
    const shops = await Shop.find();

    res.status(200).json({
      success: true,
      count: shops.length,
      data: shops,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch shops",
      error,
    });
  }
};

export const getShopById = async (req: Request, res: Response) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    res.status(200).json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching shop",
      error,
    });
  }
};
export const updateShopById = async(req:Request, res:Response)=>{
  try{
    const {id}=req.params;
    const updatedShop=await Shop.findByIdAndUpdate(
      id,req.body,{new: true,runValidators: true}
    );
    if(!updatedShop){
      return res.status(404).json({
        success:false,
        message:"shop not found",
      });
    }
    return res.status(200).json({
      success:true,
      message:"updated successfully",
      data:updatedShop
    });

  }catch(error){
    return res.status(500).json({
      success:false,
      message:"failed to update shop",
      error,
    });
  }
};
export const deleteShopById = async(req:Request,res:Response)=>{
  try{
    const {id}=req.params;
    const deletedShop=await Shop.findByIdAndDelete(id);
    if(!deletedShop){
      return res.status(404).json({
        success:false,
        message:"Shop not found",

      });
    }

    return res.status(200).json({
      success:true,
      message:"Sucessfully Deleted",
      data:deletedShop
    });
  }catch(error){
     return res.status(500).json({
      success:false,
      message:"failed to delete the shop",
      error,
     });
  }
};

