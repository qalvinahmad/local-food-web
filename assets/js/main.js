// Get DOM elements
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Current slide index
let currentSlide = 0;
let autoplayInterval;

// Function to show slide - update this function
const showSlide = (index) => {
    // Remove active class from all slides and progress bars
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Get the updated progress bars from the DOM
    const currentProgressBars = document.querySelectorAll('.progress');
    currentProgressBars.forEach(progress => progress.classList.remove('active'));
    
    // Reset horizontal progress bar animation
    const horizontalProgress = document.querySelector('.horizontal-progress');
    if (horizontalProgress) {
        // Restart via the Web Animations API (no forced synchronous layout)
        const running = horizontalProgress.getAnimations();
        if (running.length) {
            running.forEach(animation => { animation.cancel(); animation.play(); });
        } else {
            horizontalProgress.style.animation = 'horizontalProgress 5s linear forwards';
        }
    }
    
    // Handle infinite loop
    if(index >= slides.length) {
        currentSlide = 0;
    } else if(index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    // Add active class to current slide and progress bar
    slides[currentSlide].classList.add('active');
    
    // Make sure we're using the current progress bars from the DOM
    if (currentProgressBars[currentSlide]) {
        currentProgressBars[currentSlide].classList.add('active');
    }

    // Images of other slides are lazy-loaded; start fetching the neighbours now
    // so they are ready before autoplay or the prev/next buttons reveal them.
    warmSlide(currentSlide + 1);
    warmSlide(currentSlide - 1);
}

// Switch a slide's lazy images to eager loading (wraps around like the slider)
function warmSlide(index) {
    const slide = slides[(index + slides.length) % slides.length];
    slide.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
}

const isModalOpen = () => modal.style.display === 'block';

// Function to go to next slide
const nextSlide = () => {
    showSlide(currentSlide + 1);
}

// Function to go to previous slide
const prevSlide = () => {
    showSlide(currentSlide - 1);
}

// Function to start autoplay with reset timer
const startAutoplay = () => {
    stopAutoplay(); // Clear any existing interval first
    autoplayInterval = setInterval(() => {
        nextSlide();
    }, 5000); // 5 seconds interval
}

// Function to stop autoplay
const stopAutoplay = () => {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
}

// Function to handle keyboard events
const handleKeyPress = (e) => {
    if (isModalOpen()) return; // arrows must not move the slider behind the dialog
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopAutoplay();
        startAutoplay();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopAutoplay();
        startAutoplay();
    }
}

// Event listeners
prevBtn.addEventListener('click', () => {
    prevSlide();
    stopAutoplay();
    startAutoplay();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    stopAutoplay();
    startAutoplay();
});

// Add keyboard event listener
document.addEventListener('keydown', handleKeyPress);

// Optional: Pause autoplay when user hovers over slider
const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', stopAutoplay);
sliderContainer.addEventListener('mouseleave', () => {
    stopAutoplay();
    startAutoplay();
});

// Replace all modal-related code with this:
const modal = document.getElementById('detailModal');
const modalClose = document.querySelector('.modal-close');
let modalOpener = null; // element to return focus to when the dialog closes

const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    if (modalOpener) modalOpener.focus();
    modalOpener = null;
    startAutoplay();
};

// Keep Tab / Shift+Tab inside the open dialog
modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusables = [...modal.querySelectorAll('button, a[href]')];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
    }
});

