/* ============================================
   Green Computing Survey - Main JavaScript
   ============================================ */

// ============ CONFIGURATION ============
const API_URL = "https://script.google.com/macros/s/AKfycbymWZEzyCT4kErJkLGkNDWQpPQaxz2pkS_j8JaDJucK65JvHzc6801BNW0fxr6bDrFt/exec";

// Columns to skip in charts
const IGNORE_COLUMNS = ["Timestamp", "Email", "Email Address", "Score", "Points", "Name"];

// Question-specific configuration
const QUESTION_CONFIG = [
    { 
        match: /^Age Group$/i, 
        type: 'doughnut', 
        order: ["Below 20", "21-30", "31-40", "41-50", "Above 50"], 
        title: "Age Group Distribution" 
    },
    { 
        match: /^Occupation$/i, 
        type: 'doughnut', 
        title: "Occupation Distribution" 
    },
    { 
        match: /^Location$/i, 
        type: 'bar', 
        title: "Location Distribution" 
    },
    { 
        match: /Have you heard.*Green Computing/i, 
        type: 'doughnut', 
        order: ["Yes", "No"], 
        title: "Have you heard about the concept of Green Computing?" 
    },
    { 
        match: /awareness level/i, 
        type: 'doughnut', 
        order: ["High", "Moderate", "Low"], 
        title: "How would you rate your awareness level?" 
    },
    { 
        match: /Sources of.*awareness/i, 
        type: 'bar', 
        title: "Sources of Awareness" 
    },
    { 
        match: /practices.*follow/i, 
        type: 'bar', 
        title: "Which of the following green computing practices do you follow?" 
    },
    { 
        match: /workplace.*polic/i, 
        type: 'doughnut', 
        title: "At your workplace/institution, are there policies related to:" 
    },
    { 
        match: /personally recycle|e-waste/i, 
        type: 'doughnut', 
        order: ["Always", "Sometimes", "Never"], 
        title: "Do you personally recycle or responsibly dispose of e-waste (old mobiles, laptops,batteries)?" 
    },
    { 
        match: /challenges.*adopting/i, 
        type: 'bar', 
        title: "What challenges do you face in adopting green computing practices?" 
    },
    { 
        match: /would motivate/i, 
        type: 'bar', 
        title: "What would motivate you to adopt green computing practices more actively?" 
    },
    { 
        match: /doing enough/i, 
        type: 'doughnut', 
        order: ["Yes", "No", "Not Sure"], 
        title: "Do you think Indian organizations/educational institutions are doing enough for green computing?" 
    },
    { 
        match: /measures.*prioritize/i, 
        type: 'bar', 
        title: "What measures should India prioritize for greener computing?" 
    },
    { 
        match: /willing.*pay/i, 
        type: 'doughnut', 
        order: ["Yes", "No", "Depends on the cost"], 
        title: "Would you be willing to pay slightly more for eco-friendly IT products?" 
    }
];

// ============ UTILITY FUNCTIONS ============

// Normalize string values
const normalize = (str) => (str || "").toString().trim();

// Check if column should be ignored
function isIgnored(header) {
    const lower = header.toLowerCase();
    return IGNORE_COLUMNS.some(col => lower.includes(col.toLowerCase()));
}

// Find configuration for a question
function findConfig(header) {
    return QUESTION_CONFIG.find(q => q.match && q.match.test(header)) || {};
}

// Count single-select responses
function countSingle(values, order = null) {
    const map = {};
    values.forEach(v => {
        if (v) map[v] = (map[v] || 0) + 1;
    });
    
    let labels = Object.keys(map);
    
    if (order && order.length) {
        const orderSet = new Set(order);
        const rest = labels.filter(l => !orderSet.has(l)).sort();
        labels = order.filter(o => map[o] != null).concat(rest);
    } else {
        labels.sort((a, b) => map[b] - map[a]); // Sort by count descending
    }
    
    return { 
        labels, 
        data: labels.map(l => map[l] || 0) 
    };
}

// Count multi-select responses (comma-separated)
function countMulti(values, order = null) {
    const map = {};
    
    values.forEach(v => {
        if (!v) return;
        
        // Split by comma and count each option
        v.split(",").map(s => s.trim()).filter(Boolean).forEach(opt => {
            map[opt] = (map[opt] || 0) + 1;
        });
    });
    
    // Convert to single array and use countSingle
    const expanded = Object.keys(map).flatMap(k => Array(map[k]).fill(k));
    return countSingle(expanded, order);
}

// ============ CHART FUNCTIONS ============

// Create chart card container
function createChartCard(title, wide = false) {
    const grid = document.getElementById('resultsGrid');
    
    const card = document.createElement("div");
    card.className = "chart-card" + (wide ? " chart-card-wide" : "");
    card.setAttribute("data-aos", "fade-up");
    
    const heading = document.createElement("h3");
    heading.className = "chart-title";
    heading.innerHTML = `<i class="fas fa-chart-bar"></i> ${title}`;
    
    const wrapper = document.createElement("div");
    wrapper.className = "chart-container";
    wrapper.style.height = "340px";
    
    const canvas = document.createElement("canvas");
    wrapper.appendChild(canvas);
    
    card.appendChild(heading);
    card.appendChild(wrapper);
    grid.appendChild(card);
    
    return canvas;
}

