import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://car-rental-api.goit.study',
  timeout: 10000,
});
