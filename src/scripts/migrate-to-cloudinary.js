const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env.local
dotenv.config({ path: path.join(__dirname, '../../.env.local') });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MONGODB_URI = process.env.MONGODB_URI;

async function migrate() {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME === 'yours_here') {
      console.error("Please update your Cloudinary credentials in .env.local first!");
      process.exit(1);
    }

    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const collections = ['banners', 'destinations', 'packages', 'testimonials'];
    const publicDir = path.join(__dirname, '../../public');

    for (const collectionName of collections) {
      console.log(`Processing ${collectionName}...`);
      const collection = mongoose.connection.db.collection(collectionName);
      const cursor = collection.find({ image: { $exists: true, $ne: "" } });
      
      let count = 0;
      while (await cursor.hasNext()) {
        const doc = await cursor.next();
        let imagePath = doc.image;

        // Check if it's a local path or localhost URL
        if (imagePath.startsWith('/uploads/') || imagePath.includes('localhost')) {
          let fileName = '';
          if (imagePath.startsWith('/uploads/')) {
            fileName = imagePath.replace('/uploads/', '');
          } else {
            const parts = imagePath.split('/uploads/');
            if (parts.length > 1) fileName = parts[1];
          }

          if (!fileName) continue;

          const localFile = path.join(publicDir, 'uploads', fileName);

          if (fs.existsSync(localFile)) {
            console.log(`Uploading ${fileName} to Cloudinary...`);
            try {
              const result = await cloudinary.uploader.upload(localFile, {
                folder: "travel-agency-migration",
              });

              await collection.updateOne(
                { _id: doc._id },
                { $set: { image: result.secure_url } }
              );
              count++;
              console.log(`Success: ${result.secure_url}`);
            } catch (uploadError) {
              console.error(`Failed to upload ${fileName}:`, uploadError.message);
            }
          } else {
            console.warn(`File not found locally: ${localFile}`);
          }
        }
      }
      console.log(`Migrated ${count} images in ${collectionName}`);
    }

    console.log("Full migration complete!");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

migrate();
