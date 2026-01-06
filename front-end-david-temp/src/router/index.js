import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'
import Game from '../views/Game.vue'
import new_game from '../views/new_game.vue'
import join_game from '../views/join_game.vue'
import lobby from '../views/lobby.vue'

Vue.use(VueRouter)

const routes = [{
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/new_game',
    name: 'new_game',
    component: new_game
  },
  {
    path: '/join_game',
    name: 'join_game',
    component: join_game
  },
  {
    path: '/lobby',
    name: 'lobby',
    component: lobby
  },
  {
    path: '/game',
    name: 'game',
    component: Game
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router