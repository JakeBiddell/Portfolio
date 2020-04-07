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
  function $$_lazy_route_resourceLazyRecursive(module, exports, __webpack_require__) {
    var map = {
      "../properties/properties.module": "./src/properties/properties.module.ts"
    };

    function webpackAsyncContext(req) {
      return Promise.resolve().then(function () {
        if (!__webpack_require__.o(map, req)) {
          var e = new Error("Cannot find module '" + req + "'");
          e.code = 'MODULE_NOT_FOUND';
          throw e;
        }

        var id = map[req];
        return __webpack_require__(id);
      });
    }

    webpackAsyncContext.keys = function webpackAsyncContextKeys() {
      return Object.keys(map);
    };

    webpackAsyncContext.id = "./$$_lazy_route_resource lazy recursive";
    module.exports = webpackAsyncContext;
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/account/account.component.html":
  /*!**********************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/account/account.component.html ***!
    \**********************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAccountAccountComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"loginMainPanel\">\n    <h3 class=\"accountTitle\">House Co.</h3>\n    <button [routerLink]=\"[{ outlets: { account: ['register'] } }]\" type=\"button\" class=\"btn btn-primary\">register</button>\n    <a [routerLink]=\"[{ outlets: { account: ['login'] } }]\" type=\"btn btn-primary\">login</a>\n    <router-outlet name=\"account\"></router-outlet>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/account/login/login.component.html":
  /*!**************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/account/login/login.component.html ***!
    \**************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAccountLoginLoginComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"container\">\n    <div class=\"row\">\n        <span>{{validation}}</span>\n        <app-input [(ngModel)]=\"model.UserName\" title=\"User Name\"></app-input>\n        <app-input [(ngModel)]=\"model.Password\" title=\"Password\" type=\"password\"></app-input>\n        <button class=\"dimondBtn\" (click)=\"login();\"><span>Log In</span></button>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/account/register/register.component.html":
  /*!********************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/account/register/register.component.html ***!
    \********************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcAccountRegisterRegisterComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"container\">\n    <div class=\"row\">\n        <span>{{validation}}</span>\n        <app-input [(ngModel)]=\"model.UserName\" title=\"User Name\"></app-input>\n        <app-input [(ngModel)]=\"model.FirstName\" title=\"First Name\"></app-input>\n        <app-input [(ngModel)]=\"model.LastName\" title=\"Last Name\"></app-input>\n        <app-address [(ngModel)]=\"model.Address\"></app-address>\n        <app-input [(ngModel)]=\"model.Password\" title=\"Password\" type=\"Password\"></app-input>\n        <app-input [(ngModel)]=\"model.ConfirmPassword\" title=\"Confirm\" type=\"Password\"></app-input>\n        <button class=\"dimondBtn\" (click)=\"createUser();\"><span>Create User</span></button>\n    </div>\n</div>";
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


    __webpack_exports__["default"] = "<nav class=\"navbar navbar-expand-lg navbar-light\">\r\n    <a class=\"navbar-brand\" href=\"#\">Navbar</a>\r\n    <button class=\"navbar-toggler\" type=\"button\" data-toggle=\"collapse\" data-target=\"#navbarSupportedContent\" aria-controls=\"navbarSupportedContent\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\r\n        <span class=\"navbar-toggler-icon\"></span>\r\n    </button>\r\n\r\n    <div class=\"collapse navbar-collapse\" id=\"navbarSupportedContent\">\r\n        <ul class=\"navbar-nav mr-auto\">\r\n            <li class=\"nav-item active\">\r\n                <a class=\"nav-link\" href=\"/\">Home <span class=\"sr-only\">(current)</span></a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/account\" routerLinkActive=\"active\">Account</a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/Properties/New\" routerLinkActive=\"active\">Add House</a>\r\n            </li>\r\n            <li class=\"nav-item\">\r\n                <a class=\"nav-link\" routerLink=\"/Properties\" routerLinkActive=\"active\">Property Thread</a>\r\n            </li>\r\n        </ul>\r\n        <form class=\"form-inline my-2 my-lg-0\">\r\n            <input class=\"form-control mr-sm-2\" type=\"search\" placeholder=\"Search\" aria-label=\"Search\">\r\n            <button class=\"btn btn-outline-success my-2 my-sm-0\" type=\"submit\">Search</button>\r\n        </form>\r\n    </div>\r\n    <div *ngIf=\"(isLoggedIn$ | async)\">\r\n        <div class=\"nav-item dropdown\" *ngIf=\"(isLoggedIn$ | async)\">\r\n            <a class=\"nav-link dropdown-toggle\" href=\"#\" id=\"navbarDropdown\" role=\"button\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\r\n                {{(user$ | async).FirstName}} {{(user$ | async).LastName}}\r\n            </a>\r\n            <div class=\"dropdown-menu\" aria-labelledby=\"navbarDropdown\">\r\n                <a class=\"dropdown-item\" href=\"#\">Profile</a>\r\n                <a class=\"dropdown-item\" href=\"#\">Log Out</a>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</nav>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/properties/add-property/add-property.component.html":
  /*!*******************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/properties/add-property/add-property.component.html ***!
    \*******************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcPropertiesAddPropertyAddPropertyComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"formPage\">\n    <div class=\"formContent\">\n        <app-input [(ngModel)]=\"property.Title\" title=\"Title\"></app-input>\n        <app-image-uploader [(ngModel)]=\"images\"></app-image-uploader>\n        <app-input [(ngModel)]=\"property.Description\" title=\"Description\"></app-input>\n        <app-address [(ngModel)]=\"property.Address\" title=\"Address\"></app-address>\n        <app-spinner *ngIf=\"(loading$ | async); else elseBlock\"></app-spinner>\n        <ng-template #elseBlock>\n            <button type=\"button\" (click)=\"saveProperty()\"></button>\n        </ng-template>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/properties/house-thread/house-thread.component.html":
  /*!*******************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/properties/house-thread/house-thread.component.html ***!
    \*******************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcPropertiesHouseThreadHouseThreadComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div id=\"threadPage\">\n    <div *ngFor=\"let property of (properties$ | async); let i = index\" class=\"propertyCard\">\n        <app-image-viewer #imageViewer class=\"cardImages\" [images]=\"property.Images\" [propertyID]=\"property.ID\"></app-image-viewer>\n        <div class=\"cardContent\">\n            <h1 class=\"cardTitle\">{{property.Title}}</h1>\n            <div>\n                <span>{{property.Address.Street}}, {{property.Address.Town}}, {{property.Address.County}},\n                    {{property.Address.Postcode}}</span>\n            </div>\n            <div class=\"cardDescription\">\n                <span>{{property.Description}}</span>\n            </div>\n        </div>\n        <div class=\"cardFooter\">\n            <div class=\"contentFooter\">\n                <a [routerLink]=\"['/Properties', property.ID]\" routerLinkActive=\"active\">open</a>\n            </div>\n            <div class=\"cardPrice\">\n                <span>£100,000</span>\n            </div>\n        </div>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/properties/property/property.component.html":
  /*!***********************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/properties/property/property.component.html ***!
    \***********************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcPropertiesPropertyPropertyComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"formPage\">\n    <div class=\"formContent\">\n        <h1>{{(property$ | async).Title}}</h1>\n        <div>\n            <span>{{(property$ | async).Address.Street}}, {{(property$ | async).Address.Town}}, {{(property$ | async).Address.County}}, {{(property$ | async).Address.Postcode}}</span>\n        </div>\n        <app-image-viewer [images]=\"(property$ | async).Images\" [propertyID]=\"(property$ | async).ID\"></app-image-viewer>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/address/address.component.html":
  /*!*****************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/address/address.component.html ***!
    \*****************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedAddressAddressComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<app-input [(ngModel)]=\"value.Number\" title=\"Number/Name\"></app-input>\n<app-input [(ngModel)]=\"value.Street\" title=\"Street\"></app-input>\n<app-input [(ngModel)]=\"value.Town\" title=\"Town\"></app-input>\n<app-input [(ngModel)]=\"value.City\" title=\"City\"></app-input>\n<app-input [(ngModel)]=\"value.County\" title=\"County\"></app-input>\n<app-input [(ngModel)]=\"value.Postcode\" title=\"Postcode\"></app-input>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/button/button.component.html":
  /*!***************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/button/button.component.html ***!
    \***************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedButtonButtonComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>button works!</p>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.html":
  /*!*************************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.html ***!
    \*************************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedFullscreenImageViewerFullscreenImageViewerComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"fullscreenContainer\" *ngIf=\"isOpen\" [ngClass]=\"{'open': isVisible}\">\n    <div class=\"content\">\n        <img class=\"mainImage\" src=\"https://housesstorage.blob.core.windows.net/housestoragecontainer/{{propertyID}}/{{images[selectedIndex]}}\" draggable=\"false\" />\n        <div class=\"imageSelector\">\n            <div class=\"imageSelectorContainer\">\n                <div class=\"padder\" [style.width]=\"'calc(10050vw - (' + ((selectedIndex + 1) * 25) + 'px + ' + ((selectedIndex + 0.5) * 20) + 'vh))'\">\n                </div>\n                <img *ngFor=\"let image of images;let i = index\" (click)=\"selectImage(i)\" [ngClass]=\"{'selected': i === selectedIndex}\" src=\"https://housesstorage.blob.core.windows.net/housestoragecontainer/{{propertyID}}/{{images[i]}}\" draggable=\"false\" />\n                <div>.</div>\n            </div>\n            <span class=\"indexer\">{{selectedIndex + 1}}/{{images.length}}</span>\n        </div>\n        <div class=\"exit\" (click)=\"close()\">\n            <fa-icon [icon]=\"faTimes\"></fa-icon>\n        </div>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/image-uploader/image-uploader.component.html":
  /*!*******************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/image-uploader/image-uploader.component.html ***!
    \*******************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedImageUploaderImageUploaderComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>Images</p>\n<input id=\"imageFileInput\" type=\"file\" (change)=\"openFiles($event)\" multiple=\"multiple\" accept=\"image/*\" />\n<div id=\"imageWrapper\">\n    <div *ngFor=\"let image of images; let i = index\" class=\"imageContainer\">\n        <img class=\"image\" id=\"blah\" src=\"{{image}}\" />\n        <a class=\"removeImage\" (click)=\"removeImage(i)\">\n            <fa-icon [icon]=\"faTrashAlt\"></fa-icon>\n        </a>\n    </div>\n    <label for=\"imageFileInput\" id=\"addImage\">\n        <fa-icon [icon]=\"faPlusSquare\"></fa-icon>\n    </label>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/image-viewer/image-viewer.component.html":
  /*!***************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/image-viewer/image-viewer.component.html ***!
    \***************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedImageViewerImageViewerComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"imageContainer\">\n    <div class=\"mainImageContainer\">\n        <img class=\"mainImage\" src=\"https://housesstorage.blob.core.windows.net/housestoragecontainer/{{propertyID}}/{{images[currentImageIndex]}}\" />\n        <div class=\"fullScreen\" (click)=\"viewer.open()\">\n            <fa-icon [icon]=\"faExpandArrowsAlt\" class=\"fa\"></fa-icon>\n        </div>\n    </div>\n    <div class=\"nextImages\">\n        <img *ngFor=\"let index of nextImageIndexs\" src=\"https://housesstorage.blob.core.windows.net/housestoragecontainer/{{propertyID}}/{{images[index]}}\" (click)=\"selectImage(index)\" draggable=\"false\" />\n    </div>\n    <div class=\"changeImage nextImage\" (click)=\"goToNextImage()\">\n        <fa-icon [icon]=\"faChevronRight\" class=\"fa\"></fa-icon>\n    </div>\n    <div class=\"changeImage previousImage\" (click)=\"goToPreviousImage()\">\n        <fa-icon [icon]=\"faChevronLeft\" class=\"fa\"></fa-icon>\n    </div>\n    <div>\n        <app-fullscreen-image-viewer #viewer [images]=\"images\" [propertyID]=\"propertyID\" [selectedIndex]=\"currentImageIndex\"></app-fullscreen-image-viewer>\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/input/input.component.html":
  /*!*************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/input/input.component.html ***!
    \*************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedInputInputComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"inputGroup\">\n    <div class=\"inputGroupBegin\">\n        <span>{{title}} {{inputtext}}</span>\n    </div>\n    <div class=\"inputGroupContent\">\n        <input [(ngModel)]=\"value\" type=\"{{type}}\" class=\"inputGroupText\" />\n    </div>\n</div>";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/mortgage-calculator/mortgage-calculator.component.html":
  /*!*****************************************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/mortgage-calculator/mortgage-calculator.component.html ***!
    \*****************************************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedMortgageCalculatorMortgageCalculatorComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<p>mortgage-calculator works!</p>\n";
    /***/
  },

  /***/
  "./node_modules/raw-loader/dist/cjs.js!./src/shared/spinner/spinner.component.html":
  /*!*****************************************************************************************!*\
    !*** ./node_modules/raw-loader/dist/cjs.js!./src/shared/spinner/spinner.component.html ***!
    \*****************************************************************************************/

  /*! exports provided: default */

  /***/
  function node_modulesRawLoaderDistCjsJsSrcSharedSpinnerSpinnerComponentHtml(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "<div class=\"spinner\">\n    <div class=\"ball\"></div>\n    <div class=\"ball\"></div>\n    <div class=\"ball\"></div>\n    <div class=\"ball\"></div>\n    <div class=\"ball\"></div>\n</div>";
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
  "./src/account/account.component.css":
  /*!*******************************************!*\
    !*** ./src/account/account.component.css ***!
    \*******************************************/

  /*! exports provided: default */

  /***/
  function srcAccountAccountComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".loginMainPanel {\r\n    position: fixed;\r\n    background-color: #fffeed;\r\n    border: 1px solid #fff;\r\n    border-radius: 4px;\r\n    width: 430px;\r\n    left: calc(50vw - 215px);\r\n    min-height: 600px;\r\n    top: 15vh;\r\n    padding: 50px 55px;\r\n    opacity: 0.95;\r\n    box-shadow: 0px 0px 22px 2px rgba(0, 0, 0, 0.75);\r\n    max-height: calc(100vh - 30vh);\r\n    overflow-y: auto;\r\n    overflow-x: hidden;\r\n}\r\n\r\n.accountTitle {\r\n    color: #1594ad;\r\n    font-family: Tafelschrift;\r\n    font-size: 45px;\r\n    cursor: default;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hY2NvdW50L2FjY291bnQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGVBQWU7SUFDZix5QkFBeUI7SUFDekIsc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixZQUFZO0lBQ1osd0JBQXdCO0lBQ3hCLGlCQUFpQjtJQUNqQixTQUFTO0lBQ1Qsa0JBQWtCO0lBQ2xCLGFBQWE7SUFDYixnREFBZ0Q7SUFDaEQsOEJBQThCO0lBQzlCLGdCQUFnQjtJQUNoQixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QseUJBQXlCO0lBQ3pCLGVBQWU7SUFDZixlQUFlO0FBQ25CIiwiZmlsZSI6InNyYy9hY2NvdW50L2FjY291bnQuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5sb2dpbk1haW5QYW5lbCB7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZWVkO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgI2ZmZjtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHdpZHRoOiA0MzBweDtcclxuICAgIGxlZnQ6IGNhbGMoNTB2dyAtIDIxNXB4KTtcclxuICAgIG1pbi1oZWlnaHQ6IDYwMHB4O1xyXG4gICAgdG9wOiAxNXZoO1xyXG4gICAgcGFkZGluZzogNTBweCA1NXB4O1xyXG4gICAgb3BhY2l0eTogMC45NTtcclxuICAgIGJveC1zaGFkb3c6IDBweCAwcHggMjJweCAycHggcmdiYSgwLCAwLCAwLCAwLjc1KTtcclxuICAgIG1heC1oZWlnaHQ6IGNhbGMoMTAwdmggLSAzMHZoKTtcclxuICAgIG92ZXJmbG93LXk6IGF1dG87XHJcbiAgICBvdmVyZmxvdy14OiBoaWRkZW47XHJcbn1cclxuXHJcbi5hY2NvdW50VGl0bGUge1xyXG4gICAgY29sb3I6ICMxNTk0YWQ7XHJcbiAgICBmb250LWZhbWlseTogVGFmZWxzY2hyaWZ0O1xyXG4gICAgZm9udC1zaXplOiA0NXB4O1xyXG4gICAgY3Vyc29yOiBkZWZhdWx0O1xyXG59Il19 */";
    /***/
  },

  /***/
  "./src/account/account.component.ts":
  /*!******************************************!*\
    !*** ./src/account/account.component.ts ***!
    \******************************************/

  /*! exports provided: AccountComponent */

  /***/
  function srcAccountAccountComponentTs(module, __webpack_exports__, __webpack_require__) {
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
      "./node_modules/raw-loader/dist/cjs.js!./src/account/account.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./account.component.css */
      "./src/account/account.component.css")).default]
    })], AccountComponent);
    /***/
  },

  /***/
  "./src/account/account.module.ts":
  /*!***************************************!*\
    !*** ./src/account/account.module.ts ***!
    \***************************************/

  /*! exports provided: AccountModule */

  /***/
  function srcAccountAccountModuleTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/account/register/register.component.ts");
    /* harmony import */


    var _login_login_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./login/login.component */
    "./src/account/login/login.component.ts");
    /* harmony import */


    var _account_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./account.component */
    "./src/account/account.component.ts");
    /* harmony import */


    var _app_app_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../app/app-routing.module */
    "./src/app/app-routing.module.ts");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");
    /* harmony import */


    var _shared_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! ../shared/shared.module */
    "./src/shared/shared.module.ts");

    var AccountModule = function AccountModule() {
      _classCallCheck(this, AccountModule);
    };

    AccountModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_register_register_component__WEBPACK_IMPORTED_MODULE_3__["RegisterComponent"], _login_login_component__WEBPACK_IMPORTED_MODULE_4__["LoginComponent"], _account_component__WEBPACK_IMPORTED_MODULE_5__["AccountComponent"]],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _app_app_routing_module__WEBPACK_IMPORTED_MODULE_6__["AppRoutingModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormsModule"], _shared_shared_module__WEBPACK_IMPORTED_MODULE_8__["SharedModule"]],
      exports: [_account_component__WEBPACK_IMPORTED_MODULE_5__["AccountComponent"]]
    })], AccountModule);
    /***/
  },

  /***/
  "./src/account/login/login.component.css":
  /*!***********************************************!*\
    !*** ./src/account/login/login.component.css ***!
    \***********************************************/

  /*! exports provided: default */

  /***/
  function srcAccountLoginLoginComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYWNjb3VudC9sb2dpbi9sb2dpbi5jb21wb25lbnQuY3NzIn0= */";
    /***/
  },

  /***/
  "./src/account/login/login.component.ts":
  /*!**********************************************!*\
    !*** ./src/account/login/login.component.ts ***!
    \**********************************************/

  /*! exports provided: LoginComponent */

  /***/
  function srcAccountLoginLoginComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/common/index.ts");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/applicationStore/index.ts");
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
      "./node_modules/raw-loader/dist/cjs.js!./src/account/login/login.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./login.component.css */
      "./src/account/login/login.component.css")).default]
    })], LoginComponent);
    /***/
  },

  /***/
  "./src/account/register/register.component.css":
  /*!*****************************************************!*\
    !*** ./src/account/register/register.component.css ***!
    \*****************************************************/

  /*! exports provided: default */

  /***/
  function srcAccountRegisterRegisterComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYWNjb3VudC9yZWdpc3Rlci9yZWdpc3Rlci5jb21wb25lbnQuY3NzIn0= */";
    /***/
  },

  /***/
  "./src/account/register/register.component.ts":
  /*!****************************************************!*\
    !*** ./src/account/register/register.component.ts ***!
    \****************************************************/

  /*! exports provided: RegisterComponent */

  /***/
  function srcAccountRegisterRegisterComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/index.ts");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../common */
    "./src/common/index.ts");
    /* harmony import */


    var _common_Extensions_stringExtend__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../../common/Extensions/stringExtend */
    "./src/common/Extensions/stringExtend.ts");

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
      "./node_modules/raw-loader/dist/cjs.js!./src/account/register/register.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./register.component.css */
      "./src/account/register/register.component.css")).default]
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
    /*! ../account/account.component */
    "./src/account/account.component.ts");
    /* harmony import */


    var _account_register_register_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../account/register/register.component */
    "./src/account/register/register.component.ts");
    /* harmony import */


    var _account_login_login_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../account/login/login.component */
    "./src/account/login/login.component.ts");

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
      path: 'Properties',
      loadChildren: '../properties/properties.module#PropertiesModule'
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


    __webpack_exports__["default"] = ".backdrop {\r\n    background-image: -webkit-gradient( linear, left top, left bottom, from(rgba(37, 206, 209, 0.45)), to(rgba(255, 25, 45, 0.45))), url('house-background-image.jpeg');\r\n    background-image: linear-gradient( rgba(37, 206, 209, 0.45), rgba(255, 25, 45, 0.45)), url('house-background-image.jpeg');\r\n    background-size: cover;\r\n    height: calc(100vh - 56px);\r\n    background-position: center bottom;\r\n    overflow-y: auto;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxtS0FBbUk7SUFBbkkseUhBQW1JO0lBQ25JLHNCQUFzQjtJQUN0QiwwQkFBMEI7SUFDMUIsa0NBQWtDO0lBQ2xDLGdCQUFnQjtBQUNwQiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmJhY2tkcm9wIHtcclxuICAgIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCggcmdiYSgzNywgMjA2LCAyMDksIDAuNDUpLCByZ2JhKDI1NSwgMjUsIDQ1LCAwLjQ1KSksIHVybCgnLi4vYXNzZXRzL2hvdXNlLWJhY2tncm91bmQtaW1hZ2UuanBlZycpO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIGhlaWdodDogY2FsYygxMDB2aCAtIDU2cHgpO1xyXG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyIGJvdHRvbTtcclxuICAgIG92ZXJmbG93LXk6IGF1dG87XHJcbn0iXX0= */";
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


    var _applicationStore__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! ../applicationStore */
    "./src/applicationStore/index.ts");
    /* harmony import */


    var _app_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! ./app.component */
    "./src/app/app.component.ts");
    /* harmony import */


    var _account_account_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! ../account/account.module */
    "./src/account/account.module.ts");
    /* harmony import */


    var _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! ./navbar/navbar.component */
    "./src/app/navbar/navbar.component.ts");
    /* harmony import */


    var _environments_environment__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
    /*! ../environments/environment */
    "./src/environments/environment.ts");
    /* harmony import */


    var _shared_shared_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
    /*! ../shared/shared.module */
    "./src/shared/shared.module.ts");
    /* harmony import */


    var _ngrx_router_store__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
    /*! @ngrx/router-store */
    "./node_modules/@ngrx/router-store/__ivy_ngcc__/fesm2015/router-store.js");
    /* harmony import */


    var _applicationStore_reducers_router_reducer__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
    /*! ../applicationStore/reducers/router.reducer */
    "./src/applicationStore/reducers/router.reducer.ts");
    /* harmony import */


    var _properties_properties_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
    /*! ../properties/properties.module */
    "./src/properties/properties.module.ts");

    var AppModule = function AppModule() {
      _classCallCheck(this, AppModule);
    };

    AppModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_app_component__WEBPACK_IMPORTED_MODULE_10__["AppComponent"], _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_12__["NavbarComponent"]],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["BrowserModule"], _account_account_module__WEBPACK_IMPORTED_MODULE_11__["AccountModule"], _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClientModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"], _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["StoreModule"].forRoot(_applicationStore__WEBPACK_IMPORTED_MODULE_9__["applicationReducerMap"]), _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_7__["StoreDevtoolsModule"].instrument({
        maxAge: 25,
        logOnly: _environments_environment__WEBPACK_IMPORTED_MODULE_13__["environment"].production
      }), _ngrx_effects___WEBPACK_IMPORTED_MODULE_6__["EffectsModule"].forRoot(_applicationStore__WEBPACK_IMPORTED_MODULE_9__["applicationEffects"]), _ngrx_router_store__WEBPACK_IMPORTED_MODULE_15__["StoreRouterConnectingModule"].forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_8__["AppRoutingModule"], _shared_shared_module__WEBPACK_IMPORTED_MODULE_14__["SharedModule"], _properties_properties_module__WEBPACK_IMPORTED_MODULE_17__["PropertiesModule"]],
      providers: [{
        provide: _ngrx_router_store__WEBPACK_IMPORTED_MODULE_15__["RouterStateSerializer"],
        useClass: _applicationStore_reducers_router_reducer__WEBPACK_IMPORTED_MODULE_16__["CustomSerializer"]
      }],
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_10__["AppComponent"]]
    })], AppModule);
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


    __webpack_exports__["default"] = ".navbar::after {\r\n    position: absolute;\r\n    content: '';\r\n    bottom: -20px;\r\n    right: 0;\r\n    height: 2px;\r\n    border-right: solid 100vw #FF8A5B;\r\n    border-bottom: solid 20px transparent;\r\n    z-index: 100;\r\n}\r\n\r\n.navbar {\r\n    background-color: #FF8A5B;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvbmF2YmFyL25hdmJhci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxhQUFhO0lBQ2IsUUFBUTtJQUNSLFdBQVc7SUFDWCxpQ0FBaUM7SUFDakMscUNBQXFDO0lBQ3JDLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSx5QkFBeUI7QUFDN0IiLCJmaWxlIjoic3JjL2FwcC9uYXZiYXIvbmF2YmFyLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubmF2YmFyOjphZnRlciB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIGJvdHRvbTogLTIwcHg7XHJcbiAgICByaWdodDogMDtcclxuICAgIGhlaWdodDogMnB4O1xyXG4gICAgYm9yZGVyLXJpZ2h0OiBzb2xpZCAxMDB2dyAjRkY4QTVCO1xyXG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMjBweCB0cmFuc3BhcmVudDtcclxuICAgIHotaW5kZXg6IDEwMDtcclxufVxyXG5cclxuLm5hdmJhciB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjRkY4QTVCO1xyXG59Il19 */";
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


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _ngrx_effects__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @ngrx/effects */
    "./node_modules/@ngrx/effects/__ivy_ngcc__/fesm2015/effects.js");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/applicationStore/index.ts");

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
          this.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_4__["UserActions"].GetUser());
          this.user$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_4__["UserSelectors"].GetUser);
          this.isLoggedIn$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_4__["UserSelectors"].GetUserLoggedIn);
          console.log('hi');
        }
      }]);

      return NavbarComponent;
    }();

    NavbarComponent.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_3__["Actions"]
      }, {
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]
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
        value: function addProperty(model, images) {
          var data = new FormData();
          data.append('data', JSON.stringify(model));
          Array.from(images).map(function (file, index) {
            return data.append('file' + index, file, file.name);
          });
          return this.http.post(endpoint + "Properties/Add", data, {
            headers: this.getHeaders().delete('Content-Type'),
            observe: 'response'
          }).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(this.extractData));
        }
      }, {
        key: "getPropertyThread",
        value: function getPropertyThread() {
          return this.http.get(endpoint + "Properties/GetThread", {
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
  "./src/applicationStore/actionTypes/Property.actionType.ts":
  /*!*****************************************************************!*\
    !*** ./src/applicationStore/actionTypes/Property.actionType.ts ***!
    \*****************************************************************/

  /*! exports provided: PropertyActionTypes */

  /***/
  function srcApplicationStoreActionTypesPropertyActionTypeTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyActionTypes", function () {
      return PropertyActionTypes;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var PropertyActionTypes;

    (function (PropertyActionTypes) {
      PropertyActionTypes["Add"] = "[Property] ADD_PROPERTY";
      PropertyActionTypes["AddSuccess"] = "[Property] ADD_PROPERTY_SUCCESS";
      PropertyActionTypes["AddFailed"] = "[Property] ADD_PROPERTY_FAILED";
    })(PropertyActionTypes || (PropertyActionTypes = {}));
    /***/

  },

  /***/
  "./src/applicationStore/actionTypes/PropertyThread.actionTypes.ts":
  /*!************************************************************************!*\
    !*** ./src/applicationStore/actionTypes/PropertyThread.actionTypes.ts ***!
    \************************************************************************/

  /*! exports provided: PropertyThreadActionTypes */

  /***/
  function srcApplicationStoreActionTypesPropertyThreadActionTypesTs(module, __webpack_exports__, __webpack_require__) {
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
      PropertyThreadActionTypes["load"] = "[PropertyThread] LOADING_PROPERTY_THREAD";
      PropertyThreadActionTypes["Success"] = "[PropertyThread] PROPERTY_THREAD_SUCCESS";
      PropertyThreadActionTypes["failed"] = "[PropertyThread] PROPERTY_THREAD_FAILED";
      PropertyThreadActionTypes["loadMore"] = "[PropertyThread] PROPERTY_LOAD_MORE";
      PropertyThreadActionTypes["loadMoreSuccess"] = "[PropertyThread] PROPERTY_LOAD_MORE_SUCCESS";
    })(PropertyThreadActionTypes || (PropertyThreadActionTypes = {}));
    /***/

  },

  /***/
  "./src/applicationStore/actionTypes/User.actionTypes.ts":
  /*!**************************************************************!*\
    !*** ./src/applicationStore/actionTypes/User.actionTypes.ts ***!
    \**************************************************************/

  /*! exports provided: UserActionTypes */

  /***/
  function srcApplicationStoreActionTypesUserActionTypesTs(module, __webpack_exports__, __webpack_require__) {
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
      UserActionTypes["logIn"] = "[USER] LOG_IN";
      UserActionTypes["logInSuccess"] = "[USER] LOG_IN_SUCCESS";
      UserActionTypes["logInFailed"] = "[USER] LOG_IN_FAILED";
      UserActionTypes["register"] = "[USER] REGISTER";
      UserActionTypes["registerSuccess"] = "[USER] REGISTER_SUCCESS";
      UserActionTypes["registerFailed"] = "[USER] REGISTER_FAILED";
      UserActionTypes["updateUser"] = "[USER] UPDATE_USER";
      UserActionTypes["updateUserSuccess"] = "[USER] UPDATE_USER_SUCCESS";
      UserActionTypes["updateUserFailed"] = "[USER] UPDATE_USER_FAILED";
      UserActionTypes["getUser"] = "[USER] GET_USER";
      UserActionTypes["getUserSuccess"] = "[USER] GET_USER_SUCCESS";
      UserActionTypes["getUserFailed"] = "[USER] GET_USER_FAILED";
    })(UserActionTypes || (UserActionTypes = {}));
    /***/

  },

  /***/
  "./src/applicationStore/actionTypes/index.ts":
  /*!***************************************************!*\
    !*** ./src/applicationStore/actionTypes/index.ts ***!
    \***************************************************/

  /*! exports provided: PropertyThreadActionTypes, UserActionTypes, PropertyActionTypes */

  /***/
  function srcApplicationStoreActionTypesIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./PropertyThread.actionTypes */
    "./src/applicationStore/actionTypes/PropertyThread.actionTypes.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActionTypes", function () {
      return _PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"];
    });
    /* harmony import */


    var _User_actionTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./User.actionTypes */
    "./src/applicationStore/actionTypes/User.actionTypes.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActionTypes", function () {
      return _User_actionTypes__WEBPACK_IMPORTED_MODULE_2__["UserActionTypes"];
    });
    /* harmony import */


    var _Property_actionType__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./Property.actionType */
    "./src/applicationStore/actionTypes/Property.actionType.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyActionTypes", function () {
      return _Property_actionType__WEBPACK_IMPORTED_MODULE_3__["PropertyActionTypes"];
    });
    /***/

  },

  /***/
  "./src/applicationStore/actions/index.ts":
  /*!***********************************************!*\
    !*** ./src/applicationStore/actions/index.ts ***!
    \***********************************************/

  /*! exports provided: UserActions, PropertyThreadActions, PropertyActions */

  /***/
  function srcApplicationStoreActionsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.actions */
    "./src/applicationStore/actions/user.actions.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "UserActions", function () {
      return _user_actions__WEBPACK_IMPORTED_MODULE_1__;
    });
    /* harmony import */


    var _propertyThread_action__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.action */
    "./src/applicationStore/actions/propertyThread.action.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActions", function () {
      return _propertyThread_action__WEBPACK_IMPORTED_MODULE_2__;
    });
    /* harmony import */


    var _property_action__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./property.action */
    "./src/applicationStore/actions/property.action.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertyActions", function () {
      return _property_action__WEBPACK_IMPORTED_MODULE_3__;
    });
    /***/

  },

  /***/
  "./src/applicationStore/actions/property.action.ts":
  /*!*********************************************************!*\
    !*** ./src/applicationStore/actions/property.action.ts ***!
    \*********************************************************/

  /*! exports provided: PropertyAction, AddProperty, AddPropertySuccess, AddPropertyFailed */

  /***/
  function srcApplicationStoreActionsPropertyActionTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyAction", function () {
      return PropertyAction;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AddProperty", function () {
      return AddProperty;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AddPropertySuccess", function () {
      return AddPropertySuccess;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "AddPropertyFailed", function () {
      return AddPropertyFailed;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/applicationStore/actionTypes/index.ts");

    var PropertyAction = function PropertyAction() {
      _classCallCheck(this, PropertyAction);
    };

    var AddProperty = function AddProperty(payload, images) {
      _classCallCheck(this, AddProperty);

      this.payload = payload;
      this.images = images;
      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].Add;
    };

    var AddPropertySuccess = function AddPropertySuccess() {
      _classCallCheck(this, AddPropertySuccess);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].AddSuccess;
    };

    var AddPropertyFailed = function AddPropertyFailed() {
      _classCallCheck(this, AddPropertyFailed);

      this.type = _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].AddFailed;
    };
    /***/

  },

  /***/
  "./src/applicationStore/actions/propertyThread.action.ts":
  /*!***************************************************************!*\
    !*** ./src/applicationStore/actions/propertyThread.action.ts ***!
    \***************************************************************/

  /*! exports provided: PropertyThreadAction, Load, Success, Failed, LoadMore */

  /***/
  function srcApplicationStoreActionsPropertyThreadActionTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadAction", function () {
      return PropertyThreadAction;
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


    var src_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! src/applicationStore/actionTypes/PropertyThread.actionTypes */
    "./src/applicationStore/actionTypes/PropertyThread.actionTypes.ts");

    var PropertyThreadAction = function PropertyThreadAction() {
      _classCallCheck(this, PropertyThreadAction);
    };

    var Load = function Load() {
      _classCallCheck(this, Load);

      this.type = src_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].load;
    };

    var Success = function Success(payload) {
      _classCallCheck(this, Success);

      this.payload = payload;
      this.type = src_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].Success;
    };

    var Failed = function Failed(error) {
      _classCallCheck(this, Failed);

      this.error = error;
      this.type = src_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].failed;
    };

    var LoadMore = function LoadMore() {
      _classCallCheck(this, LoadMore);

      this.type = src_applicationStore_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].loadMore;
    };
    /***/

  },

  /***/
  "./src/applicationStore/actions/user.actions.ts":
  /*!******************************************************!*\
    !*** ./src/applicationStore/actions/user.actions.ts ***!
    \******************************************************/

  /*! exports provided: UserActionParent, LogIn, LogInSuccess, LogInFailed, Register, RegisterSuccess, RegisterFailed, UpdateUser, UpdateUserSuccess, UpdateUserFailed, GetUser, GetUserSuccess, GetUserFailed */

  /***/
  function srcApplicationStoreActionsUserActionsTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/actionTypes/index.ts");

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
  "./src/applicationStore/effects/index.ts":
  /*!***********************************************!*\
    !*** ./src/applicationStore/effects/index.ts ***!
    \***********************************************/

  /*! exports provided: applicationEffects */

  /***/
  function srcApplicationStoreEffectsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "applicationEffects", function () {
      return applicationEffects;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_effect__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.effect */
    "./src/applicationStore/effects/user.effect.ts");
    /* harmony import */


    var _property_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./property.effects */
    "./src/applicationStore/effects/property.effects.ts");
    /* harmony import */


    var _propertyThread_effect__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./propertyThread.effect */
    "./src/applicationStore/effects/propertyThread.effect.ts");

    var applicationEffects = [_user_effect__WEBPACK_IMPORTED_MODULE_1__["UserEffects"], _property_effects__WEBPACK_IMPORTED_MODULE_2__["PropertyEffects"], _propertyThread_effect__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadEffects"]];
    /***/
  },

  /***/
  "./src/applicationStore/effects/property.effects.ts":
  /*!**********************************************************!*\
    !*** ./src/applicationStore/effects/property.effects.ts ***!
    \**********************************************************/

  /*! exports provided: PropertyEffects */

  /***/
  function srcApplicationStoreEffectsPropertyEffectsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyEffects", function () {
      return PropertyEffects;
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


    var _actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../actions */
    "./src/applicationStore/actions/index.ts");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/applicationStore/actionTypes/index.ts");
    /* harmony import */


    var _app_rest_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../../app/rest.service */
    "./src/app/rest.service.ts");

    var PropertyEffects = function PropertyEffects(actions$, rest) {
      var _this3 = this;

      _classCallCheck(this, PropertyEffects);

      this.actions$ = actions$;
      this.rest = rest;
      this.logInAction$ = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["PropertyActionTypes"].Add), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this3.rest.addProperty(action.payload, action.images).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions__WEBPACK_IMPORTED_MODULE_5__["PropertyActions"].AddPropertySuccess();
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions__WEBPACK_IMPORTED_MODULE_5__["PropertyActions"].AddPropertyFailed());
        }));
      }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions__WEBPACK_IMPORTED_MODULE_5__["PropertyActions"].AddPropertyFailed());
      }));
    };

    PropertyEffects.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Actions"]
      }, {
        type: _app_rest_service__WEBPACK_IMPORTED_MODULE_7__["RestService"]
      }];
    };

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], PropertyEffects.prototype, "logInAction$", void 0);
    PropertyEffects = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], PropertyEffects);
    /***/
  },

  /***/
  "./src/applicationStore/effects/propertyThread.effect.ts":
  /*!***************************************************************!*\
    !*** ./src/applicationStore/effects/propertyThread.effect.ts ***!
    \***************************************************************/

  /*! exports provided: PropertyThreadEffects */

  /***/
  function srcApplicationStoreEffectsPropertyThreadEffectTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadEffects", function () {
      return PropertyThreadEffects;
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


    var _actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../actions */
    "./src/applicationStore/actions/index.ts");
    /* harmony import */


    var _actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../actionTypes/PropertyThread.actionTypes */
    "./src/applicationStore/actionTypes/PropertyThread.actionTypes.ts");
    /* harmony import */


    var _app_rest_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../../app/rest.service */
    "./src/app/rest.service.ts");

    var PropertyThreadEffects = function PropertyThreadEffects(actions$, rest) {
      var _this4 = this;

      _classCallCheck(this, PropertyThreadEffects);

      this.actions$ = actions$;
      this.rest = rest;
      this.GetThreadEffect$ = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes_PropertyThread_actionTypes__WEBPACK_IMPORTED_MODULE_6__["PropertyThreadActionTypes"].load), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this4.rest.getPropertyThread().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (properties) {
          return new _actions__WEBPACK_IMPORTED_MODULE_5__["PropertyThreadActions"].Success(properties);
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions__WEBPACK_IMPORTED_MODULE_5__["PropertyThreadActions"].Failed(error.error));
        }));
      }));
    };

    PropertyThreadEffects.ctorParameters = function () {
      return [{
        type: _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Actions"]
      }, {
        type: _app_rest_service__WEBPACK_IMPORTED_MODULE_7__["RestService"]
      }];
    };

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["Effect"])()], PropertyThreadEffects.prototype, "GetThreadEffect$", void 0);
    PropertyThreadEffects = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()], PropertyThreadEffects);
    /***/
  },

  /***/
  "./src/applicationStore/effects/user.effect.ts":
  /*!*****************************************************!*\
    !*** ./src/applicationStore/effects/user.effect.ts ***!
    \*****************************************************/

  /*! exports provided: UserEffects */

  /***/
  function srcApplicationStoreEffectsUserEffectTs(module, __webpack_exports__, __webpack_require__) {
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


    var _app_rest_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ../../app/rest.service */
    "./src/app/rest.service.ts");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/applicationStore/actionTypes/index.ts");
    /* harmony import */


    var _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../actions/user.actions */
    "./src/applicationStore/actions/user.actions.ts");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");

    var UserEffects = function UserEffects(actions$, rest, store) {
      var _this5 = this;

      _classCallCheck(this, UserEffects);

      this.actions$ = actions$;
      this.rest = rest;
      this.store = store;
      this.logInAction$ = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].logIn), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this5.rest.logIn(action.payload).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["tap"])(function () {
          return _this5.store.dispatch(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["GetUser"]());
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
          return new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInSuccess"]();
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["LogInFailed"](error.error));
        }));
      }));
      this.registerAction = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].register), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this5.rest.register(action.payload).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function () {
          return [new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["RegisterSuccess"]()];
        }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["catchError"])(function (error) {
          return Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])(new _actions_user_actions__WEBPACK_IMPORTED_MODULE_7__["RegisterFailed"](error.error));
        }));
      }));
      this.getUserAction = this.actions$.pipe(Object(_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__["ofType"])(_actionTypes__WEBPACK_IMPORTED_MODULE_6__["UserActionTypes"].getUser), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["switchMap"])(function (action) {
        return _this5.rest.myDetails().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_4__["map"])(function (user) {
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
        type: _app_rest_service__WEBPACK_IMPORTED_MODULE_5__["RestService"]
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
  "./src/applicationStore/index.ts":
  /*!***************************************!*\
    !*** ./src/applicationStore/index.ts ***!
    \***************************************/

  /*! exports provided: UserActions, PropertyThreadActions, PropertyActions, applicationReducerMap, UserSelectors, PropertyThreadSelectors, PropertySelectors, applicationEffects, PropertyThreadActionTypes, UserActionTypes, PropertyActionTypes */

  /***/
  function srcApplicationStoreIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./actions */
    "./src/applicationStore/actions/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActions", function () {
      return _actions__WEBPACK_IMPORTED_MODULE_1__["UserActions"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActions", function () {
      return _actions__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActions"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyActions", function () {
      return _actions__WEBPACK_IMPORTED_MODULE_1__["PropertyActions"];
    });
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./actionTypes */
    "./src/applicationStore/actionTypes/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadActionTypes", function () {
      return _actionTypes__WEBPACK_IMPORTED_MODULE_2__["PropertyThreadActionTypes"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserActionTypes", function () {
      return _actionTypes__WEBPACK_IMPORTED_MODULE_2__["UserActionTypes"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyActionTypes", function () {
      return _actionTypes__WEBPACK_IMPORTED_MODULE_2__["PropertyActionTypes"];
    });
    /* harmony import */


    var _reducers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./reducers */
    "./src/applicationStore/reducers/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "applicationReducerMap", function () {
      return _reducers__WEBPACK_IMPORTED_MODULE_3__["applicationReducerMap"];
    });
    /* harmony import */


    var _selectors__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./selectors */
    "./src/applicationStore/selectors/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "UserSelectors", function () {
      return _selectors__WEBPACK_IMPORTED_MODULE_4__["UserSelectors"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadSelectors", function () {
      return _selectors__WEBPACK_IMPORTED_MODULE_4__["PropertyThreadSelectors"];
    });
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "PropertySelectors", function () {
      return _selectors__WEBPACK_IMPORTED_MODULE_4__["PropertySelectors"];
    });
    /* harmony import */


    var _effects__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./effects */
    "./src/applicationStore/effects/index.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "applicationEffects", function () {
      return _effects__WEBPACK_IMPORTED_MODULE_5__["applicationEffects"];
    });
    /***/

  },

  /***/
  "./src/applicationStore/reducers/index.ts":
  /*!************************************************!*\
    !*** ./src/applicationStore/reducers/index.ts ***!
    \************************************************/

  /*! exports provided: applicationReducerMap */

  /***/
  function srcApplicationStoreReducersIndexTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/reducers/user.reducer.ts");
    /* harmony import */


    var _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.reducer */
    "./src/applicationStore/reducers/propertyThread.reducer.ts");
    /* harmony import */


    var _property_reducer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./property.reducer */
    "./src/applicationStore/reducers/property.reducer.ts");
    /* harmony import */


    var _ngrx_router_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! @ngrx/router-store */
    "./node_modules/@ngrx/router-store/__ivy_ngcc__/fesm2015/router-store.js");

    var applicationReducerMap = {
      user: _user_reducer__WEBPACK_IMPORTED_MODULE_1__["UserReducer"],
      propertyThread: _propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["PropertyThreadReducer"],
      property: _property_reducer__WEBPACK_IMPORTED_MODULE_3__["PropertyReducer"],
      routerReducer: _ngrx_router_store__WEBPACK_IMPORTED_MODULE_4__["routerReducer"]
    };
    /***/
  },

  /***/
  "./src/applicationStore/reducers/property.reducer.ts":
  /*!***********************************************************!*\
    !*** ./src/applicationStore/reducers/property.reducer.ts ***!
    \***********************************************************/

  /*! exports provided: intialPropertyState, PropertyReducer, GetPropertyLoading, GetPropertyLoaded */

  /***/
  function srcApplicationStoreReducersPropertyReducerTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "intialPropertyState", function () {
      return intialPropertyState;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyReducer", function () {
      return PropertyReducer;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyLoading", function () {
      return GetPropertyLoading;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyLoaded", function () {
      return GetPropertyLoaded;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _actionTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ../actionTypes */
    "./src/applicationStore/actionTypes/index.ts");

    var intialPropertyState = {
      loading: false,
      loaded: false
    };

    function PropertyReducer() {
      var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : intialPropertyState;
      var action = arguments.length > 1 ? arguments[1] : undefined;

      switch (action.type) {
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].Add:
          return {
            loading: true,
            loaded: false
          };

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].AddSuccess:
          return {
            loading: false,
            loaded: true
          };

        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyActionTypes"].AddFailed:
          return {
            loading: false,
            loaded: false
          };
      }

      return state;
    }

    var GetPropertyLoading = function GetPropertyLoading(state) {
      return state.loading;
    };

    var GetPropertyLoaded = function GetPropertyLoaded(state) {
      return state.loaded;
    };
    /***/

  },

  /***/
  "./src/applicationStore/reducers/propertyThread.reducer.ts":
  /*!*****************************************************************!*\
    !*** ./src/applicationStore/reducers/propertyThread.reducer.ts ***!
    \*****************************************************************/

  /*! exports provided: intialState, PropertyThreadReducer, GetPropertyThreadEntities, GetPropertyThreadLoading, GetPropertyThreadLoaded */

  /***/
  function srcApplicationStoreReducersPropertyThreadReducerTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/actionTypes/index.ts");

    var intialState = {
      entities: {},
      loaded: false,
      loading: false
    };

    var arrayToObject = function arrayToObject(array, orignal) {
      var properties = array;
      return properties.reduce(function (pEntities, property) {
        return Object.assign(Object.assign({}, pEntities), _defineProperty({}, property.ID, property));
      }, orignal);
    };

    function PropertyThreadReducer() {
      var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : intialState;
      var action = arguments.length > 1 ? arguments[1] : undefined;

      switch (action.type) {
        case _actionTypes__WEBPACK_IMPORTED_MODULE_1__["PropertyThreadActionTypes"].load:
          return Object.assign(Object.assign({}, state), {
            loading: true,
            loaded: false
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
            entities: arrayToObject(action.payload, Object.assign({}, state.entities)),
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
  "./src/applicationStore/reducers/router.reducer.ts":
  /*!*********************************************************!*\
    !*** ./src/applicationStore/reducers/router.reducer.ts ***!
    \*********************************************************/

  /*! exports provided: CustomSerializer */

  /***/
  function srcApplicationStoreReducersRouterReducerTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "CustomSerializer", function () {
      return CustomSerializer;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");

    var CustomSerializer =
    /*#__PURE__*/
    function () {
      function CustomSerializer() {
        _classCallCheck(this, CustomSerializer);
      }

      _createClass(CustomSerializer, [{
        key: "serialize",
        value: function serialize(routerState) {
          var url = routerState.url;
          var queryParams = routerState.root.queryParams;
          var state = routerState.root;

          while (state.firstChild) {
            state = state.firstChild;
          }

          var _state = state,
              params = _state.params;
          return {
            url: url,
            queryParams: queryParams,
            params: params
          };
        }
      }]);

      return CustomSerializer;
    }();
    /***/

  },

  /***/
  "./src/applicationStore/reducers/user.reducer.ts":
  /*!*******************************************************!*\
    !*** ./src/applicationStore/reducers/user.reducer.ts ***!
    \*******************************************************/

  /*! exports provided: intialState, UserReducer, GetUser, GetUserLoggedIn, GetUserLoading */

  /***/
  function srcApplicationStoreReducersUserReducerTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/actionTypes/index.ts");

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
            isLoggedIn: true,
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
  "./src/applicationStore/selectors/index.ts":
  /*!*************************************************!*\
    !*** ./src/applicationStore/selectors/index.ts ***!
    \*************************************************/

  /*! exports provided: UserSelectors, PropertyThreadSelectors, PropertySelectors */

  /***/
  function srcApplicationStoreSelectorsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _user_selectors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./user.selectors */
    "./src/applicationStore/selectors/user.selectors.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "UserSelectors", function () {
      return _user_selectors__WEBPACK_IMPORTED_MODULE_1__;
    });
    /* harmony import */


    var _propertyThread_selectors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./propertyThread.selectors */
    "./src/applicationStore/selectors/propertyThread.selectors.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertyThreadSelectors", function () {
      return _propertyThread_selectors__WEBPACK_IMPORTED_MODULE_2__;
    });
    /* harmony import */


    var _property_selectors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./property.selectors */
    "./src/applicationStore/selectors/property.selectors.ts");
    /* harmony reexport (module object) */


    __webpack_require__.d(__webpack_exports__, "PropertySelectors", function () {
      return _property_selectors__WEBPACK_IMPORTED_MODULE_3__;
    });
    /***/

  },

  /***/
  "./src/applicationStore/selectors/property.selectors.ts":
  /*!**************************************************************!*\
    !*** ./src/applicationStore/selectors/property.selectors.ts ***!
    \**************************************************************/

  /*! exports provided: GetPropertyState, GetPropertyLoaded, GetPropertyLoading */

  /***/
  function srcApplicationStoreSelectorsPropertySelectorsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyState", function () {
      return GetPropertyState;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyLoaded", function () {
      return GetPropertyLoaded;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyLoading", function () {
      return GetPropertyLoading;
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


    var _reducers_property_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ../reducers/property.reducer */
    "./src/applicationStore/reducers/property.reducer.ts");

    var GetPropertyState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('property');
    var GetPropertyLoaded = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyState, _reducers_property_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyLoaded"]);
    var GetPropertyLoading = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyState, _reducers_property_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyLoading"]);
    /***/
  },

  /***/
  "./src/applicationStore/selectors/propertyThread.selectors.ts":
  /*!********************************************************************!*\
    !*** ./src/applicationStore/selectors/propertyThread.selectors.ts ***!
    \********************************************************************/

  /*! exports provided: GetPropertyThreadState, GetPropertyThreadEntities, GetProperties, GetPropertyThreadLoading, GetPropertyThreadLoaded, GetSelectedProperty */

  /***/
  function srcApplicationStoreSelectorsPropertyThreadSelectorsTs(module, __webpack_exports__, __webpack_require__) {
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


    __webpack_require__.d(__webpack_exports__, "GetProperties", function () {
      return GetProperties;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadLoading", function () {
      return GetPropertyThreadLoading;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetPropertyThreadLoaded", function () {
      return GetPropertyThreadLoaded;
    });
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetSelectedProperty", function () {
      return GetSelectedProperty;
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
    "./src/applicationStore/reducers/propertyThread.reducer.ts");
    /* harmony import */


    var _router_selectors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./router.selectors */
    "./src/applicationStore/selectors/router.selectors.ts");

    var GetPropertyThreadState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('propertyThread');
    var GetPropertyThreadEntities = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadEntities"]);
    var GetProperties = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadEntities, function (entities) {
      return Object.keys(entities).map(function (id) {
        return entities[id];
      });
    });
    var GetPropertyThreadLoading = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadLoading"]);
    var GetPropertyThreadLoaded = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadState, _reducers_propertyThread_reducer__WEBPACK_IMPORTED_MODULE_2__["GetPropertyThreadLoaded"]);
    var GetSelectedProperty = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetPropertyThreadEntities, _router_selectors__WEBPACK_IMPORTED_MODULE_3__["GetRouterState"], function (entities, router) {
      return router.state && entities[router.state.params.propertyId];
    });
    /***/
  },

  /***/
  "./src/applicationStore/selectors/router.selectors.ts":
  /*!************************************************************!*\
    !*** ./src/applicationStore/selectors/router.selectors.ts ***!
    \************************************************************/

  /*! exports provided: GetRouterState */

  /***/
  function srcApplicationStoreSelectorsRouterSelectorsTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "GetRouterState", function () {
      return GetRouterState;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");

    var GetRouterState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('routerReducer');
    /***/
  },

  /***/
  "./src/applicationStore/selectors/user.selectors.ts":
  /*!**********************************************************!*\
    !*** ./src/applicationStore/selectors/user.selectors.ts ***!
    \**********************************************************/

  /*! exports provided: GetUserState, GetUser, GetUserLoading, GetUserLoggedIn */

  /***/
  function srcApplicationStoreSelectorsUserSelectorsTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/applicationStore/reducers/user.reducer.ts");

    var GetUserState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('user');
    var GetUser = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUser"]);
    var GetUserLoading = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUserLoading"]);
    var GetUserLoggedIn = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(GetUserState, _reducers_user_reducer__WEBPACK_IMPORTED_MODULE_2__["GetUserLoggedIn"]);
    /***/
  },

  /***/
  "./src/common/Enums/eLogInResult.enum.ts":
  /*!***********************************************!*\
    !*** ./src/common/Enums/eLogInResult.enum.ts ***!
    \***********************************************/

  /*! exports provided: eLogInResult */

  /***/
  function srcCommonEnumsELogInResultEnumTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/common/Enums/eRegisterResult.enum.ts":
  /*!**************************************************!*\
    !*** ./src/common/Enums/eRegisterResult.enum.ts ***!
    \**************************************************/

  /*! exports provided: eRegisterResult */

  /***/
  function srcCommonEnumsERegisterResultEnumTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/common/Enums/index.ts":
  /*!***********************************!*\
    !*** ./src/common/Enums/index.ts ***!
    \***********************************/

  /*! exports provided: eLogInResult, eRegisterResult */

  /***/
  function srcCommonEnumsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _eLogInResult_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./eLogInResult.enum */
    "./src/common/Enums/eLogInResult.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eLogInResult", function () {
      return _eLogInResult_enum__WEBPACK_IMPORTED_MODULE_1__["eLogInResult"];
    });
    /* harmony import */


    var _eRegisterResult_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./eRegisterResult.enum */
    "./src/common/Enums/eRegisterResult.enum.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "eRegisterResult", function () {
      return _eRegisterResult_enum__WEBPACK_IMPORTED_MODULE_2__["eRegisterResult"];
    });
    /***/

  },

  /***/
  "./src/common/Extensions/arrayExtend.ts":
  /*!**********************************************!*\
    !*** ./src/common/Extensions/arrayExtend.ts ***!
    \**********************************************/

  /*! no exports provided */

  /***/
  function srcCommonExtensionsArrayExtendTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/common/Extensions/stringExtend.ts":
  /*!***********************************************!*\
    !*** ./src/common/Extensions/stringExtend.ts ***!
    \***********************************************/

  /*! no exports provided */

  /***/
  function srcCommonExtensionsStringExtendTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _arrayExtend__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./arrayExtend */
    "./src/common/Extensions/arrayExtend.ts");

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
  "./src/common/errors.ts":
  /*!******************************!*\
    !*** ./src/common/errors.ts ***!
    \******************************/

  /*! exports provided: errors */

  /***/
  function srcCommonErrorsTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/common/index.ts":
  /*!*****************************!*\
    !*** ./src/common/index.ts ***!
    \*****************************/

  /*! exports provided: errors, eLogInResult, eRegisterResult, NewAddress, NewProperty, NewRegisterModel, NewAddProperty, NewPropertyViewModel */

  /***/
  function srcCommonIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _Enums__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./Enums */
    "./src/common/Enums/index.ts");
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
    "./src/common/models/index.ts");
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
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewPropertyViewModel", function () {
      return _models__WEBPACK_IMPORTED_MODULE_2__["NewPropertyViewModel"];
    });
    /* harmony import */


    var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./errors */
    "./src/common/errors.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "errors", function () {
      return _errors__WEBPACK_IMPORTED_MODULE_3__["errors"];
    });
    /***/

  },

  /***/
  "./src/common/models/Register.model.ts":
  /*!*********************************************!*\
    !*** ./src/common/models/Register.model.ts ***!
    \*********************************************/

  /*! exports provided: NewRegisterModel */

  /***/
  function srcCommonModelsRegisterModelTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/common/models/address.ts");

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
  "./src/common/models/addProperty.Model.ts":
  /*!************************************************!*\
    !*** ./src/common/models/addProperty.Model.ts ***!
    \************************************************/

  /*! exports provided: NewAddProperty */

  /***/
  function srcCommonModelsAddPropertyModelTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/common/models/address.ts");

    var NewAddProperty = function NewAddProperty() {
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
  "./src/common/models/address.ts":
  /*!**************************************!*\
    !*** ./src/common/models/address.ts ***!
    \**************************************/

  /*! exports provided: NewAddress */

  /***/
  function srcCommonModelsAddressTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/common/models/index.ts":
  /*!************************************!*\
    !*** ./src/common/models/index.ts ***!
    \************************************/

  /*! exports provided: NewAddress, NewProperty, NewRegisterModel, NewAddProperty, NewPropertyViewModel */

  /***/
  function srcCommonModelsIndexTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/common/models/address.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddress", function () {
      return _address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"];
    });
    /* harmony import */


    var _property__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! ./property */
    "./src/common/models/property.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewProperty", function () {
      return _property__WEBPACK_IMPORTED_MODULE_2__["NewProperty"];
    });
    /* harmony import */


    var _Register_model__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ./Register.model */
    "./src/common/models/Register.model.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewRegisterModel", function () {
      return _Register_model__WEBPACK_IMPORTED_MODULE_3__["NewRegisterModel"];
    });
    /* harmony import */


    var _addProperty_Model__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./addProperty.Model */
    "./src/common/models/addProperty.Model.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewAddProperty", function () {
      return _addProperty_Model__WEBPACK_IMPORTED_MODULE_4__["NewAddProperty"];
    });
    /* harmony import */


    var _propertyView_Model__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./propertyView.Model */
    "./src/common/models/propertyView.Model.ts");
    /* harmony reexport (safe) */


    __webpack_require__.d(__webpack_exports__, "NewPropertyViewModel", function () {
      return _propertyView_Model__WEBPACK_IMPORTED_MODULE_5__["NewPropertyViewModel"];
    });
    /***/

  },

  /***/
  "./src/common/models/property.ts":
  /*!***************************************!*\
    !*** ./src/common/models/property.ts ***!
    \***************************************/

  /*! exports provided: NewProperty */

  /***/
  function srcCommonModelsPropertyTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/common/models/address.ts");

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
  "./src/common/models/propertyView.Model.ts":
  /*!*************************************************!*\
    !*** ./src/common/models/propertyView.Model.ts ***!
    \*************************************************/

  /*! exports provided: NewPropertyViewModel */

  /***/
  function srcCommonModelsPropertyViewModelTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "NewPropertyViewModel", function () {
      return NewPropertyViewModel;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _address__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! ./address */
    "./src/common/models/address.ts");

    var NewPropertyViewModel = function NewPropertyViewModel() {
      return {
        ID: '',
        Title: '',
        Description: '',
        Address: Object(_address__WEBPACK_IMPORTED_MODULE_1__["NewAddress"])(),
        Images: []
      };
    };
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
  "./src/properties/add-property/add-property.component.css":
  /*!****************************************************************!*\
    !*** ./src/properties/add-property/add-property.component.css ***!
    \****************************************************************/

  /*! exports provided: default */

  /***/
  function srcPropertiesAddPropertyAddPropertyComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvcHJvcGVydGllcy9hZGQtcHJvcGVydHkvYWRkLXByb3BlcnR5LmNvbXBvbmVudC5jc3MifQ== */";
    /***/
  },

  /***/
  "./src/properties/add-property/add-property.component.ts":
  /*!***************************************************************!*\
    !*** ./src/properties/add-property/add-property.component.ts ***!
    \***************************************************************/

  /*! exports provided: AddPropertyComponent */

  /***/
  function srcPropertiesAddPropertyAddPropertyComponentTs(module, __webpack_exports__, __webpack_require__) {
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


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../common */
    "./src/common/index.ts");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/applicationStore/index.ts");

    var AddPropertyComponent =
    /*#__PURE__*/
    function () {
      function AddPropertyComponent(store) {
        var _this6 = this;

        _classCallCheck(this, AddPropertyComponent);

        this.store = store;
        this.property = Object(_common__WEBPACK_IMPORTED_MODULE_3__["NewAddProperty"])();
        this.images = [];

        this.saveProperty = function () {
          console.log(_this6.property);

          _this6.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_4__["PropertyActions"].AddProperty(_this6.property, _this6.images));
        };
      }

      _createClass(AddPropertyComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.loading$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_4__["PropertySelectors"].GetPropertyLoading);
        }
      }]);

      return AddPropertyComponent;
    }();

    AddPropertyComponent.ctorParameters = function () {
      return [{
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]
      }];
    };

    AddPropertyComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-add-property',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./add-property.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/properties/add-property/add-property.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./add-property.component.css */
      "./src/properties/add-property/add-property.component.css")).default]
    })], AddPropertyComponent);
    /***/
  },

  /***/
  "./src/properties/house-thread/house-thread.component.css":
  /*!****************************************************************!*\
    !*** ./src/properties/house-thread/house-thread.component.css ***!
    \****************************************************************/

  /*! exports provided: default */

  /***/
  function srcPropertiesHouseThreadHouseThreadComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".propertyCard {\r\n    background-color: white;\r\n    max-width: 1000px;\r\n    margin: 30px auto;\r\n    -webkit-box-orient: horizontal;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: row;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    flex-wrap: wrap;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    align-content: flex-start;\r\n}\r\n\r\n.propertyCardFooter {\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    height: 73px;\r\n    background-color: red;\r\n}\r\n\r\n#threadPage {\r\n    padding-top: 10px;\r\n}\r\n\r\n.cardContent {\r\n    width: 46.8%;\r\n    height: 259px;\r\n    padding: 20px;\r\n    overflow: hidden;\r\n}\r\n\r\n.cardImages {\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    width: 53.2%;\r\n}\r\n\r\n.cardTitle {\r\n    font-size: 22px;\r\n}\r\n\r\n.cardDescription {\r\n    margin-top: 8px;\r\n    font-size: 14px;\r\n    height: 170px;\r\n    overflow: hidden;\r\n}\r\n\r\n.cardFooter {\r\n    min-width: 100%;\r\n    height: 73px;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: horizontal;\r\n    -webkit-box-direction: reverse;\r\n            flex-direction: row-reverse;\r\n}\r\n\r\n.cardPrice {\r\n    width: 53.2%;\r\n    height: 100%;\r\n    background-color: rgb(17, 182, 102);\r\n    padding: 20px;\r\n    color: white;\r\n    font-size: 22px;\r\n    font-weight: bold;\r\n}\r\n\r\n.contentFooter {\r\n    width: 46.8%;\r\n    height: 100%;\r\n    border-top: solid 1.2px #cdcdcd;\r\n}\r\n\r\n@media (max-width: 1130px) {\r\n    .propertyCard {\r\n        margin-left: 5vw;\r\n        margin-right: 5vw;\r\n    }\r\n}\r\n\r\n@media (max-width: 970px) {\r\n    .cardImages {\r\n        width: 42%;\r\n    }\r\n    .cardContent {\r\n        width: 58%;\r\n    }\r\n    .cardPrice {\r\n        width: 42%;\r\n    }\r\n    .contentFooter {\r\n        width: 58%;\r\n    }\r\n}\r\n\r\n@media (max-width: 740px) {\r\n    .cardImages {\r\n        width: 100%;\r\n    }\r\n    .cardContent {\r\n        width: 100%;\r\n    }\r\n    .cardFooter {\r\n        display: block;\r\n        height: 146px;\r\n    }\r\n    .cardPrice {\r\n        height: 73px;\r\n        width: 100%;\r\n        float: none;\r\n    }\r\n    .contentFooter {\r\n        height: 73px;\r\n        width: 100%;\r\n        float: none;\r\n    }\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9wcm9wZXJ0aWVzL2hvdXNlLXRocmVhZC9ob3VzZS10aHJlYWQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLHVCQUF1QjtJQUN2QixpQkFBaUI7SUFDakIsaUJBQWlCO0lBQ2pCLDhCQUFtQjtJQUFuQiw2QkFBbUI7WUFBbkIsbUJBQW1CO0lBQ25CLG1CQUFjO1lBQWQsY0FBYztJQUNkLGVBQWU7SUFDZixvQkFBYTtJQUFiLGFBQWE7SUFDYix5QkFBeUI7QUFDN0I7O0FBRUE7SUFDSSxtQkFBYztZQUFkLGNBQWM7SUFDZCxZQUFZO0lBQ1oscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLGFBQWE7SUFDYixhQUFhO0lBQ2IsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksbUJBQWM7WUFBZCxjQUFjO0lBQ2Qsb0JBQWE7SUFBYixhQUFhO0lBQ2IsWUFBWTtBQUNoQjs7QUFFQTtJQUNJLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxlQUFlO0lBQ2YsZUFBZTtJQUNmLGFBQWE7SUFDYixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxlQUFlO0lBQ2YsWUFBWTtJQUNaLG9CQUFhO0lBQWIsYUFBYTtJQUNiLDhCQUEyQjtJQUEzQiw4QkFBMkI7WUFBM0IsMkJBQTJCO0FBQy9COztBQUVBO0lBQ0ksWUFBWTtJQUNaLFlBQVk7SUFDWixtQ0FBbUM7SUFDbkMsYUFBYTtJQUNiLFlBQVk7SUFDWixlQUFlO0lBQ2YsaUJBQWlCO0FBQ3JCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLFlBQVk7SUFDWiwrQkFBK0I7QUFDbkM7O0FBRUE7SUFDSTtRQUNJLGdCQUFnQjtRQUNoQixpQkFBaUI7SUFDckI7QUFDSjs7QUFFQTtJQUNJO1FBQ0ksVUFBVTtJQUNkO0lBQ0E7UUFDSSxVQUFVO0lBQ2Q7SUFDQTtRQUNJLFVBQVU7SUFDZDtJQUNBO1FBQ0ksVUFBVTtJQUNkO0FBQ0o7O0FBRUE7SUFDSTtRQUNJLFdBQVc7SUFDZjtJQUNBO1FBQ0ksV0FBVztJQUNmO0lBQ0E7UUFDSSxjQUFjO1FBQ2QsYUFBYTtJQUNqQjtJQUNBO1FBQ0ksWUFBWTtRQUNaLFdBQVc7UUFDWCxXQUFXO0lBQ2Y7SUFDQTtRQUNJLFlBQVk7UUFDWixXQUFXO1FBQ1gsV0FBVztJQUNmO0FBQ0oiLCJmaWxlIjoic3JjL3Byb3BlcnRpZXMvaG91c2UtdGhyZWFkL2hvdXNlLXRocmVhZC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnByb3BlcnR5Q2FyZCB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICAgIG1heC13aWR0aDogMTAwMHB4O1xyXG4gICAgbWFyZ2luOiAzMHB4IGF1dG87XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xyXG4gICAgZmxleDogMCAxIGF1dG87XHJcbiAgICBmbGV4LXdyYXA6IHdyYXA7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24tY29udGVudDogZmxleC1zdGFydDtcclxufVxyXG5cclxuLnByb3BlcnR5Q2FyZEZvb3RlciB7XHJcbiAgICBmbGV4OiAwIDEgYXV0bztcclxuICAgIGhlaWdodDogNzNweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJlZDtcclxufVxyXG5cclxuI3RocmVhZFBhZ2Uge1xyXG4gICAgcGFkZGluZy10b3A6IDEwcHg7XHJcbn1cclxuXHJcbi5jYXJkQ29udGVudCB7XHJcbiAgICB3aWR0aDogNDYuOCU7XHJcbiAgICBoZWlnaHQ6IDI1OXB4O1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbn1cclxuXHJcbi5jYXJkSW1hZ2VzIHtcclxuICAgIGZsZXg6IDAgMSBhdXRvO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIHdpZHRoOiA1My4yJTtcclxufVxyXG5cclxuLmNhcmRUaXRsZSB7XHJcbiAgICBmb250LXNpemU6IDIycHg7XHJcbn1cclxuXHJcbi5jYXJkRGVzY3JpcHRpb24ge1xyXG4gICAgbWFyZ2luLXRvcDogOHB4O1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgaGVpZ2h0OiAxNzBweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbn1cclxuXHJcbi5jYXJkRm9vdGVyIHtcclxuICAgIG1pbi13aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogNzNweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93LXJldmVyc2U7XHJcbn1cclxuXHJcbi5jYXJkUHJpY2Uge1xyXG4gICAgd2lkdGg6IDUzLjIlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDE3LCAxODIsIDEwMik7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgZm9udC1zaXplOiAyMnB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuXHJcbi5jb250ZW50Rm9vdGVyIHtcclxuICAgIHdpZHRoOiA0Ni44JTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIGJvcmRlci10b3A6IHNvbGlkIDEuMnB4ICNjZGNkY2Q7XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiAxMTMwcHgpIHtcclxuICAgIC5wcm9wZXJ0eUNhcmQge1xyXG4gICAgICAgIG1hcmdpbi1sZWZ0OiA1dnc7XHJcbiAgICAgICAgbWFyZ2luLXJpZ2h0OiA1dnc7XHJcbiAgICB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA5NzBweCkge1xyXG4gICAgLmNhcmRJbWFnZXMge1xyXG4gICAgICAgIHdpZHRoOiA0MiU7XHJcbiAgICB9XHJcbiAgICAuY2FyZENvbnRlbnQge1xyXG4gICAgICAgIHdpZHRoOiA1OCU7XHJcbiAgICB9XHJcbiAgICAuY2FyZFByaWNlIHtcclxuICAgICAgICB3aWR0aDogNDIlO1xyXG4gICAgfVxyXG4gICAgLmNvbnRlbnRGb290ZXIge1xyXG4gICAgICAgIHdpZHRoOiA1OCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NDBweCkge1xyXG4gICAgLmNhcmRJbWFnZXMge1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgfVxyXG4gICAgLmNhcmRDb250ZW50IHtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgIH1cclxuICAgIC5jYXJkRm9vdGVyIHtcclxuICAgICAgICBkaXNwbGF5OiBibG9jaztcclxuICAgICAgICBoZWlnaHQ6IDE0NnB4O1xyXG4gICAgfVxyXG4gICAgLmNhcmRQcmljZSB7XHJcbiAgICAgICAgaGVpZ2h0OiA3M3B4O1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICAgIGZsb2F0OiBub25lO1xyXG4gICAgfVxyXG4gICAgLmNvbnRlbnRGb290ZXIge1xyXG4gICAgICAgIGhlaWdodDogNzNweDtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgICAgICBmbG9hdDogbm9uZTtcclxuICAgIH1cclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/properties/house-thread/house-thread.component.ts":
  /*!***************************************************************!*\
    !*** ./src/properties/house-thread/house-thread.component.ts ***!
    \***************************************************************/

  /*! exports provided: HouseThreadComponent */

  /***/
  function srcPropertiesHouseThreadHouseThreadComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    /* harmony import */


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/applicationStore/index.ts");

    var HouseThreadComponent =
    /*#__PURE__*/
    function () {
      function HouseThreadComponent(store) {
        _classCallCheck(this, HouseThreadComponent);

        this.store = store;
      }

      _createClass(HouseThreadComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.store.dispatch(new _applicationStore__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadActions"].Load());
          this.loading$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadSelectors"].GetPropertyThreadLoading);
          this.properties$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadSelectors"].GetProperties);
        }
      }]);

      return HouseThreadComponent;
    }();

    HouseThreadComponent.ctorParameters = function () {
      return [{
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]
      }];
    };

    HouseThreadComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-house-thread',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./house-thread.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/properties/house-thread/house-thread.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./house-thread.component.css */
      "./src/properties/house-thread/house-thread.component.css")).default]
    })], HouseThreadComponent);
    /***/
  },

  /***/
  "./src/properties/properties.module.ts":
  /*!*********************************************!*\
    !*** ./src/properties/properties.module.ts ***!
    \*********************************************/

  /*! exports provided: PropertiesModule */

  /***/
  function srcPropertiesPropertiesModuleTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertiesModule", function () {
      return PropertiesModule;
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


    var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! @angular/router */
    "./node_modules/@angular/router/__ivy_ngcc__/fesm2015/router.js");
    /* harmony import */


    var _house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./house-thread/house-thread.component */
    "./src/properties/house-thread/house-thread.component.ts");
    /* harmony import */


    var _property_property_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! ./property/property.component */
    "./src/properties/property/property.component.ts");
    /* harmony import */


    var _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./add-property/add-property.component */
    "./src/properties/add-property/add-property.component.ts");
    /* harmony import */


    var _shared_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ../shared/shared.module */
    "./src/shared/shared.module.ts");

    var routes = [{
      path: '',
      component: _house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_4__["HouseThreadComponent"]
    }, {
      path: 'New',
      component: _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_6__["AddPropertyComponent"]
    }, {
      path: ':propertyId',
      component: _property_property_component__WEBPACK_IMPORTED_MODULE_5__["PropertyComponent"]
    }];

    var PropertiesModule = function PropertiesModule() {
      _classCallCheck(this, PropertiesModule);
    };

    PropertiesModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_house_thread_house_thread_component__WEBPACK_IMPORTED_MODULE_4__["HouseThreadComponent"], _add_property_add_property_component__WEBPACK_IMPORTED_MODULE_6__["AddPropertyComponent"], _property_property_component__WEBPACK_IMPORTED_MODULE_5__["PropertyComponent"]],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forChild(routes), _shared_shared_module__WEBPACK_IMPORTED_MODULE_7__["SharedModule"]],
      providers: []
    })], PropertiesModule);
    /***/
  },

  /***/
  "./src/properties/property/property.component.css":
  /*!********************************************************!*\
    !*** ./src/properties/property/property.component.css ***!
    \********************************************************/

  /*! exports provided: default */

  /***/
  function srcPropertiesPropertyPropertyComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvcHJvcGVydGllcy9wcm9wZXJ0eS9wcm9wZXJ0eS5jb21wb25lbnQuY3NzIn0= */";
    /***/
  },

  /***/
  "./src/properties/property/property.component.ts":
  /*!*******************************************************!*\
    !*** ./src/properties/property/property.component.ts ***!
    \*******************************************************/

  /*! exports provided: PropertyComponent */

  /***/
  function srcPropertiesPropertyPropertyComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "PropertyComponent", function () {
      return PropertyComponent;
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


    var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
    /*! @ngrx/store */
    "./node_modules/@ngrx/store/__ivy_ngcc__/fesm2015/store.js");
    /* harmony import */


    var _applicationStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! ../../applicationStore */
    "./src/applicationStore/index.ts");

    var PropertyComponent =
    /*#__PURE__*/
    function () {
      function PropertyComponent(store) {
        _classCallCheck(this, PropertyComponent);

        this.store = store;
      }

      _createClass(PropertyComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          this.property$ = this.store.select(_applicationStore__WEBPACK_IMPORTED_MODULE_3__["PropertyThreadSelectors"].GetSelectedProperty);
        }
      }]);

      return PropertyComponent;
    }();

    PropertyComponent.ctorParameters = function () {
      return [{
        type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]
      }];
    };

    PropertyComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-property',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./property.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/properties/property/property.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./property.component.css */
      "./src/properties/property/property.component.css")).default]
    })], PropertyComponent);
    /***/
  },

  /***/
  "./src/shared/address/address.component.css":
  /*!**************************************************!*\
    !*** ./src/shared/address/address.component.css ***!
    \**************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedAddressAddressComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvc2hhcmVkL2FkZHJlc3MvYWRkcmVzcy5jb21wb25lbnQuY3NzIn0= */";
    /***/
  },

  /***/
  "./src/shared/address/address.component.ts":
  /*!*************************************************!*\
    !*** ./src/shared/address/address.component.ts ***!
    \*************************************************/

  /*! exports provided: AddressComponent */

  /***/
  function srcSharedAddressAddressComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/shared/genericFunctions.ts");
    /* harmony import */


    var src_common_models_address__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
    /*! src/common/models/address */
    "./src/common/models/address.ts");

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
          this.localValue = Object(src_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
        }
      }, {
        key: "writeValue",
        value: function writeValue(value) {
          if (value == null) {
            this.localValue = Object(src_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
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
            this.localValue = Object(src_common_models_address__WEBPACK_IMPORTED_MODULE_3__["NewAddress"])();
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
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/address/address.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_2__["CreateAccessor"])(AddressComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./address.component.css */
      "./src/shared/address/address.component.css")).default]
    })], AddressComponent);
    /***/
  },

  /***/
  "./src/shared/button/button.component.css":
  /*!************************************************!*\
    !*** ./src/shared/button/button.component.css ***!
    \************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedButtonButtonComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".dimondBtn {\r\n    padding: 0;\r\n    border: none;\r\n    width: 190px;\r\n    height: 0;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-bottom: 20px solid #49b4c9;\r\n    position: relative;\r\n    background-color: transparent;\r\n}\r\n\r\n.dimondBtn::before {\r\n    padding: 0;\r\n    background-color: transparent;\r\n    content: \" \";\r\n    top: 20px;\r\n    left: -40px;\r\n    position: absolute;\r\n    width: 190px;\r\n    border: none;\r\n    border-left: 40px solid transparent;\r\n    border-right: 40px solid transparent;\r\n    border-top: 20px solid #1594ad;\r\n}\r\n\r\n.dimondBtn:hover {\r\n    -webkit-filter: brightness(108%);\r\n            filter: brightness(108%);\r\n    cursor: pointer;\r\n}\r\n\r\n.dimondBtn span {\r\n    background-color: transparent;\r\n    margin: -2px auto auto 0;\r\n    font-size: 26px;\r\n    -webkit-transform: translate(-50%, 0);\r\n            transform: translate(-50%, 0);\r\n    position: absolute;\r\n    color: #eeeeee;\r\n    white-space: nowrap;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvYnV0dG9uL2J1dHRvbi5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksVUFBVTtJQUNWLFlBQVk7SUFDWixZQUFZO0lBQ1osU0FBUztJQUNULG1DQUFtQztJQUNuQyxvQ0FBb0M7SUFDcEMsaUNBQWlDO0lBQ2pDLGtCQUFrQjtJQUNsQiw2QkFBNkI7QUFDakM7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsNkJBQTZCO0lBQzdCLFlBQVk7SUFDWixTQUFTO0lBQ1QsV0FBVztJQUNYLGtCQUFrQjtJQUNsQixZQUFZO0lBQ1osWUFBWTtJQUNaLG1DQUFtQztJQUNuQyxvQ0FBb0M7SUFDcEMsOEJBQThCO0FBQ2xDOztBQUVBO0lBQ0ksZ0NBQXdCO1lBQXhCLHdCQUF3QjtJQUN4QixlQUFlO0FBQ25COztBQUVBO0lBQ0ksNkJBQTZCO0lBQzdCLHdCQUF3QjtJQUN4QixlQUFlO0lBQ2YscUNBQTZCO1lBQTdCLDZCQUE2QjtJQUM3QixrQkFBa0I7SUFDbEIsY0FBYztJQUNkLG1CQUFtQjtBQUN2QiIsImZpbGUiOiJzcmMvc2hhcmVkL2J1dHRvbi9idXR0b24uY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5kaW1vbmRCdG4ge1xyXG4gICAgcGFkZGluZzogMDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIHdpZHRoOiAxOTBweDtcclxuICAgIGhlaWdodDogMDtcclxuICAgIGJvcmRlci1sZWZ0OiA0MHB4IHNvbGlkIHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyLXJpZ2h0OiA0MHB4IHNvbGlkIHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMjBweCBzb2xpZCAjNDliNGM5O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG46OmJlZm9yZSB7XHJcbiAgICBwYWRkaW5nOiAwO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICBjb250ZW50OiBcIiBcIjtcclxuICAgIHRvcDogMjBweDtcclxuICAgIGxlZnQ6IC00MHB4O1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgd2lkdGg6IDE5MHB4O1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgYm9yZGVyLWxlZnQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItcmlnaHQ6IDQwcHggc29saWQgdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXItdG9wOiAyMHB4IHNvbGlkICMxNTk0YWQ7XHJcbn1cclxuXHJcbi5kaW1vbmRCdG46aG92ZXIge1xyXG4gICAgZmlsdGVyOiBicmlnaHRuZXNzKDEwOCUpO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG59XHJcblxyXG4uZGltb25kQnRuIHNwYW4ge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICBtYXJnaW46IC0ycHggYXV0byBhdXRvIDA7XHJcbiAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAwKTtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGNvbG9yOiAjZWVlZWVlO1xyXG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/shared/button/button.component.ts":
  /*!***********************************************!*\
    !*** ./src/shared/button/button.component.ts ***!
    \***********************************************/

  /*! exports provided: ButtonComponent */

  /***/
  function srcSharedButtonButtonComponentTs(module, __webpack_exports__, __webpack_require__) {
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
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/button/button.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./button.component.css */
      "./src/shared/button/button.component.css")).default]
    })], ButtonComponent);
    /***/
  },

  /***/
  "./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.css":
  /*!**********************************************************************************!*\
    !*** ./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.css ***!
    \**********************************************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedFullscreenImageViewerFullscreenImageViewerComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".fullscreenContainer {\r\n    background: rgb(43, 41, 83);\r\n    background: radial-gradient( circle, rgba(31, 38, 51, 1) 0%, rgba(31, 38, 51, 0.9) 60%, rgba(31, 38, 51, 0.8) 100%);\r\n    position: fixed;\r\n    top: 0;\r\n    right: 0;\r\n    width: 100vw;\r\n    height: 100vh;\r\n    z-index: 200;\r\n    opacity: 0;\r\n    -webkit-transition: opacity 0.5s;\r\n    transition: opacity 0.5s;\r\n}\r\n\r\n.fullscreenContainer.open {\r\n    opacity: 1;\r\n}\r\n\r\n.imageSelector {\r\n    position: absolute;\r\n    width: 100%;\r\n    height: 20%;\r\n    background-color: rgba(37, 37, 37, 0.8);\r\n    bottom: 0;\r\n    min-height: 135px;\r\n}\r\n\r\n.imageSelectorContainer {\r\n    left: -10000vw;\r\n    position: absolute;\r\n    height: 100%;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: horizontal;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: row;\r\n    flex-wrap: nowrap;\r\n    -webkit-box-pack: start;\r\n            justify-content: flex-start;\r\n    align-content: stretch;\r\n    -webkit-box-align: center;\r\n            align-items: center;\r\n}\r\n\r\n.imageSelector img {\r\n    height: 60%;\r\n    width: 20vh;\r\n    -o-object-fit: cover;\r\n       object-fit: cover;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    align-self: auto;\r\n    margin-left: 25px;\r\n    -webkit-transition: height 1s;\r\n    transition: height 1s;\r\n}\r\n\r\n.imageSelector img.selected {\r\n    height: 85%;\r\n}\r\n\r\n.mainImage {\r\n    width: 100vw;\r\n    height: 80vh;\r\n    max-height: calc(100vh - 135px);\r\n    -o-object-fit: contain;\r\n       object-fit: contain;\r\n}\r\n\r\n.padder {\r\n    -webkit-transition: width 1s;\r\n    transition: width 1s;\r\n}\r\n\r\n.exit {\r\n    position: absolute;\r\n    color: white;\r\n    right: 35px;\r\n    top: 20px;\r\n    font-size: 36px;\r\n    stroke: #000000;\r\n    stroke-width: 10px;\r\n    cursor: pointer;\r\n}\r\n\r\n.indexer {\r\n    position: absolute;\r\n    color: #fff;\r\n    ;\r\n    top: 4px;\r\n    left: 20px;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvZnVsbHNjcmVlbi1pbWFnZS12aWV3ZXIvZnVsbHNjcmVlbi1pbWFnZS12aWV3ZXIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLDJCQUEyQjtJQUMzQixtSEFBbUg7SUFDbkgsZUFBZTtJQUNmLE1BQU07SUFDTixRQUFRO0lBQ1IsWUFBWTtJQUNaLGFBQWE7SUFDYixZQUFZO0lBQ1osVUFBVTtJQUNWLGdDQUF3QjtJQUF4Qix3QkFBd0I7QUFDNUI7O0FBRUE7SUFDSSxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsV0FBVztJQUNYLFdBQVc7SUFDWCx1Q0FBdUM7SUFDdkMsU0FBUztJQUNULGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLGNBQWM7SUFDZCxrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLG9CQUFhO0lBQWIsYUFBYTtJQUNiLDhCQUFtQjtJQUFuQiw2QkFBbUI7WUFBbkIsbUJBQW1CO0lBQ25CLGlCQUFpQjtJQUNqQix1QkFBMkI7WUFBM0IsMkJBQTJCO0lBQzNCLHNCQUFzQjtJQUN0Qix5QkFBbUI7WUFBbkIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7SUFDWCxvQkFBaUI7T0FBakIsaUJBQWlCO0lBQ2pCLG1CQUFjO1lBQWQsY0FBYztJQUNkLGdCQUFnQjtJQUNoQixpQkFBaUI7SUFDakIsNkJBQXFCO0lBQXJCLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFlBQVk7SUFDWixZQUFZO0lBQ1osK0JBQStCO0lBQy9CLHNCQUFtQjtPQUFuQixtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSw0QkFBb0I7SUFBcEIsb0JBQW9CO0FBQ3hCOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFlBQVk7SUFDWixXQUFXO0lBQ1gsU0FBUztJQUNULGVBQWU7SUFDZixlQUFlO0lBQ2Ysa0JBQWtCO0lBQ2xCLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsV0FBVzs7SUFFWCxRQUFRO0lBQ1IsVUFBVTtBQUNkIiwiZmlsZSI6InNyYy9zaGFyZWQvZnVsbHNjcmVlbi1pbWFnZS12aWV3ZXIvZnVsbHNjcmVlbi1pbWFnZS12aWV3ZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5mdWxsc2NyZWVuQ29udGFpbmVyIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYig0MywgNDEsIDgzKTtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudCggY2lyY2xlLCByZ2JhKDMxLCAzOCwgNTEsIDEpIDAlLCByZ2JhKDMxLCAzOCwgNTEsIDAuOSkgNjAlLCByZ2JhKDMxLCAzOCwgNTEsIDAuOCkgMTAwJSk7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB0b3A6IDA7XHJcbiAgICByaWdodDogMDtcclxuICAgIHdpZHRoOiAxMDB2dztcclxuICAgIGhlaWdodDogMTAwdmg7XHJcbiAgICB6LWluZGV4OiAyMDA7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjVzO1xyXG59XHJcblxyXG4uZnVsbHNjcmVlbkNvbnRhaW5lci5vcGVuIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbn1cclxuXHJcbi5pbWFnZVNlbGVjdG9yIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAyMCU7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM3LCAzNywgMzcsIDAuOCk7XHJcbiAgICBib3R0b206IDA7XHJcbiAgICBtaW4taGVpZ2h0OiAxMzVweDtcclxufVxyXG5cclxuLmltYWdlU2VsZWN0b3JDb250YWluZXIge1xyXG4gICAgbGVmdDogLTEwMDAwdnc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IHJvdztcclxuICAgIGZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0O1xyXG4gICAgYWxpZ24tY29udGVudDogc3RyZXRjaDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbn1cclxuXHJcbi5pbWFnZVNlbGVjdG9yIGltZyB7XHJcbiAgICBoZWlnaHQ6IDYwJTtcclxuICAgIHdpZHRoOiAyMHZoO1xyXG4gICAgb2JqZWN0LWZpdDogY292ZXI7XHJcbiAgICBmbGV4OiAwIDEgYXV0bztcclxuICAgIGFsaWduLXNlbGY6IGF1dG87XHJcbiAgICBtYXJnaW4tbGVmdDogMjVweDtcclxuICAgIHRyYW5zaXRpb246IGhlaWdodCAxcztcclxufVxyXG5cclxuLmltYWdlU2VsZWN0b3IgaW1nLnNlbGVjdGVkIHtcclxuICAgIGhlaWdodDogODUlO1xyXG59XHJcblxyXG4ubWFpbkltYWdlIHtcclxuICAgIHdpZHRoOiAxMDB2dztcclxuICAgIGhlaWdodDogODB2aDtcclxuICAgIG1heC1oZWlnaHQ6IGNhbGMoMTAwdmggLSAxMzVweCk7XHJcbiAgICBvYmplY3QtZml0OiBjb250YWluO1xyXG59XHJcblxyXG4ucGFkZGVyIHtcclxuICAgIHRyYW5zaXRpb246IHdpZHRoIDFzO1xyXG59XHJcblxyXG4uZXhpdCB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICByaWdodDogMzVweDtcclxuICAgIHRvcDogMjBweDtcclxuICAgIGZvbnQtc2l6ZTogMzZweDtcclxuICAgIHN0cm9rZTogIzAwMDAwMDtcclxuICAgIHN0cm9rZS13aWR0aDogMTBweDtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxufVxyXG5cclxuLmluZGV4ZXIge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgY29sb3I6ICNmZmY7XHJcbiAgICA7XHJcbiAgICB0b3A6IDRweDtcclxuICAgIGxlZnQ6IDIwcHg7XHJcbn0iXX0= */";
    /***/
  },

  /***/
  "./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.ts":
  /*!*********************************************************************************!*\
    !*** ./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.ts ***!
    \*********************************************************************************/

  /*! exports provided: FullscreenImageViewerComponent */

  /***/
  function srcSharedFullscreenImageViewerFullscreenImageViewerComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "FullscreenImageViewerComponent", function () {
      return FullscreenImageViewerComponent;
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

    var FullscreenImageViewerComponent =
    /*#__PURE__*/
    function () {
      function FullscreenImageViewerComponent() {
        var _this7 = this;

        _classCallCheck(this, FullscreenImageViewerComponent);

        this.selectedIndex = 0;
        this.isOpen = false;
        this.isVisible = false;
        this.faTimes = _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__["faTimes"];

        this.selectImage = function (index) {
          return _this7.selectedIndex = index;
        };

        this.open = function () {
          _this7.isOpen = true;
          setTimeout(function () {
            return _this7.isVisible = true;
          }, 1);
        };

        this.close = function () {
          _this7.isVisible = false;
          setTimeout(function () {
            return _this7.isOpen = false;
          }, 500);
        };

        this.handleKeyboardEvent = function () {
          return _this7.close();
        };
      }

      _createClass(FullscreenImageViewerComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return FullscreenImageViewerComponent;
    }();

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], FullscreenImageViewerComponent.prototype, "images", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], FullscreenImageViewerComponent.prototype, "propertyID", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], FullscreenImageViewerComponent.prototype, "selectedIndex", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostListener"])('document:keydown.escape', ['$event'])], FullscreenImageViewerComponent.prototype, "handleKeyboardEvent", void 0);
    FullscreenImageViewerComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-fullscreen-image-viewer',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./fullscreen-image-viewer.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./fullscreen-image-viewer.component.css */
      "./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.css")).default]
    })], FullscreenImageViewerComponent);
    /***/
  },

  /***/
  "./src/shared/genericFunctions.ts":
  /*!****************************************!*\
    !*** ./src/shared/genericFunctions.ts ***!
    \****************************************/

  /*! exports provided: CreateAccessor, noop */

  /***/
  function srcSharedGenericFunctionsTs(module, __webpack_exports__, __webpack_require__) {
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
  "./src/shared/image-uploader/image-uploader.component.css":
  /*!****************************************************************!*\
    !*** ./src/shared/image-uploader/image-uploader.component.css ***!
    \****************************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedImageUploaderImageUploaderComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "#imageFileInput {\r\n    display: none;\r\n}\r\n\r\n#addImage {\r\n    position: absolute;\r\n    font-size: 50px;\r\n    color: #006a80;\r\n    cursor: pointer;\r\n    left: 20px;\r\n    stroke: #fff;\r\n    stroke-width: 5px;\r\n    display: none;\r\n}\r\n\r\n#addImage:only-child {\r\n    display: block;\r\n}\r\n\r\n#imageWrapper:hover>#addImage {\r\n    display: block;\r\n}\r\n\r\n#addImage:hover {\r\n    color: #0185a0;\r\n}\r\n\r\n#imageWrapper {\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: horizontal;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: row;\r\n    flex-wrap: nowrap;\r\n    -webkit-box-pack: start;\r\n            justify-content: flex-start;\r\n    align-content: space-between;\r\n    -webkit-box-align: start;\r\n            align-items: flex-start;\r\n    overflow-x: auto;\r\n    overflow-y: hidden;\r\n    position: relative;\r\n    min-height: 60px;\r\n}\r\n\r\n.imageContainer {\r\n    -webkit-box-ordinal-group: 1;\r\n            order: 0;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    -webkit-align-self: auto;\r\n    align-self: auto;\r\n    max-height: 160px;\r\n    width: auto;\r\n    position: relative;\r\n}\r\n\r\n.image {\r\n    max-height: 160px;\r\n    width: auto;\r\n}\r\n\r\n.removeImage {\r\n    position: absolute;\r\n    right: 3px;\r\n    top: 3px;\r\n    display: none;\r\n}\r\n\r\n.imageContainer:hover>.removeImage {\r\n    display: block;\r\n}\r\n\r\n.removeImage {\r\n    font-size: 30px;\r\n    color: rgb(246, 63, 87);\r\n    stroke: #000000;\r\n    stroke-width: 10px;\r\n}\r\n\r\n.removeImage:hover {\r\n    color: rgb(228, 15, 43);\r\n    cursor: pointer;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvaW1hZ2UtdXBsb2FkZXIvaW1hZ2UtdXBsb2FkZXIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGFBQWE7QUFDakI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsZUFBZTtJQUNmLGNBQWM7SUFDZCxlQUFlO0lBQ2YsVUFBVTtJQUNWLFlBQVk7SUFDWixpQkFBaUI7SUFDakIsYUFBYTtBQUNqQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksY0FBYztBQUNsQjs7QUFFQTtJQUdJLG9CQUFhO0lBQWIsYUFBYTtJQUdiLDhCQUFtQjtJQUFuQiw2QkFBbUI7WUFBbkIsbUJBQW1CO0lBR25CLGlCQUFpQjtJQUdqQix1QkFBMkI7WUFBM0IsMkJBQTJCO0lBRzNCLDRCQUE0QjtJQUc1Qix3QkFBdUI7WUFBdkIsdUJBQXVCO0lBQ3ZCLGdCQUFnQjtJQUNoQixrQkFBa0I7SUFDbEIsa0JBQWtCO0lBQ2xCLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUdJLDRCQUFRO1lBQVIsUUFBUTtJQUdSLG1CQUFjO1lBQWQsY0FBYztJQUNkLHdCQUF3QjtJQUV4QixnQkFBZ0I7SUFDaEIsaUJBQWlCO0lBQ2pCLFdBQVc7SUFDWCxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxpQkFBaUI7SUFDakIsV0FBVztBQUNmOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFVBQVU7SUFDVixRQUFRO0lBQ1IsYUFBYTtBQUNqQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxlQUFlO0lBQ2YsdUJBQXVCO0lBQ3ZCLGVBQWU7SUFDZixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSx1QkFBdUI7SUFDdkIsZUFBZTtBQUNuQiIsImZpbGUiOiJzcmMvc2hhcmVkL2ltYWdlLXVwbG9hZGVyL2ltYWdlLXVwbG9hZGVyLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIjaW1hZ2VGaWxlSW5wdXQge1xyXG4gICAgZGlzcGxheTogbm9uZTtcclxufVxyXG5cclxuI2FkZEltYWdlIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGZvbnQtc2l6ZTogNTBweDtcclxuICAgIGNvbG9yOiAjMDA2YTgwO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgbGVmdDogMjBweDtcclxuICAgIHN0cm9rZTogI2ZmZjtcclxuICAgIHN0cm9rZS13aWR0aDogNXB4O1xyXG4gICAgZGlzcGxheTogbm9uZTtcclxufVxyXG5cclxuI2FkZEltYWdlOm9ubHktY2hpbGQge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbn1cclxuXHJcbiNpbWFnZVdyYXBwZXI6aG92ZXI+I2FkZEltYWdlIHtcclxuICAgIGRpc3BsYXk6IGJsb2NrO1xyXG59XHJcblxyXG4jYWRkSW1hZ2U6aG92ZXIge1xyXG4gICAgY29sb3I6ICMwMTg1YTA7XHJcbn1cclxuXHJcbiNpbWFnZVdyYXBwZXIge1xyXG4gICAgZGlzcGxheTogLW1zLWZsZXhib3g7XHJcbiAgICBkaXNwbGF5OiAtd2Via2l0LWZsZXg7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgLXdlYmtpdC1mbGV4LWRpcmVjdGlvbjogcm93O1xyXG4gICAgLW1zLWZsZXgtZGlyZWN0aW9uOiByb3c7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xyXG4gICAgLXdlYmtpdC1mbGV4LXdyYXA6IG5vd3JhcDtcclxuICAgIC1tcy1mbGV4LXdyYXA6IG5vd3JhcDtcclxuICAgIGZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAgLXdlYmtpdC1qdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtc3RhcnQ7XHJcbiAgICAtbXMtZmxleC1wYWNrOiBzdGFydDtcclxuICAgIGp1c3RpZnktY29udGVudDogZmxleC1zdGFydDtcclxuICAgIC13ZWJraXQtYWxpZ24tY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIC1tcy1mbGV4LWxpbmUtcGFjazoganVzdGlmeTtcclxuICAgIGFsaWduLWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgICAtd2Via2l0LWFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xyXG4gICAgLW1zLWZsZXgtYWxpZ246IHN0YXJ0O1xyXG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgICBvdmVyZmxvdy14OiBhdXRvO1xyXG4gICAgb3ZlcmZsb3cteTogaGlkZGVuO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgbWluLWhlaWdodDogNjBweDtcclxufVxyXG5cclxuLmltYWdlQ29udGFpbmVyIHtcclxuICAgIC13ZWJraXQtb3JkZXI6IDA7XHJcbiAgICAtbXMtZmxleC1vcmRlcjogMDtcclxuICAgIG9yZGVyOiAwO1xyXG4gICAgLXdlYmtpdC1mbGV4OiAwIDEgYXV0bztcclxuICAgIC1tcy1mbGV4OiAwIDEgYXV0bztcclxuICAgIGZsZXg6IDAgMSBhdXRvO1xyXG4gICAgLXdlYmtpdC1hbGlnbi1zZWxmOiBhdXRvO1xyXG4gICAgLW1zLWZsZXgtaXRlbS1hbGlnbjogYXV0bztcclxuICAgIGFsaWduLXNlbGY6IGF1dG87XHJcbiAgICBtYXgtaGVpZ2h0OiAxNjBweDtcclxuICAgIHdpZHRoOiBhdXRvO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG59XHJcblxyXG4uaW1hZ2Uge1xyXG4gICAgbWF4LWhlaWdodDogMTYwcHg7XHJcbiAgICB3aWR0aDogYXV0bztcclxufVxyXG5cclxuLnJlbW92ZUltYWdlIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHJpZ2h0OiAzcHg7XHJcbiAgICB0b3A6IDNweDtcclxuICAgIGRpc3BsYXk6IG5vbmU7XHJcbn1cclxuXHJcbi5pbWFnZUNvbnRhaW5lcjpob3Zlcj4ucmVtb3ZlSW1hZ2Uge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbn1cclxuXHJcbi5yZW1vdmVJbWFnZSB7XHJcbiAgICBmb250LXNpemU6IDMwcHg7XHJcbiAgICBjb2xvcjogcmdiKDI0NiwgNjMsIDg3KTtcclxuICAgIHN0cm9rZTogIzAwMDAwMDtcclxuICAgIHN0cm9rZS13aWR0aDogMTBweDtcclxufVxyXG5cclxuLnJlbW92ZUltYWdlOmhvdmVyIHtcclxuICAgIGNvbG9yOiByZ2IoMjI4LCAxNSwgNDMpO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG59Il19 */";
    /***/
  },

  /***/
  "./src/shared/image-uploader/image-uploader.component.ts":
  /*!***************************************************************!*\
    !*** ./src/shared/image-uploader/image-uploader.component.ts ***!
    \***************************************************************/

  /*! exports provided: ImageUploaderComponent */

  /***/
  function srcSharedImageUploaderImageUploaderComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/shared/genericFunctions.ts");

    var ImageUploaderComponent_1;

    var ImageUploaderComponent = ImageUploaderComponent_1 =
    /*#__PURE__*/
    function () {
      function ImageUploaderComponent(elementRef) {
        var _this8 = this;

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
                _this8.images.push(readerEvent.target.result);
              };

              reader.readAsDataURL(fileInput.files[i]);

              _this8.localValue.push(fileInput.files[i]);
            }
          }
        };

        this.removeImage = function (index) {
          _this8.images.splice(index, 1);

          _this8.localValue.splice(index, 1);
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
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/image-uploader/image-uploader.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_4__["CreateAccessor"])(ImageUploaderComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./image-uploader.component.css */
      "./src/shared/image-uploader/image-uploader.component.css")).default]
    })], ImageUploaderComponent);
    /***/
  },

  /***/
  "./src/shared/image-viewer/image-viewer.component.css":
  /*!************************************************************!*\
    !*** ./src/shared/image-viewer/image-viewer.component.css ***!
    \************************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedImageViewerImageViewerComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".mainImageContainer {\r\n    height: 100%;\r\n    width: calc(67.5% - 2px);\r\n    position: relative;\r\n    float: left;\r\n}\r\n\r\n.mainImage {\r\n    height: 259px;\r\n    width: 100%;\r\n    -o-object-position: center;\r\n       object-position: center;\r\n    -o-object-fit: cover;\r\n       object-fit: cover;\r\n}\r\n\r\n.fullScreen {\r\n    position: absolute;\r\n    color: #fff;\r\n    right: 15px;\r\n    top: 10px;\r\n    font-size: 26px;\r\n    opacity: 0;\r\n    -webkit-transition: opacity 0.2s ease-in-out;\r\n    transition: opacity 0.2s ease-in-out;\r\n    cursor: pointer;\r\n}\r\n\r\n.mainImageContainer:hover .fullScreen {\r\n    opacity: 1;\r\n}\r\n\r\n.nextImages {\r\n    width: 32.5%;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-box-orient: vertical;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: column;\r\n    flex-wrap: nowrap;\r\n    overflow: hidden;\r\n    float: right;\r\n}\r\n\r\n.nextImages img {\r\n    height: 85px;\r\n    -o-object-fit: cover;\r\n       object-fit: cover;\r\n}\r\n\r\n.nextImages img:not(:last-child) {\r\n    margin-bottom: 2px;\r\n}\r\n\r\n.imageContainer {\r\n    position: relative;\r\n    width: 100%;\r\n}\r\n\r\n.changeImage {\r\n    width: 45px;\r\n    height: 259px;\r\n    position: absolute;\r\n    text-align: center;\r\n    -webkit-box-orient: vertical;\r\n    -webkit-box-direction: normal;\r\n            flex-direction: column;\r\n    -webkit-box-pack: center;\r\n            justify-content: center;\r\n    opacity: 0;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    -webkit-transition: opacity 0.2s ease-in-out;\r\n    transition: opacity 0.2s ease-in-out;\r\n    cursor: pointer;\r\n    bottom: 0;\r\n}\r\n\r\n.previousImage {\r\n    background-image: -webkit-gradient(linear, right top, left top, from(transparent), to(rgb(0, 48, 84, 0.8)));\r\n    background-image: linear-gradient(to left, transparent, rgb(0, 48, 84, 0.8));\r\n}\r\n\r\n.nextImage {\r\n    background-image: -webkit-gradient(linear, left top, right top, from(transparent), to(rgb(0, 48, 84, 0.8)));\r\n    background-image: linear-gradient(to right, transparent, rgb(0, 48, 84, 0.8));\r\n    right: 0;\r\n}\r\n\r\n.changeImage:hover {\r\n    opacity: 1;\r\n}\r\n\r\n.changeImage fa-icon {\r\n    color: white;\r\n}\r\n\r\n.nextImage fa-icon {\r\n    margin-left: 20px;\r\n}\r\n\r\n.previousImage fa-icon {\r\n    margin-right: 20px;\r\n}\r\n\r\n@media (max-width: 970px) {\r\n    .nextImages {\r\n        -webkit-box-orient: horizontal;\r\n        -webkit-box-direction: normal;\r\n                flex-direction: row;\r\n        width: 100%;\r\n        height: 200px;\r\n        position: relative;\r\n        height: 85px;\r\n        float: none;\r\n    }\r\n    .nextImages img {\r\n        width: calc(50% - 1px);\r\n        margin-right: 2px;\r\n        margin-bottom: 0;\r\n    }\r\n    .mainImageContainer {\r\n        height: calc(100% - 87px);\r\n        width: 100%;\r\n        float: none;\r\n        margin-bottom: 2px;\r\n    }\r\n    .changeImage {\r\n        height: 85px;\r\n    }\r\n}\r\n\r\n@media (max-width: 740px) {\r\n    .nextImages img {\r\n        width: calc(33.33% - 1.33px);\r\n    }\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvaW1hZ2Utdmlld2VyL2ltYWdlLXZpZXdlci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksWUFBWTtJQUNaLHdCQUF3QjtJQUN4QixrQkFBa0I7SUFDbEIsV0FBVztBQUNmOztBQUVBO0lBQ0ksYUFBYTtJQUNiLFdBQVc7SUFDWCwwQkFBdUI7T0FBdkIsdUJBQXVCO0lBQ3ZCLG9CQUFpQjtPQUFqQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsV0FBVztJQUNYLFdBQVc7SUFDWCxTQUFTO0lBQ1QsZUFBZTtJQUNmLFVBQVU7SUFDViw0Q0FBb0M7SUFBcEMsb0NBQW9DO0lBQ3BDLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxVQUFVO0FBQ2Q7O0FBRUE7SUFDSSxZQUFZO0lBQ1osb0JBQWE7SUFBYixhQUFhO0lBQ2IsNEJBQXNCO0lBQXRCLDZCQUFzQjtZQUF0QixzQkFBc0I7SUFDdEIsaUJBQWlCO0lBQ2pCLGdCQUFnQjtJQUNoQixZQUFZO0FBQ2hCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLG9CQUFpQjtPQUFqQixpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsV0FBVztBQUNmOztBQUVBO0lBQ0ksV0FBVztJQUNYLGFBQWE7SUFDYixrQkFBa0I7SUFDbEIsa0JBQWtCO0lBQ2xCLDRCQUFzQjtJQUF0Qiw2QkFBc0I7WUFBdEIsc0JBQXNCO0lBQ3RCLHdCQUF1QjtZQUF2Qix1QkFBdUI7SUFDdkIsVUFBVTtJQUNWLG9CQUFhO0lBQWIsYUFBYTtJQUNiLDRDQUFvQztJQUFwQyxvQ0FBb0M7SUFDcEMsZUFBZTtJQUNmLFNBQVM7QUFDYjs7QUFFQTtJQUNJLDJHQUE0RTtJQUE1RSw0RUFBNEU7QUFDaEY7O0FBRUE7SUFDSSwyR0FBNkU7SUFBN0UsNkVBQTZFO0lBQzdFLFFBQVE7QUFDWjs7QUFFQTtJQUNJLFVBQVU7QUFDZDs7QUFFQTtJQUNJLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxpQkFBaUI7QUFDckI7O0FBRUE7SUFDSSxrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSTtRQUNJLDhCQUFtQjtRQUFuQiw2QkFBbUI7Z0JBQW5CLG1CQUFtQjtRQUNuQixXQUFXO1FBQ1gsYUFBYTtRQUNiLGtCQUFrQjtRQUNsQixZQUFZO1FBQ1osV0FBVztJQUNmO0lBQ0E7UUFDSSxzQkFBc0I7UUFDdEIsaUJBQWlCO1FBQ2pCLGdCQUFnQjtJQUNwQjtJQUNBO1FBQ0kseUJBQXlCO1FBQ3pCLFdBQVc7UUFDWCxXQUFXO1FBQ1gsa0JBQWtCO0lBQ3RCO0lBQ0E7UUFDSSxZQUFZO0lBQ2hCO0FBQ0o7O0FBRUE7SUFDSTtRQUNJLDRCQUE0QjtJQUNoQztBQUNKIiwiZmlsZSI6InNyYy9zaGFyZWQvaW1hZ2Utdmlld2VyL2ltYWdlLXZpZXdlci5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLm1haW5JbWFnZUNvbnRhaW5lciB7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICB3aWR0aDogY2FsYyg2Ny41JSAtIDJweCk7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBmbG9hdDogbGVmdDtcclxufVxyXG5cclxuLm1haW5JbWFnZSB7XHJcbiAgICBoZWlnaHQ6IDI1OXB4O1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBvYmplY3QtcG9zaXRpb246IGNlbnRlcjtcclxuICAgIG9iamVjdC1maXQ6IGNvdmVyO1xyXG59XHJcblxyXG4uZnVsbFNjcmVlbiB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIHJpZ2h0OiAxNXB4O1xyXG4gICAgdG9wOiAxMHB4O1xyXG4gICAgZm9udC1zaXplOiAyNnB4O1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC4ycyBlYXNlLWluLW91dDtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxufVxyXG5cclxuLm1haW5JbWFnZUNvbnRhaW5lcjpob3ZlciAuZnVsbFNjcmVlbiB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG59XHJcblxyXG4ubmV4dEltYWdlcyB7XHJcbiAgICB3aWR0aDogMzIuNSU7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICAgIGZsb2F0OiByaWdodDtcclxufVxyXG5cclxuLm5leHRJbWFnZXMgaW1nIHtcclxuICAgIGhlaWdodDogODVweDtcclxuICAgIG9iamVjdC1maXQ6IGNvdmVyO1xyXG59XHJcblxyXG4ubmV4dEltYWdlcyBpbWc6bm90KDpsYXN0LWNoaWxkKSB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAycHg7XHJcbn1cclxuXHJcbi5pbWFnZUNvbnRhaW5lciB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmNoYW5nZUltYWdlIHtcclxuICAgIHdpZHRoOiA0NXB4O1xyXG4gICAgaGVpZ2h0OiAyNTlweDtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjJzIGVhc2UtaW4tb3V0O1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgYm90dG9tOiAwO1xyXG59XHJcblxyXG4ucHJldmlvdXNJbWFnZSB7XHJcbiAgICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQodG8gbGVmdCwgdHJhbnNwYXJlbnQsIHJnYigwLCA0OCwgODQsIDAuOCkpO1xyXG59XHJcblxyXG4ubmV4dEltYWdlIHtcclxuICAgIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgdHJhbnNwYXJlbnQsIHJnYigwLCA0OCwgODQsIDAuOCkpO1xyXG4gICAgcmlnaHQ6IDA7XHJcbn1cclxuXHJcbi5jaGFuZ2VJbWFnZTpob3ZlciB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG59XHJcblxyXG4uY2hhbmdlSW1hZ2UgZmEtaWNvbiB7XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbn1cclxuXHJcbi5uZXh0SW1hZ2UgZmEtaWNvbiB7XHJcbiAgICBtYXJnaW4tbGVmdDogMjBweDtcclxufVxyXG5cclxuLnByZXZpb3VzSW1hZ2UgZmEtaWNvbiB7XHJcbiAgICBtYXJnaW4tcmlnaHQ6IDIwcHg7XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA5NzBweCkge1xyXG4gICAgLm5leHRJbWFnZXMge1xyXG4gICAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgaGVpZ2h0OiAyMDBweDtcclxuICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICAgICAgaGVpZ2h0OiA4NXB4O1xyXG4gICAgICAgIGZsb2F0OiBub25lO1xyXG4gICAgfVxyXG4gICAgLm5leHRJbWFnZXMgaW1nIHtcclxuICAgICAgICB3aWR0aDogY2FsYyg1MCUgLSAxcHgpO1xyXG4gICAgICAgIG1hcmdpbi1yaWdodDogMnB4O1xyXG4gICAgICAgIG1hcmdpbi1ib3R0b206IDA7XHJcbiAgICB9XHJcbiAgICAubWFpbkltYWdlQ29udGFpbmVyIHtcclxuICAgICAgICBoZWlnaHQ6IGNhbGMoMTAwJSAtIDg3cHgpO1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICAgIGZsb2F0OiBub25lO1xyXG4gICAgICAgIG1hcmdpbi1ib3R0b206IDJweDtcclxuICAgIH1cclxuICAgIC5jaGFuZ2VJbWFnZSB7XHJcbiAgICAgICAgaGVpZ2h0OiA4NXB4O1xyXG4gICAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDogNzQwcHgpIHtcclxuICAgIC5uZXh0SW1hZ2VzIGltZyB7XHJcbiAgICAgICAgd2lkdGg6IGNhbGMoMzMuMzMlIC0gMS4zM3B4KTtcclxuICAgIH1cclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/shared/image-viewer/image-viewer.component.ts":
  /*!***********************************************************!*\
    !*** ./src/shared/image-viewer/image-viewer.component.ts ***!
    \***********************************************************/

  /*! exports provided: ImageViewerComponent */

  /***/
  function srcSharedImageViewerImageViewerComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "ImageViewerComponent", function () {
      return ImageViewerComponent;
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

    var ImageViewerComponent =
    /*#__PURE__*/
    function () {
      function ImageViewerComponent() {
        var _this9 = this;

        _classCallCheck(this, ImageViewerComponent);

        this.viewer = null;
        this.currentImageIndex = 0;
        this.nextImageIndexs = [1, 2, 3];
        this.faChevronRight = _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__["faChevronRight"];
        this.faChevronLeft = _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__["faChevronLeft"];
        this.faExpandArrowsAlt = _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__["faExpandArrowsAlt"];

        this.selectImage = function (index) {
          _this9.currentImageIndex = index;
          _this9.nextImageIndexs.length = 0;

          for (var i = 0; i < 3; i++) {
            index = _this9.nextImage(index);

            _this9.nextImageIndexs.push(index);
          }
        };

        this.goToNextImage = function () {
          return _this9.selectImage(_this9.nextImage(_this9.currentImageIndex));
        };

        this.goToPreviousImage = function () {
          return _this9.selectImage(_this9.currentImageIndex === 0 ? _this9.images.length - 1 : _this9.currentImageIndex - 1);
        };

        this.nextImage = function (index) {
          return _this9.images[index + 1] === undefined ? 0 : index + 1;
        };
      }

      _createClass(ImageViewerComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return ImageViewerComponent;
    }();

    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], ImageViewerComponent.prototype, "images", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()], ImageViewerComponent.prototype, "propertyID", void 0);
    ImageViewerComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-image-viewer',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./image-viewer.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/image-viewer/image-viewer.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./image-viewer.component.css */
      "./src/shared/image-viewer/image-viewer.component.css")).default]
    })], ImageViewerComponent);
    /***/
  },

  /***/
  "./src/shared/input/input.component.css":
  /*!**********************************************!*\
    !*** ./src/shared/input/input.component.css ***!
    \**********************************************/

  /*! exports provided: default */

  /***/
  function srcSharedInputInputComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".inputGroup {\r\n    width: 100%;\r\n    flex-wrap: nowrap;\r\n    display: -webkit-box;\r\n    display: flex;\r\n    position: relative;\r\n    margin-top: 12px;\r\n    margin-bottom: 12px;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin {\r\n    padding: 2px 10px 1px 0;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    color: #006a80;\r\n    border-right: 1px solid #1594ad;\r\n    border-bottom: 1px solid #1594ad;\r\n    float: left;\r\n    -webkit-box-flex: 0;\r\n            flex: 0 1 auto;\r\n    white-space: nowrap;\r\n}\r\n\r\n.inputGroup>.inputGroupBegin>span {\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n}\r\n\r\n.inputGroup>.inputGroupContent {\r\n    margin-left: 5px;\r\n    -webkit-transform: skewX(-30deg);\r\n            transform: skewX(-30deg);\r\n    display: -webkit-box;\r\n    display: flex;\r\n    border-top: 1px solid #1594ad;\r\n    border-left: 1px solid #1594ad;\r\n    width: 100%;\r\n    -webkit-box-flex: 1;\r\n            flex: 1 1 auto;\r\n}\r\n\r\n.inputGroup>.inputGroupContent>.inputGroupText {\r\n    color: #006a80;\r\n    margin: 3px 15px;\r\n    margin-bottom: 0px;\r\n    padding: 0;\r\n    border: none;\r\n    background-color: transparent;\r\n    -webkit-transform: skewX(30deg);\r\n            transform: skewX(30deg);\r\n    width: 100%;\r\n}\r\n\r\n.inputGroup .inputGroupText:focus {\r\n    outline: none;\r\n    border-bottom: 1px solid #1594ad !important;\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvaW5wdXQvaW5wdXQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLFdBQVc7SUFDWCxpQkFBaUI7SUFDakIsb0JBQWE7SUFBYixhQUFhO0lBQ2Isa0JBQWtCO0lBQ2xCLGdCQUFnQjtJQUNoQixtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSx1QkFBdUI7SUFDdkIsZ0NBQXdCO1lBQXhCLHdCQUF3QjtJQUN4QixvQkFBYTtJQUFiLGFBQWE7SUFDYixjQUFjO0lBQ2QsK0JBQStCO0lBQy9CLGdDQUFnQztJQUNoQyxXQUFXO0lBQ1gsbUJBQWM7WUFBZCxjQUFjO0lBQ2QsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksK0JBQXVCO1lBQXZCLHVCQUF1QjtBQUMzQjs7QUFFQTtJQUNJLGdCQUFnQjtJQUNoQixnQ0FBd0I7WUFBeEIsd0JBQXdCO0lBQ3hCLG9CQUFhO0lBQWIsYUFBYTtJQUNiLDZCQUE2QjtJQUM3Qiw4QkFBOEI7SUFDOUIsV0FBVztJQUNYLG1CQUFjO1lBQWQsY0FBYztBQUNsQjs7QUFFQTtJQUNJLGNBQWM7SUFDZCxnQkFBZ0I7SUFDaEIsa0JBQWtCO0lBQ2xCLFVBQVU7SUFDVixZQUFZO0lBQ1osNkJBQTZCO0lBQzdCLCtCQUF1QjtZQUF2Qix1QkFBdUI7SUFDdkIsV0FBVztBQUNmOztBQUVBO0lBQ0ksYUFBYTtJQUNiLDJDQUEyQztBQUMvQyIsImZpbGUiOiJzcmMvc2hhcmVkL2lucHV0L2lucHV0LmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuaW5wdXRHcm91cCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGZsZXgtd3JhcDogbm93cmFwO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIG1hcmdpbi10b3A6IDEycHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxMnB4O1xyXG59XHJcblxyXG4uaW5wdXRHcm91cD4uaW5wdXRHcm91cEJlZ2luIHtcclxuICAgIHBhZGRpbmc6IDJweCAxMHB4IDFweCAwO1xyXG4gICAgdHJhbnNmb3JtOiBza2V3WCgtMzBkZWcpO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGNvbG9yOiAjMDA2YTgwO1xyXG4gICAgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgIzE1OTRhZDtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjMTU5NGFkO1xyXG4gICAgZmxvYXQ6IGxlZnQ7XHJcbiAgICBmbGV4OiAwIDEgYXV0bztcclxuICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XHJcbn1cclxuXHJcbi5pbnB1dEdyb3VwPi5pbnB1dEdyb3VwQmVnaW4+c3BhbiB7XHJcbiAgICB0cmFuc2Zvcm06IHNrZXdYKDMwZGVnKTtcclxufVxyXG5cclxuLmlucHV0R3JvdXA+LmlucHV0R3JvdXBDb250ZW50IHtcclxuICAgIG1hcmdpbi1sZWZ0OiA1cHg7XHJcbiAgICB0cmFuc2Zvcm06IHNrZXdYKC0zMGRlZyk7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICMxNTk0YWQ7XHJcbiAgICBib3JkZXItbGVmdDogMXB4IHNvbGlkICMxNTk0YWQ7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGZsZXg6IDEgMSBhdXRvO1xyXG59XHJcblxyXG4uaW5wdXRHcm91cD4uaW5wdXRHcm91cENvbnRlbnQ+LmlucHV0R3JvdXBUZXh0IHtcclxuICAgIGNvbG9yOiAjMDA2YTgwO1xyXG4gICAgbWFyZ2luOiAzcHggMTVweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDBweDtcclxuICAgIHBhZGRpbmc6IDA7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICAgIHRyYW5zZm9ybTogc2tld1goMzBkZWcpO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5pbnB1dEdyb3VwIC5pbnB1dEdyb3VwVGV4dDpmb2N1cyB7XHJcbiAgICBvdXRsaW5lOiBub25lO1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICMxNTk0YWQgIWltcG9ydGFudDtcclxufSJdfQ== */";
    /***/
  },

  /***/
  "./src/shared/input/input.component.ts":
  /*!*********************************************!*\
    !*** ./src/shared/input/input.component.ts ***!
    \*********************************************/

  /*! exports provided: InputComponent */

  /***/
  function srcSharedInputInputComponentTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/shared/genericFunctions.ts");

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
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/input/input.component.html")).default,
      providers: [Object(_genericFunctions__WEBPACK_IMPORTED_MODULE_2__["CreateAccessor"])(InputComponent_1)],
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./input.component.css */
      "./src/shared/input/input.component.css")).default]
    })], InputComponent);
    /***/
  },

  /***/
  "./src/shared/mortgage-calculator/mortgage-calculator.component.css":
  /*!**************************************************************************!*\
    !*** ./src/shared/mortgage-calculator/mortgage-calculator.component.css ***!
    \**************************************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedMortgageCalculatorMortgageCalculatorComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvc2hhcmVkL21vcnRnYWdlLWNhbGN1bGF0b3IvbW9ydGdhZ2UtY2FsY3VsYXRvci5jb21wb25lbnQuY3NzIn0= */";
    /***/
  },

  /***/
  "./src/shared/mortgage-calculator/mortgage-calculator.component.ts":
  /*!*************************************************************************!*\
    !*** ./src/shared/mortgage-calculator/mortgage-calculator.component.ts ***!
    \*************************************************************************/

  /*! exports provided: MortgageCalculatorComponent */

  /***/
  function srcSharedMortgageCalculatorMortgageCalculatorComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "MortgageCalculatorComponent", function () {
      return MortgageCalculatorComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var MortgageCalculatorComponent =
    /*#__PURE__*/
    function () {
      function MortgageCalculatorComponent() {
        _classCallCheck(this, MortgageCalculatorComponent);
      }

      _createClass(MortgageCalculatorComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {
          var loan = 990000;
          var interst = 0.024;
          var years = 25;
          var test = Math.ceil(loan * (interst / 12) / (1 - Math.pow(1 + interst / 12, -1 * years * 12)));
          console.log(test);
        }
      }]);

      return MortgageCalculatorComponent;
    }();

    MortgageCalculatorComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-mortgage-calculator',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./mortgage-calculator.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/mortgage-calculator/mortgage-calculator.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./mortgage-calculator.component.css */
      "./src/shared/mortgage-calculator/mortgage-calculator.component.css")).default]
    })], MortgageCalculatorComponent);
    /***/
  },

  /***/
  "./src/shared/shared.module.ts":
  /*!*************************************!*\
    !*** ./src/shared/shared.module.ts ***!
    \*************************************/

  /*! exports provided: SharedModule */

  /***/
  function srcSharedSharedModuleTs(module, __webpack_exports__, __webpack_require__) {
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
    "./src/shared/address/address.component.ts");
    /* harmony import */


    var _input_input_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
    /*! ./input/input.component */
    "./src/shared/input/input.component.ts");
    /* harmony import */


    var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
    /*! @angular/forms */
    "./node_modules/@angular/forms/__ivy_ngcc__/fesm2015/forms.js");
    /* harmony import */


    var _button_button_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
    /*! ./button/button.component */
    "./src/shared/button/button.component.ts");
    /* harmony import */


    var _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
    /*! ./image-uploader/image-uploader.component */
    "./src/shared/image-uploader/image-uploader.component.ts");
    /* harmony import */


    var _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
    /*! @fortawesome/angular-fontawesome */
    "./node_modules/@fortawesome/angular-fontawesome/__ivy_ngcc__/fesm2015/angular-fontawesome.js");
    /* harmony import */


    var _spinner_spinner_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
    /*! ./spinner/spinner.component */
    "./src/shared/spinner/spinner.component.ts");
    /* harmony import */


    var _image_viewer_image_viewer_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
    /*! ./image-viewer/image-viewer.component */
    "./src/shared/image-viewer/image-viewer.component.ts");
    /* harmony import */


    var _fullscreen_image_viewer_fullscreen_image_viewer_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
    /*! ./fullscreen-image-viewer/fullscreen-image-viewer.component */
    "./src/shared/fullscreen-image-viewer/fullscreen-image-viewer.component.ts");
    /* harmony import */


    var _mortgage_calculator_mortgage_calculator_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
    /*! ./mortgage-calculator/mortgage-calculator.component */
    "./src/shared/mortgage-calculator/mortgage-calculator.component.ts");

    var SharedModule = function SharedModule() {
      _classCallCheck(this, SharedModule);
    };

    SharedModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
      declarations: [_address_address_component__WEBPACK_IMPORTED_MODULE_3__["AddressComponent"], _input_input_component__WEBPACK_IMPORTED_MODULE_4__["InputComponent"], _button_button_component__WEBPACK_IMPORTED_MODULE_6__["ButtonComponent"], _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__["ImageUploaderComponent"], _spinner_spinner_component__WEBPACK_IMPORTED_MODULE_9__["SpinnerComponent"], _image_viewer_image_viewer_component__WEBPACK_IMPORTED_MODULE_10__["ImageViewerComponent"], _fullscreen_image_viewer_fullscreen_image_viewer_component__WEBPACK_IMPORTED_MODULE_11__["FullscreenImageViewerComponent"], _mortgage_calculator_mortgage_calculator_component__WEBPACK_IMPORTED_MODULE_12__["MortgageCalculatorComponent"]],
      imports: [_angular_forms__WEBPACK_IMPORTED_MODULE_5__["FormsModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__["FontAwesomeModule"]],
      exports: [_input_input_component__WEBPACK_IMPORTED_MODULE_4__["InputComponent"], _address_address_component__WEBPACK_IMPORTED_MODULE_3__["AddressComponent"], _image_uploader_image_uploader_component__WEBPACK_IMPORTED_MODULE_7__["ImageUploaderComponent"], _fortawesome_angular_fontawesome__WEBPACK_IMPORTED_MODULE_8__["FontAwesomeModule"], _spinner_spinner_component__WEBPACK_IMPORTED_MODULE_9__["SpinnerComponent"], _image_viewer_image_viewer_component__WEBPACK_IMPORTED_MODULE_10__["ImageViewerComponent"]]
    })], SharedModule);
    /***/
  },

  /***/
  "./src/shared/spinner/spinner.component.css":
  /*!**************************************************!*\
    !*** ./src/shared/spinner/spinner.component.css ***!
    \**************************************************/

  /*! exports provided: default */

  /***/
  function srcSharedSpinnerSpinnerComponentCss(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony default export */


    __webpack_exports__["default"] = ".spinner {\r\n    position: relative;\r\n    width: 120px;\r\n    height: 40px;\r\n}\r\n\r\n.ball {\r\n    position: absolute;\r\n    background: #fff;\r\n    margin: 0 auto;\r\n    width: 20px;\r\n    height: 20px;\r\n    border-radius: 90px;\r\n    -webkit-animation: spin1 2s infinite linear;\r\n            animation: spin1 2s infinite linear;\r\n    opacity: 0;\r\n}\r\n\r\n.ball:nth-child(2) {\r\n    -webkit-animation-delay: 0.4s;\r\n            animation-delay: 0.4s;\r\n}\r\n\r\n.ball:nth-child(3) {\r\n    -webkit-animation-delay: 0.8s;\r\n            animation-delay: 0.8s;\r\n}\r\n\r\n.ball:nth-child(4) {\r\n    -webkit-animation-delay: 1.2s;\r\n            animation-delay: 1.2s;\r\n}\r\n\r\n.ball:nth-child(5) {\r\n    -webkit-animation-delay: 1.6s;\r\n            animation-delay: 1.6s;\r\n}\r\n\r\n@-webkit-keyframes spin1 {\r\n    0% {\r\n        opacity: 0;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(0, 0);\r\n    }\r\n    14% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(15px, 20px);\r\n    }\r\n    28% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(30px, 0px);\r\n    }\r\n    42% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(45px, 20px);\r\n    }\r\n    56% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(60px, 0px);\r\n    }\r\n    70% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(75px, 20px);\r\n    }\r\n    84% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(90px, 0px);\r\n    }\r\n    98% {\r\n        opacity: 0;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(105px, 20px);\r\n    }\r\n}\r\n\r\n@keyframes spin1 {\r\n    0% {\r\n        opacity: 0;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(0, 0);\r\n    }\r\n    14% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(15px, 20px);\r\n    }\r\n    28% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(30px, 0px);\r\n    }\r\n    42% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(45px, 20px);\r\n    }\r\n    56% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(60px, 0px);\r\n    }\r\n    70% {\r\n        opacity: 1;\r\n        background-color: #3caea3;\r\n        -webkit-transform: translate(75px, 20px);\r\n    }\r\n    84% {\r\n        opacity: 1;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(90px, 0px);\r\n    }\r\n    98% {\r\n        opacity: 0;\r\n        background-color: #FF8A5B;\r\n        -webkit-transform: translate(105px, 20px);\r\n    }\r\n}\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9zaGFyZWQvc3Bpbm5lci9zcGlubmVyLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxrQkFBa0I7SUFDbEIsWUFBWTtJQUNaLFlBQVk7QUFDaEI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsZ0JBQWdCO0lBQ2hCLGNBQWM7SUFDZCxXQUFXO0lBQ1gsWUFBWTtJQUNaLG1CQUFtQjtJQUNuQiwyQ0FBbUM7WUFBbkMsbUNBQW1DO0lBQ25DLFVBQVU7QUFDZDs7QUFFQTtJQUNJLDZCQUFxQjtZQUFyQixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSSw2QkFBcUI7WUFBckIscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksNkJBQXFCO1lBQXJCLHFCQUFxQjtBQUN6Qjs7QUFFQTtJQUNJLDZCQUFxQjtZQUFyQixxQkFBcUI7QUFDekI7O0FBRUE7SUFDSTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIsa0NBQWtDO0lBQ3RDO0lBQ0E7UUFDSSxVQUFVO1FBQ1YseUJBQXlCO1FBQ3pCLHdDQUF3QztJQUM1QztJQUNBO1FBQ0ksVUFBVTtRQUNWLHlCQUF5QjtRQUN6Qix1Q0FBdUM7SUFDM0M7SUFDQTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIsd0NBQXdDO0lBQzVDO0lBQ0E7UUFDSSxVQUFVO1FBQ1YseUJBQXlCO1FBQ3pCLHVDQUF1QztJQUMzQztJQUNBO1FBQ0ksVUFBVTtRQUNWLHlCQUF5QjtRQUN6Qix3Q0FBd0M7SUFDNUM7SUFDQTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIsdUNBQXVDO0lBQzNDO0lBQ0E7UUFDSSxVQUFVO1FBQ1YseUJBQXlCO1FBQ3pCLHlDQUF5QztJQUM3QztBQUNKOztBQXpDQTtJQUNJO1FBQ0ksVUFBVTtRQUNWLHlCQUF5QjtRQUN6QixrQ0FBa0M7SUFDdEM7SUFDQTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIsd0NBQXdDO0lBQzVDO0lBQ0E7UUFDSSxVQUFVO1FBQ1YseUJBQXlCO1FBQ3pCLHVDQUF1QztJQUMzQztJQUNBO1FBQ0ksVUFBVTtRQUNWLHlCQUF5QjtRQUN6Qix3Q0FBd0M7SUFDNUM7SUFDQTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIsdUNBQXVDO0lBQzNDO0lBQ0E7UUFDSSxVQUFVO1FBQ1YseUJBQXlCO1FBQ3pCLHdDQUF3QztJQUM1QztJQUNBO1FBQ0ksVUFBVTtRQUNWLHlCQUF5QjtRQUN6Qix1Q0FBdUM7SUFDM0M7SUFDQTtRQUNJLFVBQVU7UUFDVix5QkFBeUI7UUFDekIseUNBQXlDO0lBQzdDO0FBQ0oiLCJmaWxlIjoic3JjL3NoYXJlZC9zcGlubmVyL3NwaW5uZXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5zcGlubmVyIHtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHdpZHRoOiAxMjBweDtcclxuICAgIGhlaWdodDogNDBweDtcclxufVxyXG5cclxuLmJhbGwge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgYmFja2dyb3VuZDogI2ZmZjtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gICAgd2lkdGg6IDIwcHg7XHJcbiAgICBoZWlnaHQ6IDIwcHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiA5MHB4O1xyXG4gICAgYW5pbWF0aW9uOiBzcGluMSAycyBpbmZpbml0ZSBsaW5lYXI7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG59XHJcblxyXG4uYmFsbDpudGgtY2hpbGQoMikge1xyXG4gICAgYW5pbWF0aW9uLWRlbGF5OiAwLjRzO1xyXG59XHJcblxyXG4uYmFsbDpudGgtY2hpbGQoMykge1xyXG4gICAgYW5pbWF0aW9uLWRlbGF5OiAwLjhzO1xyXG59XHJcblxyXG4uYmFsbDpudGgtY2hpbGQoNCkge1xyXG4gICAgYW5pbWF0aW9uLWRlbGF5OiAxLjJzO1xyXG59XHJcblxyXG4uYmFsbDpudGgtY2hpbGQoNSkge1xyXG4gICAgYW5pbWF0aW9uLWRlbGF5OiAxLjZzO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNwaW4xIHtcclxuICAgIDAlIHtcclxuICAgICAgICBvcGFjaXR5OiAwO1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMzY2FlYTM7XHJcbiAgICAgICAgLXdlYmtpdC10cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAwKTtcclxuICAgIH1cclxuICAgIDE0JSB7XHJcbiAgICAgICAgb3BhY2l0eTogMTtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM2NhZWEzO1xyXG4gICAgICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoMTVweCwgMjBweCk7XHJcbiAgICB9XHJcbiAgICAyOCUge1xyXG4gICAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI0ZGOEE1QjtcclxuICAgICAgICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlKDMwcHgsIDBweCk7XHJcbiAgICB9XHJcbiAgICA0MiUge1xyXG4gICAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogI0ZGOEE1QjtcclxuICAgICAgICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlKDQ1cHgsIDIwcHgpO1xyXG4gICAgfVxyXG4gICAgNTYlIHtcclxuICAgICAgICBvcGFjaXR5OiAxO1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMzY2FlYTM7XHJcbiAgICAgICAgLXdlYmtpdC10cmFuc2Zvcm06IHRyYW5zbGF0ZSg2MHB4LCAwcHgpO1xyXG4gICAgfVxyXG4gICAgNzAlIHtcclxuICAgICAgICBvcGFjaXR5OiAxO1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMzY2FlYTM7XHJcbiAgICAgICAgLXdlYmtpdC10cmFuc2Zvcm06IHRyYW5zbGF0ZSg3NXB4LCAyMHB4KTtcclxuICAgIH1cclxuICAgIDg0JSB7XHJcbiAgICAgICAgb3BhY2l0eTogMTtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjRkY4QTVCO1xyXG4gICAgICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoOTBweCwgMHB4KTtcclxuICAgIH1cclxuICAgIDk4JSB7XHJcbiAgICAgICAgb3BhY2l0eTogMDtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjRkY4QTVCO1xyXG4gICAgICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoMTA1cHgsIDIwcHgpO1xyXG4gICAgfVxyXG59Il19 */";
    /***/
  },

  /***/
  "./src/shared/spinner/spinner.component.ts":
  /*!*************************************************!*\
    !*** ./src/shared/spinner/spinner.component.ts ***!
    \*************************************************/

  /*! exports provided: SpinnerComponent */

  /***/
  function srcSharedSpinnerSpinnerComponentTs(module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.r(__webpack_exports__);
    /* harmony export (binding) */


    __webpack_require__.d(__webpack_exports__, "SpinnerComponent", function () {
      return SpinnerComponent;
    });
    /* harmony import */


    var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
    /*! tslib */
    "./node_modules/tslib/tslib.es6.js");
    /* harmony import */


    var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
    /*! @angular/core */
    "./node_modules/@angular/core/__ivy_ngcc__/fesm2015/core.js");

    var SpinnerComponent =
    /*#__PURE__*/
    function () {
      function SpinnerComponent() {
        _classCallCheck(this, SpinnerComponent);
      }

      _createClass(SpinnerComponent, [{
        key: "ngOnInit",
        value: function ngOnInit() {}
      }]);

      return SpinnerComponent;
    }();

    SpinnerComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
      selector: 'app-spinner',
      template: Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! raw-loader!./spinner.component.html */
      "./node_modules/raw-loader/dist/cjs.js!./src/shared/spinner/spinner.component.html")).default,
      styles: [Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"])(__webpack_require__(
      /*! ./spinner.component.css */
      "./src/shared/spinner/spinner.component.css")).default]
    })], SpinnerComponent);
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