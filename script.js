const links = Array.from(document.querySelectorAll('.toc a'));
function updateSection() {
  const current = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 120).pop() || links[0];
  links.forEach(link => link.classList.toggle('active', link === current));
}
window.addEventListener('scroll', updateSection, {passive:true});
updateSection();
