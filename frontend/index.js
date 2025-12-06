// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

function saveChatHistory() {
    const chatHTML = document.getElementById("chatbot-messages").innerHTML;
    localStorage.setItem("xora_chat_history", chatHTML);
}

function loadChatHistory() {
    const saved = localStorage.getItem("xora_chat_history");
    if (saved) {
        document.getElementById("chatbot-messages").innerHTML = saved;
    }
}

// Check if user is logged in and update UI
function checkLoginStatus() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
        const userData = JSON.parse(user);
        updateNavWithProfile(userData);
    }
}

// Update navigation with profile
function updateNavWithProfile(userData) {
    const navLinks = document.querySelector('.nav-links');
    const loginBtn = navLinks.querySelector('.login-btn');

    if (loginBtn) {
        // Create profile dropdown
        const profileHTML = `
            <li class="profile-dropdown">
                <a href="profile.html" class="profile-btn" onclick="toggleProfileMenu(event)">
                    <div class="profile-avatar">
                        ${getInitials(userData.firstName, userData.lastName)}
                    </div>
                </a>
                <div class="dropdown-menu" id="profileMenu">
                    <div class="dropdown-header">
                        <strong>${userData.firstName} ${userData.lastName}</strong>
                        <small>${userData.email}</small>
                    </div>
                    <div class="dropdown-divider"></div>
                    <a href="#" onclick="logout(event)" class="dropdown-item logout-item">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </a>
                </div>
            </li>
        `;

        // Replace login button with profile
        loginBtn.parentElement.outerHTML = profileHTML;
    }
}

// Get user initials for avatar
function getInitials(firstName, lastName) {
    const firstInitial = firstName ? firstName.charAt(0).toUpperCase() : '';
    const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
    return firstInitial + lastInitial;
}

// Toggle profile dropdown menu
function toggleProfileMenu(event) {
    event.preventDefault();
    const menu = document.getElementById('profileMenu');
    menu.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const menu = document.getElementById('profileMenu');

    if (menu && !profileDropdown?.contains(event.target)) {
        menu.classList.remove('show');
    }
});

// Logout function
function logout(event) {
    event.preventDefault();

    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem("admin_token");
        alert('Logged out successfully!');
        window.location.reload();
    }
}

// Contact form submission
document.querySelector('.contact-form form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // You can add API call here to send the message
    console.log('Form submitted:', { name, email, subject, message });

    alert('Thank you for your message! I will get back to you soon.');
    e.target.reset();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    localStorage.removeItem("xora_chat_history");
    checkLoginStatus();

    // Smooth scroll for navigation links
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
});
// Open/Close Chatbot
document.getElementById("chatbot-button").onclick = () => {
    document.getElementById("chatbot-window").style.display = "flex";

    // Load old chat or show welcome
    if (localStorage.getItem("xora_chat_history")) {
        loadChatHistory();
    } else {
        document.getElementById("chatbot-messages").innerHTML = `
            <div class="msg-row">
                <img src="https://i.postimg.cc/Zn6cRX8J/logoxorra.png" class="bot-avatar">
                <div class="bot-msg-box">Hi, I'm Xora! How can I help you today?</div>
            </div>
        `;
        saveChatHistory();
    }
};


document.getElementById("chatbot-close").onclick = () => {
    document.getElementById("chatbot-window").style.display = "none";
};

// Send Message
document.getElementById("chatbot-send").onclick = sendMessage;

document.getElementById("chatbot-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
    const input = document.getElementById("chatbot-input");
    const msgBox = document.getElementById("chatbot-messages");

    const text = input.value.trim();
    if (!text) return;

    // User message bubble
    msgBox.innerHTML += `<div class="user-msg">${text}</div>`;
    input.value = "";
    msgBox.scrollTop = msgBox.scrollHeight;

    saveChatHistory();

    // Bot typing...
    const typing = document.createElement("div");
    typing.className = "msg-row";
    typing.innerHTML = `
    <img src="https://i.postimg.cc/Zn6cRX8J/logoxorra.png" class="bot-avatar">
    <div class="bot-msg-box">Typing...</div>
`;
    msgBox.appendChild(typing);

    msgBox.scrollTop = msgBox.scrollHeight;

    // API CALL TO BACKEND
    const res = await fetch("https://api.xoradiigital.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text })
    });

    const data = await res.json();

    // Replace typing with bot message
    msgBox.removeChild(typing);
    msgBox.innerHTML += `
    <div class="msg-row">
        <img src="https://i.postimg.cc/Zn6cRX8J/logoxorra.png" class="bot-avatar">
        <div class="bot-msg-box">${data.reply}</div>
    </div>
`;

    msgBox.scrollTop = msgBox.scrollHeight;

    saveChatHistory();
}
// FULL SERVICE DETAILS
const serviceData = {
    webdev: {
        title: "Web Development",
        description: `
        ✔ Custom Business Websites
        ✔ Portfolio Websites
        ✔ Company Websites
        ✔ Blog Platforms
        ✔ Custom Admin Dashboards
        ✔ API Integration
        ✔ High-performance, secure & scalable development
        `
    },

    webdesign: {
        title: "Web Design (UI/UX)",
        description: `
        ✔ Modern UI/UX Design
        ✔ Figma Prototyping
        ✔ Mobile-first layouts
        ✔ Branding + Color Systems
        ✔ Eye-catching visual design
        `
    },

    chatBot: {
        title: "Chatbot Integration",
        description: `
        ✔ AI Chatbot (Ollama + Custom Bot)
        ✔ Auto Answer Bots
        ✔ Support Chat System
        ✔ WhatsApp Chat Widget
        `
    },

    redesign: {
        title: "Website Redesign",
        description: `
        ✔ Outdated website → Modern transformation
        ✔ Speed & performance boost
        ✔ UI/UX improvement
        ✔ SEO structure fixing
        ✔ Mobile responsiveness enhancement
        `
    },

    ecom: {
        title: "E-commerce Development",
        description: `
        ✔ Custom online stores
        ✔ Payment gateway integration
        ✔ Product management system
        ✔ Secure checkout & cart
        ✔ Admin dashboard system
        `
    },

    maintenance: {
        title: "Maintenance & Support",
        description: `
        ✔ Website updates
        ✔ Bug fixing
        ✔ Security enhancements
        ✔ Backup & recovery
        ✔ Monthly & yearly support plans
        `
    },

    seo: {
        title: "Search Engine Optimization",
        description: `
    ✔ Basic SEO Setup
    ✔ On-page SEO
    ✔ Website Ranking Optimization
    ✔ Keyword Optimization
    ✔ Speed + Performance Boost
    `
    },

    hosting: {
        title: "Hosting & Deployment",
        description: `
    ✔ Domain Setup
    ✔ Hosting Setup
    ✔ SSL Installation
    ✔ Server Deployment (VPS / cPanel)
    `
    }

};
let selectedService = "";

