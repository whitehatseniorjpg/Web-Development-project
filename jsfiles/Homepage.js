// Theme Toggle Functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'light' ? '🌙' : '☀️';
        themeToggle.setAttribute('title', theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
    }
}

// Search Functionality
function searchMonuments() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const monuments = document.querySelectorAll('.Product');
    let visibleCount = 0;

    monuments.forEach(monument => {
        const title = monument.querySelector('h3').textContent.toLowerCase();
        const description = monument.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            monument.style.display = 'block';
            monument.style.animation = 'fadeIn 0.3s ease-in';
            visibleCount++;
        } else {
            monument.style.display = 'none';
        }
    });

    // Show/hide no results message
    updateNoResultsMessage(visibleCount, searchTerm);
}

function updateNoResultsMessage(count, searchTerm) {
    let noResultsMsg = document.getElementById('no-results-message');
    
    if (count === 0 && searchTerm !== '') {
        if (!noResultsMsg) {
            noResultsMsg = document.createElement('div');
            noResultsMsg.id = 'no-results-message';
            noResultsMsg.className = 'no-results';
            document.querySelector('.gallery-container').appendChild(noResultsMsg);
        }
        noResultsMsg.textContent = `No monuments found for "${searchTerm}"`;
        noResultsMsg.style.display = 'block';
    } else if (noResultsMsg) {
        noResultsMsg.style.display = 'none';
    }
}

function clearSearch() {
    const searchInput = document.getElementById('search-input');
    searchInput.value = '';
    searchMonuments();
    searchInput.focus();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    
    // Add event listener for search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', searchMonuments);
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Escape') {
                clearSearch();
            }
        });
    }
    
    // Add event listener for theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});
