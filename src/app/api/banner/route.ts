import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDatabase } from "@/lib/db";
import { BannerModel } from "@/lib/models";
import { apiError, requireAdminApi, startRequest } from "@/lib/api";
import { asText, validImageLocation, validTargetUrl } from "@/lib/validation";
import type { BannerConfig } from "@/types/store";
const serialize=(doc:any):BannerConfig=>({headline:doc.headline,subtext:doc.subtext,imageUrl:doc.imageUrl,ctaText:doc.ctaText,targetUrl:doc.targetUrl,active:doc.active});
export async function GET(){await startRequest();try{await connectDatabase();const banner=await BannerModel.findOne().lean();return NextResponse.json({banner:banner?serialize(banner):null},{headers:{"Cache-Control":"no-store"}})}catch(error){return apiError(error)}}
export async function PUT(request:Request){await startRequest();const auth=await requireAdminApi(request);if(auth.response)return auth.response;try{const body=await request.json();const headline=asText(body.headline,140);const subtext=asText(body.subtext,500);const imageUrl=asText(body.imageUrl,2048);const ctaText=asText(body.ctaText,60);if(headline===null||subtext===null||imageUrl===null||ctaText===null||(!validImageLocation(imageUrl)&&imageUrl!=="")||!validTargetUrl(body.targetUrl)||typeof body.active!=="boolean")return NextResponse.json({error:"Invalid banner fields."},{status:400});if(body.active&&!imageUrl)return NextResponse.json({error:"An image is required to activate the banner."},{status:400});await connectDatabase();const banner=await BannerModel.findOneAndUpdate({singleton:"store"},{$set:{headline,subtext,imageUrl,ctaText,targetUrl:body.targetUrl,active:body.active}},{new:true,upsert:true,runValidators:true,setDefaultsOnInsert:true}).lean();revalidatePath("/");return NextResponse.json({banner:serialize(banner)})}catch(error){return apiError(error)}}