function openService(key) {
    const modal = document.getElementById("serviceModal");
    const titleEl = document.getElementById("serviceTitle");
    const descEl = document.getElementById("serviceDescription");

    // Fill service details
    titleEl.innerText = serviceData[key].title;
    descEl.innerHTML = serviceData[key].description.replace(/\n/g, "<br>");

    // Get clicked card
    const card = document.querySelector(`[onclick="openService('${key}')"]`);

    // Read the correct service
    selectedService = card.getAttribute("data-service");

    modal.style.display = "block";
}


function closeService() {
    document.getElementById("serviceModal").style.display = "none";
}

document.getElementById("serviceStartBtn").addEventListener("click", () => {
    closeService();
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
        autoSelectService(selectedService); // <-- auto select happens here
    }, 600);
});

// Contact Form Submit Handler
async function handleContactSubmit() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
        alert('Please fill all fields!');
        return;
    }

    try {
        const res = await fetch("https://api.xoradiigital.com/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, subject, message })
        });

        const data = await res.json();

        if (data.success) {
            alert("Message sent successfully!");

            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('subject').value = '';
            document.getElementById('message').value = '';
        } else {
            alert(data.message || "Something went wrong!");
        }
    } catch (err) {
        console.error("Contact error:", err);
        alert("Server error");
    }
}


// Open Admin Panel
function openAdminPanel() {
    window.open(window.location.href.split('?')[0] + '?admin=true', '_blank');
}

// Check if admin panel should open
if (window.location.search.includes('admin=true')) {
    // Redirect to admin panel artifact
    alert('Open the "Xora Admin Panel" artifact to access admin dashboard');
}

function autoSelectService(serviceName) {
    const options = document.querySelectorAll(".custom-select .options li");
    const selectedIcon = document.querySelector(".selected-icon");
    const selectedText = document.querySelector(".selected-text");
    const realInput = document.getElementById("subject");

    options.forEach(option => {
        if (option.dataset.value === serviceName) {
            selectedIcon.innerHTML = option.querySelector("i").outerHTML;
            selectedText.textContent = option.innerText.trim();
            realInput.value = serviceName;
        }
    });
}



const customSelect = document.getElementById("customSelect");
const selectedBox = customSelect.querySelector(".selected");
const selectedIcon = customSelect.querySelector(".selected-icon");
const selectedText = customSelect.querySelector(".selected-text");
const optionsList = customSelect.querySelector(".options");
const realInput = document.getElementById("subject");

selectedBox.addEventListener("click", () => {
    customSelect.classList.toggle("active");
});

// option select logic
optionsList.querySelectorAll("li").forEach(option => {
    option.addEventListener("click", () => {

        // Get option icon + text
        const icon = option.querySelector("i").outerHTML;
        const text = option.innerText.trim();

        // Set selected box content
        selectedIcon.innerHTML = icon;
        selectedText.textContent = text;

        // Set hidden input value
        realInput.value = option.dataset.value;

        customSelect.classList.remove("active");
    });
});

// Click outside to close
document.addEventListener("click", (e) => {
    if (!customSelect.contains(e.target)) {
        customSelect.classList.remove("active");
    }
});

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transition = "0.5s";
    }, 200); // delay for smooth fade

    setTimeout(() => {
        preloader.style.display = "none";
    }, 700); // remove from screen
});

const emojiBtn = document.getElementById("emoji-btn");
const emojiBox = document.getElementById("emoji-box");
const chatInput = document.getElementById("chatbot-input");

// Emoji box toggle
emojiBtn.addEventListener("click", () => {
    emojiBox.classList.toggle("hidden");
});

// Emoji click → input me add
document.querySelectorAll("#emoji-box span").forEach(emoji => {
    emoji.addEventListener("click", () => {
        chatInput.value += emoji.textContent;
        emojiBox.classList.add("hidden");
    });
});
const tooltip = document.getElementById("chatbot-tooltip");
const botButton = document.getElementById("chatbot-button");

// Show after 1.2 sec automatically when page loads
setTimeout(() => {
    tooltip.classList.add("show");
}, 1200);

// Jab user bot button par hover kare to show
botButton.addEventListener("mouseenter", () => {
    tooltip.classList.add("show");
});

// Hover hatne par hide
botButton.addEventListener("mouseleave", () => {
    tooltip.classList.remove("show");
});

let topBtn = document.getElementById("scrollTopBtn");

// Show button after scrolling 200px
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

// Click → Scroll to top
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

