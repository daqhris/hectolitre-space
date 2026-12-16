$(document).ready(function ($) {

	// Simple email check: something@something.tld, no spaces
	function isValidEmailAddress(emailAddress) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
	}

	// show an error message and bring it into view below the fixed header
	function showError(errorSelector, fieldSelector) {
		var box = $(errorSelector);
		box.fadeIn('slow');
		$(fieldSelector).focus();
		$('html, body').animate({ scrollTop: Math.max(0, box.offset().top - 180) }, 250);
	}

	// hide messages
	$(".error").hide();
	$(".success").hide();

	$('#contactForm input, #contactForm textarea').click(function () {
		$(".error").fadeOut();
	});

	// on submit: stop the post and show the matching message when a field is invalid
	$("#contactForm #submit").click(function () {
		$(".error").hide();
		$("#mailnote").hide();

		var name = $.trim($("#name").val());
		if (name === "") {
			showError('#fname', '#name');
			return false;
		}

		var email = $.trim($("#email").val());
		if (email === "" || !isValidEmailAddress(email)) {
			showError('#fmail', '#email');
			return false;
		}

		var comments = $.trim($("#msg").val());
		if (comments === "") {
			showError('#fmsg', '#msg');
			return false;
		}
	});

	// The site is hosted on GitHub Pages, which cannot run sendcontact.php: open the visitor's
	// email app with the message ready to send. The address is the one in the form's action,
	// which also works as a plain fallback without JavaScript.
	$("#contactForm").on("submit", function (event) {
		event.preventDefault();

		// hidden anti-spam field: people never fill it
		if ($(this).find('[name="website"]').val() !== "") {
			return;
		}

		var body = "Nom : " + $.trim($("#name").val()) + "\n" +
			"Email : " + $.trim($("#email").val()) + "\n\n" +
			$.trim($("#msg").val());

		window.location.href = $(this).attr("action") +
			"?subject=" + encodeURIComponent("Message du site old.hectolitre.space") +
			"&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));

		// a page cannot tell whether an email app opened: always show the address as well
		$("#mailnote").show();
	});

});
