(function ($) {
	'use strict';

	function isTouchDevice() {
		return ((navigator.maxTouchPoints > 0) ||
			(navigator.msMaxTouchPoints > 0));
	}

	const main = {
		init: function () {

			this.eventHandlers = {};
			this.eventHandlers.burgerMenuClickHandler = this.burgerMenuClickHandler.bind(this);
			this.eventHandlers.menuItemMouseoverHandler = this.menuItemMouseoverHandler.bind(this);
			this.eventHandlers.menuItemMouseleaveHandler = this.menuItemMouseleaveHandler.bind(this);
			this.eventHandlers.menuItemClickHandler = this.menuItemClickHandler.bind(this);
			this.eventHandlers.onBodyClickHandler = this.onBodyClickHandler.bind(this);
			this.eventHandlers.onBodyMenuClickHandler = this.onBodyMenuClickHandler.bind(this);
			this.eventHandlers.onResizeWindowHandler = this.onResizeWindowHandler.bind(this);

			this.timer = null;
			this.widthTracker = 0;
			this.$menuItemChildren = $('.menu-item-has-children');

			$(".clicker").on('click', this.eventHandlers.burgerMenuClickHandler);

			this.$menuItemChildren
				.on('mouseover', this.eventHandlers.menuItemMouseoverHandler)
				.on('mouseleave', this.eventHandlers.menuItemMouseleaveHandler)
				.on('click', '> a', this.eventHandlers.menuItemClickHandler);
		},

		burgerMenuClickHandler: function () {
			if (document.body.classList.contains("body-active-sidebar")) {
				$('.menu-item-has-children').removeClass('active');
				console.log('remove event')
				$(document.body).off('click', this.eventHandlers.onBodyClickHandler);
			}

			$("body").toggleClass("body-active-sidebar");

			if (document.body.classList.contains("body-active-sidebar") && window.innerWidth <= 991) {
				console.log('set event')
				$(document.body).on('click', this.eventHandlers.onBodyClickHandler);
			}

			window.addEventListener('resize', this.eventHandlers.onResizeWindowHandler, {passive: false});
		},

		menuItemMouseoverHandler: function (e) {
			if (!isTouchDevice() && window.innerWidth > 991) {
				e.currentTarget.classList.add('active');
			}
		},

		menuItemMouseleaveHandler: function (e) {
			if (!isTouchDevice() && window.innerWidth > 991) {
				e.currentTarget.classList.remove('active');
			}
		},

		menuItemClickHandler: function (e) {
			e.preventDefault();

			if (!isTouchDevice() && window.innerWidth > 991) {
				return false;
			}

			let _li = e.currentTarget.parentElement,
				_wrap = _li.querySelector('.sub-menu-wrap'),
				_wrapInner = _li.querySelector('.sub-menu-wrap .sub-menu');

			if (_li.classList.contains('active')) {
				_li.classList.remove('active');
				return false;
			}

			if (window.innerWidth <= 991) {
				_li.classList.add('active');

				_wrap.style.height = _wrapInner.clientHeight + 'px';

				setTimeout(function () {
					_wrap.style.height = null;
				}, 200)
			} else {
				_li.classList.add('active');
				$(document.body).on('click', this.eventHandlers.onBodyMenuClickHandler);
			}
		},

		onBodyClickHandler: function (e) {
			if ($(e.target).closest('.clicker').length === 1) {
				return;
			}

			if ($(e.target).closest('.main-menu').length === 0) {
				this.burgerMenuClickHandler();
			}
		},

		onBodyMenuClickHandler: function (e) {
			if ($(e.target).closest('.menu-item-has-children.active').length === 0) {
				$('.menu-item-has-children.active').removeClass('active');
				$(document.body).off('click', this.eventHandlers.onBodyMenuClickHandler);
			}
		},

		onResizeWindowHandler: function () {
			clearTimeout(this.timer);

			let widthTracker = this.widthTracker;

			this.timer = setTimeout(function () {
				if (widthTracker === window.innerWidth) {
					return;
				}

				let $activeItems = $('.menu-item-has-children.active');

				if ($activeItems.length > 0) {
					$activeItems.removeClass('active');
				}

				if (document.body.classList.contains("body-active-sidebar")) {
					document.body.classList.remove("body-active-sidebar")
				}
			}, 100);

			this.widthTracker = window.innerWidth;
		}

	}

	const faq = {
		init: function () {
			$(".faq__item:first-child .faq__title").addClass("faq-active");
			$(".faq__item:first-child .faq__content").show();
			$(".faq__title").on("click", function (e) {
				e.preventDefault();
				var $this = $(this);
				if (!$this.hasClass("faq-active")) {
					$(".faq__content").slideUp(1);
					$(".faq__title").removeClass("faq-active");
				}
				$this.toggleClass("faq-active");
				$this.next().slideToggle();
			});
		}
	}

	const shareButton = {
		init: function () {
			var self = this;

			self.windowArgs = 'toolbar=no,scrollbars=yes,resizable=yes,width=700,height=700'

			$('.share-buttons').on('click', 'a.btn-share', self.shareButtonHandler);
			$('.entry-container').on('click', 'a.btn-share-pinterest', self.sharePinterestButtonHandler);

			self.addPinterestBtn();
		},

		shareButtonHandler: function (e) {
			var self = shareButton, url,
				_this = this,
				_share = _this.parentNode;

			e.preventDefault();

			switch (_this.dataset.type) {
				case 'facebook':
					url = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(_share.dataset.permalink);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'pinterest':
					url = 'https://pinterest.com/pin/create/bookmarklet/?is_video=false&media=' + encodeURIComponent(_share.dataset.thumbnail) + '&url=' + encodeURIComponent(_share.dataset.permalink) + '&description=' + encodeURIComponent(_share.dataset.title);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'twitter':
					url = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(_share.dataset.title) + '&url=' + encodeURIComponent(_share.dataset.permalink);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'linkedin':
					url = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(_share.dataset.permalink) + '&title=' + encodeURIComponent(_share.dataset.title);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'telegram':
					url = 'tg://msg_url?url=' + encodeURIComponent(_share.dataset.permalink) + '&text=' + encodeURIComponent(_share.dataset.title);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'whatsapp':
					url = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(_share.dataset.title) + '%20' + encodeURIComponent(_share.dataset.permalink);
					window.open(url, '_blank', self.windowArgs);
					break;
				case 'email':
					url = 'mailto:?subject=' + encodeURIComponent(_share.dataset.title) + '&body=' + encodeURIComponent('Your message...\n\n\n Read more: ' + _share.dataset.permalink);
					window.open(url, '_blank');
					break;
				case 'print':
					window.print();
					break;
				case 'copy':
					self.copyToBuffer(_this, _share);
					break;
			}
		},

		sharePinterestButtonHandler: function (e) {
			var self = this;

			e.preventDefault();
			window.open(this.href, '_blank', self.windowArgs);
		},

		addPinterestBtn: function () {
			if (!document.body.classList.contains('single-post')) {
				return;
			}

			var _post = document.querySelector('article#post-item'),
				images = document.querySelectorAll('.entry-content img');

			images.forEach(function (image, key) {
				var url, button;

				if (image.className.indexOf('wp') === -1) {
					return;
				}

				if (image.dataset.pinterest === 'false') {
					return;
				}

				url = 'https://pinterest.com/pin/create/bookmarklet/?is_video=false';
				url += '&url=' + _post.dataset.permalink;
				url += '&media=' + image.src;
				url += '&description=' + _post.dataset.title;

				button = '<a href="' + url + '" class="btn-share btn-share-pinterest" data-type="pinterest"><i class="fab fa-pinterest"></i></a>';

				image.insertAdjacentHTML('afterend', button);
			});
		},

		copyToBuffer: function (_this, _share) {
			var input = document.createElement('input');

			input.type = 'text';
			input.class = 'hidden';
			input.value = _share.dataset.permalink;

			//document.body.appendChild(input);

			/* Select the text field */
			input.focus();
			input.select();
			input.setSelectionRange(0, 99999); /* For mobile devices */

			/* Copy the text inside the text field */
			navigator.clipboard.writeText(input.value);

			_this.classList.add('copied');

			input.remove();

			setTimeout(function () {
				_this.classList.remove('copied');
			}, 500)
		}
	};


	const feedback = {
		init: function () {
			this.eventHandlers = {};
			this.eventHandlers.loadMoreClickHandler = this.loadMoreClickHandler.bind(this);

			this.$feedback = $('.section-feedback');
			this.reviewGrid = '.review-grid';

			this.initMasonry();
			this.$feedback.on('click', '.load-more', this.eventHandlers.loadMoreClickHandler);
		},

		initMasonry: function () {
			this.$feedback.find(this.reviewGrid).masonry({
				itemSelector: '.review-item',
				columnWidth: '.review-item-sizer',
				percentPosition: true,
				gutter: 20,
			})
		},

		loadMoreClickHandler: function (e) {
			e.preventDefault();

			const _button = e.currentTarget,
				$grid = $(e.delegateTarget.querySelector(this.reviewGrid)),
				feedback = e.delegateTarget.dataset.feedback;

			$.ajax({
				url: theme_params.ajax_url,
				type: 'POST',
				data: {
					action: 'theme_ajax',
					ajax_action: 'feedback_load_more',
					items: feedback,
					per_page: _button.dataset.perPage,
					next: _button.dataset.next,
				},
				success: function (response) {
					if (response.success) {
						if (response.data.next) {
							_button.dataset.next = response.data.next;
						} else {
							_button.parentNode.remove();
						}

						$.each(response.data.posts, function (index, post) {
							let $post = $(post);

							$grid.append($post).masonry('appended', $post);
						});

						$grid.masonry('layout');
					}

				}
			})

		}
	};

	main.init()
	shareButton.init()
	faq.init()
	feedback.init();

}(jQuery));