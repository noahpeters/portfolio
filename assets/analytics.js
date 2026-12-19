if (window.location.origin === 'https://noah.peters.haus') {
	const measurementId = 'G-QZZTC649VC';
	window.dataLayer = window.dataLayer || [];
	window.gtag = function () {
		window.dataLayer.push(arguments);
	};

	window.gtag('js', new Date());
	window.gtag('config', measurementId, {
		cookie_domain: window.location.hostname,
		allow_google_signals: false,
		allow_ad_personalization_signals: false,
	});

	const tag = document.createElement('script');
	tag.async = true;
	tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
	document.head.appendChild(tag);
}
