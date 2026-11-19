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
/* harmony export */   nearestStop: () => (/* binding */ nearestStop),
/* harmony export */   pickLabeledStopIndices: () => (/* binding */ pickLabeledStopIndices),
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
        const labeledIndices = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.pickLabeledStopIndices)(stops.length, MAX_TICK_LABELS);
        return stops.map((s, i) => {
            const left = `${(0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(s, extent, reverse) * 100}%`;
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, className: "custom-timeline-tick-group", style: { left } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick" }),
                labeledIndices.has(i) && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick-label" }, s.toLocaleDateString()))));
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
        const labeledIndices = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.pickLabeledStopIndices)(stops.length, MAX_TICK_LABELS);
        return stops.map((s, i) => {
            const left = `${(0,_mapping__WEBPACK_IMPORTED_MODULE_1__.dateToPosition)(s, extent, reverse) * 100}%`;
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, className: "custom-timeline-tick-group", style: { left } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick" }),
                labeledIndices.has(i) && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "custom-timeline-tick-label" }, s.toLocaleDateString()))));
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
                setState({ extent: [min, max], stops, loading: false, error: null });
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
    var _a;
    const stops = [];
    let cursor = new Date(min);
    while (cursor <= max) {
        stops.push(cursor);
        cursor = (0,_mapping__WEBPACK_IMPORTED_MODULE_1__.addStep)(cursor, granularity);
    }
    // ensure the max is always represented even if it doesn't land on a boundary
    if (((_a = stops[stops.length - 1]) === null || _a === void 0 ? void 0 : _a.getTime()) !== max.getTime())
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
            ? windowRange.map(date => date.toLocaleDateString()).join(' – ')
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ3NIO0FBQ2pCO0FBQ3JHLDhCQUE4QixtRkFBMkIsQ0FBQyw0RkFBcUM7QUFDL0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsQ0FBQyxPQUFPLHNJQUFzSSxXQUFXLE1BQU0sV0FBVyxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxVQUFVLFVBQVUsTUFBTSxLQUFLLFVBQVUsVUFBVSxXQUFXLFdBQVcsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLFdBQVcsTUFBTSxLQUFLLFdBQVcsVUFBVSxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsV0FBVyxVQUFVLE1BQU0sTUFBTSxXQUFXLFdBQVcsTUFBTSxLQUFLLFVBQVUsV0FBVyxVQUFVLE1BQU0sS0FBSyxVQUFVLFdBQVcsV0FBVyxVQUFVLFVBQVUsV0FBVyxVQUFVLFdBQVcsV0FBVyxVQUFVLFdBQVcsTUFBTSxLQUFLLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsV0FBVyxXQUFXLFVBQVUsTUFBTSxLQUFLLFdBQVcsV0FBVyxNQUFNLEtBQUssV0FBVyxNQUFNLEtBQUssV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVBQVUsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVBQVUsVUFBVSxNQUFNLEtBQUssV0FBVyxXQUFXLFdBQVcsTUFBTSxLQUFLLFdBQVcsVUFBVSxVQUFVLFVBQVUsVUFBVSxXQUFXLFdBQVcsV0FBVyxXQUFXLE1BQU0sS0FBSyxXQUFXLFVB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RUFBTSxDQUFDLEVBQUMsb0JBQW9CLEVBQUMsYUFBYSxFQUFDLE9BQU8sRUFBQyxjQUFjLEVBQUMsT0FBTyxHQUFHLENBQ3hFLENBQ1AsQ0FBQztBQUNKLENBQUM7QUFFRCxTQUFTLFNBQVM7SUFDaEIsT0FBTyxDQUNMLG9FQUFLLEtBQUssRUFBQyxJQUFJLEVBQUMsTUFBTSxFQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsV0FBVyxpQkFBYSxNQUFNLEVBQUMsSUFBSSxFQUFDLE1BQU0sRUFBQyxNQUFNLEVBQUMsY0FBYyxFQUFDLFdBQVcsRUFBQyxLQUFLO1FBQ3BILHFFQUFNLENBQUMsRUFBQyx1Q0FBdUMsRUFBQyxhQUFhLEVBQUMsT0FBTyxFQUFDLGNBQWMsRUFBQyxPQUFPLEdBQUcsQ0FDM0YsQ0FDUCxDQUFDO0FBQ0osQ0FBQztBQUVELFNBQVMsUUFBUTtJQUNmLE9BQU8sQ0FDTCxvRUFBSyxLQUFLLEVBQUMsSUFBSSxFQUFDLE1BQU0sRUFBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLFdBQVcsaUJBQWEsTUFBTTtRQUNoRSxxRUFDRSxDQUFDLEVBQUMscUhBQ3NELEVBQ3hELElBQUksRUFBQyxNQUFNLEVBQ1gsTUFBTSxFQUFDLGNBQWMsRUFDckIsV0FBVyxFQUFDLEtBQUssRUFDakIsYUFBYSxFQUFDLE9BQU8sRUFDckIsY0FBYyxFQUFDLE9BQU8sR0FDdEIsQ0FDRSxDQUNQLENBQUM7QUFDSixDQUFDO0FBRU8sU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL3N0eWxlLmNzcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS9zdHlsZS5jc3M/YjJkMyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5qZWN0U3R5bGVzSW50b1N0eWxlVGFnLmpzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qcyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlVGFnVHJhbnNmb3JtLmpzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL2NvbmZpZy50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL2ZpbHRlcnMudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS9tYXBwaW5nLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvcmFuZ2Utc2NydWJiZXIudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvc2NydWJiZXIudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvdXNlLWRlYm91bmNlZC12YWx1ZS50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvY3VzdG9tLXRpbWVsaW5lL3NyYy9ydW50aW1lL3VzZS1sYXllci1maWx0ZXIudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS91c2UtdGltZS1leHRlbnQudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWFyY2dpc1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9jb21wYXQgZ2V0IGRlZmF1bHQgZXhwb3J0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9ub25jZSIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2N1c3RvbS10aW1lbGluZS9zcmMvcnVudGltZS93aWRnZXQudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEltcG9ydHNcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fIGZyb20gXCIuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyBmcm9tIFwiLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qc1wiO1xudmFyIF9fX0NTU19MT0FERVJfRVhQT1JUX19fID0gX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fKF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18pO1xuLy8gTW9kdWxlXG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5wdXNoKFttb2R1bGUuaWQsIGAvKiBTdHlsZWQgYWZ0ZXIgRXNyaSdzIFRpbWVTbGlkZXIgd2lkZ2V0LiAqL1xuLyogQ29sb3JzIGNvbWUgZnJvbSB0aGUgRXhwZXJpZW5jZSBCdWlsZGVyIHRoZW1lIHNvIHRoZSB3aWRnZXQgZm9sbG93cyBsaWdodC9kYXJrIGFwcCB0aGVtZXMgKi9cbi5jdXN0b20tdGltZWxpbmUtd2lkZ2V0LFxuLmN1c3RvbS10aW1lbGluZS1zdGF0dXMge1xuICAtLWN0LWJnOiB2YXIoLS1zeXMtY29sb3Itc3VyZmFjZS1wYXBlciwgI2ZmZmZmZik7XG4gIC0tY3QtdGV4dDogdmFyKC0tc3lzLWNvbG9yLXN1cmZhY2UtcGFwZXItdGV4dCwgIzMyMzIzMik7XG4gIC0tY3QtaGludDogdmFyKC0tc3lzLWNvbG9yLXN1cmZhY2UtcGFwZXItaGludCwgIzhhOGE4YSk7XG4gIC0tY3QtcmFpbDogY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXRleHQpIDU1JSwgdHJhbnNwYXJlbnQpO1xuICAtLWN0LXRpY2s6IHZhcigtLXN5cy1jb2xvci1kaXZpZGVyLWlucHV0LCAjYjNiM2IzKTtcbiAgLS1jdC1ob3ZlcjogdmFyKC0tc3lzLWNvbG9yLWFjdGlvbi1ob3ZlciwgI2YwZjBmMCk7XG4gIC0tY3QtcHJpbWFyeTogdmFyKC0tc3lzLWNvbG9yLXByaW1hcnktbWFpbiwgIzAwNzljMSk7XG4gIC0tY3QtcHJpbWFyeS1kYXJrOiB2YXIoLS1zeXMtY29sb3ItcHJpbWFyeS1kYXJrLCAjMDA1ZTk2KTtcbiAgLS1jdC1wcmltYXJ5LXRleHQ6IHZhcigtLXN5cy1jb2xvci1wcmltYXJ5LXRleHQsICNmZmZmZmYpO1xuICAtLWN0LWVycm9yOiB2YXIoLS1zeXMtY29sb3ItZXJyb3ItbWFpbiwgI2QzMmYyZik7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtZnJhbWUge1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIG92ZXJmbG93OiBhdXRvO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXdpZGdldCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYWxpZ24tY29udGVudDogZmxleC1zdGFydDtcbiAgZ2FwOiA4cHggMTZweDtcbiAgbWluLWhlaWdodDogMTAwJTtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIC13ZWJraXQtdXNlci1zZWxlY3Q6IG5vbmU7XG4gIHVzZXItc2VsZWN0OiBub25lO1xuICBjb2xvcjogdmFyKC0tY3QtdGV4dCk7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtZGF0ZSB7XG4gIGZsZXgtYmFzaXM6IDEwMCU7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10b29sYmFyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBhbGlnbi1pdGVtczogc3RyZXRjaDtcbiAgZ2FwOiA4cHggMTJweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10b29sYmFyLFxuLmN1c3RvbS10aW1lbGluZS1wbGF5YmFjayB7XG4gIHBhZGRpbmctaW5saW5lLWVuZDogMTJweDtcbiAgYm9yZGVyLWlubGluZS1lbmQ6IDFweCBzb2xpZCB2YXIoLS1jdC10aWNrKTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1jb250cm9sLWdyb3VwIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAycHg7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtYnRuIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHdpZHRoOiAzMHB4O1xuICBoZWlnaHQ6IDMwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgYm9yZGVyOiBub25lO1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgY29sb3I6IHZhcigtLWN0LWhpbnQpO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgMC4xNXMgZWFzZSwgY29sb3IgMC4xNXMgZWFzZTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG46aG92ZXIge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1ob3Zlcik7XG4gIGNvbG9yOiB2YXIoLS1jdC10ZXh0KTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG46Zm9jdXMtdmlzaWJsZSB7XG4gIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcbiAgb3V0bGluZS1vZmZzZXQ6IDFweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG4tcGxheSB7XG4gIHdpZHRoOiAzNHB4O1xuICBoZWlnaHQ6IDM0cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnkpO1xuICBjb2xvcjogdmFyKC0tY3QtcHJpbWFyeS10ZXh0KTtcbiAgbWFyZ2luOiAwIDJweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG4tcGxheTpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXByaW1hcnktZGFyayk7XG4gIGNvbG9yOiB2YXIoLS1jdC1wcmltYXJ5LXRleHQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi1sb29wIHtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi5pcy1hY3RpdmUge1xuICBjb2xvcjogdmFyKC0tY3QtcHJpbWFyeSk7XG4gIGJhY2tncm91bmQ6IGNvbG9yLW1peChpbiBzcmdiLCB2YXIoLS1jdC1wcmltYXJ5KSAxNCUsIHRyYW5zcGFyZW50KTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1idG4uaXMtYWN0aXZlOmhvdmVyIHtcbiAgYmFja2dyb3VuZDogY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXByaW1hcnkpIDIyJSwgdHJhbnNwYXJlbnQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRyYWNrLXdyYXAge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGZsZXg6IDEgMSAyODBweDtcbiAgbWluLXdpZHRoOiAwO1xuICBwYWRkaW5nLXRvcDogMThweDtcbiAgcGFkZGluZy1ib3R0b206IDE4cHg7XG4gIC8qIFJlc2VydmUgc3BhY2UgZm9yIGNlbnRlcmVkIGRhdGUgbGFiZWxzIGF0IGJvdGggZW5kcyBvZiB0aGUgcmFpbC4gKi9cbiAgcGFkZGluZy1pbmxpbmU6IDQwcHg7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdHJhY2sge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGhlaWdodDogMjBweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRyYWNrOmZvY3VzLXZpc2libGUge1xuICBvdXRsaW5lOiAycHggc29saWQgdmFyKC0tY3QtcHJpbWFyeSk7XG4gIG91dGxpbmUtb2Zmc2V0OiA0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1yYWlsIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGhlaWdodDogMnB4O1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXJhaWwpO1xuICBib3JkZXItcmFkaXVzOiA5OTlweDtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtcHJvZ3Jlc3Mge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBoZWlnaHQ6IDJweDtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1wcmltYXJ5KTtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRpY2stZ3JvdXAge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogMDtcbiAgYm90dG9tOiAwO1xuICB3aWR0aDogMDtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10aWNrIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgbGVmdDogMDtcbiAgd2lkdGg6IDJweDtcbiAgaGVpZ2h0OiA4cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXRpY2spO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5jdXN0b20tdGltZWxpbmUtdGljay1sYWJlbCB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiBjYWxjKDUwJSArIDEwcHgpO1xuICBsZWZ0OiAwO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTUwJSk7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgY29sb3I6IHZhcigtLWN0LWhpbnQpO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10aHVtYiB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA1MCU7XG4gIHdpZHRoOiAxNnB4O1xuICBoZWlnaHQ6IDE2cHg7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtYmcpO1xuICBib3JkZXI6IDNweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcbiAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwgMCwgMCwgMC4zNSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xuICB0cmFuc2l0aW9uOiBib3gtc2hhZG93IDAuMTVzIGVhc2U7XG4gIGN1cnNvcjogZ3JhYjtcbn1cblxuLmN1c3RvbS10aW1lbGluZS10aHVtYjpmb2N1cy12aXNpYmxlIHtcbiAgb3V0bGluZTogMnB4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xuICBvdXRsaW5lLW9mZnNldDogM3B4O1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXRodW1iLmlzLWRyYWdnaW5nIHtcbiAgY3Vyc29yOiBncmFiYmluZztcbiAgYm94LXNoYWRvdzogMCAwIDAgNXB4IGNvbG9yLW1peChpbiBzcmdiLCB2YXIoLS1jdC1wcmltYXJ5KSAyMiUsIHRyYW5zcGFyZW50KTtcbn1cblxuLmN1c3RvbS10aW1lbGluZS1zdGF0dXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBoZWlnaHQ6IDEwMCU7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6IHZhcigtLWN0LWhpbnQpO1xufVxuXG4uY3VzdG9tLXRpbWVsaW5lLXN0YXR1cy5lcnJvciB7XG4gIGNvbG9yOiB2YXIoLS1jdC1lcnJvcik7XG59YCwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXCJ3ZWJwYWNrOi8vLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jdXN0b20tdGltZWxpbmUvc3JjL3J1bnRpbWUvc3R5bGUuY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBLDJDQUFBO0FBRUEsOEZBQUE7QUFDQTs7RUFFRSxnREFBQTtFQUNBLHVEQUFBO0VBQ0EsdURBQUE7RUFDQSw4REFBQTtFQUNBLGtEQUFBO0VBQ0Esa0RBQUE7RUFDQSxvREFBQTtFQUNBLHlEQUFBO0VBQ0EseURBQUE7RUFDQSxnREFBQTtBQUFGOztBQUdBO0VBQ0Usc0JBQUE7RUFDQSxlQUFBO0VBQ0EsY0FBQTtBQUFGOztBQUdBO0VBQ0UsYUFBQTtFQUNBLGVBQUE7RUFDQSxtQkFBQTtFQUNBLHlCQUFBO0VBQ0EsYUFBQTtFQUNBLGdCQUFBO0VBQ0Esb0JBQUE7RUFDQSx5QkFBQTtFQUNBLGlCQUFBO0VBQ0EscUJBQUE7QUFBRjs7QUFHQTtFQUNFLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBQUY7O0FBR0E7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLG9CQUFBO0VBQ0EsYUFBQTtBQUFGOztBQUdBOztFQUVFLHdCQUFBO0VBQ0EsMkNBQUE7QUFBRjs7QUFHQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7QUFBRjs7QUFHQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSx1QkFBQTtFQUNBLHFCQUFBO0VBQ0EsZUFBQTtFQUNBLG1EQUFBO0FBQUY7O0FBR0E7RUFDRSwyQkFBQTtFQUNBLHFCQUFBO0FBQUY7O0FBR0E7RUFDRSxvQ0FBQTtFQUNBLG1CQUFBO0FBQUY7O0FBR0E7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLDZCQUFBO0VBQ0EsNkJBQUE7RUFDQSxhQUFBO0FBQUY7O0FBR0E7RUFDRSxrQ0FBQTtFQUNBLDZCQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtBQUFGOztBQUdBO0VBQ0Usd0JBQUE7RUFDQSxrRUFBQTtBQUFGOztBQUdBO0VBQ0Usa0VBQUE7QUFBRjs7QUFHQTtFQUNFLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLG9CQUFBO0VBQ0EscUVBQUE7RUFDQSxvQkFBQTtBQUFGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxZQUFBO0VBQ0EsZUFBQTtBQUFGOztBQUdBO0VBQ0Usb0NBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxPQUFBO0VBQ0EsUUFBQTtFQUNBLFdBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esb0JBQUE7RUFDQSxvQkFBQTtBQUFGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLDJCQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQkFBQTtFQUNBLG9CQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxTQUFBO0VBQ0EsUUFBQTtBQUFGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsT0FBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0VBQ0EsMEJBQUE7RUFDQSxnQ0FBQTtFQUNBLG9CQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0EsT0FBQTtFQUNBLDJCQUFBO0VBQ0EsZUFBQTtFQUNBLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSxvQkFBQTtBQUFGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsbUNBQUE7RUFDQSx5Q0FBQTtFQUNBLGdDQUFBO0VBQ0EsaUNBQUE7RUFDQSxZQUFBO0FBQUY7O0FBR0E7RUFDRSxvQ0FBQTtFQUNBLG1CQUFBO0FBQUY7O0FBR0E7RUFDRSxnQkFBQTtFQUNBLDRFQUFBO0FBQUY7O0FBR0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0Esc0JBQUE7RUFDQSxlQUFBO0VBQ0EscUJBQUE7QUFBRjs7QUFHQTtFQUNFLHNCQUFBO0FBQUZcIixcInNvdXJjZXNDb250ZW50XCI6W1wiLyogU3R5bGVkIGFmdGVyIEVzcmkncyBUaW1lU2xpZGVyIHdpZGdldC4gKi9cXG5cXG4vKiBDb2xvcnMgY29tZSBmcm9tIHRoZSBFeHBlcmllbmNlIEJ1aWxkZXIgdGhlbWUgc28gdGhlIHdpZGdldCBmb2xsb3dzIGxpZ2h0L2RhcmsgYXBwIHRoZW1lcyAqL1xcbi5jdXN0b20tdGltZWxpbmUtd2lkZ2V0LFxcbi5jdXN0b20tdGltZWxpbmUtc3RhdHVzIHtcXG4gIC0tY3QtYmc6IHZhcigtLXN5cy1jb2xvci1zdXJmYWNlLXBhcGVyLCAjZmZmZmZmKTtcXG4gIC0tY3QtdGV4dDogdmFyKC0tc3lzLWNvbG9yLXN1cmZhY2UtcGFwZXItdGV4dCwgIzMyMzIzMik7XFxuICAtLWN0LWhpbnQ6IHZhcigtLXN5cy1jb2xvci1zdXJmYWNlLXBhcGVyLWhpbnQsICM4YThhOGEpO1xcbiAgLS1jdC1yYWlsOiBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtdGV4dCkgNTUlLCB0cmFuc3BhcmVudCk7XFxuICAtLWN0LXRpY2s6IHZhcigtLXN5cy1jb2xvci1kaXZpZGVyLWlucHV0LCAjYjNiM2IzKTtcXG4gIC0tY3QtaG92ZXI6IHZhcigtLXN5cy1jb2xvci1hY3Rpb24taG92ZXIsICNmMGYwZjApO1xcbiAgLS1jdC1wcmltYXJ5OiB2YXIoLS1zeXMtY29sb3ItcHJpbWFyeS1tYWluLCAjMDA3OWMxKTtcXG4gIC0tY3QtcHJpbWFyeS1kYXJrOiB2YXIoLS1zeXMtY29sb3ItcHJpbWFyeS1kYXJrLCAjMDA1ZTk2KTtcXG4gIC0tY3QtcHJpbWFyeS10ZXh0OiB2YXIoLS1zeXMtY29sb3ItcHJpbWFyeS10ZXh0LCAjZmZmZmZmKTtcXG4gIC0tY3QtZXJyb3I6IHZhcigtLXN5cy1jb2xvci1lcnJvci1tYWluLCAjZDMyZjJmKTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1mcmFtZSB7XFxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xcbiAgbWF4LXdpZHRoOiAxMDAlO1xcbiAgb3ZlcmZsb3c6IGF1dG87XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtd2lkZ2V0IHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBmbGV4LXdyYXA6IHdyYXA7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAgYWxpZ24tY29udGVudDogZmxleC1zdGFydDtcXG4gIGdhcDogOHB4IDE2cHg7XFxuICBtaW4taGVpZ2h0OiAxMDAlO1xcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XFxuICAtd2Via2l0LXVzZXItc2VsZWN0OiBub25lO1xcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XFxuICBjb2xvcjogdmFyKC0tY3QtdGV4dCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtZGF0ZSB7XFxuICBmbGV4LWJhc2lzOiAxMDAlO1xcbiAgZm9udC1zaXplOiAxM3B4O1xcbiAgZm9udC13ZWlnaHQ6IDYwMDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10b29sYmFyIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBmbGV4LXdyYXA6IHdyYXA7XFxuICBhbGlnbi1pdGVtczogc3RyZXRjaDtcXG4gIGdhcDogOHB4IDEycHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdG9vbGJhcixcXG4uY3VzdG9tLXRpbWVsaW5lLXBsYXliYWNrIHtcXG4gIHBhZGRpbmctaW5saW5lLWVuZDogMTJweDtcXG4gIGJvcmRlci1pbmxpbmUtZW5kOiAxcHggc29saWQgdmFyKC0tY3QtdGljayk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtY29udHJvbC1ncm91cCB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGdhcDogMnB4O1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0biB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcbiAgd2lkdGg6IDMwcHg7XFxuICBoZWlnaHQ6IDMwcHg7XFxuICBib3JkZXItcmFkaXVzOiA1MCU7XFxuICBib3JkZXI6IG5vbmU7XFxuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcXG4gIGNvbG9yOiB2YXIoLS1jdC1oaW50KTtcXG4gIGN1cnNvcjogcG9pbnRlcjtcXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgMC4xNXMgZWFzZSwgY29sb3IgMC4xNXMgZWFzZTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1idG46aG92ZXIge1xcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtaG92ZXIpO1xcbiAgY29sb3I6IHZhcigtLWN0LXRleHQpO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bjpmb2N1cy12aXNpYmxlIHtcXG4gIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcXG4gIG91dGxpbmUtb2Zmc2V0OiAxcHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuLXBsYXkge1xcbiAgd2lkdGg6IDM0cHg7XFxuICBoZWlnaHQ6IDM0cHg7XFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1wcmltYXJ5KTtcXG4gIGNvbG9yOiB2YXIoLS1jdC1wcmltYXJ5LXRleHQpO1xcbiAgbWFyZ2luOiAwIDJweDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1idG4tcGxheTpob3ZlciB7XFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1wcmltYXJ5LWRhcmspO1xcbiAgY29sb3I6IHZhcigtLWN0LXByaW1hcnktdGV4dCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtYnRuLWxvb3Age1xcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi5pcy1hY3RpdmUge1xcbiAgY29sb3I6IHZhcigtLWN0LXByaW1hcnkpO1xcbiAgYmFja2dyb3VuZDogY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXByaW1hcnkpIDE0JSwgdHJhbnNwYXJlbnQpO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLWJ0bi5pcy1hY3RpdmU6aG92ZXIge1xcbiAgYmFja2dyb3VuZDogY29sb3ItbWl4KGluIHNyZ2IsIHZhcigtLWN0LXByaW1hcnkpIDIyJSwgdHJhbnNwYXJlbnQpO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRyYWNrLXdyYXAge1xcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xcbiAgZmxleDogMSAxIDI4MHB4O1xcbiAgbWluLXdpZHRoOiAwO1xcbiAgcGFkZGluZy10b3A6IDE4cHg7XFxuICBwYWRkaW5nLWJvdHRvbTogMThweDtcXG4gIC8qIFJlc2VydmUgc3BhY2UgZm9yIGNlbnRlcmVkIGRhdGUgbGFiZWxzIGF0IGJvdGggZW5kcyBvZiB0aGUgcmFpbC4gKi9cXG4gIHBhZGRpbmctaW5saW5lOiA0MHB4O1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXRyYWNrIHtcXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcXG4gIGhlaWdodDogMjBweDtcXG4gIGN1cnNvcjogcG9pbnRlcjtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10cmFjazpmb2N1cy12aXNpYmxlIHtcXG4gIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcXG4gIG91dGxpbmUtb2Zmc2V0OiA0cHg7XFxuICBib3JkZXItcmFkaXVzOiA0cHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtcmFpbCB7XFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxuICB0b3A6IDUwJTtcXG4gIGxlZnQ6IDA7XFxuICByaWdodDogMDtcXG4gIGhlaWdodDogMnB4O1xcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xcbiAgYmFja2dyb3VuZDogdmFyKC0tY3QtcmFpbCk7XFxuICBib3JkZXItcmFkaXVzOiA5OTlweDtcXG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xcbn1cXG5cXG4uY3VzdG9tLXRpbWVsaW5lLXByb2dyZXNzIHtcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXG4gIHRvcDogNTAlO1xcbiAgaGVpZ2h0OiAycHg7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XFxuICBiYWNrZ3JvdW5kOiB2YXIoLS1jdC1wcmltYXJ5KTtcXG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdGljay1ncm91cCB7XFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XFxuICB0b3A6IDA7XFxuICBib3R0b206IDA7XFxuICB3aWR0aDogMDtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aWNrIHtcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXG4gIHRvcDogNTAlO1xcbiAgbGVmdDogMDtcXG4gIHdpZHRoOiAycHg7XFxuICBoZWlnaHQ6IDhweDtcXG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LXRpY2spO1xcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XFxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aWNrLWxhYmVsIHtcXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcXG4gIHRvcDogY2FsYyg1MCUgKyAxMHB4KTtcXG4gIGxlZnQ6IDA7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTUwJSk7XFxuICBmb250LXNpemU6IDEwcHg7XFxuICBjb2xvcjogdmFyKC0tY3QtaGludCk7XFxuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdGh1bWIge1xcbiAgcG9zaXRpb246IGFic29sdXRlO1xcbiAgdG9wOiA1MCU7XFxuICB3aWR0aDogMTZweDtcXG4gIGhlaWdodDogMTZweDtcXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcXG4gIGJhY2tncm91bmQ6IHZhcigtLWN0LWJnKTtcXG4gIGJvcmRlcjogM3B4IHNvbGlkIHZhcigtLWN0LXByaW1hcnkpO1xcbiAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwgMCwgMCwgMC4zNSk7XFxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcXG4gIHRyYW5zaXRpb246IGJveC1zaGFkb3cgMC4xNXMgZWFzZTtcXG4gIGN1cnNvcjogZ3JhYjtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS10aHVtYjpmb2N1cy12aXNpYmxlIHtcXG4gIG91dGxpbmU6IDJweCBzb2xpZCB2YXIoLS1jdC1wcmltYXJ5KTtcXG4gIG91dGxpbmUtb2Zmc2V0OiAzcHg7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtdGh1bWIuaXMtZHJhZ2dpbmcge1xcbiAgY3Vyc29yOiBncmFiYmluZztcXG4gIGJveC1zaGFkb3c6IDAgMCAwIDVweCBjb2xvci1taXgoaW4gc3JnYiwgdmFyKC0tY3QtcHJpbWFyeSkgMjIlLCB0cmFuc3BhcmVudCk7XFxufVxcblxcbi5jdXN0b20tdGltZWxpbmUtc3RhdHVzIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAgaGVpZ2h0OiAxMDAlO1xcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXG4gIGZvbnQtc2l6ZTogMTJweDtcXG4gIGNvbG9yOiB2YXIoLS1jdC1oaW50KTtcXG59XFxuXFxuLmN1c3RvbS10aW1lbGluZS1zdGF0dXMuZXJyb3Ige1xcbiAgY29sb3I6IHZhcigtLWN0LWVycm9yKTtcXG59XFxuXCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiIsIlwidXNlIHN0cmljdFwiO1xuXG4vKlxuICBNSVQgTGljZW5zZSBodHRwOi8vd3d3Lm9wZW5zb3VyY2Uub3JnL2xpY2Vuc2VzL21pdC1saWNlbnNlLnBocFxuICBBdXRob3IgVG9iaWFzIEtvcHBlcnMgQHNva3JhXG4qL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoY3NzV2l0aE1hcHBpbmdUb1N0cmluZykge1xuICB2YXIgbGlzdCA9IFtdO1xuXG4gIC8vIHJldHVybiB0aGUgbGlzdCBvZiBtb2R1bGVzIGFzIGNzcyBzdHJpbmdcbiAgbGlzdC50b1N0cmluZyA9IGZ1bmN0aW9uIHRvU3RyaW5nKCkge1xuICAgIHJldHVybiB0aGlzLm1hcChmdW5jdGlvbiAoaXRlbSkge1xuICAgICAgdmFyIGNvbnRlbnQgPSBcIlwiO1xuICAgICAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBpdGVtWzVdICE9PSBcInVuZGVmaW5lZFwiO1xuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKTtcbiAgICAgIH1cbiAgICAgIGlmIChuZWVkTGF5ZXIpIHtcbiAgICAgICAgY29udGVudCArPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgY29udGVudCArPSBjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKGl0ZW0pO1xuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzRdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICByZXR1cm4gY29udGVudDtcbiAgICB9KS5qb2luKFwiXCIpO1xuICB9O1xuXG4gIC8vIGltcG9ydCBhIGxpc3Qgb2YgbW9kdWxlcyBpbnRvIHRoZSBsaXN0XG4gIGxpc3QuaSA9IGZ1bmN0aW9uIGkobW9kdWxlcywgbWVkaWEsIGRlZHVwZSwgc3VwcG9ydHMsIGxheWVyKSB7XG4gICAgaWYgKHR5cGVvZiBtb2R1bGVzID09PSBcInN0cmluZ1wiKSB7XG4gICAgICBtb2R1bGVzID0gW1tudWxsLCBtb2R1bGVzLCB1bmRlZmluZWRdXTtcbiAgICB9XG4gICAgdmFyIGFscmVhZHlJbXBvcnRlZE1vZHVsZXMgPSB7fTtcbiAgICBpZiAoZGVkdXBlKSB7XG4gICAgICBmb3IgKHZhciBrID0gMDsgayA8IHRoaXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgdmFyIGlkID0gdGhpc1trXVswXTtcbiAgICAgICAgaWYgKGlkICE9IG51bGwpIHtcbiAgICAgICAgICBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzW2lkXSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yICh2YXIgX2sgPSAwOyBfayA8IG1vZHVsZXMubGVuZ3RoOyBfaysrKSB7XG4gICAgICB2YXIgaXRlbSA9IFtdLmNvbmNhdChtb2R1bGVzW19rXSk7XG4gICAgICBpZiAoZGVkdXBlICYmIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaXRlbVswXV0pIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGxheWVyICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgaXRlbVs1XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbGF5ZXJcIi5jb25jYXQoaXRlbVs1XS5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KGl0ZW1bNV0pIDogXCJcIiwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG1lZGlhKSB7XG4gICAgICAgIGlmICghaXRlbVsyXSkge1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbWVkaWEgXCIuY29uY2F0KGl0ZW1bMl0sIFwiIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzJdID0gbWVkaWE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChzdXBwb3J0cykge1xuICAgICAgICBpZiAoIWl0ZW1bNF0pIHtcbiAgICAgICAgICBpdGVtWzRdID0gXCJcIi5jb25jYXQoc3VwcG9ydHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs0XSA9IHN1cHBvcnRzO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBsaXN0LnB1c2goaXRlbSk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gbGlzdDtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0ZW0pIHtcbiAgdmFyIGNvbnRlbnQgPSBpdGVtWzFdO1xuICB2YXIgY3NzTWFwcGluZyA9IGl0ZW1bM107XG4gIGlmICghY3NzTWFwcGluZykge1xuICAgIHJldHVybiBjb250ZW50O1xuICB9XG4gIGlmICh0eXBlb2YgYnRvYSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgdmFyIGJhc2U2NCA9IGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KGNzc01hcHBpbmcpKSkpO1xuICAgIHZhciBkYXRhID0gXCJzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtjaGFyc2V0PXV0Zi04O2Jhc2U2NCxcIi5jb25jYXQoYmFzZTY0KTtcbiAgICB2YXIgc291cmNlTWFwcGluZyA9IFwiLyojIFwiLmNvbmNhdChkYXRhLCBcIiAqL1wiKTtcbiAgICByZXR1cm4gW2NvbnRlbnRdLmNvbmNhdChbc291cmNlTWFwcGluZ10pLmpvaW4oXCJcXG5cIik7XG4gIH1cbiAgcmV0dXJuIFtjb250ZW50XS5qb2luKFwiXFxuXCIpO1xufTsiLCJcbiAgICAgIGltcG9ydCBBUEkgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanNcIjtcbiAgICAgIGltcG9ydCBkb21BUEkgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydEZuIGZyb20gXCIhLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qc1wiO1xuICAgICAgaW1wb3J0IHNldEF0dHJpYnV0ZXMgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRTdHlsZUVsZW1lbnQgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanNcIjtcbiAgICAgIGltcG9ydCBzdHlsZVRhZ1RyYW5zZm9ybUZuIGZyb20gXCIhLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanNcIjtcbiAgICAgIGltcG9ydCBjb250ZW50LCAqIGFzIG5hbWVkRXhwb3J0IGZyb20gXCIhIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzNdLnVzZVsxXSEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvcmVzb2x2ZS11cmwtbG9hZGVyL2luZGV4LmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzNdLnVzZVsyXSEuLi8uLi8uLi8uLi8uLi9ub2RlX21vZHVsZXMvc2Fzcy1sb2FkZXIvZGlzdC9janMuanM/P3J1bGVTZXRbMV0ucnVsZXNbM10udXNlWzNdIS4vc3R5bGUuY3NzXCI7XG4gICAgICBcbiAgICAgIFxuXG52YXIgb3B0aW9ucyA9IHt9O1xuXG5vcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtID0gc3R5bGVUYWdUcmFuc2Zvcm1Gbjtcbm9wdGlvbnMuc2V0QXR0cmlidXRlcyA9IHNldEF0dHJpYnV0ZXM7XG5cbiAgICAgIG9wdGlvbnMuaW5zZXJ0ID0gaW5zZXJ0Rm4uYmluZChudWxsLCBcImhlYWRcIik7XG4gICAgXG5vcHRpb25zLmRvbUFQSSA9IGRvbUFQSTtcbm9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50ID0gaW5zZXJ0U3R5bGVFbGVtZW50O1xuXG52YXIgdXBkYXRlID0gQVBJKGNvbnRlbnQsIG9wdGlvbnMpO1xuXG5cblxuZXhwb3J0ICogZnJvbSBcIiEhLi4vLi4vLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanM/P3J1bGVTZXRbMV0ucnVsZXNbM10udXNlWzFdIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9yZXNvbHZlLXVybC1sb2FkZXIvaW5kZXguanM/P3J1bGVTZXRbMV0ucnVsZXNbM10udXNlWzJdIS4uLy4uLy4uLy4uLy4uL25vZGVfbW9kdWxlcy9zYXNzLWxvYWRlci9kaXN0L2Nqcy5qcz8/cnVsZVNldFsxXS5ydWxlc1szXS51c2VbM10hLi9zdHlsZS5jc3NcIjtcbiAgICAgICBleHBvcnQgZGVmYXVsdCBjb250ZW50ICYmIGNvbnRlbnQubG9jYWxzID8gY29udGVudC5sb2NhbHMgOiB1bmRlZmluZWQ7XG4iLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIHN0eWxlc0luRE9NID0gW107XG5mdW5jdGlvbiBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKSB7XG4gIHZhciByZXN1bHQgPSAtMTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHlsZXNJbkRPTS5sZW5ndGg7IGkrKykge1xuICAgIGlmIChzdHlsZXNJbkRPTVtpXS5pZGVudGlmaWVyID09PSBpZGVudGlmaWVyKSB7XG4gICAgICByZXN1bHQgPSBpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucykge1xuICB2YXIgaWRDb3VudE1hcCA9IHt9O1xuICB2YXIgaWRlbnRpZmllcnMgPSBbXTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGl0ZW0gPSBsaXN0W2ldO1xuICAgIHZhciBpZCA9IG9wdGlvbnMuYmFzZSA/IGl0ZW1bMF0gKyBvcHRpb25zLmJhc2UgOiBpdGVtWzBdO1xuICAgIHZhciBjb3VudCA9IGlkQ291bnRNYXBbaWRdIHx8IDA7XG4gICAgdmFyIGlkZW50aWZpZXIgPSBcIlwiLmNvbmNhdChpZCwgXCIgXCIpLmNvbmNhdChjb3VudCk7XG4gICAgaWRDb3VudE1hcFtpZF0gPSBjb3VudCArIDE7XG4gICAgdmFyIGluZGV4QnlJZGVudGlmaWVyID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgdmFyIG9iaiA9IHtcbiAgICAgIGNzczogaXRlbVsxXSxcbiAgICAgIG1lZGlhOiBpdGVtWzJdLFxuICAgICAgc291cmNlTWFwOiBpdGVtWzNdLFxuICAgICAgc3VwcG9ydHM6IGl0ZW1bNF0sXG4gICAgICBsYXllcjogaXRlbVs1XVxuICAgIH07XG4gICAgaWYgKGluZGV4QnlJZGVudGlmaWVyICE9PSAtMSkge1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnJlZmVyZW5jZXMrKztcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS51cGRhdGVyKG9iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZhciB1cGRhdGVyID0gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucyk7XG4gICAgICBvcHRpb25zLmJ5SW5kZXggPSBpO1xuICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKGksIDAsIHtcbiAgICAgICAgaWRlbnRpZmllcjogaWRlbnRpZmllcixcbiAgICAgICAgdXBkYXRlcjogdXBkYXRlcixcbiAgICAgICAgcmVmZXJlbmNlczogMVxuICAgICAgfSk7XG4gICAgfVxuICAgIGlkZW50aWZpZXJzLnB1c2goaWRlbnRpZmllcik7XG4gIH1cbiAgcmV0dXJuIGlkZW50aWZpZXJzO1xufVxuZnVuY3Rpb24gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucykge1xuICB2YXIgYXBpID0gb3B0aW9ucy5kb21BUEkob3B0aW9ucyk7XG4gIGFwaS51cGRhdGUob2JqKTtcbiAgdmFyIHVwZGF0ZXIgPSBmdW5jdGlvbiB1cGRhdGVyKG5ld09iaikge1xuICAgIGlmIChuZXdPYmopIHtcbiAgICAgIGlmIChuZXdPYmouY3NzID09PSBvYmouY3NzICYmIG5ld09iai5tZWRpYSA9PT0gb2JqLm1lZGlhICYmIG5ld09iai5zb3VyY2VNYXAgPT09IG9iai5zb3VyY2VNYXAgJiYgbmV3T2JqLnN1cHBvcnRzID09PSBvYmouc3VwcG9ydHMgJiYgbmV3T2JqLmxheWVyID09PSBvYmoubGF5ZXIpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgYXBpLnVwZGF0ZShvYmogPSBuZXdPYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICBhcGkucmVtb3ZlKCk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gdXBkYXRlcjtcbn1cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGxpc3QsIG9wdGlvbnMpIHtcbiAgb3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG4gIGxpc3QgPSBsaXN0IHx8IFtdO1xuICB2YXIgbGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpO1xuICByZXR1cm4gZnVuY3Rpb24gdXBkYXRlKG5ld0xpc3QpIHtcbiAgICBuZXdMaXN0ID0gbmV3TGlzdCB8fCBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgdmFyIGlkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbaV07XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4XS5yZWZlcmVuY2VzLS07XG4gICAgfVxuICAgIHZhciBuZXdMYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obmV3TGlzdCwgb3B0aW9ucyk7XG4gICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IF9pKyspIHtcbiAgICAgIHZhciBfaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tfaV07XG4gICAgICB2YXIgX2luZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoX2lkZW50aWZpZXIpO1xuICAgICAgaWYgKHN0eWxlc0luRE9NW19pbmRleF0ucmVmZXJlbmNlcyA9PT0gMCkge1xuICAgICAgICBzdHlsZXNJbkRPTVtfaW5kZXhdLnVwZGF0ZXIoKTtcbiAgICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKF9pbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIGxhc3RJZGVudGlmaWVycyA9IG5ld0xhc3RJZGVudGlmaWVycztcbiAgfTtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBtZW1vID0ge307XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZ2V0VGFyZ2V0KHRhcmdldCkge1xuICBpZiAodHlwZW9mIG1lbW9bdGFyZ2V0XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHZhciBzdHlsZVRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGFyZ2V0KTtcblxuICAgIC8vIFNwZWNpYWwgY2FzZSB0byByZXR1cm4gaGVhZCBvZiBpZnJhbWUgaW5zdGVhZCBvZiBpZnJhbWUgaXRzZWxmXG4gICAgaWYgKHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCAmJiBzdHlsZVRhcmdldCBpbnN0YW5jZW9mIHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gVGhpcyB3aWxsIHRocm93IGFuIGV4Y2VwdGlvbiBpZiBhY2Nlc3MgdG8gaWZyYW1lIGlzIGJsb2NrZWRcbiAgICAgICAgLy8gZHVlIHRvIGNyb3NzLW9yaWdpbiByZXN0cmljdGlvbnNcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBzdHlsZVRhcmdldC5jb250ZW50RG9jdW1lbnQuaGVhZDtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gaXN0YW5idWwgaWdub3JlIG5leHRcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICBtZW1vW3RhcmdldF0gPSBzdHlsZVRhcmdldDtcbiAgfVxuICByZXR1cm4gbWVtb1t0YXJnZXRdO1xufVxuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydEJ5U2VsZWN0b3IoaW5zZXJ0LCBzdHlsZSkge1xuICB2YXIgdGFyZ2V0ID0gZ2V0VGFyZ2V0KGluc2VydCk7XG4gIGlmICghdGFyZ2V0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGRuJ3QgZmluZCBhIHN0eWxlIHRhcmdldC4gVGhpcyBwcm9iYWJseSBtZWFucyB0aGF0IHRoZSB2YWx1ZSBmb3IgdGhlICdpbnNlcnQnIHBhcmFtZXRlciBpcyBpbnZhbGlkLlwiKTtcbiAgfVxuICB0YXJnZXQuYXBwZW5kQ2hpbGQoc3R5bGUpO1xufVxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRCeVNlbGVjdG9yOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKSB7XG4gIHZhciBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuICBvcHRpb25zLnNldEF0dHJpYnV0ZXMoZWxlbWVudCwgb3B0aW9ucy5hdHRyaWJ1dGVzKTtcbiAgb3B0aW9ucy5pbnNlcnQoZWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydFN0eWxlRWxlbWVudDsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMoc3R5bGVFbGVtZW50KSB7XG4gIHZhciBub25jZSA9IHR5cGVvZiBfX3dlYnBhY2tfbm9uY2VfXyAhPT0gXCJ1bmRlZmluZWRcIiA/IF9fd2VicGFja19ub25jZV9fIDogbnVsbDtcbiAgaWYgKG5vbmNlKSB7XG4gICAgc3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcIm5vbmNlXCIsIG5vbmNlKTtcbiAgfVxufVxubW9kdWxlLmV4cG9ydHMgPSBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXM7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopIHtcbiAgdmFyIGNzcyA9IFwiXCI7XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChvYmouc3VwcG9ydHMsIFwiKSB7XCIpO1xuICB9XG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJAbWVkaWEgXCIuY29uY2F0KG9iai5tZWRpYSwgXCIge1wiKTtcbiAgfVxuICB2YXIgbmVlZExheWVyID0gdHlwZW9mIG9iai5sYXllciAhPT0gXCJ1bmRlZmluZWRcIjtcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIkBsYXllclwiLmNvbmNhdChvYmoubGF5ZXIubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChvYmoubGF5ZXIpIDogXCJcIiwgXCIge1wiKTtcbiAgfVxuICBjc3MgKz0gb2JqLmNzcztcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgdmFyIHNvdXJjZU1hcCA9IG9iai5zb3VyY2VNYXA7XG4gIGlmIChzb3VyY2VNYXAgJiYgdHlwZW9mIGJ0b2EgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjc3MgKz0gXCJcXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LFwiLmNvbmNhdChidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShzb3VyY2VNYXApKSkpLCBcIiAqL1wiKTtcbiAgfVxuXG4gIC8vIEZvciBvbGQgSUVcbiAgLyogaXN0YW5idWwgaWdub3JlIGlmICAqL1xuICBvcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xufVxuZnVuY3Rpb24gcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCkge1xuICAvLyBpc3RhbmJ1bCBpZ25vcmUgaWZcbiAgaWYgKHN0eWxlRWxlbWVudC5wYXJlbnROb2RlID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHN0eWxlRWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudCk7XG59XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZG9tQVBJKG9wdGlvbnMpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHJldHVybiB7XG4gICAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZSgpIHt9LFxuICAgICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7fVxuICAgIH07XG4gIH1cbiAgdmFyIHN0eWxlRWxlbWVudCA9IG9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpO1xuICByZXR1cm4ge1xuICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKG9iaikge1xuICAgICAgYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopO1xuICAgIH0sXG4gICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7XG4gICAgICByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KTtcbiAgICB9XG4gIH07XG59XG5tb2R1bGUuZXhwb3J0cyA9IGRvbUFQSTsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCkge1xuICBpZiAoc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQpIHtcbiAgICBzdHlsZUVsZW1lbnQuc3R5bGVTaGVldC5jc3NUZXh0ID0gY3NzO1xuICB9IGVsc2Uge1xuICAgIHdoaWxlIChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCkge1xuICAgICAgc3R5bGVFbGVtZW50LnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKTtcbiAgICB9XG4gICAgc3R5bGVFbGVtZW50LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGNzcykpO1xuICB9XG59XG5tb2R1bGUuZXhwb3J0cyA9IHN0eWxlVGFnVHJhbnNmb3JtOyIsImV4cG9ydCBpbnRlcmZhY2UgQ29uZmlnIHtcbiAgdGltZUZpZWxkOiBzdHJpbmc7XG4gIHJldmVyc2U6IGJvb2xlYW47XG4gIHN0b3BHcmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInO1xuICAvLyBDdW11bGF0aXZlIGluY2x1ZGVzIGFsbCBzdG9wcyB0aHJvdWdoIHRoZSBjdXJzb3I7IHdpbmRvdyB1c2VzIHR3byBoYW5kbGVzLlxuICBmaWx0ZXJNb2RlOiAnY3Vyc29yJyB8ICd3aW5kb3cnIHwgJ2N1bXVsYXRpdmUnO1xuICBwbGF5YmFja1NwZWVkU2Vjb25kczogbnVtYmVyOyAvLyBzZWNvbmRzIHBlciBwbGF5YmFjayBzdGVwXG4gIGxvb3A6IGJvb2xlYW47IC8vIGRlZmF1bHQgZm9yIHRoZSBsaXZlIGxvb3AgdG9nZ2xlIGluIHRoZSB3aWRnZXQncyB0b29sYmFyXG4gIC8vIERlZmF1bHQgZm9yIHRoZSB0b29sYmFyIGZpbHRlciB0b2dnbGU7IHdoZW4gb2ZmIHRoZSBsYXllcidzIGZpbHRlciBpcyBjbGVhcmVkLlxuICBmaWx0ZXJFbmFibGVkOiBib29sZWFuO1xuICAvLyBJbml0aWFsIGN1cnNvciAvIHdpbmRvdyBzdGFydCBwb3NpdGlvbiBvbiBsb2FkLlxuICBzdGFydFBvc2l0aW9uOiAnb2xkZXN0JyB8ICduZXdlc3QnIHwgJ2N1c3RvbSc7XG4gIGN1c3RvbVN0YXJ0RGF0ZT86IHN0cmluZzsgLy8gSVNPIHN0cmluZywgdXNlZCB3aGVuIHN0YXJ0UG9zaXRpb24gPT09ICdjdXN0b20nXG4gIGhvcml6b250YWxQYWRkaW5nPzogbnVtYmVyO1xuICB2ZXJ0aWNhbFBhZGRpbmc/OiBudW1iZXI7XG4gIHdpZHRoPzogbnVtYmVyO1xuICBoZWlnaHQ/OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX0hPUklaT05UQUxfUEFERElORyA9IDIwO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfVkVSVElDQUxfUEFERElORyA9IDE0O1xuIiwiaW1wb3J0IHsgTWVzc2FnZU1hbmFnZXIsIERhdGFTb3VyY2VGaWx0ZXJDaGFuZ2VNZXNzYWdlIH0gZnJvbSAnamltdS1jb3JlJztcbmltcG9ydCB0eXBlIHsgRmVhdHVyZUxheWVyRGF0YVNvdXJjZSwgRmVhdHVyZUxheWVyUXVlcnlQYXJhbXMgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHsgYWRkU3RlcCB9IGZyb20gJy4vbWFwcGluZyc7XG5cbi8vIEZvcm1hdHMgYSBEYXRlIGFzIGFuIEFyY0dJUyBUSU1FU1RBTVAgbGl0ZXJhbCAoYXNzdW1lcyB0aGUgc2VydmljZSBzdG9yZXMgZGF0ZXMgaW4gVVRDKS5cbmZ1bmN0aW9uIHRvVGltZXN0YW1wTGl0ZXJhbChkYXRlOiBEYXRlKTogc3RyaW5nIHtcbiAgcmV0dXJuIGRhdGUudG9JU09TdHJpbmcoKS5zbGljZSgwLCAxOSkucmVwbGFjZSgnVCcsICcgJyk7XG59XG5cbi8vIEZpbHRlcnMgdG8gdGhlIHNpbmdsZSBzdG9wJ3MgYnVja2V0OiBbc3RvcCwgbmV4dFN0b3ApLlxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ3Vyc29yV2hlcmUodGltZUZpZWxkOiBzdHJpbmcsIGRhdGU6IERhdGUsIGdyYW51bGFyaXR5OiAnZGF5JyB8ICd3ZWVrJyB8ICdtb250aCcgfCAneWVhcicpOiBzdHJpbmcge1xuICBjb25zdCBidWNrZXRFbmQgPSBhZGRTdGVwKGRhdGUsIGdyYW51bGFyaXR5KTtcbiAgcmV0dXJuIGAke3RpbWVGaWVsZH0gPj0gVElNRVNUQU1QICcke3RvVGltZXN0YW1wTGl0ZXJhbChkYXRlKX0nIEFORCAke3RpbWVGaWVsZH0gPCBUSU1FU1RBTVAgJyR7dG9UaW1lc3RhbXBMaXRlcmFsKGJ1Y2tldEVuZCl9J2A7XG59XG5cbi8vIEZpbHRlcnMgZnJvbSBzdGFydCB0aHJvdWdoIHRoZSBlbmQgb2YgdGhlIGVuZCBoYW5kbGUncyBidWNrZXQuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRXaW5kb3dXaGVyZSh0aW1lRmllbGQ6IHN0cmluZywgc3RhcnQ6IERhdGUsIGVuZDogRGF0ZSwgZ3JhbnVsYXJpdHk6ICdkYXknIHwgJ3dlZWsnIHwgJ21vbnRoJyB8ICd5ZWFyJyk6IHN0cmluZyB7XG4gIGNvbnN0IGJ1Y2tldEVuZCA9IGFkZFN0ZXAoZW5kLCBncmFudWxhcml0eSk7XG4gIHJldHVybiBgJHt0aW1lRmllbGR9ID49IFRJTUVTVEFNUCAnJHt0b1RpbWVzdGFtcExpdGVyYWwoc3RhcnQpfScgQU5EICR7dGltZUZpZWxkfSA8IFRJTUVTVEFNUCAnJHt0b1RpbWVzdGFtcExpdGVyYWwoYnVja2V0RW5kKX0nYDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5RmlsdGVyKGRzOiBGZWF0dXJlTGF5ZXJEYXRhU291cmNlLCB3aGVyZTogc3RyaW5nLCB3aWRnZXRJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHF1ZXJ5OiBGZWF0dXJlTGF5ZXJRdWVyeVBhcmFtcyA9IHsgd2hlcmUgfTtcbiAgZHMudXBkYXRlUXVlcnlQYXJhbXMocXVlcnksIHdpZGdldElkKTtcbiAgbm90aWZ5RmlsdGVyQ2hhbmdlKHdpZGdldElkLCBkcyk7XG59XG5cbi8vIE5vdGlmaWVzIG90aGVyIHdpZGdldHMgYm91bmQgdG8gdGhlIHNhbWUgZGF0YSBzb3VyY2UuXG5mdW5jdGlvbiBub3RpZnlGaWx0ZXJDaGFuZ2Uod2lkZ2V0SWQ6IHN0cmluZywgZHM6IEZlYXR1cmVMYXllckRhdGFTb3VyY2UpOiB2b2lkIHtcbiAgTWVzc2FnZU1hbmFnZXIuZ2V0SW5zdGFuY2UoKS5wdWJsaXNoTWVzc2FnZShcbiAgICBuZXcgRGF0YVNvdXJjZUZpbHRlckNoYW5nZU1lc3NhZ2Uod2lkZ2V0SWQsIFtkcy5pZF0pXG4gICk7XG59XG4iLCIvLyBQb3NpdGlvbiAoMC0xKSA8LT4gZGF0ZSBtYXBwaW5nOyB0aGUgb25seSBwbGFjZSBgcmV2ZXJzZWAgaXMgYXBwbGllZC5cblxuZXhwb3J0IGZ1bmN0aW9uIHBvc2l0aW9uVG9EYXRlKFxuICBwb3M6IG51bWJlciwgLy8gMC0xXG4gIGV4dGVudDogW0RhdGUsIERhdGVdLFxuICByZXZlcnNlOiBib29sZWFuXG4pOiBEYXRlIHtcbiAgY29uc3QgdCA9IHJldmVyc2UgPyAxIC0gcG9zIDogcG9zO1xuICBjb25zdCBtcyA9IGV4dGVudFswXS5nZXRUaW1lKCkgKyB0ICogKGV4dGVudFsxXS5nZXRUaW1lKCkgLSBleHRlbnRbMF0uZ2V0VGltZSgpKTtcbiAgcmV0dXJuIG5ldyBEYXRlKG1zKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRhdGVUb1Bvc2l0aW9uKFxuICBkYXRlOiBEYXRlLFxuICBleHRlbnQ6IFtEYXRlLCBEYXRlXSxcbiAgcmV2ZXJzZTogYm9vbGVhblxuKTogbnVtYmVyIHtcbiAgY29uc3Qgc3BhbiA9IGV4dGVudFsxXS5nZXRUaW1lKCkgLSBleHRlbnRbMF0uZ2V0VGltZSgpO1xuICBjb25zdCB0ID0gc3BhbiA9PT0gMCA/IDAgOiAoZGF0ZS5nZXRUaW1lKCkgLSBleHRlbnRbMF0uZ2V0VGltZSgpKSAvIHNwYW47XG4gIHJldHVybiByZXZlcnNlID8gMSAtIHQgOiB0O1xufVxuXG4vLyBBZHZhbmNlcyBhIGRhdGUgYnkgb25lIGdyYW51bGFyaXR5IHVuaXQuXG5leHBvcnQgZnVuY3Rpb24gYWRkU3RlcChcbiAgZGF0ZTogRGF0ZSxcbiAgZ3JhbnVsYXJpdHk6ICdkYXknIHwgJ3dlZWsnIHwgJ21vbnRoJyB8ICd5ZWFyJ1xuKTogRGF0ZSB7XG4gIGNvbnN0IHJlc3VsdCA9IG5ldyBEYXRlKGRhdGUpO1xuICBzd2l0Y2ggKGdyYW51bGFyaXR5KSB7XG4gICAgY2FzZSAnZGF5JzogcmVzdWx0LnNldERhdGUocmVzdWx0LmdldERhdGUoKSArIDEpOyBicmVhaztcbiAgICBjYXNlICd3ZWVrJzogcmVzdWx0LnNldERhdGUocmVzdWx0LmdldERhdGUoKSArIDcpOyBicmVhaztcbiAgICBjYXNlICdtb250aCc6IHJlc3VsdC5zZXRNb250aChyZXN1bHQuZ2V0TW9udGgoKSArIDEpOyBicmVhaztcbiAgICBjYXNlICd5ZWFyJzogcmVzdWx0LnNldEZ1bGxZZWFyKHJlc3VsdC5nZXRGdWxsWWVhcigpICsgMSk7IGJyZWFrO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5cbi8vIFJldHVybnMgdGhlIHN0b3AgY2xvc2VzdCB0byB0aGUgZ2l2ZW4gZGF0ZS5cbmV4cG9ydCBmdW5jdGlvbiBuZWFyZXN0U3RvcCh0YXJnZXQ6IERhdGUsIHN0b3BzOiBEYXRlW10pOiBEYXRlIHtcbiAgaWYgKCFzdG9wcy5sZW5ndGgpIHJldHVybiB0YXJnZXQ7XG4gIGxldCBjbG9zZXN0ID0gc3RvcHNbMF07XG4gIGxldCBjbG9zZXN0RGlmZiA9IEluZmluaXR5O1xuICBmb3IgKGNvbnN0IHMgb2Ygc3RvcHMpIHtcbiAgICBjb25zdCBkaWZmID0gTWF0aC5hYnMocy5nZXRUaW1lKCkgLSB0YXJnZXQuZ2V0VGltZSgpKTtcbiAgICBpZiAoZGlmZiA8IGNsb3Nlc3REaWZmKSB7XG4gICAgICBjbG9zZXN0RGlmZiA9IGRpZmY7XG4gICAgICBjbG9zZXN0ID0gcztcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGNsb3Nlc3Q7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzbmFwVG9OZWFyZXN0U3RvcChcbiAgcG9zOiBudW1iZXIsXG4gIHN0b3BzOiBEYXRlW10sXG4gIGV4dGVudDogW0RhdGUsIERhdGVdLFxuICByZXZlcnNlOiBib29sZWFuXG4pOiBudW1iZXIge1xuICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuIHBvcztcbiAgY29uc3QgdGFyZ2V0ID0gcG9zaXRpb25Ub0RhdGUocG9zLCBleHRlbnQsIHJldmVyc2UpO1xuICByZXR1cm4gZGF0ZVRvUG9zaXRpb24obmVhcmVzdFN0b3AodGFyZ2V0LCBzdG9wcyksIGV4dGVudCwgcmV2ZXJzZSk7XG59XG5cbi8vIFBpY2tzIGV2ZW5seSBzcGFjZWQgc3RvcCBpbmRpY2VzIHRvIGxhYmVsLCBhbHdheXMgaW5jbHVkaW5nIGJvdGggZW5kcy5cbmV4cG9ydCBmdW5jdGlvbiBwaWNrTGFiZWxlZFN0b3BJbmRpY2VzKHN0b3BDb3VudDogbnVtYmVyLCBtYXhMYWJlbHM6IG51bWJlcik6IFNldDxudW1iZXI+IHtcbiAgY29uc3QgaW5kaWNlcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBpZiAoc3RvcENvdW50IDw9IDApIHJldHVybiBpbmRpY2VzO1xuICBpZiAoc3RvcENvdW50IDw9IG1heExhYmVscykge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RvcENvdW50OyBpKyspIGluZGljZXMuYWRkKGkpO1xuICAgIHJldHVybiBpbmRpY2VzO1xuICB9XG4gIGNvbnN0IHN0ZXAgPSAoc3RvcENvdW50IC0gMSkgLyAobWF4TGFiZWxzIC0gMSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbWF4TGFiZWxzOyBpKyspIHtcbiAgICBpbmRpY2VzLmFkZChNYXRoLnJvdW5kKGkgKiBzdGVwKSk7XG4gIH1cbiAgcmV0dXJuIGluZGljZXM7XG59XG4iLCJpbXBvcnQgeyBSZWFjdCB9IGZyb20gJ2ppbXUtY29yZSc7XG5pbXBvcnQgeyBwb3NpdGlvblRvRGF0ZSwgZGF0ZVRvUG9zaXRpb24sIHNuYXBUb05lYXJlc3RTdG9wLCBwaWNrTGFiZWxlZFN0b3BJbmRpY2VzIH0gZnJvbSAnLi9tYXBwaW5nJztcblxuY29uc3QgeyB1c2VSZWYsIHVzZUNhbGxiYWNrLCB1c2VTdGF0ZSwgdXNlTWVtbyB9ID0gUmVhY3Q7XG5cbmNvbnN0IE1BWF9USUNLX0xBQkVMUyA9IDY7XG5cbmludGVyZmFjZSBSYW5nZVNjcnViYmVyUHJvcHMge1xuICBleHRlbnQ6IFtEYXRlLCBEYXRlXTtcbiAgc3RvcHM6IERhdGVbXTtcbiAgcmV2ZXJzZTogYm9vbGVhbjtcbiAgc3RhcnQ6IERhdGU7XG4gIGVuZDogRGF0ZTtcbiAgb25DaGFuZ2U6IChzdGFydDogRGF0ZSwgZW5kOiBEYXRlKSA9PiB2b2lkO1xufVxuXG4vLyBEdWFsLWhhbmRsZSBzY3J1YmJlciBmb3Igd2luZG93IG1vZGU7IGhhbmRsZXMgYXJlIGNsYW1wZWQgaW4gZGF0ZSBzcGFjZSBzbyB0aGV5IG5ldmVyIGNyb3NzLlxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUmFuZ2VTY3J1YmJlcihwcm9wczogUmFuZ2VTY3J1YmJlclByb3BzKSB7XG4gIGNvbnN0IHsgZXh0ZW50LCBzdG9wcywgcmV2ZXJzZSwgc3RhcnQsIGVuZCwgb25DaGFuZ2UgfSA9IHByb3BzO1xuICBjb25zdCB0cmFja1JlZiA9IHVzZVJlZjxIVE1MRGl2RWxlbWVudD4obnVsbCk7XG4gIGNvbnN0IFtkcmFnZ2luZ0hhbmRsZSwgc2V0RHJhZ2dpbmdIYW5kbGVdID0gdXNlU3RhdGU8J3N0YXJ0JyB8ICdlbmQnIHwgbnVsbD4obnVsbCk7XG5cbiAgY29uc3Qgc3RhcnRQb3MgPSBkYXRlVG9Qb3NpdGlvbihzdGFydCwgZXh0ZW50LCByZXZlcnNlKTtcbiAgY29uc3QgZW5kUG9zID0gZGF0ZVRvUG9zaXRpb24oZW5kLCBleHRlbnQsIHJldmVyc2UpO1xuICBjb25zdCBmaWxsRnJvbSA9IE1hdGgubWluKHN0YXJ0UG9zLCBlbmRQb3MpO1xuICBjb25zdCBmaWxsV2lkdGggPSBNYXRoLmFicyhlbmRQb3MgLSBzdGFydFBvcyk7XG5cbiAgY29uc3QgdXBkYXRlRnJvbUNsaWVudFggPSB1c2VDYWxsYmFjaygoY2xpZW50WDogbnVtYmVyLCBoYW5kbGU6ICdzdGFydCcgfCAnZW5kJykgPT4ge1xuICAgIGlmICghdHJhY2tSZWYuY3VycmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IHJlY3QgPSB0cmFja1JlZi5jdXJyZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHJhdyA9IHJlY3Qud2lkdGggPT09IDAgPyAwIDogKGNsaWVudFggLSByZWN0LmxlZnQpIC8gcmVjdC53aWR0aDtcbiAgICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgcmF3KSk7XG4gICAgY29uc3Qgc25hcHBlZCA9IHNuYXBUb05lYXJlc3RTdG9wKGNsYW1wZWQsIHN0b3BzLCBleHRlbnQsIHJldmVyc2UpO1xuICAgIGNvbnN0IGRhdGUgPSBwb3NpdGlvblRvRGF0ZShzbmFwcGVkLCBleHRlbnQsIHJldmVyc2UpO1xuICAgIGlmIChoYW5kbGUgPT09ICdzdGFydCcpIHtcbiAgICAgIG9uQ2hhbmdlKGRhdGUuZ2V0VGltZSgpID4gZW5kLmdldFRpbWUoKSA/IGVuZCA6IGRhdGUsIGVuZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG9uQ2hhbmdlKHN0YXJ0LCBkYXRlLmdldFRpbWUoKSA8IHN0YXJ0LmdldFRpbWUoKSA/IHN0YXJ0IDogZGF0ZSk7XG4gICAgfVxuICB9LCBbZXh0ZW50LCBzdG9wcywgcmV2ZXJzZSwgc3RhcnQsIGVuZCwgb25DaGFuZ2VdKTtcblxuICBjb25zdCBuZWFyZXN0SGFuZGxlVG8gPSAoY2xpZW50WDogbnVtYmVyKTogJ3N0YXJ0JyB8ICdlbmQnID0+IHtcbiAgICBpZiAoIXRyYWNrUmVmLmN1cnJlbnQpIHJldHVybiAnc3RhcnQnO1xuICAgIGNvbnN0IHJlY3QgPSB0cmFja1JlZi5jdXJyZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHJhdyA9IHJlY3Qud2lkdGggPT09IDAgPyAwIDogKGNsaWVudFggLSByZWN0LmxlZnQpIC8gcmVjdC53aWR0aDtcbiAgICByZXR1cm4gTWF0aC5hYnMocmF3IC0gc3RhcnRQb3MpIDw9IE1hdGguYWJzKHJhdyAtIGVuZFBvcykgPyAnc3RhcnQnIDogJ2VuZCc7XG4gIH07XG5cbiAgLy8gcHJldmVudERlZmF1bHQgc3RvcHMgYSBmYXN0IGRyYWcgZnJvbSBzdGFydGluZyBhIHRleHQgc2VsZWN0aW9uLlxuICBjb25zdCBoYW5kbGVQb2ludGVyRG93biA9IChoYW5kbGU6ICdzdGFydCcgfCAnZW5kJykgPT4gKGU6IFJlYWN0LlBvaW50ZXJFdmVudCkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAoZS50YXJnZXQgYXMgRWxlbWVudCkuc2V0UG9pbnRlckNhcHR1cmUoZS5wb2ludGVySWQpO1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgc2V0RHJhZ2dpbmdIYW5kbGUoaGFuZGxlKTtcbiAgICB1cGRhdGVGcm9tQ2xpZW50WChlLmNsaWVudFgsIGhhbmRsZSk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlVHJhY2tQb2ludGVyRG93biA9IChlOiBSZWFjdC5Qb2ludGVyRXZlbnQpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgY29uc3QgaGFuZGxlID0gbmVhcmVzdEhhbmRsZVRvKGUuY2xpZW50WCk7XG4gICAgKGUudGFyZ2V0IGFzIEVsZW1lbnQpLnNldFBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICBzZXREcmFnZ2luZ0hhbmRsZShoYW5kbGUpO1xuICAgIHVwZGF0ZUZyb21DbGllbnRYKGUuY2xpZW50WCwgaGFuZGxlKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVQb2ludGVyTW92ZSA9IChlOiBSZWFjdC5Qb2ludGVyRXZlbnQpID0+IHtcbiAgICBpZiAoIWRyYWdnaW5nSGFuZGxlKSByZXR1cm47XG4gICAgdXBkYXRlRnJvbUNsaWVudFgoZS5jbGllbnRYLCBkcmFnZ2luZ0hhbmRsZSk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUG9pbnRlclVwID0gKCkgPT4gc2V0RHJhZ2dpbmdIYW5kbGUobnVsbCk7XG5cbiAgLy8gUGVyLWhhbmRsZSBrZXlib2FyZCBjb250cm9sLCBjbGFtcGVkIGFnYWluc3QgdGhlIG90aGVyIGhhbmRsZS5cbiAgY29uc3QgbWFrZUtleURvd25IYW5kbGVyID0gKGhhbmRsZTogJ3N0YXJ0JyB8ICdlbmQnKSA9PiAoZTogUmVhY3QuS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgIGlmICghc3RvcHMubGVuZ3RoKSByZXR1cm47XG4gICAgaWYgKGUua2V5ID09PSAnSG9tZScpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGlmIChoYW5kbGUgPT09ICdzdGFydCcpIG9uQ2hhbmdlKHN0b3BzWzBdLCBlbmQpOyAvLyBzdGFydCdzIGZsb29yIGlzIHRoZSBvbGRlc3Qgc3RvcFxuICAgICAgZWxzZSBvbkNoYW5nZShzdGFydCwgc3RhcnQpOyAvLyBlbmQncyBmbG9vciBpcyB3aGVyZXZlciBzdGFydCBjdXJyZW50bHkgc2l0c1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZS5rZXkgPT09ICdFbmQnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBpZiAoaGFuZGxlID09PSAnZW5kJykgb25DaGFuZ2Uoc3RhcnQsIHN0b3BzW3N0b3BzLmxlbmd0aCAtIDFdKTsgLy8gZW5kJ3MgY2VpbGluZyBpcyB0aGUgbmV3ZXN0IHN0b3BcbiAgICAgIGVsc2Ugb25DaGFuZ2UoZW5kLCBlbmQpOyAvLyBzdGFydCdzIGNlaWxpbmcgaXMgd2hlcmV2ZXIgZW5kIGN1cnJlbnRseSBzaXRzXG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGxldCBkZWx0YSA9IDA7XG4gICAgaWYgKGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHwgZS5rZXkgPT09ICdBcnJvd1VwJykgZGVsdGEgPSByZXZlcnNlID8gLTEgOiAxO1xuICAgIGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dMZWZ0JyB8fCBlLmtleSA9PT0gJ0Fycm93RG93bicpIGRlbHRhID0gcmV2ZXJzZSA/IDEgOiAtMTtcbiAgICBlbHNlIHJldHVybjtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgY29uc3QgY3VycmVudCA9IGhhbmRsZSA9PT0gJ3N0YXJ0JyA/IHN0YXJ0IDogZW5kO1xuICAgIGNvbnN0IGlkeCA9IHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBjdXJyZW50LmdldFRpbWUoKSk7XG4gICAgY29uc3QgbmV4dElkeCA9IE1hdGgubWF4KDAsIE1hdGgubWluKHN0b3BzLmxlbmd0aCAtIDEsIGlkeCArIGRlbHRhKSk7XG4gICAgY29uc3QgbmV4dERhdGUgPSBzdG9wc1tuZXh0SWR4XTtcbiAgICBpZiAoaGFuZGxlID09PSAnc3RhcnQnKSB7XG4gICAgICBvbkNoYW5nZShuZXh0RGF0ZS5nZXRUaW1lKCkgPiBlbmQuZ2V0VGltZSgpID8gZW5kIDogbmV4dERhdGUsIGVuZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG9uQ2hhbmdlKHN0YXJ0LCBuZXh0RGF0ZS5nZXRUaW1lKCkgPCBzdGFydC5nZXRUaW1lKCkgPyBzdGFydCA6IG5leHREYXRlKTtcbiAgICB9XG4gIH07XG5cbiAgLy8gTWVtb2l6ZWQgc28gdGlja3MgYXJlbid0IHJlYnVpbHQgb24gZXZlcnkgcG9pbnRlcm1vdmUuXG4gIGNvbnN0IHRpY2tzID0gdXNlTWVtbygoKSA9PiB7XG4gICAgY29uc3QgbGFiZWxlZEluZGljZXMgPSBwaWNrTGFiZWxlZFN0b3BJbmRpY2VzKHN0b3BzLmxlbmd0aCwgTUFYX1RJQ0tfTEFCRUxTKTtcbiAgICByZXR1cm4gc3RvcHMubWFwKChzLCBpKSA9PiB7XG4gICAgICBjb25zdCBsZWZ0ID0gYCR7ZGF0ZVRvUG9zaXRpb24ocywgZXh0ZW50LCByZXZlcnNlKSAqIDEwMH0lYDtcbiAgICAgIHJldHVybiAoXG4gICAgICAgIDxkaXYga2V5PXtpfSBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtdGljay1ncm91cFwiIHN0eWxlPXt7IGxlZnQgfX0+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtdGlja1wiIC8+XG4gICAgICAgICAge2xhYmVsZWRJbmRpY2VzLmhhcyhpKSAmJiAoXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10aWNrLWxhYmVsXCI+e3MudG9Mb2NhbGVEYXRlU3RyaW5nKCl9PC9kaXY+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICApO1xuICAgIH0pO1xuICB9LCBbc3RvcHMsIGV4dGVudCwgcmV2ZXJzZV0pO1xuXG4gIHJldHVybiAoXG4gICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtdHJhY2std3JhcFwiPlxuICAgICAgPGRpdlxuICAgICAgICBjbGFzc05hbWU9e2BjdXN0b20tdGltZWxpbmUtdHJhY2ske2RyYWdnaW5nSGFuZGxlID8gJyBpcy1kcmFnZ2luZycgOiAnJ31gfVxuICAgICAgICByZWY9e3RyYWNrUmVmfVxuICAgICAgICBvblBvaW50ZXJEb3duPXtoYW5kbGVUcmFja1BvaW50ZXJEb3dufVxuICAgICAgICBvblBvaW50ZXJNb3ZlPXtoYW5kbGVQb2ludGVyTW92ZX1cbiAgICAgICAgb25Qb2ludGVyVXA9e2hhbmRsZVBvaW50ZXJVcH1cbiAgICAgICAgb25Qb2ludGVyQ2FuY2VsPXtoYW5kbGVQb2ludGVyVXB9XG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXJhaWxcIiAvPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXByb2dyZXNzXCJcbiAgICAgICAgICBzdHlsZT17eyBsZWZ0OiBgJHtmaWxsRnJvbSAqIDEwMH0lYCwgd2lkdGg6IGAke2ZpbGxXaWR0aCAqIDEwMH0lYCB9fVxuICAgICAgICAvPlxuICAgICAgICB7dGlja3N9XG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzc05hbWU9e2BjdXN0b20tdGltZWxpbmUtdGh1bWIke2RyYWdnaW5nSGFuZGxlID09PSAnc3RhcnQnID8gJyBpcy1kcmFnZ2luZycgOiAnJ31gfVxuICAgICAgICAgIHN0eWxlPXt7IGxlZnQ6IGAke3N0YXJ0UG9zICogMTAwfSVgIH19XG4gICAgICAgICAgb25Qb2ludGVyRG93bj17aGFuZGxlUG9pbnRlckRvd24oJ3N0YXJ0Jyl9XG4gICAgICAgICAgb25LZXlEb3duPXttYWtlS2V5RG93bkhhbmRsZXIoJ3N0YXJ0Jyl9XG4gICAgICAgICAgdGFiSW5kZXg9ezB9XG4gICAgICAgICAgcm9sZT1cInNsaWRlclwiXG4gICAgICAgICAgYXJpYS1sYWJlbD1cIldpbmRvdyBzdGFydFwiXG4gICAgICAgICAgYXJpYS12YWx1ZW1pbj17MH1cbiAgICAgICAgICBhcmlhLXZhbHVlbWF4PXsxfVxuICAgICAgICAgIGFyaWEtdmFsdWVub3c9e3N0YXJ0UG9zfVxuICAgICAgICAgIGFyaWEtdmFsdWV0ZXh0PXtzdGFydC50b0xvY2FsZURhdGVTdHJpbmcoKX1cbiAgICAgICAgLz5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT17YGN1c3RvbS10aW1lbGluZS10aHVtYiR7ZHJhZ2dpbmdIYW5kbGUgPT09ICdlbmQnID8gJyBpcy1kcmFnZ2luZycgOiAnJ31gfVxuICAgICAgICAgIHN0eWxlPXt7IGxlZnQ6IGAke2VuZFBvcyAqIDEwMH0lYCB9fVxuICAgICAgICAgIG9uUG9pbnRlckRvd249e2hhbmRsZVBvaW50ZXJEb3duKCdlbmQnKX1cbiAgICAgICAgICBvbktleURvd249e21ha2VLZXlEb3duSGFuZGxlcignZW5kJyl9XG4gICAgICAgICAgdGFiSW5kZXg9ezB9XG4gICAgICAgICAgcm9sZT1cInNsaWRlclwiXG4gICAgICAgICAgYXJpYS1sYWJlbD1cIldpbmRvdyBlbmRcIlxuICAgICAgICAgIGFyaWEtdmFsdWVtaW49ezB9XG4gICAgICAgICAgYXJpYS12YWx1ZW1heD17MX1cbiAgICAgICAgICBhcmlhLXZhbHVlbm93PXtlbmRQb3N9XG4gICAgICAgICAgYXJpYS12YWx1ZXRleHQ9e2VuZC50b0xvY2FsZURhdGVTdHJpbmcoKX1cbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuIiwiaW1wb3J0IHsgUmVhY3QgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHsgcG9zaXRpb25Ub0RhdGUsIGRhdGVUb1Bvc2l0aW9uLCBzbmFwVG9OZWFyZXN0U3RvcCwgcGlja0xhYmVsZWRTdG9wSW5kaWNlcyB9IGZyb20gJy4vbWFwcGluZyc7XG5cbmNvbnN0IHsgdXNlUmVmLCB1c2VDYWxsYmFjaywgdXNlU3RhdGUsIHVzZU1lbW8gfSA9IFJlYWN0O1xuXG5jb25zdCBNQVhfVElDS19MQUJFTFMgPSA2O1xuXG5pbnRlcmZhY2UgU2NydWJiZXJQcm9wcyB7XG4gIGV4dGVudDogW0RhdGUsIERhdGVdO1xuICBzdG9wczogRGF0ZVtdO1xuICByZXZlcnNlOiBib29sZWFuO1xuICBjdXJyZW50RGF0ZTogRGF0ZTtcbiAgb25DaGFuZ2U6IChkYXRlOiBEYXRlKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTY3J1YmJlcihwcm9wczogU2NydWJiZXJQcm9wcykge1xuICBjb25zdCB7IGV4dGVudCwgc3RvcHMsIHJldmVyc2UsIGN1cnJlbnREYXRlLCBvbkNoYW5nZSB9ID0gcHJvcHM7XG4gIGNvbnN0IHRyYWNrUmVmID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PihudWxsKTtcbiAgY29uc3QgW2RyYWdnaW5nLCBzZXREcmFnZ2luZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG5cbiAgY29uc3QgdGh1bWJQb3MgPSBkYXRlVG9Qb3NpdGlvbihjdXJyZW50RGF0ZSwgZXh0ZW50LCByZXZlcnNlKTtcbiAgLy8gUHJvZ3Jlc3MgZmlsbCBydW5zIGZyb20gdGhlIG9sZGVzdCBlbmQgb2YgdGhlIHRyYWNrIHRvIHRoZSB0aHVtYi5cbiAgY29uc3Qgb3JpZ2luUG9zID0gZGF0ZVRvUG9zaXRpb24oZXh0ZW50WzBdLCBleHRlbnQsIHJldmVyc2UpO1xuICBjb25zdCBmaWxsRnJvbSA9IE1hdGgubWluKG9yaWdpblBvcywgdGh1bWJQb3MpO1xuICBjb25zdCBmaWxsV2lkdGggPSBNYXRoLmFicyh0aHVtYlBvcyAtIG9yaWdpblBvcyk7XG5cbiAgY29uc3QgdXBkYXRlRnJvbUNsaWVudFggPSB1c2VDYWxsYmFjaygoY2xpZW50WDogbnVtYmVyKSA9PiB7XG4gICAgaWYgKCF0cmFja1JlZi5jdXJyZW50KSByZXR1cm47XG4gICAgY29uc3QgcmVjdCA9IHRyYWNrUmVmLmN1cnJlbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgcmF3ID0gcmVjdC53aWR0aCA9PT0gMCA/IDAgOiAoY2xpZW50WCAtIHJlY3QubGVmdCkgLyByZWN0LndpZHRoO1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCByYXcpKTtcbiAgICBjb25zdCBzbmFwcGVkID0gc25hcFRvTmVhcmVzdFN0b3AoY2xhbXBlZCwgc3RvcHMsIGV4dGVudCwgcmV2ZXJzZSk7XG4gICAgb25DaGFuZ2UocG9zaXRpb25Ub0RhdGUoc25hcHBlZCwgZXh0ZW50LCByZXZlcnNlKSk7XG4gIH0sIFtleHRlbnQsIHN0b3BzLCByZXZlcnNlLCBvbkNoYW5nZV0pO1xuXG4gIGNvbnN0IGhhbmRsZVBvaW50ZXJEb3duID0gKGU6IFJlYWN0LlBvaW50ZXJFdmVudCkgPT4ge1xuICAgIC8vIFRoaXMgcHJldmVudHMgdGV4dCBoaWdobGlnaHRpbmcgd2hlbiBkcmFnZ2luZyB0aGUgc2NydWJiZXJcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgKGUudGFyZ2V0IGFzIEVsZW1lbnQpLnNldFBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICBzZXREcmFnZ2luZyh0cnVlKTtcbiAgICB1cGRhdGVGcm9tQ2xpZW50WChlLmNsaWVudFgpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZVBvaW50ZXJNb3ZlID0gKGU6IFJlYWN0LlBvaW50ZXJFdmVudCkgPT4ge1xuICAgIGlmICghZHJhZ2dpbmcpIHJldHVybjtcbiAgICB1cGRhdGVGcm9tQ2xpZW50WChlLmNsaWVudFgpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZVBvaW50ZXJVcCA9ICgpID0+IHNldERyYWdnaW5nKGZhbHNlKTtcblxuICBjb25zdCBoYW5kbGVLZXlEb3duID0gKGU6IFJlYWN0LktleWJvYXJkRXZlbnQpID0+IHtcbiAgICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuICAgIGlmIChlLmtleSA9PT0gJ0hvbWUnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBvbkNoYW5nZShzdG9wc1swXSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChlLmtleSA9PT0gJ0VuZCcpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIG9uQ2hhbmdlKHN0b3BzW3N0b3BzLmxlbmd0aCAtIDFdKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgbGV0IGRlbHRhID0gMDtcbiAgICBpZiAoZS5rZXkgPT09ICdBcnJvd1JpZ2h0JyB8fCBlLmtleSA9PT0gJ0Fycm93VXAnKSBkZWx0YSA9IHJldmVyc2UgPyAtMSA6IDE7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd0xlZnQnIHx8IGUua2V5ID09PSAnQXJyb3dEb3duJykgZGVsdGEgPSByZXZlcnNlID8gMSA6IC0xO1xuICAgIGVsc2UgcmV0dXJuO1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBpZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gY3VycmVudERhdGUuZ2V0VGltZSgpKTtcbiAgICBjb25zdCBuZXh0SWR4ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oc3RvcHMubGVuZ3RoIC0gMSwgaWR4ICsgZGVsdGEpKTtcbiAgICBvbkNoYW5nZShzdG9wc1tuZXh0SWR4XSk7XG4gIH07XG5cbiAgY29uc3QgdGlja3MgPSB1c2VNZW1vKCgpID0+IHtcbiAgICBjb25zdCBsYWJlbGVkSW5kaWNlcyA9IHBpY2tMYWJlbGVkU3RvcEluZGljZXMoc3RvcHMubGVuZ3RoLCBNQVhfVElDS19MQUJFTFMpO1xuICAgIHJldHVybiBzdG9wcy5tYXAoKHMsIGkpID0+IHtcbiAgICAgIGNvbnN0IGxlZnQgPSBgJHtkYXRlVG9Qb3NpdGlvbihzLCBleHRlbnQsIHJldmVyc2UpICogMTAwfSVgO1xuICAgICAgcmV0dXJuIChcbiAgICAgICAgPGRpdiBrZXk9e2l9IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10aWNrLWdyb3VwXCIgc3R5bGU9e3sgbGVmdCB9fT5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10aWNrXCIgLz5cbiAgICAgICAgICB7bGFiZWxlZEluZGljZXMuaGFzKGkpICYmIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRpY2stbGFiZWxcIj57cy50b0xvY2FsZURhdGVTdHJpbmcoKX08L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICk7XG4gICAgfSk7XG4gIH0sIFtzdG9wcywgZXh0ZW50LCByZXZlcnNlXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS10cmFjay13cmFwXCI+XG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzTmFtZT17YGN1c3RvbS10aW1lbGluZS10cmFjayR7ZHJhZ2dpbmcgPyAnIGlzLWRyYWdnaW5nJyA6ICcnfWB9XG4gICAgICAgIHJlZj17dHJhY2tSZWZ9XG4gICAgICAgIG9uUG9pbnRlckRvd249e2hhbmRsZVBvaW50ZXJEb3dufVxuICAgICAgICBvblBvaW50ZXJNb3ZlPXtoYW5kbGVQb2ludGVyTW92ZX1cbiAgICAgICAgb25Qb2ludGVyVXA9e2hhbmRsZVBvaW50ZXJVcH1cbiAgICAgICAgb25Qb2ludGVyQ2FuY2VsPXtoYW5kbGVQb2ludGVyVXB9XG4gICAgICAgIG9uS2V5RG93bj17aGFuZGxlS2V5RG93bn1cbiAgICAgICAgdGFiSW5kZXg9ezB9XG4gICAgICAgIHJvbGU9XCJzbGlkZXJcIlxuICAgICAgICBhcmlhLXZhbHVlbWluPXswfVxuICAgICAgICBhcmlhLXZhbHVlbWF4PXsxfVxuICAgICAgICBhcmlhLXZhbHVlbm93PXt0aHVtYlBvc31cbiAgICAgICAgYXJpYS12YWx1ZXRleHQ9e2N1cnJlbnREYXRlLnRvTG9jYWxlRGF0ZVN0cmluZygpfVxuICAgICAgPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1yYWlsXCIgLz5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1wcm9ncmVzc1wiXG4gICAgICAgICAgc3R5bGU9e3sgbGVmdDogYCR7ZmlsbEZyb20gKiAxMDB9JWAsIHdpZHRoOiBgJHtmaWxsV2lkdGggKiAxMDB9JWAgfX1cbiAgICAgICAgLz5cbiAgICAgICAge3RpY2tzfVxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3NOYW1lPXtgY3VzdG9tLXRpbWVsaW5lLXRodW1iJHtkcmFnZ2luZyA/ICcgaXMtZHJhZ2dpbmcnIDogJyd9YH1cbiAgICAgICAgICBzdHlsZT17eyBsZWZ0OiBgJHt0aHVtYlBvcyAqIDEwMH0lYCB9fVxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG4iLCJpbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJqaW11LWNvcmVcIjtcblxuY29uc3QgeyB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlU3RhdGUgfSA9IFJlYWN0O1xuXG4vLyBEZWJvdW5jZWQgbWVhbnMgdGhlIHZhbHVlIHdpbGwgb25seSB1cGRhdGUgYWZ0ZXIgYSBzcGVjaWZpZWQgZGVsYXksIHByZXZlbnRpbmcgcmFwaWQgY2hhbmdlcyBmcm9tIHRyaWdnZXJpbmcgaW1tZWRpYXRlIHVwZGF0ZXNcbmV4cG9ydCBmdW5jdGlvbiB1c2VEZWJvdW5jZWRWYWx1ZTxUPih2YWx1ZTogVCwgZGVsYXlNczogbnVtYmVyKTogVCB7XG4gIGNvbnN0IFtkZWJvdW5jZWQsIHNldERlYm91bmNlZF0gPSB1c2VTdGF0ZSh2YWx1ZSk7XG4gIGNvbnN0IHdhc05pbCA9IHVzZVJlZih0cnVlKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGlzTmlsID0gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZDtcbiAgICAvLyBBcHBseSB0aGUgZmlyc3Qgbm9uLW51bGwgdmFsdWUgaW1tZWRpYXRlbHkuXG4gICAgaWYgKHdhc05pbC5jdXJyZW50ICYmICFpc05pbCkge1xuICAgICAgd2FzTmlsLmN1cnJlbnQgPSBmYWxzZTtcbiAgICAgIHNldERlYm91bmNlZCh2YWx1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHdhc05pbC5jdXJyZW50ID0gaXNOaWw7XG4gICAgY29uc3QgaGFuZGxlID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gc2V0RGVib3VuY2VkKHZhbHVlKSwgZGVsYXlNcyk7XG4gICAgcmV0dXJuICgpID0+IHdpbmRvdy5jbGVhclRpbWVvdXQoaGFuZGxlKTtcbiAgfSwgW3ZhbHVlLCBkZWxheU1zXSk7XG5cbiAgcmV0dXJuIGRlYm91bmNlZDtcbn1cbiIsImltcG9ydCB7IFJlYWN0IH0gZnJvbSAnamltdS1jb3JlJztcbmltcG9ydCB7IGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMgfSBmcm9tICdqaW11LWFyY2dpcyc7XG5pbXBvcnQgdHlwZSB7IEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnO1xuXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VSZWYsIHVzZUVmZmVjdCB9ID0gUmVhY3Q7XG5cbi8vIEFwcGxpZXMgYSB3aGVyZSBjbGF1c2UgY2xpZW50LXNpZGUgdG8gdGhlIG1hcCdzIExheWVyVmlldyBmb3IgaW5zdGFudCBmZWVkYmFjazsgbm8tb3Agd2l0aG91dCBhIG1hcC5cbmV4cG9ydCBmdW5jdGlvbiB1c2VMYXllckZpbHRlcihqaW11TWFwVmlldzogSmltdU1hcFZpZXcgfCBudWxsLCBsYXllcjogYW55LCB3aGVyZTogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICBjb25zdCBbbGF5ZXJWaWV3LCBzZXRMYXllclZpZXddID0gdXNlU3RhdGU8YW55PihudWxsKTtcbiAgY29uc3QgW0ZlYXR1cmVGaWx0ZXJDdG9yLCBzZXRGZWF0dXJlRmlsdGVyQ3Rvcl0gPSB1c2VTdGF0ZTxhbnk+KG51bGwpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICAgIHNldExheWVyVmlldyhudWxsKTtcbiAgICBpZiAoIWppbXVNYXBWaWV3Py52aWV3IHx8ICFsYXllcikgcmV0dXJuIHVuZGVmaW5lZDtcblxuICAgIGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMoWydlc3JpL3ZpZXdzL2xheWVycy9zdXBwb3J0L0ZlYXR1cmVGaWx0ZXInXSlcbiAgICAgIC50aGVuKChbRmVhdHVyZUZpbHRlcl0pID0+IHtcbiAgICAgICAgaWYgKGNhbmNlbGxlZCkgcmV0dXJuO1xuICAgICAgICBzZXRGZWF0dXJlRmlsdGVyQ3RvcigoKSA9PiBGZWF0dXJlRmlsdGVyKTtcbiAgICAgICAgcmV0dXJuIGppbXVNYXBWaWV3LnZpZXcud2hlbkxheWVyVmlldyhsYXllcik7XG4gICAgICB9KVxuICAgICAgLnRoZW4oKHZpZXc6IGFueSkgPT4ge1xuICAgICAgICBpZiAoY2FuY2VsbGVkIHx8ICF2aWV3KSByZXR1cm47XG4gICAgICAgIHNldExheWVyVmlldyh2aWV3KTtcbiAgICAgIH0pXG4gICAgICAuY2F0Y2goKCkgPT4ge1xuICAgICAgICAvLyBObyBMYXllclZpZXcgYXZhaWxhYmxlIC0gdGhlIGRhdGEgc291cmNlIGZpbHRlciBzdGlsbCBhcHBsaWVzLlxuICAgICAgfSk7XG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY2FuY2VsbGVkID0gdHJ1ZTtcbiAgICB9O1xuICB9LCBbamltdU1hcFZpZXcsIGxheWVyXSk7XG5cbiAgLy8gQ2xlYXIgdGhlIGZpbHRlciBvbiB1bm1vdW50IC8gbGF5ZXIgY2hhbmdlLlxuICBjb25zdCBsYXllclZpZXdSZWYgPSB1c2VSZWY8YW55PihudWxsKTtcbiAgbGF5ZXJWaWV3UmVmLmN1cnJlbnQgPSBsYXllclZpZXc7XG4gIHVzZUVmZmVjdCgoKSA9PiAoKSA9PiB7XG4gICAgaWYgKGxheWVyVmlld1JlZi5jdXJyZW50KSBsYXllclZpZXdSZWYuY3VycmVudC5maWx0ZXIgPSBudWxsO1xuICB9LCBbbGF5ZXJWaWV3XSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWxheWVyVmlldyB8fCAhRmVhdHVyZUZpbHRlckN0b3IpIHJldHVybjtcbiAgICBsYXllclZpZXcuZmlsdGVyID0gd2hlcmUgPyBuZXcgRmVhdHVyZUZpbHRlckN0b3IoeyB3aGVyZSB9KSA6IG51bGw7XG4gIH0sIFtsYXllclZpZXcsIEZlYXR1cmVGaWx0ZXJDdG9yLCB3aGVyZV0pO1xufVxuIiwiaW1wb3J0IHsgUmVhY3QgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHR5cGUgeyBGZWF0dXJlTGF5ZXJEYXRhU291cmNlIH0gZnJvbSAnamltdS1jb3JlJztcbmltcG9ydCB7IGFkZFN0ZXAgfSBmcm9tICcuL21hcHBpbmcnO1xuXG5jb25zdCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSA9IFJlYWN0O1xuXG5leHBvcnQgaW50ZXJmYWNlIFRpbWVFeHRlbnRSZXN1bHQge1xuICBleHRlbnQ6IFtEYXRlLCBEYXRlXSB8IG51bGw7XG4gIHN0b3BzOiBEYXRlW107XG4gIGxvYWRpbmc6IGJvb2xlYW47XG4gIGVycm9yOiBzdHJpbmcgfCBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlVGltZUV4dGVudChcbiAgZHM6IEZlYXR1cmVMYXllckRhdGFTb3VyY2UgfCB1bmRlZmluZWQsXG4gIHRpbWVGaWVsZDogc3RyaW5nLFxuICBncmFudWxhcml0eTogJ2RheScgfCAnd2VlaycgfCAnbW9udGgnIHwgJ3llYXInXG4pOiBUaW1lRXh0ZW50UmVzdWx0IHtcbiAgY29uc3QgW3N0YXRlLCBzZXRTdGF0ZV0gPSB1c2VTdGF0ZTxUaW1lRXh0ZW50UmVzdWx0Pih7XG4gICAgZXh0ZW50OiBudWxsLFxuICAgIHN0b3BzOiBbXSxcbiAgICBsb2FkaW5nOiB0cnVlLFxuICAgIGVycm9yOiBudWxsXG4gIH0pO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFkcyB8fCAhdGltZUZpZWxkKSByZXR1cm47XG4gICAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICAgIHNldFN0YXRlKHMgPT4gKHsgLi4ucywgbG9hZGluZzogdHJ1ZSwgZXJyb3I6IG51bGwgfSkpO1xuXG4gICAgKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGRzLnF1ZXJ5KHtcbiAgICAgICAgICBvdXRTdGF0aXN0aWNzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIG9uU3RhdGlzdGljRmllbGQ6IHRpbWVGaWVsZCxcbiAgICAgICAgICAgICAgc3RhdGlzdGljVHlwZTogJ21pbicsXG4gICAgICAgICAgICAgIG91dFN0YXRpc3RpY0ZpZWxkTmFtZTogJ21pbkRhdGUnXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBvblN0YXRpc3RpY0ZpZWxkOiB0aW1lRmllbGQsXG4gICAgICAgICAgICAgIHN0YXRpc3RpY1R5cGU6ICdtYXgnLFxuICAgICAgICAgICAgICBvdXRTdGF0aXN0aWNGaWVsZE5hbWU6ICdtYXhEYXRlJ1xuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSBhcyBhbnkpO1xuXG4gICAgICAgIGNvbnN0IHJlY29yZCA9IHJlc3VsdD8ucmVjb3Jkcz8uWzBdPy5nZXREYXRhKCk7XG4gICAgICAgIGlmICghcmVjb3JkIHx8IGNhbmNlbGxlZCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IG1pbiA9IG5ldyBEYXRlKHJlY29yZC5taW5EYXRlKTtcbiAgICAgICAgY29uc3QgbWF4ID0gbmV3IERhdGUocmVjb3JkLm1heERhdGUpO1xuXG4gICAgICAgIGlmIChpc05hTihtaW4uZ2V0VGltZSgpKSB8fCBpc05hTihtYXguZ2V0VGltZSgpKSkge1xuICAgICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBudWxsLCBzdG9wczogW10sIGxvYWRpbmc6IGZhbHNlLCBlcnJvcjogJ05vIHZhbGlkIGRhdGVzIGZvdW5kIGluIHRoZSBzZWxlY3RlZCB0aW1lIGZpZWxkLicgfSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChtaW4uZ2V0VGltZSgpID4gbWF4LmdldFRpbWUoKSkge1xuICAgICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBudWxsLCBzdG9wczogW10sIGxvYWRpbmc6IGZhbHNlLCBlcnJvcjogJ1RoZSBzZWxlY3RlZCBmaWVsZCByZXR1cm5lZCBhbiBpbnZhbGlkIGRhdGUgcmFuZ2UgKG1pbiBpcyBhZnRlciBtYXgpLicgfSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3RvcHMgPSBidWlsZFN0b3BzKG1pbiwgbWF4LCBncmFudWxhcml0eSk7XG4gICAgICAgIHNldFN0YXRlKHsgZXh0ZW50OiBbbWluLCBtYXhdLCBzdG9wcywgbG9hZGluZzogZmFsc2UsIGVycm9yOiBudWxsIH0pO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGlmIChjYW5jZWxsZWQpIHJldHVybjtcbiAgICAgICAgc2V0U3RhdGUoeyBleHRlbnQ6IG51bGwsIHN0b3BzOiBbXSwgbG9hZGluZzogZmFsc2UsIGVycm9yOiBlcnI/Lm1lc3NhZ2UgPz8gJ0ZhaWxlZCB0byBsb2FkIHRpbWUgZXh0ZW50LicgfSk7XG4gICAgICB9XG4gICAgfSkoKTtcblxuICAgIHJldHVybiAoKSA9PiB7IGNhbmNlbGxlZCA9IHRydWU7IH07XG4gIH0sIFtkcywgdGltZUZpZWxkLCBncmFudWxhcml0eV0pO1xuXG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gYnVpbGRTdG9wcyhtaW46IERhdGUsIG1heDogRGF0ZSwgZ3JhbnVsYXJpdHk6ICdkYXknIHwgJ3dlZWsnIHwgJ21vbnRoJyB8ICd5ZWFyJyk6IERhdGVbXSB7XG4gIGNvbnN0IHN0b3BzOiBEYXRlW10gPSBbXTtcbiAgbGV0IGN1cnNvciA9IG5ldyBEYXRlKG1pbik7XG5cbiAgd2hpbGUgKGN1cnNvciA8PSBtYXgpIHtcbiAgICBzdG9wcy5wdXNoKGN1cnNvcik7XG4gICAgY3Vyc29yID0gYWRkU3RlcChjdXJzb3IsIGdyYW51bGFyaXR5KTtcbiAgfVxuICAvLyBlbnN1cmUgdGhlIG1heCBpcyBhbHdheXMgcmVwcmVzZW50ZWQgZXZlbiBpZiBpdCBkb2Vzbid0IGxhbmQgb24gYSBib3VuZGFyeVxuICBpZiAoc3RvcHNbc3RvcHMubGVuZ3RoIC0gMV0/LmdldFRpbWUoKSAhPT0gbWF4LmdldFRpbWUoKSkgc3RvcHMucHVzaChtYXgpO1xuICByZXR1cm4gc3RvcHM7XG59XG4iLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHRpZDogbW9kdWxlSWQsXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSAobW9kdWxlKSA9PiB7XG5cdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuXHRcdCgpID0+IChtb2R1bGVbJ2RlZmF1bHQnXSkgOlxuXHRcdCgpID0+IChtb2R1bGUpO1xuXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCB7IGE6IGdldHRlciB9KTtcblx0cmV0dXJuIGdldHRlcjtcbn07IiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5uYyA9IHVuZGVmaW5lZDsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXHJcbi8vIEB0cy1pZ25vcmVcclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCB7IFJlYWN0LCBBbGxXaWRnZXRQcm9wcywgRGF0YVNvdXJjZUNvbXBvbmVudCB9IGZyb20gJ2ppbXUtY29yZSc7XG5pbXBvcnQgdHlwZSB7IEZlYXR1cmVMYXllckRhdGFTb3VyY2UgfSBmcm9tICdqaW11LWNvcmUnO1xuaW1wb3J0IHsgSmltdU1hcFZpZXdDb21wb25lbnQgfSBmcm9tICdqaW11LWFyY2dpcyc7XG5pbXBvcnQgdHlwZSB7IEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnO1xuaW1wb3J0IHsgdXNlVGltZUV4dGVudCB9IGZyb20gJy4vdXNlLXRpbWUtZXh0ZW50JztcbmltcG9ydCB7IHVzZURlYm91bmNlZFZhbHVlIH0gZnJvbSAnLi91c2UtZGVib3VuY2VkLXZhbHVlJztcbmltcG9ydCB7IHVzZUxheWVyRmlsdGVyIH0gZnJvbSAnLi91c2UtbGF5ZXItZmlsdGVyJztcbmltcG9ydCB7IG5lYXJlc3RTdG9wIH0gZnJvbSAnLi9tYXBwaW5nJztcbmltcG9ydCBTY3J1YmJlciBmcm9tICcuL3NjcnViYmVyJztcbmltcG9ydCBSYW5nZVNjcnViYmVyIGZyb20gJy4vcmFuZ2Utc2NydWJiZXInO1xuaW1wb3J0IHsgYXBwbHlGaWx0ZXIsIGJ1aWxkQ3Vyc29yV2hlcmUsIGJ1aWxkV2luZG93V2hlcmUgfSBmcm9tICcuL2ZpbHRlcnMnO1xuaW1wb3J0IHsgQ29uZmlnLCBERUZBVUxUX0hPUklaT05UQUxfUEFERElORywgREVGQVVMVF9WRVJUSUNBTF9QQURESU5HIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCAnLi9zdHlsZS5jc3MnO1xuXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlQ2FsbGJhY2sgfSA9IFJlYWN0O1xuXG4vLyBEZWJvdW5jZSBmb3IgZGF0YSBzb3VyY2UgcXVlcmllczsgbXVzdCBzdGF5IGJlbG93IHRoZSAxMDBtcyBtaW5pbXVtIHBsYXliYWNrIHN0ZXAuXG5jb25zdCBGSUxURVJfREVCT1VOQ0VfTVMgPSA4MDtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gV2lkZ2V0KHByb3BzOiBBbGxXaWRnZXRQcm9wczxDb25maWc+KSB7XG4gIGNvbnN0IGNvbmZpZyA9IHByb3BzLmNvbmZpZztcbiAgY29uc3QgdXNlRGF0YVNvdXJjZSA9IHByb3BzLnVzZURhdGFTb3VyY2VzPy5bMF07XG4gIGNvbnN0IG1hcFdpZGdldElkID0gcHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5bMF07XG4gIGNvbnN0IFtqaW11TWFwVmlldywgc2V0SmltdU1hcFZpZXddID0gdXNlU3RhdGU8SmltdU1hcFZpZXcgfCBudWxsPihudWxsKTtcblxuICBjb25zdCBvbkFjdGl2ZVZpZXdDaGFuZ2UgPSB1c2VDYWxsYmFjaygodmlldzogSmltdU1hcFZpZXcpID0+IHtcbiAgICBzZXRKaW11TWFwVmlldyh2aWV3ID8/IG51bGwpO1xuICB9LCBbXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2XG4gICAgICBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtZnJhbWVcIlxuICAgICAgc3R5bGU9e3tcbiAgICAgICAgd2lkdGg6IGNvbmZpZy53aWR0aCB8fCAnMTAwJScsXG4gICAgICAgIGhlaWdodDogY29uZmlnLmhlaWdodCB8fCAnMTAwJScsXG4gICAgICAgIHBhZGRpbmdJbmxpbmU6IGNvbmZpZy5ob3Jpem9udGFsUGFkZGluZyA/PyBERUZBVUxUX0hPUklaT05UQUxfUEFERElORyxcbiAgICAgICAgcGFkZGluZ0Jsb2NrOiBjb25maWcudmVydGljYWxQYWRkaW5nID8/IERFRkFVTFRfVkVSVElDQUxfUEFERElOR1xuICAgICAgfX1cbiAgICA+XG4gICAgICB7LyogT3B0aW9uYWwgbWFwLCB1c2VkIGZvciBpbnN0YW50IGNsaWVudC1zaWRlIExheWVyVmlldyBmaWx0ZXJpbmcuICovfVxuICAgICAge3VzZURhdGFTb3VyY2UgJiYgbWFwV2lkZ2V0SWQgJiYgKFxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdub25lJyB9fT5cbiAgICAgICAgICA8SmltdU1hcFZpZXdDb21wb25lbnQgdXNlTWFwV2lkZ2V0SWQ9e21hcFdpZGdldElkfSBvbkFjdGl2ZVZpZXdDaGFuZ2U9e29uQWN0aXZlVmlld0NoYW5nZX0gLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgICAge3VzZURhdGFTb3VyY2UgPyAoXG4gICAgICAgIDxEYXRhU291cmNlQ29tcG9uZW50IHVzZURhdGFTb3VyY2U9e3VzZURhdGFTb3VyY2V9IHdpZGdldElkPXtwcm9wcy5pZH0+XG4gICAgICAgICAgeyhkcykgPT4gKFxuICAgICAgICAgICAgPFRpbWVsaW5lQm9keVxuICAgICAgICAgICAgICBkcz17ZHMgYXMgRmVhdHVyZUxheWVyRGF0YVNvdXJjZX1cbiAgICAgICAgICAgICAgY29uZmlnPXtjb25maWd9XG4gICAgICAgICAgICAgIHdpZGdldElkPXtwcm9wcy5pZH1cbiAgICAgICAgICAgICAgamltdU1hcFZpZXc9e21hcFdpZGdldElkID8gamltdU1hcFZpZXcgOiBudWxsfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICApfVxuICAgICAgICA8L0RhdGFTb3VyY2VDb21wb25lbnQ+XG4gICAgICApIDogPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtc3RhdHVzXCI+U2VsZWN0IGEgZGF0YSBzb3VyY2UgaW4gdGhlIHdpZGdldCBzZXR0aW5ncy48L2Rpdj59XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmludGVyZmFjZSBUaW1lbGluZUJvZHlQcm9wcyB7XG4gIGRzOiBGZWF0dXJlTGF5ZXJEYXRhU291cmNlO1xuICBjb25maWc6IENvbmZpZztcbiAgd2lkZ2V0SWQ6IHN0cmluZztcbiAgamltdU1hcFZpZXc6IEppbXVNYXBWaWV3IHwgbnVsbDtcbn1cblxuZnVuY3Rpb24gVGltZWxpbmVCb2R5KHByb3BzOiBUaW1lbGluZUJvZHlQcm9wcykge1xuICBjb25zdCB7IGRzLCBjb25maWcsIHdpZGdldElkLCBqaW11TWFwVmlldyB9ID0gcHJvcHM7XG4gIGNvbnN0IGZpbHRlck1vZGUgPSBjb25maWcuZmlsdGVyTW9kZSA/PyAnd2luZG93JztcbiAgY29uc3QgaXNXaW5kb3cgPSBmaWx0ZXJNb2RlID09PSAnd2luZG93JztcbiAgY29uc3QgeyBleHRlbnQsIHN0b3BzLCBsb2FkaW5nLCBlcnJvciB9ID0gdXNlVGltZUV4dGVudChkcywgY29uZmlnLnRpbWVGaWVsZCwgY29uZmlnLnN0b3BHcmFudWxhcml0eSk7XG5cbiAgLy8gQm90aCBkZWNsYXJlZCB1bmNvbmRpdGlvbmFsbHkgdG8ga2VlcCBob29rIG9yZGVyIHN0YWJsZS5cbiAgY29uc3QgW2N1cnNvckRhdGUsIHNldEN1cnNvckRhdGVdID0gdXNlU3RhdGU8RGF0ZSB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbd2luZG93UmFuZ2UsIHNldFdpbmRvd1JhbmdlXSA9IHVzZVN0YXRlPFtEYXRlLCBEYXRlXSB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbcGxheWluZywgc2V0UGxheWluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIC8vIFJ1bnRpbWUgbG9vcCB0b2dnbGUsIHNlZWRlZCBmcm9tIGNvbmZpZy5cbiAgY29uc3QgW2xvb3AsIHNldExvb3BdID0gdXNlU3RhdGUoY29uZmlnLmxvb3ApO1xuICAvLyBSdW50aW1lIGZpbHRlciB0b2dnbGU7IHRoZSB0aW1lbGluZSBzdGF5cyB1c2FibGUgd2hpbGUgb2ZmLlxuICBjb25zdCBbZmlsdGVyRW5hYmxlZCwgc2V0RmlsdGVyRW5hYmxlZF0gPSB1c2VTdGF0ZShjb25maWcuZmlsdGVyRW5hYmxlZCA/PyB0cnVlKTtcbiAgY29uc3QgaW50ZXJ2YWxSZWYgPSB1c2VSZWY8bnVtYmVyIHwgbnVsbD4obnVsbCk7XG5cbiAgLy8gT25seSB0aGUgZGF0YSBzb3VyY2UgZmlsdGVyIHJlYWRzIHRoZSBkZWJvdW5jZWQgdmFsdWVzLlxuICBjb25zdCBkZWJvdW5jZWRDdXJzb3JEYXRlID0gdXNlRGVib3VuY2VkVmFsdWUoY3Vyc29yRGF0ZSwgRklMVEVSX0RFQk9VTkNFX01TKTtcbiAgY29uc3QgZGVib3VuY2VkV2luZG93UmFuZ2UgPSB1c2VEZWJvdW5jZWRWYWx1ZSh3aW5kb3dSYW5nZSwgRklMVEVSX0RFQk9VTkNFX01TKTtcblxuICAvLyBSZXN0b3JlIHRoZSBjb25maWd1cmVkIHN0YXJ0IGFuZCBpdHMgYWRqYWNlbnQgc3RvcCBmb3Igd2luZG93IG1vZGUuXG4gIGNvbnN0IHJlc2V0VGltZWxpbmUgPSB1c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgaWYgKCFleHRlbnQgfHwgIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuXG4gICAgbGV0IGFuY2hvcjogRGF0ZTtcbiAgICBpZiAoY29uZmlnLnN0YXJ0UG9zaXRpb24gPT09ICduZXdlc3QnKSB7XG4gICAgICBhbmNob3IgPSBleHRlbnRbMV07XG4gICAgfSBlbHNlIGlmIChjb25maWcuc3RhcnRQb3NpdGlvbiA9PT0gJ2N1c3RvbScgJiYgY29uZmlnLmN1c3RvbVN0YXJ0RGF0ZSkge1xuICAgICAgY29uc3QgY3VzdG9tID0gbmV3IERhdGUoY29uZmlnLmN1c3RvbVN0YXJ0RGF0ZSk7XG4gICAgICBhbmNob3IgPSBpc05hTihjdXN0b20uZ2V0VGltZSgpKSA/IGV4dGVudFswXSA6IG5lYXJlc3RTdG9wKGN1c3RvbSwgc3RvcHMpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhbmNob3IgPSBleHRlbnRbMF07XG4gICAgfVxuICAgIHNldFBsYXlpbmcoZmFsc2UpO1xuICAgIHNldEN1cnNvckRhdGUoYW5jaG9yKTtcblxuICAgIGNvbnN0IGFuY2hvcklkeCA9IE1hdGgubWF4KDAsIHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBhbmNob3IuZ2V0VGltZSgpKSk7XG4gICAgaWYgKGNvbmZpZy5zdGFydFBvc2l0aW9uID09PSAnbmV3ZXN0Jykge1xuICAgICAgY29uc3QgZW5kSWR4ID0gYW5jaG9ySWR4O1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBNYXRoLm1heCgwLCBlbmRJZHggLSAxKTtcbiAgICAgIHNldFdpbmRvd1JhbmdlKFtzdG9wc1tzdGFydElkeF0sIHN0b3BzW2VuZElkeF1dKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc3RhcnRJZHggPSBhbmNob3JJZHg7XG4gICAgICBjb25zdCBlbmRJZHggPSBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBzdGFydElkeCArIDEpO1xuICAgICAgc2V0V2luZG93UmFuZ2UoW3N0b3BzW3N0YXJ0SWR4XSwgc3RvcHNbZW5kSWR4XV0pO1xuICAgIH1cbiAgfSwgW2V4dGVudCwgc3RvcHMsIGNvbmZpZy5zdGFydFBvc2l0aW9uLCBjb25maWcuY3VzdG9tU3RhcnREYXRlXSk7XG5cbiAgdXNlRWZmZWN0KHJlc2V0VGltZWxpbmUsIFtyZXNldFRpbWVsaW5lXSk7XG5cbiAgY29uc3QgZ2V0V2hlcmUgPSAoZGF0ZTogRGF0ZSB8IG51bGwsIHJhbmdlOiBbRGF0ZSwgRGF0ZV0gfCBudWxsKTogc3RyaW5nIHwgbnVsbCA9PiB7XG4gICAgY29uc3QgeyB0aW1lRmllbGQsIHN0b3BHcmFudWxhcml0eSB9ID0gY29uZmlnO1xuICAgIGlmICghdGltZUZpZWxkIHx8ICFmaWx0ZXJFbmFibGVkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoaXNXaW5kb3cpIHtcbiAgICAgIHJldHVybiByYW5nZSA/IGJ1aWxkV2luZG93V2hlcmUodGltZUZpZWxkLCByYW5nZVswXSwgcmFuZ2VbMV0sIHN0b3BHcmFudWxhcml0eSkgOiBudWxsO1xuICAgIH1cbiAgICBpZiAoIWRhdGUpIHJldHVybiBudWxsO1xuICAgIGlmIChmaWx0ZXJNb2RlID09PSAnY3VtdWxhdGl2ZScpIHtcbiAgICAgIHJldHVybiBleHRlbnQgPyBidWlsZFdpbmRvd1doZXJlKHRpbWVGaWVsZCwgZXh0ZW50WzBdLCBkYXRlLCBzdG9wR3JhbnVsYXJpdHkpIDogbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIGJ1aWxkQ3Vyc29yV2hlcmUodGltZUZpZWxkLCBkYXRlLCBzdG9wR3JhbnVsYXJpdHkpO1xuICB9O1xuXG4gIGNvbnN0IGRlYm91bmNlZFdoZXJlID0gZ2V0V2hlcmUoZGVib3VuY2VkQ3Vyc29yRGF0ZSwgZGVib3VuY2VkV2luZG93UmFuZ2UpO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghZHMgfHwgIWNvbmZpZy50aW1lRmllbGQpIHJldHVybjtcbiAgICBjb25zdCB3aGVyZSA9IGZpbHRlckVuYWJsZWQgPyBkZWJvdW5jZWRXaGVyZSA6ICcxPTEnO1xuICAgIGlmICh3aGVyZSAhPT0gbnVsbCkgYXBwbHlGaWx0ZXIoZHMsIHdoZXJlLCB3aWRnZXRJZCk7XG4gIH0sIFtkZWJvdW5jZWRXaGVyZSwgZHMsIGNvbmZpZy50aW1lRmllbGQsIGZpbHRlckVuYWJsZWQsIHdpZGdldElkXSk7XG5cbiAgLy8gQXBwbHkgdGhlIHNhbWUgZmlsdGVyIGluc3RhbnRseSB0byB0aGUgbWFwJ3MgTGF5ZXJWaWV3LlxuICBjb25zdCBsaXZlV2hlcmUgPSBnZXRXaGVyZShjdXJzb3JEYXRlLCB3aW5kb3dSYW5nZSk7XG4gIHVzZUxheWVyRmlsdGVyKGppbXVNYXBWaWV3LCAoZHMgYXMgYW55KT8ubGF5ZXIsIGxpdmVXaGVyZSk7XG5cbiAgLy8gUGxheWJhY2sgbW92ZXMgZm9yd2FyZCBpbiB0aW1lIHJlZ2FyZGxlc3Mgb2YgYHJldmVyc2VgOyB3aW5kb3cgbW9kZSBrZWVwcyBpdHMgZ2FwLlxuICBjb25zdCBzdGVwRm9yd2FyZCA9IHVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICBpZiAoIWlzV2luZG93KSB7XG4gICAgICBzZXRDdXJzb3JEYXRlKHByZXZEYXRlID0+IHtcbiAgICAgICAgaWYgKCFwcmV2RGF0ZSB8fCAhc3RvcHMubGVuZ3RoKSByZXR1cm4gcHJldkRhdGU7XG4gICAgICAgIGNvbnN0IGlkeCA9IHN0b3BzLmZpbmRJbmRleChzID0+IHMuZ2V0VGltZSgpID09PSBwcmV2RGF0ZS5nZXRUaW1lKCkpO1xuICAgICAgICBjb25zdCBuZXh0SWR4ID0gaWR4ICsgMTtcbiAgICAgICAgaWYgKG5leHRJZHggPj0gc3RvcHMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKGxvb3ApIHJldHVybiBzdG9wc1swXTtcbiAgICAgICAgICBzZXRQbGF5aW5nKGZhbHNlKTtcbiAgICAgICAgICByZXR1cm4gcHJldkRhdGU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHN0b3BzW25leHRJZHhdO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNldFdpbmRvd1JhbmdlKHByZXZSYW5nZSA9PiB7XG4gICAgICAgIGlmICghcHJldlJhbmdlIHx8ICFzdG9wcy5sZW5ndGgpIHJldHVybiBwcmV2UmFuZ2U7XG4gICAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IHByZXZSYW5nZVswXS5nZXRUaW1lKCkpO1xuICAgICAgICBjb25zdCBlbmRJZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gcHJldlJhbmdlWzFdLmdldFRpbWUoKSk7XG4gICAgICAgIGNvbnN0IGdhcCA9IGVuZElkeCAtIHN0YXJ0SWR4O1xuICAgICAgICBjb25zdCBuZXh0RW5kSWR4ID0gZW5kSWR4ICsgMTtcbiAgICAgICAgaWYgKG5leHRFbmRJZHggPj0gc3RvcHMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKGxvb3ApIHJldHVybiBbc3RvcHNbMF0sIHN0b3BzW01hdGgubWluKGdhcCwgc3RvcHMubGVuZ3RoIC0gMSldXTtcbiAgICAgICAgICBzZXRQbGF5aW5nKGZhbHNlKTtcbiAgICAgICAgICByZXR1cm4gcHJldlJhbmdlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBbc3RvcHNbc3RhcnRJZHggKyAxXSwgc3RvcHNbbmV4dEVuZElkeF1dO1xuICAgICAgfSk7XG4gICAgfVxuICB9LCBbaXNXaW5kb3csIHN0b3BzLCBsb29wXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzdGVwTXMgPSBNYXRoLm1heCgxMDAsIChjb25maWcucGxheWJhY2tTcGVlZFNlY29uZHMgPz8gMSkgKiAxMDAwKTtcbiAgICBpZiAocGxheWluZykge1xuICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IHdpbmRvdy5zZXRJbnRlcnZhbChzdGVwRm9yd2FyZCwgc3RlcE1zKTtcbiAgICB9IGVsc2UgaWYgKGludGVydmFsUmVmLmN1cnJlbnQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKGludGVydmFsUmVmLmN1cnJlbnQpO1xuICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IG51bGw7XG4gICAgfVxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAoaW50ZXJ2YWxSZWYuY3VycmVudCAhPT0gbnVsbCkge1xuICAgICAgICB3aW5kb3cuY2xlYXJJbnRlcnZhbChpbnRlcnZhbFJlZi5jdXJyZW50KTtcbiAgICAgICAgaW50ZXJ2YWxSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICB9XG4gICAgfTtcbiAgfSwgW3BsYXlpbmcsIHN0ZXBGb3J3YXJkLCBjb25maWcucGxheWJhY2tTcGVlZFNlY29uZHNdKTtcblxuICAvLyBQcmV2L25leHQgYnV0dG9uczsgcGF1c2VzIHBsYXliYWNrIGFuZCBrZWVwcyB0aGUgd2luZG93IGdhcCBmaXhlZC5cbiAgY29uc3Qgc3RlcEJ5ID0gKGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICBpZiAoIXN0b3BzLmxlbmd0aCkgcmV0dXJuO1xuICAgIHNldFBsYXlpbmcoZmFsc2UpO1xuICAgIGlmICghaXNXaW5kb3cpIHtcbiAgICAgIGlmICghY3Vyc29yRGF0ZSkgcmV0dXJuO1xuICAgICAgY29uc3QgaWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IGN1cnNvckRhdGUuZ2V0VGltZSgpKTtcbiAgICAgIGNvbnN0IG5leHRJZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihzdG9wcy5sZW5ndGggLSAxLCBpZHggKyBkZWx0YSkpO1xuICAgICAgc2V0Q3Vyc29yRGF0ZShzdG9wc1tuZXh0SWR4XSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICghd2luZG93UmFuZ2UpIHJldHVybjtcbiAgICAgIGNvbnN0IHN0YXJ0SWR4ID0gc3RvcHMuZmluZEluZGV4KHMgPT4gcy5nZXRUaW1lKCkgPT09IHdpbmRvd1JhbmdlWzBdLmdldFRpbWUoKSk7XG4gICAgICBjb25zdCBlbmRJZHggPSBzdG9wcy5maW5kSW5kZXgocyA9PiBzLmdldFRpbWUoKSA9PT0gd2luZG93UmFuZ2VbMV0uZ2V0VGltZSgpKTtcbiAgICAgIGNvbnN0IGdhcCA9IGVuZElkeCAtIHN0YXJ0SWR4O1xuICAgICAgbGV0IG5leHRTdGFydElkeCA9IHN0YXJ0SWR4ICsgZGVsdGE7XG4gICAgICBsZXQgbmV4dEVuZElkeCA9IGVuZElkeCArIGRlbHRhO1xuICAgICAgaWYgKG5leHRTdGFydElkeCA8IDApIHtcbiAgICAgICAgbmV4dFN0YXJ0SWR4ID0gMDtcbiAgICAgICAgbmV4dEVuZElkeCA9IE1hdGgubWluKHN0b3BzLmxlbmd0aCAtIDEsIGdhcCk7XG4gICAgICB9XG4gICAgICBpZiAobmV4dEVuZElkeCA+IHN0b3BzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgbmV4dEVuZElkeCA9IHN0b3BzLmxlbmd0aCAtIDE7XG4gICAgICAgIG5leHRTdGFydElkeCA9IE1hdGgubWF4KDAsIG5leHRFbmRJZHggLSBnYXApO1xuICAgICAgfVxuICAgICAgc2V0V2luZG93UmFuZ2UoW3N0b3BzW25leHRTdGFydElkeF0sIHN0b3BzW25leHRFbmRJZHhdXSk7XG4gICAgfVxuICB9O1xuXG4gIGlmICghY29uZmlnLnRpbWVGaWVsZCkge1xuICAgIHJldHVybiA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1zdGF0dXNcIj5DaG9vc2UgYSBkYXRlIGZpZWxkIGluIHRoZSB3aWRnZXQgc2V0dGluZ3MuPC9kaXY+O1xuICB9XG4gIGlmIChlcnJvcikge1xuICAgIHJldHVybiA8ZGl2IGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1zdGF0dXMgZXJyb3JcIj57ZXJyb3J9PC9kaXY+O1xuICB9XG4gIGlmIChsb2FkaW5nIHx8ICFleHRlbnQgfHwgKGlzV2luZG93ID8gIXdpbmRvd1JhbmdlIDogIWN1cnNvckRhdGUpKSB7XG4gICAgcmV0dXJuIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXN0YXR1c1wiPkxvYWRpbmcgdGltZWxpbmXigKY8L2Rpdj47XG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXdpZGdldFwiPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtZGF0ZVwiPlxuICAgICAgICB7aXNXaW5kb3dcbiAgICAgICAgICA/IHdpbmRvd1JhbmdlLm1hcChkYXRlID0+IGRhdGUudG9Mb2NhbGVEYXRlU3RyaW5nKCkpLmpvaW4oJyDigJMgJylcbiAgICAgICAgICA6IGN1cnNvckRhdGUudG9Mb2NhbGVEYXRlU3RyaW5nKCl9XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLXRvb2xiYXJcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiVGltZWxpbmUgY29udHJvbHNcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtY29udHJvbC1ncm91cCBjdXN0b20tdGltZWxpbmUtcGxheWJhY2tcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiUGxheWJhY2tcIj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtYnRuXCIgYXJpYS1sYWJlbD1cIlN0ZXAgdG8gcHJldmlvdXMgc3RvcFwiIG9uQ2xpY2s9eygpID0+IHN0ZXBCeSgtMSl9PlxuICAgICAgICAgICAgPFN0ZXBJY29uIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9XCJjdXN0b20tdGltZWxpbmUtYnRuIGN1c3RvbS10aW1lbGluZS1idG4tcGxheVwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPXtwbGF5aW5nID8gJ1BhdXNlJyA6ICdQbGF5J31cbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldFBsYXlpbmcocCA9PiAhcCl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAge3BsYXlpbmcgPyA8UGF1c2VJY29uIC8+IDogPFBsYXlJY29uIC8+fVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1idG5cIiBhcmlhLWxhYmVsPVwiU3RlcCB0byBuZXh0IHN0b3BcIiBvbkNsaWNrPXsoKSA9PiBzdGVwQnkoMSl9PlxuICAgICAgICAgICAgPFN0ZXBJY29uIGZsaXAgLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3VzdG9tLXRpbWVsaW5lLWNvbnRyb2wtZ3JvdXBcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiVGltZWxpbmUgb3B0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY2xhc3NOYW1lPXtgY3VzdG9tLXRpbWVsaW5lLWJ0biBjdXN0b20tdGltZWxpbmUtYnRuLWxvb3Ake2xvb3AgPyAnIGlzLWFjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkxvb3AgcGxheWJhY2tcIlxuICAgICAgICAgICAgYXJpYS1wcmVzc2VkPXtsb29wfVxuICAgICAgICAgICAgdGl0bGU9XCJMb29wIHBsYXliYWNrXCJcbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldExvb3AoZW5hYmxlZCA9PiAhZW5hYmxlZCl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPExvb3BJY29uIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9e2BjdXN0b20tdGltZWxpbmUtYnRuJHtmaWx0ZXJFbmFibGVkID8gJyBpcy1hY3RpdmUnIDogJyd9YH1cbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJBY3RpdmF0ZSB0aW1lbGluZSBmaWx0ZXJcIlxuICAgICAgICAgICAgYXJpYS1wcmVzc2VkPXtmaWx0ZXJFbmFibGVkfVxuICAgICAgICAgICAgdGl0bGU9e2ZpbHRlckVuYWJsZWQgPyAnVHVybiBvZmYgdGltZWxpbmUgZmlsdGVyaW5nJyA6ICdUdXJuIG9uIHRpbWVsaW5lIGZpbHRlcmluZyd9XG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRGaWx0ZXJFbmFibGVkKGVuYWJsZWQgPT4gIWVuYWJsZWQpfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxDbG9ja0ljb24gLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImN1c3RvbS10aW1lbGluZS1idG5cIlxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIlJlc3RhcnQgdGltZWxpbmVcIlxuICAgICAgICAgICAgdGl0bGU9XCJSZXN0YXJ0IHRpbWVsaW5lXCJcbiAgICAgICAgICAgIG9uQ2xpY2s9e3Jlc2V0VGltZWxpbmV9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPFJlc2V0SWNvbiAvPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgeyFpc1dpbmRvdyA/IChcbiAgICAgICAgPFNjcnViYmVyXG4gICAgICAgICAgZXh0ZW50PXtleHRlbnR9XG4gICAgICAgICAgc3RvcHM9e3N0b3BzfVxuICAgICAgICAgIHJldmVyc2U9e2NvbmZpZy5yZXZlcnNlfVxuICAgICAgICAgIGN1cnJlbnREYXRlPXtjdXJzb3JEYXRlfVxuICAgICAgICAgIG9uQ2hhbmdlPXsoZCkgPT4geyBzZXRQbGF5aW5nKGZhbHNlKTsgc2V0Q3Vyc29yRGF0ZShkKTsgfX1cbiAgICAgICAgLz5cbiAgICAgICkgOiAoXG4gICAgICAgIDxSYW5nZVNjcnViYmVyXG4gICAgICAgICAgZXh0ZW50PXtleHRlbnR9XG4gICAgICAgICAgc3RvcHM9e3N0b3BzfVxuICAgICAgICAgIHJldmVyc2U9e2NvbmZpZy5yZXZlcnNlfVxuICAgICAgICAgIHN0YXJ0PXt3aW5kb3dSYW5nZVswXX1cbiAgICAgICAgICBlbmQ9e3dpbmRvd1JhbmdlWzFdfVxuICAgICAgICAgIG9uQ2hhbmdlPXsocywgZSkgPT4geyBzZXRQbGF5aW5nKGZhbHNlKTsgc2V0V2luZG93UmFuZ2UoW3MsIGVdKTsgfX1cbiAgICAgICAgLz5cbiAgICAgICl9XG4gICAgPC9kaXY+XG4gICk7XG59XG5cbmZ1bmN0aW9uIFBsYXlJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAxNCAxNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPHBhdGggZD1cIk0zIDEuNSBMMTIgNyBMMyAxMi41IFpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gUGF1c2VJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAxNCAxNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPHJlY3QgeD1cIjIuNVwiIHk9XCIxLjVcIiB3aWR0aD1cIjMuMlwiIGhlaWdodD1cIjExXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIC8+XG4gICAgICA8cmVjdCB4PVwiOC4zXCIgeT1cIjEuNVwiIHdpZHRoPVwiMy4yXCIgaGVpZ2h0PVwiMTFcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuLy8gXCJTa2lwIHByZXZpb3VzXCIgZ2x5cGg7IG1pcnJvcmVkIHdpdGggYGZsaXBgIGZvciBcInNraXAgbmV4dFwiLlxuZnVuY3Rpb24gU3RlcEljb24ocHJvcHM6IHsgZmxpcD86IGJvb2xlYW4gfSkge1xuICByZXR1cm4gKFxuICAgIDxzdmdcbiAgICAgIHdpZHRoPVwiMTRcIlxuICAgICAgaGVpZ2h0PVwiMTRcIlxuICAgICAgdmlld0JveD1cIjAgMCAxNCAxNFwiXG4gICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgc3R5bGU9e3Byb3BzLmZsaXAgPyB7IHRyYW5zZm9ybTogJ3NjYWxlWCgtMSknIH0gOiB1bmRlZmluZWR9XG4gICAgPlxuICAgICAgPHBhdGggZD1cIk0xMC41IDEuNSBMMyA3IEwxMC41IDEyLjUgWlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiAvPlxuICAgICAgPHJlY3QgeD1cIjEuNVwiIHk9XCIxLjVcIiB3aWR0aD1cIjEuNlwiIGhlaWdodD1cIjExXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbmZ1bmN0aW9uIENsb2NrSWNvbigpIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxNFwiIHZpZXdCb3g9XCIwIDAgMTQgMTRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZVdpZHRoPVwiMS4zXCI+XG4gICAgICA8Y2lyY2xlIGN4PVwiN1wiIGN5PVwiN1wiIHI9XCI1LjVcIiAvPlxuICAgICAgPHBhdGggZD1cIk03IDMuNyBWNyBMOS40IDguNFwiIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIiAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuXG5mdW5jdGlvbiBSZXNldEljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2ZyB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTRcIiB2aWV3Qm94PVwiMCAwIDE0IDE0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2VXaWR0aD1cIjEuM1wiPlxuICAgICAgPHBhdGggZD1cIk0yIDYgQTUgNSAwIDEgMSAyLjggMTAgTTIgMi41IFY2IEg1LjVcIiBzdHJva2VMaW5lY2FwPVwicm91bmRcIiBzdHJva2VMaW5lam9pbj1cInJvdW5kXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gTG9vcEljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2ZyB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTRcIiB2aWV3Qm94PVwiMCAwIDE0IDE0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwiTTIgNi41IEE1IDUgMCAwIDEgMTEuNSA0IE0xMS41IDQgVjEuMiBNMTEuNSA0IEg4LjdcbiAgICAgICAgICAgTTEyIDcuNSBBNSA1IDAgMCAxIDIuNSAxMCBNMi41IDEwIFYxMi44IE0yLjUgMTAgSDUuM1wiXG4gICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjNcIlxuICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9