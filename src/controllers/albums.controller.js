const albumService = require('../services/album.service');
const { renderPage } = require('../utils/render.util');

const index = (req, res) => {
  renderPage(res, 'pages/albums/index', {
    title: 'Álbumes',
    albums: albumService.listAlbums(req.session.user.id)
  });
};

const show = (req, res) => {
  const album = albumService.getAlbum(req.params.id, req.session.user.id);
  if (!album) {
    return res.status(404).render('pages/error', { title: 'Álbum no encontrado', message: 'No existe ese álbum.' });
  }
  return renderPage(res, 'pages/albums/show', {
    title: album.title,
    album
  });
};

module.exports = {
  index,
  show
};
