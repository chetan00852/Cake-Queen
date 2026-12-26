document.getElementById('y').textContent = new Date().getFullYear();
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));
// Builds the order message and opens it in WhatsApp (no server needed).
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `New cake order
Name: ${f.get('name')}
Phone: ${f.get('phone')}
Cake: ${f.get('type')}
Flavour: ${f.get('flavour')}
Weight: ${f.get('weight')}
Date needed: ${f.get('date')}
Details: ${f.get('msg')}`;
  window.open('https://wa.me/919881879858?text=' + encodeURIComponent(text), '_blank');
});
