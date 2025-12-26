// Sidebar Toggle
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Navigation and Role-Based Sections
const navLinks = document.querySelectorAll('.sidebar a');
const sections = document.querySelectorAll('.section');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const role = link.getAttribute('data-role');
        
        // Simulate role access (in real app, check user login)
        if (role === 'admin' || role === 'creator' || role === 'guide') {
            alert(`Accessing ${role} panel. (Simulated login required in production.)`);
        }
        
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        sidebar.classList.remove('active');
    });
});

// Show Home by Default
document.getElementById('home').classList.add('active');

// Search Functionality
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'block' : 'none';
    });
});

// Virtual Tour Simulation
const startTourBtn = document.getElementById('startTour');
const tourViewer = document.getElementById('tourViewer');
let currentSite = '';
cards.forEach(card => {
    card.addEventListener('click', () => {
        currentSite = card.getAttribute('data-site');
        document.getElementById('tour').classList.add('active');
        sections.forEach(sec => {
            if (sec.id !== 'tour') sec.classList.remove('active');
        });
    });
});
startTourBtn.addEventListener('click', () => {
    if (currentSite) {
        tourViewer.innerHTML = `<p>Starting virtual tour of ${currentSite}... (Simulate 360° with image rotation.)</p><img src="https://via.placeholder.com/600x400?text=${currentSite}+360" alt="Virtual Tour" style="width:100%; border-radius:8px;">`;
        // Simple rotation animation
        const img = tourViewer.querySelector('img');
        img.style.animation = 'rotate 10s linear infinite';
    }
});

// Add CSS for rotation (inline for demo)
const style = document.createElement('style');
style.textContent = '@keyframes rotate { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(360deg); } }';
document.head.appendChild(style);

// Discussion Forum
const commentBox = document.getElementById('commentBox');
const postCommentBtn = document.getElementById('postComment');
const commentsList = document.getElementById('commentsList');
postCommentBtn.addEventListener('click', () => {
    if (commentBox.value.trim()) {
        const li = document.createElement('li');
        li.textContent = `Enthusiast: ${commentBox.value}`;
        commentsList.appendChild(li);
        commentBox.value = '';
    }
});

// Admin Panel - Add Monument
const siteName = document.getElementById('siteName');
const siteDesc = document.getElementById('siteDesc');
const addSiteBtn = document.getElementById('addSite');
const adminList = document.getElementById('adminList');
addSiteBtn.addEventListener('click', () => {
    if (siteName.value && siteDesc.value) {
        const li = document.createElement('li');
        li.textContent = `${siteName.value}: ${siteDesc.value}`;
        adminList.appendChild(li);
        siteName.value = '';
        siteDesc.value = '';
    }
});

// Content Creator - Simple Update
const updateTourBtn = document.getElementById('updateTour');
updateTourBtn.addEventListener('click', () => {
    alert('Tour updated! (Simulates content management for virtual features.)');
});

// Tour Guide - Basic Query Response
const queryInput = document.getElementById('queryInput');
const submitQueryBtn = document.getElementById('submitQuery');
const guideResponse = document.getElementById('guideResponse');
submitQueryBtn.addEventListener('click', () => {
    const query = queryInput.value.toLowerCase();
    let response = 'General info: India has diverse heritage sites.';
    if (query.includes('taj')) {
        response = 'Taj Mahal: Built in 1632, a marble mausoleum.';
    } else if (query.includes('ajanta')) {
        response = 'Ajanta Caves: Buddhist art from 2nd century BCE.';
    }
    guideResponse.innerHTML = `<p>Guide: ${response}</p>`;
    queryInput.value = '';
});
