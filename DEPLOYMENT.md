# 🚀 Deploying to GitHub Pages

This guide will help you deploy your Angular e-commerce application to GitHub Pages.

## Prerequisites

1. **GitHub Account**: Make sure you have a GitHub account
2. **Git Repository**: Your code should be in a GitHub repository
3. **Node.js**: Ensure you have Node.js installed locally

## Deployment Methods

### Method 1: Using GitHub Actions (Recommended)

This method automatically deploys your site whenever you push to the main branch.

#### Steps:

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Add GitHub Pages deployment"
   git push origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click on "Settings" tab
   - Scroll down to "Pages" section
   - Under "Source", select "GitHub Actions"
   - The workflow will automatically deploy your site

3. **Access your site**:
   - Your site will be available at: `https://yourusername.github.io/e_commerce/`
   - It may take a few minutes for the first deployment

### Method 2: Manual Deployment

If you prefer to deploy manually:

1. **Install angular-cli-ghpages**:
   ```bash
   npm install --save-dev angular-cli-ghpages
   ```

2. **Build and deploy**:
   ```bash
   npm run deploy
   ```

3. **Enable GitHub Pages**:
   - Go to your repository settings
   - Under "Pages", select "Deploy from a branch"
   - Choose "gh-pages" branch
   - Select "/ (root)" folder

## Configuration Details

### Base Href
The application is configured with `--base-href /e_commerce/` to work with GitHub Pages subdirectory structure.

### Build Output
- **Development**: `ng build` (for local testing)
- **Production**: `ng build --configuration production` (for deployment)

### File Structure
```
dist/e_commerce/browser/  ← This folder is deployed to GitHub Pages
├── index.html
├── main.js
├── styles.css
└── assets/
```

## Troubleshooting

### Common Issues:

1. **404 Errors**: Make sure you're using the correct base href (`/e_commerce/`)
2. **Assets Not Loading**: Check that all assets are in the `public/` folder
3. **Routing Issues**: Ensure you're using Angular Router with proper base href

### Build Issues:

1. **Build Fails**: Run `npm run build:prod` to see detailed error messages
2. **Missing Dependencies**: Run `npm install` to ensure all packages are installed
3. **TypeScript Errors**: Fix any linting errors before building

## Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file to your `public/` folder with your domain name
2. Configure your domain's DNS to point to `yourusername.github.io`
3. Enable "Enforce HTTPS" in GitHub Pages settings

## Environment Configuration

Make sure your `environment.prod.ts` has the correct API endpoints:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-domain.com/api'
};
```

## Monitoring

- Check deployment status in the "Actions" tab of your repository
- View deployment logs if there are any issues
- Monitor your site's performance and uptime

## Support

If you encounter any issues:
1. Check the GitHub Actions logs
2. Verify your build configuration
3. Ensure all dependencies are properly installed
4. Check the browser console for any runtime errors

---

Happy deploying! 🎉
