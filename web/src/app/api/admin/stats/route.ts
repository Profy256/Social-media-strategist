import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const totalStrategies = await prisma.strategy.count();
    const totalVideos = await prisma.video.count({
      where: { status: "completed" },
    });
    
    // In a real app, you'd calculate changes and active users from audit logs or analytics
    // For now, we'll return structured data based on the counts
    
    return NextResponse.json({
      stats: [
        { label: 'Total Strategies', value: totalStrategies.toLocaleString(), change: '+12.5%', color: 'text-purple-500' },
        { label: 'Videos Rendered', value: totalVideos.toLocaleString(), change: '+18.2%', color: 'text-blue-500' },
        { label: 'Active Users', value: '342', change: '-2.4%', color: 'text-green-500' },
        { label: 'API Usage', value: '89%', change: 'Normal', color: 'text-orange-500' },
      ]
    });
  } catch (error) {
    console.error("Failed to fetch admin stats:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
