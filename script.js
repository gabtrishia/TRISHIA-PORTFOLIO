// script.js

// --- Basic Logged-In State Simulation ---
const LOGGED_IN_KEY = 'isLoggedIn';

function checkLoginState() {
    return localStorage.getItem(LOGGED_IN_KEY) === 'true';
}

function logInUser() {
    // Sets the state to 'true' in the browser's local storage
    localStorage.setItem(LOGGED_IN_KEY, 'true');
    // Redirects to the main content page
    window.location.href = 'index2.html'; 
}

function logOutUser() {
    // Sets the state to 'false'
    localStorage.setItem(LOGGED_IN_KEY, 'false');
    // Redirects back to the login page (the new entry point)
    window.location.href = 'login.html'; 
}


// --- Dynamic Navigation & Logo Logic ---
function updateNavigation() {
    const isLoggedIn = checkLoginState();
    const navLinksContainer = document.getElementById('nav-links');
    const logoLink = document.getElementById('logo-link');

    // Get the base filename (e.g., 'index2.html', 'about.html')
    const currentPage = window.location.pathname.split('/').pop();

    // 1. SET THE LOGO'S FUNCTIONALITY
    if (logoLink) {
        // FIXED LOGIC: Logo should ALWAYS go to the main index page (index2.html) 
        // if the user is logged in. If logged out, it stays on the auth pages.
        logoLink.href = isLoggedIn ? 'index2.html' : '#'; 

        // If on a content page (like about.html) but logged out, redirect logo to login
        if (!isLoggedIn && (currentPage !== 'login.html' && currentPage !== 'signup.html')) {
             logoLink.href = 'login.html';
        }
    }

    // 2. Clear and inject links
    if (navLinksContainer) {
        navLinksContainer.innerHTML = '';
        
        // --- LOGIC FOR LOGIN/SIGNUP PAGES (show minimal links) ---
        if (currentPage === 'login.html' || currentPage === 'signup.html') {
             let authLinks = [];
             if (currentPage === 'login.html') {
                 // On Login page, show Sign Up link
                 authLinks = [{ name: 'Sign Up', href: 'signup.html', active: true }];
             } else {
                 // On Sign Up page, show Login link
                 authLinks = [{ name: 'Login', href: 'login.html', active: true }];
             }

             // Render only the opposite auth link
             authLinks.forEach(link => {
                const listItem = document.createElement('li');
                const anchor = document.createElement('a');
                anchor.textContent = link.name;
                anchor.href = link.href;
                if (link.active) { anchor.classList.add('active'); }
                listItem.appendChild(anchor);
                navLinksContainer.appendChild(listItem);
            });
            return; // Stop here for auth pages
        }

        // --- LOGIC FOR LOGGED-IN CONTENT PAGES (index2.html, project.html, etc.) ---
        
        // This runs if the page is NOT login.html or signup.html.
        // If they are logged out, they should have been redirected by the script in index2.html, 
        // but this ensures the links are built correctly if they are logged in.

        const commonLinks = [
            { name: 'Home', href: 'index2.html', active: currentPage === 'index2.html' },
            { name: 'About', href: 'about.html', active: currentPage === 'about.html' },
            { name: 'Education', href: 'education.html', active: currentPage === 'education.html' },
            { name: 'Projects', href: 'project.html', active: currentPage === 'project.html' },
            { name: 'Labs', href: 'labs.html', active: currentPage === 'labs.html' }
        ];

        // ADD LOGOUT ONLY IF LOGGED IN
        let navigationItems = [...commonLinks];
        if (isLoggedIn) {
             const authLink = { name: 'Logout', action: logOutUser, isButton: true };
             navigationItems.push(authLink);
        }

        // Combine and render all links
        navigationItems.forEach(link => {
            const listItem = document.createElement('li');
            const anchor = document.createElement('a');
            anchor.textContent = link.name;

            if (link.isButton) {
                // Logout action
                anchor.href = '#';
                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    link.action();
                });
            } else {
                // Standard navigation link
                anchor.href = link.href;
                if (link.active) {
                    anchor.classList.add('active');
                }
            }

            listItem.appendChild(anchor);
            navLinksContainer.appendChild(listItem);
        });
    }
}

// Run the function when the page loads
document.addEventListener('DOMContentLoaded', updateNavigation);