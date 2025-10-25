# GitHub Pages Setup Guide

This guide will walk you through setting up your academic personal website on GitHub Pages.

## Prerequisites

- A GitHub account (free)
- Your website files (provided in this package)
- Basic familiarity with file uploads

## Step-by-Step Setup

### Step 1: Create Your GitHub Account

1. Go to [github.com](https://github.com)
2. Click "Sign up" in the top right
3. Follow the registration process
4. Verify your email address

### Step 2: Create Your Repository

1. Log in to your GitHub account
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. **Important**: Name your repository exactly: `yourusername.github.io`
   - Replace `yourusername` with your actual GitHub username
   - This exact naming is required for GitHub Pages to work
5. Make sure the repository is set to "Public"
6. Don't initialize with README (you can add one later)
7. Click "Create repository"

### Step 3: Upload Your Website Files

**Option A: Web Upload (Recommended for beginners)**

1. In your new repository, click "uploading an existing file"
2. Drag and drop all your website files into the upload area
3. Make sure to maintain the folder structure
4. Add a commit message like "Initial website upload"
5. Click "Commit changes"

**Option B: Git Upload (For advanced users)**

```bash
git init
git add .
git commit -m "Initial website upload"
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository's main page
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Under "Branch", select "main" and "/ (root)"
6. Click "Save"

### Step 5: Verify Your Website

1. Wait 5-10 minutes for GitHub to deploy your site
2. Go to `https://yourusername.github.io`
3. You should see your website live!

## Troubleshooting

### Website Not Showing Up
- Wait up to 10 minutes for initial deployment
- Check that your repository is named correctly
- Verify all files uploaded successfully
- Make sure `index.html` is in the root directory

### Images Not Loading
- Check file paths in HTML files
- Ensure image files uploaded correctly
- Verify case sensitivity (GitHub is case-sensitive)

### Links Not Working
- Test all navigation links
- Check that all HTML files are present
- Verify relative paths are correct

## Next Steps

### Customize Your Content
1. Replace placeholder images with your photos
2. Update `index.html` with your personal information
3. Add your real publications to `publications.html`
4. Upload your actual CV as `documents/cv.pdf`
5. Create blog posts in the `blog-posts/` folder

### Add Custom Domain (Optional)
1. Buy a domain name (e.g., from Namecheap, GoDaddy)
2. Go to your repository Settings → Pages
3. Under "Custom domain", enter your domain
4. Follow the DNS configuration instructions
5. Wait for SSL certificate (automatic)

### Set Up Analytics (Optional)
1. Get a Google Analytics 4 measurement ID
2. Add it to `js/main.js`
3. Update privacy policy if needed

## Maintenance

### Regular Updates
- Update publications as you publish new work
- Add new blog posts regularly
- Keep CV current
- Update contact information as needed

### Backup Strategy
- Keep a local copy of your website files
- GitHub automatically backs up your repository
- Consider additional cloud backups for important files

## Getting Help

### GitHub Resources
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Community Forum](https://github.community)
- [GitHub Support](https://support.github.com)

### Website-Specific Help
- Check the main README.md file
- Review the troubleshooting section
- Create an issue in the repository if you find bugs

## Advanced Features

### Continuous Deployment
If you make changes locally:
1. Edit your files
2. Commit and push to GitHub
3. Changes deploy automatically (usually within minutes)

### Collaboration
- Add collaborators in repository Settings
- Use Issues for bug reports
- Use Pull Requests for suggested changes

## Security Considerations

- Never commit sensitive information (passwords, API keys)
- Keep your repository public for the website to work
- Be cautious with personal information in public repositories
- Regularly update dependencies if using build tools

## Success!

Your academic personal website should now be live at `https://yourusername.github.io`. Share it with colleagues, include it in your email signature, and use it as your professional online presence.

Remember: Your website is often the first impression people have of your academic work. Keep it updated and professional!

---

**Need more help?** Check the main README.md file or create an issue in your repository for specific questions.