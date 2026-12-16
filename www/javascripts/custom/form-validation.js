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

	// Open the visitor's email app with the message ready to send, and show the address as well:
	// a page cannot tell whether an email app opened.
	function openEmailApp(form) {
		var body = "Nom : " + $.trim($("#name").val()) + "\n" +
			"Email : " + $.trim($("#email").val()) + "\n\n" +
			$.trim($("#msg").val());

		window.location.href = form.attr("action") +
			"?subject=" + encodeURIComponent("Message du site old.hectolitre.space") +
			"&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
		$("#mailnote").show();
	}

	// The site is hosted on GitHub Pages, which cannot run PHP: the message goes to sendcontact.php on
	// the OVH hosting (address in the form's data-endpoint). If that server refuses, fails or takes more
	// than 4 seconds, fall back to the email app. Without JavaScript, the form's action does the same.
	$("#contactForm").on("submit", function (event) {
		event.preventDefault();
		var form = $(this);
		var button = $("#submit");

		// hidden anti-spam field: people never fill it
		if (form.find('[name="website"]').val() !== "") {
			return;
		}

		button.prop("disabled", true);
		$.ajax({
			url: form.attr("data-endpoint"),
			type: "POST",
			data: form.serialize() + "&reply=json",
			dataType: "json",
			timeout: 4000
		}).done(function (answer) {
			if (answer && answer.ok === true) {
				window.location.href = "thanks.html";
			} else {
				openEmailApp(form);
			}
		}).fail(function () {
			openEmailApp(form);
		}).always(function () {
			button.prop("disabled", false);
		});
	});

});
