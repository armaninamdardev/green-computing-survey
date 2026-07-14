# 🌿 Green Computing Practices Survey

A modern, responsive web application for conducting research on green computing practices and sustainable IT solutions. This project is designed as a college field research initiative to understand and promote eco-friendly technology adoption.

## 🎯 Project Overview

This website provides a comprehensive platform for:
- **Educating users** about green computing principles and environmental impact
- **Collecting survey data** through Google Forms integration
- **Visualizing results** in real-time with interactive charts
- **Promoting sustainable IT practices** across academic and professional environments

## ✨ Features

### Currently Implemented

#### 1. **Landing Page & Hero Section**
- Animated background with floating eco-friendly icons
- Live participant counter (updates from survey data)
- Key statistics showcasing environmental impact
- Smooth scroll navigation
- Responsive design for all devices

#### 2. **About Section**
- Explanation of green computing principles
- Three core pillars: Environmental Responsibility, Energy Efficiency, Sustainable Lifecycle
- Interactive cards with hover animations

#### 3. **Impact Visualization**
- Environmental statistics (Carbon Emissions, E-waste, Energy Consumption, Water Usage)
- Key green computing practices with detailed descriptions
- 6 recommended practices with icon-based presentation

#### 4. **Survey Integration**
- Embedded Google Forms for data collection
- Seamless user experience
- Mobile-responsive form layout

#### 5. **Results Dashboard** ⭐
- **Real-time data fetching** from Google Sheets API
- **Automatic chart generation** for all survey questions
- **Smart chart type selection**:
  - Doughnut charts for categorical data (≤6 options)
  - Bar charts for longer lists or multi-select questions
- **Support for multi-select questions** (comma-separated values)
- **Configurable question mapping** with custom titles and sorting
- **Live participant count** display
- **Refresh functionality** to update data on demand
- **Beautiful data visualization** with Chart.js
- **Error handling** with user-friendly messages

#### 6. **Contact Section**
- Contact form for inquiries
- Project information display
- Social media links
- Newsletter subscription

#### 7. **Professional UI/UX**
- Modern gradient color scheme (Green + Blue)
- AOS (Animate On Scroll) animations
- Font Awesome icons throughout
- Smooth transitions and hover effects
- Fixed navigation with scroll detection
- Scroll-to-top button

## 🚀 Live Features

### Functional Entry Points

| Path | Description | Parameters |
|------|-------------|------------|
| `/` | Home page with hero section | None |
| `/#about` | Information about green computing | None |
| `/#impact` | Environmental impact statistics | None |
| `/#survey` | Embedded Google Form | None |
| `/#results` | Real-time survey results dashboard | None |
| `/#contact` | Contact form and information | None |

### API Integration

**Google Sheets API Endpoint:**
```
https://script.google.com/macros/s/AKfycbymWZEzyCT4kErJkLGkNDWQpPQaxz2pkS_j8JaDJucK65JvHzc6801BNW0fxr6bDrFt/exec
```

**Data Flow:**
1. Users fill out Google Form
2. Responses stored in Google Sheets
3. Apps Script web app exposes data as JSON
4. Website fetches and visualizes data in real-time

## 📊 Survey Questions Tracked

The results page automatically displays charts for the following questions:

1. **Age Group** - Distribution across age categories
2. **Occupation** - Professional backgrounds of respondents
3. **Location** - Geographic distribution
4. **Awareness of Green Computing** - Yes/No responses
5. **Awareness Level** - High/Moderate/Low categorization
6. **Sources of Awareness** - Multi-select (Media, Education, Work, etc.)
7. **Green Practices Followed** - Multi-select current practices
8. **Workplace E-waste Policies** - Institutional policy awareness
9. **Personal E-waste Management** - Always/Sometimes/Never
10. **Challenges in Adoption** - Multi-select barriers
11. **Motivational Factors** - What would encourage adoption
12. **Organizations Doing Enough?** - Yes/No/Not Sure
13. **Priority Measures for India** - Policy recommendations
14. **Willingness to Pay More** - For eco-friendly products

## 🛠️ Technical Stack

### Frontend Technologies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Variables
- **JavaScript (ES6+)** - Client-side logic and API integration

### Libraries & CDNs
- **Chart.js** - Data visualization (`cdn.jsdelivr.net`)
- **Font Awesome 6** - Icon library
- **AOS (Animate On Scroll)** - Scroll animations
- **Google Fonts** - Poppins & Inter fonts

### External Services
- **Google Forms** - Survey data collection
- **Google Sheets** - Data storage
- **Google Apps Script** - API endpoint for data export

## 📁 Project Structure

```
green-computing-survey/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Complete styling
├── js/
│   └── main.js            # JavaScript logic & API integration
└── README.md              # Documentation
```

