import mongoose from 'mongoose';

// Photos have their own collection, so loading the list of providers doesn't load every picture
const photoSchema = new mongoose.Schema({
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Provider',
        required: true,
        unique: true,
    },
    data: { type: Buffer, required: true },
});

export default mongoose.model('Photo', photoSchema);
