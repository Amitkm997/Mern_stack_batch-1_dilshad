import express from 'express'
import { createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
    createBulkProduct,
    searchProducts,
    filterProducts,
    filterByPrice,
    updateAllProduct ,
    getPaginatedProducts,
    getProducts} from '../controllers/productController.js';
import { authentication,authorization } from '../middlewares/authMiddleware.js';
const router=express.Router();

router.post('/',authentication,authorization,createProduct)
router.get('/search',authentication,searchProducts)
router.get('/filter',authentication,filterProducts)
router.get('/',authentication,getProducts)
router.get('/filterByPrice',authentication,filterByPrice)
router.get('/page',authentication,getPaginatedProducts)
router.put('/updateMany',updateAllProduct)
router.get('/:id',getProductById)
router.put('/:id',authentication,authorization,updateProduct)
router.delete('/:id',authentication,authorization,deleteProduct)


//bulk product creatiion
router.post('/bulk',authentication,authorization,createBulkProduct)

export default router;