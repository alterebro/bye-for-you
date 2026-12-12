(function () {
	const LANG_MAP = {
		'en': { forYou: 'For you', following: 'Following' },
		'es': { forYou: 'Para ti', following: 'Siguiendo' },
		'fr': { forYou: 'Pour vous', following: 'Abonnements' },
		'pt': { forYou: 'Para você', following: 'Seguindo' },
		'zh-hant': { forYou: '為你推薦', following: '正在跟隨' },
		'zh-tw': { forYou: '為你推薦', following: '正在跟隨' },
		'zh': { forYou: '為你推薦', following: '正在跟隨' },
		'ja': { forYou: 'おすすめ', following: 'フォロー中' },
		'da': { forYou: 'Til dig', following: 'Følger' }
	};

	const getLanguage = () => {
		const lang = document.documentElement.lang || navigator.language || 'en';
		return lang.toLowerCase();
	};

	const getLabels = () => {
		const fullLang = getLanguage();
		const baseLang = fullLang.split('-')[0];

		return LANG_MAP[fullLang] || LANG_MAP[baseLang] || LANG_MAP['en'];
	};

	const getTabKind = (tab, labels) => {
		const pinned = tab.getAttribute('data-pinned-timeline');
		if (pinned === 'for-you' || pinned === 'following') return pinned;

		const text = tab.textContent.trim().toLowerCase();
		if (text.includes(labels.forYou.toLowerCase())) return 'for-you';
		if (text.includes(labels.following.toLowerCase())) return 'following';
		return null;
	};

	const removeForYouAndSelectFollowing = () => {
		const labels = getLabels();
		const navTabs = document.querySelectorAll('[role="tablist"] [role="tab"]');
		if (!navTabs.length) return;

		let forYouTab = null;
		let followingTab = null;

		navTabs.forEach(tab => {
			const kind = getTabKind(tab, labels);
			if (kind === 'for-you' && !forYouTab) {
				forYouTab = tab;
			} else if (kind === 'following' && !followingTab) {
				followingTab = tab;
			}
		});

		if (!forYouTab) return;

		const isSelected = forYouTab.getAttribute('aria-selected') === 'true';
		if (isSelected && followingTab) {
			followingTab.click();
		}

		const parent = forYouTab.closest('[role="presentation"]');
		(parent || forYouTab).remove();
	};

	const waitForTabs = () => {
		const tabsExist = document.querySelectorAll('[role="tab"]').length > 0;
		if (tabsExist) {
			removeForYouAndSelectFollowing();
		} else {
			setTimeout(waitForTabs, 500); 
		}
	};

	waitForTabs();

	const observer = new MutationObserver(() => {
		removeForYouAndSelectFollowing();
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true
	});
})();