// Render chart with proper colors
function renderChart(canvas, chartType, labels, data) {
    const ctx = canvas.getContext("2d");
    
    // Generate colors for charts
    const colors = [
        'rgba(16, 185, 129, 0.8)',   // Primary green
        'rgba(59, 130, 246, 0.8)',   // Blue
        'rgba(245, 158, 11, 0.8)',   // Orange
        'rgba(34, 197, 94, 0.8)',    // Success green
        'rgba(239, 68, 68, 0.8)',    // Red
        'rgba(168, 85, 247, 0.8)',   // Purple
        'rgba(236, 72, 153, 0.8)',   // Pink
        'rgba(14, 165, 233, 0.8)',   // Cyan
        'rgba(251, 191, 36, 0.8)',   // Yellow
        'rgba(99, 102, 241, 0.8)',   // Indigo
    ];
    
    const backgroundColors = labels.map((_, i) => colors[i % colors.length]);
    const borderColors = backgroundColors.map(c => c.replace('0.8', '1'));
    
    const chartConfig = {
        type: chartType === 'bar' ? 'bar' : chartType,
        data: {
            labels: labels,
            datasets: [{
                label: 'Responses',
                data: data,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: chartType === 'doughnut' || chartType === 'pie',
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            family: "'Inter', sans-serif"
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed.y || context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },
            scales: chartType === 'bar' ? {
                x: {
                    ticks: {
                        autoSkip: false,
                        maxRotation: 45,
                        minRotation: 0,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            } : {}
        }
    };
    
    return new Chart(ctx, chartConfig);
}

// Choose default chart type based on data
function chooseDefaultType(labelsCount, isMulti) {
    if (isMulti) return 'bar';
    if (labelsCount <= 6) return 'doughnut';
    return 'bar';
}

// ============ API & DATA FUNCTIONS ============

// Fetch survey data from Google Sheets API
async function fetchSurveyData() {
    try {
        const response = await fetch(API_URL, { 
            cache: "no-store",
            headers: {
                'Accept': 'application/json'
            }
        });
        
        const contentType = response.headers.get("content-type") || "";
        
        if (!contentType.includes("application/json")) {
            const text = await response.text();
            throw new Error("API did not return JSON. Please check your Google Apps Script deployment.\n\nResponse: " + text.slice(0, 300));
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching survey data:", error);
        throw error;
    }
}

// Main function to refresh results
async function refreshResults() {
    const btn = document.querySelector('.btn-primary');
    const grid = document.getElementById('resultsGrid');
    const originalBtnText = btn?.innerHTML;
    
    try {
        // Show loading state
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Loading...';
        }
        
        if (grid) {
            grid.innerHTML = '<div class="loading-message"><i class="fas fa-spinner fa-spin"></i><p>Loading survey results...</p></div>';
        }
        
        // Fetch data
        const payload = await fetchSurveyData();
        const rows = payload.rows || payload.data || [];
        
        // Update participant count
        const participantCount = document.getElementById('participantCount');
        if (participantCount) {
            participantCount.textContent = rows.length;
        }
        
        if (!rows.length) {
            grid.innerHTML = '<div class="no-data-message"><i class="fas fa-inbox"></i><p>No survey responses yet. Be the first to participate!</p></div>';
            return;
        }
        
        // Clear grid
        grid.innerHTML = "";
        
        // Get all question headers (excluding ignored columns)
        const headers = Object.keys(rows[0]).filter(h => !isIgnored(h));
        
        // Process each question
        for (const header of headers) {
            const values = rows.map(r => normalize(r[header]));
            const nonEmpty = values.filter(v => v !== "");
            
            if (!nonEmpty.length) continue; // Skip if no responses
            
            // Get configuration
            const config = findConfig(header);
            let type = config.type || null;
            const title = config.title || header.replace(/\?/g, '').replace(/\s+/g, ' ').trim();
            const order = config.order || null;
            
            // Detect if multi-select (contains commas)
            const isMulti = nonEmpty.some(v => v.includes(","));
            
            // Count responses
            let labels, data;
            if (isMulti) {
                ({ labels, data } = countMulti(values, order));
                if (!type) type = 'bar';
            } else {
                ({ labels, data } = countSingle(values, order));
                if (!type) type = chooseDefaultType(labels.length, false);
            }
            
            // Skip if no data
            if (!labels.length) continue;
            
            // Create chart
            const isWide = (type === 'bar' && labels.length > 6);
            const canvas = createChartCard(title, isWide);
            renderChart(canvas, type, labels, data);
        }
        
        // Initialize AOS for new elements
        if (window.AOS) {
            AOS.refresh();
        }
        
    } catch (error) {
        console.error("Error refreshing results:", error);
        grid.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Unable to Load Results</h3>
                <p>${error.message}</p>
                <button class="btn btn-secondary" onclick="refreshResults()">
                    <i class="fas fa-redo"></i> Try Again
                </button>
            </div>
        `;
    } finally {
        // Reset button
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = originalBtnText;
        }
    }
}

// ============ UI INTERACTIONS ============

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Highlight active section
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Scroll to top functionality
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Contact form handler
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            // Show success message (in real app, send to backend)
            alert(`Thank you ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
            form.reset();
        });
    }
}

// ============ INITIALIZATION ============

// Initialize everything when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    console.log("Green Computing Survey - Initializing...");
    
    // Initialize UI components
    initNavigation();
    initScrollToTop();
    initContactForm();
    
    // Initialize AOS animations
    if (window.AOS) {
        AOS.init({
            once: true,
            duration: 800,
            offset: 100
        });
    }
    
    // Load survey results
    refreshResults();
    
    console.log("Green Computing Survey - Ready!");
});

// Make refreshResults available globally
window.refreshResults = refreshResults;
