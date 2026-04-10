import fs from 'fs';
import path from 'path';

const sourceDir = 'C:\\Users\\hp\\.gemini\\antigravity\\brain\\007120f1-105e-410d-98f9-e7c9018c6be3\\';
const targetDir = 'C:\\Users\\hp\\Downloads\\wanderai\\public\\images\\';

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const imagesToFind = [
    'amalfi_coast.png',
    'arashiyama.png',
    'bali_villa.png',
    'gion_street.png',
    'kyoto_evening.png',
    'kyoto_streets.png',
    'map_location.png',
    'tea_house.png'
];

try {
    const files = fs.readdirSync(sourceDir);
    let copiedCount = 0;
    
    imagesToFind.forEach(imgName => {
        const baseName = imgName.replace('.png', '');
        // Find the generated file matching the base name with timestamp
        const foundFile = files.find(f => f.startsWith(baseName + '_') && f.endsWith('.png'));
        
        if (foundFile) {
            fs.copyFileSync(path.join(sourceDir, foundFile), path.join(targetDir, imgName));
            console.log(`✅ Successfully copied: ${imgName}`);
            copiedCount++;
        }
    });
    
    console.log(`\nDone! Copied ${copiedCount} out of ${imagesToFind.length} images.`);
} catch (err) {
    console.error("Error reading directory: ", err);
}
