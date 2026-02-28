// Chức năng Đánh Dấu Truyện
// Lưu vào localStorage

// Lấy danh sách truyện đã đánh dấu
function getBookmarks() {
    const bookmarks = localStorage.getItem('bookmarkedStories');
    return bookmarks ? JSON.parse(bookmarks) : [];
}

// Lưu danh sách truyện đã đánh dấu
function saveBookmarks(bookmarks) {
    localStorage.setItem('bookmarkedStories', JSON.stringify(bookmarks));
}

// Kiểm tra truyện đã được đánh dấu chưa
function isBookmarked(storyId) {
    const bookmarks = getBookmarks();
    return bookmarks.includes(parseInt(storyId));
}

// Thêm truyện vào danh sách đánh dấu
function addBookmark(storyId) {
    const bookmarks = getBookmarks();
    const id = parseInt(storyId);
    
    if (!bookmarks.includes(id)) {
        bookmarks.push(id);
        saveBookmarks(bookmarks);
        return true;
    }
    return false;
}

// Xóa truyện khỏi danh sách đánh dấu
function removeBookmark(storyId) {
    let bookmarks = getBookmarks();
    const id = parseInt(storyId);
    
    bookmarks = bookmarks.filter(bid => bid !== id);
    saveBookmarks(bookmarks);
    return true;
}

// Toggle bookmark (bật/tắt)
function toggleBookmark(storyId) {
    if (isBookmarked(storyId)) {
        removeBookmark(storyId);
        return false; // Đã xóa
    } else {
        addBookmark(storyId);
        return true; // Đã thêm
    }
}

// Lấy thông tin các truyện đã đánh dấu
function getBookmarkedStories() {
    const bookmarks = getBookmarks();
    const bookmarkedStories = [];
    
    // Giả sử có biến stories global từ script.js
    if (typeof stories !== 'undefined') {
        bookmarks.forEach(id => {
            const story = stories.find(s => s.id === id);
            if (story) {
                bookmarkedStories.push(story);
            }
        });
    }
    
    return bookmarkedStories;
}

// Đếm số truyện đã đánh dấu
function getBookmarkCount() {
    return getBookmarks().length;
}

// Cập nhật UI button đánh dấu
function updateBookmarkButton(storyId, buttonElement) {
    if (!buttonElement) return;
    
    if (isBookmarked(storyId)) {
        buttonElement.textContent = '❤️ Đã Đánh Dấu';
        buttonElement.classList.add('bookmarked');
        buttonElement.classList.remove('btn-secondary');
        buttonElement.classList.add('btn-bookmarked');
    } else {
        buttonElement.textContent = '🤍 Đánh Dấu';
        buttonElement.classList.remove('bookmarked');
        buttonElement.classList.remove('btn-bookmarked');
        buttonElement.classList.add('btn-secondary');
    }
}

// Xử lý sự kiện click nút đánh dấu
function handleBookmarkClick(storyId, buttonElement) {
    const added = toggleBookmark(storyId);
    updateBookmarkButton(storyId, buttonElement);
    
    if (added) {
        showNotification('✅ Đã thêm vào danh sách đánh dấu!');
    } else {
        showNotification('❌ Đã xóa khỏi danh sách đánh dấu!');
    }
}

// Hiển thị thông báo
function showNotification(message) {
    // Tạo notification element
    const notification = document.createElement('div');
    notification.className = 'bookmark-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;
    
    // Thêm CSS animation
    if (!document.getElementById('bookmark-notification-style')) {
        const style = document.createElement('style');
        style.id = 'bookmark-notification-style';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
            .btn-bookmarked {
                background: #e91e63 !important;
                color: white !important;
                border-color: #e91e63 !important;
            }
            .btn-bookmarked:hover {
                background: #c2185b !important;
                border-color: #c2185b !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Export functions cho global scope
if (typeof window !== 'undefined') {
    window.getBookmarks = getBookmarks;
    window.isBookmarked = isBookmarked;
    window.addBookmark = addBookmark;
    window.removeBookmark = removeBookmark;
    window.toggleBookmark = toggleBookmark;
    window.getBookmarkedStories = getBookmarkedStories;
    window.getBookmarkCount = getBookmarkCount;
    window.updateBookmarkButton = updateBookmarkButton;
    window.handleBookmarkClick = handleBookmarkClick;
}