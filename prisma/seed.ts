import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
const connectionString=process.env.DATABASE_URL!;
const db=new PrismaClient({adapter:new PrismaPg({connectionString})});
async function main(){
 const email=(process.env.DEMO_ADMIN_EMAIL||"admin@fastship.local").toLowerCase();
 const password=process.env.DEMO_ADMIN_PASSWORD;if(!password||password.length<12)throw new Error("Set DEMO_ADMIN_PASSWORD to at least 12 characters before seeding.");
 const hash=await bcrypt.hash(password,12);const admin=await db.user.upsert({where:{email},update:{name:"FastShip Admin",passwordHash:hash},create:{name:"FastShip Admin",email,passwordHash:hash,role:"ADMIN"}});
 const shipment=await db.shipment.upsert({where:{trackingNumber:"FS123456789"},update:{},create:{trackingNumber:"FS123456789",waybillNumber:"WB-DEMO-1001",manifestNumber:"MF-DEMO-2026",senderName:"Demo Sender",senderEmail:"sender@example.invalid",senderPhone:"+12125550101",senderAddress:"Demo origin address, New York, NY",receiverName:"Demo Receiver",receiverEmail:"receiver@example.invalid",receiverPhone:"+13125550102",receiverAddress:"Demo delivery address, Chicago, IL",origin:"New York, NY, United States",destination:"Chicago, IL, United States",description:"Documents",category:"Documents",weight:4.5,shippingMethod:"Priority Ground",currentStatus:"IN_TRANSIT",estimatedDelivery:new Date("2026-10-31T16:00:00Z"),isDemo:true}});
 if(await db.trackingEvent.count({where:{shipmentId:shipment.id}})===0)await db.trackingEvent.createMany({data:[
  {shipmentId:shipment.id,status:"CREATED",location:"Online Booking",description:"Shipment details created.",eventTime:new Date("2026-10-27T08:30:00Z"),createdBy:admin.id},
  {shipmentId:shipment.id,status:"RECEIVED",location:"New York Operations Center",description:"Shipment received at our facility.",eventTime:new Date("2026-10-27T10:00:00Z"),createdBy:admin.id},
  {shipmentId:shipment.id,status:"PROCESSING",location:"Newark Distribution Center",description:"Package is being processed.",eventTime:new Date("2026-10-27T15:10:00Z"),createdBy:admin.id},
  {shipmentId:shipment.id,status:"IN_TRANSIT",location:"Northeast–Midwest Route",description:"Shipment is in transit to the destination.",eventTime:new Date("2026-10-28T07:30:00Z"),createdBy:admin.id}
 ]});
 await db.appSetting.createMany({data:[{key:"COMPANY_NAME",value:"FastShip Logistics"},{key:"TRACKING_PREFIX",value:"FS"},{key:"SUPPORT_EMAIL",value:"support@fastship.example"},{key:"SUPPORT_PHONE",value:"+1 (800) 327-8744"}],skipDuplicates:true});
 console.log(`Seeded demo admin ${email} and tracking number FS123456789`);
}
main().finally(()=>db.$disconnect());
