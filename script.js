// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeSearch();
    initializeNotifications();
    initializeSidebar();
});

// Tab Functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName + '-tab').classList.add('active');
        });
    });
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('main-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            console.log('Searching for:', searchTerm);
            // Add your search logic here
        });
    }
}

// Notifications
function initializeNotifications() {
    const notificationBtn = document.getElementById('notifications-btn');
    
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            alert('Notifications:\n\n1. New appointment scheduled\n2. Lab results ready\n3. Patient message received');
        });
    }
}

// Sidebar Toggle for Mobile
function initializeSidebar() {
    // Create mobile menu button if it doesn't exist
    if (window.innerWidth <= 968) {
        createMobileMenuButton();
    }

    window.addEventListener('resize', function() {
        if (window.innerWidth <= 968) {
            if (!document.querySelector('.mobile-menu-btn')) {
                createMobileMenuButton();
            }
        } else {
            const mobileBtn = document.querySelector('.mobile-menu-btn');
            if (mobileBtn) {
                mobileBtn.remove();
            }
        }
    });
}

function createMobileMenuButton() {
    const topBar = document.querySelector('.top-bar');
    const sidebar = document.querySelector('.sidebar');
    
    if (!document.querySelector('.mobile-menu-btn')) {
        const menuBtn = document.createElement('button');
        menuBtn.className = 'icon-btn mobile-menu-btn';
        menuBtn.innerHTML = '<i data-lucide="menu"></i>';
        
        topBar.insertBefore(menuBtn, topBar.firstChild);
        
        menuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', function(e) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });

        // Reinitialize Lucide icons
        lucide.createIcons();
    }
}

// Navigation Active State
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));
        
        // Add active class to clicked item
        this.classList.add('active');
    });
});

// Appointment Actions
const appointmentItems = document.querySelectorAll('.appointment-item');
appointmentItems.forEach(item => {
    item.addEventListener('click', function() {
        console.log('Appointment clicked');
        // Add appointment details modal or navigation
    });
});

// Record Actions
const recordDownloadBtns = document.querySelectorAll('.record-actions .icon-btn-small');
recordDownloadBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const icon = this.querySelector('i').getAttribute('data-lucide');
        
        if (icon === 'download') {
            console.log('Downloading record...');
            alert('Download started');
        } else if (icon === 'eye') {
            console.log('Viewing record...');
            alert('Opening record viewer...');
        }
    });
});

// Logout Functionality
const logoutBtn = document.querySelector('.logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            console.log('Logging out...');
            // Add logout logic here
        }
    });
}

// Edit Patient Details
const editBtns = document.querySelectorAll('.card-actions .icon-btn-small');
editBtns.forEach(btn => {
    const icon = btn.querySelector('i');
    if (icon && icon.getAttribute('data-lucide') === 'edit') {
        btn.addEventListener('click', function() {
            console.log('Edit mode activated');
            alert('Edit mode - Feature coming soon!');
        });
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Dynamic Time Update
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    console.log('Current time:', timeString);
}

// Update time every minute
setInterval(updateTime, 60000);
updateTime();
