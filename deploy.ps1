# GitHub Pages Deployment Script
Write-Host "🚀 Deploying to GitHub Pages..." -ForegroundColor Green
Write-Host ""

Write-Host "📦 Building production version..." -ForegroundColor Yellow
npm run build:prod

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please check the errors above." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "✅ Build successful!" -ForegroundColor Green
Write-Host ""

Write-Host "📤 Pushing to GitHub..." -ForegroundColor Yellow
git add .
git commit -m "Deploy to GitHub Pages - $(Get-Date)"
git push origin main

Write-Host ""
Write-Host "🎉 Deployment initiated!" -ForegroundColor Green
Write-Host ""
Write-Host "Your site will be available at:" -ForegroundColor Cyan
Write-Host "https://yourusername.github.io/e_commerce/" -ForegroundColor Cyan
Write-Host ""
Write-Host "Note: Replace 'yourusername' with your actual GitHub username" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to exit"
