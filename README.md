# DareDevilRiders - Adventure Tours Website

A responsive, feature-rich adventure tourism website built with **HTML5**, **Bootstrap 5**, **jQuery**, **External CSS**, and **JavaScript**.

## 📋 Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - External stylesheet with responsive design
- **Bootstrap 5** - Front-end framework for responsive layout
- **jQuery 3.6** - JavaScript library for DOM manipulation
- **Font Awesome 6.4** - Icon library
- **JavaScript ES6** - Modern JavaScript with advanced features

## 📁 Project Structure

```
DareDevilRiders/
├── index.html          # Home page with carousel
├── login.html          # Login with form validation
├── register.html       # Registration with detailed form
├── pastTours.html      # Past tours with table and search
├── futureTours.html    # Future tours with grid and filters
├── aboutUs.html        # Company information
├── style.css           # External CSS stylesheet
├── script.js           # jQuery and JavaScript file
└── README.md           # Documentation
```

## 🎯 Features

### ✨ Global Features
- **Sticky Navigation Bar** with dropdown menu
- **Bootstrap Grid System** for responsive layout
- **Font Awesome Icons** throughout the site
- **Smooth Animations** and transitions
- **Dark Mode Friendly** design
- **Accessibility** optimized
- **Mobile Responsive** - works on all devices
- **Fast Load Time** with CDN resources

### 🏠 Home Page (index.html)
- Bootstrap Carousel with 5 images
- Auto-rotating slides (5-second interval)
- Manual navigation controls
- Feature cards section
- Call-to-action buttons
- Professional footer

### 🔐 Login Page (login.html)
- Bootstrap form styling
- jQuery form validation
- Username & password fields
- "Remember me" checkbox
- Error message display
- Success alert notifications
- Redirect on successful login
- LocalStorage integration

### 📝 Registration Page (register.html)
- 8 comprehensive input fields
- jQuery validation for each field
- Age verification (18+ only)
- Email format validation
- Phone number validation (10 digits)
- Password strength requirement
- Bootstrap form controls
- Success/error alerts
- LocalStorage data persistence

### 📊 Past Tours Page (pastTours.html)
- Bootstrap responsive table
- 8 completed tours with details
- Search functionality (jQuery)
- Tour ratings with badges
- Gallery view buttons
- Summary statistics cards
- Professional table styling

### 🎫 Future Tours Page (futureTours.html)
- Bootstrap card grid layout
- 6 upcoming tours with images
- Three-level filtering:
  - Text search (jQuery)
  - Difficulty level filter
  - Price range filter
- Star ratings
- Booking functionality (jQuery)
- Responsive grid (3 cols desktop, 1 mobile)
- Dynamic tour cards

### ℹ️ About Us Page (aboutUs.html)
- Company information
- Mission & Vision statements
- Core values section
- Why choose us list
- Contact information
- Multiple sections with icons
- Professional layout

### 🎨 Styling (style.css)
- **External CSS** (1000+ lines)
- Bootstrap customization
- CSS variables for colors
- Gradient backgrounds
- Hover effects and transitions
- Responsive media queries
- Custom components
- Animation keyframes
- Dark theme footer

### ⚙️ JavaScript (script.js)
- **jQuery Framework** (500+ lines)
- Form validation
- DOM manipulation
- Event handling
- LocalStorage management
- Filter & search logic
- Alert notifications
- Keyboard shortcuts
- Performance monitoring
- Debug functions

## 🚀 Quick Start Guide

### 1. **Download Files**
   Download all files and place them in a folder named `DareDevilRiders`

### 2. **Folder Structure**
   ```
   DareDevilRiders/
   ├── *.html files
   ├── style.css
   ├── script.js
   └── README.md
   ```

### 3. **Open in Browser**
   - **Option A:** Double-click `index.html`
   - **Option B:** Use a local server (recommended)

### 4. **Local Server Setup**

   **Python 3:**
   ```bash
   python -m http.server 8000
   ```

   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```

   **Node.js:**
   ```bash
   npx http-server
   ```

   **Live Server (VS Code):**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

### 5. **Visit Website**
   Open browser to: `http://localhost:8000`

## 📚 Form Validation Rules

### Login Form
- ✅ Username: Required
- ✅ Password: Minimum 6 characters
- ✅ Remember Me: Optional checkbox

### Registration Form
- ✅ Full Name: Minimum 2 characters
- ✅ Username: Minimum 3 characters
- ✅ Email: Valid email format
- ✅ Password: Minimum 6 characters
- ✅ Phone: Exactly 10 digits
- ✅ Date of Birth: Age 18+ verification
- ✅ Gender: Required selection
- ✅ Address: Minimum 5 characters

## 🔍 jQuery Features

### Search & Filter
```javascript
// Table search on Past Tours
$('#searchTable').on('keyup', function() { ... });

// Filter tours on Future Tours
$('#filterSearch, #filterDifficulty, #filterPrice').on('change', function() { ... });
```

