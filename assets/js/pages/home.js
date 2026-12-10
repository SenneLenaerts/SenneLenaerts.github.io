(function($) {
	var $wrapper = $("#wrapper");

	// Tiles.
		var $tiles = $('.tiles > article');

		$tiles.each(function() {

			var $this = $(this),
				$image = $this.find('.image'), $img = $image.find('img'),
				$link = $this.find('.link'),
				x;

			// Image.

				// Set image.
					$this.css('background-image', 'url(' + $img.attr('src') + ')');

				// Set position.
					if (x = $img.data('position'))
						$image.css('background-position', x);

				// Hide original.
					$image.hide();

			// Link.
				if ($link.length > 0) {

					var $x = $link.clone()
						.text('')
						.addClass('primary')
						.appendTo($this);

					$link = $link.add($x);

					$link.on('click', function(event) {

						var href = $link.attr('href');

						// Prevent default.
							event.stopPropagation();
							event.preventDefault();

						// Target blank?
							if ($link.attr('target') == '_blank') {

								// Open in new tab.
									window.open(href);

							}

						// Otherwise ...
							else {

								// Start transitioning.
									$this.addClass('is-transitioning');
									$wrapper.addClass('is-transitioning');

								// Redirect.
									window.setTimeout(function() {
										location.href = href;
									}, 500);

							}

					});

				}

		});

		// Featured work carousel.
			$('[data-carousel]').each(function() {

				var $carousel = $(this),
					$slides = $carousel.find('.carousel-slide'),
					$previous = $carousel.find('[data-carousel-previous]'),
					$next = $carousel.find('[data-carousel-next]'),
					$pagination = $carousel.find('[data-carousel-slide]'),
					$status = $carousel.find('[data-carousel-status]'),
					showPreviews = $carousel.is('[data-carousel-preview]'),
					autoplayInterval = parseInt($carousel.attr('data-carousel-interval'), 10),
					autoplayTimer,
					prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
					index = 0,
					total = $slides.length;

				if (total < 1)
					return;

				var showSlide = function() {
					$slides.each(function(i) {
						var video = this.querySelector('.carousel-video');

						$(this)
							.prop('hidden', i != index)
							.attr('aria-hidden', i == index ? 'false' : 'true')
							.attr('aria-label', (i + 1) + ' of ' + total);

						$pagination.eq(i)
							.attr('aria-current', i == index ? 'true' : null);

						if (video) {
							if (i == index && !document.hidden && !prefersReducedMotion) {
								var playPromise = video.play();

								if (playPromise && typeof playPromise.catch === 'function')
									playPromise.catch(function(error) {
										console.error('Unable to play the featured carousel video.', error);
									});
							}
							else
								video.pause();
						}
					});

					if ($status.length)
						$status.text((index + 1) + ' / ' + total);
				};

				$previous.on('click', function() {
					index = (index + total - 1) % total;
					showSlide();

					if (autoplayInterval > 0 && total > 1 && !prefersReducedMotion)
						startAutoplay();
				});

				$next.on('click', function() {
					index = (index + 1) % total;
					showSlide();

					if (autoplayInterval > 0 && total > 1 && !prefersReducedMotion)
						startAutoplay();
				});

				$pagination.on('click', function() {
					var selectedIndex = parseInt(this.getAttribute('data-carousel-slide'), 10);

					if (selectedIndex >= 0 && selectedIndex < total) {
						index = selectedIndex;
						showSlide();

						if (autoplayInterval > 0 && total > 1 && !prefersReducedMotion)
							startAutoplay();
					}
				});

				if ($carousel.find('.carousel-video').length) {
					$(document).on('visibilitychange', function() {
						if (document.hidden)
							$carousel.find('.carousel-video').each(function() {
								this.pause();
							});
						else
							showSlide();
					});
				}

				if (autoplayInterval > 0 && total > 1 && !prefersReducedMotion) {
					var stopAutoplay = function() {
						window.clearTimeout(autoplayTimer);
					};

					var startAutoplay = function() {
						stopAutoplay();

						if (document.hidden || $carousel.is(':hover') || $carousel.find(':focus').length)
							return;

						var delay = autoplayInterval,
							activeSlide = $slides.eq(index).get(0),
							video = activeSlide && activeSlide.querySelector('.carousel-video');

						if (video) {
							if (isFinite(video.duration) && video.duration > 0)
								delay = Math.max(delay, (video.duration + 1) * 1000);
							else
								video.addEventListener('loadedmetadata', function() {
									if ($slides.eq(index).get(0) == activeSlide)
										startAutoplay();
								}, { once: true });
						}

						autoplayTimer = window.setTimeout(function() {
							index = (index + 1) % total;
							showSlide();
							startAutoplay();
						}, delay);
					};

					$carousel.on('mouseenter focusin', stopAutoplay);
					$carousel.on('mouseleave', startAutoplay);
					$carousel.on('focusout', function() {
						window.setTimeout(startAutoplay, 0);
					});
					$(document).on('visibilitychange', function() {
						if (document.hidden)
							stopAutoplay();
						else
							startAutoplay();
					});
				}

				showSlide();

				if (autoplayInterval > 0 && total > 1 && !prefersReducedMotion)
					startAutoplay();
			});


})(jQuery);
