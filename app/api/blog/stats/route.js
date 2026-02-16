import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
import jwt from 'jsonwebtoken';

// GET all blogs (with admin check)
export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 8;
    const skip = (page - 1) * limit;
    
    // Check if admin
    let isAdmin = false;
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        isAdmin = true;
      } catch (err) {
        // Invalid token, not admin
      }
    }
    
    // Build query
    let query = {};
    
    // If not admin, only show published posts
    if (!isAdmin && searchParams.get('all') !== 'true') {
      query.published = true;
    }
    
    // Category filter
    const category = searchParams.get('category');
    if (category && category !== 'All Articles') {
      query.category = category;
    }
    
    // Tag filter
    const tag = searchParams.get('tag');
    if (tag) {
      query.tags = tag;
    }
    
    // Search filter
    const search = searchParams.get('search');
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Featured filter
    const featured = searchParams.get('featured');
    if (featured === 'true') {
      query.featured = true;
    }
    
    // Get single post by ID (for admin edit)
    const id = searchParams.get('id');
    if (id && isAdmin) {
      const post = await Blog.findById(id).lean();
      if (!post) {
        return NextResponse.json(
          { success: false, error: 'Blog not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: post
      });
    }
    
    // Get total count
    const total = await Blog.countDocuments(query);
    
    // Get posts
    const posts = await Blog.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v')
      .lean();
    
    return NextResponse.json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page < Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}

// POST create new blog (protected)
export async function POST(request) {
  try {
    await connectDB();
    
    // Check authorization
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const token = authHeader.substring(7);
    try {
      jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    } catch (err) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    // Generate slug from title if not provided
    let slug = body.slug;
    if (!slug && body.title) {
      slug = body.title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim() + '-';
    }
    
    const blog = new Blog({
      ...body,
      slug,
      date: body.date || new Date()
    });
    
    await blog.save();
    
    return NextResponse.json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error('Error creating blog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create blog' },
      { status: 500 }
    );
  }
}