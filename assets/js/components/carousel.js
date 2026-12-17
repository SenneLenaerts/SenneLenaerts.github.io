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
		data-carousel-interval="20000"  autoplay delay in ms; videos don't hold up the next slide
		                                with autoplay, a .carousel-progress bar is added that fills up per slide
		data-carousel-preview           also show the previous and next slide beside the current one

	While moving, the carousel gets data-direction="next" or "previous" for CSS
	animations (not set on first load, so the first slide doesn't animate in).

	Videos with the class .carousel-video play only while their slide is showing.
	Autoplay pauses only while the keyboard is used inside the carousel (not on hover).
	For visitors who prefer reduced motion, videos stay paused and slides just fade.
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

		// Autoplay also runs for reduced-motion visitors: CSS swaps the slide animation for a plain fade.
		var autoplayEnabled = interval > 0 && total > 1;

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

		// Gold bar along the bottom that fills up while the interval runs (autoplay only).
		var progress = null;
		if (autoplayEnabled) {
			progress = document.createElement('div');
			progress.className = 'carousel-progress';
			progress.setAttribute('aria-hidden', 'true');
			progress.style.setProperty('--carousel-interval', interval + 'ms');
			carousel.appendChild(progress);
		}

		var stopAutoplay = function() {
			window.clearTimeout(autoplayTimer);
			if (progress)
				progress.classList.remove('is-running');
		};

		var startAutoplay = function() {
			if (!autoplayEnabled)
				return;

			stopAutoplay();

			// Pause only while someone is using the keyboard inside the carousel. Hovering or
			// clicking an arrow doesn't pause it (the carousel fills most of the screen).
			if (document.hidden || carousel.querySelector(':focus-visible'))
				return;

			// Move on after the interval, even if a slide's video is still playing.
			if (progress) {
				void progress.offsetWidth; // restart the fill animation from the left
				progress.classList.add('is-running');
			}

			autoplayTimer = window.setTimeout(function() {
				goTo(index + 1);
			}, interval);
		};

		var goTo = function(newIndex) {
			// Which way we're moving, so CSS can animate the change (data-direction).
			carousel.setAttribute('data-direction', newIndex < index ? 'previous' : 'next');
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
			carousel.addEventListener('focusin', function() {
				if (carousel.querySelector(':focus-visible'))
					stopAutoplay();
			});
			carousel.addEventListener('focusout', function() {
				window.setTimeout(startAutoplay, 0);
			});
		}

		showSlide();
		startAutoplay();
	};

	document.querySelectorAll('[data-carousel]').forEach(setupCarousel);
}());
