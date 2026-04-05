import { NextRequest, NextResponse } from 'next/server'
import { DEMO_MODE } from '@/lib/demo-config'

// POST - Upload image (Demo: return placeholder URL)
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (DEMO_MODE) {
      const placeholderUrl = `https://picsum.photos/seed/${Date.now()}/600/400`;
      return NextResponse.json({ 
        url: placeholderUrl,
        publicId: `demo-${Date.now()}` 
      });
    }

    try {
      const cloudinaryModule = await import('cloudinary');
      const cloudinary = cloudinaryModule.v2;
      
      cloudinary.config({
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });

      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)

      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: 'marathiverse',
            resource_type: 'image',
          },
          (error: any, result: any) => {
            if (error) reject(error)
            else resolve(result)
          }
        )
        uploadStream.end(buffer)
      })

      return NextResponse.json({ 
        url: result.secure_url,
        publicId: result.public_id 
      })
    } catch (cloudinaryError) {
      console.error('Cloudinary error:', cloudinaryError);
      const placeholderUrl = `https://picsum.photos/seed/${Date.now()}/600/400`;
      return NextResponse.json({ 
        url: placeholderUrl,
        publicId: `demo-${Date.now()}` 
      });
    }
  } catch (error) {
    console.error('Error uploading image:', error)
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    )
  }
}
