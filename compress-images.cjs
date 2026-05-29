const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const targetDirs = [
  path.join(__dirname, 'public', 'videos', 'images'),
  path.join(__dirname, 'public', 'videos', 'images', 'blog-img')
];

console.log('Starting image compression in target directories...');

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const stats = fs.statSync(filePath);
  const originalSize = stats.size;
  
  if (originalSize === 0) return;
  
  const tempPath = filePath + '.temp';
  
  try {
    let pipeline = sharp(filePath);
    
    if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({ quality: 75, mozjpeg: true });
    } else if (ext === '.png') {
      pipeline = pipeline.png({ quality: 70, compressionLevel: 9, palette: true });
    } else {
      // Skip other file types
      return;
    }
    
    await pipeline.toFile(tempPath);
    
    const tempStats = fs.statSync(tempPath);
    const newSize = tempStats.size;
    
    if (newSize < originalSize) {
      fs.unlinkSync(filePath);
      fs.renameSync(tempPath, filePath);
      const savings = ((originalSize - newSize) / originalSize * 100).toFixed(1);
      console.log(`✓ Compressed: ${path.basename(filePath)} (${(originalSize / 1024).toFixed(1)} KB -> ${(newSize / 1024).toFixed(1)} KB) - Saved ${savings}%`);
      return { originalSize, newSize };
    } else {
      // If compressed size is larger, keep original
      fs.unlinkSync(tempPath);
      console.log(`- Skipped: ${path.basename(filePath)} (original was already optimized)`);
      return { originalSize, newSize: originalSize };
    }
  } catch (err) {
    console.error(`✗ Error compressing ${path.basename(filePath)}:`, err.message);
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
  }
}

async function run() {
  let totalOriginal = 0;
  let totalNew = 0;
  let filesCompressedCount = 0;

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) continue;
    
    console.log(`\nScanning directory: ${dir}`);
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stats = fs.statSync(filePath);
      
      if (stats.isFile()) {
        const ext = path.extname(file).toLowerCase();
        if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
          const result = await compressImage(filePath);
          if (result) {
            totalOriginal += result.originalSize;
            totalNew += result.newSize;
            filesCompressedCount++;
          }
        }
      }
    }
  }
  
  if (filesCompressedCount > 0) {
    const totalSavings = ((totalOriginal - totalNew) / totalOriginal * 100).toFixed(1);
    console.log(`\n========================================`);
    console.log(`Image Compression Summary:`);
    console.log(`Total Files Processed: ${filesCompressedCount}`);
    console.log(`Original Size: ${(totalOriginal / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`Compressed Size: ${(totalNew / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`Net Space Saved: ${((totalOriginal - totalNew) / (1024 * 1024)).toFixed(2)} MB (${totalSavings}% overall)`);
    console.log(`========================================\n`);
  } else {
    console.log('\nNo image files found for compression.');
  }
}

run();
