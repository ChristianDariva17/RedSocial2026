const userService = require('./user.service');

const searchUsersAndContacts = (viewerId, query) => userService.listSearchableUsers(viewerId, query);

module.exports = {
  searchUsersAndContacts
};
