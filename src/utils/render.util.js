const ejs = require('ejs');
const path = require('path');

const renderPage = (res, view, params = {}) => {
  res.render(view, params, (error, body) => {
    if (error) {
      return res.status(500).render('pages/error', { title: 'Error', error });
    }
    return res.render('layouts/main', {
      ...params,
      title: params.title || 'REDS',
      body,
      currentPath: res.locals.currentPath
    });
  });
};

const renderTemplateToString = async (template, data) => {
  const filePath = path.join(__dirname, '..', 'views', `${template}.ejs`);
  return new Promise((resolve, reject) => {
    ejs.renderFile(filePath, data, {}, (error, html) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(html);
    });
  });
};

module.exports = {
  renderPage,
  renderTemplateToString
};