## 🔧 Setup & Configuration

### 1. Clone or Download the Project

```bash
# No build process required - pure HTML/CSS/JS
```

### 2. Configure Google Forms Integration

Update the Google Form embed URL in `index.html`:
```html
<iframe src="YOUR_GOOGLE_FORM_EMBED_URL" ...></iframe>
```

### 3. Configure API Endpoint

Update the API URL in `js/main.js`:
```javascript
const API_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";
```

### 4. Deploy

Simply upload all files to any web hosting service:
- GitHub Pages
- Netlify
- Vercel
- Traditional web hosting

**No server-side processing required!**

## 🎨 Customization

### Changing Color Scheme

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #10b981;      /* Main green */
    --secondary-color: #3b82f6;    /* Blue accent */
    --dark-bg: #0f172a;            /* Dark sections */
    /* ... more variables */
}
```

### Adding New Survey Questions

1. Add question to your Google Form
2. Configure display in `js/main.js`:
```javascript
const QUESTION_CONFIG = [
    { 
        match: /Your Question Pattern/i, 
        type: 'bar',           // or 'doughnut'
        order: ["Option1", "Option2"],  // optional
        title: "Display Title" 
    },
    // ... add more
];
```

### Chart Types

- **`doughnut`** - Best for 2-6 options (Yes/No, age groups)
- **`bar`** - Best for longer lists or multi-select
- **`pie`** - Alternative to doughnut (less used)

## 📈 Data Management

### Google Sheets Structure

Your Google Sheet should have columns:
- Timestamp (auto-generated)
- Question 1 column
- Question 2 column
- ... (one column per question)

### Apps Script Setup

Deploy the provided Apps Script as a web app:
1. Tools → Script Editor
2. Paste the script code
3. Deploy → New deployment
4. Set access to "Anyone"
5. Copy the web app URL

## 🐛 Troubleshooting

### Charts Not Displaying

**Issue:** Results section shows "Loading..." indefinitely

**Solutions:**
1. Check browser console for errors (F12)
2. Verify API URL is correct in `js/main.js`
3. Ensure Google Apps Script is deployed as web app with public access
4. Check CORS settings (should work by default for Apps Script)
5. Verify Google Sheets has data

### API Returns Error

**Issue:** "API did not return JSON" error

**Solutions:**
1. Check Apps Script deployment settings
2. Ensure script has correct permissions
3. Test API URL directly in browser
4. Verify sheet name in Apps Script matches actual sheet

### Form Not Loading

**Issue:** Google Form doesn't appear

**Solutions:**
1. Check iframe `src` attribute in HTML
2. Ensure Google Form is set to "Allow responses"
3. Check for browser extensions blocking iframes
4. Try using the direct form link instead of embed

## 🚀 Next Steps & Recommendations

### Features to Implement

1. **Data Export**
   - Add CSV download functionality
   - PDF report generation
   - Chart image export

2. **Advanced Analytics**
   - Trend analysis over time
   - Cross-question correlation
   - Demographic filtering

3. **User Accounts**
   - Login system for researchers
   - Save custom report configurations
   - Track survey completion rates

4. **Multilingual Support**
   - Add language switcher
   - Translate UI elements
   - Support regional data

5. **Email Notifications**
   - Alert admins of new submissions
   - Send summary reports
   - Survey completion confirmations

6. **Comparison Features**
   - Compare data across time periods
   - Institution-wise comparison
   - Benchmark against industry standards

## 🔐 Privacy & Security

- No personal data stored on website
- All data managed through Google Forms/Sheets
- HTTPS recommended for production
- No cookies or tracking by default
- Contact form data should be sent to secure backend (currently demo only)

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is created for educational and research purposes. Feel free to use and modify for academic projects.

## 👥 Credits

**Project Type:** College Field Research Initiative  
**Focus Area:** Environmental Computing & Sustainable IT  
**Technologies:** HTML5, CSS3, JavaScript, Chart.js, Google Forms/Sheets

## 🤝 Contributing

To contribute or report issues:
1. Test the website thoroughly
2. Document any bugs with screenshots
3. Suggest improvements with clear descriptions
4. Follow existing code style and structure

## 📞 Contact

For questions or collaboration:
- **Email:** greencomputing@research.edu
- **Institution:** College Field Research Project
- **Team:** Environmental Computing Division

---

## 🎯 Quick Start Guide

1. **Open `index.html`** in a web browser
2. **Navigate** through different sections using the menu
3. **Fill the survey** in the Survey section
4. **View results** in the Results section (click Refresh to update)
5. **Contact us** using the contact form

**That's it! No installation, no dependencies, no build process.** 🚀

---

**Built with 💚 for a sustainable future**
