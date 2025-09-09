        document.addEventListener('DOMContentLoaded', function() {
            const movieCards = document.querySelectorAll('.movie-card');
            const modal = document.getElementById('movieModal');
            const modalImage = document.getElementById('modalImage');
            const modalTitle = document.getElementById('modalTitle');
            const modalRating = document.getElementById('modalRating');
            const modalDescription = document.getElementById('modalDescription');
            const closeButtons = document.querySelectorAll('.close-button, .modal-close');

            movieCards.forEach(card => {
                card.addEventListener('click', function() {
                    const title = this.getAttribute('data-title');
                    const rating = this.getAttribute('data-rating');
                    const description = this.getAttribute('data-description');
                    const image = this.getAttribute('data-image');
                    
                    modalImage.src = image;
                    modalImage.alt = title;
                    modalTitle.textContent = title;
                    modalRating.textContent = rating;
                    modalDescription.textContent = description;

                    const ratingValue = parseFloat(rating);
                    if (ratingValue >= 8) {
                        modalRating.style.backgroundColor = 'var(--rating-high)';
                    } else if (ratingValue >= 5) {
                        modalRating.style.backgroundColor = 'var(--rating-medium)';
                    } else {
                        modalRating.style.backgroundColor = 'var(--rating-low)';
                    }
                    
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            });

            closeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
            });

            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
            
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && modal.classList.contains('active')) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        });