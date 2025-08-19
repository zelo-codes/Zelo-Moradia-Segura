// Rolagem suave para âncoras internas (se usar IDs na página)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// (Opcional) Marcação simples de cliques em CTAs para futura integração com GA/Pixel
const track = (name) => {
  // Substitua por gtag/gtm ou fbq se já estiverem no projeto
  console.log(`[track] CTA: ${name}`);
};

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => track(btn.textContent.trim()));
});
