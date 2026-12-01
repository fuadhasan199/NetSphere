import { connectDB } from "@/lib/db";
import { Package } from "@/models/package.model";




export type PackageDTO ={
   id: string;
  name: string;
  type: "internet" | "tv";
  price: number;
  speed?: number;
  channels?: number;
  features: string[];
} 

export async function getPackageDTO(type?:string): Promise<PackageDTO[]> {
       await connectDB()  
         const filter: Record<string, unknown> = { isActive: true };
          if (type === "internet" || type === "tv") filter.type = type; 



     const docs = await Package.find(filter).sort({ price: 1 }).lean();
    return docs.map((d: any) => ({
    id: d._id.toString(),
    name: d.name,
    type: d.type,
    price: d.price,
    speed: d.speed,
    channels: d.channels,
    features: d.features ?? [],
  }));
}