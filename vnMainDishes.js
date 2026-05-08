async function fetchRecipes() {
    const wrapper = document.getElementById('vn-recipes-wrapper');

    try {
        const response = await fetch('vn-main-dishes.json');
        const recipes = await response.json();

        
        wrapper.innerHTML = '';

        
        recipes.forEach(recipe => {
            if (recipe.category === "Vietnamese") {
                const slide = document.createElement('div');
                slide.className = 'swiper-slide';

                slide.innerHTML = `
                    <div class="recipe-card">
                        <div class="card-img">
                            <img src="${recipe.image}" alt="${recipe.title}">
                        </div>
                        <div class="card-info">
                            <h3>${recipe.title}</h3>
                            <div class="card-meta">
                                <span>🕒 ${recipe.time}</span>
                                <span class="stars">${'⭐'.repeat(recipe.rating)}</span>
                            </div>
                            <div class="card-actions">
                                <a href="${recipe.youtube}" target="_blank" class="ytb-btn">📺 YouTube</a>
                                <a href="${recipe.details}" class="order-link">Details</a>
                            </div>
                        </div>
                    </div>
                `;
                wrapper.appendChild(slide);
            }
        });

        
        initSwiper();

    } catch (error) {
        console.error("Lỗi khi fetch dữ liệu:", error);
        wrapper.innerHTML = '<p>Không thể tải dữ liệu món ăn. Hãy thử dùng Live Server!</p>';
    }
}

function initSwiper() {
    new Swiper(".myVnSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });
}


document.addEventListener('DOMContentLoaded', fetchRecipes);




let lastScrollTop = 0; 
const navbar = document.querySelector('.header');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('nav-up');
    } else {
        navbar.classList.remove('nav-up');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
}, false);