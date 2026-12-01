import { getPackageDTO } from "@/controllers/package.controller";


export async function GET(req:Request){
       const type = new URL(req.url).searchParams.get("type") ?? undefined; 
       return new Response(JSON.stringify(await getPackageDTO(type)))
}