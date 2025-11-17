const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
title: { type: String},
description: { type: String },
price: { type: Number },
quantity: { type: Number, default: 0 },
unit: { type: String, default: 'kg' },
images: [String],
farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
location: { type: String },
createdAt: { type: Date, default: Date.now },
category: { type: String, enum: ['Grains', 'Vegetables', 'Fruits'], required: true } 

});
module.exports =  mongoose.models.Product||mongoose.model('Product', ProductSchema) ;