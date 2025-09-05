@echo off
echo 🚀 Deploying to GitHub Pages...
echo.

echo 📦 Building production version...
call npm run build:prod
if %errorlevel% neq 0 (
    echo ❌ Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo.
echo ✅ Build successful!
echo.
echo 📤 Pushing to GitHub...
git add .
git commit -m "Deploy to GitHub Pages - %date% %time%"
git push origin main

echo.
echo 🎉 Deployment initiated!
echo.
echo Your site will be available at:
echo https://yourusername.github.io/e_commerce/
echo.
echo Note: Replace 'yourusername' with your actual GitHub username
echo.
pause
