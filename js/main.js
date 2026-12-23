import { setText } from './ui.js';
import { searchStops } from './api.js';

setText('#stop-name', 'Trondheim S');

const stops = await searchStops('Trondehim S');
console.log(stops);
