// Dữ liệu truyện mẫu
const stories = [
    {
        id: 1,
        title: "Khôn Ninh",
        author: "Thời Kính",
        desc: "Hậu cung của hoàng đế, là hậu cung của ta. Triều đình của hoàng đế, là trường săn của ta. Kiếp trước, Khương Tuyết Ninh là Mary Sue tiêu chuẩn, vì bảo tọa hoàng hậu, thông đồng khắp nơi, khuấy đảo trời đất.",
        views: 15000,
        chapters: 15,
        category: "Ngôn Tình, Trọng Sinh",
        isHot: true,
        image: "images/id1.jpg"
    },
    {
        id: 2,
        title: "Thần Đạo Đan Tôn",
        author: "Cô Đơn Địa Phi",
        desc: "Lăng Hàn - Một Đan Đế đại danh đỉnh định mang trong thân mình tuyệt thế công pháp vì truy cầu bước cuối, xé bỏ tấm màn thành thần nhưng thất bại đã phải bỏ mình. Thế nhưng, Lăng Hàn đã được trọng sinh.",
        views: 12000,
        chapters: 20,
        category: "Tiên Hiệp",
        isHot: true,
        image: "images/id2.jpg"
    },
    {
        id: 3,
        title: "Xuyên Về Cổ Đại Làm Tiểu Cô Nương Lợi Hại",
        author: "Bất Bình An",
        desc: "Một câu chuyện làm giàu có tiết tấu hài hước, chậm rãi nhưng rất cuốn và chữa lành.",
        views: 8000,
        chapters: 13,
        category: "Ngôn Tình, Xuyên Không",
        isHot: false,
        image: "images/id3.jpg"
    },
    {
        id: 4,
        title: "Đế Bá",
        author: "Yếm Bút Tiêu Sinh",
        desc: "Hôm nay, Lý Thất Dạ tỉnh lại sau giấc ngủ, Thúy Trúc tu luyện thành thần linh, cá chép hóa thành Kim Long, tiểu cô nương trở thành Cửu Giới Nữ Đế. Đây là cố sự về một tiểu tử bất tử Nhân tộc dưỡng thành Yêu Thần, dưỡng thành Tiên thú, dưỡng thành Nữ Đế...",
        views: 10000,
        chapters: 12,
        category: "Tiên Hiệp",
        isHot: true,
        image: "images/id4.jpg"
    },
    {
        id: 5,
        title: "Lưu Đày Thần Y Mang Theo Không Gian Chạy Nạn",
        author: "Khuyết Danh",
        desc: "Thân là một người quân y đặc chủng, cô không theo đuổi thần tượng, chỉ sùng bái anh hùng. Chủ nhân Mặc Cửu Diệp của lăng mộ này, chính là một trong số những anh hùng mà cô ngưỡng mộ.",
        views: 6000,
        chapters: 19,
        category: "Ngôn Tình, Xuyên Không",
        isHot: false,
        image: "images/id5.jpg"
    },
    {
        id: 6,
        title: "Cẩm Nang Sinh Tồn Của Kẻ Mê Ăn Ở Cổ Đại",
        author: "Khả Nhạc Khương Thang",
        desc: "Khương Thư Yểu sau khi xuyên không trở thành một tiểu thư ác độc không được lòng người, gả cho Tạ Tuân - chàng thiếu niên được nhiều người chú ý trong kinh thành.",
        views: 14000,
        chapters: 19,
        category: "Trọng Sinh, Ngôn Tình",
        isHot: true,
        image: "images/id6.jpg"
    },
    {
        id: 7,
        title: "Tiên Nghịch",
        author: "Nhĩ Căn",
        desc: "Tiên Nghịch là câu chuyện Tiên Hiệp kể về Vương Lâm - một thiếu niên bình thường, may mắn được gia nhập vào một môn phái tu tiên xuống dốc của nước Triệu.",
        views: 9000,
        chapters: 11,
        category: "Tiên Hiệp, Kiếm Hiệp",
        isHot: false,
        image: "images/id7.jpg"
    },
    {
        id: 8,
        title: "Mẹ Kế Ở Cổ Đại Làm Cá Mặn",
        author: "Minh Chi",
        desc: "Ôn Diệp kiếp trước khó khăn lắm mới đấu tranh đến vị trí tổng giám của công ty, bỗng bị tai nạn xe đầu thai thành con gái thứ của một gia tộc lớn thời xưa.",
        views: 11000,
        chapters: 20,
        category: "Ngôn Tình, Xuyên Không, Trọng Sinh",
        isHot: true,
        image: "images/id8.jpg"
    },
    {
        id: 9,
        title: "Thế Giới Hoàn Mỹ",
        author: "Thần Đông",
        desc: "Một hạt bụi có thể lấp biển, một cọng cỏ chém hết mặt trời mặt trăng và ngôi sao, trong nháy mắt ở giữa long trời lỡ đất. Quần hùng cùng nổi lên, vạn tộc mọc lên san sát như rừng, chư thánh tranh bá, loạn khắp đất trời.",
        views: 7500,
        chapters: 17,
        category: "Tiên Hiệp, Kiếm Hiệp",
        isHot: false,
        image: "images/id9.jpg"
    },
    {
        id: 10,
        title: "Xuyên Thành Nữ Chính Làm Nông",
        author: "Thụ Thượng Đích Hàm Ngư Bính Càn",
        desc: "Chân Nguyệt, một cô gái từ thời hiện đại bị cuốn vào một thế giới cổ đại sau khi tận thế kết thúc. Điều đáng chú ý là cô không chỉ xuyên không mà còn có năng lực đặc biệt, trong trường hợp này là dị năng hệ Mộc.",
        views: 13000,
        chapters: 24,
        category: "Xuyên Không, Ngôn Tình",
        isHot: true,
        image: "images/id10.jpg"
    },
    {
        id: 11,
        title: "Ta Dựa Vào Y Thuật Tung Hoành Tu Tiên Giới",
        author: "Bạc Hà Miêu",
        desc: "Từ một bác sĩ phẫu thuật thiên tài xuyên thành phế vật của tu tiên giới. Thẩm Dao Chu cầm dao mổ, tiếp tục nghề cũ.",
        views: 8500,
        chapters: 16,
        category: "Xuyên Không, Tiên Hiệp, Ngôn Tình",
        isHot: false,
        image: "images/id11.jpg"
    },
    {
        id: 12,
        title: "Nhất Niệm Vĩnh Hằng",
        author: "Nhĩ Căn",
        desc: "Nhất niệm thành biển cả, nhất niệm hóa nương dâu. Nhất niệm trảm nghìn Ma, nhất niệm giết vạn Tiên. Chỉ có niệm của ta... là Vĩnh hằng.",
        views: 9500,
        chapters: 17,
        category: "Tiên Hiệp",
        isHot: false,
        image: "images/id12.jpg"
    }
];

