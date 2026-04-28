function toggleFaq(el) {
    const item = el.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  function openModal() {
    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function closeOnOverlay(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  }

  function sendSupport() {
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;
    if (!assunto || !mensagem.trim()) {
      alert('Por favor, selecione uma categoria e descreva sua dúvida.');
      return;
    }
    closeModal();
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
      background: #1e293b; color: white; padding: 14px 24px;
      border-radius: 12px; font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 500; z-index: 300;
      box-shadow: 0 8px 32px rgba(0,0,0,.2);
      animation: fadeIn .3s;
      display: flex; align-items: center; gap: 10px;
    `;
    toast.innerHTML = `<span style="font-size:18px">✅</span> Solicitação enviada! Retornaremos em breve.`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  // Search filter
  document.querySelector('.search-input').addEventListener('input', function () {
    const q = this.value.toLowerCase();
    document.querySelectorAll('.faq-item').forEach(item => {
      const text = item.querySelector('.faq-question span').textContent.toLowerCase();
      item.style.display = text.includes(q) || q === '' ? '' : 'none';
    });
  });

  function voltarParaDash(){
    window.location.href = "technical-dash.html"
  }