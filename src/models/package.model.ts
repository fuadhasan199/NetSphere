import { InferSchemaType, model, Model, models, Schema } from "mongoose";





const packageSchema = new Schema( 
      {

    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ["internet", "tv"], required: true, index: true },
    price: { type: Number, required: true, min: 0 }, 
    speed: Number,    
    channels: Number,  
    features: [String],
    isActive: { type: Boolean, default: true },
      },
       {timestamps:true} 

) 
export type IPackage=InferSchemaType<typeof packageSchema>

export const  Package =models.Package ||model("Package", packageSchema);