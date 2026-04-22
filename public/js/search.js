$(function () {
  const forms = $('[data-search-form]');
  if (!forms.length) return;
  forms.on('submit', function (event) {
    const form = $(this);
    const query = form.find('[data-search-input]').val().trim();
    if (!$('#searchResults').length) return;
    if (window.location.pathname === '/search') return;
    event.preventDefault();
    $('#searchResults').attr('aria-busy', 'true').load(`/ajax/search?q=${encodeURIComponent(query)}`, () => {
      $('#searchResults').attr('aria-busy', 'false');
    });
    window.history.replaceState({}, '', `/search?q=${encodeURIComponent(query)}`);
  });

  $(document).on('click', '[data-contact-favorite]', function () {
    const button = $(this);
    if (button.prop('disabled')) return;

    window.Reds.setLoading(button[0], true);
    $.post(`/ajax/contacts/${button.data('contact-favorite')}/favorite`)
      .done(({ isFavorite, message }) => {
        const card = button.closest('.contact-card');
        const name = card.find('.contact-link').text().trim() || 'este contacto';
        button
          .toggleClass('active', isFavorite)
          .attr('aria-pressed', String(isFavorite))
          .attr('aria-label', `${isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'} a ${name}`)
          .find('i')
          .attr('class', `bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`);
        button.find('.visually-hidden').text(isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos');
        window.Reds.toast(message);
      })
      .fail((xhr) => window.Reds.toast(xhr.responseJSON?.message || 'No pudimos actualizar tus contactos favoritos.', 'danger'))
      .always(() => window.Reds.setLoading(button[0], false));
  });
});