### Form Validation
```javascript
// Login validation
$('#loginForm').on('submit', function(e) { ... });

// Registration validation
$('#registerForm').on('submit', function(e) { ... });
```

### Booking System
```javascript
// Book tour with localStorage
$('.book-tour').on('click', function() { ... });
```

### Alerts & Notifications
```javascript
// Success alerts
showSuccessAlert('Message');

// Error alerts
showErrorAlert('Message');

// Warning alerts
showWarningAlert('Message');
```

## 💾 Data Storage (LocalStorage)

**Data Saved:**
- User registration data
- Login information
- Remembered username
- Tour bookings
- User sessions

**Accessing Data (Console):**
```javascript
// View users
console.log(JSON.parse(localStorage.getItem('users')));

// View bookings
console.log(JSON.parse(localStorage.getItem('bookings')));

// View current user
console.log(JSON.parse(localStorage.getItem('currentUser')));

// Clear all data
localStorage.clear();
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+K / Cmd+K | Focus search input |
| Escape | Clear search input |

## 🎨 Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#667eea` | Buttons, headings, links |
| Secondary | `#764ba2` | Gradients, accents |
| Success | `#10b981` | Positive actions |
| Warning | `#f59e0b` | Alerts, badges |
| Danger | `#ef4444` | Errors, warnings |
| Dark | `#1f2937` | Text, footer |

## 📱 Responsive Breakpoints

- **Desktop:** 1024px and above
- **Tablet:** 768px - 1023px
- **Mobile:** Below 768px
- **Small Mobile:** Below 480px

## 🔧 Customization Guide

### Change Primary Color
Edit in `style.css`:
```css
:root {
    --primary-color: #667eea; /* Change this */
    --secondary-color: #764ba2;
}
```

### Add New Tour
Edit in `futureTours.html`:
```html
<div class="col-md-6 col-lg-4 tour-card-wrapper">
    <div class="card tour-card">
        <!-- Copy from existing card -->
    </div>
</div>
```

### Modify Navigation Links
Edit navbar in each HTML file:
```html
<a class="nav-link" href="your-page.html">Your Page</a>
```

### Update Footer Content
Edit footer section in any HTML file

## 📊 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| IE 11 | ⚠️ Partial |
| Mobile | ✅ Full |

## 🐛 Troubleshooting

### Carousel Not Working
- Check image URLs are accessible
- Verify Bootstrap JS is loaded
- Check browser console for errors

### Forms Not Validating
- Ensure jQuery is loaded before script.js
- Check form IDs match JavaScript
- Clear browser cache

### Styles Not Applying
- Verify style.css path is correct
- Check CSS file is in same directory
- Hard refresh browser (Ctrl+Shift+R)

### LocalStorage Not Working
- Check browser allows localStorage
- Clear browser storage and retry
- Try in different browser

### jQuery Not Working
- Ensure jQuery CDN is loaded
- Check jQuery loads before script.js
- Verify jQuery version (3.6+)

## 🚀 Performance Tips

1. **Cache Resources**
   - Use browser caching
   - Minimize page loads
   - Compress images

2. **Optimize Code**
   - Minify CSS and JS
   - Remove unused code
   - Use code splitting

3. **Database Connection**
   - Implement backend API
   - Use AJAX for data
   - Reduce page refreshes

## 🔐 Security Notes

### Current (Demo)
- Data stored in LocalStorage
- No server-side validation
- Plain password storage

### For Production
- Implement backend authentication
- Use secure password hashing
- Add CSRF protection
- Implement HTTPS
- Validate all inputs server-side
- Use session tokens
- Sanitize user input

## 📈 Future Enhancements

- [ ] Backend API integration
- [ ] Database implementation
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Booking management system
- [ ] Review & rating system
- [ ] Multi-language support
- [ ] Dark mode toggle

## 📞 Support & Contact

For issues or questions:
1. Check troubleshooting section
2. Review browser console
3. Validate HTML syntax
4. Check file paths
5. Clear cache and retry

## 📄 License

This project is free for educational and personal use.

## 👨‍💻 Development Notes

### Files Used
- Bootstrap 5.3.0 (CDN)
- jQuery 3.6.0 (CDN)
- Font Awesome 6.4.0 (CDN)
- 1 External CSS file
- 1 JavaScript file

### Code Statistics
- HTML: ~2500 lines
- CSS: ~1000 lines
- JavaScript: ~600 lines
- Total: ~4100 lines

### Dependencies
- Bootstrap Framework
- jQuery Library
- Font Awesome Icons

### No Build Tools Required
- No Node.js
- No Webpack
- No Babel
- No transpiling
- Ready to use immediately

## 🎓 Learning Resources

- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.0/)
- [jQuery Docs](https://jquery.com/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Font Awesome Icons](https://fontawesome.com/icons)

## 🎉 Getting Started

1. Download all files
2. Place in a folder
3. Open index.html
4. Start exploring!

---

**Happy Adventuring with DareDevilRiders! 🏍️**

Built with ❤️ using HTML, CSS, JavaScript, Bootstrap & jQuery
