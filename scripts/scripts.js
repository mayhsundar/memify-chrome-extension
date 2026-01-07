// ==================== CONSTANTS ====================
const MEME_API_BASE = 'https://meme-api.com/gimme';
const STORAGE_KEYS = {
    FAVORITES: 'memify_favorites',
    THEME: 'memify_theme',
    CATEGORY: 'memify_category'
};

// ==================== STATE ====================
let currentMeme = null;
let favorites = [];
let isDarkMode = false;

// ==================== DOM ELEMENTS ====================
const elements = {
    themeToggle: document.getElementById('themeToggle'),
    categorySelect: document.getElementById('categorySelect'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    memeContent: document.getElementById('memeContent'),
    memeImage: document.getElementById('memeImage'),
    memeTitle: document.getElementById('memeTitle'),
    memeTitle: document.getElementById('memeTitle'),
    errorContainer: document.getElementById('errorContainer'),
    errorMessage: document.getElementById('errorMessage'),
    getNewMeme: document.getElementById('getNewMeme'),
    saveMeme: document.getElementById('saveMeme'),
    shareMeme: document.getElementById('shareMeme'),
    viewFavorites: document.getElementById('viewFavorites'),
    favoritesCount: document.getElementById('favoritesCount'),
    favoritesSection: document.getElementById('favoritesSection'),
    closeFavorites: document.getElementById('closeFavorites'),
    favoritesGrid: document.getElementById('favoritesGrid'),
    lightbox: document.getElementById('lightbox'),
    lightboxImage: document.getElementById('lightboxImage'),
    lightboxClose: document.getElementById('lightboxClose')
};

// ==================== INITIALIZATION ====================
window.addEventListener('load', async () => {
    await loadSettings();
    await loadFavorites();
    attachEventListeners();
    await fetchMeme();
});

// ==================== SETTINGS MANAGEMENT ====================
async function loadSettings() {
    try {
        const result = await chrome.storage.local.get([STORAGE_KEYS.THEME, STORAGE_KEYS.CATEGORY]);

        isDarkMode = result[STORAGE_KEYS.THEME] === 'dark';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        if (result[STORAGE_KEYS.CATEGORY]) {
            elements.categorySelect.value = result[STORAGE_KEYS.CATEGORY];
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

async function saveTheme(theme) {
    try {
        await chrome.storage.local.set({ [STORAGE_KEYS.THEME]: theme });
    } catch (error) {
        console.error('Error saving theme:', error);
    }
}

async function saveCategory(category) {
    try {
        await chrome.storage.local.set({ [STORAGE_KEYS.CATEGORY]: category });
    } catch (error) {
        console.error('Error saving category:', error);
    }
}

// ==================== FAVORITES MANAGEMENT ====================
async function loadFavorites() {
    try {
        const result = await chrome.storage.local.get(STORAGE_KEYS.FAVORITES);
        favorites = result[STORAGE_KEYS.FAVORITES] || [];
        updateFavoritesCount();
    } catch (error) {
        console.error('Error loading favorites:', error);
        favorites = [];
    }
}

async function saveFavorites() {
    try {
        await chrome.storage.local.set({ [STORAGE_KEYS.FAVORITES]: favorites });
        updateFavoritesCount();
    } catch (error) {
        console.error('Error saving favorites:', error);
    }
}

function updateFavoritesCount() {
    elements.favoritesCount.textContent = favorites.length;
}

async function addToFavorites() {
    if (!currentMeme) return;

    const isFavorite = favorites.some(fav => fav.url === currentMeme.url);

    if (isFavorite) {
        favorites = favorites.filter(fav => fav.url !== currentMeme.url);
        elements.saveMeme.classList.remove('active');
        showNotification('Removed from favorites', 'info');
    } else {
        favorites.push({
            url: currentMeme.url,
            title: currentMeme.title,
            author: currentMeme.author,
            postLink: currentMeme.postLink,
            timestamp: Date.now()
        });
        elements.saveMeme.classList.add('active');
        showNotification('Added to favorites!', 'success');
    }

    await saveFavorites();
}

function checkIfFavorite() {
    if (!currentMeme) return;

    const isFavorite = favorites.some(fav => fav.url === currentMeme.url);
    if (isFavorite) {
        elements.saveMeme.classList.add('active');
    } else {
        elements.saveMeme.classList.remove('active');
    }
}

// ==================== MEME FETCHING ====================
async function fetchMeme() {
    try {
        showLoading();
        hideError();

        const category = elements.categorySelect.value;
        const url = `${MEME_API_BASE}/${category}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (!data.url) {
            throw new Error('Invalid response from API');
        }

        currentMeme = {
            url: data.url,
            title: data.title || 'Untitled Meme',
            author: data.author || 'Anonymous',
            postLink: data.postLink || '',
            subreddit: data.subreddit || category
        };

        displayMeme();
        checkIfFavorite();

    } catch (error) {
        console.error('Error fetching meme:', error);
        showError('Failed to load meme. Please try again!');
    }
}

function displayMeme() {
    if (!currentMeme) return;

    elements.memeImage.src = currentMeme.url;
    elements.memeImage.alt = currentMeme.title;
    elements.memeTitle.textContent = currentMeme.title;
    elements.memeTitle.textContent = currentMeme.title;

    elements.loadingSpinner.style.display = 'none';
    elements.memeContent.style.display = 'block';
    elements.errorContainer.style.display = 'none';
}

function showLoading() {
    elements.loadingSpinner.style.display = 'block';
    elements.memeContent.style.display = 'none';
    elements.errorContainer.style.display = 'none';
}

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorContainer.style.display = 'block';
    elements.loadingSpinner.style.display = 'none';
    elements.memeContent.style.display = 'none';
}

function hideError() {
    elements.errorContainer.style.display = 'none';
}

// ==================== FAVORITES VIEW ====================
function showFavorites() {
    elements.favoritesSection.style.display = 'block';
    renderFavorites();
}

function hideFavorites() {
    elements.favoritesSection.style.display = 'none';
}

function renderFavorites() {
    if (favorites.length === 0) {
        elements.favoritesGrid.innerHTML = '<p class="empty-state">No favorites yet! Start saving memes you love.</p>';
        return;
    }

    elements.favoritesGrid.innerHTML = favorites
        .sort((a, b) => b.timestamp - a.timestamp)
        .map((fav, index) => `
            <div class="favorite-item" data-index="${index}">
                <img src="${fav.url}" alt="${fav.title}" loading="lazy">
                <button class="remove-btn" data-index="${index}" title="Remove from favorites">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');

    // Attach event listeners to favorite items
    document.querySelectorAll('.favorite-item img').forEach(img => {
        img.addEventListener('click', (e) => {
            const index = parseInt(e.target.closest('.favorite-item').dataset.index);
            loadFavorite(index);
        });
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const index = parseInt(e.currentTarget.dataset.index);
            await removeFavorite(index);
        });
    });
}

function loadFavorite(index) {
    const fav = favorites[index];
    if (!fav) return;

    currentMeme = {
        url: fav.url,
        title: fav.title,
        author: fav.author,
        postLink: fav.postLink,
        subreddit: fav.subreddit || 'memes'
    };

    displayMeme();
    checkIfFavorite();
    hideFavorites();
}

async function removeFavorite(index) {
    favorites.splice(index, 1);
    await saveFavorites();
    renderFavorites();
    checkIfFavorite();
    showNotification('Removed from favorites', 'info');
}

// ==================== SHARING ====================
async function shareMeme() {
    if (!currentMeme) return;

    const shareData = {
        title: currentMeme.title,
        text: `Check out this meme: ${currentMeme.title}`,
        url: currentMeme.postLink || currentMeme.url
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
            showNotification('Shared successfully!', 'success');
        } else {
            // Fallback to clipboard
            await navigator.clipboard.writeText(currentMeme.url);
            showNotification('Link copied to clipboard!', 'success');
        }
    } catch (error) {
        if (error.name !== 'AbortError') {
            console.error('Error sharing:', error);
            // Try clipboard as fallback
            try {
                await navigator.clipboard.writeText(currentMeme.url);
                showNotification('Link copied to clipboard!', 'success');
            } catch (clipboardError) {
                showNotification('Failed to share', 'error');
            }
        }
    }
}

// ==================== THEME TOGGLE ====================
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');

    if (isDarkMode) {
        elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        saveTheme('dark');
    } else {
        elements.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        saveTheme('light');
    }
}

// ==================== NOTIFICATIONS ====================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#667eea'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-size: 14px;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add notification animations to the page
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ==================== EVENT LISTENERS ====================
function attachEventListeners() {
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.getNewMeme.addEventListener('click', fetchMeme);
    elements.saveMeme.addEventListener('click', addToFavorites);
    elements.shareMeme.addEventListener('click', shareMeme);
    elements.viewFavorites.addEventListener('click', showFavorites);
    elements.closeFavorites.addEventListener('click', hideFavorites);

    elements.categorySelect.addEventListener('change', async (e) => {
        await saveCategory(e.target.value);
        await fetchMeme();
    });

    // Image loading error handler
    elements.memeImage.addEventListener('error', () => {
        showError('Failed to load image. Trying another meme...');
        setTimeout(fetchMeme, 2000);
    });

    // Lightbox handlers
    elements.memeImage.addEventListener('click', openLightbox);
    elements.lightbox.addEventListener('click', closeLightbox);
    elements.lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });
    elements.lightboxImage.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing when clicking the image itself
    });
}

// ==================== LIGHTBOX ====================
function openLightbox() {
    if (!currentMeme || !currentMeme.url) return;

    elements.lightboxImage.src = currentMeme.url;
    elements.lightbox.classList.add('active');
}

function closeLightbox() {
    elements.lightbox.classList.remove('active');
}
