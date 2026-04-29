(function ($) {
  "use strict";

  /*--------------------------------------------------------------
    Expandable Service Card – FINAL & STABLE (FIXED)
  --------------------------------------------------------------*/

  $(document).ready(function () {

    let isAnimating = false; // prevents spam clicks

    $(document).on("click", ".learn-btn", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (isAnimating) return;
      isAnimating = true;

      const $btn = $(this);
      const $card = $btn.closest(".service-card-drop");

      if (!$card.length) {
        isAnimating = false;
        return;
      }

      const isOpen = $card.hasClass("active");

      /* ------------------------------------
         Close other cards (accordion style)
      ------------------------------------ */
      $(".service-card-drop.active")
        .not($card)
        .each(function () {
          const $other = $(this);
          $other.removeClass("active");
          $other.find(".learn-btn")
            .text("Learn More")
            .attr("aria-expanded", "false");
        });

      /* ------------------------------------
         Toggle current card
      ------------------------------------ */
      if (isOpen) {
        $card.removeClass("active");
        $btn.text("Learn More").attr("aria-expanded", "false");
      } else {
        $card.addClass("active");
        $btn.text("Close").attr("aria-expanded", "true");
      }

      /* ------------------------------------
         Allow CSS transition to finish
      ------------------------------------ */
      setTimeout(function () {
        isAnimating = false;

        // Refresh GSAP safely (your theme needs this)
        if (window.ScrollTrigger) {
          ScrollTrigger.refresh(true);
        }
      }, 450); // matches CSS animation timing

    });

  });

})(jQuery);
