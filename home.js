import {
  initSquareSignsUI,
  initMobileMenu,
  initStickyHeader,
} from './design-system/functions.js';
import { initCart } from './cart-ui.js';
import { initSearch } from './search-ui.js';

initSquareSignsUI();
initCart({ openOnAdd: false });
initSearch();

const header = document.getElementById('site-header');
if (header) initStickyHeader(header);

const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileOverlay = document.getElementById('mobile-overlay');
if (menuToggle && mobileDrawer) {
  initMobileMenu(menuToggle, mobileDrawer, mobileOverlay);
}
