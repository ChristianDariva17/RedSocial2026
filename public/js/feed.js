$(function () {
  let refreshRequest = null;

  const syncPostButtonState = (button, pressed, label) => {
    button.toggleClass('active', pressed).attr('aria-pressed', String(pressed)).attr('aria-label', label);
  };

  const refreshFeed = (trigger) => {
    const feedList = $('#feedList');
    if (refreshRequest) return refreshRequest;

    if (trigger?.length) {
      window.Reds.setLoading(trigger[0], true);
    }

    feedList.attr('aria-busy', 'true');
    refreshRequest = $.get('/ajax/feed')
      .done((markup) => {
        feedList.html(markup);
      })
      .fail((xhr) => {
        window.Reds.toast(xhr.responseJSON?.message || 'No pudimos actualizar el feed.', 'danger');
      })
      .always(() => {
        feedList.attr('aria-busy', 'false');
        if (trigger?.length) {
          window.Reds.setLoading(trigger[0], false);
        }
        refreshRequest = null;
      });

    return refreshRequest;
  };

  const updatePostCard = (post) => {
    const card = $(`[data-post-card="${post.id}"]`);
    card.find('[data-like-count]').text(post.likeCount);
    const likeButton = card.find('[data-post-like]');
    const favoriteButton = card.find('[data-post-favorite]');
    likeButton.find('i').attr('class', `bi ${post.likedByViewer ? 'bi-heart-fill' : 'bi-heart'} me-1`);
    favoriteButton.find('i').attr('class', `bi ${post.favoritedByViewer ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1`);
    likeButton.find('[data-like-label]').text('Me gusta');
    favoriteButton.find('[data-favorite-label]').text(post.favoritedByViewer ? 'Guardado' : 'Guardar');
    syncPostButtonState(likeButton, post.likedByViewer, `${post.likedByViewer ? 'Quitar me gusta' : 'Dar me gusta'} a la publicación de ${post.author.displayName}. ${post.likeCount} me gusta`);
    syncPostButtonState(favoriteButton, post.favoritedByViewer, `${post.favoritedByViewer ? 'Quitar de favoritos' : 'Guardar en favoritos'} la publicación de ${post.author.displayName}`);
  };

  $(document).on('click', '[data-post-like]', function () {
    const button = $(this);
    const id = button.data('post-like');
    if (button.prop('disabled')) return;

    window.Reds.setLoading(button[0], true);
    $.post(`/ajax/posts/${id}/like`)
      .done(({ post, message }) => { updatePostCard(post); window.Reds.toast(message); })
      .fail((xhr) => window.Reds.toast(xhr.responseJSON?.message || 'No pudimos actualizar el apoyo.', 'danger'))
      .always(() => window.Reds.setLoading(button[0], false));
  });

  $(document).on('click', '[data-post-favorite]', function () {
    const button = $(this);
    const id = button.data('post-favorite');
    if (button.prop('disabled')) return;

    window.Reds.setLoading(button[0], true);
    $.post(`/ajax/posts/${id}/favorite`)
      .done(({ post, message }) => { updatePostCard(post); window.Reds.toast(message); })
      .fail((xhr) => window.Reds.toast(xhr.responseJSON?.message || 'No pudimos actualizar tus favoritos.', 'danger'))
      .always(() => window.Reds.setLoading(button[0], false));
  });

  $('[data-feed-refresh]').on('click', function () {
    refreshFeed($(this));
  });

  $('#feedComposer').on('submit', function (event) {
    event.preventDefault();
    const form = $(this);
    const content = $(this).find('textarea[name="content"]').val().trim();
    const submit = form.find('button[type="submit"]');
    if (!content) {
      window.Reds.toast('Escribí algo antes de publicar.', 'danger');
      form.find('textarea[name="content"]').addClass('is-invalid');
      return;
    }
    form.find('textarea[name="content"]').removeClass('is-invalid');
    window.Reds.setLoading(submit[0], true);
    $.post('/ajax/posts', form.serialize())
      .done(() => {
        form.trigger('reset');
        refreshFeed();
        window.Reds.toast('Publicación creada.');
      })
      .fail((xhr) => window.Reds.toast(xhr.responseJSON?.message || 'No pudimos publicar.', 'danger'))
      .always(() => window.Reds.setLoading(submit[0], false));
  });
});
