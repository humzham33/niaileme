(function () {
    $(document).ready(function () {
        $(".filter-btn").on("click", function () {
            const category = $(this).data("category");
            $(".filter-btn").removeClass("active").attr("aria-selected", "false");
            $(this).addClass("active").attr("aria-selected", "true");

            const $rows = $(".product-table tbody tr");
            if (category === "all") {
                $rows.show();
            } else {
                $rows.hide();
                $rows.filter(".cid-" + category).show();
            }
        });

        $(".faq-question").on("click", function () {
            const $item = $(this).closest(".faq-item");
            $item.toggleClass("active");
            $(this).attr("aria-expanded", $item.hasClass("active"));
        });

        // 3. 手机端导航菜单切换
        $(".nav-toggle, #menuToggle").on("click", function () {
            const $nav = $(".nav-menu, #navMenu");
            $nav.toggleClass("active");
            $(this).attr("aria-expanded", $nav.hasClass("active"));
        });

        $(window).on("resize", function () {
            if ($(window).width() > 768) {
                $(".nav-menu, #navMenu").removeClass("active");
                $(".nav-toggle, #menuToggle").attr("aria-expanded", "false");
            }
        });

        if (window.location.pathname.indexOf("lxwm.html") === -1) {
            const protectedSelectors = ".description-d-content, .article-body";

            $(document).on("contextmenu selectstart copy", protectedSelectors, function (e) {
                e.preventDefault();
                return false;
            });

            $(document).on("keydown", function (e) {
                if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "C")) {
                    const selection = window.getSelection();
                    if (selection && selection.anchorNode) {
                        const $anchor = $(selection.anchorNode.nodeType === 3 ? selection.anchorNode.parentNode : selection.anchorNode);
                        if ($anchor.closest(protectedSelectors).length > 0) {
                            e.preventDefault();
                            return false;
                        }
                    }
                }
            });
        }
    });
})();
