# P2N Automation Website

A professional website for P2N Automation - Industrial Automation & Training Solutions based in Dabok, Udaipur.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean design with blue, black, and white color palette
- **Smooth Animations**: Engaging scroll animations and transitions
- **Contact Form**: PHP-powered contact form with validation
- **Team Section**: Showcases team members with LinkedIn integration
- **Services & Training**: Detailed sections for automation services and training programs

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- JavaScript (Vanilla JS)
- PHP (for contact form)
- Font Awesome Icons

## Setup Instructions

### 1. Basic Setup (Static Website)

Simply upload all files to your web server:
- `index.html`
- `styles.css`
- `script.js`
- `contact.php`

### 2. Contact Form Configuration

Edit `contact.php` and update the following:

```php
$to = "your-email@p2nautomation.com"; // Change to your actual email
```

### 3. Database Setup (Optional)

If you want to save contact form submissions to a database:

1. Create a MySQL database
2. Update database credentials in `contact.php`:
   ```php
   $servername = "localhost";
   $username = "your_db_username";
   $password = "your_db_password";
   $dbname = "your_db_name";
   ```
3. Run the SQL query provided in `contact.php` to create the `contact_submissions` table

### 4. Email Configuration

Ensure your server has mail functionality enabled. For better email delivery, consider using:
- SMTP configuration
- Email services like SendGrid, Mailgun, or AWS SES

## Customization

### Colors

The color palette is defined in CSS variables in `styles.css`:

```css
:root {
    --primary-blue: #0066cc;
    --dark-blue: #003d7a;
    --light-blue: #4d94ff;
    --black: #0a0a0a;
    --white: #ffffff;
}
```

### Content

- Update company information in `index.html`
- Add team member photos by replacing the placeholder icons
- Modify services and training programs as needed

### Images

Replace placeholder icons with actual images:
1. Add images to an `images/` folder
2. Update the image sources in HTML
3. Adjust CSS accordingly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Optimization

For production deployment:
1. Minify CSS and JavaScript files
2. Optimize images
3. Enable GZIP compression
4. Use a CDN for Font Awesome
5. Implement caching headers

## Security Recommendations

1. Add CSRF protection to the contact form
2. Implement rate limiting
3. Use HTTPS
4. Sanitize all user inputs (already implemented)
5. Keep PHP updated

## Contact Information

**P2N Automation**
- Location: Dabok, Udaipur, Rajasthan, India
- Email: p2nautomation@gmail.com
- Instagram: [@p2n_automation](https://www.instagram.com/p2n_automation)

**Phone Numbers:**
- Pratap Singh Naruka: +91 6367398035
- Rizwan Shah: +91 70008 89080
- Mohammed Furqan: +91 8690878321
- A. Latif Khan: +91 94617 86467

## Team LinkedIn Profiles

- Pratap Singh Naruka: [LinkedIn](https://www.linkedin.com/in/pratap-singh-naruka-310b14258)
- Mohammed Furqan: [LinkedIn](https://www.linkedin.com/in/mohammed-furqan-abc077)
- A. Latif Khan: [LinkedIn](https://www.linkedin.com/in/a-latif-khan-39ab54151)
- Rizwan Shah: [LinkedIn](https://www.linkedin.com/in/rizwan-shah-8631a8259)

## License

© 2025 P2N Automation. All rights reserved.
