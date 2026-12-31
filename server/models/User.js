import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        phone: { type: String, required: true, unique: true, trim: true },
        address: String,
        city: String,
        passwordHash: { type: String, required: true },
        role: { type: String, enum: ['customer', 'provider', 'admin'], default: 'customer' },
    },
    { timestamps: true },
);

export default mongoose.model('User', userSchema);