const categories = [
    { name: "Kiếm Hiệp", count: 2, icon: "⚔️" },
    { name: "Tiên Hiệp", count: 6, icon: "🗡️" },
    { name: "Ngôn Tình", count: 7, icon: "💕" },
    { name: "Xuyên Không", count: 5, icon: "🔮" },
    { name: "Trọng Sinh", count: 3, icon: "🔄" },
];

const itemsPerPage = 6;
let currentHomePage = 1;
let currentHotPage = 1;

// Navigation handling
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            
            if (page) {
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));
                document.getElementById(page).classList.remove('hidden');
            }
        });
    });

    initializePages();
});

function initializePages() {
    changeHomePage(1);
    changeHotPage(1);
    renderCategories();
    setupFeedbackForm();
}

// Render danh sách truyện với hình ảnh - KHÔNG CÓ INLINE STYLE
function renderStories(storiesArray, containerId, page) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedStories = storiesArray.slice(start, end);
    
    container.innerHTML = paginatedStories.map(story => `
        <div class="story-card" onclick="goToStory(${story.id})">
            <div class="story-image">
                ${story.image 
                    ? `<img src="${story.image}" alt="${story.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=font-size:3.5em;color:white>${story.title.charAt(0)}</div>';">` 
                    : story.title.charAt(0)
                }
            </div>
            <div class="story-info">
                <div class="story-title">
                    ${story.title}
                    ${story.isHot ? '<span class="hot-badge">HOT</span>' : ''}
                </div>
                <div class="story-author">Tác giả: ${story.author}</div>
                <div class="story-desc">${story.desc}</div>
                <div class="story-meta">
                    <span>👁️ ${story.views.toLocaleString()}</span>
                    <span>📖 ${story.chapters} chương</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Hàm chuyển đến trang chi tiết truyện
function goToStory(storyId) {
    window.location.href = `story.html?id=${storyId}`;
}

// Hàm chuyển đến trang thể loại
function goToCategory(categoryName) {
    window.location.href = `category.html?name=${encodeURIComponent(categoryName)}`;
}

function renderPagination(storiesArray, containerId, currentPage, pageChangeFunction) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const totalPages = Math.ceil(storiesArray.length / itemsPerPage);
    
    let html = `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="${pageChangeFunction}(${currentPage - 1})">◀ Trước</button>
        <span>Trang ${currentPage} / ${totalPages}</span>
    `;
    
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="${i === currentPage ? 'active' : ''}" onclick="${pageChangeFunction}(${i})">${i}</button>`;
    }
    
    html += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="${pageChangeFunction}(${currentPage + 1})">Sau ▶</button>`;
    
    container.innerHTML = html;
}

function changeHomePage(page) {
    currentHomePage = page;
    renderStories(stories, 'homeStories', currentHomePage);
    renderPagination(stories, 'homePagination', currentHomePage, 'changeHomePage');
}

function changeHotPage(page) {
    currentHotPage = page;
    const hotStories = stories.filter(s => s.isHot);
    renderStories(hotStories, 'hotStories', currentHotPage);
    renderPagination(hotStories, 'hotPagination', currentHotPage, 'changeHotPage');
}

function renderCategories() {
    const container = document.getElementById('categoryList');
    if (!container) return;
    
    container.innerHTML = categories.map(cat => `
        <div class="category-item" onclick="goToCategory('${cat.name}')">
            <div class="category-name">${cat.icon} ${cat.name}</div>
            <div class="category-count">${cat.count} truyện</div>
        </div>
    `).join('');
}

function setupFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Cảm ơn bạn đã góp ý! Chúng tôi sẽ xem xét và phản hồi sớm nhất.');
        form.reset();
    });
}