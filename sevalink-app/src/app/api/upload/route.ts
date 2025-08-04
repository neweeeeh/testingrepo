import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size too large. Maximum 10MB allowed.' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'File type not allowed. Only images, PDFs, and Word documents are accepted.' },
        { status: 400 }
      );
    }

    // Create unique filename
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    const extension = path.extname(file.name);
    const filename = `upload_${timestamp}_${randomSuffix}${extension}`;

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    
    try {
      await writeFile(path.join(uploadsDir, filename), buffer);
    } catch (dirError) {
      // If directory doesn't exist, create it and try again
      const fs = require('fs');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
        await writeFile(path.join(uploadsDir, filename), buffer);
      } else {
        throw dirError;
      }
    }

    // Return the file URL (accessible via /uploads/filename)
    const fileUrl = `/uploads/${filename}`;

    return NextResponse.json({
      success: true,
      url: fileUrl,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      uploadedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: 'File upload failed. Please try again.' },
      { status: 500 }
    );
  }
}

// Handle GET request to show upload status
export async function GET() {
  return NextResponse.json({
    message: 'File upload endpoint is working',
    supportedTypes: [
      'Images: JPEG, JPG, PNG, WebP',
      'Documents: PDF, DOC, DOCX'
    ],
    maxSize: '10MB',
    endpoint: 'POST /api/upload'
  });
}

export const config = {
  api: {
    bodyParser: false,
  },
}; 