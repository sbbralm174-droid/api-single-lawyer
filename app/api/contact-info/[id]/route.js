import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import ContactInfo from '@/models/ContactInfo';

// GET single contact info
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = params;
    
    const contactInfo = await ContactInfo.findById(id);
    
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

// PUT update contact info
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { id } = params;
    const data = await request.json();
    
    const contactInfo = await ContactInfo.findByIdAndUpdate(
      id,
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

// DELETE contact info
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = params;
    
    const contactInfo = await ContactInfo.findByIdAndDelete(id);
    
    if (!contactInfo) {
      return NextResponse.json(
        { error: 'Contact info not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Contact info deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}