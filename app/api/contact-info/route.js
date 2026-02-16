import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import ContactInfo from '@/models/ContactInfo';

// GET all contact info
export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get('active') !== 'false';
    
    const query = activeOnly ? { isActive: true } : {};
    
    const contactInfo = await ContactInfo.find(query)
      .sort({ order: 1, createdAt: -1 });
    
    return NextResponse.json(contactInfo);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// POST new contact info
export async function POST(request) {
  try {
    await connectDB();
    const data = await request.json();
    
    // Check how many items exist to set unique order
    const count = await ContactInfo.countDocuments();
    data.order = count; // This will be unique
    
    const contactInfo = await ContactInfo.create(data);
    
    return NextResponse.json(contactInfo, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// PUT update contact info
export async function PUT(request) {
  try {
    await connectDB();
    const data = await request.json();
    
    // URL থেকে ID পাওয়া যাবে না, তাই আমরা আলাদা endpoint বানাতে হবে
    // অথবা request body থেকে ID নিতে হবে
    if (!data._id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }
    
    const contactInfo = await ContactInfo.findByIdAndUpdate(
      data._id,
      data,
      { new: true, runValidators: true }
    );
    
    if (!contactInfo) {
      return NextResponse.json(
        { error: 'Contact info not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(contactInfo);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}