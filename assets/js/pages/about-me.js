(function($) {

	// Game selection showcase.
		$('.gaming-showcase').each(function() {

			var $showcase = $(this),
				$gameTiles = $showcase.find('[data-game-select]'),
				$detailPanel = $showcase.find('.gaming-detail-panel'),
				$detailTitle = $detailPanel.find('[data-game-detail-title]'),
				$detailMaker = $detailPanel.find('[data-game-detail-maker]'),
				$detailOpinion = $detailPanel.find('[data-game-detail-opinion]'),
				$close = $detailPanel.find('[data-game-close]'),
				$selectedTile = $();

			if ($gameTiles.length == 0 || $detailPanel.length == 0)
				return;

			var closeDetails = function() {

				$detailPanel
					.removeClass('is-open')
					.attr('aria-hidden', 'true');
				$showcase.removeClass('is-detail-open');
				$showcase.find('.gaming-showcase-content').removeClass('is-detail-open');

				$gameTiles.attr('aria-expanded', 'false');

			};

			$gameTiles.on('click', function() {

				var $tile = $(this);

				if ($selectedTile.is($tile) && $detailPanel.hasClass('is-open')) {
					closeDetails();
					return;
				}

				$selectedTile = $tile;
				$detailTitle.text($tile.attr('data-game-title'));
				$detailMaker.text($tile.attr('data-game-maker'));
				$detailOpinion.text($tile.attr('data-game-opinion'));
				$gameTiles.attr('aria-expanded', 'false');
				$tile.attr('aria-expanded', 'true');
				$showcase.addClass('is-detail-open');
				$showcase.find('.gaming-showcase-content').addClass('is-detail-open');
				$detailPanel
					.attr('aria-hidden', 'false')
					.addClass('is-open');

			});

			$close.on('click', function() {
				closeDetails();
				$selectedTile.trigger('focus');
			});

		});

	// Hobbies & interests picker: the selected card shows its panel.
	// Arrows (and the left/right keys on a card) move to the previous/next
	// interest, wrapping around. A link to #interest-<id> opens that interest.
		document.querySelectorAll('[data-interests]').forEach(function(picker) {

			var cards = Array.from(picker.querySelectorAll('[data-interest]'));
			var section = picker.closest('section') || document;
			var index = 0;

			if (cards.length == 0)
				return;

			var select = function(newIndex, moveFocus) {

				index = (newIndex + cards.length) % cards.length;

				cards.forEach(function(card, i) {
					var isSelected = i === index;
					var panel = section.querySelector('[data-interest-panel="' + card.getAttribute('data-interest') + '"]');

					card.setAttribute('aria-selected', isSelected ? 'true' : 'false');
					card.tabIndex = isSelected ? 0 : -1;
					card.classList.toggle('is-selected', isSelected);

					if (panel)
						panel.hidden = !isSelected;
				});

				cards[index].scrollIntoView({ block: 'nearest', inline: 'center', behavior: PortfolioMedia.prefersReducedMotion ? 'auto' : 'smooth' });

				if (moveFocus)
					cards[index].focus();

			};

			cards.forEach(function(card, i) {
				card.addEventListener('click', function() { select(i, false); });
				card.addEventListener('keydown', function(event) {
					if (event.key === 'ArrowRight') { event.preventDefault(); select(index + 1, true); }
					else if (event.key === 'ArrowLeft') { event.preventDefault(); select(index - 1, true); }
					else if (event.key === 'Home') { event.preventDefault(); select(0, true); }
					else if (event.key === 'End') { event.preventDefault(); select(cards.length - 1, true); }
				});
			});

			var previous = picker.querySelector('[data-interests-previous]');
			var next = picker.querySelector('[data-interests-next]');
			if (previous) previous.addEventListener('click', function() { select(index - 1, false); });
			if (next) next.addEventListener('click', function() { select(index + 1, false); });

			// Open the interest named in the address, e.g. /about/#interest-music.
			var fromHash = cards.findIndex(function(card) {
				return '#interest-' + card.getAttribute('data-interest') === window.location.hash;
			});

			if (fromHash > 0)
				select(fromHash, false);
			else
				cards[0].classList.add('is-selected');

		});

})(jQuery);
