# Freelance Platform Project Structure Setup Script
# Run this script to create all necessary directories and files

Write-Host "🚀 Setting up Freelance Platform Project Structure..." -ForegroundColor Green

# Create main directories
$directories = @(
    "frontend/src/app",
    "frontend/src/components/ui",
    "frontend/src/components/forms", 
    "frontend/src/components/layouts",
    "frontend/src/components/features",
    "frontend/src/hooks",
    "frontend/src/lib",
    "frontend/src/store",
    "frontend/src/types",
    "frontend/public",
    "frontend/styles",
    
    "backend/src/controllers",
    "backend/src/middleware",
    "backend/src/models",
    "backend/src/routes",
    "backend/src/services",
    "backend/src/utils",
    "backend/src/types",
    "backend/prisma",
    "backend/uploads",
    "backend/tests",
    
    "admin/src/components",
    "admin/src/pages",
    "admin/src/hooks",
    "admin/src/utils",
    "admin/src/styles",
    "admin/public",
    
    "database/migrations",
    "database/seeds",
    "database/config",
    
    "docs/api",
    "docs/database",
    "docs/deployment",
    "docs/contributing",
    
    "scripts/build",
    "scripts/deploy",
    "scripts/database"
)

# Create directories
foreach ($dir in $directories) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force
        Write-Host "✅ Created: $dir" -ForegroundColor Green
    } else {
        Write-Host "ℹ️  Already exists: $dir" -ForegroundColor Yellow
    }
}

Write-Host "🎉 Project structure setup completed!" -ForegroundColor Green
Write-Host "📁 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Run: npm install" -ForegroundColor White
Write-Host "   2. Setup environment variables" -ForegroundColor White
Write-Host "   3. Configure database" -ForegroundColor White
Write-Host "   4. Start development: npm run dev" -ForegroundColor White
