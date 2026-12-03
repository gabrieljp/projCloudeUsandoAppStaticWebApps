// @ts-nocheck
/**
 * Arquivo: main.js
 * Data: 03/12/2026
 * Descrição: arquivo responsável por lidar com toda a lógica de execução da app.
 * Autores: Gabriel e Everton
 */
import Vue from 'vue';
import router from './router/index';
import App from './App.vue';

new Vue({
  router,
  render: h => h(App),
}).$mount('#app');
