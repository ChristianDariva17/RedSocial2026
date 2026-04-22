const toSessionUser = (user) => ({
  id: user.id,
  username: user.username,
  displayName: user.displayName,
  avatarUrl: user.avatarUrl
});

module.exports = {
  toSessionUser
};
