function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"], {
  /***/
  "./$$_lazy_route_resource lazy recursive":
  /*!******************************************************!*\
    !*** ./$$_lazy_route_resource lazy namespace object ***!
    \******************************************************/

  /*! no static exports found */

  /***/
  function $$_lazy_route_resourceLazyRecursive(module, exports) {
    function webpackEmptyAsyncContext(req) {
      // Here Promise.resolve().then() is used instead of new Promise() to prevent
      // uncaught exception popping up in devtools
      return Promise.resolve().then(function () {
        var e = new Error("Cannot find module '" + req + "'");
        e.code = 'MODULE_NOT_FOUND';
        throw e;
      });
    }

    webpackEmptyAsyncContext.keys = function () {
      return [];
    };

    webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
    module.exports = webpackEmptyAsyncContext;
    webpackEmptyAsyncContext.id = "./$$_lazy_route_resource lazy recursive";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/account/account.component.html":
  /*!**************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/account/account.component.html ***!
    \**************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppAccountAccountComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"loginMainPanel\">\n    <h3 class=\"accountTitle\">House Co.</h3>\n    <button [routerLink]=\"[{ outlets: { account: ['register'] } }]\" type=\"button\" class=\"btn btn-primary\">register</button>\n    <a [routerLink]=\"[{ outlets: { account: ['login'] } }]\" type=\"btn btn-primary\">login</a>\n    <router-outlet name=\"account\"></router-outlet>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/account/login/login.component.html":
  /*!******************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/account/login/login.component.html ***!
    \******************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppAccountLoginLoginComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>login works!</p>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/account/register/register.component.html":
  /*!************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/account/register/register.component.html ***!
    \************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppAccountRegisterRegisterComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"container\">\n    <div class=\"row\">\n        <span>{{validation}}</span>\n        <div class=\"inputGroup\">\n            <div class=\"inputGroupBegin\">\n                <span class=\"\">User Name</span>\n            </div>\n            <div class=\"inputGroupContent\">\n                <input [(ngModel)]=\"userName\" type=\"text\" class=\"inputGroupText\" />\n            </div>\n        </div>\n        <div class=\"inputGroup\">\n            <div class=\"inputGroupBegin\">\n                <span>Password</span>\n            </div>\n            <div class=\"inputGroupContent\">\n                <input [(ngModel)]=\"password\" type=\"text\" class=\"inputGroupText\" />\n            </div>\n        </div>\n        <div class=\"inputGroup\">\n            <div class=\"inputGroupBegin\">\n                <span>Confirm</span>\n            </div>\n            <div class=\"inputGroupContent\">\n                <input [(ngModel)]=\"confirmPassword\" type=\"text\" class=\"inputGroupText\" />\n            </div>\n        </div>\n        <button class=\"dimondBtn\" (click)=\"createUser();\"><span>Create User</span></button>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html":
  /*!**************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html ***!
    \**************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppAppComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<app-navbar></app-navbar>\r\n<div class=\"backdrop\">\r\n    <router-outlet></router-outlet>\r\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/house-thread/house-thread.component.html":
  /*!************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/house-thread/house-thread.component.html ***!
    \************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppHouseThreadHouseThreadComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>house-thread works!</p>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/navbar/navbar.component.html":
  /*!************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/navbar/navbar.component.html ***!
    \************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppNavbarNavbarComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<nav class=\"navbar navbar-expand-lg navbar-light bg-light\">\r\n    <a class=\"navbar-brand\" href=\"#\">Navbar</a>\r\n    <button class=\"navbar-toggler\" type=\"button\" data-toggle=\"collapse\" data-target=\"#navbarSupportedContent\" aria-controls=\"navbarSupportedContent\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\r\n    <span class=\"navbar-toggler-icon\"></span>\r\n  </button>\r\n\r\n    <div class=\"collapse navbar-collapse\" id=\"navbarSupportedContent\">\r\n        <ul class=\"navbar-nav mr-auto\">\r\n            <li class=\"nav-item active\">\r\n                <a class=\"nav-link\" href=\"#\">Home <span class=\"sr-only\">(current)</span></a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/account\" routerLinkActive=\"active\">Account</a>\r\n            </li>\r\n            <li class=\"nav-item dropdown\">\r\n                <a class=\"nav-link dropdown-toggle\" href=\"#\" id=\"navbarDropdown\" role=\"button\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\r\n          Dropdown\r\n        </a>\r\n                <div class=\"dropdown-menu\" aria-labelledby=\"navbarDropdown\">\r\n                    <a class=\"dropdown-item\" href=\"#\">Action</a>\r\n                    <a class=\"dropdown-item\" href=\"#\">Another action</a>\r\n                    <div class=\"dropdown-divider\"></div>\r\n                    <a class=\"dropdown-item\" href=\"#\">Something else here</a>\r\n                </div>\r\n            </li>\r\n        </ul>\r\n        <form class=\"form-inline my-2 my-lg-0\">\r\n            <input class=\"form-control mr-sm-2\" type=\"search\" placeholder=\"Search\" aria-label=\"Search\">\r\n            <button class=\"btn btn-outline-success my-2 my-sm-0\" type=\"submit\">Search</button>\r\n        </form>\r\n    </div>\r\n</nav>";
    /***/
  },

  /***/
  "./node_modules/tslib/tslib.es6.js":
  /*!*****************************************!*\
    !*** ./node_modules/tslib/tslib.es6.js ***!
    \*****************************************/

  /*! exports provided: __extends, __assign, __rest, __decorate, __param, __metadata, __awaiter, __generator, __exportStar, __values, __read, __spread, __spreadArrays, __await, __asyncGenerator, __asyncDelegator, __asyncValues, __makeTemplateObject, __importStar, __importDefault */

  /***/
  function node_modulesTslibTslibEs6Js(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__extends", function () {
      return __extends;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__assign", function () {
      return _assign;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__rest", function () {
      return __rest;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__decorate", function () {
      return __decorate;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__param", function () {
      return __param;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__metadata", function () {
      return __metadata;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__awaiter", function () {
      return __awaiter;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__generator", function () {
      return __generator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__exportStar", function () {
      return __exportStar;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__values", function () {
      return __values;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__read", function () {
      return __read;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__spread", function () {
      return __spread;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__spreadArrays", function () {
      return __spreadArrays;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__await", function () {
      return __await;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncGenerator", function () {
      return __asyncGenerator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncDelegator", function () {
      return __asyncDelegator;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__asyncValues", function () {
      return __asyncValues;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__makeTemplateObject", function () {
      return __makeTemplateObject;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__importStar", function () {
      return __importStar;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "__importDefault", function () {
      return __importDefault;
    });
    /*! *****************************************************************************
    Copyright (c) Microsoft Corporation. All rights reserved.
    Licensed under the Apache License, Version 2.0 (the "License"); you may not use
    this file except in compliance with the License. You may obtain a copy of the
    License at http://www.apache.org/licenses/LICENSE-2.0
    
    THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
    WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
    MERCHANTABLITY OR NON-INFRINGEMENT.
    
    See the Apache Version 2.0 License for specific language governing permissions
    and limitations under the License.
    ***************************************************************************** */

    /* global Reflect, Promise */


    var _extendStatics = function extendStatics(d, b) {
      _extendStatics = Object.setPrototypeOf || {
        __proto__: []
      } instanceof Array && function (d, b) {
        d.__proto__ = b;
      } || function (d, b) {
        for (var p in b) {
          if (b.hasOwnProperty(p)) d[p] = b[p];
        }
      };

      return _extendStatics(d, b);
    };

    function __extends(d, b) {
      _extendStatics(d, b);

      function __() {
        this.constructor = d;
      }

      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    }

    var _assign = function __assign() {
      _assign = Object.assign || function __assign(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];

          for (var p in s) {
            if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
        }

        return t;
      };

      return _assign.apply(this, arguments);
    };

    function __rest(s, e) {
      var t = {};

      for (var p in s) {
        if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
      }

      if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
      }
      return t;
    }

    function __decorate(decorators, target, key, desc) {
      var c = arguments.length,
          r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
          d;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) {
        if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
      }
      return c > 3 && r && Object.defineProperty(target, key, r), r;
    }

    function __param(paramIndex, decorator) {
      return function (target, key) {
        decorator(target, key, paramIndex);
      };
    }

    function __metadata(metadataKey, metadataValue) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
    }

    function __awaiter(thisArg, _arguments, P, generator) {
      return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject(e);
          }
        }

        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject(e);
          }
        }

        function step(result) {
          result.done ? resolve(result.value) : new P(function (resolve) {
            resolve(result.value);
          }).then(fulfilled, rejected);
        }

        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    }

    function __generator(thisArg, body) {
      var _ = {
        label: 0,
        sent: function sent() {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: []
      },
          f,
          y,
          t,
          g;
      return g = {
        next: verb(0),
        "throw": verb(1),
        "return": verb(2)
      }, typeof Symbol === "function" && (g[Symbol.iterator] = function () {
        return this;
      }), g;

      function verb(n) {
        return function (v) {
          return step([n, v]);
        };
      }

      function step(op) {
        if (f) throw new TypeError("Generator is already executing.");

        while (_) {
          try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];

            switch (op[0]) {
              case 0:
              case 1:
                t = op;
                break;

              case 4:
                _.label++;
                return {
                  value: op[1],
                  done: false
                };

              case 5:
                _.label++;
                y = op[1];
                op = [0];
                continue;

              case 7:
                op = _.ops.pop();

                _.trys.pop();

                continue;

              default:
                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                  _ = 0;
                  continue;
                }

                if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                  _.label = op[1];
                  break;
                }

                if (op[0] === 6 && _.label < t[1]) {
                  _.label = t[1];
                  t = op;
                  break;
                }

                if (t && _.label < t[2]) {
                  _.label = t[2];

                  _.ops.push(op);

                  break;
                }

                if (t[2]) _.ops.pop();

                _.trys.pop();

                continue;
            }

            op = body.call(thisArg, _);
          } catch (e) {
            op = [6, e];
            y = 0;
          } finally {
            f = t = 0;
          }
        }

        if (op[0] & 5) throw op[1];
        return {
          value: op[0] ? op[1] : void 0,
          done: true
        };
      }
    }

    function __exportStar(m, exports) {
      for (var p in m) {
        if (!exports.hasOwnProperty(p)) exports[p] = m[p];
      }
    }

    function __values(o) {
      var m = typeof Symbol === "function" && o[Symbol.iterator],
          i = 0;
      if (m) return m.call(o);
      return {
        next: function next() {
          if (o && i >= o.length) o = void 0;
          return {
            value: o && o[i++],
            done: !o
          };
        }
      };
    }

    function __read(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o),
          r,
          ar = [],
          e;

      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) {
          ar.push(r.value);
        }
      } catch (error) {
        e = {
          error: error
        };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }

      return ar;
    }

    function __spread() {
      for (var ar = [], i = 0; i < arguments.length; i++) {
        ar = ar.concat(__read(arguments[i]));
      }

      return ar;
    }

    function __spreadArrays() {
      for (var s = 0, i = 0, il = arguments.length; i < il; i++) {
        s += arguments[i].length;
      }

      for (var r = Array(s), k = 0, i = 0; i < il; i++) {
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) {
          r[k] = a[j];
        }
      }

      return r;
    }

    ;

    function __await(v) {
      return this instanceof __await ? (this.v = v, this) : new __await(v);
    }

    function __asyncGenerator(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g = generator.apply(thisArg, _arguments || []),
          i,
          q = [];
      return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () {
        return this;
      }, i;

      function verb(n) {
        if (g[n]) i[n] = function (v) {
          return new Promise(function (a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
      }

      function resume(n, v) {
        try {
          step(g[n](v));
        } catch (e) {
          settle(q[0][3], e);
        }
      }

      function step(r) {
        r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
      }

      function fulfill(value) {
        resume("next", value);
      }

      function reject(value) {
        resume("throw", value);
      }

      function settle(f, v) {
        if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
      }
    }

    function __asyncDelegator(o) {
      var i, p;
      return i = {}, verb("next"), verb("throw", function (e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function () {
        return this;
      }, i;

      function verb(n, f) {
        i[n] = o[n] ? function (v) {
          return (p = !p) ? {
            value: __await(o[n](v)),
            done: n === "return"
          } : f ? f(v) : v;
        } : f;
      }
    }

    function __asyncValues(o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m = o[Symbol.asyncIterator],
          i;
      return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () {
        return this;
      }, i);

      function verb(n) {
        i[n] = o[n] && function (v) {
          return new Promise(function (resolve, reject) {
            v = o[n](v), settle(resolve, reject, v.done, v.value);
          });
        };
      }

      function settle(resolve, reject, d, v) {
        Promise.resolve(v).then(function (v) {
          resolve({
            value: v,
            done: d
          });
        }, reject);
      }
    }

    function __makeTemplateObject(cooked, raw) {
      if (Object.defineProperty) {
        Object.defineProperty(cooked, "raw", {
          value: raw
        });
      } else {
        cooked.raw = raw;
      }

      return cooked;
    }

    ;

    function __importStar(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) for (var k in mod) {
        if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result.default = mod;
      return result;
    }

    function __importDefault(mod) {
      return mod && mod.__esModule ? mod : {
        default: mod
      };
    }
    /***/

  },

  /***/
  "./src/app/account/account.component.css":
  /*!***********************************************!*\
    !*** ./src/app/account/account.component.css ***!
    \***********************************************/

  /*! exports provided: default */

  /***/
  function srcAppAccountAccountComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".loginMainPanel {\r\n    position: fixed;\r\n    background-color: #fffeed;\r\n    border: 1px solid #fff;\r\n    border-radius: 4px;\r\n    width: 400px;\r\n    left: calc(50vw - 200px);\r\n    min-height: 600px;\r\n    top: 20vh;\r\n    padding: 50px 55px;\r\n    opacity: 0.95;\r\n    box-shadow: 0px 0px 22px 2px rgba(0, 0, 0, 0.75);\r\n}\r\n\r\n.accountTitle {\r\n    color: #1594ad;\r\n    font-family: Tafelschrift;\r\n    font-size: 45px;\r\n    cursor: default;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYWNjb3VudC9hY2NvdW50LmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxlQUFlO0lBQ2YseUJBQXlCO0lBQ3pCLHNCQUFzQjtJQUN0QixrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLHdCQUF3QjtJQUN4QixpQkFBaUI7SUFDakIsU0FBUztJQUNULGtCQUFrQjtJQUNsQixhQUFhO0lBQ2IsZ0RBQWdEO0FBQ3BEOztBQUVBO0lBQ0ksY0FBYztJQUNkLHlCQUF5QjtJQUN6QixlQUFlO0lBQ2YsZUFBZTtBQUNuQiIsImZpbGUiOiJzcmMvYXBwL2FjY291bnQvYWNjb3VudC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmxvZ2luTWFpblBhbmVsIHtcclxuICAgIHBvc2l0aW9uOiBmaXhlZDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZlZWQ7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZmZmO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xyXG4gICAgd2lkdGg6IDQwMHB4O1xyXG4gICAgbGVmdDogY2FsYyg1MHZ3IC0gMjAwcHgpO1xyXG4gICAgbWluLWhlaWdodDogNjAwcHg7XHJcbiAgICB0b3A6IDIwdmg7XHJcbiAgICBwYWRkaW5nOiA1MHB4IDU1cHg7XHJcbiAgICBvcGFjaXR5OiAwLjk1O1xyXG4gICAgYm94LXNoYWRvdzogMHB4IDBweCAyMnB4IDJweCByZ2JhKDAsIDAsIDAsIDAuNzUpO1xyXG59XHJcblxyXG4uYWNjb3VudFRpdGxlIHtcclxuICAgIGNvbG9yOiAjMTU5NGFkO1xyXG4gICAgZm9udC1mYW1pbHk6IFRhZmVsc2NocmlmdDtcclxuICAgIGZvbnQtc2l6ZTogNDVweDtcclxuICAgIGN1cnNvcjogZGVmYXVsdDtcclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/account/account.component.ts":
  /*!**********************************************!*\
    !*** ./src/app/account/account.component.ts ***!
    \**********************************************/

  /*! exports provided: AccountComponent */

  /***/
  function srcAppAccountAccountComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AccountComponent", function () {
      return AccountComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var AccountComponent =
    /*#__PURE__*/
    function () {
      function AccountComponent() {
        _classCallCheck(this, AccountComponent);
      }

      _createClass(AccountComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return AccountComponent;
    }();

    AccountComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-account',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./account.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/account/account.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./account.component.css */
      "./src/app/account/account.component.css")).default]
    })], AccountComponent);
    /***/
  },

  /***/
  "./src/app/account/account.module.ts":
  /*!*******************************************!*\
    !*** ./src/app/account/account.module.ts ***!
    \*******************************************/

  /*! exports provided: AccountModule */

  /***/
  function srcAppAccountAccountModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AccountModule", function () {
      return AccountModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/common */
    "./node_modules/@angular/common/__ivy_ngcc__/fesm2015/common.js");
    /* harmony import */


    var _register_register_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./register/register.component */
    "./src/app/account/register/register.component.ts");
    /* harmony import */


    var _login_login_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./login/login.component */
    "./src/app/account/login/login.component.ts");
    /* harmony import */


    var _account_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./account.component */
    "./src/app/account/account.component.ts");
    /* harmony import */


    var _app_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../app-routing.module */
    "./src/app/app-routing.module.ts");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");

    var AccountModule = function AccountModule() {
      _classCallCheck(this, AccountModule);
    };

    AccountModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_register_register_component__WEBPACK_IMPORTED_MODULE_3__["RegisterComponent"], _login_login_component__WEBPACK_IMPORTED_MODULE_4__["LoginComponent"], _account_component__WEBPACK_IMPORTED_MODULE_5__["AccountComponent"]],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _app_routing_module__WEBPACK_IMPORTED_MODULE_6__["AppRoutingModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormsModule"]],
      exports: [_account_component__WEBPACK_IMPORTED_MODULE_5__["AccountComponent"]]
    })], AccountModule);
    /***/
  },

  /***/
  "./src/app/account/login/login.component.css":
  /*!***************************************************!*\
    !*** ./src/app/account/login/login.component.css ***!
    \***************************************************/

  /*! exports provided: default */

  /***/
  function srcAppAccountLoginLoginComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2FjY291bnQvbG9naW4vbG9naW4uY29tcG9uZW50LmNzcyJ9 */";
    /***/
  },

  /***/
  "./src/app/account/login/login.component.ts":
  /*!**************************************************!*\
    !*** ./src/app/account/login/login.component.ts ***!
    \**************************************************/

  /*! exports provided: LoginComponent */

  /***/
  function srcAppAccountLoginLoginComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LoginComponent", function () {
      return LoginComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var LoginComponent =
    /*#__PURE__*/
    function () {
      function LoginComponent() {
        _classCallCheck(this, LoginComponent);
      }

      _createClass(LoginComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return LoginComponent;
    }();

    LoginComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-login',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./login.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/account/login/login.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./login.component.css */
      "./src/app/account/login/login.component.css")).default]
    })], LoginComponent);
    /***/
  },

  /***/
  "./src/app/account/register/register.component.css":
  /*!*********************************************************!*\
    !*** ./src/app/account/register/register.component.css ***!
    \*********************************************************/

  /*! exports provided: default */

  /***/
  function srcAppAccountRegisterRegisterComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".inputGroup {\r\n    width: 100%;\r\n    flex-wrap: nowrap;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    position: relative;\r\n    margin-bottom: 20px;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin {\r\n    padding: 2px 10px;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    color: #006a80;\r\n    border-right: 1px solid #1594ad;\r\n    border-bottom: 1px solid #1594ad;\r\n    float: left;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    white-space: nowrap;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin>span {\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n}\r\n\r\n.inputGroup>.inputGroupContent {\r\n    margin-left: 5px;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    border-top: 1px solid #1594ad;\r\n    border-left: 1px solid #1594ad;\r\n    width: 100%;\r\n    -webkit-box-flex: 1;\r\n            flex: 1 1 auto;\r\n}\r\n\r\n.inputGroup>.inputGroupContent>.inputGroupText {\r\n    color: #006a80;\r\n    margin: 3px 15px;\r\n    margin-bottom: 0px;\r\n    padding: 0;\r\n    border: none;\r\n    background-color: transparent;\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n    width: 100%;\r\n}\r\n\r\n.inputGroup .inputGroupText:focus {\r\n    outline: none;\r\n    border-bottom: 1px solid #1594ad !important;\r\n}\r\n\r\n.dimondBtn {\r\n    padding: 0;\r\n    border: none;\r\n    width: 190px;\r\n    height: 0;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-bottom: 20px solid #49b4c9;\r\n    position: relative;\r\n    background-color: transparent;\r\n}\r\n\r\n.dimondBtn::before {\r\n    padding: 0;\r\n    background-color: transparent;\r\n    content: \" \";\r\n    top: 20px;\r\n    left: -40px;\r\n    position: absolute;\r\n    width: 190px;\r\n    border: none;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-top: 20px solid #1594ad;\r\n}\r\n\r\n.dimondBtn:hover {\r\n    -webkit-filter: brightness(108%);\r\n            filter: brightness(108%);\r\n    cursor: pointer;\r\n}\r\n\r\n.dimondBtn span {\r\n    background-color: transparent;\r\n    margin: -2px auto auto 0;\r\n    font-size: 26px;\r\n    -webkit-transform: translate(-50%, 0);\r\n            transform: translate(-50%, 0);\r\n    position: absolute;\r\n    color: #d0d0d0;\r\n    white-space: nowrap;\r\n}\r\n\r\n.dimondBtn span:before {\r\n    content: \"Create User\";\r\n    overflow: hidden;\r\n    position: absolute;\r\n    height: 22px;\r\n    color: #fff;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYWNjb3VudC9yZWdpc3Rlci9yZWdpc3Rlci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksV0FBVztJQUNYLGlCQUFpQjtJQUNqQixvQkFBYTtJQUFiLGFBQWE7SUFDYixrQkFBa0I7SUFDbEIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLGdDQUF3QjtZQUF4Qix3QkFBd0I7SUFDeEIsb0JBQWE7SUFBYixhQUFhO0lBQ2IsY0FBYztJQUNkLCtCQUErQjtJQUMvQixnQ0FBZ0M7SUFDaEMsV0FBVztJQUNYLG1CQUFjO1lBQWQsY0FBYztJQUNkLG1CQUFtQjtBQUN2Qjs7QUFFQTtJQUNJLCtCQUF1QjtZQUF2Qix1QkFBdUI7QUFDM0I7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsZ0NBQXdCO1lBQXhCLHdCQUF3QjtJQUN4QixvQkFBYTtJQUFiLGFBQWE7SUFDYiw2QkFBNkI7SUFDN0IsOEJBQThCO0lBQzlCLFdBQVc7SUFDWCxtQkFBYztZQUFkLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsWUFBWTtJQUNaLDZCQUE2QjtJQUM3QiwrQkFBdUI7WUFBdkIsdUJBQXVCO0lBQ3ZCLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGFBQWE7SUFDYiwyQ0FBMkM7QUFDL0M7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsWUFBWTtJQUNaLFlBQVk7SUFDWixTQUFTO0lBQ1QsbUNBQW1DO0lBQ25DLG9DQUFvQztJQUNwQyxpQ0FBaUM7SUFDakMsa0JBQWtCO0lBQ2xCLDZCQUE2QjtBQUNqQzs7QUFFQTtJQUNJLFVBQVU7SUFDViw2QkFBNkI7SUFDN0IsWUFBWTtJQUNaLFNBQVM7SUFDVCxXQUFXO0lBQ1gsa0JBQWtCO0lBQ2xCLFlBQVk7SUFDWixZQUFZO0lBQ1osbUNBQW1DO0lBQ25DLG9DQUFvQztJQUNwQyw4QkFBOEI7QUFDbEM7O0FBRUE7SUFDSSxnQ0FBd0I7WUFBeEIsd0JBQXdCO0lBQ3hCLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSw2QkFBNkI7SUFDN0Isd0JBQXdCO0lBQ3hCLGVBQWU7SUFDZixxQ0FBNkI7WUFBN0IsNkJBQTZCO0lBQzdCLGtCQUFrQjtJQUNsQixjQUFjO0lBQ2QsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGdCQUFnQjtJQUNoQixrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLFdBQVc7QUFDZiIsImZpbGUiOiJzcmMvYXBwL2FjY291bnQvcmVnaXN0ZXIvcmVnaXN0ZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5pbnB1dEdyb3VwIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgZmxleC13cmFwOiBub3dyYXA7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxufVxyXG5cclxuLmlucHV0R3JvdXA+LmlucHV0R3JvdXBCZWdpbiB7XHJcbiAgICBwYWRkaW5nOiAycHggMTBweDtcclxuICAgIHRyYW5zZm9ybTogc2tld1goLTMwZGVnKTtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBjb2xvcjogIzAwNmE4MDtcclxuICAgIGJvcmRlci1yaWdodDogMXB4IHNvbGlkICMxNTk0YWQ7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzE1OTRhZDtcclxuICAgIGZsb2F0OiBsZWZ0O1xyXG4gICAgZmxleDogMCAxIGF1dG87XHJcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG59XHJcblxyXG4uaW5wdXRHcm91cD4uaW5wdXRHcm91cEJlZ2luPnNwYW4ge1xyXG4gICAgdHJhbnNmb3JtOiBza2V3WCgzMGRlZyk7XHJcbn1cclxuXHJcbi5pbnB1dEdyb3VwPi5pbnB1dEdyb3VwQ29udGVudCB7XHJcbiAgICBtYXJnaW4tbGVmdDogNXB4O1xyXG4gICAgdHJhbnNmb3JtOiBza2V3WCgtMzBkZWcpO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjMTU5NGFkO1xyXG4gICAgYm9yZGVyLWxlZnQ6IDFweCBzb2xpZCAjMTU5NGFkO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBmbGV4OiAxIDEgYXV0bztcclxufVxyXG5cclxuLmlucHV0R3JvdXA+LmlucHV0R3JvdXBDb250ZW50Pi5pbnB1dEdyb3VwVGV4dCB7XHJcbiAgICBjb2xvcjogIzAwNmE4MDtcclxuICAgIG1hcmdpbjogM3B4IDE1cHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAwcHg7XHJcbiAgICBwYWRkaW5nOiAwO1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICB0cmFuc2Zvcm06IHNrZXdYKDMwZGVnKTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4uaW5wdXRHcm91cCAuaW5wdXRHcm91cFRleHQ6Zm9jdXMge1xyXG4gICAgb3V0bGluZTogbm9uZTtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMTU5NGFkICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG4ge1xyXG4gICAgcGFkZGluZzogMDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIHdpZHRoOiAxOTBweDtcclxuICAgIGhlaWdodDogMDtcclxuICAgIGJvcmRlci1sZWZ0OiA0MHB4IHNvbGlkIHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyLXJpZ2h0OiA0MHB4IHNvbGlkIHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMjBweCBzb2xpZCAjNDliNGM5O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG46OmJlZm9yZSB7XHJcbiAgICBwYWRkaW5nOiAwO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICBjb250ZW50OiBcIiBcIjtcclxuICAgIHRvcDogMjBweDtcclxuICAgIGxlZnQ6IC00MHB4O1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgd2lkdGg6IDE5MHB4O1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgYm9yZGVyLWxlZnQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItcmlnaHQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItdG9wOiAyMHB4IHNvbGlkICMxNTk0YWQ7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG46aG92ZXIge1xyXG4gICAgZmlsdGVyOiBicmlnaHRuZXNzKDEwOCUpO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG59XHJcblxyXG4uZGltb25kQnRuIHNwYW4ge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICBtYXJnaW46IC0ycHggYXV0byBhdXRvIDA7XHJcbiAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAwKTtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGNvbG9yOiAjZDBkMGQwO1xyXG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxufVxyXG5cclxuLmRpbW9uZEJ0biBzcGFuOmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiBcIkNyZWF0ZSBVc2VyXCI7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgaGVpZ2h0OiAyMnB4O1xyXG4gICAgY29sb3I6ICNmZmY7XHJcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/account/register/register.component.ts":
  /*!********************************************************!*\
    !*** ./src/app/account/register/register.component.ts ***!
    \********************************************************/

  /*! exports provided: RegisterComponent */

  /***/
  function srcAppAccountRegisterRegisterComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "RegisterComponent", function () {
      return RegisterComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/effects */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _applicationStore_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../../applicationStore/actions */
    "./src/app/applicationStore/actions/index.ts");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");

    var RegisterComponent =
    /*#__PURE__*/
    function () {
      function RegisterComponent(actions$, store) {
        _classCallCheck(this, RegisterComponent);

        this.actions$ = actions$;
        this.store = store;
        this.userName = '';
        this.password = '';
        this.confirmPassword = '';
        this.validation = '';
      }

      _createClass(RegisterComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }, {
        key: "createUser",
        value: function createUser() {
          this.validation = '';

          if (this.userName.length < 8) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].userNameToShort;
          } else if (this.password !== this.confirmPassword) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordDoesNotMatch;
          } else if (this.confirmPassword.length < 8) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordToShort;
          } else if (!this.password.ContainsUpper() || !this.password.ContainsLower() || !this.password.ContainsNumber() || !this.password.ContainsSpecial()) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordCriteria;
          } else {
            this.store.dispatch(new _applicationStore_actions__WEBPACK_IMPORTED_MODULE_4__["UserActions"].CreateUserLoad(this.userName, this.password));
          } // else {
          //   this.rest.createUser(this.userName, this.password, this.confirmPassword).subscribe((result: eCreateUserResult) => {
          //     switch (result) {
          //       case eCreateUserResult.Success:
          //       this.store.subscribe()
          //         this.store.dispatch()
          //         this.rest.myDetails().subscribe(result => this.store.dispatch(new ))
          //         break;
          //       case eCreateUserResult.UserNameTaken:
          //         this.validation = errors.UserNameTaken(this.userName);
          //         break;
          //       case eCreateUserResult.Failed:
          //         this.validation = errors.somehingWentWrong;
          //         break;
          //       case eCreateUserResult.PasswordNull:
          //         this.validation = errors.noPassword;
          //         break;
          //       case eCreateUserResult.UserNameNull:
          //         this.validation = errors.noUserName;
          //         break;
          //       case eCreateUserResult.PasswordTooShort:
          //       case eCreateUserResult.NoNumeric:
          //       case eCreateUserResult.NoSpecial:
          //       case eCreateUserResult.NoUpper:
          //       case eCreateUserResult.NoLower:
          //         this.validation = errors.passwordCriteria;
          //         break;
          //     }
          //   });
          // }

        }
      }]);

      return RegisterComponent;
    }();

    RegisterComponent.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Actions"]
      }, {
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"]
      }];
    };

    RegisterComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-account-register',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./register.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/account/register/register.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./register.component.css */
      "./src/app/account/register/register.component.css")).default]
    })], RegisterComponent);
    /***/
  },

  /***/
  "./src/app/app-routing.module.ts":
  /*!***************************************!*\
    !*** ./src/app/app-routing.module.ts ***!
    \***************************************/

  /*! exports provided: AppRoutingModule */

  /***/
  function srcAppAppRoutingModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function () {
      return AppRoutingModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/router */
    "./node_modules/@angular/router/__ivy_ngcc__/fesm2015/router.js");
    /* harmony import */


    var _account_account_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./account/account.component */
    "./src/app/account/account.component.ts");
    /* harmony import */


    var _account_register_register_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./account/register/register.component */
    "./src/app/account/register/register.component.ts");
    /* harmony import */


    var _account_login_login_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./account/login/login.component */
    "./src/app/account/login/login.component.ts");

    var routes = [{
      path: 'account',
      component: _account_account_component__WEBPACK_IMPORTED_MODULE_3__["AccountComponent"],
      children: [{
        path: 'register',
        component: _account_register_register_component__WEBPACK_IMPORTED_MODULE_4__["RegisterComponent"],
        outlet: 'account'
      }, {
        path: 'login',
        component: _account_login_login_component__WEBPACK_IMPORTED_MODULE_5__["LoginComponent"],
        outlet: 'account'
      }]
    }];

    var AppRoutingModule = function AppRoutingModule() {
      _classCallCheck(this, AppRoutingModule);
    };

    AppRoutingModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes)],
      exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
    })], AppRoutingModule);
    /***/
  },

  /***/
  "./src/app/app.component.css":
  /*!***********************************!*\
    !*** ./src/app/app.component.css ***!
    \***********************************/

  /*! exports provided: default */

  /***/
  function srcAppAppComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".backdrop {\r\n    background-image: -webkit-gradient( linear, left top, left bottom, from(rgba(66, 245, 233, 0.45)), to(rgba(255, 0, 0, 0.45))), url('house-background-image.jpeg');\r\n    background-image: linear-gradient( rgba(66, 245, 233, 0.45), rgba(255, 0, 0, 0.45)), url('house-background-image.jpeg');\r\n    background-size: cover;\r\n    height: 100vh;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxpS0FBaUk7SUFBakksdUhBQWlJO0lBQ2pJLHNCQUFzQjtJQUN0QixhQUFhO0FBQ2pCIiwiZmlsZSI6InNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuYmFja2Ryb3Age1xyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KCByZ2JhKDY2LCAyNDUsIDIzMywgMC40NSksIHJnYmEoMjU1LCAwLCAwLCAwLjQ1KSksIHVybCgnLi4vYXNzZXRzL2hvdXNlLWJhY2tncm91bmQtaW1hZ2UuanBlZycpO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIGhlaWdodDogMTAwdmg7XHJcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/app.component.ts":
  /*!**********************************!*\
    !*** ./src/app/app.component.ts ***!
    \**********************************/

  /*! exports provided: AppComponent */

  /***/
  function srcAppAppComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppComponent", function () {
      return AppComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var AppComponent = function AppComponent() {
      _classCallCheck(this, AppComponent);

      this.title = 'HousesClient';
    };

    AppComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-root',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./app.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./app.component.css */
      "./src/app/app.component.css")).default]
    })], AppComponent);
    /***/
  },

  /***/
  "./src/app/app.module.ts":
  /*!*******************************!*\
    !*** ./src/app/app.module.ts ***!
    \*******************************/

  /*! exports provided: AppModule */

  /***/
  function srcAppAppModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AppModule", function () {
      return AppModule;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/common/http */
    "./node_modules/@angular/common/__ivy_ngcc__/fesm2015/http.js");
    /* harmony import */


    var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/platform-browser */
    "./node_modules/@angular/platform-browser/__ivy_ngcc__/fesm2015/platform-browser.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _ngrx_effects___WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! @ngrx/effects/ */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");
    /* harmony import */


    var _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! @ngrx/store-devtools */
    "./node_modules/@ngrx/store-devtools/__ivy_ngcc__/fesm2015/store-devtools.js");
    /* harmony import */


    var _app_routing_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ./app-routing.module */
    "./src/app/app-routing.module.ts");
    /* harmony import */


    var _applicationStore_effects_user_effect__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! ./applicationStore/effects/user.effect */
    "./src/app/applicationStore/effects/user.effect.ts");
    /* harmony import */


    var _applicationStore_reducers__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! ./applicationStore/reducers */
    "./src/app/applicationStore/reducers/index.ts");
    /* harmony import */


    var _app_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! ./app.component */
    "./src/app/app.component.ts");
    /* harmony import */


    var _account_account_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! ./account/account.module */
    "./src/app/account/account.module.ts");
    /* harmony import */


    var _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
    /*! ./navbar/navbar.component */
    "./src/app/navbar/navbar.component.ts");
    /* harmony import */


    var _house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
    /*! ./house-thread/house-thread.component */
    "./src/app/house-thread/house-thread.component.ts");
    /* harmony import */


    var _rest_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
    /*! ./rest.service */
    "./src/app/rest.service.ts");
    /* harmony import */


    var _environments_environment__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
    /*! ../environments/environment */
    "./src/environments/environment.ts");

    var AppModule = function AppModule() {
      _classCallCheck(this, AppModule);
    };

    AppModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"], _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_13__["NavbarComponent"], _house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_14__["HouseThreadComponent"]],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["BrowserModule"], _account_account_module__WEBPACK_IMPORTED_MODULE_12__["AccountModule"], _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClientModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"], _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["StoreModule"].forRoot(_applicationStore_reducers__WEBPACK_IMPORTED_MODULE_10__["applicationReducerMap"]), _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_7__["StoreDevtoolsModule"].instrument({
        maxAge: 25,
        logOnly: _environments_environment__WEBPACK_IMPORTED_MODULE_16__["environment"].production
      }), _ngrx_effects___WEBPACK_IMPORTED_MODULE_6__["EffectsModule"].forRoot([_applicationStore_effects_user_effect__WEBPACK_IMPORTED_MODULE_9__["UserEffects"]]), _app_routing_module__WEBPACK_IMPORTED_MODULE_8__["AppRoutingModule"]],
      providers: [_rest_service__WEBPACK_IMPORTED_MODULE_15__["RestService"]],
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"]]
    })], AppModule);
    /***/
  },

  /***/
  "./src/app/applicationStore/actions/index.ts":
  /*!***************************************************!*\
    !*** ./src/app/applicationStore/actions/index.ts ***!
    \***************************************************/

  /*! exports provided: UserActions, PropertyThreadActions */

  /***/
  function srcAppApplicationStoreActionsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.actions */
    "./src/app/applicationStore/actions/user.actions.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "UserActions", function () {
      return _user_actions__WEBPACK_IMPORTED_MODULE_1__;
    });
    /* harmony import */


    var _propertyThread_action__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.action */
    "./src/app/applicationStore/actions/propertyThread.action.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActions", function () {
      return _propertyThread_action__WEBPACK_IMPORTED_MODULE_2__;
    });
    /***/

  },

  /***/
  "./src/app/applicationStore/actions/propertyThread.action.ts":
  /*!*******************************************************************!*\
    !*** ./src/app/applicationStore/actions/propertyThread.action.ts ***!
    \*******************************************************************/

  /*! exports provided: ParentAction, Load, Success, Failed, LoadMore */

  /***/
  function srcAppApplicationStoreActionsPropertyThreadActionTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ParentAction", function () {
      return ParentAction;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "Load", function () {
      return Load;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "Success", function () {
      return Success;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "Failed", function () {
      return Failed;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LoadMore", function () {
      return LoadMore;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! src/app/common/Enums/ePropertyThreadActionType.enum */
    "./src/app/common/Enums/ePropertyThreadActionType.enum.ts");

    var ParentAction = function ParentAction() {
      _classCallCheck(this, ParentAction);
    };

    var Load = function Load() {
      _classCallCheck(this, Load);

      this.type = src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].load;
    };

    var Success = function Success(properties) {
      _classCallCheck(this, Success);

      this.properties = properties;
      this.type = src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].Success;
    };

    var Failed = function Failed(error) {
      _classCallCheck(this, Failed);

      this.error = error;
      this.type = src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].failed;
    };

    var LoadMore = function LoadMore() {
      _classCallCheck(this, LoadMore);

      this.type = src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].loadMore;
    };
    /***/

  },

  /***/
  "./src/app/applicationStore/actions/user.actions.ts":
  /*!**********************************************************!*\
    !*** ./src/app/applicationStore/actions/user.actions.ts ***!
    \**********************************************************/

  /*! exports provided: UserActionParent, LogInLoad, LogInSuccess, LogInFailed, CreateUserLoad, CreateUserSuccess, CreateUserFailed, UpdateUserLoad, UpdateUserSuccess, UpdateUserFailed, GetMyDetailsAction */

  /***/
  function srcAppApplicationStoreActionsUserActionsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UserActionParent", function () {
      return UserActionParent;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LogInLoad", function () {
      return LogInLoad;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LogInSuccess", function () {
      return LogInSuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LogInFailed", function () {
      return LogInFailed;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CreateUserLoad", function () {
      return CreateUserLoad;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CreateUserSuccess", function () {
      return CreateUserSuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CreateUserFailed", function () {
      return CreateUserFailed;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UpdateUserLoad", function () {
      return UpdateUserLoad;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UpdateUserSuccess", function () {
      return UpdateUserSuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UpdateUserFailed", function () {
      return UpdateUserFailed;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetMyDetailsAction", function () {
      return GetMyDetailsAction;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");

    var UserActionParent = function UserActionParent() {
      _classCallCheck(this, UserActionParent);
    };

    var LogInLoad = function LogInLoad(username, password) {
      _classCallCheck(this, LogInLoad);

      this.username = username;
      this.password = password;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInLoad;
      this.payload = {
        username: this.username,
        password: this.password
      };
    };

    var LogInSuccess = function LogInSuccess(payload) {
      _classCallCheck(this, LogInSuccess);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInSuccess;
    };

    var LogInFailed = function LogInFailed(payload) {
      _classCallCheck(this, LogInFailed);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInFailed;
    };

    var CreateUserLoad = function CreateUserLoad(userName, password) {
      _classCallCheck(this, CreateUserLoad);

      this.userName = userName;
      this.password = password;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserLoad;
      this.payload = {
        userName: this.userName,
        password: this.password
      };
    };

    var CreateUserSuccess = function CreateUserSuccess(payload) {
      _classCallCheck(this, CreateUserSuccess);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserSuccess;
    };

    var CreateUserFailed = function CreateUserFailed(payload) {
      _classCallCheck(this, CreateUserFailed);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserFailed;
    };

    var UpdateUserLoad = function UpdateUserLoad(user) {
      _classCallCheck(this, UpdateUserLoad);

      this.user = user;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserLoad;
    };

    var UpdateUserSuccess = function UpdateUserSuccess(payload) {
      _classCallCheck(this, UpdateUserSuccess);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserSuccess;
    };

    var UpdateUserFailed = function UpdateUserFailed(payload) {
      _classCallCheck(this, UpdateUserFailed);

      this.payload = payload;
      this.type = _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserFailed;
    };

    var GetMyDetailsAction =
    /*#__PURE__*/
    function () {
      function GetMyDetailsAction(rest) {
        _classCallCheck(this, GetMyDetailsAction);

        this.rest = rest;
      }

      _createClass(GetMyDetailsAction, [{
        key: "GetMyDetails",
        value: function GetMyDetails() {
          return this.rest.myDetails();
        }
      }]);

      return GetMyDetailsAction;
    }();
    /***/

  },

  /***/
  "./src/app/applicationStore/effects/user.effect.ts":
  /*!*********************************************************!*\
    !*** ./src/app/applicationStore/effects/user.effect.ts ***!
    \*********************************************************/

  /*! exports provided: UserEffects */

  /***/
  function srcAppApplicationStoreEffectsUserEffectTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UserEffects", function () {
      return UserEffects;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/effects */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");
    /* harmony import */


    var _rest_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../rest.service */
    "./src/app/rest.service.ts");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");
    /* harmony import */


    var _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../actions/user.actions */
    "./src/app/applicationStore/actions/user.actions.ts");

    var UserEffects = function UserEffects(actions$, rest) {
      var _this = this;

      _classCallCheck(this, UserEffects);

      this.actions$ = actions$;
      this.rest = rest;
      this.logInAction$ = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_common__WEBPACK_IMPORTED_MODULE_6__["eUserActionTypes"].logInLoad), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this.rest.logIn(action.payload.username, action.payload.password).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInSuccess"](user);
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_5__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInFailed"](error));
        }));
      }));
      this.createUserAction = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_common__WEBPACK_IMPORTED_MODULE_6__["eUserActionTypes"].createUserLoad), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this.rest.logIn(action.payload.userName, action.payload.password).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["CreateUserSuccess"](user);
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_5__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["CreateUserFailed"](error));
        }));
      }));
    };

    UserEffects.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Actions"]
      }, {
        type: _rest_service__WEBPACK_IMPORTED_MODULE_3__["RestService"]
      }];
    };

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], UserEffects.prototype, "logInAction$", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], UserEffects.prototype, "createUserAction", void 0);
    UserEffects = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], UserEffects);
    /***/
  },

  /***/
  "./src/app/applicationStore/reducers/index.ts":
  /*!****************************************************!*\
    !*** ./src/app/applicationStore/reducers/index.ts ***!
    \****************************************************/

  /*! exports provided: applicationReducerMap, GetApplicationState */

  /***/
  function srcAppApplicationStoreReducersIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "applicationReducerMap", function () {
      return applicationReducerMap;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetApplicationState", function () {
      return GetApplicationState;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _user_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./user.reducer */
    "./src/app/applicationStore/reducers/user.reducer.ts");
    /* harmony import */


    var _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./propertyThread.reducer */
    "./src/app/applicationStore/reducers/propertyThread.reducer.ts");

    var applicationReducerMap = {
      user: _user_reducer__WEBPACK_IMPORTED_MODULE_2__["UserReducer"],
      propertyThread: _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadReducer"]
    };
    var GetApplicationState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('application');
    /***/
  },

  /***/
  "./src/app/applicationStore/reducers/propertyThread.reducer.ts":
  /*!*********************************************************************!*\
    !*** ./src/app/applicationStore/reducers/propertyThread.reducer.ts ***!
    \*********************************************************************/

  /*! exports provided: intialState, PropertyThreadReducer, GetPropertyThreadEntities, GetPropertyThreadLoading, GetPropertyThreadLoaded */

  /***/
  function srcAppApplicationStoreReducersPropertyThreadReducerTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "intialState", function () {
      return intialState;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadReducer", function () {
      return PropertyThreadReducer;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadEntities", function () {
      return GetPropertyThreadEntities;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadLoading", function () {
      return GetPropertyThreadLoading;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadLoaded", function () {
      return GetPropertyThreadLoaded;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! src/app/common/Enums/ePropertyThreadActionType.enum */
    "./src/app/common/Enums/ePropertyThreadActionType.enum.ts");

    var intialState = {
      entities: {},
      loaded: false,
      loading: false
    };

    var arrayToObject = function arrayToObject(array, orignal) {
      var properties = array;
      return properties.reduce(function (pEntities, property) {
        return Object.assign(Object.assign({}, pEntities), _defineProperty({}, property.id, property));
      }, orignal);
    };

    function PropertyThreadReducer() {
      var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : intialState;
      var action = arguments.length > 1 ? arguments[1] : undefined;

      switch (action.type) {
        case src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].load:
          return Object.assign(Object.assign({}, state), {
            loading: true
          });

        case src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].Success:
          return Object.assign(Object.assign({}, state), {
            entities: arrayToObject(action.payload, {}),
            loading: false,
            loaded: true
          });

        case src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].failed:
          return Object.assign(Object.assign({}, state), {
            loading: false,
            loaded: false
          });

        case src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].loadMore:
          return Object.assign(Object.assign({}, state), {
            loading: false,
            loaded: false
          });

        case src_app_common_Enums_ePropertyThreadActionType_enum__WEBPACK_IMPORTED_MODULE_1__["ePropertyThreadActionType"].loadMoreSuccess:
          return Object.assign(Object.assign({}, state), {
            entities: arrayToObject(action.payload, state.entities),
            loading: false,
            loaded: false
          });

        default:
          return state;
      }
    }

    var GetPropertyThreadEntities = function GetPropertyThreadEntities(state) {
      return state.entities;
    };

    var GetPropertyThreadLoading = function GetPropertyThreadLoading(state) {
      return state.loading;
    };

    var GetPropertyThreadLoaded = function GetPropertyThreadLoaded(state) {
      return state.loaded;
    };
    /***/

  },

  /***/
  "./src/app/applicationStore/reducers/user.reducer.ts":
  /*!***********************************************************!*\
    !*** ./src/app/applicationStore/reducers/user.reducer.ts ***!
    \***********************************************************/

  /*! exports provided: intialState, UserReducer, GetUser, GetUserLoggedIn, GetUserLoading */

  /***/
  function srcAppApplicationStoreReducersUserReducerTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "intialState", function () {
      return intialState;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UserReducer", function () {
      return UserReducer;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUser", function () {
      return GetUser;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserLoggedIn", function () {
      return GetUserLoggedIn;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserLoading", function () {
      return GetUserLoading;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");

    var intialState = {
      data: null,
      isLoggedIn: false,
      loading: false
    };

    function UserReducer() {
      var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : intialState;
      var action = arguments.length > 1 ? arguments[1] : undefined;

      switch (action.type) {
        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInLoad:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInSuccess:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: true,
            loading: false
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].logInFailed:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: false
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserLoad:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserSuccess:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: true,
            loading: false
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].createUserFailed:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: false
          });

        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserLoad:
        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserSuccess:
        case _common__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"].updateUserFailed:
        default:
          return state;
      }
    }

    var GetUser = function GetUser(state) {
      return state.data;
    };

    var GetUserLoggedIn = function GetUserLoggedIn(state) {
      return state.isLoggedIn;
    };

    var GetUserLoading = function GetUserLoading(state) {
      return state.loading;
    };
    /***/

  },

  /***/
  "./src/app/common/Enums/eCreateUserResult.enum.ts":
  /*!********************************************************!*\
    !*** ./src/app/common/Enums/eCreateUserResult.enum.ts ***!
    \********************************************************/

  /*! exports provided: eCreateUserResult */

  /***/
  function srcAppCommonEnumsECreateUserResultEnumTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "eCreateUserResult", function () {
      return eCreateUserResult;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var eCreateUserResult;

    (function (eCreateUserResult) {
      eCreateUserResult[eCreateUserResult["Success"] = 0] = "Success";
      eCreateUserResult[eCreateUserResult["UserNameTaken"] = 1] = "UserNameTaken";
      eCreateUserResult[eCreateUserResult["Failed"] = 2] = "Failed";
      eCreateUserResult[eCreateUserResult["PasswordNull"] = 3] = "PasswordNull";
      eCreateUserResult[eCreateUserResult["UserNameNull"] = 4] = "UserNameNull";
      eCreateUserResult[eCreateUserResult["PasswordTooShort"] = 5] = "PasswordTooShort";
      eCreateUserResult[eCreateUserResult["NoNumeric"] = 6] = "NoNumeric";
      eCreateUserResult[eCreateUserResult["NoSpecial"] = 7] = "NoSpecial";
      eCreateUserResult[eCreateUserResult["NoUpper"] = 8] = "NoUpper";
      eCreateUserResult[eCreateUserResult["NoLower"] = 9] = "NoLower";
    })(eCreateUserResult || (eCreateUserResult = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/eLogInResult.enum.ts":
  /*!***************************************************!*\
    !*** ./src/app/common/Enums/eLogInResult.enum.ts ***!
    \***************************************************/

  /*! exports provided: eLogInResult */

  /***/
  function srcAppCommonEnumsELogInResultEnumTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "eLogInResult", function () {
      return eLogInResult;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var eLogInResult;

    (function (eLogInResult) {
      eLogInResult[eLogInResult["Success"] = 0] = "Success";
      eLogInResult[eLogInResult["NullUserName"] = 1] = "NullUserName";
      eLogInResult[eLogInResult["NullPassword"] = 2] = "NullPassword";
      eLogInResult[eLogInResult["InvalidLogIn"] = 3] = "InvalidLogIn";
    })(eLogInResult || (eLogInResult = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/ePropertyThreadActionType.enum.ts":
  /*!****************************************************************!*\
    !*** ./src/app/common/Enums/ePropertyThreadActionType.enum.ts ***!
    \****************************************************************/

  /*! exports provided: ePropertyThreadActionType */

  /***/
  function srcAppCommonEnumsEPropertyThreadActionTypeEnumTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ePropertyThreadActionType", function () {
      return ePropertyThreadActionType;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var ePropertyThreadActionType;

    (function (ePropertyThreadActionType) {
      ePropertyThreadActionType["load"] = "LOADING_PROPERTY_THREAD";
      ePropertyThreadActionType["Success"] = "PROPERTY_THREAD_SUCCESS";
      ePropertyThreadActionType["failed"] = "PROPERTY_THREAD_FAILED";
      ePropertyThreadActionType["loadMore"] = "PROPERTY_LOAD_MORE";
      ePropertyThreadActionType["loadMoreSuccess"] = "PROPERTY_LOAD_MORE_SUCCESS";
    })(ePropertyThreadActionType || (ePropertyThreadActionType = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/eUserTypes.enum.ts":
  /*!*************************************************!*\
    !*** ./src/app/common/Enums/eUserTypes.enum.ts ***!
    \*************************************************/

  /*! exports provided: eUserActionTypes */

  /***/
  function srcAppCommonEnumsEUserTypesEnumTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "eUserActionTypes", function () {
      return eUserActionTypes;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var eUserActionTypes;

    (function (eUserActionTypes) {
      eUserActionTypes["logInLoad"] = "LOG_IN_LOAD";
      eUserActionTypes["logInSuccess"] = "LOG_IN_SUCCESS";
      eUserActionTypes["logInFailed"] = "LOG_IN_FAILED";
      eUserActionTypes["createUserLoad"] = "CREATE_USER_LOAD";
      eUserActionTypes["createUserSuccess"] = "CREATE_USER_SUCCESS";
      eUserActionTypes["createUserFailed"] = "CREATE_USER_FAILED";
      eUserActionTypes["updateUserLoad"] = "UPDATE_USER_LOAD";
      eUserActionTypes["updateUserSuccess"] = "UPDATE_USER_SUCCESS";
      eUserActionTypes["updateUserFailed"] = "UPDATE_USER_FAILED";
    })(eUserActionTypes || (eUserActionTypes = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/index.ts":
  /*!***************************************!*\
    !*** ./src/app/common/Enums/index.ts ***!
    \***************************************/

  /*! exports provided: eLogInResult, eCreateUserResult, eUserActionTypes */

  /***/
  function srcAppCommonEnumsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _eLogInResult_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./eLogInResult.enum */
    "./src/app/common/Enums/eLogInResult.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eLogInResult", function () {
      return _eLogInResult_enum__WEBPACK_IMPORTED_MODULE_1__["eLogInResult"];
    });
    /* harmony import */


    var _eCreateUserResult_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./eCreateUserResult.enum */
    "./src/app/common/Enums/eCreateUserResult.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eCreateUserResult", function () {
      return _eCreateUserResult_enum__WEBPACK_IMPORTED_MODULE_2__["eCreateUserResult"];
    });
    /* harmony import */


    var _eUserTypes_enum__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./eUserTypes.enum */
    "./src/app/common/Enums/eUserTypes.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eUserActionTypes", function () {
      return _eUserTypes_enum__WEBPACK_IMPORTED_MODULE_3__["eUserActionTypes"];
    });
    /***/

  },

  /***/
  "./src/app/common/errors.ts":
  /*!**********************************!*\
    !*** ./src/app/common/errors.ts ***!
    \**********************************/

  /*! exports provided: errors */

  /***/
  function srcAppCommonErrorsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "errors", function () {
      return errors;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var errors = {
      somehingWentWrong: 'Something went wrong, please try again.',
      noPassword: 'You must enter a password.',
      noUserName: 'You must enter a username.',
      passwordCriteria: 'Password must be at least 8 characters long and ' + 'contain 1 number, 1 uppercase, 1 lowercase, and 1 special character.',
      passwordToShort: 'Password must be at least 8 characters long.',
      UserNameTaken: function UserNameTaken(username) {
        return "The username ".concat(username, " has already been taken, please try again.");
      },
      passwordDoesNotMatch: 'Confirmation password does not match password.',
      userNameToShort: 'Username must be at least 8 Characters long'
    };
    /***/
  },

  /***/
  "./src/app/common/index.ts":
  /*!*********************************!*\
    !*** ./src/app/common/index.ts ***!
    \*********************************/

  /*! exports provided: errors, eLogInResult, eCreateUserResult, eUserActionTypes */

  /***/
  function srcAppCommonIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _Enums__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./Enums */
    "./src/app/common/Enums/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eLogInResult", function () {
      return _Enums__WEBPACK_IMPORTED_MODULE_1__["eLogInResult"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eCreateUserResult", function () {
      return _Enums__WEBPACK_IMPORTED_MODULE_1__["eCreateUserResult"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eUserActionTypes", function () {
      return _Enums__WEBPACK_IMPORTED_MODULE_1__["eUserActionTypes"];
    });
    /* harmony import */


    var _errors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./errors */
    "./src/app/common/errors.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "errors", function () {
      return _errors__WEBPACK_IMPORTED_MODULE_2__["errors"];
    });
    /***/

  },

  /***/
  "./src/app/house-thread/house-thread.component.css":
  /*!*********************************************************!*\
    !*** ./src/app/house-thread/house-thread.component.css ***!
    \*********************************************************/

  /*! exports provided: default */

  /***/
  function srcAppHouseThreadHouseThreadComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2hvdXNlLXRocmVhZC9ob3VzZS10aHJlYWQuY29tcG9uZW50LmNzcyJ9 */";
    /***/
  },

  /***/
  "./src/app/house-thread/house-thread.component.ts":
  /*!********************************************************!*\
    !*** ./src/app/house-thread/house-thread.component.ts ***!
    \********************************************************/

  /*! exports provided: HouseThreadComponent */

  /***/
  function srcAppHouseThreadHouseThreadComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "HouseThreadComponent", function () {
      return HouseThreadComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var HouseThreadComponent =
    /*#__PURE__*/
    function () {
      function HouseThreadComponent() {
        _classCallCheck(this, HouseThreadComponent);
      }

      _createClass(HouseThreadComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return HouseThreadComponent;
    }();

    HouseThreadComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-house-thread',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./house-thread.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/house-thread/house-thread.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./house-thread.component.css */
      "./src/app/house-thread/house-thread.component.css")).default]
    })], HouseThreadComponent);
    /***/
  },

  /***/
  "./src/app/navbar/navbar.component.css":
  /*!*********************************************!*\
    !*** ./src/app/navbar/navbar.component.css ***!
    \*********************************************/

  /*! exports provided: default */

  /***/
  function srcAppNavbarNavbarComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL25hdmJhci9uYXZiYXIuY29tcG9uZW50LmNzcyJ9 */";
    /***/
  },

  /***/
  "./src/app/navbar/navbar.component.ts":
  /*!********************************************!*\
    !*** ./src/app/navbar/navbar.component.ts ***!
    \********************************************/

  /*! exports provided: NavbarComponent */

  /***/
  function srcAppNavbarNavbarComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NavbarComponent", function () {
      return NavbarComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var NavbarComponent =
    /*#__PURE__*/
    function () {
      function NavbarComponent() {
        _classCallCheck(this, NavbarComponent);
      }

      _createClass(NavbarComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return NavbarComponent;
    }();

    NavbarComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-navbar',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./navbar.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/navbar/navbar.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./navbar.component.css */
      "./src/app/navbar/navbar.component.css")).default]
    })], NavbarComponent);
    /***/
  },

  /***/
  "./src/app/rest.service.ts":
  /*!*********************************!*\
    !*** ./src/app/rest.service.ts ***!
    \*********************************/

  /*! exports provided: RestService */

  /***/
  function srcAppRestServiceTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "RestService", function () {
      return RestService;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/common/http */
    "./node_modules/@angular/common/__ivy_ngcc__/fesm2015/http.js");
    /* harmony import */


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");

    var endpoint = 'https://localhost:44399/api/';
    var AccessToken = '';

    var RestService =
    /*#__PURE__*/
    function () {
      function RestService(http) {
        _classCallCheck(this, RestService);

        this.http = http;
      }

      _createClass(RestService, [{
        key: "extractData",
        value: function extractData(res) {
          var body = res.body;

          if (res.headers) {
            AccessToken = res.headers.get('AccessToken');
          }

          return body || {};
        }
      }, {
        key: "getHeaders",
        value: function getHeaders() {
          return new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpHeaders"]({
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
            AccessToken: AccessToken
          });
        }
      }, {
        key: "logIn",
        value: function logIn(username, password) {
          return this.http.get(endpoint + "users/login?username=".concat(username, "&password=").concat(password), {
            headers: this.getHeaders(),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(this.extractData));
        }
      }, {
        key: "createUser",
        value: function createUser(username, password) {
          return this.http.get(endpoint + "users/create?username=".concat(username, "&password=").concat(password)).pipe();
        }
      }, {
        key: "myDetails",
        value: function myDetails() {
          return this.http.get(endpoint + "users/MyDetails").pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["throwError"])(error.json());
          }));
        }
      }]);

      return RestService;
    }();

    RestService.ctorParameters = function () {
      return [{
        type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]
      }];
    };

    RestService = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
      providedIn: 'root'
    })], RestService);
    /***/
  },

  /***/
  "./src/environments/environment.ts":
  /*!*****************************************!*\
    !*** ./src/environments/environment.ts ***!
    \*****************************************/

  /*! exports provided: environment */

  /***/
  function srcEnvironmentsEnvironmentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "environment", function () {
      return environment;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js"); // This file can be replaced during build by using the `fileReplacements` array.
    // `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
    // The list of file replacements can be found in `angular.json`.


    var environment = {
      production: false
    };
    /*
     * For easier debugging in development mode, you can import the following file
     * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
     *
     * This import should be commented out in production mode because it will have a negative impact
     * on performance if an error is thrown.
     */
    // import 'zone.js/dist/zone-error';  // Included with Angular CLI.

    /***/
  },

  /***/
  "./src/main.ts":
  /*!*********************!*\
    !*** ./src/main.ts ***!
    \*********************/

  /*! no exports provided */

  /***/
  function srcMainTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");
    /* harmony import */


    var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/platform-browser-dynamic */
    "./node_modules/@angular/platform-browser-dynamic/__ivy_ngcc__/fesm2015/platform-browser-dynamic.js");
    /* harmony import */


    var _app_app_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./app/app.module */
    "./src/app/app.module.ts");
    /* harmony import */


    var _environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./environments/environment */
    "./src/environments/environment.ts");

    if (_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].production) {
      Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["enableProdMode"])();
    }

    Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_2__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_3__["AppModule"]).catch(function (err) {
      return console.error(err);
    });
    /***/
  },

  /***/
  0:
  /*!***************************!*\
    !*** multi ./src/main.ts ***!
    \***************************/

  /*! no static exports found */

  /***/
  function _(module, exports, __webpack_require__) {
    module.exports = __webpack_require__(
    /*! C:\Users\jake.biddell\source\repos\HousesProject\HousesProject\HousesClient\src\main.ts */
    "./src/main.ts");
    /***/
  }
}, [[0, "runtime", "vendor"]]]);
//# sourceMappingURL=main-es5.js.map