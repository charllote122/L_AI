
    document.addEventListener('DOMContentLoaded', function () {
            // Sample course data
            const courses = [
    {
        id: 1,
    title: "Web Development Fundamentals",
    instructor: "Sarah Johnson",
    description: "Learn the basics of HTML, CSS, and JavaScript to build modern, responsive websites.",
    duration: "8 weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    modules: [
    {title: "HTML Basics", duration: "2 hours" },
    {title: "CSS Styling", duration: "3 hours" },
    {title: "JavaScript Fundamentals", duration: "4 hours" },
    {title: "Responsive Design", duration: "3 hours" },
    {title: "Final Project", duration: "4 hours" }
    ]
                },
    {
        id: 2,
    title: "Data Science Essentials",
    instructor: "Michael Chen",
    description: "Introduction to data analysis, visualization, and machine learning concepts.",
    duration: "10 weeks",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    modules: [
    {title: "Python for Data Science", duration: "3 hours" },
    {title: "Data Analysis with Pandas", duration: "4 hours" },
    {title: "Data Visualization", duration: "3 hours" },
    {title: "Introduction to Machine Learning", duration: "5 hours" },
    {title: "Capstone Project", duration: "6 hours" }
    ]
                },
    {
        id: 3,
    title: "Digital Marketing Strategy",
    instructor: "Emily Rodriguez",
    description: "Master SEO, social media marketing, and content strategy to grow your business.",
    duration: "6 weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    modules: [
    {title: "SEO Fundamentals", duration: "3 hours" },
    {title: "Social Media Marketing", duration: "4 hours" },
    {title: "Content Strategy", duration: "3 hours" },
    {title: "Email Marketing", duration: "2 hours" },
    {title: "Analytics and Reporting", duration: "3 hours" }
    ]
                }
    ];

    // DOM Elements
    const coursesSection = document.getElementById('courses-section');
    const coursesGrid = document.getElementById('courses-grid');
    const courseDetail = document.getElementById('course-detail');
    const authForms = document.getElementById('auth-forms');
    const userProfile = document.getElementById('user-profile');

    // Navigation Elements
    const navHome = document.getElementById('nav-home');
    const navCourses = document.getElementById('nav-courses');
    const navProfile = document.getElementById('nav-profile');
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const exploreCoursesBtn = document.getElementById('explore-courses');

    // State
    let currentUser = null;
    let completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];

    // Initialize the application
    function init() {
        renderCourses();
    setupEventListeners();
    showSection('courses');
    updateAuthButtons();
            }

    // Render courses in the grid
    function renderCourses() {
        console.log('Rendering courses...'); // Debug log
    coursesGrid.innerHTML = '';

                courses.forEach(course => {
                    const isCompleted = completedCourses.includes(course.id);

    const courseCard = document.createElement('div');
    courseCard.className = 'course-card';
    courseCard.innerHTML = `
    <div class="course-image" style="background-image: url('${course.image}')"></div>
    <div class="course-content">
        <h3 class="course-title">${course.title}</h3>
        <p class="course-instructor">By ${course.instructor}</p>
        <p class="course-description">${course.description}</p>
        <div class="course-meta">
            <span class="course-duration"><i class="far fa-clock"></i> ${course.duration}</span>
            <span class="course-level"><i class="fas fa-signal"></i> ${course.level}</span>
        </div>
        <div class="course-actions">
            <button class="btn btn-view" data-id="${course.id}">View Details</button>
            <button class="btn ${isCompleted ? 'btn-complete' : 'btn-primary'}" data-id="${course.id}">
                ${isCompleted ? '<i class="fas fa-check"></i> Completed' : 'Mark Complete'}
            </button>
        </div>
    </div>
    `;

    coursesGrid.appendChild(courseCard);
                });
    console.log('Courses rendered:', courses.length); // Debug log
            }

    // Render course details
    function renderCourseDetail(courseId) {
                const course = courses.find(c => c.id === parseInt(courseId));
    if (!course) return;

    const isCompleted = completedCourses.includes(course.id);

    courseDetail.innerHTML = `
    <div class="back-to-courses" id="back-to-courses">
        <i class="fas fa-arrow-left"></i> Back to Courses
    </div>
    <div class="course-detail-header">
        <div class="course-detail-image" style="background-image: url('${course.image}')"></div>
        <div class="course-detail-info">
            <h2 class="course-detail-title">${course.title}</h2>
            <div class="course-detail-meta">
                <span><i class="fas fa-user"></i> ${course.instructor}</span>
                <span><i class="far fa-clock"></i> ${course.duration}</span>
                <span><i class="fas fa-signal"></i> ${course.level}</span>
            </div>
            <p class="course-detail-description">${course.description}</p>
            <button class="btn ${isCompleted ? 'btn-complete' : 'btn-primary'}" id="mark-complete" data-id="${course.id}">
                ${isCompleted ? '<i class="fas fa-check"></i> Course Completed' : 'Mark as Completed'}
            </button>
        </div>
    </div>
    <div class="modules-list">
        <h3>Course Modules</h3>
        ${course.modules.map(module => `
                            <div class="module-item">
                                <span class="module-title">${module.title}</span>
                                <span class="module-duration">${module.duration}</span>
                            </div>
                        `).join('')}
    </div>
    `;

    showSection('course-detail');
            }

    // Render login form
    function renderLoginForm() {
        authForms.innerHTML = `
                    <h2 class="auth-title">Login to Your Account</h2>
                    <form id="login-form">
                        <div class="form-group">
                            <label for="login-email">Email</label>
                            <input type="email" id="login-email" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="login-password">Password</label>
                            <input type="password" id="login-password" class="form-control" required>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
                    </form>
                    <div class="auth-switch">
                        Don't have an account? <a href="#" id="switch-to-signup">Sign up</a>
                    </div>
                `;

    showSection('auth');
            }

    // Render signup form
    function renderSignupForm() {
        authForms.innerHTML = `
                    <h2 class="auth-title">Create an Account</h2>
                    <form id="signup-form">
                        <div class="form-group">
                            <label for="signup-name">Full Name</label>
                            <input type="text" id="signup-name" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-email">Email</label>
                            <input type="email" id="signup-email" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-password">Password</label>
                            <input type="password" id="signup-password" class="form-control" required>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Sign Up</button>
                    </form>
                    <div class="auth-switch">
                        Already have an account? <a href="#" id="switch-to-login">Login</a>
                    </div>
                `;

    showSection('auth');
            }

    // Render user profile
    function renderUserProfile() {
                if (!currentUser) {
        alert('Please log in to view your profile');
    renderLoginForm();
    return;
                }

                const userCompletedCourses = courses.filter(course =>
    completedCourses.includes(course.id)
    );

    userProfile.innerHTML = `
    <div class="profile-header">
        <div class="profile-avatar">
            ${currentUser.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div class="profile-info">
            <h2>${currentUser.name}</h2>
            <p>${currentUser.email}</p>
        </div>
    </div>

    <div class="completed-courses">
        <h3>Completed Courses (${userCompletedCourses.length})</h3>
        ${userCompletedCourses.length > 0 ?
            userCompletedCourses.map(course => `
                                <div class="completed-course">
                                    <i class="fas fa-check-circle"></i>
                                    <div>
                                        <h4>${course.title}</h4>
                                        <p>By ${course.instructor}</p>
                                    </div>
                                </div>
                            `).join('') :
            '<p>You haven\'t completed any courses yet.</p>'
        }
    </div>

    <button class="btn btn-primary" id="logout-btn" style="margin-top: 2rem;">Logout</button>
    `;

    showSection('profile');
            }

    // Show a specific section
    function showSection(section) {
        // Hide all sections
        coursesSection.style.display = 'none';
    courseDetail.style.display = 'none';
    authForms.style.display = 'none';
    userProfile.style.display = 'none';

    // Show the requested section
    switch (section) {
                    case 'courses':
    coursesSection.style.display = 'block';
    break;
    case 'course-detail':
    courseDetail.style.display = 'block';
    break;
    case 'auth':
    authForms.style.display = 'block';
    break;
    case 'profile':
    userProfile.style.display = 'block';
    break;
                }
            }

    // Mark a course as completed
    function markCourseComplete(courseId) {
                if (!currentUser) {
        alert('Please log in to mark courses as completed');
    renderLoginForm();
    return;
                }

    if (!completedCourses.includes(courseId)) {
        completedCourses.push(courseId);
    localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
    renderCourses();

    // If we're on the course detail page, update that too
    if (courseDetail.style.display === 'block') {
        renderCourseDetail(courseId);
                    }

    alert('Course marked as completed!');
                } else {
        // Remove from completed if already completed
        completedCourses = completedCourses.filter(id => id !== courseId);
    localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
    renderCourses();

    // If we're on the course detail page, update that too
    if (courseDetail.style.display === 'block') {
        renderCourseDetail(courseId);
                    }

    alert('Course removed from completed courses.');
                }
            }

    // Setup event listeners
    function setupEventListeners() {
        console.log('Setting up event listeners...'); // Debug log

                // Navigation
                navHome.addEventListener('click', (e) => {
        e.preventDefault();
    showSection('courses');
                });
                navCourses.addEventListener('click', (e) => {
        e.preventDefault();
    showSection('courses');
                });
                navProfile.addEventListener('click', (e) => {
        e.preventDefault();
    renderUserProfile();
                });

    // Auth buttons
    loginBtn.addEventListener('click', renderLoginForm);
    signupBtn.addEventListener('click', renderSignupForm);
                exploreCoursesBtn.addEventListener('click', () => showSection('courses'));

                // Course grid event delegation
                coursesGrid.addEventListener('click', (e) => {
                    if (e.target.classList.contains('btn-view')) {
                        const courseId = e.target.getAttribute('data-id');
    renderCourseDetail(courseId);
                    }

    if (e.target.classList.contains('btn-primary') || e.target.classList.contains('btn-complete')) {
                        const courseId = e.target.getAttribute('data-id');
    markCourseComplete(parseInt(courseId));
                    }
                });

                // Course detail event delegation
                courseDetail.addEventListener('click', (e) => {
                    if (e.target.id === 'back-to-courses' || e.target.closest('#back-to-courses')) {
        showSection('courses');
                    }

    if (e.target.id === 'mark-complete' || e.target.closest('#mark-complete')) {
                        const courseId = e.target.getAttribute('data-id') ||
    e.target.closest('#mark-complete').getAttribute('data-id');
    markCourseComplete(parseInt(courseId));
                    }
                });

                // Auth forms event delegation
                authForms.addEventListener('click', (e) => {
                    if (e.target.id === 'switch-to-signup') {
        e.preventDefault();
    renderSignupForm();
                    }

    if (e.target.id === 'switch-to-login') {
        e.preventDefault();
    renderLoginForm();
                    }
                });

                // Login form submission
                authForms.addEventListener('submit', (e) => {
        e.preventDefault();

    if (e.target.id === 'login-form') {
                        const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Simple validation
    if (email && password) {
        currentUser = {
            name: 'Demo User',
            email: email
        };

    alert('Login successful!');
    showSection('courses');
    updateAuthButtons();
                        } else {
        alert('Please fill in all fields');
                        }
                    }

    if (e.target.id === 'signup-form') {
                        const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    // Simple validation
    if (name && email && password) {
        currentUser = {
            name: name,
            email: email
        };

    alert('Account created successfully!');
    showSection('courses');
    updateAuthButtons();
                        } else {
        alert('Please fill in all fields');
                        }
                    }
                });

                // User profile event delegation
                userProfile.addEventListener('click', (e) => {
                    if (e.target.id === 'logout-btn') {
        currentUser = null;
    alert('You have been logged out');
    showSection('courses');
    updateAuthButtons();
                    }
                });
            }

    // Update auth buttons based on login state
    function updateAuthButtons() {
                if (currentUser) {
        loginBtn.textContent = currentUser.name.split(' ')[0];
    signupBtn.textContent = 'Logout';

                    // Update logout functionality
                    signupBtn.onclick = () => {
        currentUser = null;
    alert('You have been logged out');
    showSection('courses');
    updateAuthButtons();
                    };
                } else {
        loginBtn.textContent = 'Login';
    signupBtn.textContent = 'Sign Up';

    loginBtn.onclick = renderLoginForm;
    signupBtn.onclick = renderSignupForm;
                }
            }

    // Initialize the application
    init();
        });
