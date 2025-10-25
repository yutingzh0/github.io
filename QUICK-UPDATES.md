# Quick Updates Cheat Sheet

Quick reference for common website updates and maintenance tasks.

## 📝 Content Updates

### Add New Publication
```html
<!-- In publications.html, find appropriate section -->
<div class="publication-item card" data-category="journal">
    <h3 class="publication-title">Your Title</h3>
    <p class="publication-authors"><strong>Your Name</strong>, Co-authors</p>
    <p class="publication-venue"><em>Journal</em>, Vol(Issue), Pages (Year)</p>
    <div class="publication-links">
        <a href="documents/your-paper.pdf" class="btn btn-primary">📄 Download PDF</a>
        <button class="abstract-toggle btn btn-secondary">📋 Show Abstract</button>
    </div>
    <div class="publication-abstract" style="display: none;">
        <p>Your abstract here...</p>
    </div>
</div>
```

### Add Blog Post
1. Create new HTML file in `blog-posts/` folder
2. Use template structure from `blog-post-template.html`
3. Add to `blog.html` grid:
```html
<article class="blog-post-card" data-category="research-notes">
    <div class="post-thumbnail">
        <img src="images/placeholders/blog-thumbnail-template.jpg" alt="Title">
        <span class="post-category">Category</span>
    </div>
    <div class="post-content">
        <h2 class="post-title">Title</h2>
        <p class="post-excerpt">Excerpt...</p>
        <div class="post-meta">
            <span class="post-date">📅 Date</span>
            <span class="post-read-time">⏱️ X min read</span>
        </div>
    </div>
</article>
```

### Update CV
1. Replace `documents/cv-placeholder.pdf` with your CV
2. Name it `cv.pdf`
3. Update CV summary section in `cv.html`

### Change Profile Photo
1. Replace `images/profile-photo-placeholder.jpg`
2. Keep same filename or update references
3. Recommended: 400x400px, <500KB

## 🎨 Design Changes

### Change Colors
Edit `css/style.css`:
```css
:root {
    --primary-color: #4A5568;      /* Main color */
    --accent-color: #4C51BF;       /* Links/buttons */
    --background: #FFFFFF;         /* Background */
}
```

### Change Fonts
Edit `css/style.css`:
```css
:root {
    --font-heading: 'Inter', sans-serif;
    --font-body: 'Source Sans Pro', sans-serif;
}
```

### Update Navigation
Edit all HTML files and update:
```html
<ul class="navbar-nav">
    <li><a href="index.html" class="active">Home</a></li>
    <!-- Add/remove links as needed -->
</ul>
```

## 🔗 Link Updates

### Update Email
1. `contact.html` - email address and copy button
2. Email links throughout site
3. Contact form configuration

### Update Academic Profiles
1. Google Scholar link in `contact.html`
2. ORCID, ResearchGate links
3. Update structured data in `<head>` sections

### Update Social Media
1. 小红书 (Xiaohongshu) link in `contact.html`
2. Twitter and other social links
3. Update Open Graph meta tags

## 📱 Mobile Optimization

### Test Mobile View
1. Use browser developer tools
2. Test on actual mobile devices
3. Check touch targets (minimum 44px)
4. Verify navigation menu works

### Common Mobile Fixes
- Increase button padding
- Reduce font sizes for mobile
- Adjust grid layouts
- Test image scaling

## 🚀 Performance Optimization

### Image Optimization
```bash
# Compress images (if using command line tools)
# Keep originals, upload optimized versions
# Recommended formats: JPEG for photos, PNG for graphics
```

### CSS/JS Minification
- Use online minifiers for production
- Keep unminified versions for development
- Test after minification

### Loading Speed
- Check Google PageSpeed Insights
- Optimize images
- Minimize HTTP requests
- Enable browser caching

## 🔍 SEO Updates

### Meta Tags
Update in `<head>` of each page:
```html
<title>Page Title - Your Name</title>
<meta name="description" content="Page description">
<meta property="og:title" content="Page Title">
<meta property="og:description" content="Description">
```

### Structured Data
Update JSON-LD scripts in page heads:
```json
{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Your Name",
    "url": "https://yourusername.github.io"
}
```

### Sitemap Updates
Update `sitemap.xml` when adding new pages:
```xml
<url>
    <loc>https://yourusername.github.io/new-page.html</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
</url>
```

## 🐛 Common Fixes

### Images Not Loading
- Check file paths (relative paths)
- Verify file extensions
- Check case sensitivity
- Ensure files uploaded

### Links Not Working
- Test all navigation links
- Check relative vs absolute paths
- Verify target files exist
- Check for typos

### Mobile Menu Issues
- Check JavaScript console for errors
- Verify mobile menu elements exist
- Test on actual mobile devices
- Ensure CSS is loading

### PDF Display Issues
- Check PDF file path and permissions
- Verify browser PDF support
- Test fallback download link
- Consider browser compatibility

## 📊 Analytics & Tracking

### Add Google Analytics
1. Get GA4 measurement ID
2. Add to `js/main.js`:
```javascript
// Google Analytics
gtag('config', 'GA_MEASUREMENT_ID');
```
3. Add tracking code to page heads

### Update Privacy Policy
- Add analytics disclosure
- Update cookie policy if needed
- Consider GDPR compliance

## 🔄 Regular Maintenance

### Monthly Tasks
- Check for broken links
- Update publications
- Review contact information
- Test contact form

### Quarterly Tasks
- Update CV
- Add new blog posts
- Review and update content
- Check performance metrics

### Annual Tasks
- Complete content review
- Update design if needed
- Review SEO performance
- Backup all files

## 🆘 Emergency Fixes

### Website Completely Down
1. Check GitHub Pages status
2. Verify repository settings
3. Check for recent changes
4. Rollback if necessary

### Critical Errors
1. Check browser console
2. Validate HTML/CSS
3. Test in different browsers
4. Create backup before fixing

### Content Emergency
1. Quick edit via GitHub web interface
2. Commit changes
3. Wait for auto-deployment
4. Verify changes are live

## 📞 Getting Help

### Before Asking for Help
1. Check this cheat sheet
2. Review main README.md
3. Check browser console for errors
4. Test in multiple browsers

### When Reporting Issues
- Include browser and version
- Describe steps to reproduce
- Share error messages
- Include screenshots if helpful

### Resources
- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [MDN Web Docs](https://developer.mozilla.org)
- [W3C Validator](https://validator.w3.org)

---

**Remember**: Always backup before making major changes!