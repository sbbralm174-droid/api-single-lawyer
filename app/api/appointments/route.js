// app/api/appointments/route.js
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Appointment from '@/models/Appointment';
import nodemailer from 'nodemailer';

export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const date = searchParams.get('date');
    
    const query = {};
    
    if (status) query.status = status;
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }
    
    const appointments = await Appointment.find(query)
      .sort({ date: 1, time: 1 });
    
    return NextResponse.json({ appointments });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    // Check for existing appointment at same time
    const existingAppointment = await Appointment.findOne({
      date: data.date,
      time: data.time,
      status: { $in: ['pending', 'confirmed'] },
    });
    
    if (existingAppointment) {
      return NextResponse.json(
        { error: 'This time slot is already booked' },
        { status: 400 }
      );
    }
    
    const appointment = await Appointment.create(data);
    
    // Send confirmation email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: data.email,
      subject: 'Appointment Confirmation - Lawford Law',
      html: `
        <h2>Appointment Confirmed</h2>
        <p>Dear ${data.name},</p>
        <p>Your appointment has been scheduled:</p>
        <p><strong>Date:</strong> ${new Date(data.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${data.time}</p>
        <p><strong>Service:</strong> ${data.service}</p>
        <p>We will contact you shortly to confirm the details.</p>
        <br>
        <p>Best regards,<br>John Lawford & Associates</p>
      `,
    });
    
    return NextResponse.json(
      { success: true, appointment },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}