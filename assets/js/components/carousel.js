/*
	Carousel: one script for every [data-carousel] on the site
	(featured work on the home page, books and music on About Me).

	Markup:
		<div class="carousel" data-carousel>
			.carousel-slide             one per item; all but the first start `hidden`
			[data-carousel-previous]    optional previous button
			[data-carousel-next]        optional next button
			[data-carousel-slide="0"]   optional pagination buttons, by slide index
		</div>

	Options, as attributes on the carousel:
		data-carousel-interval="20000"  autoplay delay in ms; waits for a slide's video to finish
		data-carousel-preview           also show the previous and next slide beside the current one

	Videos with the class .carousel-video play only while their slide is showing.
	Autoplay and video playback stay off for visitors who prefer reduced motion.
*/

(function() {
	var prefersReducedMotion = PortfolioMedia.prefersReducedMotion;

	var setupCarousel = function(carousel) {
		var slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
		var pagination = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
		var showPreviews = carousel.hasAttribute('data-carousel-preview');
		var interval = parseInt(carousel.getAttribute('data-carousel-interval'), 10) || 0;
		var total = slides.length;
		var index = 0;
		var autoplayTimer = null;

		if (total < 1)
			return;

		var autoplayEnabled = interval > 0 && total > 1 && !prefersReducedMotion;

		var showSlide = function() {
			slides.forEach(function(slide, i) {
				var isCurrent = i === index;
				var isPrevious = showPreviews && total > 2 && i === (index + total - 1) % total;
				var isNext = showPreviews && total > 2 && i === (index + 1) % total;
				var isVisible = isCurrent || isPrevious || isNext;
				var video = slide.querySelector('.carousel-video');

				slide.hidden = !isVisible;
				slide.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
				slide.setAttribute('aria-label', (i + 1) + ' of ' + total);
				slide.classList.toggle('is-current', isCurrent);
				slide.classList.toggle('is-previous', isPrevious);
				slide.classList.toggle('is-next', isNext);

				if (video) {
					if (isCurrent && !document.hidden && !prefersReducedMotion)
						PortfolioMedia.playVideo(video, 'Unable to play carousel video.');
					else
						video.pause();
				}
			});

			pagination.forEach(function(button, i) {
				if (i === index)
					button.setAttribute('aria-current', 'true');
				else
					button.removeAttribute('aria-current');
			});
		};

		var stopAutoplay = function() {
			window.clearTimeout(autoplayTimer);
		};

		var startAutoplay = function() {
			if (!autoplayEnabled)
				return;

			stopAutoplay();

			if (document.hidden || carousel.matches(':hover') || carousel.contains(document.activeElement))
				return;

			var delay = interval;
			var activeSlide = slides[index];
			var video = activeSlide.querySelector('.carousel-video');

			// Let a slide's video play to the end before moving on.
			if (video) {
				if (isFinite(video.duration) && video.duration > 0)
					delay = Math.max(delay, (video.duration + 1) * 1000);
				else
					video.addEventListener('loadedmetadata', function() {
						if (slides[index] === activeSlide)
							startAutoplay();
					}, { once: true });
			}

			autoplayTimer = window.setTimeout(function() {
				goTo(index + 1);
			}, delay);
		};

		var goTo = function(newIndex) {
			index = (newIndex + total) % total;
			showSlide();
			startAutoplay();
		};

		carousel.querySelectorAll('[data-carousel-previous]').forEach(function(button) {
			button.addEventListener('click', function() { goTo(index - 1); });
		});

		carousel.querySelectorAll('[data-carousel-next]').forEach(function(button) {
			button.addEventListener('click', function() { goTo(index + 1); });
		});

		pagination.forEach(function(button) {
			button.addEventListener('click', function() {
				var selected = parseInt(button.getAttribute('data-carousel-slide'), 10);
				if (selected >= 0 && selected < total)
					goTo(selected);
			});
		});

		document.addEventListener('visibilitychange', function() {
			if (document.hidden) {
				stopAutoplay();
				carousel.querySelectorAll('.carousel-video').forEach(function(video) {
					video.pause();
				});
			}
			else {
				showSlide();
				startAutoplay();
			}
		});

		if (autoplayEnabled) {
			carousel.addEventListener('mouseenter', stopAutoplay);
			carousel.addEventListener('focusin', stopAutoplay);
			carousel.addEventListener('mouseleave', startAutoplay);
			carousel.addEventListener('focusout', function() {
				window.setTimeout(startAutoplay, 0);
			});
		}

		showSlide();
		startAutoplay();
	};

	document.querySelectorAll('[data-carousel]').forEach(setupCarousel);
}());
