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


    __webpack_exports__["default"] = "<div class=\"container\">\n    <div class=\"row\">\n        <span>{{validation}}</span>\n        <app-input [(ngModel)]=\"model.UserName\" title=\"User Name\"></app-input>\n        <app-input [(ngModel)]=\"model.Password\" title=\"Password\" type=\"password\"></app-input>\n        <button class=\"dimondBtn\" (click)=\"login();\"><span>Log In</span></button>\n    </div>\n</div>";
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


    __webpack_exports__["default"] = "<div class=\"container\">\n    <div class=\"row\">\n        <span>{{validation}}</span>\n        <app-input [(ngModel)]=\"model.UserName\" title=\"User Name\"></app-input>\n        <app-input [(ngModel)]=\"model.FirstName\" title=\"First Name\"></app-input>\n        <app-input [(ngModel)]=\"model.LastName\" title=\"Last Name\"></app-input>\n        <app-address [(ngModel)]=\"model.Address\"></app-address>\n        <app-input [(ngModel)]=\"model.Password\" title=\"Password\" type=\"Password\"></app-input>\n        <app-input [(ngModel)]=\"model.ConfirmPassword\" title=\"Confirm\" type=\"Password\"></app-input>\n        <button class=\"dimondBtn\" (click)=\"createUser();\"><span>Create User</span></button>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/add-property/add-property.component.html":
  /*!************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/add-property/add-property.component.html ***!
    \************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppAddPropertyAddPropertyComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"formPage\">\n    <div class=\"formContent\">\n        <app-input [(ngModel)]=\"property.Title\" title=\"Title\"></app-input>\n        <app-image-uploader [(ngModel)]=\"property.Images\"></app-image-uploader>\n        <app-input [(ngModel)]=\"property.Description\" title=\"Description\"></app-input>\n        <app-address [(ngModel)]=\"property.Address\" title=\"Address\" (click)=\"log()\"></app-address>\n        <button type=\"button\" (click)=\"saveProperty()\"></button>\n    </div>\n</div>";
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


    __webpack_exports__["default"] = "<nav class=\"navbar navbar-expand-lg navbar-light\">\r\n    <a class=\"navbar-brand\" href=\"#\">Navbar</a>\r\n    <button class=\"navbar-toggler\" type=\"button\" data-toggle=\"collapse\" data-target=\"#navbarSupportedContent\" aria-controls=\"navbarSupportedContent\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\r\n        <span class=\"navbar-toggler-icon\"></span>\r\n    </button>\r\n\r\n    <div class=\"collapse navbar-collapse\" id=\"navbarSupportedContent\">\r\n        <ul class=\"navbar-nav mr-auto\">\r\n            <li class=\"nav-item active\">\r\n                <a class=\"nav-link\" href=\"/\">Home <span class=\"sr-only\">(current)</span></a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/account\" routerLinkActive=\"active\">Account</a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/AddProperty\" routerLinkActive=\"active\">Add House</a>\r\n            </li>\r\n        </ul>\r\n        <form class=\"form-inline my-2 my-lg-0\">\r\n            <input class=\"form-control mr-sm-2\" type=\"search\" placeholder=\"Search\" aria-label=\"Search\">\r\n            <button class=\"btn btn-outline-success my-2 my-sm-0\" type=\"submit\">Search</button>\r\n        </form>\r\n    </div>\r\n    <div *ngIf=\"(isLoggedIn$ | async)\">\r\n        <div class=\"nav-item dropdown\" *ngIf=\"(isLoggedIn$ | async)\">\r\n            <a class=\"nav-link dropdown-toggle\" href=\"#\" id=\"navbarDropdown\" role=\"button\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\r\n                {{(user$ | async).FirstName}} {{(user$ | async).LastName}}\r\n            </a>\r\n            <div class=\"dropdown-menu\" aria-labelledby=\"navbarDropdown\">\r\n                <a class=\"dropdown-item\" href=\"#\">Profile</a>\r\n                <a class=\"dropdown-item\" href=\"#\">Log Out</a>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</nav>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/address/address.component.html":
  /*!*********************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/address/address.component.html ***!
    \*********************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppSharedAddressAddressComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<app-input [(ngModel)]=\"value.Number\" title=\"Number/Name\"></app-input>\n<app-input [(ngModel)]=\"value.Street\" title=\"Street\"></app-input>\n<app-input [(ngModel)]=\"value.Town\" title=\"Town\"></app-input>\n<app-input [(ngModel)]=\"value.City\" title=\"City\"></app-input>\n<app-input [(ngModel)]=\"value.County\" title=\"County\"></app-input>\n<app-input [(ngModel)]=\"value.Postcode\" title=\"Postcode\"></app-input>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/button/button.component.html":
  /*!*******************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/button/button.component.html ***!
    \*******************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppSharedButtonButtonComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>button works!</p>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/image-uploader/image-uploader.component.html":
  /*!***********************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/image-uploader/image-uploader.component.html ***!
    \***********************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppSharedImageUploaderImageUploaderComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>Images</p>\n<input id=\"imageFileInput\" type=\"file\" (change)=\"openFiles($event)\" multiple=\"multiple\" accept=\"image/*\" />\n<div id=\"imageWrapper\">\n    <div *ngFor=\"let image of images; let i = index\" class=\"imageContainer\">\n        <img class=\"image\" id=\"blah\" src=\"{{image}}\" />\n        <a class=\"removeImage\" (click)=\"removeImage(i)\">\n            <fa-icon [icon]=\"faTrashAlt\"></fa-icon>\n        </a>\n    </div>\n    <label for=\"imageFileInput\" id=\"addImage\">\n        <fa-icon [icon]=\"faPlusSquare\"></fa-icon>\n    </label>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/input/input.component.html":
  /*!*****************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/input/input.component.html ***!
    \*****************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAppSharedInputInputComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"inputGroup\">\n    <div class=\"inputGroupBegin\">\n        <span>{{title}} {{inputtext}}</span>\n    </div>\n    <div class=\"inputGroupContent\">\n        <input [(ngModel)]=\"value\" type=\"{{type}}\" class=\"inputGroupText\" />\n    </div>\n</div>";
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


    __webpack_exports__["default"] = ".loginMainPanel {\r\n    position: fixed;\r\n    background-color: #fffeed;\r\n    border: 1px solid #fff;\r\n    border-radius: 4px;\r\n    width: 430px;\r\n    left: calc(50vw - 215px);\r\n    min-height: 600px;\r\n    top: 15vh;\r\n    padding: 50px 55px;\r\n    opacity: 0.95;\r\n    box-shadow: 0px 0px 22px 2px rgba(0, 0, 0, 0.75);\r\n    max-height: calc(100vh - 30vh);\r\n    overflow-y: auto;\r\n    overflow-x: hidden;\r\n}\r\n\r\n.accountTitle {\r\n    color: #1594ad;\r\n    font-family: Tafelschrift;\r\n    font-size: 45px;\r\n    cursor: default;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYWNjb3VudC9hY2NvdW50LmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxlQUFlO0lBQ2YseUJBQXlCO0lBQ3pCLHNCQUFzQjtJQUN0QixrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLHdCQUF3QjtJQUN4QixpQkFBaUI7SUFDakIsU0FBUztJQUNULGtCQUFrQjtJQUNsQixhQUFhO0lBQ2IsZ0RBQWdEO0lBQ2hELDhCQUE4QjtJQUM5QixnQkFBZ0I7SUFDaEIsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksY0FBYztJQUNkLHlCQUF5QjtJQUN6QixlQUFlO0lBQ2YsZUFBZTtBQUNuQiIsImZpbGUiOiJzcmMvYXBwL2FjY291bnQvYWNjb3VudC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmxvZ2luTWFpblBhbmVsIHtcclxuICAgIHBvc2l0aW9uOiBmaXhlZDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZlZWQ7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZmZmO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xyXG4gICAgd2lkdGg6IDQzMHB4O1xyXG4gICAgbGVmdDogY2FsYyg1MHZ3IC0gMjE1cHgpO1xyXG4gICAgbWluLWhlaWdodDogNjAwcHg7XHJcbiAgICB0b3A6IDE1dmg7XHJcbiAgICBwYWRkaW5nOiA1MHB4IDU1cHg7XHJcbiAgICBvcGFjaXR5OiAwLjk1O1xyXG4gICAgYm94LXNoYWRvdzogMHB4IDBweCAyMnB4IDJweCByZ2JhKDAsIDAsIDAsIDAuNzUpO1xyXG4gICAgbWF4LWhlaWdodDogY2FsYygxMDB2aCAtIDMwdmgpO1xyXG4gICAgb3ZlcmZsb3cteTogYXV0bztcclxuICAgIG92ZXJmbG93LXg6IGhpZGRlbjtcclxufVxyXG5cclxuLmFjY291bnRUaXRsZSB7XHJcbiAgICBjb2xvcjogIzE1OTRhZDtcclxuICAgIGZvbnQtZmFtaWx5OiBUYWZlbHNjaHJpZnQ7XHJcbiAgICBmb250LXNpemU6IDQ1cHg7XHJcbiAgICBjdXJzb3I6IGRlZmF1bHQ7XHJcbn0iXX0= */";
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
    /* harmony import */


    var _shared_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ../shared/shared.module */
    "./src/app/shared/shared.module.ts");

    var AccountModule = function AccountModule() {
      _classCallCheck(this, AccountModule);
    };

    AccountModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_register_register_component__WEBPACK_IMPORTED_MODULE_3__["RegisterComponent"], _login_login_component__WEBPACK_IMPORTED_MODULE_4__["LoginComponent"], _account_component__WEBPACK_IMPORTED_MODULE_5__["AccountComponent"]],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _app_routing_module__WEBPACK_IMPORTED_MODULE_6__["AppRoutingModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormsModule"], _shared_shared_module__WEBPACK_IMPORTED_MODULE_8__["SharedModule"]],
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
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/app/applicationStore/index.ts");
    /* harmony import */


    var _ngrx_effects__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @ngrx/effects */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");

    var LoginComponent =
    /*#__PURE__*/
    function () {
      function LoginComponent(actions$, store) {
        _classCallCheck(this, LoginComponent);

        this.actions$ = actions$;
        this.store = store;
        this.model = {
          UserName: '',
          Password: ''
        };
        this.validation = '';
      }

      _createClass(LoginComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this = this;

          this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_4__["ofType"])(_applicationStore__WEBPACK_IMPORTED_MODULE_3__["UserActionTypes"].logInFailed)).subscribe(function (action) {
            switch (action.payload) {
              case _common__WEBPACK_IMPORTED_MODULE_2__["eLogInResult"].NullUserName:
                _this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].noUserName;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_2__["eLogInResult"].NullPassword:
                _this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].noPassword;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_2__["eLogInResult"].InvalidLogIn:
                _this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].loginFailed;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_2__["eLogInResult"].AlreadyLoggedIn:
                _this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].alreadyLoggedIn;
                break;
            }
          });
        }
      }, {
        key: "login",
        value: function login() {
          this.validation = '';

          if (this.model.UserName === '') {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].noUserName;
          } else if (this.model.Password === '') {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_2__["errors"].noPassword;
          } else {
            this.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_3__["UserActions"].LogIn(this.model));
          }
        }
      }]);

      return LoginComponent;
    }();

    LoginComponent.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_4__["Actions"]
      }, {
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["Store"]
      }];
    };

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


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2FjY291bnQvcmVnaXN0ZXIvcmVnaXN0ZXIuY29tcG9uZW50LmNzcyJ9 */";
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


    var _applicationStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/app/applicationStore/index.ts");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../common */
    "./src/app/common/index.ts");
    /* harmony import */


    var _common_Extensions_stringExtend__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../../common/Extensions/stringExtend */
    "./src/app/common/Extensions/stringExtend.ts");

    var RegisterComponent =
    /*#__PURE__*/
    function () {
      function RegisterComponent(actions$, store) {
        _classCallCheck(this, RegisterComponent);

        this.actions$ = actions$;
        this.store = store;
        this.model = Object(_common__WEBPACK_IMPORTED_MODULE_5__["NewRegisterModel"])();
        this.validation = '';
        this.JSON2 = JSON;
      }

      _createClass(RegisterComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var _this2 = this;

          this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_applicationStore__WEBPACK_IMPORTED_MODULE_4__["UserActionTypes"].registerFailed)).subscribe(function (action) {
            switch (action.payload) {
              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].UserNameTaken:
                _this2.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].UserNameTaken(_this2.model.UserName);
                break;

              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].Failed:
                _this2.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].somehingWentWrong;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].PasswordNull:
                _this2.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].noPassword;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].UserNameNull:
                _this2.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].noUserName;
                break;

              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].PasswordTooShort:
              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].NoNumeric:
              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].NoSpecial:
              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].NoUpper:
              case _common__WEBPACK_IMPORTED_MODULE_5__["eRegisterResult"].NoLower:
                _this2.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordCriteria;
                break;
            }
          });
        }
      }, {
        key: "createUser",
        value: function createUser() {
          console.log(this.model);
          this.validation = '';

          if (this.model.UserName.length < 8) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].userNameToShort;
          } else if (this.model.Password !== this.model.ConfirmPassword) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordDoesNotMatch;
          } else if (this.model.ConfirmPassword.length < 8) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordToShort;
          } else if (!this.model.Password.ContainsUpper() || !this.model.Password.ContainsLower() || !this.model.Password.ContainsNumber() || !this.model.Password.ContainsSpecial()) {
            this.validation = _common__WEBPACK_IMPORTED_MODULE_5__["errors"].passwordCriteria;
          } else {
            this.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_4__["UserActions"].Register(this.model));
          }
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
  "./src/app/add-property/add-property.component.css":
  /*!*********************************************************!*\
    !*** ./src/app/add-property/add-property.component.css ***!
    \*********************************************************/

  /*! exports provided: default */

  /***/
  function srcAppAddPropertyAddPropertyComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".formPage {\r\n    width: 70%;\r\n    background: -webkit-gradient( linear, left top, right top, from(transparent), color-stop(0.5%, rgba(252, 234, 222, 0.8)), color-stop(30%, rgba(252, 234, 222, 9)), color-stop(70%, rgba(252, 234, 222, 9)), color-stop(99.5%, rgba(252, 234, 222, 0.8)), to(transparent));\r\n    background: linear-gradient( to right, transparent 0%, rgba(252, 234, 222, 0.8) 0.5%, rgba(252, 234, 222, 9) 30%, rgba(252, 234, 222, 9) 70%, rgba(252, 234, 222, 0.8) 99.5%, transparent 100%);\r\n    margin-left: auto;\r\n    margin-right: auto;\r\n    height: 100%;\r\n    padding: 70px 15%;\r\n    min-width: 320px;\r\n}\r\n\r\n@media(max-width:740px) {\r\n    .formPage {\r\n        width: 85%;\r\n    }\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYWRkLXByb3BlcnR5L2FkZC1wcm9wZXJ0eS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksVUFBVTtJQUNWLHlRQUErTDtJQUEvTCwrTEFBK0w7SUFDL0wsaUJBQWlCO0lBQ2pCLGtCQUFrQjtJQUNsQixZQUFZO0lBQ1osaUJBQWlCO0lBQ2pCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJO1FBQ0ksVUFBVTtJQUNkO0FBQ0oiLCJmaWxlIjoic3JjL2FwcC9hZGQtcHJvcGVydHkvYWRkLXByb3BlcnR5LmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZm9ybVBhZ2Uge1xyXG4gICAgd2lkdGg6IDcwJTtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCggdG8gcmlnaHQsIHRyYW5zcGFyZW50IDAlLCByZ2JhKDI1MiwgMjM0LCAyMjIsIDAuOCkgMC41JSwgcmdiYSgyNTIsIDIzNCwgMjIyLCA5KSAzMCUsIHJnYmEoMjUyLCAyMzQsIDIyMiwgOSkgNzAlLCByZ2JhKDI1MiwgMjM0LCAyMjIsIDAuOCkgOTkuNSUsIHRyYW5zcGFyZW50IDEwMCUpO1xyXG4gICAgbWFyZ2luLWxlZnQ6IGF1dG87XHJcbiAgICBtYXJnaW4tcmlnaHQ6IGF1dG87XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBwYWRkaW5nOiA3MHB4IDE1JTtcclxuICAgIG1pbi13aWR0aDogMzIwcHg7XHJcbn1cclxuXHJcbkBtZWRpYShtYXgtd2lkdGg6NzQwcHgpIHtcclxuICAgIC5mb3JtUGFnZSB7XHJcbiAgICAgICAgd2lkdGg6IDg1JTtcclxuICAgIH1cclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/app/add-property/add-property.component.ts":
  /*!********************************************************!*\
    !*** ./src/app/add-property/add-property.component.ts ***!
    \********************************************************/

  /*! exports provided: AddPropertyComponent */

  /***/
  function srcAppAddPropertyAddPropertyComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AddPropertyComponent", function () {
      return AddPropertyComponent;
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


    var _common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../common */
    "./src/app/common/index.ts");
    /* harmony import */


    var _rest_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../rest.service */
    "./src/app/rest.service.ts");

    var AddPropertyComponent =
    /*#__PURE__*/
    function () {
      function AddPropertyComponent(rest) {
        var _this3 = this;

        _classCallCheck(this, AddPropertyComponent);

        this.rest = rest;
        this.property = Object(_common__WEBPACK_IMPORTED_MODULE_2__["NewAddProperty"])();

        this.log = function () {
          return console.log('hello world');
        };

        this.saveProperty = function () {
          console.log(_this3.property);

          _this3.rest.addProperty(_this3.property);
        };
      }

      _createClass(AddPropertyComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return AddPropertyComponent;
    }();

    AddPropertyComponent.ctorParameters = function () {
      return [{
        type: _rest_service__WEBPACK_IMPORTED_MODULE_3__["RestService"]
      }];
    };

    AddPropertyComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-add-property',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./add-property.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/add-property/add-property.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./add-property.component.css */
      "./src/app/add-property/add-property.component.css")).default]
    })], AddPropertyComponent);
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
    /* harmony import */


    var _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./add-property/add-property.component */
    "./src/app/add-property/add-property.component.ts");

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
    }, {
      path: 'AddProperty',
      component: _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_6__["AddPropertyComponent"]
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


    __webpack_exports__["default"] = ".backdrop {\r\n    background-image: -webkit-gradient( linear, left top, left bottom, from(rgba(37, 206, 209, 0.45)), to(rgba(255, 25, 45, 0.45))), url('house-background-image.jpeg');\r\n    background-image: linear-gradient( rgba(37, 206, 209, 0.45), rgba(255, 25, 45, 0.45)), url('house-background-image.jpeg');\r\n    background-size: cover;\r\n    height: calc(100vh - 56px);\r\n    background-position: center bottom;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxtS0FBbUk7SUFBbkkseUhBQW1JO0lBQ25JLHNCQUFzQjtJQUN0QiwwQkFBMEI7SUFDMUIsa0NBQWtDO0FBQ3RDIiwiZmlsZSI6InNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuYmFja2Ryb3Age1xyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KCByZ2JhKDM3LCAyMDYsIDIwOSwgMC40NSksIHJnYmEoMjU1LCAyNSwgNDUsIDAuNDUpKSwgdXJsKCcuLi9hc3NldHMvaG91c2UtYmFja2dyb3VuZC1pbWFnZS5qcGVnJyk7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgaGVpZ2h0OiBjYWxjKDEwMHZoIC0gNTZweCk7XHJcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXIgYm90dG9tO1xyXG59Il19 */";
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
    /* harmony import */


    var _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
    /*! ./add-property/add-property.component */
    "./src/app/add-property/add-property.component.ts");
    /* harmony import */


    var _shared_shared_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
    /*! ./shared/shared.module */
    "./src/app/shared/shared.module.ts");

    var AppModule = function AppModule() {
      _classCallCheck(this, AppModule);
    };

    AppModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"], _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_13__["NavbarComponent"], _house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_14__["HouseThreadComponent"], _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_17__["AddPropertyComponent"]],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["BrowserModule"], _account_account_module__WEBPACK_IMPORTED_MODULE_12__["AccountModule"], _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClientModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"], _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["StoreModule"].forRoot(_applicationStore_reducers__WEBPACK_IMPORTED_MODULE_10__["applicationReducerMap"]), _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_7__["StoreDevtoolsModule"].instrument({
        maxAge: 25,
        logOnly: _environments_environment__WEBPACK_IMPORTED_MODULE_16__["environment"].production
      }), _ngrx_effects___WEBPACK_IMPORTED_MODULE_6__["EffectsModule"].forRoot([_applicationStore_effects_user_effect__WEBPACK_IMPORTED_MODULE_9__["UserEffects"]]), _app_routing_module__WEBPACK_IMPORTED_MODULE_8__["AppRoutingModule"], _shared_shared_module__WEBPACK_IMPORTED_MODULE_18__["SharedModule"]],
      providers: [_rest_service__WEBPACK_IMPORTED_MODULE_15__["RestService"]],
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"]]
    })], AppModule);
    /***/
  },

  /***/
  "./src/app/applicationStore/actionTypes/PropertyThread.actionTypes.ts":
  /*!****************************************************************************!*\
    !*** ./src/app/applicationStore/actionTypes/PropertyThread.actionTypes.ts ***!
    \****************************************************************************/

  /*! exports provided: PropertyThreadActionTypes */

  /***/
  function srcAppApplicationStoreActionTypesPropertyThreadActionTypesTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActionTypes", function () {
      return PropertyThreadActionTypes;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var PropertyThreadActionTypes;

    (function (PropertyThreadActionTypes) {
      PropertyThreadActionTypes["load"] = "LOADING_PROPERTY_THREAD";
      PropertyThreadActionTypes["Success"] = "PROPERTY_THREAD_SUCCESS";
      PropertyThreadActionTypes["failed"] = "PROPERTY_THREAD_FAILED";
      PropertyThreadActionTypes["loadMore"] = "PROPERTY_LOAD_MORE";
      PropertyThreadActionTypes["loadMoreSuccess"] = "PROPERTY_LOAD_MORE_SUCCESS";
    })(PropertyThreadActionTypes || (PropertyThreadActionTypes = {}));
    /***/

  },

  /***/
  "./src/app/applicationStore/actionTypes/User.actionTypes.ts":
  /*!******************************************************************!*\
    !*** ./src/app/applicationStore/actionTypes/User.actionTypes.ts ***!
    \******************************************************************/

  /*! exports provided: UserActionTypes */

  /***/
  function srcAppApplicationStoreActionTypesUserActionTypesTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UserActionTypes", function () {
      return UserActionTypes;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var UserActionTypes;

    (function (UserActionTypes) {
      UserActionTypes["logIn"] = "LOG_IN";
      UserActionTypes["logInSuccess"] = "LOG_IN_SUCCESS";
      UserActionTypes["logInFailed"] = "LOG_IN_FAILED";
      UserActionTypes["register"] = "REGISTER";
      UserActionTypes["registerSuccess"] = "REGISTER_SUCCESS";
      UserActionTypes["registerFailed"] = "REGISTER_FAILED";
      UserActionTypes["updateUser"] = "UPDATE_USER";
      UserActionTypes["updateUserSuccess"] = "UPDATE_USER_SUCCESS";
      UserActionTypes["updateUserFailed"] = "UPDATE_USER_FAILED";
      UserActionTypes["getUser"] = "GET_USER";
      UserActionTypes["getUserSuccess"] = "GET_USER_SUCCESS";
      UserActionTypes["getUserFailed"] = "GET_USER_FAILED";
    })(UserActionTypes || (UserActionTypes = {}));
    /***/

  },

  /***/
  "./src/app/applicationStore/actionTypes/index.ts":
  /*!*******************************************************!*\
    !*** ./src/app/applicationStore/actionTypes/index.ts ***!
    \*******************************************************/

  /*! exports provided: PropertyThreadActionTypes, UserActionTypes */

  /***/
  function srcAppApplicationStoreActionTypesIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./PropertyThread.actionTypes */
    "./src/app/applicationStore/actionTypes/PropertyThread.actionTypes.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActionTypes", function () {
      return _PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"];
    });
    /* harmony import */


    var _User_actionTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./User.actionTypes */
    "./src/app/applicationStore/actionTypes/User.actionTypes.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActionTypes", function () {
      return _User_actionTypes__WEBPACK_IMPORTED_MODULE_2__["UserActionTypes"];
    });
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


    var src_app_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! src/app/applicationStore/actionTypes/PropertyThread.actionTypes */
    "./src/app/applicationStore/actionTypes/PropertyThread.actionTypes.ts");

    var ParentAction = function ParentAction() {
      _classCallCheck(this, ParentAction);
    };

    var Load = function Load() {
      _classCallCheck(this, Load);

      this.type = src_app_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].load;
    };

    var Success = function Success(properties) {
      _classCallCheck(this, Success);

      this.properties = properties;
      this.type = src_app_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].Success;
    };

    var Failed = function Failed(error) {
      _classCallCheck(this, Failed);

      this.error = error;
      this.type = src_app_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].failed;
    };

    var LoadMore = function LoadMore() {
      _classCallCheck(this, LoadMore);

      this.type = src_app_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].loadMore;
    };
    /***/

  },

  /***/
  "./src/app/applicationStore/actions/user.actions.ts":
  /*!**********************************************************!*\
    !*** ./src/app/applicationStore/actions/user.actions.ts ***!
    \**********************************************************/

  /*! exports provided: UserActionParent, LogIn, LogInSuccess, LogInFailed, Register, RegisterSuccess, RegisterFailed, UpdateUser, UpdateUserSuccess, UpdateUserFailed, GetUser, GetUserSuccess, GetUserFailed */

  /***/
  function srcAppApplicationStoreActionsUserActionsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UserActionParent", function () {
      return UserActionParent;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "LogIn", function () {
      return LogIn;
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


    __webpack_require__.d(__webpack_exports__, "Register", function () {
      return Register;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "RegisterSuccess", function () {
      return RegisterSuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "RegisterFailed", function () {
      return RegisterFailed;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "UpdateUser", function () {
      return UpdateUser;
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


    __webpack_require__.d(__webpack_exports__, "GetUser", function () {
      return GetUser;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserSuccess", function () {
      return GetUserSuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserFailed", function () {
      return GetUserFailed;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/app/applicationStore/actionTypes/index.ts");

    var UserActionParent = function UserActionParent() {
      _classCallCheck(this, UserActionParent);
    };

    var LogIn = function LogIn(payload) {
      _classCallCheck(this, LogIn);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logIn;
    };

    var LogInSuccess = function LogInSuccess() {
      _classCallCheck(this, LogInSuccess);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logInSuccess;
    };

    var LogInFailed = function LogInFailed(payload) {
      _classCallCheck(this, LogInFailed);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logInFailed;
    };

    var Register = function Register(payload) {
      _classCallCheck(this, Register);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].register;
    };

    var RegisterSuccess = function RegisterSuccess() {
      _classCallCheck(this, RegisterSuccess);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].registerSuccess;
    };

    var RegisterFailed = function RegisterFailed(payload) {
      _classCallCheck(this, RegisterFailed);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].registerFailed;
    };

    var UpdateUser = function UpdateUser(user) {
      _classCallCheck(this, UpdateUser);

      this.user = user;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUser;
    };

    var UpdateUserSuccess = function UpdateUserSuccess() {
      _classCallCheck(this, UpdateUserSuccess);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUserSuccess;
    };

    var UpdateUserFailed = function UpdateUserFailed(payload) {
      _classCallCheck(this, UpdateUserFailed);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUserFailed;
    };

    var GetUser = function GetUser() {
      _classCallCheck(this, GetUser);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUser;
    };

    var GetUserSuccess = function GetUserSuccess(payload) {
      _classCallCheck(this, GetUserSuccess);

      this.payload = payload;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUserSuccess;
    };

    var GetUserFailed = function GetUserFailed() {
      _classCallCheck(this, GetUserFailed);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUserFailed;
    };
    /***/

  },

  /***/
  "./src/app/applicationStore/effects/index.ts":
  /*!***************************************************!*\
    !*** ./src/app/applicationStore/effects/index.ts ***!
    \***************************************************/

  /*! exports provided: effects */

  /***/
  function srcAppApplicationStoreEffectsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "effects", function () {
      return effects;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_effect__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.effect */
    "./src/app/applicationStore/effects/user.effect.ts");

    var effects = [_user_effect__WEBPACK_IMPORTED_MODULE_1__["UserEffects"]];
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


    var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs */
    "./node_modules/rxjs/_esm2015/index.js");
    /* harmony import */


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");
    /* harmony import */


    var _rest_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../rest.service */
    "./src/app/rest.service.ts");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/app/applicationStore/actionTypes/index.ts");
    /* harmony import */


    var _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../actions/user.actions */
    "./src/app/applicationStore/actions/user.actions.ts");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");

    var UserEffects = function UserEffects(actions$, rest, store) {
      var _this4 = this;

      _classCallCheck(this, UserEffects);

      this.actions$ = actions$;
      this.rest = rest;
      this.store = store;
      this.logInAction$ = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].logIn), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this4.rest.logIn(action.payload).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["tap"])(function () {
          return _this4.store.dispatch(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["GetUser"]());
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInSuccess"]();
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInFailed"](error.error));
        }));
      }));
      this.registerAction = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].register), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this4.rest.register(action.payload).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function () {
          return [new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["RegisterSuccess"]()];
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["RegisterFailed"](error.error));
        }));
      }));
      this.getUserAction = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].getUser), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this4.rest.myDetails().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["GetUserSuccess"](user);
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["RegisterFailed"](error.error));
        }));
      }));
    };

    UserEffects.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Actions"]
      }, {
        type: _rest_service__WEBPACK_IMPORTED_MODULE_5__["RestService"]
      }, {
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_8__["Store"]
      }];
    };

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], UserEffects.prototype, "logInAction$", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], UserEffects.prototype, "registerAction", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], UserEffects.prototype, "getUserAction", void 0);
    UserEffects = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], UserEffects);
    /***/
  },

  /***/
  "./src/app/applicationStore/index.ts":
  /*!*******************************************!*\
    !*** ./src/app/applicationStore/index.ts ***!
    \*******************************************/

  /*! exports provided: applicationReducerMap, UserActions, PropertyThreadActions, PropertyThreadActionTypes, UserActionTypes, UserSelectors, PropertyThreadSelectors, effects */

  /***/
  function srcAppApplicationStoreIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./actions */
    "./src/app/applicationStore/actions/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActions", function () {
      return _actions__WEBPACK_IMPORTED_MODULE_1__["UserActions"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActions", function () {
      return _actions__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActions"];
    });
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./actionTypes */
    "./src/app/applicationStore/actionTypes/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActionTypes", function () {
      return _actionTypes__WEBPACK_IMPORTED_MODULE_2__["PropertyThreadActionTypes"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActionTypes", function () {
      return _actionTypes__WEBPACK_IMPORTED_MODULE_2__["UserActionTypes"];
    });
    /* harmony import */


    var _reducers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./reducers */
    "./src/app/applicationStore/reducers/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "applicationReducerMap", function () {
      return _reducers__WEBPACK_IMPORTED_MODULE_3__["applicationReducerMap"];
    });
    /* harmony import */


    var _selectors__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./selectors */
    "./src/app/applicationStore/selectors/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserSelectors", function () {
      return _selectors__WEBPACK_IMPORTED_MODULE_4__["UserSelectors"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadSelectors", function () {
      return _selectors__WEBPACK_IMPORTED_MODULE_4__["PropertyThreadSelectors"];
    });
    /* harmony import */


    var _effects__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./effects */
    "./src/app/applicationStore/effects/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "effects", function () {
      return _effects__WEBPACK_IMPORTED_MODULE_5__["effects"];
    });
    /***/

  },

  /***/
  "./src/app/applicationStore/reducers/index.ts":
  /*!****************************************************!*\
    !*** ./src/app/applicationStore/reducers/index.ts ***!
    \****************************************************/

  /*! exports provided: applicationReducerMap */

  /***/
  function srcAppApplicationStoreReducersIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "applicationReducerMap", function () {
      return applicationReducerMap;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_reducer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.reducer */
    "./src/app/applicationStore/reducers/user.reducer.ts");
    /* harmony import */


    var _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.reducer */
    "./src/app/applicationStore/reducers/propertyThread.reducer.ts");

    var applicationReducerMap = {
      user: _user_reducer__WEBPACK_IMPORTED_MODULE_1__["UserReducer"],
      propertyThread: _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["PropertyThreadReducer"]
    };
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


    var _actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/app/applicationStore/actionTypes/index.ts");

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
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].load:
          return Object.assign(Object.assign({}, state), {
            loading: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].Success:
          return Object.assign(Object.assign({}, state), {
            entities: arrayToObject(action.payload, {}),
            loading: false,
            loaded: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].failed:
          return Object.assign(Object.assign({}, state), {
            loading: false,
            loaded: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].loadMore:
          return Object.assign(Object.assign({}, state), {
            loading: false,
            loaded: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].loadMoreSuccess:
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


    var _actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/app/applicationStore/actionTypes/index.ts");

    var intialState = {
      data: null,
      isLoggedIn: false,
      loading: false
    };

    function UserReducer() {
      var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : intialState;
      var action = arguments.length > 1 ? arguments[1] : undefined;

      switch (action.type) {
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logIn:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logInSuccess:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].logInFailed:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].register:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].registerSuccess:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].registerFailed:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUser:
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUserSuccess:
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].updateUserFailed:
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUser:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: false,
            loading: true
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUserSuccess:
          return Object.assign(Object.assign({}, state), {
            data: action.payload,
            isLoggedIn: true,
            loading: false
          });

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["UserActionTypes"].getUserFailed:
          return Object.assign(Object.assign({}, state), {
            isLoggedIn: true,
            loading: false
          });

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
  "./src/app/applicationStore/selectors/index.ts":
  /*!*****************************************************!*\
    !*** ./src/app/applicationStore/selectors/index.ts ***!
    \*****************************************************/

  /*! exports provided: UserSelectors, PropertyThreadSelectors */

  /***/
  function srcAppApplicationStoreSelectorsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_selectors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.selectors */
    "./src/app/applicationStore/selectors/user.selectors.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "UserSelectors", function () {
      return _user_selectors__WEBPACK_IMPORTED_MODULE_1__;
    });
    /* harmony import */


    var _propertyThread_selectors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.selectors */
    "./src/app/applicationStore/selectors/propertyThread.selectors.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadSelectors", function () {
      return _propertyThread_selectors__WEBPACK_IMPORTED_MODULE_2__;
    });
    /***/

  },

  /***/
  "./src/app/applicationStore/selectors/propertyThread.selectors.ts":
  /*!************************************************************************!*\
    !*** ./src/app/applicationStore/selectors/propertyThread.selectors.ts ***!
    \************************************************************************/

  /*! exports provided: GetPropertyThreadState, GetPropertyThreadEntities, GetPropertyThreadLoading, GetPropertyThreadLoaded */

  /***/
  function srcAppApplicationStoreSelectorsPropertyThreadSelectorsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadState", function () {
      return GetPropertyThreadState;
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


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../reducers/propertyThread.reducer */
    "./src/app/applicationStore/reducers/propertyThread.reducer.ts");

    var GetPropertyThreadState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('propertyThread');
    var GetPropertyThreadEntities = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadEntities"]);
    var GetPropertyThreadLoading = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadLoading"]);
    var GetPropertyThreadLoaded = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadLoaded"]);
    /***/
  },

  /***/
  "./src/app/applicationStore/selectors/user.selectors.ts":
  /*!**************************************************************!*\
    !*** ./src/app/applicationStore/selectors/user.selectors.ts ***!
    \**************************************************************/

  /*! exports provided: GetUserState, GetUser, GetUserLoading, GetUserLoggedIn */

  /***/
  function srcAppApplicationStoreSelectorsUserSelectorsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserState", function () {
      return GetUserState;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUser", function () {
      return GetUser;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserLoading", function () {
      return GetUserLoading;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetUserLoggedIn", function () {
      return GetUserLoggedIn;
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


    var _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../reducers/user.reducer */
    "./src/app/applicationStore/reducers/user.reducer.ts");

    var GetUserState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('user');
    var GetUser = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUser"]);
    var GetUserLoading = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUserLoading"]);
    var GetUserLoggedIn = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUserLoggedIn"]);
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
      eLogInResult[eLogInResult["AlreadyLoggedIn"] = 4] = "AlreadyLoggedIn";
    })(eLogInResult || (eLogInResult = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/eRegisterResult.enum.ts":
  /*!******************************************************!*\
    !*** ./src/app/common/Enums/eRegisterResult.enum.ts ***!
    \******************************************************/

  /*! exports provided: eRegisterResult */

  /***/
  function srcAppCommonEnumsERegisterResultEnumTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "eRegisterResult", function () {
      return eRegisterResult;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var eRegisterResult;

    (function (eRegisterResult) {
      eRegisterResult[eRegisterResult["Success"] = 0] = "Success";
      eRegisterResult[eRegisterResult["UserNameTaken"] = 1] = "UserNameTaken";
      eRegisterResult[eRegisterResult["Failed"] = 2] = "Failed";
      eRegisterResult[eRegisterResult["PasswordNull"] = 3] = "PasswordNull";
      eRegisterResult[eRegisterResult["UserNameNull"] = 4] = "UserNameNull";
      eRegisterResult[eRegisterResult["PasswordTooShort"] = 5] = "PasswordTooShort";
      eRegisterResult[eRegisterResult["NoNumeric"] = 6] = "NoNumeric";
      eRegisterResult[eRegisterResult["NoSpecial"] = 7] = "NoSpecial";
      eRegisterResult[eRegisterResult["NoUpper"] = 8] = "NoUpper";
      eRegisterResult[eRegisterResult["NoLower"] = 9] = "NoLower";
    })(eRegisterResult || (eRegisterResult = {}));
    /***/

  },

  /***/
  "./src/app/common/Enums/index.ts":
  /*!***************************************!*\
    !*** ./src/app/common/Enums/index.ts ***!
    \***************************************/

  /*! exports provided: eLogInResult, eRegisterResult */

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


    var _eRegisterResult_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./eRegisterResult.enum */
    "./src/app/common/Enums/eRegisterResult.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eRegisterResult", function () {
      return _eRegisterResult_enum__WEBPACK_IMPORTED_MODULE_2__["eRegisterResult"];
    });
    /***/

  },

  /***/
  "./src/app/common/Extensions/arrayExtend.ts":
  /*!**************************************************!*\
    !*** ./src/app/common/Extensions/arrayExtend.ts ***!
    \**************************************************/

  /*! no exports provided */

  /***/
  function srcAppCommonExtensionsArrayExtendTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    Array.prototype.Contains = function (item) {
      return this.some(function (value) {
        return value === item;
      });
    };
    /***/

  },

  /***/
  "./src/app/common/Extensions/stringExtend.ts":
  /*!***************************************************!*\
    !*** ./src/app/common/Extensions/stringExtend.ts ***!
    \***************************************************/

  /*! no exports provided */

  /***/
  function srcAppCommonExtensionsStringExtendTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _arrayExtend__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./arrayExtend */
    "./src/app/common/Extensions/arrayExtend.ts");

    var numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    var specials = ['!', '”', '#', '$', '%', '&', '’', '(', ')', '*', '+', ',', '-', '.', '/', ':', ';', '<', '=', '>', '?', '@', '[', '\\', ']', '^', '_', '`', '{', '|', '}', '~', '}'];

    String.prototype.ContainsUpper = function () {
      var stringArray = String(this).split('');
      return stringArray.some(function (v) {
        return v === v.toUpperCase();
      });
    };

    String.prototype.ContainsLower = function () {
      var stringArray = String(this).split('');
      return stringArray.some(function (v) {
        return v === v.toLocaleLowerCase();
      });
    };

    String.prototype.ContainsNumber = function () {
      var stringArray = String(this).split('');
      return stringArray.some(function (v) {
        return numbers.Contains(v);
      });
    };

    String.prototype.ContainsSpecial = function () {
      var stringArray = String(this).split('');
      return stringArray.some(function (v) {
        return specials.Contains(v);
      });
    };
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
      userNameToShort: 'Username must be at least 8 Characters long',
      loginFailed: 'Log in failed, please try again.',
      alreadyLoggedIn: ' You are already logged in.'
    };
    /***/
  },

  /***/
  "./src/app/common/index.ts":
  /*!*********************************!*\
    !*** ./src/app/common/index.ts ***!
    \*********************************/

  /*! exports provided: errors, eLogInResult, eRegisterResult, NewAddress, NewProperty, NewRegisterModel, NewAddProperty */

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


    __webpack_require__.d(__webpack_exports__, "eRegisterResult", function () {
      return _Enums__WEBPACK_IMPORTED_MODULE_1__["eRegisterResult"];
    });
    /* harmony import */


    var _models__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./models */
    "./src/app/common/models/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddress", function () {
      return _models__WEBPACK_IMPORTED_MODULE_2__["NewAddress"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewProperty", function () {
      return _models__WEBPACK_IMPORTED_MODULE_2__["NewProperty"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewRegisterModel", function () {
      return _models__WEBPACK_IMPORTED_MODULE_2__["NewRegisterModel"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddProperty", function () {
      return _models__WEBPACK_IMPORTED_MODULE_2__["NewAddProperty"];
    });
    /* harmony import */


    var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./errors */
    "./src/app/common/errors.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "errors", function () {
      return _errors__WEBPACK_IMPORTED_MODULE_3__["errors"];
    });
    /***/

  },

  /***/
  "./src/app/common/models/Register.model.ts":
  /*!*************************************************!*\
    !*** ./src/app/common/models/Register.model.ts ***!
    \*************************************************/

  /*! exports provided: NewRegisterModel */

  /***/
  function srcAppCommonModelsRegisterModelTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NewRegisterModel", function () {
      return NewRegisterModel;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/app/common/models/address.ts");

    var NewRegisterModel = function NewRegisterModel() {
      return {
        FirstName: '',
        LastName: '',
        UserName: '',
        Password: '',
        ConfirmPassword: '',
        Email: '',
        Address: Object(_address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"])()
      };
    };
    /***/

  },

  /***/
  "./src/app/common/models/addProperty.Model.ts":
  /*!****************************************************!*\
    !*** ./src/app/common/models/addProperty.Model.ts ***!
    \****************************************************/

  /*! exports provided: NewAddProperty */

  /***/
  function srcAppCommonModelsAddPropertyModelTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NewAddProperty", function () {
      return NewAddProperty;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/app/common/models/address.ts");

    var NewAddProperty = function NewAddProperty() {
      return {
        id: '',
        Owner: null,
        Title: '',
        Description: '',
        Address: Object(_address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"])(),
        Images: []
      };
    };
    /***/

  },

  /***/
  "./src/app/common/models/address.ts":
  /*!******************************************!*\
    !*** ./src/app/common/models/address.ts ***!
    \******************************************/

  /*! exports provided: NewAddress */

  /***/
  function srcAppCommonModelsAddressTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NewAddress", function () {
      return NewAddress;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var NewAddress = function NewAddress() {
      return {
        Number: '',
        Street: '',
        Town: '',
        City: '',
        County: '',
        Postcode: ''
      };
    };
    /***/

  },

  /***/
  "./src/app/common/models/index.ts":
  /*!****************************************!*\
    !*** ./src/app/common/models/index.ts ***!
    \****************************************/

  /*! exports provided: NewAddress, NewProperty, NewRegisterModel, NewAddProperty */

  /***/
  function srcAppCommonModelsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/app/common/models/address.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddress", function () {
      return _address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"];
    });
    /* harmony import */


    var _property__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./property */
    "./src/app/common/models/property.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewProperty", function () {
      return _property__WEBPACK_IMPORTED_MODULE_2__["NewProperty"];
    });
    /* harmony import */


    var _Register_model__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./Register.model */
    "./src/app/common/models/Register.model.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewRegisterModel", function () {
      return _Register_model__WEBPACK_IMPORTED_MODULE_3__["NewRegisterModel"];
    });
    /* harmony import */


    var _addProperty_Model__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./addProperty.Model */
    "./src/app/common/models/addProperty.Model.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddProperty", function () {
      return _addProperty_Model__WEBPACK_IMPORTED_MODULE_4__["NewAddProperty"];
    });
    /***/

  },

  /***/
  "./src/app/common/models/property.ts":
  /*!*******************************************!*\
    !*** ./src/app/common/models/property.ts ***!
    \*******************************************/

  /*! exports provided: NewProperty */

  /***/
  function srcAppCommonModelsPropertyTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NewProperty", function () {
      return NewProperty;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/app/common/models/address.ts");

    var NewProperty = function NewProperty() {
      return {
        id: '',
        Owner: null,
        Title: '',
        Description: '',
        Address: Object(_address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"])()
      };
    };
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


    __webpack_exports__["default"] = ".navbar::after {\r\n    position: absolute;\r\n    content: '';\r\n    bottom: -20px;\r\n    right: 0;\r\n    height: 2px;\r\n    border-right: solid 100vw #FF8A5B;\r\n    border-bottom: solid 20px transparent;\r\n}\r\n\r\n.navbar {\r\n    background-color: #FF8A5B;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbmF2YmFyL25hdmJhci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxhQUFhO0lBQ2IsUUFBUTtJQUNSLFdBQVc7SUFDWCxpQ0FBaUM7SUFDakMscUNBQXFDO0FBQ3pDOztBQUVBO0lBQ0kseUJBQXlCO0FBQzdCIiwiZmlsZSI6InNyYy9hcHAvbmF2YmFyL25hdmJhci5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLm5hdmJhcjo6YWZ0ZXIge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBib3R0b206IC0yMHB4O1xyXG4gICAgcmlnaHQ6IDA7XHJcbiAgICBoZWlnaHQ6IDJweDtcclxuICAgIGJvcmRlci1yaWdodDogc29saWQgMTAwdncgI0ZGOEE1QjtcclxuICAgIGJvcmRlci1ib3R0b206IHNvbGlkIDIwcHggdHJhbnNwYXJlbnQ7XHJcbn1cclxuXHJcbi5uYXZiYXIge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogI0ZGOEE1QjtcclxufSJdfQ== */";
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
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../applicationStore */
    "./src/app/applicationStore/index.ts");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _ngrx_effects__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @ngrx/effects */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");

    var NavbarComponent =
    /*#__PURE__*/
    function () {
      function NavbarComponent(actions$, store) {
        _classCallCheck(this, NavbarComponent);

        this.actions$ = actions$;
        this.store = store;
        this.JSON = JSON;
      }

      _createClass(NavbarComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_2__["UserActions"].GetUser());
          this.user$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_2__["UserSelectors"].GetUser);
          this.isLoggedIn$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_2__["UserSelectors"].GetUserLoggedIn);
        }
      }]);

      return NavbarComponent;
    }();

    NavbarComponent.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_4__["Actions"]
      }, {
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"]
      }];
    };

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


    var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! rxjs/operators */
    "./node_modules/rxjs/_esm2015/operators/index.js");

    var endpoint = 'https://localhost:44399/api/';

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
            window.localStorage.setItem('userToken', res.headers.get('AccessToken'));
          }

          return body || {};
        }
      }, {
        key: "getHeaders",
        value: function getHeaders() {
          var AccessToken = window.localStorage.getItem('userToken') || '';
          var headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpHeaders"]({
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
            AccessToken: AccessToken
          });
          return headers;
        }
      }, {
        key: "logIn",
        value: function logIn(model) {
          return this.http.post(endpoint + "users/login", model, {
            headers: this.getHeaders(),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(this.extractData));
        }
      }, {
        key: "register",
        value: function register(model) {
          return this.http.post(endpoint + "users/register", model, {
            headers: this.getHeaders(),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(this.extractData));
        }
      }, {
        key: "myDetails",
        value: function myDetails() {
          return this.http.get(endpoint + "users/MyDetails", {
            headers: this.getHeaders(),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(this.extractData));
        }
      }, {
        key: "addProperty",
        value: function addProperty(model) {
          return this.http.post(endpoint + "Properties/Add", model, {
            headers: this.getHeaders(),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(this.extractData));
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
  "./src/app/shared/address/address.component.css":
  /*!******************************************************!*\
    !*** ./src/app/shared/address/address.component.css ***!
    \******************************************************/

  /*! exports provided: default */

  /***/
  function srcAppSharedAddressAddressComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3NoYXJlZC9hZGRyZXNzL2FkZHJlc3MuY29tcG9uZW50LmNzcyJ9 */";
    /***/
  },

  /***/
  "./src/app/shared/address/address.component.ts":
  /*!*****************************************************!*\
    !*** ./src/app/shared/address/address.component.ts ***!
    \*****************************************************/

  /*! exports provided: AddressComponent */

  /***/
  function srcAppSharedAddressAddressComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AddressComponent", function () {
      return AddressComponent;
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


    var _genericFunctions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../genericFunctions */
    "./src/app/shared/genericFunctions.ts");
    /* harmony import */


    var src_app_common_models_address__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! src/app/common/models/address */
    "./src/app/common/models/address.ts");

    var AddressComponent_1;

    var AddressComponent = AddressComponent_1 =
    /*#__PURE__*/
    function () {
      function AddressComponent() {
        _classCallCheck(this, AddressComponent);

        this.onTouchedCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_2__["noop"];
        this.onChangeCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_2__["noop"];
      }

      _createClass(AddressComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.localValue = Object(src_app_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
        }
      }, {
        key: "writeValue",
        value: function writeValue(value) {
          if (value == null) {
            this.localValue = Object(src_app_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
          } else if (value !== this.localValue) {
            this.localValue = value;
          }
        }
      }, {
        key: "registerOnChange",
        value: function registerOnChange(fn) {
          this.onChangeCallback = fn;
        }
      }, {
        key: "registerOnTouched",
        value: function registerOnTouched(fn) {
          this.onTouchedCallback = fn;
        }
      }, {
        key: "value",
        get: function get() {
          return this.localValue;
        },
        set: function set(v) {
          if (v == null) {
            this.localValue = Object(src_app_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
          } else if (v !== this.localValue) {
            this.localValue = v;
            this.onChangeCallback(v);
          }
        }
      }]);

      return AddressComponent;
    }();

    AddressComponent = AddressComponent_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-address',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./address.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/address/address.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_2__["CreateAccessor"])(AddressComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./address.component.css */
      "./src/app/shared/address/address.component.css")).default]
    })], AddressComponent);
    /***/
  },

  /***/
  "./src/app/shared/button/button.component.css":
  /*!****************************************************!*\
    !*** ./src/app/shared/button/button.component.css ***!
    \****************************************************/

  /*! exports provided: default */

  /***/
  function srcAppSharedButtonButtonComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".dimondBtn {\r\n    padding: 0;\r\n    border: none;\r\n    width: 190px;\r\n    height: 0;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-bottom: 20px solid #49b4c9;\r\n    position: relative;\r\n    background-color: transparent;\r\n}\r\n\r\n.dimondBtn::before {\r\n    padding: 0;\r\n    background-color: transparent;\r\n    content: \" \";\r\n    top: 20px;\r\n    left: -40px;\r\n    position: absolute;\r\n    width: 190px;\r\n    border: none;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-top: 20px solid #1594ad;\r\n}\r\n\r\n.dimondBtn:hover {\r\n    -webkit-filter: brightness(108%);\r\n            filter: brightness(108%);\r\n    cursor: pointer;\r\n}\r\n\r\n.dimondBtn span {\r\n    background-color: transparent;\r\n    margin: -2px auto auto 0;\r\n    font-size: 26px;\r\n    -webkit-transform: translate(-50%, 0);\r\n            transform: translate(-50%, 0);\r\n    position: absolute;\r\n    color: #eeeeee;\r\n    white-space: nowrap;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvc2hhcmVkL2J1dHRvbi9idXR0b24uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLFVBQVU7SUFDVixZQUFZO0lBQ1osWUFBWTtJQUNaLFNBQVM7SUFDVCxtQ0FBbUM7SUFDbkMsb0NBQW9DO0lBQ3BDLGlDQUFpQztJQUNqQyxrQkFBa0I7SUFDbEIsNkJBQTZCO0FBQ2pDOztBQUVBO0lBQ0ksVUFBVTtJQUNWLDZCQUE2QjtJQUM3QixZQUFZO0lBQ1osU0FBUztJQUNULFdBQVc7SUFDWCxrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLFlBQVk7SUFDWixtQ0FBbUM7SUFDbkMsb0NBQW9DO0lBQ3BDLDhCQUE4QjtBQUNsQzs7QUFFQTtJQUNJLGdDQUF3QjtZQUF4Qix3QkFBd0I7SUFDeEIsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLDZCQUE2QjtJQUM3Qix3QkFBd0I7SUFDeEIsZUFBZTtJQUNmLHFDQUE2QjtZQUE3Qiw2QkFBNkI7SUFDN0Isa0JBQWtCO0lBQ2xCLGNBQWM7SUFDZCxtQkFBbUI7QUFDdkIiLCJmaWxlIjoic3JjL2FwcC9zaGFyZWQvYnV0dG9uL2J1dHRvbi5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmRpbW9uZEJ0biB7XHJcbiAgICBwYWRkaW5nOiAwO1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgd2lkdGg6IDE5MHB4O1xyXG4gICAgaGVpZ2h0OiAwO1xyXG4gICAgYm9yZGVyLWxlZnQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItcmlnaHQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItYm90dG9tOiAyMHB4IHNvbGlkICM0OWI0Yzk7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcclxufVxyXG5cclxuLmRpbW9uZEJ0bjo6YmVmb3JlIHtcclxuICAgIHBhZGRpbmc6IDA7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICAgIGNvbnRlbnQ6IFwiIFwiO1xyXG4gICAgdG9wOiAyMHB4O1xyXG4gICAgbGVmdDogLTQwcHg7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB3aWR0aDogMTkwcHg7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBib3JkZXItbGVmdDogNDBweCBzb2xpZCB0cmFuc3BhcmVudDtcclxuICAgIGJvcmRlci1yaWdodDogNDBweCBzb2xpZCB0cmFuc3BhcmVudDtcclxuICAgIGJvcmRlci10b3A6IDIwcHggc29saWQgIzE1OTRhZDtcclxufVxyXG5cclxuLmRpbW9uZEJ0bjpob3ZlciB7XHJcbiAgICBmaWx0ZXI6IGJyaWdodG5lc3MoMTA4JSk7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG4gc3BhbiB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICAgIG1hcmdpbjogLTJweCBhdXRvIGF1dG8gMDtcclxuICAgIGZvbnQtc2l6ZTogMjZweDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIDApO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgY29sb3I6ICNlZWVlZWU7XHJcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG59Il19 */";
    /***/
  },

  /***/
  "./src/app/shared/button/button.component.ts":
  /*!***************************************************!*\
    !*** ./src/app/shared/button/button.component.ts ***!
    \***************************************************/

  /*! exports provided: ButtonComponent */

  /***/
  function srcAppSharedButtonButtonComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ButtonComponent", function () {
      return ButtonComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var ButtonComponent =
    /*#__PURE__*/
    function () {
      function ButtonComponent() {
        _classCallCheck(this, ButtonComponent);
      }

      _createClass(ButtonComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return ButtonComponent;
    }();

    ButtonComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-button',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./button.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/button/button.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./button.component.css */
      "./src/app/shared/button/button.component.css")).default]
    })], ButtonComponent);
    /***/
  },

  /***/
  "./src/app/shared/genericFunctions.ts":
  /*!********************************************!*\
    !*** ./src/app/shared/genericFunctions.ts ***!
    \********************************************/

  /*! exports provided: CreateAccessor, noop */

  /***/
  function srcAppSharedGenericFunctionsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CreateAccessor", function () {
      return CreateAccessor;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "noop", function () {
      return noop;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var CreateAccessor = function CreateAccessor(component) {
      return {
        provide: _angular_forms__WEBPACK_IMPORTED_MODULE_1__["NG_VALUE_ACCESSOR"],
        useExisting: Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["forwardRef"])(function () {
          return component;
        }),
        multi: true
      };
    };

    var noop = function noop() {};
    /***/

  },

  /***/
  "./src/app/shared/image-uploader/image-uploader.component.css":
  /*!********************************************************************!*\
    !*** ./src/app/shared/image-uploader/image-uploader.component.css ***!
    \********************************************************************/

  /*! exports provided: default */

  /***/
  function srcAppSharedImageUploaderImageUploaderComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#imageFileInput {\r\n    display: none;\r\n}\r\n\r\n#addImage {\r\n    position: absolute;\r\n    font-size: 50px;\r\n    color: #006a80;\r\n    cursor: pointer;\r\n    left: 20px;\r\n    stroke: #fff;\r\n    stroke-width: 5px;\r\n    display: none;\r\n}\r\n\r\n#addImage:only-child {\r\n    display: block;\r\n}\r\n\r\n#imageWrapper:hover>#addImage {\r\n    display: block;\r\n}\r\n\r\n#addImage:hover {\r\n    color: #0185a0;\r\n}\r\n\r\n#imageWrapper {\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: horizontal;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: row;\r\n    flex-wrap: nowrap;\r\n    -webkit-box-pack: start;\r\n            justify-content: flex-start;\r\n    align-content: space-between;\r\n    -webkit-box-align: start;\r\n            align-items: flex-start;\r\n    overflow-x: auto;\r\n    overflow-y: hidden;\r\n    position: relative;\r\n    min-height: 60px;\r\n}\r\n\r\n.imageContainer {\r\n    -webkit-box-ordinal-group: 1;\r\n            order: 0;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    -webkit-align-self: auto;\r\n    align-self: auto;\r\n    max-height: 160px;\r\n    width: auto;\r\n    position: relative;\r\n}\r\n\r\n.image {\r\n    max-height: 160px;\r\n    width: auto;\r\n}\r\n\r\n.removeImage {\r\n    position: absolute;\r\n    right: 3px;\r\n    top: 3px;\r\n    display: none;\r\n}\r\n\r\n.imageContainer:hover>.removeImage {\r\n    display: block;\r\n}\r\n\r\n.removeImage {\r\n    font-size: 30px;\r\n    color: rgb(246, 63, 87);\r\n    stroke: #000000;\r\n    stroke-width: 10px;\r\n}\r\n\r\n.removeImage:hover {\r\n    color: rgb(228, 15, 43);\r\n    cursor: pointer;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvc2hhcmVkL2ltYWdlLXVwbG9hZGVyL2ltYWdlLXVwbG9hZGVyLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxhQUFhO0FBQ2pCOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLGVBQWU7SUFDZixjQUFjO0lBQ2QsZUFBZTtJQUNmLFVBQVU7SUFDVixZQUFZO0lBQ1osaUJBQWlCO0lBQ2pCLGFBQWE7QUFDakI7O0FBRUE7SUFDSSxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksY0FBYztBQUNsQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEI7O0FBRUE7SUFHSSxvQkFBYTtJQUFiLGFBQWE7SUFHYiw4QkFBbUI7SUFBbkIsNkJBQW1CO1lBQW5CLG1CQUFtQjtJQUduQixpQkFBaUI7SUFHakIsdUJBQTJCO1lBQTNCLDJCQUEyQjtJQUczQiw0QkFBNEI7SUFHNUIsd0JBQXVCO1lBQXZCLHVCQUF1QjtJQUN2QixnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFHSSw0QkFBUTtZQUFSLFFBQVE7SUFHUixtQkFBYztZQUFkLGNBQWM7SUFDZCx3QkFBd0I7SUFFeEIsZ0JBQWdCO0lBQ2hCLGlCQUFpQjtJQUNqQixXQUFXO0lBQ1gsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsUUFBUTtJQUNSLGFBQWE7QUFDakI7O0FBRUE7SUFDSSxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksZUFBZTtJQUNmLHVCQUF1QjtJQUN2QixlQUFlO0lBQ2Ysa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksdUJBQXVCO0lBQ3ZCLGVBQWU7QUFDbkIiLCJmaWxlIjoic3JjL2FwcC9zaGFyZWQvaW1hZ2UtdXBsb2FkZXIvaW1hZ2UtdXBsb2FkZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIiNpbWFnZUZpbGVJbnB1dCB7XHJcbiAgICBkaXNwbGF5OiBub25lO1xyXG59XHJcblxyXG4jYWRkSW1hZ2Uge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgZm9udC1zaXplOiA1MHB4O1xyXG4gICAgY29sb3I6ICMwMDZhODA7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICBsZWZ0OiAyMHB4O1xyXG4gICAgc3Ryb2tlOiAjZmZmO1xyXG4gICAgc3Ryb2tlLXdpZHRoOiA1cHg7XHJcbiAgICBkaXNwbGF5OiBub25lO1xyXG59XHJcblxyXG4jYWRkSW1hZ2U6b25seS1jaGlsZCB7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxufVxyXG5cclxuI2ltYWdlV3JhcHBlcjpob3Zlcj4jYWRkSW1hZ2Uge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbn1cclxuXHJcbiNhZGRJbWFnZTpob3ZlciB7XHJcbiAgICBjb2xvcjogIzAxODVhMDtcclxufVxyXG5cclxuI2ltYWdlV3JhcHBlciB7XHJcbiAgICBkaXNwbGF5OiAtbXMtZmxleGJveDtcclxuICAgIGRpc3BsYXk6IC13ZWJraXQtZmxleDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAtd2Via2l0LWZsZXgtZGlyZWN0aW9uOiByb3c7XHJcbiAgICAtbXMtZmxleC1kaXJlY3Rpb246IHJvdztcclxuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcbiAgICAtd2Via2l0LWZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAgLW1zLWZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAgZmxleC13cmFwOiBub3dyYXA7XHJcbiAgICAtd2Via2l0LWp1c3RpZnktY29udGVudDogZmxleC1zdGFydDtcclxuICAgIC1tcy1mbGV4LXBhY2s6IHN0YXJ0O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xyXG4gICAgLXdlYmtpdC1hbGlnbi1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gICAgLW1zLWZsZXgtbGluZS1wYWNrOiBqdXN0aWZ5O1xyXG4gICAgYWxpZ24tY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIC13ZWJraXQtYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgICAtbXMtZmxleC1hbGlnbjogc3RhcnQ7XHJcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICAgIG92ZXJmbG93LXg6IGF1dG87XHJcbiAgICBvdmVyZmxvdy15OiBoaWRkZW47XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBtaW4taGVpZ2h0OiA2MHB4O1xyXG59XHJcblxyXG4uaW1hZ2VDb250YWluZXIge1xyXG4gICAgLXdlYmtpdC1vcmRlcjogMDtcclxuICAgIC1tcy1mbGV4LW9yZGVyOiAwO1xyXG4gICAgb3JkZXI6IDA7XHJcbiAgICAtd2Via2l0LWZsZXg6IDAgMSBhdXRvO1xyXG4gICAgLW1zLWZsZXg6IDAgMSBhdXRvO1xyXG4gICAgZmxleDogMCAxIGF1dG87XHJcbiAgICAtd2Via2l0LWFsaWduLXNlbGY6IGF1dG87XHJcbiAgICAtbXMtZmxleC1pdGVtLWFsaWduOiBhdXRvO1xyXG4gICAgYWxpZ24tc2VsZjogYXV0bztcclxuICAgIG1heC1oZWlnaHQ6IDE2MHB4O1xyXG4gICAgd2lkdGg6IGF1dG87XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbn1cclxuXHJcbi5pbWFnZSB7XHJcbiAgICBtYXgtaGVpZ2h0OiAxNjBweDtcclxuICAgIHdpZHRoOiBhdXRvO1xyXG59XHJcblxyXG4ucmVtb3ZlSW1hZ2Uge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgcmlnaHQ6IDNweDtcclxuICAgIHRvcDogM3B4O1xyXG4gICAgZGlzcGxheTogbm9uZTtcclxufVxyXG5cclxuLmltYWdlQ29udGFpbmVyOmhvdmVyPi5yZW1vdmVJbWFnZSB7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxufVxyXG5cclxuLnJlbW92ZUltYWdlIHtcclxuICAgIGZvbnQtc2l6ZTogMzBweDtcclxuICAgIGNvbG9yOiByZ2IoMjQ2LCA2MywgODcpO1xyXG4gICAgc3Ryb2tlOiAjMDAwMDAwO1xyXG4gICAgc3Ryb2tlLXdpZHRoOiAxMHB4O1xyXG59XHJcblxyXG4ucmVtb3ZlSW1hZ2U6aG92ZXIge1xyXG4gICAgY29sb3I6IHJnYigyMjgsIDE1LCA0Myk7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/app/shared/image-uploader/image-uploader.component.ts":
  /*!*******************************************************************!*\
    !*** ./src/app/shared/image-uploader/image-uploader.component.ts ***!
    \*******************************************************************/

  /*! exports provided: ImageUploaderComponent */

  /***/
  function srcAppSharedImageUploaderImageUploaderComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ImageUploaderComponent", function () {
      return ImageUploaderComponent;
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


    var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @fortawesome/free-solid-svg-icons */
    "./node_modules/@fortawesome/free-solid-svg-icons/index.es.js");
    /* harmony import */


    var _fortawesome_free_regular_svg_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @fortawesome/free-regular-svg-icons */
    "./node_modules/@fortawesome/free-regular-svg-icons/index.es.js");
    /* harmony import */


    var _genericFunctions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../genericFunctions */
    "./src/app/shared/genericFunctions.ts");

    var ImageUploaderComponent_1;

    var ImageUploaderComponent = ImageUploaderComponent_1 =
    /*#__PURE__*/
    function () {
      function ImageUploaderComponent(elementRef) {
        var _this5 = this;

        _classCallCheck(this, ImageUploaderComponent);

        this.elementRef = elementRef;
        this.localValue = [];
        this.onTouchedCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_4__["noop"];
        this.onChangeCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_4__["noop"];
        this.images = [];
        this.faTrashAlt = _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__["faTrashAlt"];
        this.faPlusSquare = _fortawesome_free_regular_svg_icons__WEBPACK_IMPORTED_MODULE_3__["faPlusSquare"];

        this.openFiles = function (event) {
          var fileInput = event.target;

          if (fileInput.files && fileInput.files.length) {
            // tslint:disable-next-line: prefer-for-of
            for (var i = 0; i < fileInput.files.length; i++) {
              var reader = new FileReader();

              reader.onload = function (readerEvent) {
                _this5.images.push(readerEvent.target.result);
              };

              reader.readAsDataURL(fileInput.files[i]);

              _this5.localValue.push(fileInput.files[i]);
            }
          }
        };

        this.removeImage = function (index) {
          _this5.images.splice(index, 1);

          _this5.localValue.splice(index, 1);
        };
      }

      _createClass(ImageUploaderComponent, [{
        key: "ngAfterViewInit",
        value: function ngAfterViewInit() {
          var imageWrapper = this.elementRef.nativeElement.querySelector('#imageWrapper');
          var addImage = this.elementRef.nativeElement.querySelector('#addImage');
          imageWrapper.addEventListener('scroll', function (e) {
            addImage.style.left = e.target.scrollLeft + 20 + 'px';
          });
        }
      }, {
        key: "writeValue",
        value: function writeValue(value) {
          if (value !== this.localValue) {
            this.localValue = value;
          }
        }
      }, {
        key: "registerOnChange",
        value: function registerOnChange(fn) {
          this.onChangeCallback = fn;
        }
      }, {
        key: "registerOnTouched",
        value: function registerOnTouched(fn) {
          this.onTouchedCallback = fn;
        }
      }, {
        key: "value",
        get: function get() {
          return this.localValue;
        },
        set: function set(v) {
          if (v !== this.localValue) {
            this.localValue = v;
          }
        }
      }]);

      return ImageUploaderComponent;
    }();

    ImageUploaderComponent.ctorParameters = function () {
      return [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"]
      }];
    };

    ImageUploaderComponent = ImageUploaderComponent_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-image-uploader',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./image-uploader.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/image-uploader/image-uploader.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_4__["CreateAccessor"])(ImageUploaderComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./image-uploader.component.css */
      "./src/app/shared/image-uploader/image-uploader.component.css")).default]
    })], ImageUploaderComponent);
    /***/
  },

  /***/
  "./src/app/shared/input/input.component.css":
  /*!**************************************************!*\
    !*** ./src/app/shared/input/input.component.css ***!
    \**************************************************/

  /*! exports provided: default */

  /***/
  function srcAppSharedInputInputComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".inputGroup {\r\n    width: 100%;\r\n    flex-wrap: nowrap;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    position: relative;\r\n    margin-top: 12px;\r\n    margin-bottom: 12px;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin {\r\n    padding: 2px 10px 1px 0;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    color: #006a80;\r\n    border-right: 1px solid #1594ad;\r\n    border-bottom: 1px solid #1594ad;\r\n    float: left;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    white-space: nowrap;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin>span {\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n}\r\n\r\n.inputGroup>.inputGroupContent {\r\n    margin-left: 5px;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    border-top: 1px solid #1594ad;\r\n    border-left: 1px solid #1594ad;\r\n    width: 100%;\r\n    -webkit-box-flex: 1;\r\n            flex: 1 1 auto;\r\n}\r\n\r\n.inputGroup>.inputGroupContent>.inputGroupText {\r\n    color: #006a80;\r\n    margin: 3px 15px;\r\n    margin-bottom: 0px;\r\n    padding: 0;\r\n    border: none;\r\n    background-color: transparent;\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n    width: 100%;\r\n}\r\n\r\n.inputGroup .inputGroupText:focus {\r\n    outline: none;\r\n    border-bottom: 1px solid #1594ad !important;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvc2hhcmVkL2lucHV0L2lucHV0LmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxXQUFXO0lBQ1gsaUJBQWlCO0lBQ2pCLG9CQUFhO0lBQWIsYUFBYTtJQUNiLGtCQUFrQjtJQUNsQixnQkFBZ0I7SUFDaEIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksdUJBQXVCO0lBQ3ZCLGdDQUF3QjtZQUF4Qix3QkFBd0I7SUFDeEIsb0JBQWE7SUFBYixhQUFhO0lBQ2IsY0FBYztJQUNkLCtCQUErQjtJQUMvQixnQ0FBZ0M7SUFDaEMsV0FBVztJQUNYLG1CQUFjO1lBQWQsY0FBYztJQUNkLG1CQUFtQjtBQUN2Qjs7QUFFQTtJQUNJLCtCQUF1QjtZQUF2Qix1QkFBdUI7QUFDM0I7O0FBRUE7SUFDSSxnQkFBZ0I7SUFDaEIsZ0NBQXdCO1lBQXhCLHdCQUF3QjtJQUN4QixvQkFBYTtJQUFiLGFBQWE7SUFDYiw2QkFBNkI7SUFDN0IsOEJBQThCO0lBQzlCLFdBQVc7SUFDWCxtQkFBYztZQUFkLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQixVQUFVO0lBQ1YsWUFBWTtJQUNaLDZCQUE2QjtJQUM3QiwrQkFBdUI7WUFBdkIsdUJBQXVCO0lBQ3ZCLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGFBQWE7SUFDYiwyQ0FBMkM7QUFDL0MiLCJmaWxlIjoic3JjL2FwcC9zaGFyZWQvaW5wdXQvaW5wdXQuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5pbnB1dEdyb3VwIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgZmxleC13cmFwOiBub3dyYXA7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgbWFyZ2luLXRvcDogMTJweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDEycHg7XHJcbn1cclxuXHJcbi5pbnB1dEdyb3VwPi5pbnB1dEdyb3VwQmVnaW4ge1xyXG4gICAgcGFkZGluZzogMnB4IDEwcHggMXB4IDA7XHJcbiAgICB0cmFuc2Zvcm06IHNrZXdYKC0zMGRlZyk7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgY29sb3I6ICMwMDZhODA7XHJcbiAgICBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCAjMTU5NGFkO1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICMxNTk0YWQ7XHJcbiAgICBmbG9hdDogbGVmdDtcclxuICAgIGZsZXg6IDAgMSBhdXRvO1xyXG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxufVxyXG5cclxuLmlucHV0R3JvdXA+LmlucHV0R3JvdXBCZWdpbj5zcGFuIHtcclxuICAgIHRyYW5zZm9ybTogc2tld1goMzBkZWcpO1xyXG59XHJcblxyXG4uaW5wdXRHcm91cD4uaW5wdXRHcm91cENvbnRlbnQge1xyXG4gICAgbWFyZ2luLWxlZnQ6IDVweDtcclxuICAgIHRyYW5zZm9ybTogc2tld1goLTMwZGVnKTtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgIzE1OTRhZDtcclxuICAgIGJvcmRlci1sZWZ0OiAxcHggc29saWQgIzE1OTRhZDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgZmxleDogMSAxIGF1dG87XHJcbn1cclxuXHJcbi5pbnB1dEdyb3VwPi5pbnB1dEdyb3VwQ29udGVudD4uaW5wdXRHcm91cFRleHQge1xyXG4gICAgY29sb3I6ICMwMDZhODA7XHJcbiAgICBtYXJnaW46IDNweCAxNXB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMHB4O1xyXG4gICAgcGFkZGluZzogMDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xyXG4gICAgdHJhbnNmb3JtOiBza2V3WCgzMGRlZyk7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmlucHV0R3JvdXAgLmlucHV0R3JvdXBUZXh0OmZvY3VzIHtcclxuICAgIG91dGxpbmU6IG5vbmU7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzE1OTRhZCAhaW1wb3J0YW50O1xyXG59Il19 */";
    /***/
  },

  /***/
  "./src/app/shared/input/input.component.ts":
  /*!*************************************************!*\
    !*** ./src/app/shared/input/input.component.ts ***!
    \*************************************************/

  /*! exports provided: InputComponent */

  /***/
  function srcAppSharedInputInputComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "InputComponent", function () {
      return InputComponent;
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


    var _genericFunctions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../genericFunctions */
    "./src/app/shared/genericFunctions.ts");

    var InputComponent_1;

    var InputComponent = InputComponent_1 =
    /*#__PURE__*/
    function () {
      function InputComponent() {
        _classCallCheck(this, InputComponent);

        this.type = 'text';
        this.localValue = '';
        this.onTouchedCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_2__["noop"];
        this.onChangeCallback = _genericFunctions__WEBPACK_IMPORTED_MODULE_2__["noop"];
      }

      _createClass(InputComponent, [{
        key: "writeValue",
        value: function writeValue(value) {
          if (value !== this.localValue) {
            this.localValue = value;
          }
        }
      }, {
        key: "registerOnChange",
        value: function registerOnChange(fn) {
          this.onChangeCallback = fn;
        }
      }, {
        key: "registerOnTouched",
        value: function registerOnTouched(fn) {
          this.onTouchedCallback = fn;
        }
      }, {
        key: "value",
        get: function get() {
          return this.localValue;
        },
        set: function set(v) {
          if (v !== this.localValue) {
            this.localValue = v;
            this.onChangeCallback(v);
            this.onTouchedCallback();
          }
        }
      }]);

      return InputComponent;
    }();

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], InputComponent.prototype, "title", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], InputComponent.prototype, "type", void 0);
    InputComponent = InputComponent_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-input',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./input.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/app/shared/input/input.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_2__["CreateAccessor"])(InputComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./input.component.css */
      "./src/app/shared/input/input.component.css")).default]
    })], InputComponent);
    /***/
  },

  /***/
  "./src/app/shared/shared.module.ts":
  /*!*****************************************!*\
    !*** ./src/app/shared/shared.module.ts ***!
    \*****************************************/

  /*! exports provided: SharedModule */

  /***/
  function srcAppSharedSharedModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "SharedModule", function () {
      return SharedModule;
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


    var _address_address_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./address/address.component */
    "./src/app/shared/address/address.component.ts");
    /* harmony import */


    var _input_input_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./input/input.component */
    "./src/app/shared/input/input.component.ts");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");
    /* harmony import */


    var _button_button_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./button/button.component */
    "./src/app/shared/button/button.component.ts");
    /* harmony import */


    var _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ./image-uploader/image-uploader.component */
    "./src/app/shared/image-uploader/image-uploader.component.ts");
    /* harmony import */


    var _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @fortawesome/angular-fontawesome */
    "./node_modules/@fortawesome/angular-fontawesome/__ivy_ngcc__/fesm2015/angular-fontawesome.js");

    var SharedModule = function SharedModule() {
      _classCallCheck(this, SharedModule);
    };

    SharedModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_address_address_component__WEBPACK_IMPORTED_MODULE_3__["AddressComponent"], _input_input_component__WEBPACK_IMPORTED_MODULE_4__["InputComponent"], _button_button_component__WEBPACK_IMPORTED_MODULE_6__["ButtonComponent"], _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__["ImageUploaderComponent"]],
      imports: [_angular_forms__WEBPACK_IMPORTED_MODULE_5__["FormsModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__["FontAwesomeModule"]],
      exports: [_input_input_component__WEBPACK_IMPORTED_MODULE_4__["InputComponent"], _address_address_component__WEBPACK_IMPORTED_MODULE_3__["AddressComponent"], _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__["ImageUploaderComponent"], _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__["FontAwesomeModule"]]
    })], SharedModule);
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
    /*! C:\Users\jake.biddell\source\repos\Houses Project\HousesClient\src\main.ts */
    "./src/main.ts");
    /***/
  }
}, [[0, "runtime", "vendor"]]]);
//# sourceMappingURL=main-es5.js.map