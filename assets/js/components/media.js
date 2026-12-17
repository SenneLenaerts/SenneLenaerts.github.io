/*
	Media helpers shared by carousel.js and showcase.js.
	Loaded on every page by _layouts/default.html, before the page scripts.
*/

window.PortfolioMedia = (function() {
	var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// Play a video, ignoring the harmless error when a pause interrupts it.
	var playVideo = function(video, errorMessage) {
		var playPromise = video.play();
		if (playPromise && typeof playPromise.catch === 'function') {
			playPromise.catch(function(error) {
				if (error.name !== 'AbortError')
					console.error(errorMessage || 'Unable to play video.', error);
			});
		}
	};

	// Pause a video, optionally jumping back to the start.
	var pauseVideo = function(video, rewind) {
		video.pause();
		if (rewind)
			video.currentTime = 0;
	};

	return {
		prefersReducedMotion: prefersReducedMotion,
		playVideo: playVideo,
		pauseVideo: pauseVideo
	};
}());
