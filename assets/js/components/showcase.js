/*
	Showcase: card video previews, the Writing page dialogs, gallery carousels and the
	full-size image lightbox. Used on the Projects page, the Writing page and every project page.
	Markup: _includes/project-cover.html, _includes/project-media.html, _includes/lightbox.html
*/

(function() {
	var prefersReducedMotion = PortfolioMedia.prefersReducedMotion;
	var playVideo = PortfolioMedia.playVideo;
	var pauseVideo = PortfolioMedia.pauseVideo;

	document.querySelectorAll('[data-showcase-carousel]').forEach(function(carousel) {
		var slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
		var thumbnails = carousel.querySelector('[data-carousel-thumbnails]');
		var thumbnailButtons = [];
		var activeIndex = 0;

		var selectSlide = function(index, shouldPlayVideo) {
			if (slides.length === 0)
				return;

			activeIndex = (index + slides.length) % slides.length;
			slides.forEach(function(slide, slideIndex) {
				slide.hidden = slideIndex !== activeIndex;
				var video = slide.querySelector('video');
				if (video) {
					video.muted = true;
					video.loop = true;
					video.playsInline = true;
					if (slideIndex !== activeIndex)
						pauseVideo(video, true);
				}
			});

			thumbnailButtons.forEach(function(button, buttonIndex) {
				button.setAttribute('aria-pressed', buttonIndex === activeIndex ? 'true' : 'false');
			});

			var activeVideo = slides[activeIndex].querySelector('video');
			if (activeVideo && shouldPlayVideo && !prefersReducedMotion)
				playVideo(activeVideo, 'Unable to play project gallery video.');
		};

		slides.forEach(function(slide, index) {
			var button = document.createElement('button');
			var image = slide.querySelector('img');
			var video = slide.querySelector('video');
			var label = slide.getAttribute('data-carousel-label') || 'Media ' + (index + 1);
			var kind = slide.getAttribute('data-carousel-kind');

			button.type = 'button';
			button.className = 'showcase-carousel-thumbnail';
			button.setAttribute('aria-label', 'Show ' + kind + ': ' + label);
			button.setAttribute('aria-pressed', 'false');

			if (image) {
				var previewImage = document.createElement('img');
				previewImage.src = image.getAttribute('src');
				previewImage.alt = '';
				button.appendChild(previewImage);
			}
			else if (video && video.getAttribute('poster')) {
				var videoPoster = document.createElement('img');
				videoPoster.src = video.getAttribute('poster');
				videoPoster.alt = '';
				button.appendChild(videoPoster);
				button.classList.add('showcase-carousel-thumbnail--video');
			}
			else if (video) {
				var videoLabel = document.createElement('span');
				videoLabel.className = 'showcase-carousel-video-label';
				videoLabel.textContent = 'Video';
				button.appendChild(videoLabel);
				button.classList.add('showcase-carousel-thumbnail--video');
			}
			else {
				button.textContent = label;
			}

			button.addEventListener('click', function() {
				selectSlide(index, true);
			});
			thumbnailButtons.push(button);
			thumbnails.appendChild(button);
		});

		// On project pages the first video starts by itself, muted (data-autoplay).
		selectSlide(0, carousel.hasAttribute('data-autoplay'));
	});

	document.querySelectorAll('[data-showcase-dialog]').forEach(function(trigger) {
		var dialogId = trigger.getAttribute('data-showcase-dialog');
		var dialog = document.getElementById(dialogId);

		if (!dialog) {
			console.error('Showcase dialog not found:', dialogId);
			return;
		}

		trigger.addEventListener('click', function() {
			var cardVideo = trigger.querySelector('.work-card-cover video');
			if (cardVideo)
				pauseVideo(cardVideo, true);

			dialog.showModal();
			if (!prefersReducedMotion) {
				var activeSlide = dialog.querySelector('[data-carousel-slide]:not([hidden])');
				var activeVideo = activeSlide && activeSlide.querySelector('video');
				if (activeVideo)
					playVideo(activeVideo, 'Unable to play project detail video.');
			}
		});

		dialog.addEventListener('close', function() {
			dialog.querySelectorAll('.showcase-carousel-video').forEach(function(video) {
				pauseVideo(video, false);
			});
		});

		dialog.querySelectorAll('.showcase-dialog-close').forEach(function(closeButton) {
			closeButton.addEventListener('click', function() {
				dialog.close();
			});
		});

		dialog.addEventListener('click', function(event) {
			if (event.target === dialog)
				dialog.close();
		});
	});

	document.querySelectorAll('.work-card-cover video').forEach(function(video) {
		video.muted = true;
		video.loop = true;
		video.playsInline = true;

		if (prefersReducedMotion) {
			video.pause();
			return;
		}

		var cardTrigger = video.closest('.work-card-trigger');
		var startPreview = function() {
			playVideo(video, 'Unable to play project thumbnail video.');
		};
		var stopPreview = function() {
			pauseVideo(video, true);
		};

		if (cardTrigger) {
			cardTrigger.addEventListener('mouseenter', startPreview);
			cardTrigger.addEventListener('mouseleave', stopPreview);
			cardTrigger.addEventListener('focus', startPreview);
			cardTrigger.addEventListener('blur', stopPreview);
		}
	});

	var lightbox = document.querySelector('.showcase-lightbox');

	if (lightbox) {
		var lightboxStage = lightbox.querySelector('.showcase-lightbox-stage');
		var lightboxCount = lightbox.querySelector('.showcase-lightbox-count');
		var previousButton = lightbox.querySelector('.showcase-lightbox-previous');
		var nextButton = lightbox.querySelector('.showcase-lightbox-next');
		var activeImages = [];
		var activeIndex = 0;

		var showLightboxImage = function(index) {
			activeIndex = (index + activeImages.length) % activeImages.length;
			var selectedButton = activeImages[activeIndex];
			var enlargedImage = selectedButton.querySelector('img').cloneNode(true);

			lightboxStage.replaceChildren(enlargedImage);
			enlargedImage.classList.add('showcase-lightbox-image');
			lightboxCount.textContent = (activeIndex + 1) + ' of ' + activeImages.length;
			lightbox.setAttribute('aria-label', selectedButton.getAttribute('aria-label'));
			previousButton.hidden = activeImages.length < 2;
			nextButton.hidden = activeImages.length < 2;
		};

		var openLightbox = function(images, index) {
			activeImages = images;
			showLightboxImage(index);
			lightbox.showModal();
		};

		document.querySelectorAll('[data-showcase-carousel]').forEach(function(carousel) {
			var images = Array.from(carousel.querySelectorAll('[data-gallery-image]'));
			images.forEach(function(button, index) {
				button.addEventListener('click', function() {
					openLightbox(images, index);
				});
			});
		});

		previousButton.addEventListener('click', function() {
			showLightboxImage(activeIndex - 1);
		});
		nextButton.addEventListener('click', function() {
			showLightboxImage(activeIndex + 1);
		});
		lightbox.querySelector('.showcase-lightbox-close').addEventListener('click', function() {
			lightbox.close();
		});
		lightbox.addEventListener('click', function(event) {
			if (event.target === lightbox)
				lightbox.close();
		});
		lightbox.addEventListener('keydown', function(event) {
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				showLightboxImage(activeIndex - 1);
			}
			else if (event.key === 'ArrowRight') {
				event.preventDefault();
				showLightboxImage(activeIndex + 1);
			}
		});
	}
}());
