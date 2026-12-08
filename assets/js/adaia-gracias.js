// Botón "Copiar": copia el enlace de la academia para que la persona lo guarde.
const copyBtn = document.getElementById('copy-btn');
const ACADEMY_URL = 'https://adaia.ailencatriel.com';

copyBtn.addEventListener('click', async () => {
  const label = copyBtn.querySelector('span');
  try {
    await navigator.clipboard.writeText(ACADEMY_URL);
  } catch {
    // Si el navegador no deja usar el portapapeles, selecciona el enlace para copiarlo a mano.
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('academy-url'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    label.textContent = 'Seleccionado';
    return;
  }
  copyBtn.classList.add('is-done');
  label.textContent = '¡Copiado!';
  setTimeout(() => { copyBtn.classList.remove('is-done'); label.textContent = 'Copiar'; }, 2200);
});
