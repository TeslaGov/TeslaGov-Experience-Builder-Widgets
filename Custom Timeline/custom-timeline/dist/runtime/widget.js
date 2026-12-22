System.register(["jimu-core","jimu-arcgis"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./node_modules/resolve-url-loader/index.js??ruleSet[1].rules[3].use[2]!./node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[3].use[3]!./your-extensions/widgets/custom-timeline/src/runtime/style.css":
/*!***********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./node_modules/resolve-url-loader/index.js??ruleSet[1].rules[3].use[2]!./node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[3].use[3]!./your-extensions/widgets/custom-timeline/src/runtime/style.css ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* Styled after Esri's TimeSlider widget. */
/* Colors come from the Experience Builder theme so the widget follows light/dark app themes */
.custom-timeline-widget,
.custom-timeline-status {
  --ct-bg: var(--sys-color-surface-paper, #ffffff);
  --ct-text: var(--sys-color-surface-paper-text, #323232);
  --ct-hint: var(--sys-color-surface-paper-hint, #8a8a8a);
  --ct-rail: color-mix(in srgb, var(--ct-text) 55%, transparent);
  --ct-tick: var(--sys-color-divider-input, #b3b3b3);
  --ct-hover: var(--sys-color-action-hover, #f0f0f0);
  --ct-primary: var(--sys-color-primary-main, #0079c1);
  --ct-primary-dark: var(--sys-color-primary-dark, #005e96);
  --ct-primary-text: var(--sys-color-primary-text, #ffffff);
  --ct-error: var(--sys-color-error-main, #d32f2f);
}

.custom-timeline-frame {
  box-sizing: border-box;
  max-width: 100%;
  overflow: auto;
}

.custom-timeline-widget {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-content: flex-start;
  gap: 8px 16px;
  min-height: 100%;
  font-family: inherit;
  -webkit-user-select: none;
  user-select: none;
  color: var(--ct-text);
}

.custom-timeline-date {
  flex-basis: 100%;
  font-size: 13px;
  font-weight: 600;
}

.custom-timeline-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 8px 12px;
}

.custom-timeline-toolbar,
.custom-timeline-playback {
  padding-inline-end: 12px;
  border-inline-end: 1px solid var(--ct-tick);
}

.custom-timeline-control-group {
  display: flex;
  align-items: center;
  gap: 2px;
}

.custom-timeline-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--ct-hint);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.custom-timeline-btn:hover {
  background: var(--ct-hover);
  color: var(--ct-text);
}

.custom-timeline-btn:focus-visible {
  outline: 2px solid var(--ct-primary);
  outline-offset: 1px;
}

.custom-timeline-btn-play {
  width: 34px;
  height: 34px;
  background: var(--ct-primary);
  color: var(--ct-primary-text);
  margin: 0 2px;
}

.custom-timeline-btn-play:hover {
  background: var(--ct-primary-dark);
  color: var(--ct-primary-text);
}

.custom-timeline-btn-loop {
  border-radius: 4px;
}

.custom-timeline-btn.is-active {
  color: var(--ct-primary);
  background: color-mix(in srgb, var(--ct-primary) 14%, transparent);
}

.custom-timeline-btn.is-active:hover {
  background: color-mix(in srgb, var(--ct-primary) 22%, transparent);
}

.custom-timeline-track-wrap {
  position: relative;
  flex: 1 1 280px;
  min-width: 0;
  padding-top: 18px;
  padding-bottom: 18px;
  /* Reserve space for centered date labels at both ends of the rail. */
  padding-inline: 40px;
}

.custom-timeline-track {
  position: relative;
  height: 20px;
  cursor: pointer;
}

.custom-timeline-track:focus-visible {
  outline: 2px solid var(--ct-primary);
  outline-offset: 4px;
  border-radius: 4px;
}

.custom-timeline-rail {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  transform: translateY(-50%);
  background: var(--ct-rail);
  border-radius: 999px;
  pointer-events: none;
}

.custom-timeline-progress {
  position: absolute;
  top: 50%;
  height: 2px;
  transform: translateY(-50%);
  background: var(--ct-primary);
  border-radius: 999px;
  pointer-events: none;
}

.custom-timeline-tick-group {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0;
}

.custom-timeline-tick {
  position: absolute;
  top: 50%;
  left: 0;
  width: 2px;
  height: 8px;
  background: var(--ct-tick);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.custom-timeline-tick-label {
  position: absolute;
  top: calc(50% + 10px);
  left: 0;
  transform: translateX(-50%);
  font-size: 10px;
  color: var(--ct-hint);
  white-space: nowrap;
  pointer-events: none;
}

.custom-timeline-thumb {
  position: absolute;
  top: 50%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ct-bg);
  border: 3px solid var(--ct-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transform: translate(-50%, -50%);
  transition: box-shadow 0.15s ease;
  cursor: grab;
}

.custom-timeline-thumb:focus-visible {
  outline: 2px solid var(--ct-primary);
  outline-offset: 3px;
}

.custom-timeline-thumb.is-dragging {
  cursor: grabbing;
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--ct-primary) 22%, transparent);
}

.custom-timeline-status {
  display: flex;
  align-items: center;
  height: 100%;
  box-sizing: border-box;
  font-size: 12px;
  color: var(--ct-hint);
}

.custom-timeline-status.error {
  color: var(--ct-error);
}`, "",{"version":3,"sources":["webpack://./your-extensions/widgets/custom-timeline/src/runtime/style.css"],"names":[],"mappings":"AAAA,2CAAA;AAEA,8FAAA;AACA;;EAEE,gDAAA;EACA,uDAAA;EACA,uDAAA;EACA,8DAAA;EACA,kDAAA;EACA,kDAAA;EACA,oDAAA;EACA,yDAAA;EACA,yDAAA;EACA,gDAAA;AAAF;;AAGA;EACE,sBAAA;EACA,eAAA;EACA,cAAA;AAAF;;AAGA;EACE,aAAA;EACA,eAAA;EACA,mBAAA;EACA,yBAAA;EACA,aAAA;EACA,gBAAA;EACA,oBAAA;EACA,yBAAA;EACA,iBAAA;EACA,qBAAA;AAAF;;AAGA;EACE,gBAAA;EACA,eAAA;EACA,gBAAA;AAAF;;AAGA;EACE,aAAA;EACA,eAAA;EACA,oBAAA;EACA,aAAA;AAAF;;AAGA;;EAEE,wBAAA;EACA,2CAAA;AAAF;;AAGA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AAAF;;AAGA;EACE,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,WAAA;EACA,YAAA;EACA,kBAAA;EACA,YAAA;EACA,uBAAA;EACA,qBAAA;EACA,eAAA;EACA,mDAAA;AAAF;;AAGA;EACE,2BAAA;EACA,qBAAA;AAAF;;AAGA;EACE,oCAAA;EACA,mBAAA;AAAF;;AAGA;EACE,WAAA;EACA,YAAA;EACA,6BAAA;EACA,6BAAA;EACA,aAAA;AAAF;;AAGA;EACE,kCAAA;EACA,6BAAA;AAAF;;AAGA;EACE,kBAAA;AAAF;;AAGA;EACE,wBAAA;EACA,kEAAA;AAAF;;AAGA;EACE,kEAAA;AAAF;;AAGA;EACE,kBAAA;EACA,eAAA;EACA,YAAA;EACA,iBAAA;EACA,oBAAA;EACA,qEAAA;EACA,oBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,YAAA;EACA,eAAA;AAAF;;AAGA;EACE,oCAAA;EACA,mBAAA;EACA,kBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,QAAA;EACA,OAAA;EACA,QAAA;EACA,WAAA;EACA,2BAAA;EACA,0BAAA;EACA,oBAAA;EACA,oBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,QAAA;EACA,WAAA;EACA,2BAAA;EACA,6BAAA;EACA,oBAAA;EACA,oBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,MAAA;EACA,SAAA;EACA,QAAA;AAAF;;AAGA;EACE,kBAAA;EACA,QAAA;EACA,OAAA;EACA,UAAA;EACA,WAAA;EACA,0BAAA;EACA,gCAAA;EACA,oBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,qBAAA;EACA,OAAA;EACA,2BAAA;EACA,eAAA;EACA,qBAAA;EACA,mBAAA;EACA,oBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,QAAA;EACA,WAAA;EACA,YAAA;EACA,kBAAA;EACA,wBAAA;EACA,mCAAA;EACA,yCAAA;EACA,gCAAA;EACA,iCAAA;EACA,YAAA;AAAF;;AAGA;EACE,oCAAA;EACA,mBAAA;AAAF;;AAGA;EACE,gBAAA;EACA,4EAAA;AAAF;;AAGA;EACE,aAAA;EACA,mBAAA;EACA,YAAA;EACA,sBAAA;EACA,eAAA;EACA,qBAAA;AAAF;;AAGA;EACE,sBAAA;AAAF","sourcesContent":["/* Styled after Esri's TimeSlider widget. */\n\n/* Colors come from the Experience Builder theme so the widget follows light/dark app themes */\n.custom-timeline-widget,\n.custom-timeline-status {\n  --ct-bg: var(--sys-color-surface-paper, #ffffff);\n  --ct-text: var(--sys-color-surface-paper-text, #323232);\n  --ct-hint: var(--sys-color-surface-paper-hint, #8a8a8a);\n  --ct-rail: color-mix(in srgb, var(--ct-text) 55%, transparent);\n  --ct-tick: var(--sys-color-divider-input, #b3b3b3);\n  --ct-hover: var(--sys-color-action-hover, #f0f0f0);\n  --ct-primary: var(--sys-color-primary-main, #0079c1);\n  --ct-primary-dark: var(--sys-color-primary-dark, #005e96);\n  --ct-primary-text: var(--sys-color-primary-text, #ffffff);\n  --ct-error: var(--sys-color-error-main, #d32f2f);\n}\n\n.custom-timeline-frame {\n  box-sizing: border-box;\n  max-width: 100%;\n  overflow: auto;\n}\n\n.custom-timeline-widget {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  align-content: flex-start;\n  gap: 8px 16px;\n  min-height: 100%;\n  font-family: inherit;\n  -webkit-user-select: none;\n  user-select: none;\n  color: var(--ct-text);\n}\n\n.custom-timeline-date {\n  flex-basis: 100%;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.custom-timeline-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: stretch;\n  gap: 8px 12px;\n}\n\n.custom-timeline-toolbar,\n.custom-timeline-playback {\n  padding-inline-end: 12px;\n  border-inline-end: 1px solid var(--ct-tick);\n}\n\n.custom-timeline-control-group {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n\n.custom-timeline-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  border: none;\n  background: transparent;\n  color: var(--ct-hint);\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.custom-timeline-btn:hover {\n  background: var(--ct-hover);\n  color: var(--ct-text);\n}\n\n.custom-timeline-btn:focus-visible {\n  outline: 2px solid var(--ct-primary);\n  outline-offset: 1px;\n}\n\n.custom-timeline-btn-play {\n  width: 34px;\n  height: 34px;\n  background: var(--ct-primary);\n  color: var(--ct-primary-text);\n  margin: 0 2px;\n}\n\n.custom-timeline-btn-play:hover {\n  background: var(--ct-primary-dark);\n  color: var(--ct-primary-text);\n}\n\n.custom-timeline-btn-loop {\n  border-radius: 4px;\n}\n\n.custom-timeline-btn.is-active {\n  color: var(--ct-primary);\n  background: color-mix(in srgb, var(--ct-primary) 14%, transparent);\n}\n\n.custom-timeline-btn.is-active:hover {\n  background: color-mix(in srgb, var(--ct-primary) 22%, transparent);\n}\n\n.custom-timeline-track-wrap {\n  position: relative;\n  flex: 1 1 280px;\n  min-width: 0;\n  padding-top: 18px;\n  padding-bottom: 18px;\n  /* Reserve space for centered date labels at both ends of the rail. */\n  padding-inline: 40px;\n}\n\n.custom-timeline-track {\n  position: relative;\n  height: 20px;\n  cursor: pointer;\n}\n\n.custom-timeline-track:focus-visible {\n  outline: 2px solid var(--ct-primary);\n  outline-offset: 4px;\n  border-radius: 4px;\n}\n\n.custom-timeline-rail {\n  position: absolute;\n  top: 50%;\n  left: 0;\n  right: 0;\n  height: 2px;\n  transform: translateY(-50%);\n  background: var(--ct-rail);\n  border-radius: 999px;\n  pointer-events: none;\n}\n\n.custom-timeline-progress {\n  position: absolute;\n  top: 50%;\n  height: 2px;\n  transform: translateY(-50%);\n  background: var(--ct-primary);\n  border-radius: 999px;\n  pointer-events: none;\n}\n\n.custom-timeline-tick-group {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 0;\n}\n\n.custom-timeline-tick {\n  position: absolute;\n  top: 50%;\n  left: 0;\n  width: 2px;\n  height: 8px;\n  background: var(--ct-tick);\n  transform: translate(-50%, -50%);\n  pointer-events: none;\n}\n\n.custom-timeline-tick-label {\n  position: absolute;\n  top: calc(50% + 10px);\n  left: 0;\n  transform: translateX(-50%);\n  font-size: 10px;\n  color: var(--ct-hint);\n  white-space: nowrap;\n  pointer-events: none;\n}\n\n.custom-timeline-thumb {\n  position: absolute;\n  top: 50%;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--ct-bg);\n  border: 3px solid var(--ct-primary);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n  transform: translate(-50%, -50%);\n  transition: box-shadow 0.15s ease;\n  cursor: grab;\n}\n\n.custom-timeline-thumb:focus-visible {\n  outline: 2px solid var(--ct-primary);\n  outline-offset: 3px;\n}\n\n.custom-timeline-thumb.is-dragging {\n  cursor: grabbing;\n  box-shadow: 0 0 0 5px color-mix(in srgb, var(--ct-primary) 22%, transparent);\n}\n\n.custom-timeline-status {\n  display: flex;\n  align-items: center;\n  height: 100%;\n  box-sizing: border-box;\n  font-size: 12px;\n  color: var(--ct-hint);\n}\n\n.custom-timeline-status.error {\n  color: var(--ct-error);\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {

"use strict";


module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/style.css":
/*!***********************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/style.css ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_3_use_1_node_modules_resolve_url_loader_index_js_ruleSet_1_rules_3_use_2_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_3_use_3_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!../../../../../node_modules/resolve-url-loader/index.js??ruleSet[1].rules[3].use[2]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[3].use[3]!./style.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[3].use[1]!./node_modules/resolve-url-loader/index.js??ruleSet[1].rules[3].use[2]!./node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[3].use[3]!./your-extensions/widgets/custom-timeline/src/runtime/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_3_use_1_node_modules_resolve_url_loader_index_js_ruleSet_1_rules_3_use_2_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_3_use_3_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_3_use_1_node_modules_resolve_url_loader_index_js_ruleSet_1_rules_3_use_2_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_3_use_3_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_3_use_1_node_modules_resolve_url_loader_index_js_ruleSet_1_rules_3_use_2_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_3_use_3_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_3_use_1_node_modules_resolve_url_loader_index_js_ruleSet_1_rules_3_use_2_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_3_use_3_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/config.ts":
/*!***************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/config.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_HORIZONTAL_PADDING: () => (/* binding */ DEFAULT_HORIZONTAL_PADDING),
/* harmony export */   DEFAULT_VERTICAL_PADDING: () => (/* binding */ DEFAULT_VERTICAL_PADDING)
/* harmony export */ });
const DEFAULT_HORIZONTAL_PADDING = 20;
const DEFAULT_VERTICAL_PADDING = 14;


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/filters.ts":
/*!************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/filters.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   applyFilter: () => (/* binding */ applyFilter),
/* harmony export */   buildCursorWhere: () => (/* binding */ buildCursorWhere),
/* harmony export */   buildWindowWhere: () => (/* binding */ buildWindowWhere)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _mapping__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapping */ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts");


// Formats a Date as an ArcGIS TIMESTAMP literal (assumes the service stores dates in UTC).
function toTimestampLiteral(date) {
    return date.toISOString().slice(0, 19).replace('T', ' ');
}
// Filters to the single stop's bucket: [stop, nextStop).
function buildCursorWhere(timeField, date, granularity) {
    const bucketEnd = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.addStep)(date, granularity);
    return `${timeField} >= TIMESTAMP '${toTimestampLiteral(date)}' AND ${timeField} < TIMESTAMP '${toTimestampLiteral(bucketEnd)}'`;
}
// Filters from start through the end of the end handle's bucket.
function buildWindowWhere(timeField, start, end, granularity) {
    const bucketEnd = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.addStep)(end, granularity);
    return `${timeField} >= TIMESTAMP '${toTimestampLiteral(start)}' AND ${timeField} < TIMESTAMP '${toTimestampLiteral(bucketEnd)}'`;
}
function applyFilter(ds, where, widgetId) {
    const query = { where };
    ds.updateQueryParams(query, widgetId);
    notifyFilterChange(widgetId, ds);
}
// Notifies other widgets bound to the same data source.
function notifyFilterChange(widgetId, ds) {
    jimu_core__WEBPACK_IMPORTED_MODULE_0__.MessageManager.getInstance().publishMessage(new jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceFilterChangeMessage(widgetId, [ds.id]));
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts":
/*!************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addStep: () => (/* binding */ addStep),
/* harmony export */   dateToPosition: () => (/* binding */ dateToPosition),
/* harmony export */   getStopLabels: () => (/* binding */ getStopLabels),
/* harmony export */   nearestStop: () => (/* binding */ nearestStop),
/* harmony export */   positionToDate: () => (/* binding */ positionToDate),
/* harmony export */   snapToNearestStop: () => (/* binding */ snapToNearestStop)
/* harmony export */ });
// Position (0-1) <-> date mapping; the only place `reverse` is applied.
function positionToDate(pos, // 0-1
extent, reverse) {
    const t = reverse ? 1 - pos : pos;
    const ms = extent[0].getTime() + t * (extent[1].getTime() - extent[0].getTime());
    return new Date(ms);
}
function dateToPosition(date, extent, reverse) {
    const span = extent[1].getTime() - extent[0].getTime();
    const t = span === 0 ? 0 : (date.getTime() - extent[0].getTime()) / span;
    return reverse ? 1 - t : t;
}
// Advances a date by one granularity unit.
function addStep(date, granularity) {
    const result = new Date(date);
    switch (granularity) {
        case 'day':
            result.setDate(result.getDate() + 1);
            break;
        case 'week':
            result.setDate(result.getDate() + 7);
            break;
        case 'month':
            result.setMonth(result.getMonth() + 1);
            break;
        case 'year':
            result.setFullYear(result.getFullYear() + 1);
            break;
    }
    return result;
}
// Returns the stop closest to the given date.
function nearestStop(target, stops) {
    if (!stops.length)
        return target;
    let closest = stops[0];
    let closestDiff = Infinity;
    for (const s of stops) {
        const diff = Math.abs(s.getTime() - target.getTime());
        if (diff < closestDiff) {
            closestDiff = diff;
            closest = s;
        }
    }
    return closest;
}
function snapToNearestStop(pos, stops, extent, reverse) {
    if (!stops.length)
        return pos;
    const target = positionToDate(pos, extent, reverse);
    return dateToPosition(nearestStop(target, stops), extent, reverse);
}
// Picks evenly spaced stop indices to label, always including both ends.
function pickLabeledStopIndices(stopCount, maxLabels) {
    const indices = new Set();
    if (stopCount <= 0)
        return indices;
    if (stopCount <= maxLabels) {
        for (let i = 0; i < stopCount; i++)
            indices.add(i);
        return indices;
    }
    const step = (stopCount - 1) / (maxLabels - 1);
    for (let i = 0; i < maxLabels; i++) {
        indices.add(Math.round(i * step));
    }
    return indices;
}
function getStopLabels(stops, maxLabels) {
    const indices = pickLabeledStopIndices(stops.length, maxLabels);
    const labels = new Map();
    indices.forEach(index => {
        labels.set(index, stops[index].toLocaleDateString());
    });
    return labels;
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/range-scrubber.tsx":
/*!********************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/range-scrubber.tsx ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RangeScrubber)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _mapping__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapping */ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts");


const { useRef, useCallback, useState, useMemo } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
const MAX_TICK_LABELS = 6;
// Dual-handle scrubber for window mode; handles are clamped in date space so they never cross.
function RangeScrubber(props) {
    const { extent, stops, reverse, start, end, onChange } = props;
    const trackRef = useRef(null);
    const [draggingHandle, setDraggingHandle] = useState(null);
    const startPos = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(start, extent, reverse);
    const endPos = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(end, extent, reverse);
    const fillFrom = Math.min(startPos, endPos);
    const fillWidth = Math.abs(endPos - startPos);
    const updateFromClientX = useCallback((clientX, handle) => {
        if (!trackRef.current)
            return;
        const rect = trackRef.current.getBoundingClientRect();
        const raw = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
        const clamped = Math.max(0, Math.min(1, raw));
        const snapped = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.snapToNearestStop)(clamped, stops, extent, reverse);
        const date = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.positionToDate)(snapped, extent, reverse);
        if (handle === 'start') {
            onChange(date.getTime() > end.getTime() ? end : date, end);
        }
        else {
            onChange(start, date.getTime() < start.getTime() ? start : date);
        }
    }, [extent, stops, reverse, start, end, onChange]);
    const nearestHandleTo = (clientX) => {
        if (!trackRef.current)
            return 'start';
        const rect = trackRef.current.getBoundingClientRect();
        const raw = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
        return Math.abs(raw - startPos) <= Math.abs(raw - endPos) ? 'start' : 'end';
    };
    // preventDefault stops a fast drag from starting a text selection.
    const handlePointerDown = (handle) => (e) => {
        e.preventDefault();
        e.target.setPointerCapture(e.pointerId);
        e.stopPropagation();
        setDraggingHandle(handle);
        updateFromClientX(e.clientX, handle);
    };
    const handleTrackPointerDown = (e) => {
        e.preventDefault();
        const handle = nearestHandleTo(e.clientX);
        e.target.setPointerCapture(e.pointerId);
        setDraggingHandle(handle);
        updateFromClientX(e.clientX, handle);
    };
    const handlePointerMove = (e) => {
        if (!draggingHandle)
            return;
        updateFromClientX(e.clientX, draggingHandle);
    };
    const handlePointerUp = () => setDraggingHandle(null);
    // Per-handle keyboard control, clamped against the other handle.
    const makeKeyDownHandler = (handle) => (e) => {
        if (!stops.length)
            return;
        if (e.key === 'Home') {
            e.preventDefault();
            if (handle === 'start')
                onChange(stops[0], end); // start's floor is the oldest stop
            else
                onChange(start, start); // end's floor is wherever start currently sits
            return;
        }
        if (e.key === 'End') {
            e.preventDefault();
            if (handle === 'end')
                onChange(start, stops[stops.length - 1]); // end's ceiling is the newest stop
            else
                onChange(end, end); // start's ceiling is wherever end currently sits
            return;
        }
        let delta = 0;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp')
            delta = reverse ? -1 : 1;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown')
            delta = reverse ? 1 : -1;
        else
            return;
        e.preventDefault();
        const current = handle === 'start' ? start : end;
        const idx = stops.findIndex(s => s.getTime() === current.getTime());
        const nextIdx = Math.max(0, Math.min(stops.length - 1, idx + delta));
        const nextDate = stops[nextIdx];
        if (handle === 'start') {
            onChange(nextDate.getTime() > end.getTime() ? end : nextDate, end);
        }
        else {
            onChange(start, nextDate.getTime() < start.getTime() ? start : nextDate);
        }
    };
    // Memoized so ticks aren't rebuilt on every pointermove.
    const ticks = useMemo(() => {
        const labels = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.getStopLabels)(stops, MAX_TICK_LABELS);
        return stops.map((s, i) => {
            const left = `${(0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(s, extent, reverse) * 100}%`;
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, className: "custom-timeline-tick-group", style: { left } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick" }),
                labels.has(i) && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick-label" }, labels.get(i)))));
        });
    }, [stops, extent, reverse]);
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-track-wrap" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: `custom-timeline-track${draggingHandle ? ' is-dragging' : ''}`, ref: trackRef, onPointerDown: handleTrackPointerDown, onPointerMove: handlePointerMove, onPointerUp: handlePointerUp, onPointerCancel: handlePointerUp },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-rail" }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-progress", style: { left: `${fillFrom * 100}%`, width: `${fillWidth * 100}%` } }),
            ticks,
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: `custom-timeline-thumb${draggingHandle === 'start' ? ' is-dragging' : ''}`, style: { left: `${startPos * 100}%` }, onPointerDown: handlePointerDown('start'), onKeyDown: makeKeyDownHandler('start'), tabIndex: 0, role: "slider", "aria-label": "Window start", "aria-valuemin": 0, "aria-valuemax": 1, "aria-valuenow": startPos, "aria-valuetext": start.toLocaleDateString() }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: `custom-timeline-thumb${draggingHandle === 'end' ? ' is-dragging' : ''}`, style: { left: `${endPos * 100}%` }, onPointerDown: handlePointerDown('end'), onKeyDown: makeKeyDownHandler('end'), tabIndex: 0, role: "slider", "aria-label": "Window end", "aria-valuemin": 0, "aria-valuemax": 1, "aria-valuenow": endPos, "aria-valuetext": end.toLocaleDateString() }))));
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/scrubber.tsx":
/*!**************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/scrubber.tsx ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Scrubber)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _mapping__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapping */ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts");


const { useRef, useCallback, useState, useMemo } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
const MAX_TICK_LABELS = 6;
function Scrubber(props) {
    const { extent, stops, reverse, currentDate, onChange } = props;
    const trackRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const thumbPos = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(currentDate, extent, reverse);
    // Progress fill runs from the oldest end of the track to the thumb.
    const originPos = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(extent[0], extent, reverse);
    const fillFrom = Math.min(originPos, thumbPos);
    const fillWidth = Math.abs(thumbPos - originPos);
    const updateFromClientX = useCallback((clientX) => {
        if (!trackRef.current)
            return;
        const rect = trackRef.current.getBoundingClientRect();
        const raw = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
        const clamped = Math.max(0, Math.min(1, raw));
        const snapped = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.snapToNearestStop)(clamped, stops, extent, reverse);
        onChange((0,_mapping__WEBPACK_IMPORTED_MODULE_1__.positionToDate)(snapped, extent, reverse));
    }, [extent, stops, reverse, onChange]);
    const handlePointerDown = (e) => {
        // This prevents text highlighting when dragging the scrubber
        e.preventDefault();
        e.target.setPointerCapture(e.pointerId);
        setDragging(true);
        updateFromClientX(e.clientX);
    };
    const handlePointerMove = (e) => {
        if (!dragging)
            return;
        updateFromClientX(e.clientX);
    };
    const handlePointerUp = () => setDragging(false);
    const handleKeyDown = (e) => {
        if (!stops.length)
            return;
        if (e.key === 'Home') {
            e.preventDefault();
            onChange(stops[0]);
            return;
        }
        if (e.key === 'End') {
            e.preventDefault();
            onChange(stops[stops.length - 1]);
            return;
        }
        let delta = 0;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp')
            delta = reverse ? -1 : 1;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown')
            delta = reverse ? 1 : -1;
        else
            return;
        e.preventDefault();
        const idx = stops.findIndex(s => s.getTime() === currentDate.getTime());
        const nextIdx = Math.max(0, Math.min(stops.length - 1, idx + delta));
        onChange(stops[nextIdx]);
    };
    const ticks = useMemo(() => {
        const labels = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.getStopLabels)(stops, MAX_TICK_LABELS);
        return stops.map((s, i) => {
            const left = `${(0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(s, extent, reverse) * 100}%`;
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, className: "custom-timeline-tick-group", style: { left } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick" }),
                labels.has(i) && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick-label" }, labels.get(i)))));
        });
    }, [stops, extent, reverse]);
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-track-wrap" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: `custom-timeline-track${dragging ? ' is-dragging' : ''}`, ref: trackRef, onPointerDown: handlePointerDown, onPointerMove: handlePointerMove, onPointerUp: handlePointerUp, onPointerCancel: handlePointerUp, onKeyDown: handleKeyDown, tabIndex: 0, role: "slider", "aria-valuemin": 0, "aria-valuemax": 1, "aria-valuenow": thumbPos, "aria-valuetext": currentDate.toLocaleDateString() },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-rail" }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-progress", style: { left: `${fillFrom * 100}%`, width: `${fillWidth * 100}%` } }),
            ticks,
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: `custom-timeline-thumb${dragging ? ' is-dragging' : ''}`, style: { left: `${thumbPos * 100}%` } }))));
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/use-debounced-value.ts":
/*!************************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/use-debounced-value.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useDebouncedValue: () => (/* binding */ useDebouncedValue)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");

const { useEffect, useRef, useState } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
// Debounced means the value will only update after a specified delay, preventing rapid changes from triggering immediate updates
function useDebouncedValue(value, delayMs) {
    const [debounced, setDebounced] = useState(value);
    const wasNil = useRef(true);
    useEffect(() => {
        const isNil = value === null || value === undefined;
        // Apply the first non-null value immediately.
        if (wasNil.current && !isNil) {
            wasNil.current = false;
            setDebounced(value);
            return;
        }
        wasNil.current = isNil;
        const handle = window.setTimeout(() => setDebounced(value), delayMs);
        return () => window.clearTimeout(handle);
    }, [value, delayMs]);
    return debounced;
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/use-layer-filter.ts":
/*!*********************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/use-layer-filter.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useLayerFilter: () => (/* binding */ useLayerFilter)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");


const { useState, useRef, useEffect } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
// Applies a where clause client-side to the map's LayerView for instant feedback; no-op without a map.
function useLayerFilter(jimuMapView, layer, where) {
    const [layerView, setLayerView] = useState(null);
    const [FeatureFilterCtor, setFeatureFilterCtor] = useState(null);
    useEffect(() => {
        let cancelled = false;
        setLayerView(null);
        if (!(jimuMapView === null || jimuMapView === void 0 ? void 0 : jimuMapView.view) || !layer)
            return undefined;
        (0,jimu_arcgis__WEBPACK_IMPORTED_MODULE_1__.loadArcGISJSAPIModules)(['esri/views/layers/support/FeatureFilter'])
            .then(([FeatureFilter]) => {
            if (cancelled)
                return;
            setFeatureFilterCtor(() => FeatureFilter);
            return jimuMapView.view.whenLayerView(layer);
        })
            .then((view) => {
            if (cancelled || !view)
                return;
            setLayerView(view);
        })
            .catch(() => {
            // No LayerView available - the data source filter still applies.
        });
        return () => {
            cancelled = true;
        };
    }, [jimuMapView, layer]);
    // Clear the filter on unmount / layer change.
    const layerViewRef = useRef(null);
    layerViewRef.current = layerView;
    useEffect(() => () => {
        if (layerViewRef.current)
            layerViewRef.current.filter = null;
    }, [layerView]);
    useEffect(() => {
        if (!layerView || !FeatureFilterCtor)
            return;
        layerView.filter = where ? new FeatureFilterCtor({ where }) : null;
    }, [layerView, FeatureFilterCtor, where]);
}


/***/ }),

/***/ "./your-extensions/widgets/custom-timeline/src/runtime/use-time-extent.ts":
/*!********************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/use-time-extent.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useTimeExtent: () => (/* binding */ useTimeExtent)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _mapping__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapping */ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};


const { useEffect, useState } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
function useTimeExtent(ds, timeField, granularity) {
    const [state, setState] = useState({
        extent: null,
        stops: [],
        loading: true,
        error: null
    });
    useEffect(() => {
        if (!ds || !timeField)
            return;
        let cancelled = false;
        setState(s => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        (() => __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c;
            try {
                const result = yield ds.query({
                    outStatistics: [
                        {
                            onStatisticField: timeField,
                            statisticType: 'min',
                            outStatisticFieldName: 'minDate'
                        },
                        {
                            onStatisticField: timeField,
                            statisticType: 'max',
                            outStatisticFieldName: 'maxDate'
                        }
                    ]
                });
                const record = (_b = (_a = result === null || result === void 0 ? void 0 : result.records) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.getData();
                if (!record || cancelled)
                    return;
                const min = new Date(record.minDate);
                const max = new Date(record.maxDate);
                if (isNaN(min.getTime()) || isNaN(max.getTime())) {
                    setState({ extent: null, stops: [], loading: false, error: 'No valid dates found in the selected time field.' });
                    return;
                }
                if (min.getTime() > max.getTime()) {
                    setState({ extent: null, stops: [], loading: false, error: 'The selected field returned an invalid date range (min is after max).' });
                    return;
                }
                const stops = buildStops(min, max, granularity);
                setState({ extent: [min, stops[stops.length - 1]], stops, loading: false, error: null });
            }
            catch (err) {
                if (cancelled)
                    return;
                setState({ extent: null, stops: [], loading: false, error: (_c = err === null || err === void 0 ? void 0 : err.message) !== null && _c !== void 0 ? _c : 'Failed to load time extent.' });
            }
        }))();
        return () => { cancelled = true; };
    }, [ds, timeField, granularity]);
    return state;
}
function buildStops(min, max, granularity) {
    const stops = [];
    let cursor = new Date(min);
    while (cursor <= max) {
        stops.push(cursor);
        cursor = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.addStep)(cursor, granularity);
    }
    // The final regular stop already covers the latest record when both fall on the same day.
    const lastStop = stops[stops.length - 1];
    if (lastStop.toDateString() !== max.toDateString())
        stops.push(max);
    return stops;
}


/***/ }),

/***/ "jimu-arcgis":
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

/***/ }),

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ })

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
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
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
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
// eslint-disable-next-line
// @ts-ignore
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry need to be wrapped in an IIFE because it need to be in strict mode.
(() => {
"use strict";
/*!************************************************************************!*\
  !*** ./your-extensions/widgets/custom-timeline/src/runtime/widget.tsx ***!
  \************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ Widget)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var _use_time_extent__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./use-time-extent */ "./your-extensions/widgets/custom-timeline/src/runtime/use-time-extent.ts");
/* harmony import */ var _use_debounced_value__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-debounced-value */ "./your-extensions/widgets/custom-timeline/src/runtime/use-debounced-value.ts");
/* harmony import */ var _use_layer_filter__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./use-layer-filter */ "./your-extensions/widgets/custom-timeline/src/runtime/use-layer-filter.ts");
/* harmony import */ var _mapping__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./mapping */ "./your-extensions/widgets/custom-timeline/src/runtime/mapping.ts");
/* harmony import */ var _scrubber__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./scrubber */ "./your-extensions/widgets/custom-timeline/src/runtime/scrubber.tsx");
/* harmony import */ var _range_scrubber__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./range-scrubber */ "./your-extensions/widgets/custom-timeline/src/runtime/range-scrubber.tsx");
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./filters */ "./your-extensions/widgets/custom-timeline/src/runtime/filters.ts");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../config */ "./your-extensions/widgets/custom-timeline/src/config.ts");
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./style.css */ "./your-extensions/widgets/custom-timeline/src/runtime/style.css");











const { useState, useEffect, useRef, useCallback } = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React;
// Debounce for data source queries; must stay below the 100ms minimum playback step.
const FILTER_DEBOUNCE_MS = 80;
function Widget(props) {
    var _a, _b, _c, _d;
    const config = props.config;
    const useDataSource = (_a = props.useDataSources) === null || _a === void 0 ? void 0 : _a[0];
    const mapWidgetId = (_b = props.useMapWidgetIds) === null || _b === void 0 ? void 0 : _b[0];
    const [jimuMapView, setJimuMapView] = useState(null);
    const onActiveViewChange = useCallback((view) => {
        setJimuMapView(view !== null && view !== void 0 ? view : null);
    }, []);
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-frame", style: {
            width: config.width || '100%',
            height: config.height || '100%',
            paddingInline: (_c = config.horizontalPadding) !== null && _c !== void 0 ? _c : _config__WEBPACK_IMPORTED_MODULE_9__.DEFAULT_HORIZONTAL_PADDING,
            paddingBlock: (_d = config.verticalPadding) !== null && _d !== void 0 ? _d : _config__WEBPACK_IMPORTED_MODULE_9__.DEFAULT_VERTICAL_PADDING
        } },
        useDataSource && mapWidgetId && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'none' } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_arcgis__WEBPACK_IMPORTED_MODULE_1__.JimuMapViewComponent, { useMapWidgetId: mapWidgetId, onActiveViewChange: onActiveViewChange }))),
        useDataSource ? (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceComponent, { useDataSource: useDataSource, widgetId: props.id }, (ds) => (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(TimelineBody, { ds: ds, config: config, widgetId: props.id, jimuMapView: mapWidgetId ? jimuMapView : null })))) : jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-status" }, "Select a data source in the widget settings.")));
}
function TimelineBody(props) {
    var _a, _b;
    const { ds, config, widgetId, jimuMapView } = props;
    const filterMode = (_a = config.filterMode) !== null && _a !== void 0 ? _a : 'window';
    const isWindow = filterMode === 'window';
    const { extent, stops, loading, error } = (0,_use_time_extent__WEBPACK_IMPORTED_MODULE_2__.useTimeExtent)(ds, config.timeField, config.stopGranularity);
    // Both declared unconditionally to keep hook order stable.
    const [cursorDate, setCursorDate] = useState(null);
    const [windowRange, setWindowRange] = useState(null);
    const [playing, setPlaying] = useState(false);
    // Runtime loop toggle, seeded from config.
    const [loop, setLoop] = useState(config.loop);
    // Runtime filter toggle; the timeline stays usable while off.
    const [filterEnabled, setFilterEnabled] = useState((_b = config.filterEnabled) !== null && _b !== void 0 ? _b : true);
    const intervalRef = useRef(null);
    // Only the data source filter reads the debounced values.
    const debouncedCursorDate = (0,_use_debounced_value__WEBPACK_IMPORTED_MODULE_3__.useDebouncedValue)(cursorDate, FILTER_DEBOUNCE_MS);
    const debouncedWindowRange = (0,_use_debounced_value__WEBPACK_IMPORTED_MODULE_3__.useDebouncedValue)(windowRange, FILTER_DEBOUNCE_MS);
    // Restore the configured start and its adjacent stop for window mode.
    const resetTimeline = useCallback(() => {
        if (!extent || !stops.length)
            return;
        let anchor;
        if (config.startPosition === 'newest') {
            anchor = extent[1];
        }
        else if (config.startPosition === 'custom' && config.customStartDate) {
            const custom = new Date(config.customStartDate);
            anchor = isNaN(custom.getTime()) ? extent[0] : (0,_mapping__WEBPACK_IMPORTED_MODULE_5__.nearestStop)(custom, stops);
        }
        else {
            anchor = extent[0];
        }
        setPlaying(false);
        setCursorDate(anchor);
        const anchorIdx = Math.max(0, stops.findIndex(s => s.getTime() === anchor.getTime()));
        if (config.startPosition === 'newest') {
            const endIdx = anchorIdx;
            const startIdx = Math.max(0, endIdx - 1);
            setWindowRange([stops[startIdx], stops[endIdx]]);
        }
        else {
            const startIdx = anchorIdx;
            const endIdx = Math.min(stops.length - 1, startIdx + 1);
            setWindowRange([stops[startIdx], stops[endIdx]]);
        }
    }, [extent, stops, config.startPosition, config.customStartDate]);
    useEffect(resetTimeline, [resetTimeline]);
    const getWhere = (date, range) => {
        const { timeField, stopGranularity } = config;
        if (!timeField || !filterEnabled)
            return null;
        if (isWindow) {
            return range ? (0,_filters__WEBPACK_IMPORTED_MODULE_8__.buildWindowWhere)(timeField, range[0], range[1], stopGranularity) : null;
        }
        if (!date)
            return null;
        if (filterMode === 'cumulative') {
            return extent ? (0,_filters__WEBPACK_IMPORTED_MODULE_8__.buildWindowWhere)(timeField, extent[0], date, stopGranularity) : null;
        }
        return (0,_filters__WEBPACK_IMPORTED_MODULE_8__.buildCursorWhere)(timeField, date, stopGranularity);
    };
    const debouncedWhere = getWhere(debouncedCursorDate, debouncedWindowRange);
    useEffect(() => {
        if (!ds || !config.timeField)
            return;
        const where = filterEnabled ? debouncedWhere : '1=1';
        if (where !== null)
            (0,_filters__WEBPACK_IMPORTED_MODULE_8__.applyFilter)(ds, where, widgetId);
    }, [debouncedWhere, ds, config.timeField, filterEnabled, widgetId]);
    // Apply the same filter instantly to the map's LayerView.
    const liveWhere = getWhere(cursorDate, windowRange);
    (0,_use_layer_filter__WEBPACK_IMPORTED_MODULE_4__.useLayerFilter)(jimuMapView, ds === null || ds === void 0 ? void 0 : ds.layer, liveWhere);
    // Playback moves forward in time regardless of `reverse`; window mode keeps its gap.
    const stepForward = useCallback(() => {
        if (!isWindow) {
            setCursorDate(prevDate => {
                if (!prevDate || !stops.length)
                    return prevDate;
                const idx = stops.findIndex(s => s.getTime() === prevDate.getTime());
                const nextIdx = idx + 1;
                if (nextIdx >= stops.length) {
                    if (loop)
                        return stops[0];
                    setPlaying(false);
                    return prevDate;
                }
                return stops[nextIdx];
            });
        }
        else {
            setWindowRange(prevRange => {
                if (!prevRange || !stops.length)
                    return prevRange;
                const startIdx = stops.findIndex(s => s.getTime() === prevRange[0].getTime());
                const endIdx = stops.findIndex(s => s.getTime() === prevRange[1].getTime());
                const gap = endIdx - startIdx;
                const nextEndIdx = endIdx + 1;
                if (nextEndIdx >= stops.length) {
                    if (loop)
                        return [stops[0], stops[Math.min(gap, stops.length - 1)]];
                    setPlaying(false);
                    return prevRange;
                }
                return [stops[startIdx + 1], stops[nextEndIdx]];
            });
        }
    }, [isWindow, stops, loop]);
    useEffect(() => {
        var _a;
        const stepMs = Math.max(100, ((_a = config.playbackSpeedSeconds) !== null && _a !== void 0 ? _a : 1) * 1000);
        if (playing) {
            intervalRef.current = window.setInterval(stepForward, stepMs);
        }
        else if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        return () => {
            if (intervalRef.current !== null) {
                window.clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [playing, stepForward, config.playbackSpeedSeconds]);
    // Prev/next buttons; pauses playback and keeps the window gap fixed.
    const stepBy = (delta) => {
        if (!stops.length)
            return;
        setPlaying(false);
        if (!isWindow) {
            if (!cursorDate)
                return;
            const idx = stops.findIndex(s => s.getTime() === cursorDate.getTime());
            const nextIdx = Math.max(0, Math.min(stops.length - 1, idx + delta));
            setCursorDate(stops[nextIdx]);
        }
        else {
            if (!windowRange)
                return;
            const startIdx = stops.findIndex(s => s.getTime() === windowRange[0].getTime());
            const endIdx = stops.findIndex(s => s.getTime() === windowRange[1].getTime());
            const gap = endIdx - startIdx;
            let nextStartIdx = startIdx + delta;
            let nextEndIdx = endIdx + delta;
            if (nextStartIdx < 0) {
                nextStartIdx = 0;
                nextEndIdx = Math.min(stops.length - 1, gap);
            }
            if (nextEndIdx > stops.length - 1) {
                nextEndIdx = stops.length - 1;
                nextStartIdx = Math.max(0, nextEndIdx - gap);
            }
            setWindowRange([stops[nextStartIdx], stops[nextEndIdx]]);
        }
    };
    if (!config.timeField) {
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-status" }, "Choose a date field in the widget settings.");
    }
    if (error) {
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-status error" }, error);
    }
    if (loading || !extent || (isWindow ? !windowRange : !cursorDate)) {
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-status" }, "Loading timeline\u2026");
    }
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-widget" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-date" }, isWindow
            ? Array.from(new Set(windowRange.map(date => date.toLocaleDateString()))).join(' – ')
            : cursorDate.toLocaleDateString()),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-toolbar", role: "group", "aria-label": "Timeline controls" },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-control-group custom-timeline-playback", role: "group", "aria-label": "Playback" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: "custom-timeline-btn", "aria-label": "Step to previous stop", onClick: () => stepBy(-1) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(StepIcon, null)),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: "custom-timeline-btn custom-timeline-btn-play", "aria-label": playing ? 'Pause' : 'Play', onClick: () => setPlaying(p => !p) }, playing ? jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(PauseIcon, null) : jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(PlayIcon, null)),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: "custom-timeline-btn", "aria-label": "Step to next stop", onClick: () => stepBy(1) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(StepIcon, { flip: true }))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-control-group", role: "group", "aria-label": "Timeline options" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: `custom-timeline-btn custom-timeline-btn-loop${loop ? ' is-active' : ''}`, "aria-label": "Loop playback", "aria-pressed": loop, title: "Loop playback", onClick: () => setLoop(enabled => !enabled) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(LoopIcon, null)),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: `custom-timeline-btn${filterEnabled ? ' is-active' : ''}`, "aria-label": "Activate timeline filter", "aria-pressed": filterEnabled, title: filterEnabled ? 'Turn off timeline filtering' : 'Turn on timeline filtering', onClick: () => setFilterEnabled(enabled => !enabled) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(ClockIcon, null)),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("button", { type: "button", className: "custom-timeline-btn", "aria-label": "Restart timeline", title: "Restart timeline", onClick: resetTimeline },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(ResetIcon, null)))),
        !isWindow ? (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_scrubber__WEBPACK_IMPORTED_MODULE_6__["default"], { extent: extent, stops: stops, reverse: config.reverse, currentDate: cursorDate, onChange: (d) => { setPlaying(false); setCursorDate(d); } })) : (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_range_scrubber__WEBPACK_IMPORTED_MODULE_7__["default"], { extent: extent, stops: stops, reverse: config.reverse, start: windowRange[0], end: windowRange[1], onChange: (s, e) => { setPlaying(false); setWindowRange([s, e]); } }))));
}
function PlayIcon() {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("path", { d: "M3 1.5 L12 7 L3 12.5 Z", fill: "currentColor" })));
}
function PauseIcon() {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("rect", { x: "2.5", y: "1.5", width: "3.2", height: "11", fill: "currentColor" }),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("rect", { x: "8.3", y: "1.5", width: "3.2", height: "11", fill: "currentColor" })));
}
// "Skip previous" glyph; mirrored with `flip` for "skip next".
function StepIcon(props) {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", style: props.flip ? { transform: 'scaleX(-1)' } : undefined },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("path", { d: "M10.5 1.5 L3 7 L10.5 12.5 Z", fill: "currentColor" }),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("rect", { x: "1.5", y: "1.5", width: "1.6", height: "11", fill: "currentColor" })));
}
function ClockIcon() {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.3" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("circle", { cx: "7", cy: "7", r: "5.5" }),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("path", { d: "M7 3.7 V7 L9.4 8.4", strokeLinecap: "round", strokeLinejoin: "round" })));
}
function ResetIcon() {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.3" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("path", { d: "M2 6 A5 5 0 1 1 2.8 10 M2 2.5 V6 H5.5", strokeLinecap: "round", strokeLinejoin: "round" })));
}
function LoopIcon() {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("path", { d: "M2 6.5 A5 5 0 0 1 11.5 4 M11.5 4 V1.2 M11.5 4 H8.7\n           M12 7.5 A5 5 0 0 1 2.5 10 M2.5 10 V12.8 M2.5 10 H5.3", fill: "none", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" })));
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});