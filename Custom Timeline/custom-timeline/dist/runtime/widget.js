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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ3NIO0FBQ2pCO0FBQ3JHLDhCQUE4QixtRkFBMkIsQ0FBQyw0RkFBcUM7QUFDL0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsQ0FBQyxPQUFPLHNJQUFzSSxXQUFXLE1BQU0sV0FBVyxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxVQUFVLFVBQVUsTUFBTSxLQUFLLFVBQVUsVUFBVSxXQUFXLFdBQVcsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsTUFBTSxLQUFLLFdBQVcsVUFBVSxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsV0FBVyxVQUFVLE1BQU0sTUFBTSxXQUFXLFdBQVcsTUFBTSxLQUFLLFVBQVUsV0FBVyxVQUFVLE1BQU0sS0FBSyxVQUFVLFdBQVcsV0FBVyxVQUFVLFVBQVUsV0FBVyxVQUFVLFdBQVcsV0FBVyxVQUFVLFdBQVcsTUFBTSxLQUFLLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsV0FBVyxXQUFXLFVBQVUsTUFBTSxLQUFLLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxNQUFNLEtBQUssV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVBQVUsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVBQVUsVUFBVSxNQUFNLEtBQUssV0FBVyxXQUFXLFdBQVcsTUFBTSxLQUFLLFdBQVcsVUFBVSxVQUFVLFVBQVUsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVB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RUFBQyxxSEFDc0QsRUFDeEQsSUFBSSxFQUFDLE1BQU0sRUFDWCxNQUFNLEVBQUMsY0FBYyxFQUNyQixXQUFXLEVBQUMsS0FBSyxFQUNqQixhQUFhLEVBQUMsT0FBTyxFQUNyQixjQUFjLEVBQUMsT0FBTyxHQUN0QixDQUNFLENBQ1AsQ0FBQztBQUNKLENBQUM7QUFFTyxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvc3R5bGUuY3NzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL3N0eWxlLmNzcz9iMmQzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydEJ5U2VsZWN0b3IuanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvY29uZmlnLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvZmlsdGVycy50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL21hcHBpbmcudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS9yYW5nZS1zY3J1YmJlci50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS9zY3J1YmJlci50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS91c2UtZGVib3VuY2VkLXZhbHVlLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvdXNlLWxheWVyLWZpbHRlci50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL3VzZS10aW1lLWV4dGVudC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtYXJjZ2lzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2NvbXBhdCBnZXQgZGVmYXVsdCBleHBvcnQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL25vbmNlIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18gZnJvbSBcIi4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fIGZyb20gXCIuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzXCI7XG52YXIgX19fQ1NTX0xPQURFUl9FWFBPUlRfX18gPSBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18oX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyk7XG4vLyBNb2R1bGVcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgYC8qIFN0eWxlZCBhZnRlciBFc3JpJ3MgVGltZVNsaWRlciB3aWRnZXQuICovXG4vKiBDb2xvcnMgY29tZSBmcm9tIHRoZSBFeHBlcmllbmNlIEJ1aWxkZXIgdGhlbWUgc28gdGhlIHdpZGdldCBmb2xsb3dzIGxpZ2h0L2RhcmsgYXBwIHRoZW1lcyAqL1xuLmN1c3RvbS10aW1lbGluZS13aWRnZXQsXG4uY3VzdG9tLXRpbWVsaW5lLXN0YXR1cyB7XG4gIC0tY3QtYmc6IHZhcigtLXN5cy1jb2xvci1zdXJmYWNlLXBhcGVyLCAjZmZmZmZmKTtcbiAgLS1jdC10ZXh0OiB2YXIoLS1zeXMtY29sb3Itc3VyZmFjZS1wYXBlci10ZXh0LCAjMzIzMjMyKTtcbiAgLS1jdC1oaW50OiB2YXIoLS1zeXMtY29sb3Itc3VyZmFjZS1wYXBlci1oaW50LCAjOGE4YThhKTtcbiAgLS1jdC1yYWlsOiBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtdGV4dCkgNTUlLCB0cmFuc3BhcmVudCk7XG4gIC0tY3QtdGljazogdmFyKC0tc3lzLWNvbG9yLWRpdmlkZXItaW5wdXQsICNiM2IzYjMpO1xuICAtLWN0LWhvdmVyOiB2YXIoLS1zeXMtY29sb3ItYWN0aW9uLWhvdmVyLCAjZjBmMGYwKTtcbiAgLS1jdC1wcmltYXJ5OiB2YXIoLS1zeXMtY29sb3ItcHJpbWFyeS1tYWluLCAjMDA3OWMxKTtcbiAgLS1jdC1wcmltYXJ5LWRhcms6IHZhcigtLXN5cy1jb2xvci1wcmltYXJ5LWRhcmssICMwMDVlOTYpO1xuICAtLWN0LXByaW1hcnktdGV4dDogdmFyKC0tc3lzLWNvbG9yLXByaW1hcnktdGV4dCwgI2ZmZmZmZik7XG4gIC0tY3QtZXJyb3I6IHZhcigtLXN5cy1jb2xvci1lcnJvci1tYWluLCAjZDMyZjJmKTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1mcmFtZSB7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIG1heC13aWR0aDogMTAwJTtcbiAgb3ZlcmZsb3c6IGF1dG87XG59XG5cbi5jdXN0b20tdGltZWxpbmUtd2lkZ2V0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBhbGlnbi1jb250ZW50OiBmbGV4LXN0YXJ0O1xuICBnYXA6IDhweCAxNnB4O1xuICBtaW4taGVpZ2h0OiAxMDAlO1xuICBmb250LWZhbWlseTogaW5oZXJpdDtcbiAgLXdlYmtpdC11c2VyLXNlbGVjdDogbm9uZTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gIGNvbG9yOiB2YXIoLS1jdC10ZXh0KTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1kYXRlIHtcbiAgZmxleC1iYXNpczogMTAwJTtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBmb250LXdlaWdodDogNjAwO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRvb2xiYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xuICBnYXA6IDhweCAxMnB4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRvb2xiYXIsXG4uY3VzdG9tLXRpbWVsaW5lLXBsYXliYWNrIHtcbiAgcGFkZGluZy1pbmxpbmUtZW5kOiAxMnB4O1xuICBib3JkZXItaW5saW5lLWVuZDogMXB4IHNvbGlkIHZhcigtLWN0LXRpY2spO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWNvbnRyb2wtZ3JvdXAge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDJweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG4ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IDMwcHg7XG4gIGhlaWdodDogMzBweDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBib3JkZXI6IG5vbmU7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogdmFyKC0tY3QtaGludCk7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAwLjE1cyBlYXNlLCBjb2xvciAwLjE1cyBlYXNlO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bjpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LWhvdmVyKTtcbiAgY29sb3I6IHZhcigtLWN0LXRleHQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bjpmb2N1cy12aXNpYmxlIHtcbiAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xuICBvdXRsaW5lLW9mZnNldDogMXB4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi1wbGF5IHtcbiAgd2lkdGg6IDM0cHg7XG4gIGhlaWdodDogMzRweDtcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtcHJpbWFyeSk7XG4gIGNvbG9yOiB2YXIoLS1jdC1wcmltYXJ5LXRleHQpO1xuICBtYXJnaW46IDAgMnB4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi1wbGF5OmhvdmVyIHtcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtcHJpbWFyeS1kYXJrKTtcbiAgY29sb3I6IHZhcigtLWN0LXByaW1hcnktdGV4dCk7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtYnRuLWxvb3Age1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtYnRuLmlzLWFjdGl2ZSB7XG4gIGNvbG9yOiB2YXIoLS1jdC1wcmltYXJ5KTtcbiAgYmFja2dyb3VuZDogY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXByaW1hcnkpIDE0JSwgdHJhbnNwYXJlbnQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi5pcy1hY3RpdmU6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtcHJpbWFyeSkgMjIlLCB0cmFuc3BhcmVudCk7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdHJhY2std3JhcCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZmxleDogMSAxIDI4MHB4O1xuICBtaW4td2lkdGg6IDA7XG4gIHBhZGRpbmctdG9wOiAxOHB4O1xuICBwYWRkaW5nLWJvdHRvbTogMThweDtcbiAgLyogUmVzZXJ2ZSBzcGFjZSBmb3IgY2VudGVyZWQgZGF0ZSBsYWJlbHMgYXQgYm90aCBlbmRzIG9mIHRoZSByYWlsLiAqL1xuICBwYWRkaW5nLWlubGluZTogNDBweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10cmFjayB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAyMHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdHJhY2s6Zm9jdXMtdmlzaWJsZSB7XG4gIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcbiAgb3V0bGluZS1vZmZzZXQ6IDRweDtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXJhaWwge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgaGVpZ2h0OiAycHg7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNTAlKTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtcmFpbCk7XG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1wcm9ncmVzcyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIGhlaWdodDogMnB4O1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnkpO1xuICBib3JkZXItcmFkaXVzOiA5OTlweDtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdGljay1ncm91cCB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAwO1xuICBib3R0b206IDA7XG4gIHdpZHRoOiAwO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRpY2sge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiAwO1xuICB3aWR0aDogMnB4O1xuICBoZWlnaHQ6IDhweDtcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtdGljayk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10aWNrLWxhYmVsIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IGNhbGMoNTAlICsgMTBweCk7XG4gIGxlZnQ6IDA7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgZm9udC1zaXplOiAxMHB4O1xuICBjb2xvcjogdmFyKC0tY3QtaGludCk7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRodW1iIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgd2lkdGg6IDE2cHg7XG4gIGhlaWdodDogMTZweDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1iZyk7XG4gIGJvcmRlcjogM3B4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xuICBib3gtc2hhZG93OiAwIDFweCAzcHggcmdiYSgwLCAwLCAwLCAwLjM1KTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XG4gIHRyYW5zaXRpb246IGJveC1zaGFkb3cgMC4xNXMgZWFzZTtcbiAgY3Vyc29yOiBncmFiO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRodW1iOmZvY3VzLXZpc2libGUge1xuICBvdXRsaW5lOiAycHggc29saWQgdmFyKC0tY3QtcHJpbWFyeSk7XG4gIG91dGxpbmUtb2Zmc2V0OiAzcHg7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdGh1bWIuaXMtZHJhZ2dpbmcge1xuICBjdXJzb3I6IGdyYWJiaW5nO1xuICBib3gtc2hhZG93OiAwIDAgMCA1cHggY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXByaW1hcnkpIDIyJSwgdHJhbnNwYXJlbnQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXN0YXR1cyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGhlaWdodDogMTAwJTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogdmFyKC0tY3QtaGludCk7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtc3RhdHVzLmVycm9yIHtcbiAgY29sb3I6IHZhcigtLWN0LWVycm9yKTtcbn1gLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS9zdHlsZS5jc3NcIl0sXCJuYW1lc1wiOltdLFwibWFwcGluZ3NcIjpcIkFBQUEsMkNBQUE7QUFFQSw4RkFBQTtBQUNBOztFQUVFLGdEQUFBO0VBQ0EsdURBQUE7RUFDQSx1REFBQTtFQUNBLDhEQUFBO0VBQ0Esa0RBQUE7RUFDQSxrREFBQTtFQUNBLG9EQUFBO0VBQ0EseURBQUE7RUFDQSx5REFBQTtFQUNBLGdEQUFBO0FBQUY7O0FBR0E7RUFDRSxzQkFBQTtFQUNBLGVBQUE7RUFDQSxjQUFBO0FBQUY7O0FBR0E7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0EseUJBQUE7RUFDQSxhQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtBQUFGOztBQUdBO0VBQ0UsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFBRjs7QUFHQTtFQUNFLGFBQUE7RUFDQSxlQUFBO0VBQ0Esb0JBQUE7RUFDQSxhQUFBO0FBQUY7O0FBR0E7O0VBRUUsd0JBQUE7RUFDQSwyQ0FBQTtBQUFGOztBQUdBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtBQUFGOztBQUdBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLHVCQUFBO0VBQ0EscUJBQUE7RUFDQSxlQUFBO0VBQ0EsbURBQUE7QUFBRjs7QUFHQTtFQUNFLDJCQUFBO0VBQ0EscUJBQUE7QUFBRjs7QUFHQTtFQUNFLG9DQUFBO0VBQ0EsbUJBQUE7QUFBRjs7QUFHQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsNkJBQUE7RUFDQSw2QkFBQTtFQUNBLGFBQUE7QUFBRjs7QUFHQTtFQUNFLGtDQUFBO0VBQ0EsNkJBQUE7QUFBRjs7QUFHQTtFQUNFLGtCQUFBO0FBQUY7O0FBR0E7RUFDRSx3QkFBQTtFQUNBLGtFQUFBO0FBQUY7O0FBR0E7RUFDRSxrRUFBQTtBQUFGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxlQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7RUFDQSxxRUFBQTtFQUNBLG9CQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxlQUFBO0FBQUY7O0FBR0E7RUFDRSxvQ0FBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFBRjs7QUFHQTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxvQkFBQTtFQUNBLG9CQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxXQUFBO0VBQ0EsMkJBQUE7RUFDQSw2QkFBQTtFQUNBLG9CQUFBO0VBQ0Esb0JBQUE7QUFBRjs7QUFHQTtFQUNFLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLFNBQUE7RUFDQSxRQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxPQUFBO0VBQ0EsVUFBQTtFQUNBLFdBQUE7RUFDQSwwQkFBQTtFQUNBLGdDQUFBO0VBQ0Esb0JBQUE7QUFBRjs7QUFHQTtFQUNFLGtCQUFBO0VBQ0EscUJBQUE7RUFDQSxPQUFBO0VBQ0EsMkJBQUE7RUFDQSxlQUFBO0VBQ0EscUJBQUE7RUFDQSxtQkFBQTtFQUNBLG9CQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0Esd0JBQUE7RUFDQSxtQ0FBQTtFQUNBLHlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSxpQ0FBQTtFQUNBLFlBQUE7QUFBRjs7QUFHQTtFQUNFLG9DQUFBO0VBQ0EsbUJBQUE7QUFBRjs7QUFHQTtFQUNFLGdCQUFBO0VBQ0EsNEVBQUE7QUFBRjs7QUFHQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxzQkFBQTtFQUNBLGVBQUE7RUFDQSxxQkFBQTtBQUFGOztBQUdBO0VBQ0Usc0JBQUE7QUFBRlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCIvKiBTdHlsZWQgYWZ0ZXIgRXNyaSdzIFRpbWVTbGlkZXIgd2lkZ2V0LiAqL1xcblxcbi8qIENvbG9ycyBjb21lIGZyb20gdGhlIEV4cGVyaWVuY2UgQnVpbGRlciB0aGVtZSBzbyB0aGUgd2lkZ2V0IGZvbGxvd3MgbGlnaHQvZGFyayBhcHAgdGhlbWVzICovXFxuLmN1c3RvbS10aW1lbGluZS13aWRnZXQsXFxuLmN1c3RvbS10aW1lbGluZS1zdGF0dXMge1xcbiAgLS1jdC1iZzogdmFyKC0tc3lzLWNvbG9yLXN1cmZhY2UtcGFwZXIsICNmZmZmZmYpO1xcbiAgLS1jdC10ZXh0OiB2YXIoLS1zeXMtY29sb3Itc3VyZmFjZS1wYXBlci10ZXh0LCAjMzIzMjMyKTtcXG4gIC0tY3QtaGludDogdmFyKC0tc3lzLWNvbG9yLXN1cmZhY2UtcGFwZXItaGludCwgIzhhOGE4YSk7XFxuICAtLWN0LXJhaWw6IGNvbG9yLW1peChpbiBzcmdiLCB2YXIoLS1jdC10ZXh0KSA1NSUsIHRyYW5zcGFyZW50KTtcXG4gIC0tY3QtdGljazogdmFyKC0tc3lzLWNvbG9yLWRpdmlkZXItaW5wdXQsICNiM2IzYjMpO1xcbiAgLS1jdC1ob3ZlcjogdmFyKC0tc3lzLWNvbG9yLWFjdGlvbi1ob3ZlciwgI2YwZjBmMCk7XFxuICAtLWN0LXByaW1hcnk6IHZhcigtLXN5cy1jb2xvci1wcmltYXJ5LW1haW4sICMwMDc5YzEpO1xcbiAgLS1jdC1wcmltYXJ5LWRhcms6IHZhcigtLXN5cy1jb2xvci1wcmltYXJ5LWRhcmssICMwMDVlOTYpO1xcbiAgLS1jdC1wcmltYXJ5LXRleHQ6IHZhcigtLXN5cy1jb2xvci1wcmltYXJ5LXRleHQsICNmZmZmZmYpO1xcbiAgLS1jdC1lcnJvcjogdmFyKC0tc3lzLWNvbG9yLWVycm9yLW1haW4sICNkMzJmMmYpO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWZyYW1lIHtcXG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XFxuICBtYXgtd2lkdGg6IDEwMCU7XFxuICBvdmVyZmxvdzogYXV0bztcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS13aWRnZXQge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtd3JhcDogd3JhcDtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICBhbGlnbi1jb250ZW50OiBmbGV4LXN0YXJ0O1xcbiAgZ2FwOiA4cHggMTZweDtcXG4gIG1pbi1oZWlnaHQ6IDEwMCU7XFxuICBmb250LWZhbWlseTogaW5oZXJpdDtcXG4gIC13ZWJraXQtdXNlci1zZWxlY3Q6IG5vbmU7XFxuICB1c2VyLXNlbGVjdDogbm9uZTtcXG4gIGNvbG9yOiB2YXIoLS1jdC10ZXh0KTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1kYXRlIHtcXG4gIGZsZXgtYmFzaXM6IDEwMCU7XFxuICBmb250LXNpemU6IDEzcHg7XFxuICBmb250LXdlaWdodDogNjAwO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRvb2xiYXIge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtd3JhcDogd3JhcDtcXG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xcbiAgZ2FwOiA4cHggMTJweDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10b29sYmFyLFxcbi5jdXN0b20tdGltZWxpbmUtcGxheWJhY2sge1xcbiAgcGFkZGluZy1pbmxpbmUtZW5kOiAxMnB4O1xcbiAgYm9yZGVyLWlubGluZS1lbmQ6IDFweCBzb2xpZCB2YXIoLS1jdC10aWNrKTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1jb250cm9sLWdyb3VwIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAgZ2FwOiAycHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxuICB3aWR0aDogMzBweDtcXG4gIGhlaWdodDogMzBweDtcXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xcbiAgY29sb3I6IHZhcigtLWN0LWhpbnQpO1xcbiAgY3Vyc29yOiBwb2ludGVyO1xcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAwLjE1cyBlYXNlLCBjb2xvciAwLjE1cyBlYXNlO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bjpob3ZlciB7XFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1ob3Zlcik7XFxuICBjb2xvcjogdmFyKC0tY3QtdGV4dCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuOmZvY3VzLXZpc2libGUge1xcbiAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xcbiAgb3V0bGluZS1vZmZzZXQ6IDFweDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1idG4tcGxheSB7XFxuICB3aWR0aDogMzRweDtcXG4gIGhlaWdodDogMzRweDtcXG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnkpO1xcbiAgY29sb3I6IHZhcigtLWN0LXByaW1hcnktdGV4dCk7XFxuICBtYXJnaW46IDAgMnB4O1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi1wbGF5OmhvdmVyIHtcXG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnktZGFyayk7XFxuICBjb2xvcjogdmFyKC0tY3QtcHJpbWFyeS10ZXh0KTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1idG4tbG9vcCB7XFxuICBib3JkZXItcmFkaXVzOiA0cHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuLmlzLWFjdGl2ZSB7XFxuICBjb2xvcjogdmFyKC0tY3QtcHJpbWFyeSk7XFxuICBiYWNrZ3JvdW5kOiBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtcHJpbWFyeSkgMTQlLCB0cmFuc3BhcmVudCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuLmlzLWFjdGl2ZTpob3ZlciB7XFxuICBiYWNrZ3JvdW5kOiBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtcHJpbWFyeSkgMjIlLCB0cmFuc3BhcmVudCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdHJhY2std3JhcCB7XFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XFxuICBmbGV4OiAxIDEgMjgwcHg7XFxuICBtaW4td2lkdGg6IDA7XFxuICBwYWRkaW5nLXRvcDogMThweDtcXG4gIHBhZGRpbmctYm90dG9tOiAxOHB4O1xcbiAgLyogUmVzZXJ2ZSBzcGFjZSBmb3IgY2VudGVyZWQgZGF0ZSBsYWJlbHMgYXQgYm90aCBlbmRzIG9mIHRoZSByYWlsLiAqL1xcbiAgcGFkZGluZy1pbmxpbmU6IDQwcHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdHJhY2sge1xcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xcbiAgaGVpZ2h0OiAyMHB4O1xcbiAgY3Vyc29yOiBwb2ludGVyO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRyYWNrOmZvY3VzLXZpc2libGUge1xcbiAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xcbiAgb3V0bGluZS1vZmZzZXQ6IDRweDtcXG4gIGJvcmRlci1yYWRpdXM6IDRweDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1yYWlsIHtcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXG4gIHRvcDogNTAlO1xcbiAgbGVmdDogMDtcXG4gIHJpZ2h0OiAwO1xcbiAgaGVpZ2h0OiAycHg7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1yYWlsKTtcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtcHJvZ3Jlc3Mge1xcbiAgcG9zaXRpb246IGFic29sdXRlO1xcbiAgdG9wOiA1MCU7XFxuICBoZWlnaHQ6IDJweDtcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNTAlKTtcXG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnkpO1xcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XFxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aWNrLWdyb3VwIHtcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXG4gIHRvcDogMDtcXG4gIGJvdHRvbTogMDtcXG4gIHdpZHRoOiAwO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRpY2sge1xcbiAgcG9zaXRpb246IGFic29sdXRlO1xcbiAgdG9wOiA1MCU7XFxuICBsZWZ0OiAwO1xcbiAgd2lkdGg6IDJweDtcXG4gIGhlaWdodDogOHB4O1xcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtdGljayk7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcXG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRpY2stbGFiZWwge1xcbiAgcG9zaXRpb246IGFic29sdXRlO1xcbiAgdG9wOiBjYWxjKDUwJSArIDEwcHgpO1xcbiAgbGVmdDogMDtcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcXG4gIGZvbnQtc2l6ZTogMTBweDtcXG4gIGNvbG9yOiB2YXIoLS1jdC1oaW50KTtcXG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XFxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aHVtYiB7XFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxuICB0b3A6IDUwJTtcXG4gIHdpZHRoOiAxNnB4O1xcbiAgaGVpZ2h0OiAxNnB4O1xcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtYmcpO1xcbiAgYm9yZGVyOiAzcHggc29saWQgdmFyKC0tY3QtcHJpbWFyeSk7XFxuICBib3gtc2hhZG93OiAwIDFweCAzcHggcmdiYSgwLCAwLCAwLCAwLjM1KTtcXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xcbiAgdHJhbnNpdGlvbjogYm94LXNoYWRvdyAwLjE1cyBlYXNlO1xcbiAgY3Vyc29yOiBncmFiO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRodW1iOmZvY3VzLXZpc2libGUge1xcbiAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xcbiAgb3V0bGluZS1vZmZzZXQ6IDNweDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aHVtYi5pcy1kcmFnZ2luZyB7XFxuICBjdXJzb3I6IGdyYWJiaW5nO1xcbiAgYm94LXNoYWRvdzogMCAwIDAgNXB4IGNvbG9yLW1peChpbiBzcmdiLCB2YXIoLS1jdC1wcmltYXJ5KSAyMiUsIHRyYW5zcGFyZW50KTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1zdGF0dXMge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICBoZWlnaHQ6IDEwMCU7XFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcbiAgZm9udC1zaXplOiAxMnB4O1xcbiAgY29sb3I6IHZhcigtLWN0LWhpbnQpO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXN0YXR1cy5lcnJvciB7XFxuICBjb2xvcjogdmFyKC0tY3QtZXJyb3IpO1xcbn1cXG5cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qXG4gIE1JVCBMaWNlbnNlIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5vcmcvbGljZW5zZXMvbWl0LWxpY2Vuc2UucGhwXG4gIEF1dGhvciBUb2JpYXMgS29wcGVycyBAc29rcmFcbiovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKSB7XG4gIHZhciBsaXN0ID0gW107XG5cbiAgLy8gcmV0dXJuIHRoZSBsaXN0IG9mIG1vZHVsZXMgYXMgY3NzIHN0cmluZ1xuICBsaXN0LnRvU3RyaW5nID0gZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICB2YXIgY29udGVudCA9IFwiXCI7XG4gICAgICB2YXIgbmVlZExheWVyID0gdHlwZW9mIGl0ZW1bNV0gIT09IFwidW5kZWZpbmVkXCI7XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBjb250ZW50ICs9IGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcoaXRlbSk7XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb250ZW50O1xuICAgIH0pLmpvaW4oXCJcIik7XG4gIH07XG5cbiAgLy8gaW1wb3J0IGEgbGlzdCBvZiBtb2R1bGVzIGludG8gdGhlIGxpc3RcbiAgbGlzdC5pID0gZnVuY3Rpb24gaShtb2R1bGVzLCBtZWRpYSwgZGVkdXBlLCBzdXBwb3J0cywgbGF5ZXIpIHtcbiAgICBpZiAodHlwZW9mIG1vZHVsZXMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIG1vZHVsZXMgPSBbW251bGwsIG1vZHVsZXMsIHVuZGVmaW5lZF1dO1xuICAgIH1cbiAgICB2YXIgYWxyZWFkeUltcG9ydGVkTW9kdWxlcyA9IHt9O1xuICAgIGlmIChkZWR1cGUpIHtcbiAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgdGhpcy5sZW5ndGg7IGsrKykge1xuICAgICAgICB2YXIgaWQgPSB0aGlzW2tdWzBdO1xuICAgICAgICBpZiAoaWQgIT0gbnVsbCkge1xuICAgICAgICAgIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaWRdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKHZhciBfayA9IDA7IF9rIDwgbW9kdWxlcy5sZW5ndGg7IF9rKyspIHtcbiAgICAgIHZhciBpdGVtID0gW10uY29uY2F0KG1vZHVsZXNbX2tdKTtcbiAgICAgIGlmIChkZWR1cGUgJiYgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpdGVtWzBdXSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgbGF5ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtWzVdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAobWVkaWEpIHtcbiAgICAgICAgaWYgKCFpdGVtWzJdKSB7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN1cHBvcnRzKSB7XG4gICAgICAgIGlmICghaXRlbVs0XSkge1xuICAgICAgICAgIGl0ZW1bNF0gPSBcIlwiLmNvbmNhdChzdXBwb3J0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzRdID0gc3VwcG9ydHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGxpc3QucHVzaChpdGVtKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiBsaXN0O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlbSkge1xuICB2YXIgY29udGVudCA9IGl0ZW1bMV07XG4gIHZhciBjc3NNYXBwaW5nID0gaXRlbVszXTtcbiAgaWYgKCFjc3NNYXBwaW5nKSB7XG4gICAgcmV0dXJuIGNvbnRlbnQ7XG4gIH1cbiAgaWYgKHR5cGVvZiBidG9hID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB2YXIgYmFzZTY0ID0gYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoY3NzTWFwcGluZykpKSk7XG4gICAgdmFyIGRhdGEgPSBcInNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2NoYXJzZXQ9dXRmLTg7YmFzZTY0LFwiLmNvbmNhdChiYXNlNjQpO1xuICAgIHZhciBzb3VyY2VNYXBwaW5nID0gXCIvKiMgXCIuY29uY2F0KGRhdGEsIFwiICovXCIpO1xuICAgIHJldHVybiBbY29udGVudF0uY29uY2F0KFtzb3VyY2VNYXBwaW5nXSkuam9pbihcIlxcblwiKTtcbiAgfVxuICByZXR1cm4gW2NvbnRlbnRdLmpvaW4oXCJcXG5cIik7XG59OyIsIlxuICAgICAgaW1wb3J0IEFQSSBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qc1wiO1xuICAgICAgaW1wb3J0IGRvbUFQSSBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0Rm4gZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzXCI7XG4gICAgICBpbXBvcnQgc2V0QXR0cmlidXRlcyBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydFN0eWxlRWxlbWVudCBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qc1wiO1xuICAgICAgaW1wb3J0IHN0eWxlVGFnVHJhbnNmb3JtRm4gZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZVRhZ1RyYW5zZm9ybS5qc1wiO1xuICAgICAgaW1wb3J0IGNvbnRlbnQsICogYXMgbmFtZWRFeHBvcnQgZnJvbSBcIiEhLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanM/P3J1bGVTZXRbMV0ucnVsZXNbM10udXNlWzFdIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9yZXNvbHZlLXVybC1sb2FkZXIvaW5kZXguanM/P3J1bGVTZXRbMV0ucnVsZXNbM10udXNlWzJdIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zYXNzLWxvYWRlci9kaXN0L2Nqcy5qcz8/cnVsZVNldFsxXS5ydWxlc1szXS51c2VbM10hLi9zdHlsZS5jc3NcIjtcbiAgICAgIFxuICAgICAgXG5cbnZhciBvcHRpb25zID0ge307XG5cbm9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0gPSBzdHlsZVRhZ1RyYW5zZm9ybUZuO1xub3B0aW9ucy5zZXRBdHRyaWJ1dGVzID0gc2V0QXR0cmlidXRlcztcblxuICAgICAgb3B0aW9ucy5pbnNlcnQgPSBpbnNlcnRGbi5iaW5kKG51bGwsIFwiaGVhZFwiKTtcbiAgICBcbm9wdGlvbnMuZG9tQVBJID0gZG9tQVBJO1xub3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7XG5cbnZhciB1cGRhdGUgPSBBUEkoY29udGVudCwgb3B0aW9ucyk7XG5cblxuXG5leHBvcnQgKiBmcm9tIFwiISEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcz8/cnVsZVNldFsxXS5ydWxlc1szXS51c2VbMV0hLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Jlc29sdmUtdXJsLWxvYWRlci9pbmRleC5qcz8/cnVsZVNldFsxXS5ydWxlc1szXS51c2VbMl0hLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Nhc3MtbG9hZGVyL2Rpc3QvY2pzLmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzNdLnVzZVszXSEuL3N0eWxlLmNzc1wiO1xuICAgICAgIGV4cG9ydCBkZWZhdWx0IGNvbnRlbnQgJiYgY29udGVudC5sb2NhbHMgPyBjb250ZW50LmxvY2FscyA6IHVuZGVmaW5lZDtcbiIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgc3R5bGVzSW5ET00gPSBbXTtcbmZ1bmN0aW9uIGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpIHtcbiAgdmFyIHJlc3VsdCA9IC0xO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IHN0eWxlc0luRE9NLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHN0eWxlc0luRE9NW2ldLmlkZW50aWZpZXIgPT09IGlkZW50aWZpZXIpIHtcbiAgICAgIHJlc3VsdCA9IGk7XG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbmZ1bmN0aW9uIG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKSB7XG4gIHZhciBpZENvdW50TWFwID0ge307XG4gIHZhciBpZGVudGlmaWVycyA9IFtdO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICB2YXIgaXRlbSA9IGxpc3RbaV07XG4gICAgdmFyIGlkID0gb3B0aW9ucy5iYXNlID8gaXRlbVswXSArIG9wdGlvbnMuYmFzZSA6IGl0ZW1bMF07XG4gICAgdmFyIGNvdW50ID0gaWRDb3VudE1hcFtpZF0gfHwgMDtcbiAgICB2YXIgaWRlbnRpZmllciA9IFwiXCIuY29uY2F0KGlkLCBcIiBcIikuY29uY2F0KGNvdW50KTtcbiAgICBpZENvdW50TWFwW2lkXSA9IGNvdW50ICsgMTtcbiAgICB2YXIgaW5kZXhCeUlkZW50aWZpZXIgPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICB2YXIgb2JqID0ge1xuICAgICAgY3NzOiBpdGVtWzFdLFxuICAgICAgbWVkaWE6IGl0ZW1bMl0sXG4gICAgICBzb3VyY2VNYXA6IGl0ZW1bM10sXG4gICAgICBzdXBwb3J0czogaXRlbVs0XSxcbiAgICAgIGxheWVyOiBpdGVtWzVdXG4gICAgfTtcbiAgICBpZiAoaW5kZXhCeUlkZW50aWZpZXIgIT09IC0xKSB7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0ucmVmZXJlbmNlcysrO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnVwZGF0ZXIob2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmFyIHVwZGF0ZXIgPSBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKTtcbiAgICAgIG9wdGlvbnMuYnlJbmRleCA9IGk7XG4gICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoaSwgMCwge1xuICAgICAgICBpZGVudGlmaWVyOiBpZGVudGlmaWVyLFxuICAgICAgICB1cGRhdGVyOiB1cGRhdGVyLFxuICAgICAgICByZWZlcmVuY2VzOiAxXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWRlbnRpZmllcnMucHVzaChpZGVudGlmaWVyKTtcbiAgfVxuICByZXR1cm4gaWRlbnRpZmllcnM7XG59XG5mdW5jdGlvbiBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKSB7XG4gIHZhciBhcGkgPSBvcHRpb25zLmRvbUFQSShvcHRpb25zKTtcbiAgYXBpLnVwZGF0ZShvYmopO1xuICB2YXIgdXBkYXRlciA9IGZ1bmN0aW9uIHVwZGF0ZXIobmV3T2JqKSB7XG4gICAgaWYgKG5ld09iaikge1xuICAgICAgaWYgKG5ld09iai5jc3MgPT09IG9iai5jc3MgJiYgbmV3T2JqLm1lZGlhID09PSBvYmoubWVkaWEgJiYgbmV3T2JqLnNvdXJjZU1hcCA9PT0gb2JqLnNvdXJjZU1hcCAmJiBuZXdPYmouc3VwcG9ydHMgPT09IG9iai5zdXBwb3J0cyAmJiBuZXdPYmoubGF5ZXIgPT09IG9iai5sYXllcikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBhcGkudXBkYXRlKG9iaiA9IG5ld09iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFwaS5yZW1vdmUoKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiB1cGRhdGVyO1xufVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAobGlzdCwgb3B0aW9ucykge1xuICBvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcbiAgbGlzdCA9IGxpc3QgfHwgW107XG4gIHZhciBsYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucyk7XG4gIHJldHVybiBmdW5jdGlvbiB1cGRhdGUobmV3TGlzdCkge1xuICAgIG5ld0xpc3QgPSBuZXdMaXN0IHx8IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB2YXIgaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tpXTtcbiAgICAgIHZhciBpbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhdLnJlZmVyZW5jZXMtLTtcbiAgICB9XG4gICAgdmFyIG5ld0xhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShuZXdMaXN0LCBvcHRpb25zKTtcbiAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgX2krKykge1xuICAgICAgdmFyIF9pZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW19pXTtcbiAgICAgIHZhciBfaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihfaWRlbnRpZmllcik7XG4gICAgICBpZiAoc3R5bGVzSW5ET01bX2luZGV4XS5yZWZlcmVuY2VzID09PSAwKSB7XG4gICAgICAgIHN0eWxlc0luRE9NW19pbmRleF0udXBkYXRlcigpO1xuICAgICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoX2luZGV4LCAxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgbGFzdElkZW50aWZpZXJzID0gbmV3TGFzdElkZW50aWZpZXJzO1xuICB9O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIG1lbW8gPSB7fTtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBnZXRUYXJnZXQodGFyZ2V0KSB7XG4gIGlmICh0eXBlb2YgbWVtb1t0YXJnZXRdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgdmFyIHN0eWxlVGFyZ2V0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0YXJnZXQpO1xuXG4gICAgLy8gU3BlY2lhbCBjYXNlIHRvIHJldHVybiBoZWFkIG9mIGlmcmFtZSBpbnN0ZWFkIG9mIGlmcmFtZSBpdHNlbGZcbiAgICBpZiAod2luZG93LkhUTUxJRnJhbWVFbGVtZW50ICYmIHN0eWxlVGFyZ2V0IGluc3RhbmNlb2Ygd2luZG93LkhUTUxJRnJhbWVFbGVtZW50KSB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBUaGlzIHdpbGwgdGhyb3cgYW4gZXhjZXB0aW9uIGlmIGFjY2VzcyB0byBpZnJhbWUgaXMgYmxvY2tlZFxuICAgICAgICAvLyBkdWUgdG8gY3Jvc3Mtb3JpZ2luIHJlc3RyaWN0aW9uc1xuICAgICAgICBzdHlsZVRhcmdldCA9IHN0eWxlVGFyZ2V0LmNvbnRlbnREb2N1bWVudC5oZWFkO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAvLyBpc3RhbmJ1bCBpZ25vcmUgbmV4dFxuICAgICAgICBzdHlsZVRhcmdldCA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICAgIG1lbW9bdGFyZ2V0XSA9IHN0eWxlVGFyZ2V0O1xuICB9XG4gIHJldHVybiBtZW1vW3RhcmdldF07XG59XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gaW5zZXJ0QnlTZWxlY3RvcihpbnNlcnQsIHN0eWxlKSB7XG4gIHZhciB0YXJnZXQgPSBnZXRUYXJnZXQoaW5zZXJ0KTtcbiAgaWYgKCF0YXJnZXQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJDb3VsZG4ndCBmaW5kIGEgc3R5bGUgdGFyZ2V0LiBUaGlzIHByb2JhYmx5IG1lYW5zIHRoYXQgdGhlIHZhbHVlIGZvciB0aGUgJ2luc2VydCcgcGFyYW1ldGVyIGlzIGludmFsaWQuXCIpO1xuICB9XG4gIHRhcmdldC5hcHBlbmRDaGlsZChzdHlsZSk7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydEJ5U2VsZWN0b3I7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpIHtcbiAgdmFyIGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3R5bGVcIik7XG4gIG9wdGlvbnMuc2V0QXR0cmlidXRlcyhlbGVtZW50LCBvcHRpb25zLmF0dHJpYnV0ZXMpO1xuICBvcHRpb25zLmluc2VydChlbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xuICByZXR1cm4gZWxlbWVudDtcbn1cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0U3R5bGVFbGVtZW50OyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcyhzdHlsZUVsZW1lbnQpIHtcbiAgdmFyIG5vbmNlID0gdHlwZW9mIF9fd2VicGFja19ub25jZV9fICE9PSBcInVuZGVmaW5lZFwiID8gX193ZWJwYWNrX25vbmNlX18gOiBudWxsO1xuICBpZiAobm9uY2UpIHtcbiAgICBzdHlsZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwibm9uY2VcIiwgbm9uY2UpO1xuICB9XG59XG5tb2R1bGUuZXhwb3J0cyA9IHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlczsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaikge1xuICB2YXIgY3NzID0gXCJcIjtcbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KG9iai5zdXBwb3J0cywgXCIpIHtcIik7XG4gIH1cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIkBtZWRpYSBcIi5jb25jYXQob2JqLm1lZGlhLCBcIiB7XCIpO1xuICB9XG4gIHZhciBuZWVkTGF5ZXIgPSB0eXBlb2Ygb2JqLmxheWVyICE9PSBcInVuZGVmaW5lZFwiO1xuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwiQGxheWVyXCIuY29uY2F0KG9iai5sYXllci5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KG9iai5sYXllcikgOiBcIlwiLCBcIiB7XCIpO1xuICB9XG4gIGNzcyArPSBvYmouY3NzO1xuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICB2YXIgc291cmNlTWFwID0gb2JqLnNvdXJjZU1hcDtcbiAgaWYgKHNvdXJjZU1hcCAmJiB0eXBlb2YgYnRvYSAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgIGNzcyArPSBcIlxcbi8qIyBzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtiYXNlNjQsXCIuY29uY2F0KGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KHNvdXJjZU1hcCkpKSksIFwiICovXCIpO1xuICB9XG5cbiAgLy8gRm9yIG9sZCBJRVxuICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgICovXG4gIG9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG59XG5mdW5jdGlvbiByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KSB7XG4gIC8vIGlzdGFuYnVsIGlnbm9yZSBpZlxuICBpZiAoc3R5bGVFbGVtZW50LnBhcmVudE5vZGUgPT09IG51bGwpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgc3R5bGVFbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50KTtcbn1cblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBkb21BUEkob3B0aW9ucykge1xuICBpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKCkge30sXG4gICAgICByZW1vdmU6IGZ1bmN0aW9uIHJlbW92ZSgpIHt9XG4gICAgfTtcbiAgfVxuICB2YXIgc3R5bGVFbGVtZW50ID0gb3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucyk7XG4gIHJldHVybiB7XG4gICAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUob2JqKSB7XG4gICAgICBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaik7XG4gICAgfSxcbiAgICByZW1vdmU6IGZ1bmN0aW9uIHJlbW92ZSgpIHtcbiAgICAgIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpO1xuICAgIH1cbiAgfTtcbn1cbm1vZHVsZS5leHBvcnRzID0gZG9tQVBJOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50KSB7XG4gIGlmIChzdHlsZUVsZW1lbnQuc3R5bGVTaGVldCkge1xuICAgIHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0LmNzc1RleHQgPSBjc3M7XG4gIH0gZWxzZSB7XG4gICAgd2hpbGUgKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKSB7XG4gICAgICBzdHlsZUVsZW1lbnQucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpO1xuICAgIH1cbiAgICBzdHlsZUVsZW1lbnQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoY3NzKSk7XG4gIH1cbn1cbm1vZHVsZS5leHBvcnRzID0gc3R5bGVUYWdUcmFuc2Zvcm07IiwiZXhwb3J0IGludGVyZmFjZSBDb25maWcge1xuICB0aW1lRmllbGQ6IHN0cmluZztcbiAgcmV2ZXJzZTogYm9vbGVhbjtcbiAgc3RvcEdyYW51bGFyaXR5OiAnZGF5JyB8ICd3ZWVrJyB8ICdtb250aCcgfCAneWVhcic7XG4gIC8vIEN1bXVsYXRpdmUgaW5jbHVkZXMgYWxsIHN0b3BzIHRocm91Z2ggdGhlIGN1cnNvcjsgd2luZG93IHVzZXMgdHdvIGhhbmRsZXMuXG4gIGZpbHRlck1vZGU6ICdjdXJzb3InIHwgJ3dpbmRvdycgfCAnY3VtdWxhdGl2ZSc7XG4gIHBsYXliYWNrU3BlZWRTZWNvbmRzOiBudW1iZXI7IC8vIHNlY29uZHMgcGVyIHBsYXliYWNrIHN0ZXBcbiAgbG9vcDogYm9vbGVhbjsgLy8gZGVmYXVsdCBmb3IgdGhlIGxpdmUgbG9vcCB0b2dnbGUgaW4gdGhlIHdpZGdldCdzIHRvb2xiYXJcbiAgLy8gRGVmYXVsdCBmb3IgdGhlIHRvb2xiYXIgZmlsdGVyIHRvZ2dsZTsgd2hlbiBvZmYgdGhlIGxheWVyJ3MgZmlsdGVyIGlzIGNsZWFyZWQuXG4gIGZpbHRlckVuYWJsZWQ6IGJvb2xlYW47XG4gIC8vIEluaXRpYWwgY3Vyc29yIC8gd2luZG93IHN0YXJ0IHBvc2l0aW9uIG9uIGxvYWQuXG4gIHN0YXJ0UG9zaXRpb246ICdvbGRlc3QnIHwgJ25ld2VzdCcgfCAnY3VzdG9tJztcbiAgY3VzdG9tU3RhcnREYXRlPzogc3RyaW5nOyAvLyBJU08gc3RyaW5nLCB1c2VkIHdoZW4gc3RhcnRQb3NpdGlvbiA9PT0gJ2N1c3RvbSdcbiAgaG9yaXpvbnRhbFBhZGRpbmc/OiBudW1iZXI7XG4gIHZlcnRpY2FsUGFkZGluZz86IG51bWJlcjtcbiAgd2lkdGg/OiBudW1iZXI7XG4gIGhlaWdodD86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfSE9SSVpPTlRBTF9QQURESU5HID0gMjA7XG5leHBvcnQgY29uc3QgREVGQVVMVF9WRVJUSUNBTF9QQURESU5HID0gMTQ7XG4iLCJpbXBvcnQgeyBNZXNzYWdlTWFuYWdlciwgRGF0YVNvdXJjZUZpbHRlckNoYW5nZU1lc3NhZ2UgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHR5cGUgeyBGZWF0dXJlTGF5ZXJEYXRhU291cmNlLCBGZWF0dXJlTGF5ZXJRdWVyeVBhcmFtcyB9IGZyb20gJ2ppbXUtY29yZSc7XG5pbXBvcnQgeyBhZGRTdGVwIH0gZnJvbSAnLi9tYXBwaW5nJztcblxuLy8gRm9ybWF0cyBhIERhdGUgYXMgYW4gQXJjR0lTIFRJTUVTVEFNUCBsaXRlcmFsIChhc3N1bWVzIHRoZSBzZXJ2aWNlIHN0b3JlcyBkYXRlcyBpbiBVVEMpLlxuZnVuY3Rpb24gdG9UaW1lc3RhbXBMaXRlcmFsKGRhdGU6IERhdGUpOiBzdHJpbmcge1xuICByZXR1cm4gZGF0ZS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDE5KS5yZXBsYWNlKCdUJywgJyAnKTtcbn1cblxuLy8gRmlsdGVycyB0byB0aGUgc2luZ2xlIHN0b3AncyBidWNrZXQ6IFtzdG9wLCBuZXh0U3RvcCkuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRDdXJzb3JXaGVyZSh0aW1lRmllbGQ6IHN0cmluZywgZGF0ZTogRGF0ZSwgZ3JhbnVsYXJpdHk6ICdkYXknIHwgJ3dlZWsnIHwgJ21vbnRoJyB8ICd5ZWFyJyk6IHN0cmluZyB7XG4gIGNvbnN0IGJ1Y2tldEVuZCA9IGFkZFN0ZXAoZGF0ZSwgZ3JhbnVsYXJpdHkpO1xuICByZXR1cm4gYCR7dGltZUZpZWxkfSA+PSBUSU1FU1RBTVAgJyR7dG9UaW1lc3RhbXBMaXRlcmFsKGRhdGUpfScgQU5EICR7dGltZUZpZWxkfSA8IFRJTUVTVEFNUCAnJHt0b1RpbWVzdGFtcExpdGVyYWwoYnVja2V0RW5kKX0nYDtcbn1cblxuLy8gRmlsdGVycyBmcm9tIHN0YXJ0IHRocm91Z2ggdGhlIGVuZCBvZiB0aGUgZW5kIGhhbmRsZSdzIGJ1Y2tldC5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFdpbmRvd1doZXJlKHRpbWVGaWVsZDogc3RyaW5nLCBzdGFydDogRGF0ZSwgZW5kOiBEYXRlLCBncmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInKTogc3RyaW5nIHtcbiAgY29uc3QgYnVja2V0RW5kID0gYWRkU3RlcChlbmQsIGdyYW51bGFyaXR5KTtcbiAgcmV0dXJuIGAke3RpbWVGaWVsZH0gPj0gVElNRVNUQU1QICcke3RvVGltZXN0YW1wTGl0ZXJhbChzdGFydCl9JyBBTkQgJHt0aW1lRmllbGR9IDwgVElNRVNUQU1QICcke3RvVGltZXN0YW1wTGl0ZXJhbChidWNrZXRFbmQpfSdgO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXBwbHlGaWx0ZXIoZHM6IEZlYXR1cmVMYXllckRhdGFTb3VyY2UsIHdoZXJlOiBzdHJpbmcsIHdpZGdldElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgcXVlcnk6IEZlYXR1cmVMYXllclF1ZXJ5UGFyYW1zID0geyB3aGVyZSB9O1xuICBkcy51cGRhdGVRdWVyeVBhcmFtcyhxdWVyeSwgd2lkZ2V0SWQpO1xuICBub3RpZnlGaWx0ZXJDaGFuZ2Uod2lkZ2V0SWQsIGRzKTtcbn1cblxuLy8gTm90aWZpZXMgb3RoZXIgd2lkZ2V0cyBib3VuZCB0byB0aGUgc2FtZSBkYXRhIHNvdXJjZS5cbmZ1bmN0aW9uIG5vdGlmeUZpbHRlckNoYW5nZSh3aWRnZXRJZDogc3RyaW5nLCBkczogRmVhdHVyZUxheWVyRGF0YVNvdXJjZSk6IHZvaWQge1xuICBNZXNzYWdlTWFuYWdlci5nZXRJbnN0YW5jZSgpLnB1Ymxpc2hNZXNzYWdlKFxuICAgIG5ldyBEYXRhU291cmNlRmlsdGVyQ2hhbmdlTWVzc2FnZSh3aWRnZXRJZCwgW2RzLmlkXSlcbiAgKTtcbn1cbiIsIi8vIFBvc2l0aW9uICgwLTEpIDwtPiBkYXRlIG1hcHBpbmc7IHRoZSBvbmx5IHBsYWNlIGByZXZlcnNlYCBpcyBhcHBsaWVkLlxuXG5leHBvcnQgZnVuY3Rpb24gcG9zaXRpb25Ub0RhdGUoXG4gIHBvczogbnVtYmVyLCAvLyAwLTFcbiAgZXh0ZW50OiBbRGF0ZSwgRGF0ZV0sXG4gIHJldmVyc2U6IGJvb2xlYW5cbik6IERhdGUge1xuICBjb25zdCB0ID0gcmV2ZXJzZSA/IDEgLSBwb3MgOiBwb3M7XG4gIGNvbnN0IG1zID0gZXh0ZW50WzBdLmdldFRpbWUoKSArIHQgKiAoZXh0ZW50WzFdLmdldFRpbWUoKSAtIGV4dGVudFswXS5nZXRUaW1lKCkpO1xuICByZXR1cm4gbmV3IERhdGUobXMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGF0ZVRvUG9zaXRpb24oXG4gIGRhdGU6IERhdGUsXG4gIGV4dGVudDogW0RhdGUsIERhdGVdLFxuICByZXZlcnNlOiBib29sZWFuXG4pOiBudW1iZXIge1xuICBjb25zdCBzcGFuID0gZXh0ZW50WzFdLmdldFRpbWUoKSAtIGV4dGVudFswXS5nZXRUaW1lKCk7XG4gIGNvbnN0IHQgPSBzcGFuID09PSAwID8gMCA6IChkYXRlLmdldFRpbWUoKSAtIGV4dGVudFswXS5nZXRUaW1lKCkpIC8gc3BhbjtcbiAgcmV0dXJuIHJldmVyc2UgPyAxIC0gdCA6IHQ7XG59XG5cbi8vIEFkdmFuY2VzIGEgZGF0ZSBieSBvbmUgZ3JhbnVsYXJpdHkgdW5pdC5cbmV4cG9ydCBmdW5jdGlvbiBhZGRTdGVwKFxuICBkYXRlOiBEYXRlLFxuICBncmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInXG4pOiBEYXRlIHtcbiAgY29uc3QgcmVzdWx0ID0gbmV3IERhdGUoZGF0ZSk7XG4gIHN3aXRjaCAoZ3JhbnVsYXJpdHkpIHtcbiAgICBjYXNlICdkYXknOiByZXN1bHQuc2V0RGF0ZShyZXN1bHQuZ2V0RGF0ZSgpICsgMSk7IGJyZWFrO1xuICAgIGNhc2UgJ3dlZWsnOiByZXN1bHQuc2V0RGF0ZShyZXN1bHQuZ2V0RGF0ZSgpICsgNyk7IGJyZWFrO1xuICAgIGNhc2UgJ21vbnRoJzogcmVzdWx0LnNldE1vbnRoKHJlc3VsdC5nZXRNb250aCgpICsgMSk7IGJyZWFrO1xuICAgIGNhc2UgJ3llYXInOiByZXN1bHQuc2V0RnVsbFllYXIocmVzdWx0LmdldEZ1bGxZZWFyKCkgKyAxKTsgYnJlYWs7XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuLy8gUmV0dXJucyB0aGUgc3RvcCBjbG9zZXN0IHRvIHRoZSBnaXZlbiBkYXRlLlxuZXhwb3J0IGZ1bmN0aW9uIG5lYXJlc3RTdG9wKHRhcmdldDogRGF0ZSwgc3RvcHM6IERhdGVbXSk6IERhdGUge1xuICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuIHRhcmdldDtcbiAgbGV0IGNsb3Nlc3QgPSBzdG9wc1swXTtcbiAgbGV0IGNsb3Nlc3REaWZmID0gSW5maW5pdHk7XG4gIGZvciAoY29uc3QgcyBvZiBzdG9wcykge1xuICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyhzLmdldFRpbWUoKSAtIHRhcmdldC5nZXRUaW1lKCkpO1xuICAgIGlmIChkaWZmIDwgY2xvc2VzdERpZmYpIHtcbiAgICAgIGNsb3Nlc3REaWZmID0gZGlmZjtcbiAgICAgIGNsb3Nlc3QgPSBzO1xuICAgIH1cbiAgfVxuICByZXR1cm4gY2xvc2VzdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNuYXBUb05lYXJlc3RTdG9wKFxuICBwb3M6IG51bWJlcixcbiAgc3RvcHM6IERhdGVbXSxcbiAgZXh0ZW50OiBbRGF0ZSwgRGF0ZV0sXG4gIHJldmVyc2U6IGJvb2xlYW5cbik6IG51bWJlciB7XG4gIGlmICghc3RvcHMubGVuZ3RoKSByZXR1cm4gcG9zO1xuICBjb25zdCB0YXJnZXQgPSBwb3NpdGlvblRvRGF0ZShwb3MsIGV4dGVudCwgcmV2ZXJzZSk7XG4gIHJldHVybiBkYXRlVG9Qb3NpdGlvbihuZWFyZXN0U3RvcCh0YXJnZXQsIHN0b3BzKSwgZXh0ZW50LCByZXZlcnNlKTtcbn1cblxuLy8gUGlja3MgZXZlbmx5IHNwYWNlZCBzdG9wIGluZGljZXMgdG8gbGFiZWwsIGFsd2F5cyBpbmNsdWRpbmcgYm90aCBlbmRzLlxuZnVuY3Rpb24gcGlja0xhYmVsZWRTdG9wSW5kaWNlcyhzdG9wQ291bnQ6IG51bWJlciwgbWF4TGFiZWxzOiBudW1iZXIpOiBTZXQ8bnVtYmVyPiB7XG4gIGNvbnN0IGluZGljZXMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgaWYgKHN0b3BDb3VudCA8PSAwKSByZXR1cm4gaW5kaWNlcztcbiAgaWYgKHN0b3BDb3VudCA8PSBtYXhMYWJlbHMpIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0b3BDb3VudDsgaSsrKSBpbmRpY2VzLmFkZChpKTtcbiAgICByZXR1cm4gaW5kaWNlcztcbiAgfVxuICBjb25zdCBzdGVwID0gKHN0b3BDb3VudCAtIDEpIC8gKG1heExhYmVscyAtIDEpO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IG1heExhYmVsczsgaSsrKSB7XG4gICAgaW5kaWNlcy5hZGQoTWF0aC5yb3VuZChpICogc3RlcCkpO1xuICB9XG4gIHJldHVybiBpbmRpY2VzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RvcExhYmVscyhzdG9wczogRGF0ZVtdLCBtYXhMYWJlbHM6IG51bWJlcik6IE1hcDxudW1iZXIsIHN0cmluZz4ge1xuICBjb25zdCBpbmRpY2VzID0gcGlja0xhYmVsZWRTdG9wSW5kaWNlcyhzdG9wcy5sZW5ndGgsIG1heExhYmVscyk7XG4gIGNvbnN0IGxhYmVscyA9IG5ldyBNYXA8bnVtYmVyLCBzdHJpbmc+KCk7XG5cbiAgaW5kaWNlcy5mb3JFYWNoKGluZGV4ID0+IHtcbiAgICBsYWJlbHMuc2V0KGluZGV4LCBzdG9wc1tpbmRleF0udG9Mb2NhbGVEYXRlU3RyaW5nKCkpO1xuICB9KTtcblxuICByZXR1cm4gbGFiZWxzO1xufVxuIiwiaW1wb3J0IHsgUmVhY3QgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHsgcG9zaXRpb25Ub0RhdGUsIGRhdGVUb1Bvc2l0aW9uLCBzbmFwVG9OZWFyZXN0U3RvcCwgZ2V0U3RvcExhYmVscyB9IGZyb20gJy4vbWFwcGluZyc7XG5cbmNvbnN0IHsgdXNlUmVmLCB1c2VDYWxsYmFjaywgdXNlU3RhdGUsIHVzZU1lbW8gfSA9IFJlYWN0O1xuXG5jb25zdCBNQVhfVElDS19MQUJFTFMgPSA2O1xuXG5pbnRlcmZhY2UgUmFuZ2VTY3J1YmJlclByb3BzIHtcbiAgZXh0ZW50OiBbRGF0ZSwgRGF0ZV07XG4gIHN0b3BzOiBEYXRlW107XG4gIHJldmVyc2U6IGJvb2xlYW47XG4gIHN0YXJ0OiBEYXRlO1xuICBlbmQ6IERhdGU7XG4gIG9uQ2hhbmdlOiAoc3RhcnQ6IERhdGUsIGVuZDogRGF0ZSkgPT4gdm9pZDtcbn1cblxuLy8gRHVhbC1oYW5kbGUgc2NydWJiZXIgZm9yIHdpbmRvdyBtb2RlOyBoYW5kbGVzIGFyZSBjbGFtcGVkIGluIGRhdGUgc3BhY2Ugc28gdGhleSBuZXZlciBjcm9zcy5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFJhbmdlU2NydWJiZXIocHJvcHM6IFJhbmdlU2NydWJiZXJQcm9wcykge1xuICBjb25zdCB7IGV4dGVudCwgc3RvcHMsIHJldmVyc2UsIHN0YXJ0LCBlbmQsIG9uQ2hhbmdlIH0gPSBwcm9wcztcbiAgY29uc3QgdHJhY2tSZWYgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KG51bGwpO1xuICBjb25zdCBbZHJhZ2dpbmdIYW5kbGUsIHNldERyYWdnaW5nSGFuZGxlXSA9IHVzZVN0YXRlPCdzdGFydCcgfCAnZW5kJyB8IG51bGw+KG51bGwpO1xuXG4gIGNvbnN0IHN0YXJ0UG9zID0gZGF0ZVRvUG9zaXRpb24oc3RhcnQsIGV4dGVudCwgcmV2ZXJzZSk7XG4gIGNvbnN0IGVuZFBvcyA9IGRhdGVUb1Bvc2l0aW9uKGVuZCwgZXh0ZW50LCByZXZlcnNlKTtcbiAgY29uc3QgZmlsbEZyb20gPSBNYXRoLm1pbihzdGFydFBvcywgZW5kUG9zKTtcbiAgY29uc3QgZmlsbFdpZHRoID0gTWF0aC5hYnMoZW5kUG9zIC0gc3RhcnRQb3MpO1xuXG4gIGNvbnN0IHVwZGF0ZUZyb21DbGllbnRYID0gdXNlQ2FsbGJhY2soKGNsaWVudFg6IG51bWJlciwgaGFuZGxlOiAnc3RhcnQnIHwgJ2VuZCcpID0+IHtcbiAgICBpZiAoIXRyYWNrUmVmLmN1cnJlbnQpIHJldHVybjtcbiAgICBjb25zdCByZWN0ID0gdHJhY2tSZWYuY3VycmVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCByYXcgPSByZWN0LndpZHRoID09PSAwID8gMCA6IChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGg7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHJhdykpO1xuICAgIGNvbnN0IHNuYXBwZWQgPSBzbmFwVG9OZWFyZXN0U3RvcChjbGFtcGVkLCBzdG9wcywgZXh0ZW50LCByZXZlcnNlKTtcbiAgICBjb25zdCBkYXRlID0gcG9zaXRpb25Ub0RhdGUoc25hcHBlZCwgZXh0ZW50LCByZXZlcnNlKTtcbiAgICBpZiAoaGFuZGxlID09PSAnc3RhcnQnKSB7XG4gICAgICBvbkNoYW5nZShkYXRlLmdldFRpbWUoKSA+IGVuZC5nZXRUaW1lKCkgPyBlbmQgOiBkYXRlLCBlbmQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBvbkNoYW5nZShzdGFydCwgZGF0ZS5nZXRUaW1lKCkgPCBzdGFydC5nZXRUaW1lKCkgPyBzdGFydCA6IGRhdGUpO1xuICAgIH1cbiAgfSwgW2V4dGVudCwgc3RvcHMsIHJldmVyc2UsIHN0YXJ0LCBlbmQsIG9uQ2hhbmdlXSk7XG5cbiAgY29uc3QgbmVhcmVzdEhhbmRsZVRvID0gKGNsaWVudFg6IG51bWJlcik6ICdzdGFydCcgfCAnZW5kJyA9PiB7XG4gICAgaWYgKCF0cmFja1JlZi5jdXJyZW50KSByZXR1cm4gJ3N0YXJ0JztcbiAgICBjb25zdCByZWN0ID0gdHJhY2tSZWYuY3VycmVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCByYXcgPSByZWN0LndpZHRoID09PSAwID8gMCA6IChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGg7XG4gICAgcmV0dXJuIE1hdGguYWJzKHJhdyAtIHN0YXJ0UG9zKSA8PSBNYXRoLmFicyhyYXcgLSBlbmRQb3MpID8gJ3N0YXJ0JyA6ICdlbmQnO1xuICB9O1xuXG4gIC8vIHByZXZlbnREZWZhdWx0IHN0b3BzIGEgZmFzdCBkcmFnIGZyb20gc3RhcnRpbmcgYSB0ZXh0IHNlbGVjdGlvbi5cbiAgY29uc3QgaGFuZGxlUG9pbnRlckRvd24gPSAoaGFuZGxlOiAnc3RhcnQnIHwgJ2VuZCcpID0+IChlOiBSZWFjdC5Qb2ludGVyRXZlbnQpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgKGUudGFyZ2V0IGFzIEVsZW1lbnQpLnNldFBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIHNldERyYWdnaW5nSGFuZGxlKGhhbmRsZSk7XG4gICAgdXBkYXRlRnJvbUNsaWVudFgoZS5jbGllbnRYLCBoYW5kbGUpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZVRyYWNrUG9pbnRlckRvd24gPSAoZTogUmVhY3QuUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGNvbnN0IGhhbmRsZSA9IG5lYXJlc3RIYW5kbGVUbyhlLmNsaWVudFgpO1xuICAgIChlLnRhcmdldCBhcyBFbGVtZW50KS5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCk7XG4gICAgc2V0RHJhZ2dpbmdIYW5kbGUoaGFuZGxlKTtcbiAgICB1cGRhdGVGcm9tQ2xpZW50WChlLmNsaWVudFgsIGhhbmRsZSk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUG9pbnRlck1vdmUgPSAoZTogUmVhY3QuUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgaWYgKCFkcmFnZ2luZ0hhbmRsZSkgcmV0dXJuO1xuICAgIHVwZGF0ZUZyb21DbGllbnRYKGUuY2xpZW50WCwgZHJhZ2dpbmdIYW5kbGUpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZVBvaW50ZXJVcCA9ICgpID0+IHNldERyYWdnaW5nSGFuZGxlKG51bGwpO1xuXG4gIC8vIFBlci1oYW5kbGUga2V5Ym9hcmQgY29udHJvbCwgY2xhbXBlZCBhZ2FpbnN0IHRoZSBvdGhlciBoYW5kbGUuXG4gIGNvbnN0IG1ha2VLZXlEb3duSGFuZGxlciA9IChoYW5kbGU6ICdzdGFydCcgfCAnZW5kJykgPT4gKGU6IFJlYWN0LktleWJvYXJkRXZlbnQpID0+IHtcbiAgICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuICAgIGlmIChlLmtleSA9PT0gJ0hvbWUnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBpZiAoaGFuZGxlID09PSAnc3RhcnQnKSBvbkNoYW5nZShzdG9wc1swXSwgZW5kKTsgLy8gc3RhcnQncyBmbG9vciBpcyB0aGUgb2xkZXN0IHN0b3BcbiAgICAgIGVsc2Ugb25DaGFuZ2Uoc3RhcnQsIHN0YXJ0KTsgLy8gZW5kJ3MgZmxvb3IgaXMgd2hlcmV2ZXIgc3RhcnQgY3VycmVudGx5IHNpdHNcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUua2V5ID09PSAnRW5kJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgaWYgKGhhbmRsZSA9PT0gJ2VuZCcpIG9uQ2hhbmdlKHN0YXJ0LCBzdG9wc1tzdG9wcy5sZW5ndGggLSAxXSk7IC8vIGVuZCdzIGNlaWxpbmcgaXMgdGhlIG5ld2VzdCBzdG9wXG4gICAgICBlbHNlIG9uQ2hhbmdlKGVuZCwgZW5kKTsgLy8gc3RhcnQncyBjZWlsaW5nIGlzIHdoZXJldmVyIGVuZCBjdXJyZW50bHkgc2l0c1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBsZXQgZGVsdGEgPSAwO1xuICAgIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUua2V5ID09PSAnQXJyb3dVcCcpIGRlbHRhID0gcmV2ZXJzZSA/IC0xIDogMTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5rZXkgPT09ICdBcnJvd0Rvd24nKSBkZWx0YSA9IHJldmVyc2UgPyAxIDogLTE7XG4gICAgZWxzZSByZXR1cm47XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGNvbnN0IGN1cnJlbnQgPSBoYW5kbGUgPT09ICdzdGFydCcgPyBzdGFydCA6IGVuZDtcbiAgICBjb25zdCBpZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gY3VycmVudC5nZXRUaW1lKCkpO1xuICAgIGNvbnN0IG5leHRJZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBpZHggKyBkZWx0YSkpO1xuICAgIGNvbnN0IG5leHREYXRlID0gc3RvcHNbbmV4dElkeF07XG4gICAgaWYgKGhhbmRsZSA9PT0gJ3N0YXJ0Jykge1xuICAgICAgb25DaGFuZ2UobmV4dERhdGUuZ2V0VGltZSgpID4gZW5kLmdldFRpbWUoKSA/IGVuZCA6IG5leHREYXRlLCBlbmQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBvbkNoYW5nZShzdGFydCwgbmV4dERhdGUuZ2V0VGltZSgpIDwgc3RhcnQuZ2V0VGltZSgpID8gc3RhcnQgOiBuZXh0RGF0ZSk7XG4gICAgfVxuICB9O1xuXG4gIC8vIE1lbW9pemVkIHNvIHRpY2tzIGFyZW4ndCByZWJ1aWx0IG9uIGV2ZXJ5IHBvaW50ZXJtb3ZlLlxuICBjb25zdCB0aWNrcyA9IHVzZU1lbW8oKCkgPT4ge1xuICAgIGNvbnN0IGxhYmVscyA9IGdldFN0b3BMYWJlbHMoc3RvcHMsIE1BWF9USUNLX0xBQkVMUyk7XG4gICAgcmV0dXJuIHN0b3BzLm1hcCgocywgaSkgPT4ge1xuICAgICAgY29uc3QgbGVmdCA9IGAke2RhdGVUb1Bvc2l0aW9uKHMsIGV4dGVudCwgcmV2ZXJzZSkgKiAxMDB9JWA7XG4gICAgICByZXR1cm4gKFxuICAgICAgICA8ZGl2IGtleT17aX0gY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2stZ3JvdXBcIiBzdHlsZT17eyBsZWZ0IH19PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2tcIiAvPlxuICAgICAgICAgIHtsYWJlbHMuaGFzKGkpICYmIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2stbGFiZWxcIj57bGFiZWxzLmdldChpKX08L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICk7XG4gICAgfSk7XG4gIH0sIFtzdG9wcywgZXh0ZW50LCByZXZlcnNlXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10cmFjay13cmFwXCI+XG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzTmFtZT17YGN1c3RvbS10aW1lbGluZS10cmFjayR7ZHJhZ2dpbmdIYW5kbGUgPyAnIGlzLWRyYWdnaW5nJyA6ICcnfWB9XG4gICAgICAgIHJlZj17dHJhY2tSZWZ9XG4gICAgICAgIG9uUG9pbnRlckRvd249e2hhbmRsZVRyYWNrUG9pbnRlckRvd259XG4gICAgICAgIG9uUG9pbnRlck1vdmU9e2hhbmRsZVBvaW50ZXJNb3ZlfVxuICAgICAgICBvblBvaW50ZXJVcD17aGFuZGxlUG9pbnRlclVwfVxuICAgICAgICBvblBvaW50ZXJDYW5jZWw9e2hhbmRsZVBvaW50ZXJVcH1cbiAgICAgID5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtcmFpbFwiIC8+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtcHJvZ3Jlc3NcIlxuICAgICAgICAgIHN0eWxlPXt7IGxlZnQ6IGAke2ZpbGxGcm9tICogMTAwfSVgLCB3aWR0aDogYCR7ZmlsbFdpZHRoICogMTAwfSVgIH19XG4gICAgICAgIC8+XG4gICAgICAgIHt0aWNrc31cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT17YGN1c3RvbS10aW1lbGluZS10aHVtYiR7ZHJhZ2dpbmdIYW5kbGUgPT09ICdzdGFydCcgPyAnIGlzLWRyYWdnaW5nJyA6ICcnfWB9XG4gICAgICAgICAgc3R5bGU9e3sgbGVmdDogYCR7c3RhcnRQb3MgKiAxMDB9JWAgfX1cbiAgICAgICAgICBvblBvaW50ZXJEb3duPXtoYW5kbGVQb2ludGVyRG93bignc3RhcnQnKX1cbiAgICAgICAgICBvbktleURvd249e21ha2VLZXlEb3duSGFuZGxlcignc3RhcnQnKX1cbiAgICAgICAgICB0YWJJbmRleD17MH1cbiAgICAgICAgICByb2xlPVwic2xpZGVyXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiV2luZG93IHN0YXJ0XCJcbiAgICAgICAgICBhcmlhLXZhbHVlbWluPXswfVxuICAgICAgICAgIGFyaWEtdmFsdWVtYXg9ezF9XG4gICAgICAgICAgYXJpYS12YWx1ZW5vdz17c3RhcnRQb3N9XG4gICAgICAgICAgYXJpYS12YWx1ZXRleHQ9e3N0YXJ0LnRvTG9jYWxlRGF0ZVN0cmluZygpfVxuICAgICAgICAvPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3NOYW1lPXtgY3VzdG9tLXRpbWVsaW5lLXRodW1iJHtkcmFnZ2luZ0hhbmRsZSA9PT0gJ2VuZCcgPyAnIGlzLWRyYWdnaW5nJyA6ICcnfWB9XG4gICAgICAgICAgc3R5bGU9e3sgbGVmdDogYCR7ZW5kUG9zICogMTAwfSVgIH19XG4gICAgICAgICAgb25Qb2ludGVyRG93bj17aGFuZGxlUG9pbnRlckRvd24oJ2VuZCcpfVxuICAgICAgICAgIG9uS2V5RG93bj17bWFrZUtleURvd25IYW5kbGVyKCdlbmQnKX1cbiAgICAgICAgICB0YWJJbmRleD17MH1cbiAgICAgICAgICByb2xlPVwic2xpZGVyXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiV2luZG93IGVuZFwiXG4gICAgICAgICAgYXJpYS12YWx1ZW1pbj17MH1cbiAgICAgICAgICBhcmlhLXZhbHVlbWF4PXsxfVxuICAgICAgICAgIGFyaWEtdmFsdWVub3c9e2VuZFBvc31cbiAgICAgICAgICBhcmlhLXZhbHVldGV4dD17ZW5kLnRvTG9jYWxlRGF0ZVN0cmluZygpfVxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG4iLCJpbXBvcnQgeyBSZWFjdCB9IGZyb20gJ2ppbXUtY29yZSc7XG5pbXBvcnQgeyBwb3NpdGlvblRvRGF0ZSwgZGF0ZVRvUG9zaXRpb24sIHNuYXBUb05lYXJlc3RTdG9wLCBnZXRTdG9wTGFiZWxzIH0gZnJvbSAnLi9tYXBwaW5nJztcblxuY29uc3QgeyB1c2VSZWYsIHVzZUNhbGxiYWNrLCB1c2VTdGF0ZSwgdXNlTWVtbyB9ID0gUmVhY3Q7XG5cbmNvbnN0IE1BWF9USUNLX0xBQkVMUyA9IDY7XG5cbmludGVyZmFjZSBTY3J1YmJlclByb3BzIHtcbiAgZXh0ZW50OiBbRGF0ZSwgRGF0ZV07XG4gIHN0b3BzOiBEYXRlW107XG4gIHJldmVyc2U6IGJvb2xlYW47XG4gIGN1cnJlbnREYXRlOiBEYXRlO1xuICBvbkNoYW5nZTogKGRhdGU6IERhdGUpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNjcnViYmVyKHByb3BzOiBTY3J1YmJlclByb3BzKSB7XG4gIGNvbnN0IHsgZXh0ZW50LCBzdG9wcywgcmV2ZXJzZSwgY3VycmVudERhdGUsIG9uQ2hhbmdlIH0gPSBwcm9wcztcbiAgY29uc3QgdHJhY2tSZWYgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KG51bGwpO1xuICBjb25zdCBbZHJhZ2dpbmcsIHNldERyYWdnaW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcblxuICBjb25zdCB0aHVtYlBvcyA9IGRhdGVUb1Bvc2l0aW9uKGN1cnJlbnREYXRlLCBleHRlbnQsIHJldmVyc2UpO1xuICAvLyBQcm9ncmVzcyBmaWxsIHJ1bnMgZnJvbSB0aGUgb2xkZXN0IGVuZCBvZiB0aGUgdHJhY2sgdG8gdGhlIHRodW1iLlxuICBjb25zdCBvcmlnaW5Qb3MgPSBkYXRlVG9Qb3NpdGlvbihleHRlbnRbMF0sIGV4dGVudCwgcmV2ZXJzZSk7XG4gIGNvbnN0IGZpbGxGcm9tID0gTWF0aC5taW4ob3JpZ2luUG9zLCB0aHVtYlBvcyk7XG4gIGNvbnN0IGZpbGxXaWR0aCA9IE1hdGguYWJzKHRodW1iUG9zIC0gb3JpZ2luUG9zKTtcblxuICBjb25zdCB1cGRhdGVGcm9tQ2xpZW50WCA9IHVzZUNhbGxiYWNrKChjbGllbnRYOiBudW1iZXIpID0+IHtcbiAgICBpZiAoIXRyYWNrUmVmLmN1cnJlbnQpIHJldHVybjtcbiAgICBjb25zdCByZWN0ID0gdHJhY2tSZWYuY3VycmVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCByYXcgPSByZWN0LndpZHRoID09PSAwID8gMCA6IChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGg7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHJhdykpO1xuICAgIGNvbnN0IHNuYXBwZWQgPSBzbmFwVG9OZWFyZXN0U3RvcChjbGFtcGVkLCBzdG9wcywgZXh0ZW50LCByZXZlcnNlKTtcbiAgICBvbkNoYW5nZShwb3NpdGlvblRvRGF0ZShzbmFwcGVkLCBleHRlbnQsIHJldmVyc2UpKTtcbiAgfSwgW2V4dGVudCwgc3RvcHMsIHJldmVyc2UsIG9uQ2hhbmdlXSk7XG5cbiAgY29uc3QgaGFuZGxlUG9pbnRlckRvd24gPSAoZTogUmVhY3QuUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgLy8gVGhpcyBwcmV2ZW50cyB0ZXh0IGhpZ2hsaWdodGluZyB3aGVuIGRyYWdnaW5nIHRoZSBzY3J1YmJlclxuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAoZS50YXJnZXQgYXMgRWxlbWVudCkuc2V0UG9pbnRlckNhcHR1cmUoZS5wb2ludGVySWQpO1xuICAgIHNldERyYWdnaW5nKHRydWUpO1xuICAgIHVwZGF0ZUZyb21DbGllbnRYKGUuY2xpZW50WCk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUG9pbnRlck1vdmUgPSAoZTogUmVhY3QuUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgaWYgKCFkcmFnZ2luZykgcmV0dXJuO1xuICAgIHVwZGF0ZUZyb21DbGllbnRYKGUuY2xpZW50WCk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUG9pbnRlclVwID0gKCkgPT4gc2V0RHJhZ2dpbmcoZmFsc2UpO1xuXG4gIGNvbnN0IGhhbmRsZUtleURvd24gPSAoZTogUmVhY3QuS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgIGlmICghc3RvcHMubGVuZ3RoKSByZXR1cm47XG4gICAgaWYgKGUua2V5ID09PSAnSG9tZScpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIG9uQ2hhbmdlKHN0b3BzWzBdKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUua2V5ID09PSAnRW5kJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgb25DaGFuZ2Uoc3RvcHNbc3RvcHMubGVuZ3RoIC0gMV0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBsZXQgZGVsdGEgPSAwO1xuICAgIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUua2V5ID09PSAnQXJyb3dVcCcpIGRlbHRhID0gcmV2ZXJzZSA/IC0xIDogMTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5rZXkgPT09ICdBcnJvd0Rvd24nKSBkZWx0YSA9IHJldmVyc2UgPyAxIDogLTE7XG4gICAgZWxzZSByZXR1cm47XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGNvbnN0IGlkeCA9IHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBjdXJyZW50RGF0ZS5nZXRUaW1lKCkpO1xuICAgIGNvbnN0IG5leHRJZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBpZHggKyBkZWx0YSkpO1xuICAgIG9uQ2hhbmdlKHN0b3BzW25leHRJZHhdKTtcbiAgfTtcblxuICBjb25zdCB0aWNrcyA9IHVzZU1lbW8oKCkgPT4ge1xuICAgIGNvbnN0IGxhYmVscyA9IGdldFN0b3BMYWJlbHMoc3RvcHMsIE1BWF9USUNLX0xBQkVMUyk7XG4gICAgcmV0dXJuIHN0b3BzLm1hcCgocywgaSkgPT4ge1xuICAgICAgY29uc3QgbGVmdCA9IGAke2RhdGVUb1Bvc2l0aW9uKHMsIGV4dGVudCwgcmV2ZXJzZSkgKiAxMDB9JWA7XG4gICAgICByZXR1cm4gKFxuICAgICAgICA8ZGl2IGtleT17aX0gY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2stZ3JvdXBcIiBzdHlsZT17eyBsZWZ0IH19PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2tcIiAvPlxuICAgICAgICAgIHtsYWJlbHMuaGFzKGkpICYmIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2stbGFiZWxcIj57bGFiZWxzLmdldChpKX08L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICk7XG4gICAgfSk7XG4gIH0sIFtzdG9wcywgZXh0ZW50LCByZXZlcnNlXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10cmFjay13cmFwXCI+XG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzTmFtZT17YGN1c3RvbS10aW1lbGluZS10cmFjayR7ZHJhZ2dpbmcgPyAnIGlzLWRyYWdnaW5nJyA6ICcnfWB9XG4gICAgICAgIHJlZj17dHJhY2tSZWZ9XG4gICAgICAgIG9uUG9pbnRlckRvd249e2hhbmRsZVBvaW50ZXJEb3dufVxuICAgICAgICBvblBvaW50ZXJNb3ZlPXtoYW5kbGVQb2ludGVyTW92ZX1cbiAgICAgICAgb25Qb2ludGVyVXA9e2hhbmRsZVBvaW50ZXJVcH1cbiAgICAgICAgb25Qb2ludGVyQ2FuY2VsPXtoYW5kbGVQb2ludGVyVXB9XG4gICAgICAgIG9uS2V5RG93bj17aGFuZGxlS2V5RG93bn1cbiAgICAgICAgdGFiSW5kZXg9ezB9XG4gICAgICAgIHJvbGU9XCJzbGlkZXJcIlxuICAgICAgICBhcmlhLXZhbHVlbWluPXswfVxuICAgICAgICBhcmlhLXZhbHVlbWF4PXsxfVxuICAgICAgICBhcmlhLXZhbHVlbm93PXt0aHVtYlBvc31cbiAgICAgICAgYXJpYS12YWx1ZXRleHQ9e2N1cnJlbnREYXRlLnRvTG9jYWxlRGF0ZVN0cmluZygpfVxuICAgICAgPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1yYWlsXCIgLz5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1wcm9ncmVzc1wiXG4gICAgICAgICAgc3R5bGU9e3sgbGVmdDogYCR7ZmlsbEZyb20gKiAxMDB9JWAsIHdpZHRoOiBgJHtmaWxsV2lkdGggKiAxMDB9JWAgfX1cbiAgICAgICAgLz5cbiAgICAgICAge3RpY2tzfVxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3NOYW1lPXtgY3VzdG9tLXRpbWVsaW5lLXRodW1iJHtkcmFnZ2luZyA/ICcgaXMtZHJhZ2dpbmcnIDogJyd9YH1cbiAgICAgICAgICBzdHlsZT17eyBsZWZ0OiBgJHt0aHVtYlBvcyAqIDEwMH0lYCB9fVxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG4iLCJpbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJqaW11LWNvcmVcIjtcblxuY29uc3QgeyB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlU3RhdGUgfSA9IFJlYWN0O1xuXG4vLyBEZWJvdW5jZWQgbWVhbnMgdGhlIHZhbHVlIHdpbGwgb25seSB1cGRhdGUgYWZ0ZXIgYSBzcGVjaWZpZWQgZGVsYXksIHByZXZlbnRpbmcgcmFwaWQgY2hhbmdlcyBmcm9tIHRyaWdnZXJpbmcgaW1tZWRpYXRlIHVwZGF0ZXNcbmV4cG9ydCBmdW5jdGlvbiB1c2VEZWJvdW5jZWRWYWx1ZTxUPih2YWx1ZTogVCwgZGVsYXlNczogbnVtYmVyKTogVCB7XG4gIGNvbnN0IFtkZWJvdW5jZWQsIHNldERlYm91bmNlZF0gPSB1c2VTdGF0ZSh2YWx1ZSk7XG4gIGNvbnN0IHdhc05pbCA9IHVzZVJlZih0cnVlKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGlzTmlsID0gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZDtcbiAgICAvLyBBcHBseSB0aGUgZmlyc3Qgbm9uLW51bGwgdmFsdWUgaW1tZWRpYXRlbHkuXG4gICAgaWYgKHdhc05pbC5jdXJyZW50ICYmICFpc05pbCkge1xuICAgICAgd2FzTmlsLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgIHNldERlYm91bmNlZCh2YWx1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHdhc05pbC5jdXJyZW50ID0gaXNOaWw7XG4gICAgY29uc3QgaGFuZGxlID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gc2V0RGVib3VuY2VkKHZhbHVlKSwgZGVsYXlNcyk7XG4gICAgcmV0dXJuICgpID0+IHdpbmRvdy5jbGVhclRpbWVvdXQoaGFuZGxlKTtcbiAgfSwgW3ZhbHVlLCBkZWxheU1zXSk7XG5cbiAgcmV0dXJuIGRlYm91bmNlZDtcbn1cbiIsImltcG9ydCB7IFJlYWN0IH0gZnJvbSAnamltdS1jb3JlJztcbmltcG9ydCB7IGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMgfSBmcm9tICdqaW11LWFyY2dpcyc7XG5pbXBvcnQgdHlwZSB7IEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnO1xuXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VSZWYsIHVzZUVmZmVjdCB9ID0gUmVhY3Q7XG5cbi8vIEFwcGxpZXMgYSB3aGVyZSBjbGF1c2UgY2xpZW50LXNpZGUgdG8gdGhlIG1hcCdzIExheWVyVmlldyBmb3IgaW5zdGFudCBmZWVkYmFjazsgbm8tb3Agd2l0aG91dCBhIG1hcC5cbmV4cG9ydCBmdW5jdGlvbiB1c2VMYXllckZpbHRlcihqaW11TWFwVmlldzogSmltdU1hcFZpZXcgfCBudWxsLCBsYXllcjogYW55LCB3aGVyZTogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICBjb25zdCBbbGF5ZXJWaWV3LCBzZXRMYXllclZpZXddID0gdXNlU3RhdGU8YW55PihudWxsKTtcbiAgY29uc3QgW0ZlYXR1cmVGaWx0ZXJDdG9yLCBzZXRGZWF0dXJlRmlsdGVyQ3Rvcl0gPSB1c2VTdGF0ZTxhbnk+KG51bGwpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICAgIHNldExheWVyVmlldyhudWxsKTtcbiAgICBpZiAoIWppbXVNYXBWaWV3Py52aWV3IHx8ICFsYXllcikgcmV0dXJuIHVuZGVmaW5lZDtcblxuICAgIGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMoWydlc3JpL3ZpZXdzL2xheWVycy9zdXBwb3J0L0ZlYXR1cmVGaWx0ZXInXSlcbiAgICAgIC50aGVuKChbRmVhdHVyZUZpbHRlcl0pID0+IHtcbiAgICAgICAgaWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuICAgICAgICBzZXRGZWF0dXJlRmlsdGVyQ3RvcigoKSA9PiBGZWF0dXJlRmlsdGVyKTtcbiAgICAgICAgcmV0dXJuIGppbXVNYXBWaWV3LnZpZXcud2hlbkxheWVyVmlldyhsYXllcik7XG4gICAgICB9KVxuICAgICAgLnRoZW4oKHZpZXc6IGFueSkgPT4ge1xuICAgICAgICBpZiAoY2FuY2VsbGVkIHx8ICF2aWV3KSByZXR1cm47XG4gICAgICAgIHNldExheWVyVmlldyh2aWV3KTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2goKCkgPT4ge1xuICAgICAgICAvLyBObyBMYXllclZpZXcgYXZhaWxhYmxlIC0gdGhlIGRhdGEgc291cmNlIGZpbHRlciBzdGlsbCBhcHBsaWVzLlxuICAgICAgfSk7XG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY2FuY2VsbGVkID0gdHJ1ZTtcbiAgICB9O1xuICB9LCBbamltdU1hcFZpZXcsIGxheWVyXSk7XG5cbiAgLy8gQ2xlYXIgdGhlIGZpbHRlciBvbiB1bm1vdW50IC8gbGF5ZXIgY2hhbmdlLlxuICBjb25zdCBsYXllclZpZXdSZWYgPSB1c2VSZWY8YW55PihudWxsKTtcbiAgbGF5ZXJWaWV3UmVmLmN1cnJlbnQgPSBsYXllclZpZXc7XG4gIHVzZUVmZmVjdCgoKSA9PiAoKSA9PiB7XG4gICAgaWYgKGxheWVyVmlld1JlZi5jdXJyZW50KSBsYXllclZpZXdSZWYuY3VycmVudC5maWx0ZXIgPSBudWxsO1xuICB9LCBbbGF5ZXJWaWV3XSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWxheWVyVmlldyB8fCAhRmVhdHVyZUZpbHRlckN0b3IpIHJldHVybjtcbiAgICBsYXllclZpZXcuZmlsdGVyID0gd2hlcmUgPyBuZXcgRmVhdHVyZUZpbHRlckN0b3IoeyB3aGVyZSB9KSA6IG51bGw7XG4gIH0sIFtsYXllclZpZXcsIEZlYXR1cmVGaWx0ZXJDdG9yLCB3aGVyZV0pO1xufVxuIiwiaW1wb3J0IHsgUmVhY3QgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHR5cGUgeyBGZWF0dXJlTGF5ZXJEYXRhU291cmNlIH0gZnJvbSAnamltdS1jb3JlJztcbmltcG9ydCB7IGFkZFN0ZXAgfSBmcm9tICcuL21hcHBpbmcnO1xuXG5jb25zdCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSA9IFJlYWN0O1xuXG5leHBvcnQgaW50ZXJmYWNlIFRpbWVFeHRlbnRSZXN1bHQge1xuICBleHRlbnQ6IFtEYXRlLCBEYXRlXSB8IG51bGw7XG4gIHN0b3BzOiBEYXRlW107XG4gIGxvYWRpbmc6IGJvb2xlYW47XG4gIGVycm9yOiBzdHJpbmcgfCBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlVGltZUV4dGVudChcbiAgZHM6IEZlYXR1cmVMYXllckRhdGFTb3VyY2UgfCB1bmRlZmluZWQsXG4gIHRpbWVGaWVsZDogc3RyaW5nLFxuICBncmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInXG4pOiBUaW1lRXh0ZW50UmVzdWx0IHtcbiAgY29uc3QgW3N0YXRlLCBzZXRTdGF0ZV0gPSB1c2VTdGF0ZTxUaW1lRXh0ZW50UmVzdWx0Pih7XG4gICAgZXh0ZW50OiBudWxsLFxuICAgIHN0b3BzOiBbXSxcbiAgICBsb2FkaW5nOiB0cnVlLFxuICAgIGVycm9yOiBudWxsXG4gIH0pO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFkcyB8fCAhdGltZUZpZWxkKSByZXR1cm47XG4gICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICAgIHNldFN0YXRlKHMgPT4gKHsgLi4ucywgbG9hZGluZzogdHJ1ZSwgZXJyb3I6IG51bGwgfSkpO1xuXG4gICAgKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGRzLnF1ZXJ5KHtcbiAgICAgICAgICBvdXRTdGF0aXN0aWNzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIG9uU3RhdGlzdGljRmllbGQ6IHRpbWVGaWVsZCxcbiAgICAgICAgICAgICAgc3RhdGlzdGljVHlwZTogJ21pbicsXG4gICAgICAgICAgICAgIG91dFN0YXRpc3RpY0ZpZWxkTmFtZTogJ21pbkRhdGUnXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBvblN0YXRpc3RpY0ZpZWxkOiB0aW1lRmllbGQsXG4gICAgICAgICAgICAgIHN0YXRpc3RpY1R5cGU6ICdtYXgnLFxuICAgICAgICAgICAgICBvdXRTdGF0aXN0aWNGaWVsZE5hbWU6ICdtYXhEYXRlJ1xuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSBhcyBhbnkpO1xuXG4gICAgICAgIGNvbnN0IHJlY29yZCA9IHJlc3VsdD8ucmVjb3Jkcz8uWzBdPy5nZXREYXRhKCk7XG4gICAgICAgIGlmICghcmVjb3JkIHx8IGNhbmNlbGxlZCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IG1pbiA9IG5ldyBEYXRlKHJlY29yZC5taW5EYXRlKTtcbiAgICAgICAgY29uc3QgbWF4ID0gbmV3IERhdGUocmVjb3JkLm1heERhdGUpO1xuXG4gICAgICAgIGlmIChpc05hTihtaW4uZ2V0VGltZSgpKSB8fCBpc05hTihtYXguZ2V0VGltZSgpKSkge1xuICAgICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBudWxsLCBzdG9wczogW10sIGxvYWRpbmc6IGZhbHNlLCBlcnJvcjogJ05vIHZhbGlkIGRhdGVzIGZvdW5kIGluIHRoZSBzZWxlY3RlZCB0aW1lIGZpZWxkLicgfSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChtaW4uZ2V0VGltZSgpID4gbWF4LmdldFRpbWUoKSkge1xuICAgICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBudWxsLCBzdG9wczogW10sIGxvYWRpbmc6IGZhbHNlLCBlcnJvcjogJ1RoZSBzZWxlY3RlZCBmaWVsZCByZXR1cm5lZCBhbiBpbnZhbGlkIGRhdGUgcmFuZ2UgKG1pbiBpcyBhZnRlciBtYXgpLicgfSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3RvcHMgPSBidWlsZFN0b3BzKG1pbiwgbWF4LCBncmFudWxhcml0eSk7XG4gICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBbbWluLCBzdG9wc1tzdG9wcy5sZW5ndGggLSAxXV0sIHN0b3BzLCBsb2FkaW5nOiBmYWxzZSwgZXJyb3I6IG51bGwgfSk7XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgaWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuICAgICAgICBzZXRTdGF0ZSh7IGV4dGVudDogbnVsbCwgc3RvcHM6IFtdLCBsb2FkaW5nOiBmYWxzZSwgZXJyb3I6IGVycj8ubWVzc2FnZSA/PyAnRmFpbGVkIHRvIGxvYWQgdGltZSBleHRlbnQuJyB9KTtcbiAgICAgIH1cbiAgICB9KSgpO1xuXG4gICAgcmV0dXJuICgpID0+IHsgY2FuY2VsbGVkID0gdHJ1ZTsgfTtcbiAgfSwgW2RzLCB0aW1lRmllbGQsIGdyYW51bGFyaXR5XSk7XG5cbiAgcmV0dXJuIHN0YXRlO1xufVxuXG5mdW5jdGlvbiBidWlsZFN0b3BzKG1pbjogRGF0ZSwgbWF4OiBEYXRlLCBncmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInKTogRGF0ZVtdIHtcbiAgY29uc3Qgc3RvcHM6IERhdGVbXSA9IFtdO1xuICBsZXQgY3Vyc29yID0gbmV3IERhdGUobWluKTtcblxuICB3aGlsZSAoY3Vyc29yIDw9IG1heCkge1xuICAgIHN0b3BzLnB1c2goY3Vyc29yKTtcbiAgICBjdXJzb3IgPSBhZGRTdGVwKGN1cnNvciwgZ3JhbnVsYXJpdHkpO1xuICB9XG4gIC8vIFRoZSBmaW5hbCByZWd1bGFyIHN0b3AgYWxyZWFkeSBjb3ZlcnMgdGhlIGxhdGVzdCByZWNvcmQgd2hlbiBib3RoIGZhbGwgb24gdGhlIHNhbWUgZGF5LlxuICBjb25zdCBsYXN0U3RvcCA9IHN0b3BzW3N0b3BzLmxlbmd0aCAtIDFdO1xuICBpZiAobGFzdFN0b3AudG9EYXRlU3RyaW5nKCkgIT09IG1heC50b0RhdGVTdHJpbmcoKSkgc3RvcHMucHVzaChtYXgpO1xuICByZXR1cm4gc3RvcHM7XG59XG4iLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHRpZDogbW9kdWxlSWQsXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSAobW9kdWxlKSA9PiB7XG5cdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuXHRcdCgpID0+IChtb2R1bGVbJ2RlZmF1bHQnXSkgOlxuXHRcdCgpID0+IChtb2R1bGUpO1xuXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCB7IGE6IGdldHRlciB9KTtcblx0cmV0dXJuIGdldHRlcjtcbn07IiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5uYyA9IHVuZGVmaW5lZDsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXHJcbi8vIEB0cy1pZ25vcmVcclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCB7IFJlYWN0LCBBbGxXaWRnZXRQcm9wcywgRGF0YVNvdXJjZUNvbXBvbmVudCB9IGZyb20gJ2ppbXUtY29yZSc7XG5pbXBvcnQgdHlwZSB7IEZlYXR1cmVMYXllckRhdGFTb3VyY2UgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHsgSmltdU1hcFZpZXdDb21wb25lbnQgfSBmcm9tICdqaW11LWFyY2dpcyc7XG5pbXBvcnQgdHlwZSB7IEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnO1xuaW1wb3J0IHsgdXNlVGltZUV4dGVudCB9IGZyb20gJy4vdXNlLXRpbWUtZXh0ZW50JztcbmltcG9ydCB7IHVzZURlYm91bmNlZFZhbHVlIH0gZnJvbSAnLi91c2UtZGVib3VuY2VkLXZhbHVlJztcbmltcG9ydCB7IHVzZUxheWVyRmlsdGVyIH0gZnJvbSAnLi91c2UtbGF5ZXItZmlsdGVyJztcbmltcG9ydCB7IG5lYXJlc3RTdG9wIH0gZnJvbSAnLi9tYXBwaW5nJztcbmltcG9ydCBTY3J1YmJlciBmcm9tICcuL3NjcnViYmVyJztcbmltcG9ydCBSYW5nZVNjcnViYmVyIGZyb20gJy4vcmFuZ2Utc2NydWJiZXInO1xuaW1wb3J0IHsgYXBwbHlGaWx0ZXIsIGJ1aWxkQ3Vyc29yV2hlcmUsIGJ1aWxkV2luZG93V2hlcmUgfSBmcm9tICcuL2ZpbHRlcnMnO1xuaW1wb3J0IHsgQ29uZmlnLCBERUZBVUxUX0hPUklaT05UQUxfUEFERElORywgREVGQVVMVF9WRVJUSUNBTF9QQURESU5HIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCAnLi9zdHlsZS5jc3MnO1xuXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlQ2FsbGJhY2sgfSA9IFJlYWN0O1xuXG4vLyBEZWJvdW5jZSBmb3IgZGF0YSBzb3VyY2UgcXVlcmllczsgbXVzdCBzdGF5IGJlbG93IHRoZSAxMDBtcyBtaW5pbXVtIHBsYXliYWNrIHN0ZXAuXG5jb25zdCBGSUxURVJfREVCT1VOQ0VfTVMgPSA4MDtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gV2lkZ2V0KHByb3BzOiBBbGxXaWRnZXRQcm9wczxDb25maWc+KSB7XG4gIGNvbnN0IGNvbmZpZyA9IHByb3BzLmNvbmZpZztcbiAgY29uc3QgdXNlRGF0YVNvdXJjZSA9IHByb3BzLnVzZURhdGFTb3VyY2VzPy5bMF07XG4gIGNvbnN0IG1hcFdpZGdldElkID0gcHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5bMF07XG4gIGNvbnN0IFtqaW11TWFwVmlldywgc2V0SmltdU1hcFZpZXddID0gdXNlU3RhdGU8SmltdU1hcFZpZXcgfCBudWxsPihudWxsKTtcblxuICBjb25zdCBvbkFjdGl2ZVZpZXdDaGFuZ2UgPSB1c2VDYWxsYmFjaygodmlldzogSmltdU1hcFZpZXcpID0+IHtcbiAgICBzZXRKaW11TWFwVmlldyh2aWV3ID8/IG51bGwpO1xuICB9LCBbXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2XG4gICAgICBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtZnJhbWVcIlxuICAgICAgc3R5bGU9e3tcbiAgICAgICAgd2lkdGg6IGNvbmZpZy53aWR0aCB8fCAnMTAwJScsXG4gICAgICAgIGhlaWdodDogY29uZmlnLmhlaWdodCB8fCAnMTAwJScsXG4gICAgICAgIHBhZGRpbmdJbmxpbmU6IGNvbmZpZy5ob3Jpem9udGFsUGFkZGluZyA/PyBERUZBVUxUX0hPUklaT05UQUxfUEFERElORyxcbiAgICAgICAgcGFkZGluZ0Jsb2NrOiBjb25maWcudmVydGljYWxQYWRkaW5nID8/IERFRkFVTFRfVkVSVElDQUxfUEFERElOR1xuICAgICAgfX1cbiAgICA+XG4gICAgICB7LyogT3B0aW9uYWwgbWFwLCB1c2VkIGZvciBpbnN0YW50IGNsaWVudC1zaWRlIExheWVyVmlldyBmaWx0ZXJpbmcuICovfVxuICAgICAge3VzZURhdGFTb3VyY2UgJiYgbWFwV2lkZ2V0SWQgJiYgKFxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdub25lJyB9fT5cbiAgICAgICAgICA8SmltdU1hcFZpZXdDb21wb25lbnQgdXNlTWFwV2lkZ2V0SWQ9e21hcFdpZGdldElkfSBvbkFjdGl2ZVZpZXdDaGFuZ2U9e29uQWN0aXZlVmlld0NoYW5nZX0gLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgICAge3VzZURhdGFTb3VyY2UgPyAoXG4gICAgICAgIDxEYXRhU291cmNlQ29tcG9uZW50IHVzZURhdGFTb3VyY2U9e3VzZURhdGFTb3VyY2V9IHdpZGdldElkPXtwcm9wcy5pZH0+XG4gICAgICAgICAgeyhkcykgPT4gKFxuICAgICAgICAgICAgPFRpbWVsaW5lQm9keVxuICAgICAgICAgICAgICBkcz17ZHMgYXMgRmVhdHVyZUxheWVyRGF0YVNvdXJjZX1cbiAgICAgICAgICAgICAgY29uZmlnPXtjb25maWd9XG4gICAgICAgICAgICAgIHdpZGdldElkPXtwcm9wcy5pZH1cbiAgICAgICAgICAgICAgamltdU1hcFZpZXc9e21hcFdpZGdldElkID8gamltdU1hcFZpZXcgOiBudWxsfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICApfVxuICAgICAgICA8L0RhdGFTb3VyY2VDb21wb25lbnQ+XG4gICAgICApIDogPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtc3RhdHVzXCI+U2VsZWN0IGEgZGF0YSBzb3VyY2UgaW4gdGhlIHdpZGdldCBzZXR0aW5ncy48L2Rpdj59XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmludGVyZmFjZSBUaW1lbGluZUJvZHlQcm9wcyB7XG4gIGRzOiBGZWF0dXJlTGF5ZXJEYXRhU291cmNlO1xuICBjb25maWc6IENvbmZpZztcbiAgd2lkZ2V0SWQ6IHN0cmluZztcbiAgamltdU1hcFZpZXc6IEppbXVNYXBWaWV3IHwgbnVsbDtcbn1cblxuZnVuY3Rpb24gVGltZWxpbmVCb2R5KHByb3BzOiBUaW1lbGluZUJvZHlQcm9wcykge1xuICBjb25zdCB7IGRzLCBjb25maWcsIHdpZGdldElkLCBqaW11TWFwVmlldyB9ID0gcHJvcHM7XG4gIGNvbnN0IGZpbHRlck1vZGUgPSBjb25maWcuZmlsdGVyTW9kZSA/PyAnd2luZG93JztcbiAgY29uc3QgaXNXaW5kb3cgPSBmaWx0ZXJNb2RlID09PSAnd2luZG93JztcbiAgY29uc3QgeyBleHRlbnQsIHN0b3BzLCBsb2FkaW5nLCBlcnJvciB9ID0gdXNlVGltZUV4dGVudChkcywgY29uZmlnLnRpbWVGaWVsZCwgY29uZmlnLnN0b3BHcmFudWxhcml0eSk7XG5cbiAgLy8gQm90aCBkZWNsYXJlZCB1bmNvbmRpdGlvbmFsbHkgdG8ga2VlcCBob29rIG9yZGVyIHN0YWJsZS5cbiAgY29uc3QgW2N1cnNvckRhdGUsIHNldEN1cnNvckRhdGVdID0gdXNlU3RhdGU8RGF0ZSB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbd2luZG93UmFuZ2UsIHNldFdpbmRvd1JhbmdlXSA9IHVzZVN0YXRlPFtEYXRlLCBEYXRlXSB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbcGxheWluZywgc2V0UGxheWluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIC8vIFJ1bnRpbWUgbG9vcCB0b2dnbGUsIHNlZWRlZCBmcm9tIGNvbmZpZy5cbiAgY29uc3QgW2xvb3AsIHNldExvb3BdID0gdXNlU3RhdGUoY29uZmlnLmxvb3ApO1xuICAvLyBSdW50aW1lIGZpbHRlciB0b2dnbGU7IHRoZSB0aW1lbGluZSBzdGF5cyB1c2FibGUgd2hpbGUgb2ZmLlxuICBjb25zdCBbZmlsdGVyRW5hYmxlZCwgc2V0RmlsdGVyRW5hYmxlZF0gPSB1c2VTdGF0ZShjb25maWcuZmlsdGVyRW5hYmxlZCA/PyB0cnVlKTtcbiAgY29uc3QgaW50ZXJ2YWxSZWYgPSB1c2VSZWY8bnVtYmVyIHwgbnVsbD4obnVsbCk7XG5cbiAgLy8gT25seSB0aGUgZGF0YSBzb3VyY2UgZmlsdGVyIHJlYWRzIHRoZSBkZWJvdW5jZWQgdmFsdWVzLlxuICBjb25zdCBkZWJvdW5jZWRDdXJzb3JEYXRlID0gdXNlRGVib3VuY2VkVmFsdWUoY3Vyc29yRGF0ZSwgRklMVEVSX0RFQk9VTkNFX01TKTtcbiAgY29uc3QgZGVib3VuY2VkV2luZG93UmFuZ2UgPSB1c2VEZWJvdW5jZWRWYWx1ZSh3aW5kb3dSYW5nZSwgRklMVEVSX0RFQk9VTkNFX01TKTtcblxuICAvLyBSZXN0b3JlIHRoZSBjb25maWd1cmVkIHN0YXJ0IGFuZCBpdHMgYWRqYWNlbnQgc3RvcCBmb3Igd2luZG93IG1vZGUuXG4gIGNvbnN0IHJlc2V0VGltZWxpbmUgPSB1c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgaWYgKCFleHRlbnQgfHwgIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuXG4gICAgbGV0IGFuY2hvcjogRGF0ZTtcbiAgICBpZiAoY29uZmlnLnN0YXJ0UG9zaXRpb24gPT09ICduZXdlc3QnKSB7XG4gICAgICBhbmNob3IgPSBleHRlbnRbMV07XG4gICAgfSBlbHNlIGlmIChjb25maWcuc3RhcnRQb3NpdGlvbiA9PT0gJ2N1c3RvbScgJiYgY29uZmlnLmN1c3RvbVN0YXJ0RGF0ZSkge1xuICAgICAgY29uc3QgY3VzdG9tID0gbmV3IERhdGUoY29uZmlnLmN1c3RvbVN0YXJ0RGF0ZSk7XG4gICAgICBhbmNob3IgPSBpc05hTihjdXN0b20uZ2V0VGltZSgpKSA/IGV4dGVudFswXSA6IG5lYXJlc3RTdG9wKGN1c3RvbSwgc3RvcHMpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhbmNob3IgPSBleHRlbnRbMF07XG4gICAgfVxuICAgIHNldFBsYXlpbmcoZmFsc2UpO1xuICAgIHNldEN1cnNvckRhdGUoYW5jaG9yKTtcblxuICAgIGNvbnN0IGFuY2hvcklkeCA9IE1hdGgubWF4KDAsIHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBhbmNob3IuZ2V0VGltZSgpKSk7XG4gICAgaWYgKGNvbmZpZy5zdGFydFBvc2l0aW9uID09PSAnbmV3ZXN0Jykge1xuICAgICAgY29uc3QgZW5kSWR4ID0gYW5jaG9ySWR4O1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBNYXRoLm1heCgwLCBlbmRJZHggLSAxKTtcbiAgICAgIHNldFdpbmRvd1JhbmdlKFtzdG9wc1tzdGFydElkeF0sIHN0b3BzW2VuZElkeF1dKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBhbmNob3JJZHg7XG4gICAgICBjb25zdCBlbmRJZHggPSBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBzdGFydElkeCArIDEpO1xuICAgICAgc2V0V2luZG93UmFuZ2UoW3N0b3BzW3N0YXJ0SWR4XSwgc3RvcHNbZW5kSWR4XV0pO1xuICAgIH1cbiAgfSwgW2V4dGVudCwgc3RvcHMsIGNvbmZpZy5zdGFydFBvc2l0aW9uLCBjb25maWcuY3VzdG9tU3RhcnREYXRlXSk7XG5cbiAgdXNlRWZmZWN0KHJlc2V0VGltZWxpbmUsIFtyZXNldFRpbWVsaW5lXSk7XG5cbiAgY29uc3QgZ2V0V2hlcmUgPSAoZGF0ZTogRGF0ZSB8IG51bGwsIHJhbmdlOiBbRGF0ZSwgRGF0ZV0gfCBudWxsKTogc3RyaW5nIHwgbnVsbCA9PiB7XG4gICAgY29uc3QgeyB0aW1lRmllbGQsIHN0b3BHcmFudWxhcml0eSB9ID0gY29uZmlnO1xuICAgIGlmICghdGltZUZpZWxkIHx8ICFmaWx0ZXJFbmFibGVkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoaXNXaW5kb3cpIHtcbiAgICAgIHJldHVybiByYW5nZSA/IGJ1aWxkV2luZG93V2hlcmUodGltZUZpZWxkLCByYW5nZVswXSwgcmFuZ2VbMV0sIHN0b3BHcmFudWxhcml0eSkgOiBudWxsO1xuICAgIH1cbiAgICBpZiAoIWRhdGUpIHJldHVybiBudWxsO1xuICAgIGlmIChmaWx0ZXJNb2RlID09PSAnY3VtdWxhdGl2ZScpIHtcbiAgICAgIHJldHVybiBleHRlbnQgPyBidWlsZFdpbmRvd1doZXJlKHRpbWVGaWVsZCwgZXh0ZW50WzBdLCBkYXRlLCBzdG9wR3JhbnVsYXJpdHkpIDogbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIGJ1aWxkQ3Vyc29yV2hlcmUodGltZUZpZWxkLCBkYXRlLCBzdG9wR3JhbnVsYXJpdHkpO1xuICB9O1xuXG4gIGNvbnN0IGRlYm91bmNlZFdoZXJlID0gZ2V0V2hlcmUoZGVib3VuY2VkQ3Vyc29yRGF0ZSwgZGVib3VuY2VkV2luZG93UmFuZ2UpO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghZHMgfHwgIWNvbmZpZy50aW1lRmllbGQpIHJldHVybjtcbiAgICBjb25zdCB3aGVyZSA9IGZpbHRlckVuYWJsZWQgPyBkZWJvdW5jZWRXaGVyZSA6ICcxPTEnO1xuICAgIGlmICh3aGVyZSAhPT0gbnVsbCkgYXBwbHlGaWx0ZXIoZHMsIHdoZXJlLCB3aWRnZXRJZCk7XG4gIH0sIFtkZWJvdW5jZWRXaGVyZSwgZHMsIGNvbmZpZy50aW1lRmllbGQsIGZpbHRlckVuYWJsZWQsIHdpZGdldElkXSk7XG5cbiAgLy8gQXBwbHkgdGhlIHNhbWUgZmlsdGVyIGluc3RhbnRseSB0byB0aGUgbWFwJ3MgTGF5ZXJWaWV3LlxuICBjb25zdCBsaXZlV2hlcmUgPSBnZXRXaGVyZShjdXJzb3JEYXRlLCB3aW5kb3dSYW5nZSk7XG4gIHVzZUxheWVyRmlsdGVyKGppbXVNYXBWaWV3LCAoZHMgYXMgYW55KT8ubGF5ZXIsIGxpdmVXaGVyZSk7XG5cbiAgLy8gUGxheWJhY2sgbW92ZXMgZm9yd2FyZCBpbiB0aW1lIHJlZ2FyZGxlc3Mgb2YgYHJldmVyc2VgOyB3aW5kb3cgbW9kZSBrZWVwcyBpdHMgZ2FwLlxuICBjb25zdCBzdGVwRm9yd2FyZCA9IHVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICBpZiAoIWlzV2luZG93KSB7XG4gICAgICBzZXRDdXJzb3JEYXRlKHByZXZEYXRlID0+IHtcbiAgICAgICAgaWYgKCFwcmV2RGF0ZSB8fCAhc3RvcHMubGVuZ3RoKSByZXR1cm4gcHJldkRhdGU7XG4gICAgICAgIGNvbnN0IGlkeCA9IHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBwcmV2RGF0ZS5nZXRUaW1lKCkpO1xuICAgICAgICBjb25zdCBuZXh0SWR4ID0gaWR4ICsgMTtcbiAgICAgICAgaWYgKG5leHRJZHggPj0gc3RvcHMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKGxvb3ApIHJldHVybiBzdG9wc1swXTtcbiAgICAgICAgICBzZXRQbGF5aW5nKGZhbHNlKTtcbiAgICAgICAgICByZXR1cm4gcHJldkRhdGU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHN0b3BzW25leHRJZHhdO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNldFdpbmRvd1JhbmdlKHByZXZSYW5nZSA9PiB7XG4gICAgICAgIGlmICghcHJldlJhbmdlIHx8ICFzdG9wcy5sZW5ndGgpIHJldHVybiBwcmV2UmFuZ2U7XG4gICAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IHByZXZSYW5nZVswXS5nZXRUaW1lKCkpO1xuICAgICAgICBjb25zdCBlbmRJZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gcHJldlJhbmdlWzFdLmdldFRpbWUoKSk7XG4gICAgICAgIGNvbnN0IGdhcCA9IGVuZElkeCAtIHN0YXJ0SWR4O1xuICAgICAgICBjb25zdCBuZXh0RW5kSWR4ID0gZW5kSWR4ICsgMTtcbiAgICAgICAgaWYgKG5leHRFbmRJZHggPj0gc3RvcHMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKGxvb3ApIHJldHVybiBbc3RvcHNbMF0sIHN0b3BzW01hdGgubWluKGdhcCwgc3RvcHMubGVuZ3RoIC0gMSldXTtcbiAgICAgICAgICBzZXRQbGF5aW5nKGZhbHNlKTtcbiAgICAgICAgICByZXR1cm4gcHJldlJhbmdlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBbc3RvcHNbc3RhcnRJZHggKyAxXSwgc3RvcHNbbmV4dEVuZElkeF1dO1xuICAgICAgfSk7XG4gICAgfVxuICB9LCBbaXNXaW5kb3csIHN0b3BzLCBsb29wXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzdGVwTXMgPSBNYXRoLm1heCgxMDAsIChjb25maWcucGxheWJhY2tTcGVlZFNlY29uZHMgPz8gMSkgKiAxMDAwKTtcbiAgICBpZiAocGxheWluZykge1xuICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IHdpbmRvdy5zZXRJbnRlcnZhbChzdGVwRm9yd2FyZCwgc3RlcE1zKTtcbiAgICB9IGVsc2UgaWYgKGludGVydmFsUmVmLmN1cnJlbnQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKGludGVydmFsUmVmLmN1cnJlbnQpO1xuICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IG51bGw7XG4gICAgfVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAoaW50ZXJ2YWxSZWYuY3VycmVudCAhPT0gbnVsbCkge1xuICAgICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbChpbnRlcnZhbFJlZi5jdXJyZW50KTtcbiAgICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICB9XG4gICAgfTtcbiAgfSwgW3BsYXlpbmcsIHN0ZXBGb3J3YXJkLCBjb25maWcucGxheWJhY2tTcGVlZFNlY29uZHNdKTtcblxuICAvLyBQcmV2L25leHQgYnV0dG9uczsgcGF1c2VzIHBsYXliYWNrIGFuZCBrZWVwcyB0aGUgd2luZG93IGdhcCBmaXhlZC5cbiAgY29uc3Qgc3RlcEJ5ID0gKGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuICAgIHNldFBsYXlpbmcoZmFsc2UpO1xuICAgIGlmICghaXNXaW5kb3cpIHtcbiAgICAgIGlmICghY3Vyc29yRGF0ZSkgcmV0dXJuO1xuICAgICAgY29uc3QgaWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IGN1cnNvckRhdGUuZ2V0VGltZSgpKTtcbiAgICAgIGNvbnN0IG5leHRJZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBpZHggKyBkZWx0YSkpO1xuICAgICAgc2V0Q3Vyc29yRGF0ZShzdG9wc1tuZXh0SWR4XSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICghd2luZG93UmFuZ2UpIHJldHVybjtcbiAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IHdpbmRvd1JhbmdlWzBdLmdldFRpbWUoKSk7XG4gICAgICBjb25zdCBlbmRJZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gd2luZG93UmFuZ2VbMV0uZ2V0VGltZSgpKTtcbiAgICAgIGNvbnN0IGdhcCA9IGVuZElkeCAtIHN0YXJ0SWR4O1xuICAgICAgbGV0IG5leHRTdGFydElkeCA9IHN0YXJ0SWR4ICsgZGVsdGE7XG4gICAgICBsZXQgbmV4dEVuZElkeCA9IGVuZElkeCArIGRlbHRhO1xuICAgICAgaWYgKG5leHRTdGFydElkeCA8IDApIHtcbiAgICAgICAgbmV4dFN0YXJ0SWR4ID0gMDtcbiAgICAgICAgbmV4dEVuZElkeCA9IE1hdGgubWluKHN0b3BzLmxlbmd0aCAtIDEsIGdhcCk7XG4gICAgICB9XG4gICAgICBpZiAobmV4dEVuZElkeCA+IHN0b3BzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgbmV4dEVuZElkeCA9IHN0b3BzLmxlbmd0aCAtIDE7XG4gICAgICAgIG5leHRTdGFydElkeCA9IE1hdGgubWF4KDAsIG5leHRFbmRJZHggLSBnYXApO1xuICAgICAgfVxuICAgICAgc2V0V2luZG93UmFuZ2UoW3N0b3BzW25leHRTdGFydElkeF0sIHN0b3BzW25leHRFbmRJZHhdXSk7XG4gICAgfVxuICB9O1xuXG4gIGlmICghY29uZmlnLnRpbWVGaWVsZCkge1xuICAgIHJldHVybiA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1zdGF0dXNcIj5DaG9vc2UgYSBkYXRlIGZpZWxkIGluIHRoZSB3aWRnZXQgc2V0dGluZ3MuPC9kaXY+O1xuICB9XG4gIGlmIChlcnJvcikge1xuICAgIHJldHVybiA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1zdGF0dXMgZXJyb3JcIj57ZXJyb3J9PC9kaXY+O1xuICB9XG4gIGlmIChsb2FkaW5nIHx8ICFleHRlbnQgfHwgKGlzV2luZG93ID8gIXdpbmRvd1JhbmdlIDogIWN1cnNvckRhdGUpKSB7XG4gICAgcmV0dXJuIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXN0YXR1c1wiPkxvYWRpbmcgdGltZWxpbmXigKY8L2Rpdj47XG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXdpZGdldFwiPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtZGF0ZVwiPlxuICAgICAgICB7aXNXaW5kb3dcbiAgICAgICAgICA/IEFycmF5LmZyb20obmV3IFNldCh3aW5kb3dSYW5nZS5tYXAoZGF0ZSA9PiBkYXRlLnRvTG9jYWxlRGF0ZVN0cmluZygpKSkpLmpvaW4oJyDigJMgJylcbiAgICAgICAgICA6IGN1cnNvckRhdGUudG9Mb2NhbGVEYXRlU3RyaW5nKCl9XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRvb2xiYXJcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiVGltZWxpbmUgY29udHJvbHNcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtY29udHJvbC1ncm91cCBjdXN0b20tdGltZWxpbmUtcGxheWJhY2tcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiUGxheWJhY2tcIj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtYnRuXCIgYXJpYS1sYWJlbD1cIlN0ZXAgdG8gcHJldmlvdXMgc3RvcFwiIG9uQ2xpY2s9eygpID0+IHN0ZXBCeSgtMSl9PlxuICAgICAgICAgICAgPFN0ZXBJY29uIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtYnRuIGN1c3RvbS10aW1lbGluZS1idG4tcGxheVwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPXtwbGF5aW5nID8gJ1BhdXNlJyA6ICdQbGF5J31cbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldFBsYXlpbmcocCA9PiAhcCl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAge3BsYXlpbmcgPyA8UGF1c2VJY29uIC8+IDogPFBsYXlJY29uIC8+fVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1idG5cIiBhcmlhLWxhYmVsPVwiU3RlcCB0byBuZXh0IHN0b3BcIiBvbkNsaWNrPXsoKSA9PiBzdGVwQnkoMSl9PlxuICAgICAgICAgICAgPFN0ZXBJY29uIGZsaXAgLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLWNvbnRyb2wtZ3JvdXBcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiVGltZWxpbmUgb3B0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY2xhc3NOYW1lPXtgY3VzdG9tLXRpbWVsaW5lLWJ0biBjdXN0b20tdGltZWxpbmUtYnRuLWxvb3Ake2xvb3AgPyAnIGlzLWFjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkxvb3AgcGxheWJhY2tcIlxuICAgICAgICAgICAgYXJpYS1wcmVzc2VkPXtsb29wfVxuICAgICAgICAgICAgdGl0bGU9XCJMb29wIHBsYXliYWNrXCJcbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldExvb3AoZW5hYmxlZCA9PiAhZW5hYmxlZCl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPExvb3BJY29uIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9e2BjdXN0b20tdGltZWxpbmUtYnRuJHtmaWx0ZXJFbmFibGVkID8gJyBpcy1hY3RpdmUnIDogJyd9YH1cbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJBY3RpdmF0ZSB0aW1lbGluZSBmaWx0ZXJcIlxuICAgICAgICAgICAgYXJpYS1wcmVzc2VkPXtmaWx0ZXJFbmFibGVkfVxuICAgICAgICAgICAgdGl0bGU9e2ZpbHRlckVuYWJsZWQgPyAnVHVybiBvZmYgdGltZWxpbmUgZmlsdGVyaW5nJyA6ICdUdXJuIG9uIHRpbWVsaW5lIGZpbHRlcmluZyd9XG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRGaWx0ZXJFbmFibGVkKGVuYWJsZWQgPT4gIWVuYWJsZWQpfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxDbG9ja0ljb24gLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1idG5cIlxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIlJlc3RhcnQgdGltZWxpbmVcIlxuICAgICAgICAgICAgdGl0bGU9XCJSZXN0YXJ0IHRpbWVsaW5lXCJcbiAgICAgICAgICAgIG9uQ2xpY2s9e3Jlc2V0VGltZWxpbmV9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPFJlc2V0SWNvbiAvPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgeyFpc1dpbmRvdyA/IChcbiAgICAgICAgPFNjcnViYmVyXG4gICAgICAgICAgZXh0ZW50PXtleHRlbnR9XG4gICAgICAgICAgc3RvcHM9e3N0b3BzfVxuICAgICAgICAgIHJldmVyc2U9e2NvbmZpZy5yZXZlcnNlfVxuICAgICAgICAgIGN1cnJlbnREYXRlPXtjdXJzb3JEYXRlfVxuICAgICAgICAgIG9uQ2hhbmdlPXsoZCkgPT4geyBzZXRQbGF5aW5nKGZhbHNlKTsgc2V0Q3Vyc29yRGF0ZShkKTsgfX1cbiAgICAgICAgLz5cbiAgICAgICkgOiAoXG4gICAgICAgIDxSYW5nZVNjcnViYmVyXG4gICAgICAgICAgZXh0ZW50PXtleHRlbnR9XG4gICAgICAgICAgc3RvcHM9e3N0b3BzfVxuICAgICAgICAgIHJldmVyc2U9e2NvbmZpZy5yZXZlcnNlfVxuICAgICAgICAgIHN0YXJ0PXt3aW5kb3dSYW5nZVswXX1cbiAgICAgICAgICBlbmQ9e3dpbmRvd1JhbmdlWzFdfVxuICAgICAgICAgIG9uQ2hhbmdlPXsocywgZSkgPT4geyBzZXRQbGF5aW5nKGZhbHNlKTsgc2V0V2luZG93UmFuZ2UoW3MsIGVdKTsgfX1cbiAgICAgICAgLz5cbiAgICAgICl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIFBsYXlJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAxNCAxNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPHBhdGggZD1cIk0zIDEuNSBMMTIgNyBMMyAxMi41IFpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gUGF1c2VJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAxNCAxNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPHJlY3QgeD1cIjIuNVwiIHk9XCIxLjVcIiB3aWR0aD1cIjMuMlwiIGhlaWdodD1cIjExXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIC8+XG4gICAgICA8cmVjdCB4PVwiOC4zXCIgeT1cIjEuNVwiIHdpZHRoPVwiMy4yXCIgaGVpZ2h0PVwiMTFcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuLy8gXCJTa2lwIHByZXZpb3VzXCIgZ2x5cGg7IG1pcnJvcmVkIHdpdGggYGZsaXBgIGZvciBcInNraXAgbmV4dFwiLlxuZnVuY3Rpb24gU3RlcEljb24ocHJvcHM6IHsgZmxpcD86IGJvb2xlYW4gfSkge1xuICByZXR1cm4gKFxuICAgIDxzdmdcbiAgICAgIHdpZHRoPVwiMTRcIlxuICAgICAgaGVpZ2h0PVwiMTRcIlxuICAgICAgdmlld0JveD1cIjAgMCAxNCAxNFwiXG4gICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgc3R5bGU9e3Byb3BzLmZsaXAgPyB7IHRyYW5zZm9ybTogJ3NjYWxlWCgtMSknIH0gOiB1bmRlZmluZWR9XG4gICAgPlxuICAgICAgPHBhdGggZD1cIk0xMC41IDEuNSBMMyA3IEwxMC41IDEyLjUgWlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiAvPlxuICAgICAgPHJlY3QgeD1cIjEuNVwiIHk9XCIxLjVcIiB3aWR0aD1cIjEuNlwiIGhlaWdodD1cIjExXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbmZ1bmN0aW9uIENsb2NrSWNvbigpIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxNFwiIHZpZXdCb3g9XCIwIDAgMTQgMTRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZVdpZHRoPVwiMS4zXCI+XG4gICAgICA8Y2lyY2xlIGN4PVwiN1wiIGN5PVwiN1wiIHI9XCI1LjVcIiAvPlxuICAgICAgPHBhdGggZD1cIk03IDMuNyBWNyBMOS40IDguNFwiIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuXG5mdW5jdGlvbiBSZXNldEljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2ZyB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTRcIiB2aWV3Qm94PVwiMCAwIDE0IDE0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2VXaWR0aD1cIjEuM1wiPlxuICAgICAgPHBhdGggZD1cIk0yIDYgQTUgNSAwIDEgMSAyLjggMTAgTTIgMi41IFY2IEg1LjVcIiBzdHJva2VMaW5lY2FwPVwicm91bmRcIiBzdHJva2VMaW5lam9pbj1cInJvdW5kXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gTG9vcEljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2ZyB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTRcIiB2aWV3Qm94PVwiMCAwIDE0IDE0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwiTTIgNi41IEE1IDUgMCAwIDEgMTEuNSA0IE0xMS41IDQgVjEuMiBNMTEuNSA0IEg4LjdcbiAgICAgICAgICAgTTEyIDcuNSBBNSA1IDAgMCAxIDIuNSAxMCBNMi41IDEwIFYxMi44IE0yLjUgMTAgSDUuM1wiXG4gICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjNcIlxuICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9