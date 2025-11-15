const Basket = require("../models/basketModel")

const addProductToBasket = async (req, res) => {
    const { productId } = req.params
    const userId = req.user._id
    const arrProductsInBasket = await Basket.findOne({ userId: userId }, { products: 0 })
    //console.log(arrProductsInBasket);
    if (!arrProductsInBasket) {
        //תיצור מודל חדש
        await Basket.create({ userId: req.user._id, productsList: [{ productId, quantity: 1 }] })
        return res.send("product added/created succesfully")
    }
    
    let flag = false
    arrProductsInBasket.productsList.map((product) => {
        if (product.productId == productId) {
            product.quantity += 1
            flag = true
        }
    })

    if (!flag) {
        arrProductsInBasket.productsList.push({ productId: productId })
    }
    await arrProductsInBasket.save()
    res.send("product added succesfully")
}

// פונקציה שמביאה לכל לקוח את הסל שלו
const getBasket = async (req, res) => {
    const userId = req.user._id
    const arrProductsInBasket = await Basket.findOne({ userId: userId }, { products: 0 }).populate("productsList.productId")
    if (!arrProductsInBasket) {
        return res.json([])
    }
    res.json(arrProductsInBasket)
}

//פונקציה שמוחקת מוצר מהסל
const deleteProductFromBasket = async (req, res) => {
    const { productId } = req.params
    const userId = req.user._id
    const basket = await Basket.findOne({ userId: userId }, { product: 0 })
    if(!basket)
        return res.status(400).json({message: "there is no basket for that user"})
    const updatedProList = basket.productsList.filter((pro) => {
        return pro._id != productId
    })

    basket.productsList = updatedProList
    console.log( basket.productsList);
    await basket.save()
    res.json({message: "product delete successfully"})
}

module.exports = { addProductToBasket, getBasket, deleteProductFromBasket }