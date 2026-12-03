/**
 *
 * Arquivo: src/middlewares/router.js
 * Data: 03/12/2026
 * Descrição: arquivo responsável por lidar com todas as rotas da aplicação.
 * Autores: Gabriel e Everton
 *
 */

import Vue from 'vue';
import Router from 'vue-router';
// import TodoList from '@/components/pages/TodoList';
import TodoList from '../components/pages/TodoList/TodoList'

Vue.use(Router);

const router = new Router({
  mode: 'history',
  routes: [
    { path: '/todo-list', name: 'todo-list', component: TodoList },
  ],
});

export default router;
