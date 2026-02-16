// app/api/map/route.js (Next.js App Router)
import { connectDB } from '@/lib/db'; // আপনার DB connect function
import MapLocation from "@/models/MapLocation";

export async function GET() {
  await connectDB();
  const location = await MapLocation.findOne();
  return new Response(JSON.stringify(location), { status: 200 });
}

export async function POST(request) {
  await connectDB();
  const { embedUrl } = await request.json();
  
  // একটাই map রাখতে চাইলে update করা ভালো
  let location = await MapLocation.findOne();
  if (location) {
    location.embedUrl = embedUrl;
    await location.save();
  } else {
    location = await MapLocation.create({ embedUrl });
  }

  return new Response(JSON.stringify(location), { status: 200 });
}
