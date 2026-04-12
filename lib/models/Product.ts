import mongoose, { Schema, model, models } from 'mongoose';

const ProductSchema = new Schema(
    {
        id: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        description: { type: String, default: '' },
        image: { type: String, required: true },
        link: { type: String, default: '' },
        imagePublicId: { type: String, required: true },
        createdAt: { type: Date, default: () => new Date(), required: true }
    },
    {
        versionKey: false,
    }
);

const ProductModel = models.Product || model('Product', ProductSchema);

export default ProductModel;
