$(function () {
  const modalElement = document.getElementById('photoViewer');
  if (!modalElement) return;
  const modal = new bootstrap.Modal(modalElement);

  const getPhotoContextLabel = (photoId) => {
    const card = $(`[data-photo-card="${photoId}"]`);
    if (card.length) {
      return card.data('photo-caption') || card.data('photo-title') || '';
    }

    return $('[data-photo-modal-caption]').text().trim() || $('[data-photo-modal-title]').text().trim() || '';
  };

  const syncPhotoFavoriteButton = (button, photo) => {
    const contextLabel = getPhotoContextLabel(photo.id);
    const label = `${photo.favoritedByViewer ? 'Quitar de favoritos' : 'Guardar en favoritos'} la foto${contextLabel ? ` ${contextLabel}` : ''}`;
    button
      .toggleClass('active', photo.favoritedByViewer)
      .attr('aria-pressed', String(photo.favoritedByViewer))
      .attr('aria-label', label)
      .find('[data-photo-favorite-label]')
      .text(photo.favoritedByViewer ? 'Guardada' : 'Guardar');

    button
      .find('i')
      .attr('class', `bi ${photo.favoritedByViewer ? 'bi-heart-fill' : 'bi-heart'} me-1`);
  };

  const updatePhotoFavoriteUi = (photo) => {
    const card = $(`[data-photo-card="${photo.id}"]`);
    const cardButton = card.find(`[data-photo-favorite="${photo.id}"]`);
    syncPhotoFavoriteButton(cardButton, photo);
    cardButton.find('[data-photo-favorite-count]').text(photo.favoriteCount);

    const modalButton = $('[data-photo-modal-favorite]').filter((_, element) => $(element).attr('data-photo-favorite') === photo.id);
    syncPhotoFavoriteButton(modalButton, photo);
    modalButton.find('[data-photo-modal-favorite-count]').text(photo.favoriteCount);
    modalButton.find('[data-photo-modal-favorite-label]').text(photo.favoritedByViewer ? 'Guardada' : 'Guardar');
  };

  $(document).on('click', '[data-photo-open]', function () {
    const card = $(this).closest('[data-photo-card]');
    const photoId = card.data('photo-card');
    $('[data-photo-modal-image]').attr('src', card.data('photo-url'));
    $('[data-photo-modal-image]').attr('alt', card.data('photo-caption') || `Foto del álbum ${card.data('photo-title')}`);
    $('[data-photo-modal-caption]').text(card.data('photo-caption'));
    $('[data-photo-modal-title]').text(card.data('photo-title'));
    $('[data-photo-modal-favorite]').attr('data-photo-favorite', photoId);
    updatePhotoFavoriteUi({
      id: photoId,
      favoritedByViewer: card.find(`[data-photo-favorite="${photoId}"]`).hasClass('active'),
      favoriteCount: Number(card.find('[data-photo-favorite-count]').text() || 0)
    });
    modal.show();
  });

  $(document).on('click', '[data-photo-favorite]', function () {
    const button = $(this);
    const id = button.attr('data-photo-favorite');
    if (button.prop('disabled')) return;

    window.Reds.setLoading(button[0], true);
    $.post(`/ajax/photos/${id}/favorite`)
      .done(({ photo, message }) => {
        updatePhotoFavoriteUi(photo);
        window.Reds.toast(message);
      })
      .fail((xhr) => {
        window.Reds.toast(xhr.responseJSON?.message || 'No pudimos actualizar tus favoritos de fotos.', 'danger');
      })
      .always(() => window.Reds.setLoading(button[0], false));
  });
});
