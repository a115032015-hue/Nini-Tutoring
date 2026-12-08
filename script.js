(function () {
  'use strict';

  /**
   * 初始化手機版頂部導覽列漢堡選單開合功能
   */
  function initMobileNav() {
    var toggleBtn = document.querySelector('.nav-toggle');
    var siteNav = document.getElementById('primary-navigation');
    var siteHeader = document.querySelector('.site-header');

    if (!toggleBtn || !siteNav) {
      return;
    }

    function setMenuState(isOpen) {
      siteNav.classList.toggle('is-open', isOpen);
      toggleBtn.classList.toggle('is-active', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isOpen ? '關閉主導覽選單' : '開啟主導覽選單');
    }

    toggleBtn.addEventListener('click', function () {
      var isCurrentlyOpen = siteNav.classList.contains('is-open');
      setMenuState(!isCurrentlyOpen);
    });

    siteNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenuState(false);
      }
    });

    document.addEventListener('click', function (event) {
      if (
        siteNav.classList.contains('is-open') &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    var desktopMedia = window.matchMedia('(min-width: 1024px)');
    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener('change', function (event) {
        if (event.matches) {
          setMenuState(false);
        }
      });
    }
  }

  /**
   * 預留架構：聯絡頁 FAQ 手風琴開合控制
   */
  function initFaqAccordion() {
    var faqButtons = document.querySelectorAll('.faq-question');
    if (!faqButtons.length) {
      return;
    }

    faqButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var answerId = button.getAttribute('aria-controls');
        var answerEl = answerId ? document.getElementById(answerId) : null;
        if (!answerEl) {
          return;
        }

        var isExpanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        answerEl.hidden = isExpanded;

        var iconEl = button.querySelector('.faq-icon');
        if (iconEl) {
          iconEl.textContent = isExpanded ? '+' : '−';
        }
      });
    });
  }

  /**
   * 預留架構：聯絡頁 LINE ID 複製與靜態諮詢小幫手
   */
  function initContactHelper() {
    var copyIdBtn = document.getElementById('copy-line-id-btn');
    var lineIdEl = document.getElementById('line-official-id');
    var idFeedbackEl = document.getElementById('line-copy-feedback');

    if (copyIdBtn && lineIdEl && navigator.clipboard) {
      copyIdBtn.addEventListener('click', function () {
        var lineId = lineIdEl.textContent.trim();
        navigator.clipboard.writeText(lineId).then(function () {
          if (idFeedbackEl) {
            idFeedbackEl.textContent = '已複製官方 LINE ID：' + lineId;
          }
        });
      });
    }

    var helperForm = document.getElementById('inquiry-helper-form');
    var formFeedbackEl = document.getElementById('form-copy-feedback');
    if (helperForm && navigator.clipboard) {
      helperForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var parentName = (document.getElementById('parent-name').value || '家長').trim();
        var grade = document.getElementById('student-grade').value;
        var areaTime = (document.getElementById('area-time').value || '待討論').trim();
        var checkedGoals = Array.prototype.slice
          .call(helperForm.querySelectorAll('input[name="goal"]:checked'))
          .map(function (item) {
            return item.value;
          });

        var summary = [
          '您好，我想預約 nini家教網國小全科陪讀試教：',
          '• 家長稱呼：' + parentName,
          '• 孩子年級：' + grade,
          '• 期望重點：' + (checkedGoals.length ? checkedGoals.join('、') : '全科作業陪讀與習慣建立'),
          '• 地區與時段：' + areaTime
        ].join('\n');

        navigator.clipboard.writeText(summary).then(function () {
          if (formFeedbackEl) {
            formFeedbackEl.textContent = '已複製需求訊息！請直接開啟官方 LINE@ 貼上發送。';
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initFaqAccordion();
    initContactHelper();
  });
})();
