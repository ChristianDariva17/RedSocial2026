(function () {
  window.Reds = {
    toast(message, variant = 'success') {
      const stack = document.querySelector('[data-toast-stack]');
      if (!stack) return;
      const toast = document.createElement('div');
      toast.className = `toast align-items-center reds-toast reds-toast--${variant} border-0 show`;
      toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar notificación"></button></div>`;
      stack.appendChild(toast);
      setTimeout(() => toast.remove(), 3500);
    },
    setLoading(button, loading) {
      if (!button) return;
      button.disabled = loading;
      const spinner = button.querySelector('.spinner-border');
      if (spinner) spinner.classList.toggle('d-none', !loading);
    }
  };
})();
