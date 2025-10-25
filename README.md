# Academic Personal Website - Yuting Zhang

A professional academic personal website optimized for GitHub Pages deployment, designed for PhD students and researchers in linguistics and cognitive sciences.

## 🚀 Quick Start Guide

### 1. Upload to GitHub
1. Create a GitHub account (if you don't have one)
2. Create a new repository named `yourusername.github.io`
3. Upload all files from this website to your repository
4. Enable GitHub Pages in repository settings
5. Your website will be live at `https://yourusername.github.io`

### 2. Access Your Live Website
- **Main URL**: `https://yourusername.github.io`
- **Pages**: `/research.html`, `/publications.html`, `/blog.html`, `/cv.html`, `/contact.html`

## 📁 File Structure

```
yourname.github.io/
├── index.html              # Homepage
├── research.html           # Research page
├── publications.html       # Publications page
├── blog.html              # Blog index
├── cv.html                # CV page
├── contact.html           # Contact page
│
├── blog-posts/            # Individual blog posts
│   ├── blog-post-template.html
│   ├── adhd-research-strategies.html
│   └── [add more posts here]
│
├── css/
│   ├── style.css          # Main stylesheet
│   ├── responsive.css     # Mobile responsive styles
│   └── blog.css           # Blog-specific styles
│
├── js/
│   ├── main.js            # Main JavaScript functionality
│   ├── navigation.js      # Navigation and page transitions
│   └── animations.js      # Smooth animations and effects
│
├── images/                # Image assets
│   ├── profile-photo-placeholder.jpg
│   ├── favicon.ico
│   ├── og-image.png
│   └── placeholders/      # Template images
│
├── documents/             # Downloadable files
│   ├── cv-placeholder.pdf
│   ├── paper-placeholder.pdf
│   └── README.txt         # PDF management instructions
│
├── .gitignore            # Git ignore file
├── README.md             # This file
├── robots.txt            # SEO file
├── sitemap.xml           # SEO file
└── LICENSE               # MIT License
```

## 📝 Content Update Guide

### Adding a New Publication
1. Add your PDF to the `documents/` folder
2. Open `publications.html`
3. Find the appropriate section (Journal Articles, Conference Papers, etc.)
4. Copy an existing publication entry and modify:

```html
<div class="publication-item card" data-category="journal">
    <h3 class="publication-title">Your Paper Title</h3>
    <p class="publication-authors">
        <strong>Your Name</strong>, Co-author 1, Co-author 2
    </p>
    <p class="publication-venue">
        <em>Journal Name</em>, Volume(Issue), Pages (Year)
    </p>
    <div class="publication-links">
        <a href="documents/your-paper.pdf" class="btn btn-primary" target="_blank">📄 Download PDF</a>
        <button class="abstract-toggle btn btn-secondary">📋 Show Abstract</button>
    </div>
    <div class="publication-abstract" style="display: none;">
        <p>Your abstract text here...</p>
    </div>
</div>
```

### Adding a Blog Post
1. Create a new HTML file in `blog-posts/` folder
2. Use `blog-post-template.html` as a starting point
3. Add your post to `blog.html` grid:

```html
<article class="blog-post-card" data-category="research-notes">
    <div class="post-thumbnail">
        <img src="images/placeholders/blog-thumbnail-template.jpg" alt="Post Title">
        <span class="post-category">Research Notes</span>
    </div>
    <div class="post-content">
        <h2 class="post-title">Your Post Title</h2>
        <p class="post-excerpt">Your excerpt here...</p>
        <div class="post-meta">
            <span class="post-date">📅 Date</span>
            <span class="post-read-time">⏱️ X min read</span>
        </div>
    </div>
</article>
```

### Updating Your CV
1. Replace `documents/cv-placeholder.pdf` with your actual CV
2. Name it `cv.pdf`
3. Update the CV summary section in `cv.html` with your information

### Changing Profile Photo
1. Replace `images/profile-photo-placeholder.jpg` with your photo
2. Recommended size: 400x400px, <500KB
3. Keep the same filename or update references in HTML files

## 🎨 Customization Guide

### Changing Color Scheme
Edit `css/style.css` and modify CSS variables:

```css
:root {
    --primary-color: #4A5568;      /* Main text color */
    --secondary-color: #2D3748;    /* Darker text */
    --accent-color: #4C51BF;       /* Links and buttons */
    --background: #FFFFFF;         /* Page background */
    --background-light: #F7FAFC;   /* Section backgrounds */
}
```

### Modifying Typography
Update font families in `css/style.css`:

```css
:root {
    --font-heading: 'Inter', sans-serif;        /* Headings */
    --font-body: 'Source Sans Pro', sans-serif;  /* Body text */
    --font-mono: 'Fira Code', monospace;         /* Code text */
}
```

### Adding New Pages
1. Create a new HTML file
2. Copy the structure from an existing page
3. Add navigation link to all pages
4. Update `js/navigation.js` if needed

## 📱 Mobile Responsiveness

The website is fully responsive and includes:
- Mobile-first design approach
- Touch-friendly interface elements
- Optimized typography scaling
- Collapsible navigation menu
- Responsive images and grids

Test on multiple devices using browser developer tools.

## 🔍 SEO & Performance

### Meta Tags
All pages include:
- Title and description tags
- Open Graph tags for social media
- Twitter Card tags
- Structured data markup
- Canonical URLs

### Performance Optimizations
- Lazy loading for images
- Minified CSS and JavaScript
- Optimized image formats
- Fast loading times (<3 seconds)
- Efficient animation performance

## 🎯 Accessibility Features

- WCAG AA compliant color contrast
- Keyboard navigation support
- Screen reader compatibility
- Alt text for all images
- Semantic HTML structure
- Focus indicators
- Skip navigation links

## 🛠️ Technical Requirements

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

### No Backend Required
- Static HTML/CSS/JavaScript only
- No server-side processing
- Works with any static hosting service
- GitHub Pages optimized

## 📊 Analytics & Tracking

The website includes basic analytics through:
- LocalStorage page view tracking
- Console logging for debugging
- Performance monitoring
- User interaction tracking

To add Google Analytics:
1. Get your GA4 measurement ID
2. Add to `js/main.js` in the analytics section
3. Update privacy policy accordingly

## 🔧 Troubleshooting

### Common Issues

**Images not displaying:**
- Check file paths (use relative paths)
- Ensure proper file extensions
- Verify file permissions
- Check case sensitivity

**Navigation not working:**
- Verify all HTML files exist
- Check navigation links in all pages
- Ensure JavaScript files are loading
- Check browser console for errors

**Mobile menu not toggling:**
- Verify `main.js` is loading
- Check for JavaScript errors
- Ensure mobile menu elements exist
- Test on actual mobile devices

**PDF not loading in CV page:**
- Check PDF file path and permissions
- Verify browser PDF support
- Test fallback download link
- Consider browser compatibility

### Testing Checklist

Before making your site public:
- [ ] Test all navigation links
- [ ] Verify images load correctly
- [ ] Check mobile responsiveness
- [ ] Test contact form functionality
- [ ] Verify PDF downloads work
- [ ] Check accessibility with screen readers
- [ ] Test on multiple browsers
- [ ] Validate HTML and CSS
- [ ] Check page loading speed
- [ ] Test social media sharing

## 📚 Additional Resources

### Learning Resources
- [HTML5 Documentation](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS3 Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

### Design Resources
- [Google Fonts](https://fonts.google.com)
- [Unsplash](https://unsplash.com) - Free images
- [Font Awesome](https://fontawesome.com) - Icons
- [Coolors](https://coolors.co) - Color palette generator

### Academic Website Examples
- [Academic Website Examples](https://academicpages.github.io)
- [Best Professor Websites](https://www.coolprofessors.net)
- [Research Group Websites](https://www.researchgate.net)

## 🤝 Contributing

This website template is open source. Feel free to:
- Submit bug reports
- Suggest improvements
- Share customizations
- Create pull requests

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions about this website template:
1. Check this README file
2. Review the code comments
3. Search existing issues
4. Create a new issue for bugs or questions

## 🙏 Acknowledgments

- Inspired by modern academic website designs
- Built with accessibility and performance in mind
- Thanks to the open-source community for tools and resources
- Special thanks to all contributors and testers

---

**Last Updated**: January 2025  
**Version**: 1.0.0  
**Author**: Yuting Zhang  
**License**: MIT