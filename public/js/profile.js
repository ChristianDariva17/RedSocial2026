$(function () {
  const form = $('[data-profile-form]');
  if (!form.length) return;
  form.on('submit', function (event) {
    event.preventDefault();
    const username = form.data('profile-form');
    $.ajax({
      url: `/profile/${username}`,
      method: 'POST',
      data: form.serialize()
    }).done(({ message }) => {
      window.Reds.toast(message);
      setTimeout(() => window.location.reload(), 500);
    }).fail((xhr) => {
      window.Reds.toast(xhr.responseJSON?.message || 'No pudimos guardar el perfil.', 'danger');
    });
  });
});
