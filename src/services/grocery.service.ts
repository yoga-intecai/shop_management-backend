import { AppDataSource } from "../config/datasource";
import { Grocery } from "../entities/grocery";
import { ShopGrocery } from "../entities/shopGrocery";
import Shop from "../model/shop.model";
import mongoose from "mongoose";

export const getShopsByGroceryName = async (groceryName: string) => {
  try {
    const groceryRepo = AppDataSource.getRepository(Grocery);
    const grocery = await groceryRepo.findOneBy({ name: groceryName });

    if (!grocery) {
      return null;
    }

    const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);
    const mappings = await shopGroceryRepo.findBy({ groceryId: grocery.id });

    if (mappings.length === 0) {
      return [];
    }

    const shopIds = mappings
      .map(m => m.shopId)
      .filter(id => mongoose.Types.ObjectId.isValid(id));

    if (shopIds.length === 0) {
      return [];
    }

    const shops = await Shop.find({ _id: { $in: shopIds } });

    const result = shops.map((shop: any) => {
      const mapping = mappings.find(m => String(m.shopId) === String(shop._id));
      return {
        shopName: shop.name,
        location: shop.locationDetails,
        price: mapping?.price ?? null
      };
    });

    return result;
  } catch (error) {
    console.error("Error in getShopsByGroceryName:", error);
    throw error;
  }
};
export const updateGroceryById = async (id: number, name: string) => {
  const groceryRepo = AppDataSource.getRepository(Grocery);

  const grocery = await groceryRepo.findOneBy({ id });

  if (!grocery) {
    throw new Error("Grocery not found");
  }

  grocery.name = name;

  return await groceryRepo.save(grocery);
};

// export const deleteGroceryById = async (id: number) => {
//   const groceryRepo = AppDataSource.getRepository(Grocery);

//   const grocery = await groceryRepo.findOneBy({ id });

//   if (!grocery) {
//     throw new Error("Grocery not found");
//   }

//   await groceryRepo.remove(grocery);
// };

export const deleteGroceryById = async (id: number) => {
  const groceryRepo = AppDataSource.getRepository(Grocery);

  const grocery = await groceryRepo.findOneBy({ id });

  if (!grocery) {
    throw new Error("Grocery not found");
  }

  await groceryRepo.remove(grocery);

  return grocery;
};

export const assignGroceryToShop = async (shopId: string, groceryId: number, price: number) => {
  try {
    
    const shop = await Shop.findById(shopId);
    if (!shop) {
      throw new Error("Shop not found in MongoDB");
    }

    
    const groceryRepo = AppDataSource.getRepository(Grocery);
    const grocery = await groceryRepo.findOneBy({ id: groceryId });
    if (!grocery) {
      throw new Error("Grocery not found in PostgreSQL");
    }

    
    const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);
    let mapping = await shopGroceryRepo.findOneBy({ shopId, groceryId });

    if (mapping) {
      mapping.price = price;
      name: grocery.name; 
    } else {
      mapping = shopGroceryRepo.create({
        shopId,
        groceryId,
        price,
        name: grocery.name
      });
    }

    return await shopGroceryRepo.save(mapping);
  } catch (error) {
    console.error("Error in assignGroceryToShop:", error);
    throw error;
  }
};

export const removeGroceryFromShop = async (
  shopId: string,
  groceryId: number
) => {

  const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);

  const mapping = await shopGroceryRepo.findOneBy({ shopId, groceryId });

  if (!mapping) {
    throw new Error("Mapping not found");
  }

  await shopGroceryRepo.remove(mapping);

  return { message: "Grocery removed from shop successfully" };
};

export const updateGroceryPrice = async (
  shopId: string,
  groceryId: number,
  price: number
) => {

  const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);

  const mapping = await shopGroceryRepo.findOneBy({ shopId, groceryId });

  if (!mapping) {
    throw new Error("Mapping not found");
  }

  mapping.price = price;

  return await shopGroceryRepo.save(mapping);
};

export const searchGroceryWithShops = async (productName: string) => {
  try {
    
    const groceryRepo = AppDataSource.getRepository(Grocery);
    const grocery = await groceryRepo.findOneBy({ name: productName });

    if (!grocery) {
      throw new Error("Grocery not found");
    }

  
    const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);
    const mappings = await shopGroceryRepo.findBy({
      groceryId: grocery.id
    });

    if (mappings.length === 0) {
      return [];
    }

    
    const shopIds = mappings
      .map(m => m.shopId)
      .filter(id => mongoose.Types.ObjectId.isValid(id));

    if (shopIds.length === 0) {
      return [];
    }

    const shops = await Shop.find({
      _id: { $in: shopIds }
    });

    
    const response = mappings.map(mapping => {
      const shop = shops.find(
        s => s._id.toString() === mapping.shopId.toString()
      );

      return {
        productName: grocery.name,
        price: mapping.price,
        shopName: shop?.name ?? null,
        location: shop?.locationDetails ?? null
      };
    }); 

    return response;

  } catch (error) {
    console.error("Error in searchGroceryWithShops:", error);
    throw error;
  }
};

// export const assignAllGroceriesToShop = async (
//   shopId: string,
//   price: number
// ) => {
//   const groceryRepo = AppDataSource.getRepository(Grocery);
//   const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);


//   const shop = await Shop.findById(shopId);
//   if (!shop) {
//     throw new Error("Shop not found");
//   }


//   const groceries = await groceryRepo.find();

  
//   const mappings = groceries.map(grocery => {
//     return shopGroceryRepo.create({
//       shopId,
//       groceryId: grocery.id,
//       price,
//       name: grocery.name
//     });
//   });


//   return await shopGroceryRepo.save(mappings);
// };

export const assignGroceriesBulk = async (data: any[]) => {
  const shopGroceryRepo = AppDataSource.getRepository(ShopGrocery);
  const groceryRepo = AppDataSource.getRepository(Grocery);

  let mappings: ShopGrocery[] = [];

  for (const item of data) {
    const { shopId, groceryId, price } = item;

    // Check grocery exists
    const grocery = await groceryRepo.findOneBy({ id: groceryId });
    if (!grocery) {
      throw new Error(`Grocery with id ${groceryId} not found`);
    }

    const mapping = shopGroceryRepo.create({
      shopId,
      groceryId,
      price,
      name: grocery.name
    });

    mappings.push(mapping);
  }

  return await shopGroceryRepo.save(mappings);
};

export const getGroceryById =async(id:number)=>{
  const groceryRepo = AppDataSource.getRepository(Grocery);

  const grocery = await groceryRepo.findOneBy({id});

  if(!grocery){
    throw new Error("Grocery not found");
  }
  return grocery;
}
export const getAllMappingTable = async () => {
  const mappingRepo = AppDataSource.getRepository(ShopGrocery);

  const mappings = await mappingRepo.find();

  return mappings;
};



