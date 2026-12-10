const lightbox = document.querySelector('.lightbox');
const previewImage = lightbox.querySelector('img');
const previewTitle = lightbox.querySelector('figcaption');

if (typeof lightbox.showModal === 'function') {
  document.querySelectorAll('.work-preview').forEach((link) => {
    link.addEventListener('click', (event) => {
      // 修飾キー付きクリックではブラウザーのリンク操作を優先します。
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      previewImage.src = link.href;
      previewImage.alt = link.querySelector('img').alt;
      previewTitle.textContent = link.closest('figure').querySelector('figcaption').textContent;
      lightbox.showModal();
    });
  });

  lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      const bounds = lightbox.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
        lightbox.close();
      }
    }
  });
}

// 画面に入った要素を一度だけ軽くフェードインします。
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;

      if (!reducedMotion.matches) {
        target.animate(
          [{ opacity: 0.55, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 460, easing: 'ease-out' }
        );
      }
      observer.unobserve(target);
    });
  });
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}
