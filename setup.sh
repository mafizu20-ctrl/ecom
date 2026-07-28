#!/bin/bash

echo "🚀 DIOORA SEO-Optimized E-Commerce Setup"
echo "======================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ npm install failed"
    exit 1
fi

echo "✓ Dependencies installed successfully"
echo ""

# Check for environment variables
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# Add your environment variables here
# NEXT_PUBLIC_API_URL=https://api.dioora.com
EOF
    echo "✓ .env.local created"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Available commands:"
echo "  npm run dev      - Start development server (http://localhost:3000)"
echo "  npm run build    - Build for production"
echo "  npm start        - Start production server"
echo "  npm run lint     - Run ESLint"
echo "  npm run type-check - Check TypeScript types"
echo ""
echo "📖 Documentation:"
echo "  - README.md - Project overview and setup"
echo "  - SEO_IMPLEMENTATION_GUIDE.md - Comprehensive SEO guide"
echo ""
echo "🎯 Next steps:"
echo "  1. Run 'npm run dev' to start development"
echo "  2. Open http://localhost:3000 in your browser"
echo "  3. Review SEO_IMPLEMENTATION_GUIDE.md for SEO details"
echo "  4. Deploy when ready with 'npm run build && npm start'"
echo ""
