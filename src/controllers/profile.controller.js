const userService = require('../services/user.service');
const { renderPage } = require('../utils/render.util');

const show = (req, res) => {
  const result = userService.getProfileByUsername(req.params.username, req.session.user.id);
  if (!result) {
    return res.status(404).render('pages/error', { title: 'Perfil no encontrado', message: 'Ese perfil no existe.' });
  }
  return renderPage(res, 'pages/profile/show', {
    title: result.profile.displayName,
    ...result
  });
};

const update = (req, res) => {
  const target = userService.getProfileByUsername(req.params.username, req.session.user.id);
  if (!target || !target.profile.isOwnProfile) {
    return res.status(403).json({ ok: false, message: 'No podés editar este perfil.' });
  }
  const result = userService.updateProfile(req.session.user.id, req.body);
  if (!result.ok) {
    return res.status(422).json({ ok: false, message: result.error });
  }
  req.session.user.displayName = result.user.displayName;
  req.session.user.avatarUrl = result.user.avatarUrl;
  return res.json({ ok: true, profile: result.user, message: 'Perfil actualizado.' });
};

module.exports = {
  show,
  update
};
