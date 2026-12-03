import Product from "../model/productSchema.js"
import mongoose from 'mongoose'
export const createProduct = async (req, res) => {
   try {
      const product = await Product.create(req.body);
      res.status(201).json({
         message: "product added successfully",
         product: product
      })
   } catch (err) {
      res.status(500).json({
         message: "Internal Server Error",
         error: err
      })
   }
}

export const getProductById = async (req, res) => {
   try {

      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }

      const product = await Product.findById(req.params.id)

      return res.status(200).json({
         success: true,
         message: "Product Received successfully",
         product: product
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

export const updateProduct = async (req, res) => {
   try {
      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: product
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const deleteProduct = async (req, res) => {
   try {
      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }
      await Product.findByIdAndDelete(req.params.id, req.body, { new: true });
      res.status(200).json({
         success: true,
         message: "Product deleted successfully",
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const createBulkProduct = async (req, res) => {
   try {
      const products = await Product.insertMany(req.body);
      return res.status(201).json({
         success: true,
         message: "Products created successfully",
         products: products
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

//searching products by name
export const searchProducts = async (req, res) => {
   try {
      const { search } = req.query
      const products = await Product.find({
         name: {
            $regex: search || "",
            $options: "i"
         }
      }); // returns data in form of arrays of object //if no documenet found[]

      if (products.length == 0) {
         return res.status(404).json({
            success: false,
            message: "No products found"
         })
      }

      return res.status(200).json({
         success: true,
         message: "Products received successfully",
         numberOfProducts: products.length,
         products: products

      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


//filtering products by catagory
export const filterProducts = async (req, res) => {
   try {
      const { category } = req.query
      const products = await Product.find({
         category: {
            $regex: category,
            $options: "i"
         }
      })

      res.status(200).json({
         success: true,
         NumberOfProducts: products.length,
         message: "Products received successfully",
         products: products
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

//filter by price 
export const filterByPrice = async (req, res) => {
   try {
      const { minPrice, maxPrice } = req.query
      console.log(minPrice,maxPrice)

      const filter = {}

      if (minPrice !== undefined) {
         filter.price = {
            ...filter.price,
            $gte: Number(minPrice)
         }
      }

      if (maxPrice !== undefined) {
         filter.price = {
            ...filter.price,
            $lte: Number(maxPrice)
         }
      }

      const filteredProduct=await Product.find(filter)
      
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: filteredProduct
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const updateAllProduct = async (req, res) => {
   try {
       const result = await Product.updateMany(
      { price: { $type: "string" } },
      [{ $set: { price: { $toDouble: "$price" } } }],
      { updatePipeline: true }
    );
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: result
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}



