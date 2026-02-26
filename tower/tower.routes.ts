export const route = [
  {
    path: 'tower',
    name: 'tower-index',
    component: () => import('./views/index.vue'),
    meta: {
      game: true,
    },
  },
  {
    path: 'tower/history',
    name: 'history',
    component: () => import('./views/history.vue'),
    meta: {
      game: true,
    },
  },
]
