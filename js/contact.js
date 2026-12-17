

(function ($) {
  "use strict";

 
  function showToast(message, type = "info", duration = 3000) {
 
    const colors = { info: "#333", success: "#0a8", error: "#e33" };
    const $t = $("<div>")
      .addClass("cg-toast")
      .attr("role", "status")
      .css({
        position: "fixed",
        right: "20px",
        bottom: "20px",
        padding: "10px 14px",
        "background-color": "#fff",
        color: colors[type] || colors.info,
        "border-radius": "8px",
        "box-shadow": "0 6px 22px rgba(0,0,0,0.12)",
        "z-index": 99999,
        "font-family": "Segoe UI, sans-serif"
      })
      .text(message);

    $("body").append($t);
    $t.hide().fadeIn(200);

    setTimeout(() => {
      $t.fadeOut(300, function () {
        $(this).remove();
      });
    }, duration);
  }

 
  function debounce(fn, wait) {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, arguments), wait);
    };
  }


  function initFAQ() {
    
    $(".faq").each(function () {
      const $faq = $(this);
      const $btn = $faq.find(".faq-question");
      const $ans = $faq.find(".faq-answer");

      $btn.attr({
        role: "button",
        "aria-expanded": "false",
        "aria-controls": "answer-" + Math.random().toString(36).slice(2, 9)
      });

      $ans.attr("id", $btn.attr("aria-controls"));
      $ans.attr("role", "region");
      $ans.hide();
    });

 
    $(document).on("click", ".faq-question", function (e) {
      const $btn = $(this);
      const $faq = $btn.closest(".faq");
      const $ans = $faq.find(".faq-answer");
      const $icon = $btn.find("span");

     
      $(".faq-answer").not($ans).slideUp(250);
      $(".faq-question").not($btn).attr("aria-expanded", "false").find("span").text("+");

 
      const isVisible = $ans.is(":visible");
      if (isVisible) {
        $ans.slideUp(250);
        $btn.attr("aria-expanded", "false");
        $icon.text("+");
      } else {
        $ans.slideDown(300, function () {
        
          $ans.attr("tabindex", "-1").focus();
        });
        $btn.attr("aria-expanded", "true");
        $icon.text("-");
      }
    });


    $(document).on("keydown", ".faq-question", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        $(this).trigger("click");
      }
    });
  }

 
  function initApplyPopup() {
    const popupHtml = `
      <div id="applyPopup" aria-hidden="true" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:9998;align-items:center;justify-content:center;">
        <div role="dialog" aria-modal="true" aria-labelledby="applyTitle"
             style="background:#fff;max-width:420px;width:90%;padding:24px;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,0.25);font-family:Segoe UI, sans-serif;">
          <h3 id="applyTitle" style="margin-top:0">Apply Now</h3>
          <p style="color:#444">Enter your email to apply for our upcoming programmes.</p>
          <input id="applyEmail" type="email" placeholder="your.email@example.com" style="width:100%;padding:10px;margin:10px 0;border-radius:6px;border:1px solid #ddd"/>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;">
            <button id="applySubmit" style="background:#12bceb;color:#000;border:none;padding:8px 14px;border-radius:6px;cursor:pointer">Submit</button>
            <button id="closePopup" style="background:#666;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer">Close</button>
          </div>
        </div>
      </div>
    `;
    $("body").append(popupHtml);


    $(document).on("click", ".membership-banner button", function () {
      $("#applyPopup").fadeIn(200).attr("aria-hidden", "false");
      
      const saved = localStorage.getItem("appliedEmail");
      if (saved) $("#applyEmail").val(saved);
   
      setTimeout(() => $("#applyEmail").focus(), 220);
      trapFocus("#applyPopup");
    });

   
    $(document).on("click", "#closePopup", function () {
      $("#applyPopup").fadeOut(180).attr("aria-hidden", "true");
    });

   
    $(document).on("keydown", function (e) {
      if (e.key === "Escape") {
        if ($("#applyPopup").is(":visible")) {
          $("#applyPopup").fadeOut(180).attr("aria-hidden", "true");
        }
      }
    });


    $(document).on("click", "#applySubmit", function () {
      const email = $("#applyEmail").val().trim();
      if (!validateEmail(email)) {
        showToast("Please enter a valid email address.", "error");
        $("#applyEmail").focus();
        return;
      }

  
      $(this).prop("disabled", true).text("Sending...");
      setTimeout(() => {
        $(this).prop("disabled", false).text("Submit");
     
        try {
          localStorage.setItem("appliedEmail", email);
        } catch (err) {}
        showToast("Thanks! We received your application — check your email.", "success");
        $("#applyPopup").fadeOut(200).attr("aria-hidden", "true");
      }, 900);
    });

   
    function trapFocus(selector) {
      const $modal = $(selector);
      const focusable = 'a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
      const $focusableEls = $modal.find(focusable);
      const firstFocusable = $focusableEls[0];
      const lastFocusable = $focusableEls[$focusableEls.length - 1];

      $modal.on("keydown.focusTrap", function (e) {
        if (e.key === "Tab") {
          if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
              e.preventDefault();
              lastFocusable.focus();
            }
          } else {
            if (document.activeElement === lastFocusable) {
              e.preventDefault();
              firstFocusable.focus();
            }
          }
        }
      });
    }
  }


  function initContactForm() {
    const $formBtn = $(".form-section button");
    const $inputs = $(".form-section input");


    const saved = localStorage.getItem("appliedEmail");
    if (saved) {
     
      $(".form-section").prepend(`<div style="background:#eef9f7;color:#0a5;padding:10px;border-radius:6px;margin-bottom:10px;">Welcome back — we have your application email: ${saved}</div>`);
    }

    $formBtn.on("click", function (e) {
      e.preventDefault();

     
      const name = $(".form-section input[type='text']").first().val()?.trim() || "";
      const email = $(".form-section input[type='email']").val()?.trim() || "";
      const phone = $(".form-section input[type='tel']").val()?.trim() || "";
      const msg = $(".form-section input[placeholder='Write Message']").val()?.trim() || "";

   
      if (!name) {
        showToast("Please enter your name.", "error");
        $(".form-section input[type='text']").first().focus();
        return;
      }
      if (!validateEmail(email)) {
        showToast("Please enter a valid email.", "error");
        $(".form-section input[type='email']").focus();
        return;
      }
      if (!phone || phone.length < 7) {
        showToast("Please enter a valid phone number.", "error");
        $(".form-section input[type='tel']").focus();
        return;
      }


      $formBtn.prop("disabled", true).text("Sending...");
      setTimeout(() => {
        $formBtn.prop("disabled", false).text("Send Message");
        showToast("Message sent successfully. We'll contact you soon.", "success");

        $inputs.val("");
      }, 900);
    });
  }


  function animateMembership() {
    const saved = localStorage.getItem("appliedEmail");
    if (!saved) {
      const $b = $(".membership-banner");
      if ($b.length) {
        $b.css("transition", "transform 0.5s ease-in-out");
        setTimeout(() => $b.css("transform", "scale(1.02)"), 600);
        setTimeout(() => $b.css("transform", "scale(1)"), 1200);
      }
    }
  }


  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  function enhanceAccessibility() {
    $(".membership-banner button").attr({ role: "button", tabindex: 0 });
  }


  $(function () {
    initFAQ();
    initApplyPopup();
    initContactForm();
    animateMembership();
    enhanceAccessibility();


    $("a[href^='#']").on("click", function (e) {
      e.preventDefault();
      const target = $($(this).attr("href"));
      if (target.length) {
        $("html, body").animate({ scrollTop: target.offset().top - 10 }, 700);
      }
    });


    $(window).on("resize", debounce(function () {
      $(".faq-answer").slideUp(150);
      $(".faq-question").attr("aria-expanded", "false").find("span").text("+");
    }, 250));
  });

})(jQuery);
