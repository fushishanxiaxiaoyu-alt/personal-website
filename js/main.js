/**
 * 个人作品集网站 — 主脚本
 * 功能：手机端菜单、导航高亮、作品展廊滚轴
 */

(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a");
  var sections = document.querySelectorAll("section[id]");

  // ========== 手机端菜单开关 ==========
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ========== 滚动时高亮当前导航项（仅首页） ==========
  function highlightNav() {
    if (!sections.length) return;

    var scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNav);
  highlightNav();

  // ========== 作品展廊滚轴 ==========
  var carousel = document.getElementById("works-carousel");
  var prevBtn = document.querySelector(".carousel-btn-prev");
  var nextBtn = document.querySelector(".carousel-btn-next");

  if (carousel) {
    var carouselItems = carousel.querySelectorAll(".works-carousel-item");

    // 高亮当前居中的封面卡片
    function updateActiveItem() {
      var carouselRect = carousel.getBoundingClientRect();
      var centerX = carouselRect.left + carouselRect.width / 2;
      var closestItem = null;
      var minDistance = Infinity;

      carouselItems.forEach(function (item) {
        var rect = item.getBoundingClientRect();
        var itemCenter = rect.left + rect.width / 2;
        var distance = Math.abs(centerX - itemCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestItem = item;
        }
      });

      carouselItems.forEach(function (item) {
        item.classList.remove("is-active");
      });

      if (closestItem) {
        closestItem.classList.add("is-active");
      }
    }

    // 滚动到指定项目（箭头按钮用）
    function scrollToItem(direction) {
      var activeIndex = 0;

      carouselItems.forEach(function (item, index) {
        if (item.classList.contains("is-active")) {
          activeIndex = index;
        }
      });

      var nextIndex = activeIndex + direction;

      if (nextIndex < 0) {
        nextIndex = carouselItems.length - 1;
      } else if (nextIndex >= carouselItems.length) {
        nextIndex = 0;
      }

      carouselItems[nextIndex].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }

    carousel.addEventListener("scroll", updateActiveItem);
    window.addEventListener("resize", updateActiveItem);
    updateActiveItem();

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        scrollToItem(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        scrollToItem(1);
      });
    }

    // 鼠标滚轮 / 触控板纵向滚动 → 转为横向滚动
    carousel.addEventListener("wheel", function (event) {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        carousel.scrollLeft += event.deltaY;
      }
    }, { passive: false });
  }

})();
