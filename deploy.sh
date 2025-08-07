#!/bin/bash

# Deployment script for Dinesh Naragani Portfolio
echo "🚀 Starting deployment process..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build for production
echo "🔨 Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Build files created in 'dist' directory"
    echo "🌐 Ready for deployment to Vercel"
    echo ""
    echo "Next steps:"
    echo "1. Commit your changes: git add . && git commit -m 'Update portfolio'"
    echo "2. Push to GitHub: git push origin main"
    echo "3. Vercel will automatically deploy your changes"
else
    echo "❌ Build failed!"
    exit 1
fi
