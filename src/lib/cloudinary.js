import { v2 as cloudinary } from 'cloudinary';

function cleanEnv(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

function configureCloudinary() {
  const cloudinaryUrl = cleanEnv(process.env.CLOUDINARY_URL);
  const cloudName = cleanEnv(process.env.CLOUDINARY_CLOUD_NAME);
  const apiKey = cleanEnv(process.env.CLOUDINARY_API_KEY);
  const apiSecret = cleanEnv(process.env.CLOUDINARY_API_SECRET);

  if (cloudinaryUrl) {
    try {
      const parsed = new URL(cloudinaryUrl);
      cloudinary.config({
        cloud_name: parsed.hostname,
        api_key: decodeURIComponent(parsed.username),
        api_secret: decodeURIComponent(parsed.password),
        secure: true,
      });
      return true;
    } catch {
      cloudinary.config({ secure: true });
      return true;
    }
  }

  if (cloudName && apiKey && apiSecret) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    return true;
  }

  return false;
}

export async function uploadImageBuffer(buffer, mimeType = 'image/jpeg') {
  const isConfigured = configureCloudinary();

  if (!isConfigured) {
    const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
    if (isProd) {
      throw new Error(
        'CLOUDINARY_URL belum diatur di Environment Variables Vercel. Silakan tambahkan lalu Redeploy.'
      );
    }
    const base64Data = buffer.toString('base64');
    return {
      success: true,
      url: `data:${mimeType};base64,${base64Data}`,
      public_id: `mock-${Date.now()}`,
    };
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'fluxwedding',
        resource_type: 'image',
        transformation: [{ fetch_format: 'auto', quality: 'auto' }],
      },
      (error, res) => {
        if (error) reject(error);
        else resolve(res);
      }
    );
    stream.end(buffer);
  });

  return {
    success: true,
    url: result.secure_url,
    public_id: result.public_id,
  };
}

export async function deleteImage(publicId) {
  try {
    if (!configureCloudinary()) {
      return { success: true };
    }
    await cloudinary.uploader.destroy(publicId);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}