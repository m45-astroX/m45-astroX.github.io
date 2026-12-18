
(() => {

	// ==================================================
	// Initialization
	// ==================================================

	const header = document.querySelector('[data-header]');
	const menu = document.querySelector('[data-menu]');
	const navigation = document.querySelector('[data-navigation]');
	const canvas = document.querySelector('[data-nightscape]');

	const reducedMotion =
		matchMedia('(prefers-reduced-motion: reduce)').matches;


	// ==================================================
	// Header
	// ==================================================

	if (header) {

		const updateHeader = () => {
			header.classList.toggle('scrolled', scrollY > 40);
		};

		updateHeader();

		addEventListener('scroll', updateHeader, {
			passive: true
		});

	}


	// ==================================================
	// Hamburger Menu
	// ==================================================

	if (header && menu && navigation) {

		const setMenu = (open) => {

			menu.setAttribute('aria-expanded', String(open));

			navigation.classList.toggle('open', open);
			header.classList.toggle('menu-open', open);
			document.body.classList.toggle('menu-open', open);

		};


		// メニューの開閉

		menu.addEventListener('click', () => {

			const open =
				menu.getAttribute('aria-expanded') !== 'true';

			setMenu(open);

		});


		// ナビゲーション選択時に閉じる

		navigation.querySelectorAll('a').forEach(link => {

			link.addEventListener('click', () => {
				setMenu(false);
			});

		});


		// Escapeキーで閉じる

		addEventListener('keydown', event => {

			if (
				event.key === 'Escape' &&
				menu.getAttribute('aria-expanded') === 'true'
			) {

				setMenu(false);
				menu.focus();

			}

		});


		// PC表示に切り替わった場合

		matchMedia('(min-width: 901px)')
			.addEventListener('change', event => {

				if (event.matches) {
					setMenu(false);
				}

			});

	}


	// ==================================================
	// Category Filter
	// ==================================================

	// 分類ボタンだけを取得する
	// 撮影情報の data-filter は対象に含めない

	const filterButtons =
		document.querySelectorAll('.filter [data-filter]');

	const workCards =
		document.querySelectorAll('.work-grid .work-card[data-category]');


	filterButtons.forEach(button => {

		button.addEventListener('click', () => {

			const category = button.dataset.filter;


			// 分類ボタンの選択状態を更新

			filterButtons.forEach(b => {

				b.setAttribute(
					'aria-pressed',
					String(b === button)
				);

			});


			// 選択された分類の作品のみ表示

			workCards.forEach(card => {

				card.hidden =
					category !== 'all' &&
					card.dataset.category !== category;

			});

		});

	});


	// ==================================================
	// Image Loading
	// ==================================================

	document.querySelectorAll('[data-original-image]')
		.forEach(img => {

			const parent = img.parentElement;


			// 画像が存在しない場合

			const missing = () => {

				parent.classList.add('missing');
				parent.disabled = true;

			};


			// 画像の読み込みに成功した場合

			const loaded = () => {

				parent.classList.remove('missing');
				parent.disabled = false;

			};


			// 読み込み状態を監視

			img.addEventListener('error', missing);
			img.addEventListener('load', loaded);


			// すでに読み込みが完了している場合

			if (img.complete) {

				if (img.naturalWidth > 0) {
					loaded();
				} else {
					missing();
				}

			}

		});


	// ==================================================
	// Photo Dialog
	// ==================================================

	const dialog = document.querySelector('[data-dialog]');

	if (dialog) {

		const dialogImage =
			dialog.querySelector('[data-dialog-image]');

		const dialogTitle =
			dialog.querySelector('[data-dialog-title]');

		const dialogDetails =
			dialog.querySelector('[data-dialog-details]');

		const closeButton =
			dialog.querySelector('[data-close]');


		// 最後にクリックした写真ボタン

		let lastPhotoButton = null;


		// ==================================================
		// Open Photo Dialog
		// ==================================================

		document.querySelectorAll('.work-image[data-photo]')
			.forEach(button => {

				button.addEventListener('click', event => {

					event.preventDefault();
					event.stopPropagation();


					// 元画像を取得

					const source = button.querySelector('img');

					if (!source || !source.naturalWidth) {
						return;
					}


					// 選択された写真を記録

					lastPhotoButton = button;


					// 拡大画像

					if (dialogImage) {

						dialogImage.src =
							source.currentSrc || source.src;

						dialogImage.alt =
							button.dataset.title || source.alt || '';

					}


					// 作品タイトル

					if (dialogTitle) {

						dialogTitle.textContent =
							button.dataset.title || '';

					}


					// ==================================================
					// Photograph Information
					// ==================================================

					if (dialogDetails) {

						const fields = [

							['カメラ', button.dataset.camera],

							['望遠鏡', button.dataset.telescope],

              				['レンズ', button.dataset.lens],

							['赤道儀', button.dataset.mount],

							['露光時間', button.dataset.exposure],

              				['F値', button.dataset.f],

							['ISO', button.dataset.iso],

							['Gain', button.dataset.gain],

							['フィルター', button.dataset.filter],

							['撮影地', button.dataset.location],

							['撮影日', button.dataset.date],

              				['編集ツール', button.dataset.editor]

						];


						// 前の作品の撮影情報を削除

						dialogDetails.replaceChildren();


						// 撮影情報を追加

						fields.forEach(([label, value]) => {

							// 空欄の項目は表示しない

							if (!value || !value.trim()) {
								return;
							}


							// 項目名

							const dt =
								document.createElement('dt');

							dt.textContent = label;


							// 撮影データ

							const dd =
								document.createElement('dd');

							dd.textContent = value;


							// モーダルに追加

							dialogDetails.append(dt, dd);

						});

					}


					// モーダルを表示

					if (!dialog.open) {
						dialog.showModal();
					}

				});

			});


		// ==================================================
		// Close Photo Dialog
		// ==================================================

		// ×ボタンで閉じる

		if (closeButton) {

			closeButton.addEventListener('click', event => {

				event.preventDefault();
				event.stopPropagation();

				if (dialog.open) {
					dialog.close();
				}

			});

		}


		// モーダルの外側をクリックして閉じる

		dialog.addEventListener('click', event => {

			if (event.target !== dialog) {
				return;
			}

			const bounds = dialog.getBoundingClientRect();

			const outside =
				event.clientX < bounds.left ||
				event.clientX > bounds.right ||
				event.clientY < bounds.top ||
				event.clientY > bounds.bottom;

			if (outside && dialog.open) {
				dialog.close();
			}

		});


		// モーダルを閉じた後の処理
		// ×ボタン・Escapeキー・背景クリックに共通

		dialog.addEventListener('close', () => {

			// 元の写真へフォーカスを戻す

			if (lastPhotoButton) {

				lastPhotoButton.focus({
					preventScroll: true
				});

			}

		});

	}


	// ==================================================
	// Copy Email Address
	// ==================================================

	document.querySelectorAll('[data-copy]')
		.forEach(button => {

			button.addEventListener('click', async () => {

				const status =
					document.querySelector('.copy-status');

				try {

					await navigator.clipboard.writeText(
						button.dataset.copy
					);

					if (status) {
						status.textContent = 'コピーしました。';
					}

				} catch {

					if (status) {

						status.textContent =
							'メールアドレスを選択してコピーしてください。';

					}

				}

			});

		});


	// ==================================================
	// Nightscape Animation
	// ==================================================

	if (!canvas) {
		return;
	}

	const context = canvas.getContext('2d');

	if (!context) {
		return;
	}


	// Basic Parameters

	const pixel = 5;

	let width = 0;
	let height = 0;
	let stars = [];


	// ==================================================
	// Random Number
	// ==================================================

	const random = (seed) => {

		const value =
			Math.sin(seed * 781.37) * 43758.5453;

		return value - Math.floor(value);

	};


	// ==================================================
	// Drawing Utility
	// ==================================================

	const fill = (x, y, w, h, color) => {

		context.fillStyle = color;

		context.fillRect(

			Math.floor(x),
			Math.floor(y),
			Math.ceil(w),
			Math.ceil(h)

		);

	};


	// ==================================================
	// Resize Canvas
	// ==================================================

	const resize = () => {

		const bounds = canvas.getBoundingClientRect();

		width = Math.max(
			1,
			Math.floor(bounds.width / pixel)
		);

		height = Math.max(
			1,
			Math.floor(bounds.height / pixel)
		);


		canvas.width = width;
		canvas.height = height;


		// 星の配置

		stars = Array.from(

			{
				length: Math.floor(width * height / 950)
			},

			(_, index) => ({

				x: Math.floor(
					random(index + 8) * width
				),

				y: Math.floor(
					random(index + 31) * height * 0.72
				),

				bright:
					random(index + 54) > 0.88,

				phase:
					random(index + 77) * Math.PI * 2

			})

		);


		if (reducedMotion) {
			draw(0);
		}

	};


	// ==================================================
	// Draw Nightscape
	// ==================================================

	const draw = (time) => {


		// --------------------------------------------------
		// Sky
		// --------------------------------------------------

		const sky =
			context.createLinearGradient(0, 0, 0, height);

		sky.addColorStop(0, '#0b1020');
		sky.addColorStop(1, '#17233d');

		context.fillStyle = sky;

		context.fillRect(0, 0, width, height);


		// --------------------------------------------------
		// Stars
		// --------------------------------------------------

		stars.forEach(star => {

			context.globalAlpha = reducedMotion

				? 0.7

				: 0.55 +
					Math.sin(
						time / 1200 + star.phase
					) * 0.18;


			fill(

				star.x,
				star.y,

				star.bright ? 2 : 1,
				star.bright ? 2 : 1,

				star.bright
					? '#e6c57a'
					: '#d9e0ee'

			);

		});

		context.globalAlpha = 1;


		// --------------------------------------------------
		// Horizon
		// --------------------------------------------------

		const horizon =
			Math.floor(height * 0.73);

		context.fillStyle = '#111a2c';

		context.beginPath();

		context.moveTo(0, height);
		context.lineTo(0, horizon);

		for (let x = 0; x <= width; x += 14) {

			context.lineTo(

				x,

				horizon - 4 -
					random(x + 12) * 10

			);

		}

		context.lineTo(width, height);
		context.closePath();
		context.fill();


		// --------------------------------------------------
		// Buildings
		// --------------------------------------------------

		let x = 0;
		let building = 0;

		while (x < width) {

			const buildingWidth =

				8 + Math.floor(
					random(building + 100) * 15
				);

			const buildingHeight =

				10 + Math.floor(
					random(building + 160) * 30
				);

			const top = height - buildingHeight;


			// ビル本体

			fill(

				x,
				top,

				buildingWidth,
				buildingHeight,

				building % 3
					? '#0a1020'
					: '#0c1426'

			);


			// 窓の明かり

			for (
				let wy = top + 5;
				wy < height - 3;
				wy += 7
			) {

				for (
					let wx = x + 3;
					wx < x + buildingWidth - 2;
					wx += 6
				) {

					if (
						random(wx * 2 + wy * 5) > 0.68
					) {

						fill(

							wx,
							wy,
							1,
							1,

							'#c49d58'

						);

					}

				}

			}


			x += buildingWidth + 1;
			building += 1;

		}


		// --------------------------------------------------
		// Animation
		// --------------------------------------------------

		if (!reducedMotion) {
			requestAnimationFrame(draw);
		}

	};


	// ==================================================
	// Start Animation
	// ==================================================

	new ResizeObserver(resize).observe(canvas);

	resize();

	if (!reducedMotion) {
		requestAnimationFrame(draw);
	}


})();
