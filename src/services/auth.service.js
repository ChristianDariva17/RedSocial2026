const usersRepository = require('../repositories/in-memory/users.repository');
const sessionsRepository = require('../repositories/in-memory/sessions.repository');

const normalizeCredentials = (input = {}) => ({
  username: String(input.username || '').trim(),
  email: String(input.email || '').trim().toLowerCase(),
  password: String(input.password || '').trim(),
  displayName: String(input.displayName || '').trim()
});

const login = (input) => {
  const credentials = normalizeCredentials(input);
  const user = usersRepository.findByUsername(credentials.username) || usersRepository.findByEmail(credentials.email);
  if (!user || user.password !== credentials.password) {
    return { ok: false, error: 'Credenciales inválidas.' };
  }
  return { ok: true, user, sessionUser: sessionsRepository.toSessionUser(user) };
};

const register = (input) => {
  const data = normalizeCredentials(input);
  if (!data.username || !data.email || !data.password) {
    return { ok: false, error: 'Completá usuario, email y contraseña.' };
  }
  if (usersRepository.findByUsername(data.username)) {
    return { ok: false, error: 'Ese username ya existe.' };
  }
  if (usersRepository.findByEmail(data.email)) {
    return { ok: false, error: 'Ese email ya está registrado.' };
  }
  const user = usersRepository.create({
    username: data.username,
    email: data.email,
    password: data.password,
    displayName: data.displayName || data.username
  });
  return { ok: true, user, sessionUser: sessionsRepository.toSessionUser(user) };
};

module.exports = {
  login,
  register
};
