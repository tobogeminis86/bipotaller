// Initialize Lucide Icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        navbar.style.padding = '0.5rem 5%';
    } else {
        navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        navbar.style.padding = '1rem 5%';
    }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle icon between menu and x
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
    } else {
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        }

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Adjust for navbar height
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });
        }
    });
});

// Video Lightbox Modal Functionality
const openLightboxBtn = document.getElementById('open-lightbox');
const closeLightboxBtn = document.getElementById('close-lightbox');
const videoLightbox = document.getElementById('video-lightbox');
const lightboxVideo = document.getElementById('lightbox-video');

function openModal() {
    if (!videoLightbox) return;
    videoLightbox.classList.add('active');
    videoLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxVideo) {
        lightboxVideo.currentTime = 0;
        lightboxVideo.play().catch(() => {});
    }
}

function closeModal() {
    if (!videoLightbox) return;
    videoLightbox.classList.remove('active');
    videoLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxVideo) {
        lightboxVideo.pause();
    }
}

if (openLightboxBtn) {
    openLightboxBtn.addEventListener('click', openModal);
}

if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', closeModal);
}

if (videoLightbox) {
    videoLightbox.addEventListener('click', (e) => {
        if (e.target === videoLightbox) {
            closeModal();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoLightbox && videoLightbox.classList.contains('active')) {
        closeModal();
    }
});

// ==========================================
// Project Gallery Carousel Functionality
// ==========================================
const projectsData = {
    "Colegio Mayflower Lo Barnechea": {
        title: "Colegio Mayflower - Lo Barnechea",
        folder: "./assets/img/Colegio Mayflower Lo Barnechea",
        images: ["default.jpg", "work02.jpg", "work03.jpg"]
    },
    "Domo El Colorado Farellones": {
        title: "Domo El Colorado - Farellones",
        folder: "./assets/img/Domo El Colorado Farellones",
        images: ["default.jpg", "work05.jpg"]
    },
    "Hospital de Carabineros (HOSCAR)": {
        title: "Hospital de Carabineros (HOSCAR)",
        folder: "./assets/img/Hospital de Carabineros (HOSCAR)",
        images: ["default.jpg", "work06.jpg"]
    },
    "Otros Proyectos": {
        title: "Otros Proyectos - Arquitectura Textil",
        folder: "./assets/img/Otros Proyectos",
        images: ["work08.jpg", "work09.jpg"]
    }
};

const galleryLightbox = document.getElementById('gallery-lightbox');
const closeGalleryBtn = document.getElementById('close-gallery');
const galleryPrevBtn = document.getElementById('gallery-prev');
const galleryNextBtn = document.getElementById('gallery-next');
const galleryProjectTitle = document.getElementById('gallery-project-title');
const galleryCounter = document.getElementById('gallery-counter');
const galleryCurrentImg = document.getElementById('gallery-current-img');
const galleryThumbnails = document.getElementById('gallery-thumbnails');
const projectCards = document.querySelectorAll('.project-card');

let activeProjectKey = null;
let activeImageIndex = 0;

function updateGalleryDisplay() {
    if (!activeProjectKey || !projectsData[activeProjectKey]) return;
    const project = projectsData[activeProjectKey];
    const totalImages = project.images.length;
    
    // Update counter
    if (galleryCounter) {
        galleryCounter.textContent = `${activeImageIndex + 1} / ${totalImages}`;
    }

    // Update main image with smooth fade
    if (galleryCurrentImg) {
        galleryCurrentImg.style.opacity = '0.3';
        galleryCurrentImg.style.transform = 'scale(0.98)';
        
        const nextSrc = `${project.folder}/${project.images[activeImageIndex]}`;
        const tempImg = new Image();
        tempImg.onload = () => {
            galleryCurrentImg.src = nextSrc;
            galleryCurrentImg.style.opacity = '1';
            galleryCurrentImg.style.transform = 'scale(1)';
        };
        tempImg.src = nextSrc;
    }

    // Update active thumbnail
    const thumbItems = galleryThumbnails.querySelectorAll('.gallery-thumbnail-item');
    thumbItems.forEach((thumb, idx) => {
        if (idx === activeImageIndex) {
            thumb.classList.add('active');
            thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
            thumb.classList.remove('active');
        }
    });
}

function openGallery(projectKey) {
    if (!projectsData[projectKey] || !galleryLightbox) return;
    activeProjectKey = projectKey;
    activeImageIndex = 0;
    const project = projectsData[projectKey];

    // Set title
    if (galleryProjectTitle) {
        galleryProjectTitle.textContent = project.title;
    }

    // Generate thumbnails
    if (galleryThumbnails) {
        galleryThumbnails.innerHTML = '';
        project.images.forEach((imgName, index) => {
            const thumbDiv = document.createElement('div');
            thumbDiv.className = `gallery-thumbnail-item ${index === 0 ? 'active' : ''}`;
            thumbDiv.setAttribute('role', 'button');
            thumbDiv.setAttribute('aria-label', `Ver imagen ${index + 1}`);
            
            const thumbImg = document.createElement('img');
            thumbImg.src = `${project.folder}/${imgName}`;
            thumbImg.alt = `${project.title} - miniatura ${index + 1}`;
            thumbImg.loading = 'lazy';
            
            thumbDiv.appendChild(thumbImg);
            thumbDiv.addEventListener('click', () => {
                activeImageIndex = index;
                updateGalleryDisplay();
            });
            
            galleryThumbnails.appendChild(thumbDiv);
        });
    }

    updateGalleryDisplay();
    galleryLightbox.classList.add('active');
    galleryLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

function closeGallery() {
    if (!galleryLightbox) return;
    galleryLightbox.classList.remove('active');
    galleryLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function nextGalleryImage() {
    if (!activeProjectKey || !projectsData[activeProjectKey]) return;
    const totalImages = projectsData[activeProjectKey].images.length;
    activeImageIndex = (activeImageIndex + 1) % totalImages;
    updateGalleryDisplay();
}

function prevGalleryImage() {
    if (!activeProjectKey || !projectsData[activeProjectKey]) return;
    const totalImages = projectsData[activeProjectKey].images.length;
    activeImageIndex = (activeImageIndex - 1 + totalImages) % totalImages;
    updateGalleryDisplay();
}

// Bind project cards
projectCards.forEach(card => {
    const projectKey = card.getAttribute('data-project');
    card.addEventListener('click', () => openGallery(projectKey));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openGallery(projectKey);
        }
    });
});

if (closeGalleryBtn) {
    closeGalleryBtn.addEventListener('click', closeGallery);
}

if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', nextGalleryImage);
}

if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener('click', prevGalleryImage);
}

if (galleryLightbox) {
    galleryLightbox.addEventListener('click', (e) => {
        if (e.target === galleryLightbox) {
            closeGallery();
        }
    });
}

// Keyboard navigation for gallery modal
document.addEventListener('keydown', (e) => {
    if (!galleryLightbox || !galleryLightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeGallery();
    } else if (e.key === 'ArrowRight') {
        nextGalleryImage();
    } else if (e.key === 'ArrowLeft') {
        prevGalleryImage();
    }
});

// Touch Swipe Support for Mobile Gallery
let touchStartX = 0;
let touchEndX = 0;

if (galleryLightbox) {
    galleryLightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    galleryLightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diffX = touchEndX - touchStartX;
        if (Math.abs(diffX) > 50) {
            if (diffX < 0) {
                nextGalleryImage(); // swipe left -> next
            } else {
                prevGalleryImage(); // swipe right -> prev
            }
        }
    }, { passive: true });
}


