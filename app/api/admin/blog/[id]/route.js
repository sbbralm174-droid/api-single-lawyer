// app/api/admin/blog/[id]/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
// import jwt from 'jsonwebtoken';

export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    // Check authorization
    // const authHeader = request.headers.get('authorization');
    // if (!authHeader || !authHeader.startsWith('Bearer ')) {
    //   return NextResponse.json(
    //     { success: false, error: 'Unauthorized' },
    //     { status: 401 }
    //   );
    // }
    
    // const token = authHeader.substring(7);
    // try {
    //   jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    // } catch (err) {
    //   return NextResponse.json(
    //     { success: false, error: 'Invalid token' },
    //     { status: 401 }
    //   );
    // }
    
    // Find blog by ID
    const blog = await Blog.findById(id).lean();
    
    if (!blog) {
      return NextResponse.json(
        { success: false, error: 'Blog not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog' },
      { status: 500 }
    );
  }
}