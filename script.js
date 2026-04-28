// ── 3D tilt on hero card (only runs if #tilt exists on the page) ──
(() => {
  const card = document.getElementById('tilt');
  if (!card || window.matchMedia('(hover: none)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0) rotateX(0)';
  });
})();

// ── Save vCard (only runs if #saveBtn exists on the page) ──
(() => {
  const btn = document.getElementById('saveBtn');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Medina;Giancarlo;;;',
      'FN:Giancarlo Medina',
      'ORG:Medenezer Electronic Payments',
      'TITLE:Sales Director',
      'TEL;TYPE=CELL:+19083460883',
      'EMAIL;TYPE=WORK:giancarlo.medina@elecpayments.com',
      'EMAIL;TYPE=HOME:medenezerllc@gmail.com',
      'URL:https://electronicpayments.com',
      'ADR;TYPE=WORK:;;;New York;NY;;USA',
      'END:VCARD'
    ].join('\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Giancarlo-Medina.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
})();
