import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { trackingQuerySchema } from "@/lib/validation";
import { normalizeIdentifier } from "@/lib/tracking";
import { rateLimit } from "@/lib/rate-limit";
import { apiError } from "@/lib/api";
export async function GET(req:NextRequest){
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]||"local";if(!rateLimit(`track:${ip}`,30))return NextResponse.json({error:"Too many searches. Please wait a minute."},{status:429});
 const parsed=trackingQuerySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));if(!parsed.success)return NextResponse.json({error:"Invalid tracking search"},{status:400});
 const value=normalizeIdentifier(parsed.data.value);const where=parsed.data.mode==="tracking"?{trackingNumber:value}:parsed.data.mode==="waybill"?{waybillNumber:value}:{manifestNumber:value};
 try{const shipment=await db.shipment.findFirst({where,include:{events:{orderBy:{eventTime:"desc"}},proofOfDelivery:true}});if(!shipment||shipment.currentStatus==="DRAFT")return NextResponse.json({error:"Shipment not found"},{status:404});
 const proof=shipment.proofOfDelivery?.approvedForPublicDisplay?{fileUrl:`/api/proof/${shipment.proofOfDelivery.id}`,deliveredAt:shipment.proofOfDelivery.deliveredAt,notes:shipment.proofOfDelivery.notes}:null;
 return NextResponse.json({shipment:{trackingNumber:shipment.trackingNumber,waybillNumber:shipment.waybillNumber,manifestNumber:shipment.manifestNumber,origin:shipment.origin,destination:shipment.destination,description:shipment.description,category:shipment.category,weight:shipment.weight.toString(),shippingMethod:shipment.shippingMethod,currentStatus:shipment.currentStatus,createdAt:shipment.createdAt,estimatedDelivery:shipment.estimatedDelivery,actualDelivery:shipment.actualDelivery,isDemo:shipment.isDemo,events:shipment.events.map(e=>({id:e.id,status:e.status,location:e.location,description:e.description,eventTime:e.eventTime})),proofOfDelivery:proof}});
 }catch(e){return apiError(e,"Tracking service is temporarily unavailable");}}