// Simple detail button click handler
document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const slide = this.closest('.slide');
        const title = slide.querySelector('.slide-title').textContent;
        const slideImage = slide.querySelector('.animal-image');
        const imageSrc = slideImage.currentSrc || slideImage.src;
        
        // Update modal content
        modal.querySelector('.modal-title').textContent = title;
        modal.querySelector('.food-image').loading = 'eager';
        modal.querySelector('.food-image').src = imageSrc;
        modal.querySelector('.food-image').alt = title;
        
        // Update additional info
        const data = modalData[title] || {
            info: {
                price: 'Harga tidak tersedia',
                hours: 'Jam buka tidak tersedia',
                speciality: 'Spesialitas tidak tersedia'
            },
            location: {
                address: 'Alamat tidak tersedia',
                maps: '#'
            },
            whatsapp: '6281234567890'
        };
        
        modal.querySelector('.food-price').textContent = data.info.price;
        modal.querySelector('.opening-hours').textContent = data.info.hours;
        modal.querySelector('.speciality').textContent = data.info.speciality;
        modal.querySelector('.location-address').textContent = data.location.address;
        modal.querySelector('.map-link').href = data.location.maps;
        modal.querySelector('.whatsapp').href = `https://wa.me/${String(data.whatsapp).replace(/\D/g, '')}`;
        
        // Show modal with consistent positioning
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Force browser to recalculate layout to ensure consistent positioning
        void modal.offsetWidth;
        
        // Ensure modal content is properly centered
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'translate(-50%, -50%)';
        }
        
        stopAutoplay();
        modalOpener = this;
        modalClose.focus();
    });
});

// Close modal
modalClose.addEventListener('click', closeModal);

// Close when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Close with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isModalOpen()) closeModal();
});

// Tambahkan fungsi untuk mendeteksi judul panjang
function checkTitleLength() {
  const titles = document.querySelectorAll('.slide-title');
  titles.forEach(title => {
    if (title.textContent.length > 10 || title.textContent.includes(' ')) {
      title.setAttribute('data-length', 'long');
    }
  });
}

// Tambahkan fungsi untuk menangani gambar yang rusak
function handleImageErrors() {
  const images = document.querySelectorAll('.animal-image');
  images.forEach(img => {
    img.onerror = function() {
      // Sembunyikan gambar yang gagal dimuat agar tidak tampil ikon rusak
      this.onerror = null;
      this.style.visibility = 'hidden';
    };
  });
}


// Add this at the beginning of your main.js file

// Preloader with 3-second duration
window.addEventListener('load', function() {
  const preloader = document.querySelector('.preloader');
  const modal = document.getElementById('detailModal');
  
  // Pastikan modal tertutup
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  
  // Tampilkan preloader selama 3 detik
  setTimeout(function() {
    preloader.classList.add('fade-out');
    
    setTimeout(function() {
      preloader.style.display = 'none';
      // Memulai slider setelah preloader selesai
      startAutoplay();
    }, 500);
  }, 3000);
});

// Function to generate progress bars dynamically based on slide count
function generateProgressBars() {
  const progressBarsContainer = document.querySelector('.progress-bars');
  const slideCount = document.querySelectorAll('.slide').length;
  
  // Clear existing progress bars
  progressBarsContainer.innerHTML = '';
  
  // Create new progress bars based on actual slide count
  for (let i = 0; i < slideCount; i++) {
    const progressBar = document.createElement('button');
    progressBar.type = 'button';
    progressBar.classList.add('progress');
    progressBar.setAttribute('aria-label', `Slide ${i + 1}`);
    progressBar.setAttribute('data-index', i); // Add index attribute for easier tracking
    if (i === currentSlide) progressBar.classList.add('active');
    progressBarsContainer.appendChild(progressBar);
  }
  
  // Add click event listeners to the new progress bars
  const newProgressBars = document.querySelectorAll('.progress');
  newProgressBars.forEach((progress, index) => {
    progress.addEventListener('click', () => {
      showSlide(index);
      stopAutoplay();
      startAutoplay();
    });
  });
  
  return newProgressBars;
}

// Update the DOMContentLoaded event listener to ensure proper initialization
document.addEventListener('DOMContentLoaded', () => {
    // First, set currentSlide to 0 to ensure we start from the first slide
    currentSlide = 0;
    
    // Generate progress bars dynamically
    const updatedProgressBars = generateProgressBars();
    
    // Show the first slide
    showSlide(0);
    
    // Start autoplay
    startAutoplay();
    
    // Run other initialization functions
    checkTitleLength();
    handleImageErrors();
    
    // Pastikan modal tertutup saat halaman dimuat
    const modal = document.getElementById('detailModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});
