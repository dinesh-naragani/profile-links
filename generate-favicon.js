const fs = require('fs');
const path = require('path');

async function generateFavicons() {
  try {
    console.log('Loading D logo_gemini.png...');
    
    // Import Jimp dynamically
    const Jimp = require('jimp');
    
    // Load the original image
    const image = await Jimp.read('D logo_gemini.png');
    
    // Create public directory if it doesn't exist
    const publicDir = './public';
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir);
    }
    
    console.log('Generating favicon files...');
    
    // Generate favicon-16x16.png
    const favicon16 = image.clone().resize(16, 16);
    await favicon16.writeAsync(path.join(publicDir, 'favicon-16x16.png'));
    console.log('✓ Created favicon-16x16.png');
    
    // Generate favicon-32x32.png
    const favicon32 = image.clone().resize(32, 32);
    await favicon32.writeAsync(path.join(publicDir, 'favicon-32x32.png'));
    console.log('✓ Created favicon-32x32.png');
    
    // Generate apple-touch-icon.png (180x180)
    const appleIcon = image.clone().resize(180, 180);
    await appleIcon.writeAsync(path.join(publicDir, 'apple-touch-icon.png'));
    console.log('✓ Created apple-touch-icon.png');
    
    // For favicon.ico, we'll create a 32x32 PNG and you can convert it online
    const faviconIco = image.clone().resize(32, 32);
    await faviconIco.writeAsync(path.join(publicDir, 'favicon-32x32-for-ico.png'));
    console.log('✓ Created favicon-32x32-for-ico.png (convert to .ico online)');
    
    console.log('\n🎉 Favicon generation complete!');
    console.log('\n📝 Next steps:');
    console.log('1. Go to https://favicon.io/favicon-converter/');
    console.log('2. Upload favicon-32x32-for-ico.png');
    console.log('3. Download the generated favicon.ico');
    console.log('4. Replace the generated favicon.ico in public/');
    
  } catch (error) {
    console.error('❌ Error generating favicons:', error.message);
    console.error('Full error:', error);
  }
}

generateFavicons();
