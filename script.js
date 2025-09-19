// Restaurant data with images, menus, and videos
const restaurantData = {
    'umac': {
        name: 'Umac House',
        description: 'Cozy atmosphere with amazing food',
        images: [
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop'
        ],
        menu: [
            'Signature Pasta Dishes',
            'Fresh Seafood Specialties',
            'Artisanal Pizza Selection',
            'Gourmet Salads',
            'House-made Desserts',
            'Premium Wine Collection'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder video
    },
    'dum-biryani': {
        name: 'Original Dum Biryani',
        description: 'Authentic biryani experience',
        images: [
            'https://images.unsplash.com/photo-1563379091339-03246963d4d0?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop'
        ],
        menu: [
            'Chicken Dum Biryani',
            'Mutton Dum Biryani',
            'Vegetable Biryani',
            'Hyderabadi Special Biryani',
            'Raita & Pickles',
            'Traditional Desserts'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder video
    },
    'just-eats': {
        name: 'Just Eats Buffet',
        description: 'Variety of delicious options',
        images: [
            'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop'
        ],
        menu: [
            'International Cuisine',
            'Live Cooking Stations',
            'Fresh Salad Bar',
            'Dessert Counter',
            'Beverage Selection',
            'Kids Menu Available'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder video
    },
    'khao-man-gai': {
        name: 'Khao Man Gai',
        description: 'Thai chicken rice specialty',
        images: [
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1563379091339-03246963d4d0?w=800&h=600&fit=crop'
        ],
        menu: [
            'Traditional Khao Man Gai',
            'Spicy Thai Basil Chicken',
            'Pad Thai Noodles',
            'Tom Yum Soup',
            'Thai Iced Tea',
            'Mango Sticky Rice'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder video
    }
};

// DOM Elements
const modal = document.getElementById('restaurantModal');
const modalTitle = document.getElementById('modalTitle');
const modalMainImage = document.getElementById('modalMainImage');
const menuList = document.getElementById('menuList');
const closeBtn = document.querySelector('.close');
const viewDetailsBtns = document.querySelectorAll('.view-details');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeModal();
    initializeInteractions();
    addFloatingHearts();
});

// Initialize animations and effects
function initializeAnimations() {
    // Add staggered animation to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });

    // Add hover effects to dinner cards
    const dinnerCards = document.querySelectorAll('.dinner-card');
    dinnerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize modal functionality
function initializeModal() {
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with close button
    closeBtn.addEventListener('click', closeModal);

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Initialize interactive features
function initializeInteractions() {
    // Add click handlers for view details buttons
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const restaurant = this.getAttribute('data-restaurant');
            openModal(restaurant);
        });
    });

    // Add click handlers for dinner cards
    const dinnerCards = document.querySelectorAll('.dinner-card');
    dinnerCards.forEach(card => {
        card.addEventListener('click', function() {
            const restaurant = this.getAttribute('data-restaurant');
            openModal(restaurant);
        });
    });

    // Add click handlers for place images
    const placeImages = document.querySelectorAll('.place-image');
    placeImages.forEach(image => {
        image.addEventListener('click', function() {
            const img = this.querySelector('.place-photo');
            openImageModal(img.src, img.alt);
        });
    });

    // Add thumbnail click handlers
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('thumbnail')) {
            const mainImage = e.target.closest('.restaurant-gallery').querySelector('.main-image img');
            const thumbnails = e.target.parentElement.querySelectorAll('.thumbnail');
            
            // Update main image
            mainImage.src = e.target.src;
            
            // Update active thumbnail
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            e.target.classList.add('active');
        }
    });

    // Add video placeholder click handler
    document.addEventListener('click', function(e) {
        if (e.target.closest('.video-placeholder')) {
            const restaurant = e.target.closest('.modal-content').querySelector('[data-restaurant]');
            if (restaurant) {
                const restaurantId = restaurant.getAttribute('data-restaurant');
                const videoUrl = restaurantData[restaurantId].video;
                window.open(videoUrl, '_blank');
            }
        }
    });
}

// Open modal with restaurant details
function openModal(restaurantId) {
    const restaurant = restaurantData[restaurantId];
    if (!restaurant) return;

    // Update modal content
    modalTitle.textContent = restaurant.name;
    modalMainImage.src = restaurant.images[0];
    
    // Update thumbnails
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, index) => {
        if (restaurant.images[index]) {
            thumb.src = restaurant.images[index];
            thumb.style.display = 'block';
        } else {
            thumb.style.display = 'none';
        }
    });
    
    // Update active thumbnail
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    if (thumbnails[0]) thumbnails[0].classList.add('active');

    // Update menu
    menuList.innerHTML = '';
    restaurant.menu.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        menuList.appendChild(li);
    });

    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Open image modal for place photos
function openImageModal(imageSrc, imageAlt) {
    const imageModal = document.createElement('div');
    imageModal.className = 'image-modal';
    imageModal.innerHTML = `
        <div class="image-modal-content">
            <span class="image-close">&times;</span>
            <img src="${imageSrc}" alt="${imageAlt}" class="expanded-image">
            <div class="image-caption">${imageAlt}</div>
        </div>
    `;
    
    document.body.appendChild(imageModal);
    document.body.style.overflow = 'hidden';
    
    // Close modal functionality
    const closeBtn = imageModal.querySelector('.image-close');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(imageModal);
        document.body.style.overflow = 'auto';
    });
    
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            document.body.removeChild(imageModal);
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close with Escape key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            document.body.removeChild(imageModal);
            document.body.style.overflow = 'auto';
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

// Add floating hearts animation
function addFloatingHearts() {
    setInterval(createFloatingHeart, 3000);
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'floatUp 4s linear forwards';
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 4000);
}

// Add CSS for floating hearts animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for better UX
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

// Add parallax effect to header
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    const rate = scrolled * -0.5;
    
    if (header) {
        header.style.transform = `translateY(${rate}px)`;
    }
});

// Add typing effect to title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const title = document.querySelector('.title');
    if (title) {
        const originalText = title.textContent;
        typeWriter(title, originalText, 150);
    }
});

// Add confetti effect on page load
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.borderRadius = '50%';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 50);
    }
}

// Add confetti CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti on page load
window.addEventListener('load', function() {
    setTimeout(createConfetti, 1000);
});

// Add love message popup
function showLoveMessage() {
    const messages = [
        "You make my heart skip a beat! 💕",
        "I can't wait to spend this day with you! 😊",
        "You're the best boyfriend ever! 💖",
        "This day will be perfect because of you! ✨",
        "I love you more than words can say! 💕"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    const popup = document.createElement('div');
    popup.style.position = 'fixed';
    popup.style.top = '20px';
    popup.style.right = '20px';
    popup.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a24)';
    popup.style.color = 'white';
    popup.style.padding = '15px 20px';
    popup.style.borderRadius = '25px';
    popup.style.fontWeight = '500';
    popup.style.zIndex = '1001';
    popup.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    popup.style.animation = 'slideInRight 0.5s ease-out';
    popup.textContent = randomMessage;
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
        }, 500);
    }, 3000);
}

// Show love message randomly
setInterval(showLoveMessage, 15000);

// Add slide out animation CSS
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(slideOutStyle);
