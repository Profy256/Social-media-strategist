import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const strategies = await prisma.strategy.findMany({
      include: {
        platforms: true,
        video: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(strategies);
  } catch (error) {
    console.error("Failed to fetch strategies:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      campaignName, 
      targetAudience, 
      keyMessage, 
      videoScript, 
      videoAdPrompt, 
      brandDescription, 
      platformStrategies 
    } = body;

    const strategy = await prisma.strategy.create({
      data: {
        campaignName,
        targetAudience,
        keyMessage,
        videoScript,
        videoAdPrompt,
        brandDescription,
        platforms: {
          create: platformStrategies.map((p: any) => ({
            platform: p.platform,
            caption: p.caption,
            hashtags: p.hashtags,
          })),
        },
        video: {
          create: {
            status: "idle",
            progress: 0,
          },
        },
      },
      include: {
        platforms: true,
        video: true,
      },
    });

    return NextResponse.json(strategy);
  } catch (error) {
    console.error("Failed to create strategy:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
