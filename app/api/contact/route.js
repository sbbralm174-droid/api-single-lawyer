import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Contact from '@/models/Contact';
import nodemailer from 'nodemailer';

// Rate limiting configuration
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5; // Max 5 requests per window

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_WINDOW;
    
    // Clean up old entries
    for (const [key, timestamp] of rateLimit.entries()) {
      if (timestamp < windowStart) {
        rateLimit.delete(key);
      }
    }
    
    // Check rate limit
    if (rateLimit.has(ip)) {
      const requestCount = rateLimit.get(ip).count;
      if (requestCount >= RATE_LIMIT_MAX) {
        return NextResponse.json(
          { error: 'Too many requests. Please try again later.' },
          { status: 429 }
        );
      }
    }
    
    // Connect to database
    await connectDB();
    
    // Parse request data
    const data = await request.json();
    const userAgent = request.headers.get('user-agent') || 'unknown';
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'subject', 'message'];
    for (const field of requiredFields) {
      if (!data[field] || data[field].trim() === '') {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }
    
    // Save to database with additional info
    const contactData = {
      ...data,
      ipAddress: ip,
      userAgent: userAgent,
      date: data.date ? new Date(data.date) : null,
    };
    
    const contact = await Contact.create(contactData);
    
    // Update rate limit
    if (rateLimit.has(ip)) {
      rateLimit.set(ip, {
        timestamp: now,
        count: rateLimit.get(ip).count + 1,
      });
    } else {
      rateLimit.set(ip, { timestamp: now, count: 1 });
    }
    
    // Send email notifications if configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });
        
        // Email to admin
        const adminEmail = {
          from: `"Lawford Law Contact" <${process.env.EMAIL_USER}>`,
          to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
          subject: `📩 New Contact: ${data.subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1a365d;">New Contact Form Submission</h2>
              <div style="background: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>🔍 Status:</strong> <span style="color: #2b6cb0; font-weight: bold;">NEW</span></p>
                <p><strong>👤 Name:</strong> ${data.name}</p>
                <p><strong>📧 Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                <p><strong>📞 Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
                <p><strong>📋 Service:</strong> ${data.service || 'Not specified'}</p>
                <p><strong>📅 Preferred Date:</strong> ${data.date || 'Not specified'}</p>
                <p><strong>📝 Subject:</strong> ${data.subject}</p>
                <p><strong>💬 Message:</strong></p>
                <div style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #4299e1;">
                  ${data.message.replace(/\n/g, '<br>')}
                </div>
                <p style="margin-top: 20px; font-size: 12px; color: #718096;">
                  📍 IP: ${ip} | 🕐 ${new Date().toLocaleString()}
                </p>
              </div>
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                <a href="${process.env.APP_URL}/admin/contacts" style="background: #4299e1; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                  View in Admin Panel
                </a>
              </div>
            </div>
          `,
        };
        
        // Email to user (confirmation)
        const userEmail = {
          from: `"John Lawford & Associates" <${process.env.EMAIL_USER}>`,
          to: data.email,
          subject: 'Thank you for contacting John Lawford & Associates',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1a365d;">Thank You for Contacting Us!</h2>
              <div style="background: #f7fafc; padding: 30px; border-radius: 8px; margin: 20px 0;">
                <p>Dear <strong>${data.name}</strong>,</p>
                <p>Thank you for reaching out to John Lawford & Associates. We have received your inquiry and appreciate you considering our legal services.</p>
                
                <div style="background: white; padding: 20px; border-radius: 6px; margin: 20px 0;">
                  <h3 style="color: #2d3748; margin-top: 0;">📋 Inquiry Details:</h3>
                  <p><strong>Reference #:</strong> ${contact._id.toString().slice(-8)}</p>
                  <p><strong>Subject:</strong> ${data.subject}</p>
                  <p><strong>Service:</strong> ${data.service || 'General Inquiry'}</p>
                  <p><strong>Submitted:</strong> ${new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</p>
                </div>
                
                <p><strong>⏳ What happens next?</strong></p>
                <ol style="padding-left: 20px;">
                  <li>Our team will review your inquiry within 24 hours</li>
                  <li>We'll contact you at the provided phone number or email</li>
                  <li>A preliminary consultation will be scheduled at your convenience</li>
                </ol>
                
                <p style="margin-top: 30px;">For urgent matters, please call us directly at:</p>
                <p style="font-size: 18px; font-weight: bold; color: #2b6cb0;">
                  📞 (123) 456-7890
                </p>
                
                <p style="margin-top: 30px;">Best regards,<br>
                <strong>John Lawford</strong><br>
                Senior Partner<br>
                John Lawford & Associates</p>
              </div>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #718096;">
                <p>This is an automated confirmation. Please do not reply to this email.</p>
                <p>John Lawford & Associates | 123 Legal Street, Suite 100 | City, State 12345</p>
              </div>
            </div>
          `,
        };
        
        // Send both emails
        await Promise.all([
          transporter.sendMail(adminEmail),
          transporter.sendMail(userEmail),
        ]);
        
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Don't fail the request if email fails
      }
    }
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully',
        data: {
          id: contact._id,
          name: contact.name,
          email: contact.email,
          timestamp: contact.createdAt,
        }
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }
    
    if (error.code === 11000) {
      return NextResponse.json(
        { error: 'Duplicate entry found' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to verify API is working
export async function GET() {
  return NextResponse.json(
    { message: 'Contact API is running' },
    { status: 200 }
  );
}