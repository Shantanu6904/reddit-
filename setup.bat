# 🚀 MarathiVerse - Quick Setup Script

echo "======================================"
echo "  MarathiVerse Setup"
echo "  मराठी साहित्य आणि कलेचे विश्व"
echo "======================================"
echo ""

echo "✓ Checking Node.js installation..."
node --version
npm --version

echo ""
echo "✓ Installing dependencies..."
npm install

echo ""
echo "✓ Generating Prisma Client..."
npm run db:generate

echo ""
echo "✓ Setting up database..."
npm run db:push

echo ""
echo "✓ Seeding database with demo data..."
npm run db:seed

echo ""
echo "======================================"
echo "  Setup Complete! 🎉"
echo "======================================"
echo ""
echo "Starting development server..."
echo "Open http://localhost:3000 in your browser"
echo ""

npm run dev
