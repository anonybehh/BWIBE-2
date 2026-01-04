var isMobileApp = true;
var isApp = true;
var isDesktop = false;

var setStatusBar;

$(function() {
	setStatusBar = setInterval(function() {
		try {
			// what is this joe?
			StatusBar.backgroundColorByHexString("#280071");
			clearInterval(setStatusBar);
		} catch (e) {}
	}, 500);


	$("#readme").attr("target", "_self");

	$.ajax({
		url: "http://bonziworld.com",	// BonziWORLD, huh? Let's check it out.
		timeout: 7777, 					// GRAND DAD!
		type: "GET",					// AJAX?!?!
		cache: false					// GRAND DAD
	}).fail(function() { 				// GRAND DAD?!?!
		$("#page_error").show();		// WHAT THE SHIT "GRAND DAD"
	});									// OHHHH

	$(".app_showcase").append(
		'<a class="app_chrome">' +
			'<img src="./img/app/desktop.png" alt="Open on PC for the best experience." />' +
		'</a>'
	);
});