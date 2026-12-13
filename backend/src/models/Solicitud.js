import mongoose from 'mongoose';

const solicitudSchema = new mongoose.Schema(
    {
        titulo: { type: String, required: true, trim: true },
        solicitante: { type: String, required: true, trim: true },
        estado: { type: String, default: 'Pendiente' }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    }
);

export default mongoose.model('Solicitud', solicitudSchema);