/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/banner.png"
/*!************************!*\
  !*** ./src/banner.png ***!
  \************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"2b84f56823c048a64b44.png\";\n\n//# sourceURL=webpack://resfinal/./src/banner.png?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _banner_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./banner.png */ \"./src/banner.png\");\n\r\n\r\nfunction loadhomepage(){\r\n    let maindiv=document.getElementById(\"content\");\r\n    maindiv.innerHTML=\"\";\r\nlet heading=document.createElement(\"h1\");\r\nheading.textContent=\"Nityanand Canteen\";\r\nlet ima=document.createElement(\"img\");\r\nima.src=_banner_png__WEBPACK_IMPORTED_MODULE_0__;\r\nlet para=document.createElement(\"p\");\r\npara.textContent=\"Nityanand Canteen is a warm and welcoming place that offers delicious and affordable Indian food. It is known for its authentic flavors, especially the wholesome rice plate and spicy Misal Pav. The canteen provides fresh, hygienic meals served in a traditional style. It is a favorite spot for students and food lovers looking for tasty and satisfying food. Overall, it combines quality, taste, and a homely dining experience.\";\r\nmaindiv.appendChild(heading);\r\nmaindiv.appendChild(ima);\r\nmaindiv.appendChild(para);\r\n}\r\nfunction loadmenu(){\r\n    \r\n   let maindiv=document.getElementById(\"content\");\r\n   maindiv.innerHTML=\"\";\r\n   let ls=document.createElement(\"p\");\r\n   ls.textContent=\"Nityanand Canteen offers a variety of delicious and affordable food options to suit everyone’s taste. The menu includes wholesome meals like Rice Plate, Special Rice Plate, and Dal Rice, providing a complete and satisfying experience. For snacks, popular choices such as Misal Pav, Vada Pav, and Samosa are available, known for their rich and spicy flavors. The canteen also serves light fast food items like Veg Sandwich and Grilled Sandwich. To complement the food, beverages like tea, coffee, buttermilk, and cold drinks are offered, making it a perfect place for a quick and tasty meal.\";\r\n   maindiv.appendChild(ls);\r\n}\r\nfunction loadcontact(){\r\n let maindiv=document.getElementById(\"content\");\r\n maindiv.innerHTML=\"\";\r\n   let ls=document.createElement(\"p\");\r\n   ls.textContent=\"For any inquiries or orders, feel free to contact Nityanand Canteen(+917666672528). We are always ready to serve fresh and delicious food with a smile. You can visit us directly at our canteen during working hours or reach out through our contact number for quick assistance. Our friendly staff ensures a smooth and satisfying experience for every customer. We look forward to serving you and making your dining experience enjoyable.\";\r\n   maindiv.appendChild(ls);\r\n}\r\nlet b1=document.getElementById(\"home\");\r\nb1.addEventListener('click',()=>{\r\n    loadhomepage();\r\n})\r\nlet b2=document.getElementById(\"Menu\");\r\nb2.addEventListener('click',()=>{\r\n    loadmenu();\r\n})\r\nlet b3=document.getElementById(\"Contact\");\r\nb3.addEventListener('click',()=>{\r\n    loadcontact();\r\n})\n\n//# sourceURL=webpack://resfinal/./src/index.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;