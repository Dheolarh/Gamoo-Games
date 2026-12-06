const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !expanded);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelectorAll('.video-launch').forEach((button) => {
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = button.dataset.videoSrc;
    player.title = button.dataset.videoTitle;
    player.loading = 'eager';
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    button.replaceWith(player);
  }, { once: true });
});

const revealTargets = document.querySelectorAll(
  '.section-kicker, .intro-grid, .collab-band, .section-heading, .video-card, .game-tile, .santa-intro, .santa-card, .santa-foot, .member-card, .contact-inner'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  document.documentElement.classList.add('has-scroll-reveal');

  revealTargets.forEach((element) => {
    element.classList.add('scroll-reveal');
    if (element.matches('.video-card, .game-tile, .santa-card, .member-card')) {
      const siblings = [...element.parentElement.children].filter((item) => item.matches(element.tagName.toLowerCase()));
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 5) * 65}ms`);
    }
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}
