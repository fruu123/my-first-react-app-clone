module.exports = [
  { method: 'GET',    path: '/custom-users',       handler: 'custom-user.find' },
  { method: 'GET',    path: '/custom-users/:id',   handler: 'custom-user.findOne' },
  { method: 'POST',   path: '/custom-users',       handler: 'custom-user.create' },
  { method: 'PUT',    path: '/custom-users/:id',   handler: 'custom-user.update' },
  { method: 'PATCH',  path: '/custom-users/:id',   handler: 'custom-user.update' },
  { method: 'DELETE', path: '/custom-users/:id',   handler: 'custom-user.delete' },
];
