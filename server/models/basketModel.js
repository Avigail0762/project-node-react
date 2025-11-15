
const mongoose = require("mongoose")

const basketSchema = new mongoose.Schema({
    userId: {
        type: mongoose.ObjectId,
        ref: 'User'
    },
    productsList: [{
        productId: {
            type: mongoose.ObjectId,
            ref: 'Product'
        },
        quantity: {
            type: Number,
            default: 1
        }
    }]
}, {
    timestamps: true
})

module.exports = mongoose.model('Basket', basketSchema)