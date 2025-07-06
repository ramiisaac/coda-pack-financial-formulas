'use strict';
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/mersenne-twister/src/mersenne-twister.js
var require_mersenne_twister = __commonJS({
  "node_modules/mersenne-twister/src/mersenne-twister.js"(exports2, module2) {
    init_crypto_shim();
    var MersenneTwister2 = /* @__PURE__ */ __name(function(seed) {
      if (seed == void 0) {
        seed = (/* @__PURE__ */ new Date()).getTime();
      }
      this.N = 624;
      this.M = 397;
      this.MATRIX_A = 2567483615;
      this.UPPER_MASK = 2147483648;
      this.LOWER_MASK = 2147483647;
      this.mt = new Array(this.N);
      this.mti = this.N + 1;
      if (seed.constructor == Array) {
        this.init_by_array(seed, seed.length);
      } else {
        this.init_seed(seed);
      }
    }, "MersenneTwister");
    MersenneTwister2.prototype.init_seed = function(s) {
      this.mt[0] = s >>> 0;
      for (this.mti = 1; this.mti < this.N; this.mti++) {
        var s = this.mt[this.mti - 1] ^ this.mt[this.mti - 1] >>> 30;
        this.mt[this.mti] = (((s & 4294901760) >>> 16) * 1812433253 << 16) + (s & 65535) * 1812433253 + this.mti;
        this.mt[this.mti] >>>= 0;
      }
    };
    MersenneTwister2.prototype.init_by_array = function(init_key, key_length) {
      var i, j, k;
      this.init_seed(19650218);
      i = 1;
      j = 0;
      k = this.N > key_length ? this.N : key_length;
      for (; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1664525 << 16) + (s & 65535) * 1664525) + init_key[j] + j;
        this.mt[i] >>>= 0;
        i++;
        j++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
        if (j >= key_length)
          j = 0;
      }
      for (k = this.N - 1; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1566083941 << 16) + (s & 65535) * 1566083941) - i;
        this.mt[i] >>>= 0;
        i++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
      }
      this.mt[0] = 2147483648;
    };
    MersenneTwister2.prototype.random_int = function() {
      var y;
      var mag01 = new Array(0, this.MATRIX_A);
      if (this.mti >= this.N) {
        var kk;
        if (this.mti == this.N + 1)
          this.init_seed(5489);
        for (kk = 0; kk < this.N - this.M; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + this.M] ^ y >>> 1 ^ mag01[y & 1];
        }
        for (; kk < this.N - 1; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + (this.M - this.N)] ^ y >>> 1 ^ mag01[y & 1];
        }
        y = this.mt[this.N - 1] & this.UPPER_MASK | this.mt[0] & this.LOWER_MASK;
        this.mt[this.N - 1] = this.mt[this.M - 1] ^ y >>> 1 ^ mag01[y & 1];
        this.mti = 0;
      }
      y = this.mt[this.mti++];
      y ^= y >>> 11;
      y ^= y << 7 & 2636928640;
      y ^= y << 15 & 4022730752;
      y ^= y >>> 18;
      return y >>> 0;
    };
    MersenneTwister2.prototype.random_int31 = function() {
      return this.random_int() >>> 1;
    };
    MersenneTwister2.prototype.random_incl = function() {
      return this.random_int() * (1 / 4294967295);
    };
    MersenneTwister2.prototype.random = function() {
      return this.random_int() * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_excl = function() {
      return (this.random_int() + 0.5) * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_long = function() {
      var a = this.random_int() >>> 5, b = this.random_int() >>> 6;
      return (a * 67108864 + b) * (1 / 9007199254740992);
    };
    module2.exports = MersenneTwister2;
  }
});

// node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js
function getRandomValues(abv) {
  var l = abv.length;
  while (l--) {
    abv[l] = Math.floor(randomFloat() * 256);
  }
  return abv;
}
function randomFloat() {
  return twister.random();
}
var MersenneTwister, twister, crypto;
var init_crypto_shim = __esm({
  "node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js"() {
    MersenneTwister = require_mersenne_twister();
    twister = new MersenneTwister(Math.random() * Number.MAX_SAFE_INTEGER);
    __name(getRandomValues, "getRandomValues");
    __name(randomFloat, "randomFloat");
    crypto = {
      getRandomValues
    };
    if (!global.crypto?.getRandomValues) {
      global.crypto = crypto;
    }
  }
});

// node_modules/@codahq/packs-sdk/dist/types.js
var require_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = exports2.SyncInterval = exports2.QuotaLimitType = exports2.FeatureSet = exports2.ReservedAuthenticationNames = exports2.TokenExchangeCredentialsLocation = exports2.PostSetupType = exports2.AuthenticationType = exports2.PackCategory = void 0;
    var PackCategory;
    (function(PackCategory2) {
      PackCategory2["CRM"] = "CRM";
      PackCategory2["Calendar"] = "Calendar";
      PackCategory2["Communication"] = "Communication";
      PackCategory2["DataStorage"] = "DataStorage";
      PackCategory2["Design"] = "Design";
      PackCategory2["Financial"] = "Financial";
      PackCategory2["Fun"] = "Fun";
      PackCategory2["Geo"] = "Geo";
      PackCategory2["IT"] = "IT";
      PackCategory2["Mathematics"] = "Mathematics";
      PackCategory2["Organization"] = "Organization";
      PackCategory2["Recruiting"] = "Recruiting";
      PackCategory2["Shopping"] = "Shopping";
      PackCategory2["Social"] = "Social";
      PackCategory2["Sports"] = "Sports";
      PackCategory2["Travel"] = "Travel";
      PackCategory2["Weather"] = "Weather";
    })(PackCategory || (exports2.PackCategory = PackCategory = {}));
    var AuthenticationType2;
    (function(AuthenticationType3) {
      AuthenticationType3["None"] = "None";
      AuthenticationType3["HeaderBearerToken"] = "HeaderBearerToken";
      AuthenticationType3["CustomHeaderToken"] = "CustomHeaderToken";
      AuthenticationType3["MultiHeaderToken"] = "MultiHeaderToken";
      AuthenticationType3["QueryParamToken"] = "QueryParamToken";
      AuthenticationType3["MultiQueryParamToken"] = "MultiQueryParamToken";
      AuthenticationType3["OAuth2"] = "OAuth2";
      AuthenticationType3["OAuth2ClientCredentials"] = "OAuth2ClientCredentials";
      AuthenticationType3["WebBasic"] = "WebBasic";
      AuthenticationType3["Custom"] = "Custom";
      AuthenticationType3["AWSAccessKey"] = "AWSAccessKey";
      AuthenticationType3["AWSAssumeRole"] = "AWSAssumeRole";
      AuthenticationType3["CodaApiHeaderBearerToken"] = "CodaApiHeaderBearerToken";
      AuthenticationType3["GoogleDomainWideDelegation"] = "GoogleDomainWideDelegation";
      AuthenticationType3["GoogleServiceAccount"] = "GoogleServiceAccount";
      AuthenticationType3["Various"] = "Various";
    })(AuthenticationType2 || (exports2.AuthenticationType = AuthenticationType2 = {}));
    var PostSetupType;
    (function(PostSetupType2) {
      PostSetupType2["SetEndpoint"] = "SetEndPoint";
    })(PostSetupType || (exports2.PostSetupType = PostSetupType = {}));
    var TokenExchangeCredentialsLocation;
    (function(TokenExchangeCredentialsLocation2) {
      TokenExchangeCredentialsLocation2["Automatic"] = "Automatic";
      TokenExchangeCredentialsLocation2["Body"] = "Body";
      TokenExchangeCredentialsLocation2["AuthorizationHeader"] = "AuthorizationHeader";
    })(TokenExchangeCredentialsLocation || (exports2.TokenExchangeCredentialsLocation = TokenExchangeCredentialsLocation = {}));
    var ReservedAuthenticationNames;
    (function(ReservedAuthenticationNames2) {
      ReservedAuthenticationNames2["Default"] = "defaultUserAuthentication";
      ReservedAuthenticationNames2["System"] = "systemAuthentication";
    })(ReservedAuthenticationNames || (exports2.ReservedAuthenticationNames = ReservedAuthenticationNames = {}));
    var FeatureSet;
    (function(FeatureSet2) {
      FeatureSet2["Basic"] = "Basic";
      FeatureSet2["Pro"] = "Pro";
      FeatureSet2["Team"] = "Team";
      FeatureSet2["Enterprise"] = "Enterprise";
    })(FeatureSet || (exports2.FeatureSet = FeatureSet = {}));
    var QuotaLimitType;
    (function(QuotaLimitType2) {
      QuotaLimitType2["Action"] = "Action";
      QuotaLimitType2["Getter"] = "Getter";
      QuotaLimitType2["Sync"] = "Sync";
      QuotaLimitType2["Metadata"] = "Metadata";
    })(QuotaLimitType || (exports2.QuotaLimitType = QuotaLimitType = {}));
    var SyncInterval;
    (function(SyncInterval2) {
      SyncInterval2["Manual"] = "Manual";
      SyncInterval2["Daily"] = "Daily";
      SyncInterval2["Hourly"] = "Hourly";
      SyncInterval2["EveryTenMinutes"] = "EveryTenMinutes";
    })(SyncInterval || (exports2.SyncInterval = SyncInterval = {}));
    var HttpStatusCode;
    (function(HttpStatusCode2) {
      HttpStatusCode2[HttpStatusCode2["Ok"] = 200] = "Ok";
      HttpStatusCode2[HttpStatusCode2["Created"] = 201] = "Created";
      HttpStatusCode2[HttpStatusCode2["Accepted"] = 202] = "Accepted";
      HttpStatusCode2[HttpStatusCode2["NoContent"] = 204] = "NoContent";
      HttpStatusCode2[HttpStatusCode2["MovedPermanently"] = 301] = "MovedPermanently";
      HttpStatusCode2[HttpStatusCode2["RedirectFound"] = 302] = "RedirectFound";
      HttpStatusCode2[HttpStatusCode2["PermanentRedirect"] = 308] = "PermanentRedirect";
      HttpStatusCode2[HttpStatusCode2["BadRequest"] = 400] = "BadRequest";
      HttpStatusCode2[HttpStatusCode2["Unauthorized"] = 401] = "Unauthorized";
      HttpStatusCode2[HttpStatusCode2["PaymentRequired"] = 402] = "PaymentRequired";
      HttpStatusCode2[HttpStatusCode2["Forbidden"] = 403] = "Forbidden";
      HttpStatusCode2[HttpStatusCode2["NotFound"] = 404] = "NotFound";
      HttpStatusCode2[HttpStatusCode2["NotAcceptable"] = 406] = "NotAcceptable";
      HttpStatusCode2[HttpStatusCode2["Conflict"] = 409] = "Conflict";
      HttpStatusCode2[HttpStatusCode2["Gone"] = 410] = "Gone";
      HttpStatusCode2[HttpStatusCode2["PayloadTooLarge"] = 413] = "PayloadTooLarge";
      HttpStatusCode2[HttpStatusCode2["UnprocessableEntity"] = 422] = "UnprocessableEntity";
      HttpStatusCode2[HttpStatusCode2["Locked"] = 423] = "Locked";
      HttpStatusCode2[HttpStatusCode2["ClientClosedRequest"] = 499] = "ClientClosedRequest";
      HttpStatusCode2[HttpStatusCode2["NotImplemented"] = 501] = "NotImplemented";
      HttpStatusCode2[HttpStatusCode2["TooManyRequests"] = 429] = "TooManyRequests";
      HttpStatusCode2[HttpStatusCode2["InternalServer"] = 500] = "InternalServer";
      HttpStatusCode2[HttpStatusCode2["BadGateway"] = 502] = "BadGateway";
      HttpStatusCode2[HttpStatusCode2["ServiceUnavailable"] = 503] = "ServiceUnavailable";
    })(HttpStatusCode || (exports2.HttpStatusCode = HttpStatusCode = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/api_types.js
var require_api_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api_types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TableRole = exports2.OptionsType = exports2.PrecannedDateRange = exports2.InvocationSource = exports2.InvocationErrorType = exports2.PermissionSyncMode = exports2.ValidFetchMethods = exports2.NetworkConnection = exports2.ConnectionRequirement = exports2.ParameterTypeInputMap = exports2.ParameterType = exports2.fileArray = exports2.imageArray = exports2.htmlArray = exports2.dateArray = exports2.booleanArray = exports2.numberArray = exports2.stringArray = exports2.isArrayType = exports2.Type = void 0;
    var Type;
    (function(Type2) {
      Type2[Type2["string"] = 0] = "string";
      Type2[Type2["number"] = 1] = "number";
      Type2[Type2["object"] = 2] = "object";
      Type2[Type2["boolean"] = 3] = "boolean";
      Type2[Type2["date"] = 4] = "date";
      Type2[Type2["html"] = 5] = "html";
      Type2[Type2["image"] = 6] = "image";
      Type2[Type2["file"] = 7] = "file";
      Type2[Type2["markdown"] = 8] = "markdown";
    })(Type || (exports2.Type = Type = {}));
    function isArrayType(obj) {
      return obj && obj.type === "array" && typeof obj.items === "number";
    }
    __name(isArrayType, "isArrayType");
    exports2.isArrayType = isArrayType;
    exports2.stringArray = {
      type: "array",
      items: Type.string
    };
    exports2.numberArray = {
      type: "array",
      items: Type.number
    };
    exports2.booleanArray = {
      type: "array",
      items: Type.boolean
    };
    exports2.dateArray = {
      type: "array",
      items: Type.date
    };
    exports2.htmlArray = {
      type: "array",
      items: Type.html
    };
    exports2.imageArray = {
      type: "array",
      items: Type.image
    };
    exports2.fileArray = {
      type: "array",
      items: Type.file
    };
    var ParameterType2;
    (function(ParameterType3) {
      ParameterType3["String"] = "string";
      ParameterType3["Number"] = "number";
      ParameterType3["Boolean"] = "boolean";
      ParameterType3["Date"] = "date";
      ParameterType3["Html"] = "html";
      ParameterType3["Image"] = "image";
      ParameterType3["File"] = "file";
      ParameterType3["Markdown"] = "markdown";
      ParameterType3["StringArray"] = "stringArray";
      ParameterType3["SparseStringArray"] = "sparseStringArray";
      ParameterType3["NumberArray"] = "numberArray";
      ParameterType3["SparseNumberArray"] = "sparseNumberArray";
      ParameterType3["BooleanArray"] = "booleanArray";
      ParameterType3["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType3["DateArray"] = "dateArray";
      ParameterType3["SparseDateArray"] = "sparseDateArray";
      ParameterType3["HtmlArray"] = "htmlArray`";
      ParameterType3["SparseHtmlArray"] = "sparseHtmlArray";
      ParameterType3["ImageArray"] = "imageArray";
      ParameterType3["SparseImageArray"] = "sparseImageArray";
      ParameterType3["FileArray"] = "fileArray";
      ParameterType3["SparseFileArray"] = "sparseFileArray";
      ParameterType3["MarkdownArray"] = "markdownArray`";
      ParameterType3["SparseMarkdownArray"] = "sparseMarkdownArray";
    })(ParameterType2 || (exports2.ParameterType = ParameterType2 = {}));
    exports2.ParameterTypeInputMap = {
      [ParameterType2.String]: Type.string,
      [ParameterType2.Number]: Type.number,
      [ParameterType2.Boolean]: Type.boolean,
      [ParameterType2.Date]: Type.date,
      [ParameterType2.Html]: Type.html,
      [ParameterType2.Image]: Type.image,
      [ParameterType2.File]: Type.file,
      [ParameterType2.Markdown]: Type.markdown,
      [ParameterType2.StringArray]: { type: "array", items: Type.string },
      [ParameterType2.NumberArray]: { type: "array", items: Type.number },
      [ParameterType2.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType2.DateArray]: { type: "array", items: Type.date },
      [ParameterType2.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType2.ImageArray]: { type: "array", items: Type.image },
      [ParameterType2.FileArray]: { type: "array", items: Type.file },
      [ParameterType2.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType2.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType2.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType2.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType2.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType2.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType2.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType2.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType2.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true }
    };
    var ConnectionRequirement;
    (function(ConnectionRequirement2) {
      ConnectionRequirement2["None"] = "none";
      ConnectionRequirement2["Optional"] = "optional";
      ConnectionRequirement2["Required"] = "required";
    })(ConnectionRequirement || (exports2.ConnectionRequirement = ConnectionRequirement = {}));
    var NetworkConnection;
    (function(NetworkConnection2) {
      NetworkConnection2["None"] = "none";
      NetworkConnection2["Optional"] = "optional";
      NetworkConnection2["Required"] = "required";
    })(NetworkConnection || (exports2.NetworkConnection = NetworkConnection = {}));
    exports2.ValidFetchMethods = ["GET", "PATCH", "POST", "PUT", "DELETE", "HEAD"];
    var PermissionSyncMode;
    (function(PermissionSyncMode2) {
      PermissionSyncMode2["Personal"] = "Personal";
      PermissionSyncMode2["PermissionAware"] = "PermissionAware";
    })(PermissionSyncMode || (exports2.PermissionSyncMode = PermissionSyncMode = {}));
    var InvocationErrorType;
    (function(InvocationErrorType2) {
      InvocationErrorType2["Timeout"] = "Timeout";
      InvocationErrorType2["ResponseTooLarge"] = "ResponseTooLarge";
      InvocationErrorType2["HttpStatusError"] = "HttpStatusError";
      InvocationErrorType2["RateLimitExceeded"] = "RateLimitExceeded";
      InvocationErrorType2["Unknown"] = "Unknown";
    })(InvocationErrorType || (exports2.InvocationErrorType = InvocationErrorType = {}));
    var InvocationSource;
    (function(InvocationSource2) {
      InvocationSource2["Brain"] = "Brain";
      InvocationSource2["Doc"] = "Doc";
      InvocationSource2["NativeIntegration"] = "NativeIntegration";
    })(InvocationSource || (exports2.InvocationSource = InvocationSource = {}));
    var PrecannedDateRange;
    (function(PrecannedDateRange2) {
      PrecannedDateRange2["Yesterday"] = "yesterday";
      PrecannedDateRange2["Last7Days"] = "last_7_days";
      PrecannedDateRange2["Last30Days"] = "last_30_days";
      PrecannedDateRange2["Last90Days"] = "last_90_days";
      PrecannedDateRange2["Last180Days"] = "last_180_days";
      PrecannedDateRange2["Last365Days"] = "last_365_days";
      PrecannedDateRange2["LastWeek"] = "last_week";
      PrecannedDateRange2["LastMonth"] = "last_month";
      PrecannedDateRange2["Last3Months"] = "last_3_months";
      PrecannedDateRange2["Last6Months"] = "last_6_months";
      PrecannedDateRange2["LastYear"] = "last_year";
      PrecannedDateRange2["Today"] = "today";
      PrecannedDateRange2["ThisWeek"] = "this_week";
      PrecannedDateRange2["ThisMonth"] = "this_month";
      PrecannedDateRange2["YearToDate"] = "year_to_date";
      PrecannedDateRange2["ThisYear"] = "this_year";
      PrecannedDateRange2["Last7AndNext7Days"] = "last_7_and_next_7_days";
      PrecannedDateRange2["Last30AndNext30Days"] = "last_30_and_next_30_days";
      PrecannedDateRange2["Last90AndNext90Days"] = "last_90_and_next_90_days";
      PrecannedDateRange2["Tomorrow"] = "tomorrow";
      PrecannedDateRange2["Next7Days"] = "next_7_days";
      PrecannedDateRange2["Next30Days"] = "next_30_days";
      PrecannedDateRange2["Next90Days"] = "next_90_days";
      PrecannedDateRange2["Next180Days"] = "next_180_days";
      PrecannedDateRange2["Next365Days"] = "next_365_days";
      PrecannedDateRange2["NextWeek"] = "next_week";
      PrecannedDateRange2["NextMonth"] = "next_month";
      PrecannedDateRange2["Next3Months"] = "next_3_months";
      PrecannedDateRange2["Next6Months"] = "next_6_months";
      PrecannedDateRange2["NextYear"] = "next_year";
      PrecannedDateRange2["Everything"] = "everything";
    })(PrecannedDateRange || (exports2.PrecannedDateRange = PrecannedDateRange = {}));
    var OptionsType;
    (function(OptionsType2) {
      OptionsType2["Dynamic"] = "__coda_dynamic__";
    })(OptionsType || (exports2.OptionsType = OptionsType = {}));
    var TableRole;
    (function(TableRole2) {
      TableRole2["Users"] = "users";
      TableRole2["GroupMembers"] = "groupMembers";
    })(TableRole || (exports2.TableRole = TableRole = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/ensure.js
var require_ensure = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/ensure.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ensureNever = exports2.assertCondition = exports2.ensureExists = exports2.ensureNonEmptyString = exports2.ensureUnreachable = void 0;
    var api_1 = require_api();
    function ensureUnreachable(value, message) {
      throw new Error(message || `Unreachable code hit with value ${String(value)}`);
    }
    __name(ensureUnreachable, "ensureUnreachable");
    exports2.ensureUnreachable = ensureUnreachable;
    function ensureNonEmptyString(value, message) {
      if (typeof value !== "string" || value.length === 0) {
        throw new (getErrorConstructor(message))(message || `Expected non-empty string for ${String(value)}`);
      }
      return value;
    }
    __name(ensureNonEmptyString, "ensureNonEmptyString");
    exports2.ensureNonEmptyString = ensureNonEmptyString;
    function ensureExists(value, message) {
      if (typeof value === "undefined" || value === null) {
        throw new (getErrorConstructor(message))(message || `Expected value for ${String(value)}`);
      }
      return value;
    }
    __name(ensureExists, "ensureExists");
    exports2.ensureExists = ensureExists;
    function getErrorConstructor(message) {
      return message ? api_1.UserVisibleError : Error;
    }
    __name(getErrorConstructor, "getErrorConstructor");
    function assertCondition(condition, message) {
      if (!condition) {
        throw new (getErrorConstructor(message))(message || "Assertion failed");
      }
    }
    __name(assertCondition, "assertCondition");
    exports2.assertCondition = assertCondition;
    function ensureNever(_) {
    }
    __name(ensureNever, "ensureNever");
    exports2.ensureNever = ensureNever;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js
var require_object_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isPromise = exports2.deepCopy = exports2.isNil = exports2.isDefined = exports2.deepFreeze = void 0;
    function deepFreeze(obj) {
      Object.freeze(obj);
      for (const k of Object.keys(obj)) {
        const key = k;
        const value = obj[key];
        if (value !== null && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) {
          deepFreeze(value);
        }
      }
      return obj;
    }
    __name(deepFreeze, "deepFreeze");
    exports2.deepFreeze = deepFreeze;
    function isDefined(obj) {
      return !isNil(obj);
    }
    __name(isDefined, "isDefined");
    exports2.isDefined = isDefined;
    function isNil(obj) {
      return typeof obj === "undefined" || obj === null;
    }
    __name(isNil, "isNil");
    exports2.isNil = isNil;
    function deepCopy(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
    __name(deepCopy, "deepCopy");
    exports2.deepCopy = deepCopy;
    function isPromise(obj) {
      return obj && typeof obj === "object" && "then" in obj;
    }
    __name(isPromise, "isPromise");
    exports2.isPromise = isPromise;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/migration.js
var require_migration = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/migration.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.postSetupMetadataHelper = exports2.setEndpointDefHelper = exports2.setEndpointHelper = exports2.paramDefHelper = exports2.objectSchemaHelper = void 0;
    var ensure_1 = require_ensure();
    var ensure_2 = require_ensure();
    function objectSchemaHelper(schema) {
      return new ObjectSchemaHelper(schema);
    }
    __name(objectSchemaHelper, "objectSchemaHelper");
    exports2.objectSchemaHelper = objectSchemaHelper;
    var _ObjectSchemaHelper = class _ObjectSchemaHelper {
      constructor(schema) {
        this._schema = schema;
        this._checkAgainstAllProperties(schema);
      }
      // This method doesn't do anything, but it gives developers a chance to double-check if they've forgotten
      // to update a client of ObjectSchemaHelper when they add a new property to ObjectSchemaDefinition.
      // For example, coda.makeReferenceSchemaFromObjectSchema() depends on ObjectSchemaHelper so if you
      // add a new schema option related to property options you would likely need to add it to ObjectSchemaHelper
      // and propagate it through coda.makeReferenceSchemaFromObjectSchema() also.
      _checkAgainstAllProperties(schema) {
        const {
          // Properties needed by ObjectSchemaHelper clients.
          id,
          idProperty,
          primary,
          displayProperty,
          featuredProperties,
          featured,
          identity,
          options,
          properties,
          type,
          attribution,
          codaType,
          requireForUpdates,
          // Properties not needed by ObjectSchemaHelper clients.
          includeUnknownProperties,
          titleProperty,
          linkProperty,
          subtitleProperties,
          snippetProperty,
          imageProperty,
          description,
          createdAtProperty,
          createdByProperty,
          modifiedAtProperty,
          modifiedByProperty,
          userEmailProperty,
          userIdProperty,
          groupIdProperty,
          memberGroupIdProperty,
          bodyTextProperty,
          popularityRankProperty,
          parentIdProperty,
          versionProperty,
          index,
          ...rest
        } = schema;
        (0, ensure_2.ensureNever)();
      }
      get id() {
        var _a;
        return (_a = this._schema.idProperty) !== null && _a !== void 0 ? _a : this._schema.id;
      }
      get primary() {
        var _a;
        return (_a = this._schema.displayProperty) !== null && _a !== void 0 ? _a : this._schema.primary;
      }
      get featured() {
        var _a;
        return (_a = this._schema.featuredProperties) !== null && _a !== void 0 ? _a : this._schema.featured;
      }
      get identity() {
        return this._schema.identity;
      }
      get options() {
        return this._schema.options;
      }
      get properties() {
        return this._schema.properties;
      }
      get type() {
        return this._schema.type;
      }
      get attribution() {
        var _a, _b;
        return (_a = this._schema.attribution) !== null && _a !== void 0 ? _a : (_b = this._schema.identity) === null || _b === void 0 ? void 0 : _b.attribution;
      }
      get codaType() {
        return this._schema.codaType;
      }
      get requireForUpdates() {
        return this._schema.requireForUpdates;
      }
    };
    __name(_ObjectSchemaHelper, "ObjectSchemaHelper");
    var ObjectSchemaHelper = _ObjectSchemaHelper;
    function paramDefHelper(def) {
      return new ParamDefHelper(def);
    }
    __name(paramDefHelper, "paramDefHelper");
    exports2.paramDefHelper = paramDefHelper;
    var _ParamDefHelper = class _ParamDefHelper {
      constructor(def) {
        this._def = def;
      }
      get defaultValue() {
        var _a;
        return (_a = this._def.suggestedValue) !== null && _a !== void 0 ? _a : this._def.defaultValue;
      }
    };
    __name(_ParamDefHelper, "ParamDefHelper");
    var ParamDefHelper = _ParamDefHelper;
    function setEndpointHelper(step) {
      return new SetEndpointHelper(step);
    }
    __name(setEndpointHelper, "setEndpointHelper");
    exports2.setEndpointHelper = setEndpointHelper;
    var _SetEndpointHelper = class _SetEndpointHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointHelper, "SetEndpointHelper");
    var SetEndpointHelper = _SetEndpointHelper;
    function setEndpointDefHelper(step) {
      return new SetEndpointDefHelper(step);
    }
    __name(setEndpointDefHelper, "setEndpointDefHelper");
    exports2.setEndpointDefHelper = setEndpointDefHelper;
    var _SetEndpointDefHelper = class _SetEndpointDefHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointDefHelper, "SetEndpointDefHelper");
    var SetEndpointDefHelper = _SetEndpointDefHelper;
    function postSetupMetadataHelper(metadata) {
      return new PostSetupMetadataHelper(metadata);
    }
    __name(postSetupMetadataHelper, "postSetupMetadataHelper");
    exports2.postSetupMetadataHelper = postSetupMetadataHelper;
    var _PostSetupMetadataHelper = class _PostSetupMetadataHelper {
      constructor(metadata) {
        this._metadata = metadata;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._metadata.getOptions) !== null && _a !== void 0 ? _a : this._metadata.getOptionsFormula);
      }
    };
    __name(_PostSetupMetadataHelper, "PostSetupMetadataHelper");
    var PostSetupMetadataHelper = _PostSetupMetadataHelper;
  }
});

// node_modules/pascalcase/index.js
var require_pascalcase = __commonJS({
  "node_modules/pascalcase/index.js"(exports2, module2) {
    init_crypto_shim();
    var titlecase = /* @__PURE__ */ __name((input) => input[0].toLocaleUpperCase() + input.slice(1), "titlecase");
    module2.exports = (value) => {
      if (value === null || value === void 0)
        return "";
      if (typeof value.toString !== "function")
        return "";
      let input = value.toString().trim();
      if (input === "")
        return "";
      if (input.length === 1)
        return input.toLocaleUpperCase();
      let match = input.match(/[a-zA-Z0-9]+/g);
      if (match) {
        return match.map((m) => titlecase(m)).join("");
      }
      return input;
    };
  }
});

// node_modules/@codahq/packs-sdk/dist/schema.js
var require_schema = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = exports2.withIdentity = exports2.makeReferenceSchemaFromObjectSchema = exports2.normalizeObjectSchema = exports2.normalizeSchema = exports2.normalizePropertyValuePathIntoSchemaPath = exports2.normalizeSchemaKeyPath = exports2.normalizeSchemaKey = exports2.makeObjectSchema = exports2.makeSchema = exports2.generateSchema = exports2.maybeUnwrapArraySchema = exports2.maybeSchemaOptionsValue = exports2.unwrappedSchemaSupportsOptions = exports2.isArray = exports2.isObject = exports2.makeAttributionNode = exports2.AttributionNodeType = exports2.PermissionType = exports2.PrincipalType = exports2.IndexingStrategy = exports2.PropertyLabelValueTemplate = exports2.SimpleStringHintValueTypes = exports2.DurationUnit = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.ImageOutline = exports2.LinkDisplayType = exports2.EmailDisplayType = exports2.ScaleIconSet = exports2.CurrencyFormat = exports2.AutocompleteHintValueTypes = exports2.ObjectHintValueTypes = exports2.BooleanHintValueTypes = exports2.NumberHintValueTypes = exports2.StringHintValueTypes = exports2.ValueHintType = exports2.ValueType = void 0;
    var ensure_1 = require_ensure();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var ensure_3 = require_ensure();
    var ensure_4 = require_ensure();
    var ensure_5 = require_ensure();
    var migration_1 = require_migration();
    var pascalcase_1 = __importDefault(require_pascalcase());
    var ValueType2;
    (function(ValueType3) {
      ValueType3["Boolean"] = "boolean";
      ValueType3["Number"] = "number";
      ValueType3["String"] = "string";
      ValueType3["Array"] = "array";
      ValueType3["Object"] = "object";
    })(ValueType2 || (exports2.ValueType = ValueType2 = {}));
    var ValueHintType;
    (function(ValueHintType2) {
      ValueHintType2["Date"] = "date";
      ValueHintType2["Time"] = "time";
      ValueHintType2["DateTime"] = "datetime";
      ValueHintType2["Duration"] = "duration";
      ValueHintType2["Email"] = "email";
      ValueHintType2["Person"] = "person";
      ValueHintType2["Percent"] = "percent";
      ValueHintType2["Currency"] = "currency";
      ValueHintType2["ImageReference"] = "image";
      ValueHintType2["ImageAttachment"] = "imageAttachment";
      ValueHintType2["Url"] = "url";
      ValueHintType2["Markdown"] = "markdown";
      ValueHintType2["Html"] = "html";
      ValueHintType2["Embed"] = "embed";
      ValueHintType2["Reference"] = "reference";
      ValueHintType2["Attachment"] = "attachment";
      ValueHintType2["Slider"] = "slider";
      ValueHintType2["Scale"] = "scale";
      ValueHintType2["ProgressBar"] = "progressBar";
      ValueHintType2["Toggle"] = "toggle";
      ValueHintType2["CodaInternalRichText"] = "codaInternalRichText";
      ValueHintType2["SelectList"] = "selectList";
    })(ValueHintType || (exports2.ValueHintType = ValueHintType = {}));
    exports2.StringHintValueTypes = [
      ValueHintType.Attachment,
      ValueHintType.Date,
      ValueHintType.Time,
      ValueHintType.DateTime,
      ValueHintType.Duration,
      ValueHintType.Email,
      ValueHintType.Embed,
      ValueHintType.Html,
      ValueHintType.ImageReference,
      ValueHintType.ImageAttachment,
      ValueHintType.Markdown,
      ValueHintType.Url,
      ValueHintType.CodaInternalRichText,
      ValueHintType.SelectList
    ];
    exports2.NumberHintValueTypes = [
      ValueHintType.Date,
      ValueHintType.Time,
      ValueHintType.DateTime,
      ValueHintType.Duration,
      ValueHintType.Percent,
      ValueHintType.Currency,
      ValueHintType.Slider,
      ValueHintType.ProgressBar,
      ValueHintType.Scale
    ];
    exports2.BooleanHintValueTypes = [ValueHintType.Toggle];
    exports2.ObjectHintValueTypes = [ValueHintType.Person, ValueHintType.Reference, ValueHintType.SelectList];
    exports2.AutocompleteHintValueTypes = [ValueHintType.SelectList, ValueHintType.Reference];
    var CurrencyFormat;
    (function(CurrencyFormat2) {
      CurrencyFormat2["Currency"] = "currency";
      CurrencyFormat2["Accounting"] = "accounting";
      CurrencyFormat2["Financial"] = "financial";
    })(CurrencyFormat || (exports2.CurrencyFormat = CurrencyFormat = {}));
    var ScaleIconSet;
    (function(ScaleIconSet2) {
      ScaleIconSet2["Star"] = "star";
      ScaleIconSet2["Circle"] = "circle";
      ScaleIconSet2["Fire"] = "fire";
      ScaleIconSet2["Bug"] = "bug";
      ScaleIconSet2["Diamond"] = "diamond";
      ScaleIconSet2["Bell"] = "bell";
      ScaleIconSet2["ThumbsUp"] = "thumbsup";
      ScaleIconSet2["Heart"] = "heart";
      ScaleIconSet2["Chili"] = "chili";
      ScaleIconSet2["Smiley"] = "smiley";
      ScaleIconSet2["Lightning"] = "lightning";
      ScaleIconSet2["Currency"] = "currency";
      ScaleIconSet2["Coffee"] = "coffee";
      ScaleIconSet2["Person"] = "person";
      ScaleIconSet2["Battery"] = "battery";
      ScaleIconSet2["Cocktail"] = "cocktail";
      ScaleIconSet2["Cloud"] = "cloud";
      ScaleIconSet2["Sun"] = "sun";
      ScaleIconSet2["Checkmark"] = "checkmark";
      ScaleIconSet2["LightBulb"] = "lightbulb";
    })(ScaleIconSet || (exports2.ScaleIconSet = ScaleIconSet = {}));
    var EmailDisplayType;
    (function(EmailDisplayType2) {
      EmailDisplayType2["IconAndEmail"] = "iconAndEmail";
      EmailDisplayType2["IconOnly"] = "iconOnly";
      EmailDisplayType2["EmailOnly"] = "emailOnly";
    })(EmailDisplayType || (exports2.EmailDisplayType = EmailDisplayType = {}));
    var LinkDisplayType;
    (function(LinkDisplayType2) {
      LinkDisplayType2["IconOnly"] = "iconOnly";
      LinkDisplayType2["Url"] = "url";
      LinkDisplayType2["Title"] = "title";
      LinkDisplayType2["Card"] = "card";
      LinkDisplayType2["Embed"] = "embed";
    })(LinkDisplayType || (exports2.LinkDisplayType = LinkDisplayType = {}));
    var ImageOutline;
    (function(ImageOutline2) {
      ImageOutline2["Disabled"] = "disabled";
      ImageOutline2["Solid"] = "solid";
    })(ImageOutline || (exports2.ImageOutline = ImageOutline = {}));
    var ImageCornerStyle;
    (function(ImageCornerStyle2) {
      ImageCornerStyle2["Rounded"] = "rounded";
      ImageCornerStyle2["Square"] = "square";
    })(ImageCornerStyle || (exports2.ImageCornerStyle = ImageCornerStyle = {}));
    var ImageShapeStyle;
    (function(ImageShapeStyle2) {
      ImageShapeStyle2["Auto"] = "auto";
      ImageShapeStyle2["Circle"] = "circle";
    })(ImageShapeStyle || (exports2.ImageShapeStyle = ImageShapeStyle = {}));
    var DurationUnit;
    (function(DurationUnit2) {
      DurationUnit2["Days"] = "days";
      DurationUnit2["Hours"] = "hours";
      DurationUnit2["Minutes"] = "minutes";
      DurationUnit2["Seconds"] = "seconds";
    })(DurationUnit || (exports2.DurationUnit = DurationUnit = {}));
    exports2.SimpleStringHintValueTypes = [
      ValueHintType.Attachment,
      ValueHintType.Html,
      ValueHintType.Markdown,
      ValueHintType.Url,
      ValueHintType.Email,
      ValueHintType.CodaInternalRichText
    ];
    exports2.PropertyLabelValueTemplate = "{VALUE}";
    var IndexingStrategy;
    (function(IndexingStrategy2) {
      IndexingStrategy2["Standard"] = "standard";
      IndexingStrategy2["Raw"] = "raw";
    })(IndexingStrategy || (exports2.IndexingStrategy = IndexingStrategy = {}));
    var PrincipalType;
    (function(PrincipalType2) {
      PrincipalType2["User"] = "user";
      PrincipalType2["Group"] = "group";
      PrincipalType2["Anyone"] = "anyone";
      PrincipalType2["AllUsers"] = "allUsers";
      PrincipalType2["Domain"] = "domain";
    })(PrincipalType || (exports2.PrincipalType = PrincipalType = {}));
    var PermissionType;
    (function(PermissionType2) {
      PermissionType2["Delegated"] = "delegated";
      PermissionType2["Direct"] = "direct";
    })(PermissionType || (exports2.PermissionType = PermissionType = {}));
    var AttributionNodeType;
    (function(AttributionNodeType2) {
      AttributionNodeType2[AttributionNodeType2["Text"] = 1] = "Text";
      AttributionNodeType2[AttributionNodeType2["Link"] = 2] = "Link";
      AttributionNodeType2[AttributionNodeType2["Image"] = 3] = "Image";
    })(AttributionNodeType || (exports2.AttributionNodeType = AttributionNodeType = {}));
    function makeAttributionNode(node) {
      return node;
    }
    __name(makeAttributionNode, "makeAttributionNode");
    exports2.makeAttributionNode = makeAttributionNode;
    function isObject(val) {
      return Boolean(val && val.type === ValueType2.Object);
    }
    __name(isObject, "isObject");
    exports2.isObject = isObject;
    function isArray(val) {
      return Boolean(val && val.type === ValueType2.Array);
    }
    __name(isArray, "isArray");
    exports2.isArray = isArray;
    function unwrappedSchemaSupportsOptions(schema) {
      return Boolean(schema === null || schema === void 0 ? void 0 : schema.codaType) && [ValueHintType.SelectList, ValueHintType.Reference].includes(schema.codaType);
    }
    __name(unwrappedSchemaSupportsOptions, "unwrappedSchemaSupportsOptions");
    exports2.unwrappedSchemaSupportsOptions = unwrappedSchemaSupportsOptions;
    function maybeSchemaOptionsValue(schema) {
      const unwrappedSchema = maybeUnwrapArraySchema(schema);
      if (unwrappedSchemaSupportsOptions(unwrappedSchema)) {
        return unwrappedSchema.options;
      }
    }
    __name(maybeSchemaOptionsValue, "maybeSchemaOptionsValue");
    exports2.maybeSchemaOptionsValue = maybeSchemaOptionsValue;
    function maybeUnwrapArraySchema(val) {
      if (!isArray(val)) {
        return val;
      }
      if (!isArray(val.items)) {
        return val.items;
      }
    }
    __name(maybeUnwrapArraySchema, "maybeUnwrapArraySchema");
    exports2.maybeUnwrapArraySchema = maybeUnwrapArraySchema;
    function generateSchema(obj) {
      if (Array.isArray(obj)) {
        if (obj.length === 0) {
          throw new Error("Must have representative value.");
        }
        return { type: ValueType2.Array, items: generateSchema(obj[0]) };
      }
      if (typeof obj === "object") {
        const properties = {};
        if (obj === null) {
          return { type: ValueType2.String };
        }
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            properties[key] = generateSchema(obj[key]);
          }
        }
        return { type: ValueType2.Object, properties };
      } else if (typeof obj === "string") {
        return { type: ValueType2.String };
      } else if (typeof obj === "boolean") {
        return { type: ValueType2.Boolean };
      } else if (typeof obj === "number") {
        return { type: ValueType2.Number };
      }
      return (0, ensure_5.ensureUnreachable)(obj);
    }
    __name(generateSchema, "generateSchema");
    exports2.generateSchema = generateSchema;
    function makeSchema(schema) {
      return schema;
    }
    __name(makeSchema, "makeSchema");
    exports2.makeSchema = makeSchema;
    function makeObjectSchema(schemaDef) {
      const schema = { ...schemaDef, type: ValueType2.Object };
      for (const key of Object.keys(schema.properties)) {
        if (key !== "type") {
          const typedKey = key;
          const schemaForOptions = maybeUnwrapArraySchema(schema.properties[key]);
          const optionsValue = schemaForOptions === null || schemaForOptions === void 0 ? void 0 : schemaForOptions.options;
          const optionsFunction = typeof optionsValue === "function" ? optionsValue : void 0;
          schema.properties[typedKey] = (0, object_utils_1.deepCopy)(schema.properties[key]);
          if (optionsFunction) {
            const schemaCopyForOptions = maybeUnwrapArraySchema(schema.properties[typedKey]);
            (0, ensure_2.ensureExists)(schemaCopyForOptions, "deepCopy() broke maybeUnwrapArraySchema?...");
            schemaCopyForOptions.options = optionsFunction;
          }
        }
      }
      validateObjectSchema(schema);
      return schema;
    }
    __name(makeObjectSchema, "makeObjectSchema");
    exports2.makeObjectSchema = makeObjectSchema;
    function validateObjectSchema(schema) {
      if (schema.codaType === ValueHintType.Reference) {
        const { id, identity, primary } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkRequiredFieldInObjectSchema(identity, "identity", schema.codaType);
        checkRequiredFieldInObjectSchema(primary, "displayProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(primary), schema, "displayProperty");
      }
      if (schema.codaType === ValueHintType.Person) {
        const { id } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
      }
      for (const [_propertyKey, propertySchema] of Object.entries(schema.properties)) {
        if (propertySchema.type === ValueType2.Object) {
          validateObjectSchema(propertySchema);
        }
      }
    }
    __name(validateObjectSchema, "validateObjectSchema");
    function checkRequiredFieldInObjectSchema(field, fieldName, codaType) {
      (0, ensure_2.ensureExists)(field, `Objects with codaType "${codaType}" require a "${fieldName}" property in the schema definition.`);
    }
    __name(checkRequiredFieldInObjectSchema, "checkRequiredFieldInObjectSchema");
    function checkSchemaPropertyIsRequired(field, schema, referencedByPropertyName) {
      const { properties, codaType } = schema;
      (0, ensure_1.assertCondition)(properties[field], `${referencedByPropertyName} set to undefined field "${field}"`);
      (0, ensure_1.assertCondition)(properties[field].required, `Field "${field}" must be marked as required in schema with codaType "${codaType}".`);
    }
    __name(checkSchemaPropertyIsRequired, "checkSchemaPropertyIsRequired");
    function normalizeSchemaKey(key) {
      return (0, pascalcase_1.default)(key).replace(/:/g, "_");
    }
    __name(normalizeSchemaKey, "normalizeSchemaKey");
    exports2.normalizeSchemaKey = normalizeSchemaKey;
    function normalizeSchemaKeyPath(key, normalizedProperties) {
      if (normalizedProperties.hasOwnProperty(normalizeSchemaKey(key))) {
        return normalizeSchemaKey(key);
      }
      return key.split(".").map((val) => {
        let partToNormalize = val;
        let partToIgnoreNormalization = "";
        if (val.includes("[")) {
          partToNormalize = val.substring(0, val.indexOf("["));
          partToIgnoreNormalization = val.substring(val.indexOf("["));
        }
        return normalizeSchemaKey(partToNormalize) + partToIgnoreNormalization;
      }).join(".");
    }
    __name(normalizeSchemaKeyPath, "normalizeSchemaKeyPath");
    exports2.normalizeSchemaKeyPath = normalizeSchemaKeyPath;
    function normalizeSchemaPropertyIdentifier(key, normalizedProperties) {
      if (typeof key === "string") {
        return normalizeSchemaKeyPath(key, normalizedProperties);
      }
      const { label, property: value, placeholder, ...rest } = key;
      (0, ensure_3.ensureNever)();
      return {
        property: normalizeSchemaKeyPath(value, normalizedProperties),
        label,
        placeholder
      };
    }
    __name(normalizeSchemaPropertyIdentifier, "normalizeSchemaPropertyIdentifier");
    function normalizeIndexProperty(value, normalizedProperties) {
      if (typeof value === "object" && "strategy" in value) {
        const { property, strategy, ...rest } = value;
        (0, ensure_3.ensureNever)();
        return {
          property: normalizeSchemaPropertyIdentifier(property, normalizedProperties),
          strategy
        };
      }
      return normalizeSchemaPropertyIdentifier(value, normalizedProperties);
    }
    __name(normalizeIndexProperty, "normalizeIndexProperty");
    function normalizeIndexDefinition(index, normalizedProperties) {
      const { properties, contextProperties, popularityRankProperty, ...rest } = index;
      (0, ensure_3.ensureNever)();
      return {
        properties: properties.map((prop) => normalizeIndexProperty(prop, normalizedProperties)),
        contextProperties: contextProperties ? contextProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties)) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0
      };
    }
    __name(normalizeIndexDefinition, "normalizeIndexDefinition");
    function normalizePropertyValuePathIntoSchemaPath(propertyValue) {
      const normalizedValue = propertyValue.split(".").map((val) => {
        return val.replace(/\[(.*?)\]/, ".items");
      }).join(".properties.");
      return normalizedValue;
    }
    __name(normalizePropertyValuePathIntoSchemaPath, "normalizePropertyValuePathIntoSchemaPath");
    exports2.normalizePropertyValuePathIntoSchemaPath = normalizePropertyValuePathIntoSchemaPath;
    function normalizeSchema(schema) {
      if (isArray(schema)) {
        return {
          ...schema,
          type: ValueType2.Array,
          items: normalizeSchema(schema.items)
        };
      } else if (isObject(schema)) {
        return normalizeObjectSchema(schema);
      }
      return { ...schema };
    }
    __name(normalizeSchema, "normalizeSchema");
    exports2.normalizeSchema = normalizeSchema;
    function normalizeObjectSchema(schema) {
      const normalizedProperties = {};
      const {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty,
        featured,
        featuredProperties,
        id,
        identity,
        idProperty,
        parentIdProperty,
        imageProperty,
        includeUnknownProperties,
        linkProperty,
        primary,
        properties,
        snippetProperty,
        subtitleProperties,
        titleProperty,
        type,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        __packId,
        createdAtProperty,
        createdByProperty,
        modifiedAtProperty,
        modifiedByProperty,
        userEmailProperty,
        userIdProperty,
        groupIdProperty,
        memberGroupIdProperty,
        bodyTextProperty,
        popularityRankProperty,
        versionProperty,
        index,
        ...rest
      } = schema;
      (0, ensure_3.ensureNever)();
      for (const key of Object.keys(properties)) {
        const normalizedKey = normalizeSchemaKey(key);
        const property = properties[key];
        const { displayName, fixedId, fromKey, mutable, originalKey, required } = property;
        if (originalKey) {
          throw new Error("Original key is only for internal use.");
        }
        const normalizedPropertyAttrs = {
          displayName,
          fixedId,
          fromKey: fromKey || (normalizedKey !== key ? key : void 0),
          mutable,
          originalKey: key,
          required
        };
        normalizedProperties[normalizedKey] = Object.assign(normalizeSchema(property), normalizedPropertyAttrs);
      }
      return {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty: displayProperty ? normalizeSchemaKey(displayProperty) : void 0,
        featured: featured ? featured.map(normalizeSchemaKey) : void 0,
        featuredProperties: featuredProperties ? featuredProperties.map(normalizeSchemaKey) : void 0,
        id: id ? normalizeSchemaKey(id) : void 0,
        identity,
        idProperty: idProperty ? normalizeSchemaKey(idProperty) : void 0,
        parentIdProperty: parentIdProperty ? normalizeSchemaKey(parentIdProperty) : void 0,
        imageProperty: imageProperty ? normalizeSchemaPropertyIdentifier(imageProperty, normalizedProperties) : void 0,
        includeUnknownProperties,
        linkProperty: linkProperty ? normalizeSchemaPropertyIdentifier(linkProperty, normalizedProperties) : void 0,
        primary: primary ? normalizeSchemaKey(primary) : void 0,
        properties: normalizedProperties,
        snippetProperty: snippetProperty ? normalizeSchemaPropertyIdentifier(snippetProperty, normalizedProperties) : void 0,
        subtitleProperties: subtitleProperties ? subtitleProperties.map((subProp) => normalizeSchemaPropertyIdentifier(subProp, normalizedProperties)) : void 0,
        titleProperty: titleProperty ? normalizeSchemaPropertyIdentifier(titleProperty, normalizedProperties) : void 0,
        createdAtProperty: createdAtProperty ? normalizeSchemaPropertyIdentifier(createdAtProperty, normalizedProperties) : void 0,
        createdByProperty: createdByProperty ? normalizeSchemaPropertyIdentifier(createdByProperty, normalizedProperties) : void 0,
        modifiedAtProperty: modifiedAtProperty ? normalizeSchemaPropertyIdentifier(modifiedAtProperty, normalizedProperties) : void 0,
        modifiedByProperty: modifiedByProperty ? normalizeSchemaPropertyIdentifier(modifiedByProperty, normalizedProperties) : void 0,
        userEmailProperty: userEmailProperty ? normalizeSchemaPropertyIdentifier(userEmailProperty, normalizedProperties) : void 0,
        userIdProperty: userIdProperty ? normalizeSchemaPropertyIdentifier(userIdProperty, normalizedProperties) : void 0,
        groupIdProperty: groupIdProperty ? normalizeSchemaPropertyIdentifier(groupIdProperty, normalizedProperties) : void 0,
        memberGroupIdProperty: memberGroupIdProperty ? normalizeSchemaPropertyIdentifier(memberGroupIdProperty, normalizedProperties) : void 0,
        bodyTextProperty: bodyTextProperty ? normalizeSchemaPropertyIdentifier(bodyTextProperty, normalizedProperties) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0,
        versionProperty: versionProperty ? normalizeSchemaPropertyIdentifier(versionProperty, normalizedProperties) : void 0,
        index: index ? normalizeIndexDefinition(index, normalizedProperties) : void 0,
        type: ValueType2.Object
      };
    }
    __name(normalizeObjectSchema, "normalizeObjectSchema");
    exports2.normalizeObjectSchema = normalizeObjectSchema;
    function makeReferenceSchemaFromObjectSchema(schema, identityName) {
      const { type, id, primary, identity, properties, options, requireForUpdates } = (0, migration_1.objectSchemaHelper)(schema);
      const { mutable } = schema;
      (0, ensure_2.ensureExists)(identity || identityName, "Source schema must have an identity field, or you must provide an identity name for the reference.");
      const validId = (0, ensure_2.ensureExists)(id);
      const referenceProperties = { [validId]: properties[validId] };
      if (primary && primary !== id) {
        (0, ensure_2.ensureExists)(properties[primary], `Display property "${primary}" must refer to a valid property schema.`);
        referenceProperties[primary] = properties[primary];
      }
      const referenceSchema = {
        codaType: ValueHintType.Reference,
        displayProperty: primary,
        identity: identity || { name: (0, ensure_2.ensureExists)(identityName) },
        idProperty: id,
        mutable,
        options,
        properties: referenceProperties,
        type,
        requireForUpdates
      };
      return makeObjectSchema(referenceSchema);
    }
    __name(makeReferenceSchemaFromObjectSchema, "makeReferenceSchemaFromObjectSchema");
    exports2.makeReferenceSchemaFromObjectSchema = makeReferenceSchemaFromObjectSchema;
    function withIdentity(schema, identityName) {
      return makeObjectSchema({
        ...(0, object_utils_1.deepCopy)(schema),
        identity: { name: (0, ensure_4.ensureNonEmptyString)(identityName) }
      });
    }
    __name(withIdentity, "withIdentity");
    exports2.withIdentity = withIdentity;
    function throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema, parentKey) {
      if (!dynamicSchema) {
        return;
      }
      if (Array.isArray(dynamicSchema)) {
        dynamicSchema.forEach((item) => throwOnDynamicSchemaWithJsOptionsFunction(item));
        return;
      }
      if (typeof dynamicSchema === "object") {
        for (const key of Object.keys(dynamicSchema)) {
          throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema[key], key);
        }
      }
      if (typeof dynamicSchema === "function" && parentKey === "options") {
        throw new Error('Sync tables with dynamic schemas must use "options: OptionsType.Dynamic" instead of "options: () => {...}');
      }
    }
    __name(throwOnDynamicSchemaWithJsOptionsFunction, "throwOnDynamicSchemaWithJsOptionsFunction");
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = throwOnDynamicSchemaWithJsOptionsFunction;
  }
});

// node_modules/clone/clone.js
var require_clone = __commonJS({
  "node_modules/clone/clone.js"(exports2, module2) {
    init_crypto_shim();
    var clone = function() {
      "use strict";
      function _instanceof(obj, type) {
        return type != null && obj instanceof type;
      }
      __name(_instanceof, "_instanceof");
      var nativeMap;
      try {
        nativeMap = Map;
      } catch (_) {
        nativeMap = /* @__PURE__ */ __name(function() {
        }, "nativeMap");
      }
      var nativeSet;
      try {
        nativeSet = Set;
      } catch (_) {
        nativeSet = /* @__PURE__ */ __name(function() {
        }, "nativeSet");
      }
      var nativePromise;
      try {
        nativePromise = Promise;
      } catch (_) {
        nativePromise = /* @__PURE__ */ __name(function() {
        }, "nativePromise");
      }
      function clone2(parent, circular, depth, prototype, includeNonEnumerable) {
        if (typeof circular === "object") {
          depth = circular.depth;
          prototype = circular.prototype;
          includeNonEnumerable = circular.includeNonEnumerable;
          circular = circular.circular;
        }
        var allParents = [];
        var allChildren = [];
        var useBuffer = typeof Buffer != "undefined";
        if (typeof circular == "undefined")
          circular = true;
        if (typeof depth == "undefined")
          depth = Infinity;
        function _clone(parent2, depth2) {
          if (parent2 === null)
            return null;
          if (depth2 === 0)
            return parent2;
          var child;
          var proto;
          if (typeof parent2 != "object") {
            return parent2;
          }
          if (_instanceof(parent2, nativeMap)) {
            child = new nativeMap();
          } else if (_instanceof(parent2, nativeSet)) {
            child = new nativeSet();
          } else if (_instanceof(parent2, nativePromise)) {
            child = new nativePromise(function(resolve, reject) {
              parent2.then(function(value) {
                resolve(_clone(value, depth2 - 1));
              }, function(err) {
                reject(_clone(err, depth2 - 1));
              });
            });
          } else if (clone2.__isArray(parent2)) {
            child = [];
          } else if (clone2.__isRegExp(parent2)) {
            child = new RegExp(parent2.source, __getRegExpFlags(parent2));
            if (parent2.lastIndex)
              child.lastIndex = parent2.lastIndex;
          } else if (clone2.__isDate(parent2)) {
            child = new Date(parent2.getTime());
          } else if (useBuffer && Buffer.isBuffer(parent2)) {
            if (Buffer.allocUnsafe) {
              child = Buffer.allocUnsafe(parent2.length);
            } else {
              child = new Buffer(parent2.length);
            }
            parent2.copy(child);
            return child;
          } else if (_instanceof(parent2, Error)) {
            child = Object.create(parent2);
          } else {
            if (typeof prototype == "undefined") {
              proto = Object.getPrototypeOf(parent2);
              child = Object.create(proto);
            } else {
              child = Object.create(prototype);
              proto = prototype;
            }
          }
          if (circular) {
            var index = allParents.indexOf(parent2);
            if (index != -1) {
              return allChildren[index];
            }
            allParents.push(parent2);
            allChildren.push(child);
          }
          if (_instanceof(parent2, nativeMap)) {
            parent2.forEach(function(value, key) {
              var keyChild = _clone(key, depth2 - 1);
              var valueChild = _clone(value, depth2 - 1);
              child.set(keyChild, valueChild);
            });
          }
          if (_instanceof(parent2, nativeSet)) {
            parent2.forEach(function(value) {
              var entryChild = _clone(value, depth2 - 1);
              child.add(entryChild);
            });
          }
          for (var i in parent2) {
            var attrs;
            if (proto) {
              attrs = Object.getOwnPropertyDescriptor(proto, i);
            }
            if (attrs && attrs.set == null) {
              continue;
            }
            child[i] = _clone(parent2[i], depth2 - 1);
          }
          if (Object.getOwnPropertySymbols) {
            var symbols = Object.getOwnPropertySymbols(parent2);
            for (var i = 0; i < symbols.length; i++) {
              var symbol = symbols[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, symbol);
              if (descriptor && !descriptor.enumerable && !includeNonEnumerable) {
                continue;
              }
              child[symbol] = _clone(parent2[symbol], depth2 - 1);
              if (!descriptor.enumerable) {
                Object.defineProperty(child, symbol, {
                  enumerable: false
                });
              }
            }
          }
          if (includeNonEnumerable) {
            var allPropertyNames = Object.getOwnPropertyNames(parent2);
            for (var i = 0; i < allPropertyNames.length; i++) {
              var propertyName = allPropertyNames[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, propertyName);
              if (descriptor && descriptor.enumerable) {
                continue;
              }
              child[propertyName] = _clone(parent2[propertyName], depth2 - 1);
              Object.defineProperty(child, propertyName, {
                enumerable: false
              });
            }
          }
          return child;
        }
        __name(_clone, "_clone");
        return _clone(parent, depth);
      }
      __name(clone2, "clone");
      clone2.clonePrototype = /* @__PURE__ */ __name(function clonePrototype(parent) {
        if (parent === null)
          return null;
        var c = /* @__PURE__ */ __name(function() {
        }, "c");
        c.prototype = parent;
        return new c();
      }, "clonePrototype");
      function __objToStr(o) {
        return Object.prototype.toString.call(o);
      }
      __name(__objToStr, "__objToStr");
      clone2.__objToStr = __objToStr;
      function __isDate(o) {
        return typeof o === "object" && __objToStr(o) === "[object Date]";
      }
      __name(__isDate, "__isDate");
      clone2.__isDate = __isDate;
      function __isArray(o) {
        return typeof o === "object" && __objToStr(o) === "[object Array]";
      }
      __name(__isArray, "__isArray");
      clone2.__isArray = __isArray;
      function __isRegExp(o) {
        return typeof o === "object" && __objToStr(o) === "[object RegExp]";
      }
      __name(__isRegExp, "__isRegExp");
      clone2.__isRegExp = __isRegExp;
      function __getRegExpFlags(re) {
        var flags = "";
        if (re.global)
          flags += "g";
        if (re.ignoreCase)
          flags += "i";
        if (re.multiline)
          flags += "m";
        return flags;
      }
      __name(__getRegExpFlags, "__getRegExpFlags");
      clone2.__getRegExpFlags = __getRegExpFlags;
      return clone2;
    }();
    if (typeof module2 === "object" && module2.exports) {
      module2.exports = clone;
    }
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = SyntaxError;
  }
});

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = TypeError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = URIError;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (sym in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = Object.getOwnPropertyDescriptor(obj, sym);
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module2.exports = /* @__PURE__ */ __name(function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    }, "hasNativeSymbols");
  }
});

// node_modules/has-proto/index.js
var require_has_proto = __commonJS({
  "node_modules/has-proto/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var test = {
      __proto__: null,
      foo: {}
    };
    var $Object = Object;
    module2.exports = /* @__PURE__ */ __name(function hasProto() {
      return { __proto__: test }.foo === test.foo && !(test instanceof $Object);
    }, "hasProto");
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = /* @__PURE__ */ __name(function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    }, "concatty");
    var slicy = /* @__PURE__ */ __name(function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    }, "slicy");
    var joiny = /* @__PURE__ */ __name(function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    }, "joiny");
    module2.exports = /* @__PURE__ */ __name(function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = /* @__PURE__ */ __name(function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      }, "binder");
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = /* @__PURE__ */ __name(function Empty2() {
        }, "Empty");
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    }, "bind");
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module2.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var undefined2;
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = Object.getOwnPropertyDescriptor;
    if ($gOPD) {
      try {
        $gOPD({}, "");
      } catch (e) {
        $gOPD = null;
      }
    }
    var throwTypeError = /* @__PURE__ */ __name(function() {
      throw new $TypeError();
    }, "throwTypeError");
    var ThrowTypeError = $gOPD ? function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    }() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var hasProto = require_has_proto()();
    var getProto = Object.getPrototypeOf || (hasProto ? function(x) {
      return x.__proto__;
    } : null);
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": Object,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = /* @__PURE__ */ __name(function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    }, "doEval");
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call(Function.call, Array.prototype.concat);
    var $spliceApply = bind.call(Function.apply, Array.prototype.splice);
    var $replace = bind.call(Function.call, String.prototype.replace);
    var $strSlice = bind.call(Function.call, String.prototype.slice);
    var $exec = bind.call(Function.call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = /* @__PURE__ */ __name(function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    }, "stringToPath");
    var getBaseIntrinsic = /* @__PURE__ */ __name(function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    }, "getBaseIntrinsic");
    module2.exports = /* @__PURE__ */ __name(function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void 0;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    }, "GetIntrinsic");
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var $defineProperty = GetIntrinsic("%Object.defineProperty%", true) || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module2.exports = $defineProperty;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var $gOPD = GetIntrinsic("%Object.getOwnPropertyDescriptor%", true);
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module2.exports = $gOPD;
  }
});

// node_modules/define-data-property/index.js
var require_define_data_property = __commonJS({
  "node_modules/define-data-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var gopd = require_gopd();
    module2.exports = /* @__PURE__ */ __name(function defineDataProperty(obj, property, value) {
      if (!obj || typeof obj !== "object" && typeof obj !== "function") {
        throw new $TypeError("`obj` must be an object or a function`");
      }
      if (typeof property !== "string" && typeof property !== "symbol") {
        throw new $TypeError("`property` must be a string or a symbol`");
      }
      if (arguments.length > 3 && typeof arguments[3] !== "boolean" && arguments[3] !== null) {
        throw new $TypeError("`nonEnumerable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 4 && typeof arguments[4] !== "boolean" && arguments[4] !== null) {
        throw new $TypeError("`nonWritable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 5 && typeof arguments[5] !== "boolean" && arguments[5] !== null) {
        throw new $TypeError("`nonConfigurable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 6 && typeof arguments[6] !== "boolean") {
        throw new $TypeError("`loose`, if provided, must be a boolean");
      }
      var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
      var nonWritable = arguments.length > 4 ? arguments[4] : null;
      var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
      var loose = arguments.length > 6 ? arguments[6] : false;
      var desc = !!gopd && gopd(obj, property);
      if ($defineProperty) {
        $defineProperty(obj, property, {
          configurable: nonConfigurable === null && desc ? desc.configurable : !nonConfigurable,
          enumerable: nonEnumerable === null && desc ? desc.enumerable : !nonEnumerable,
          value,
          writable: nonWritable === null && desc ? desc.writable : !nonWritable
        });
      } else if (loose || !nonEnumerable && !nonWritable && !nonConfigurable) {
        obj[property] = value;
      } else {
        throw new $SyntaxError("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
      }
    }, "defineDataProperty");
  }
});

// node_modules/has-property-descriptors/index.js
var require_has_property_descriptors = __commonJS({
  "node_modules/has-property-descriptors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var hasPropertyDescriptors = /* @__PURE__ */ __name(function hasPropertyDescriptors2() {
      return !!$defineProperty;
    }, "hasPropertyDescriptors");
    hasPropertyDescriptors.hasArrayLengthDefineBug = /* @__PURE__ */ __name(function hasArrayLengthDefineBug() {
      if (!$defineProperty) {
        return null;
      }
      try {
        return $defineProperty([], "length", { value: 1 }).length !== 1;
      } catch (e) {
        return true;
      }
    }, "hasArrayLengthDefineBug");
    module2.exports = hasPropertyDescriptors;
  }
});

// node_modules/set-function-length/index.js
var require_set_function_length = __commonJS({
  "node_modules/set-function-length/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var define = require_define_data_property();
    var hasDescriptors = require_has_property_descriptors()();
    var gOPD = require_gopd();
    var $TypeError = require_type();
    var $floor = GetIntrinsic("%Math.floor%");
    module2.exports = /* @__PURE__ */ __name(function setFunctionLength(fn, length) {
      if (typeof fn !== "function") {
        throw new $TypeError("`fn` is not a function");
      }
      if (typeof length !== "number" || length < 0 || length > 4294967295 || $floor(length) !== length) {
        throw new $TypeError("`length` must be a positive 32-bit integer");
      }
      var loose = arguments.length > 2 && !!arguments[2];
      var functionLengthIsConfigurable = true;
      var functionLengthIsWritable = true;
      if ("length" in fn && gOPD) {
        var desc = gOPD(fn, "length");
        if (desc && !desc.configurable) {
          functionLengthIsConfigurable = false;
        }
        if (desc && !desc.writable) {
          functionLengthIsWritable = false;
        }
      }
      if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
        if (hasDescriptors) {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length,
            true,
            true
          );
        } else {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length
          );
        }
      }
      return fn;
    }, "setFunctionLength");
  }
});

// node_modules/call-bind/index.js
var require_call_bind = __commonJS({
  "node_modules/call-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var GetIntrinsic = require_get_intrinsic();
    var setFunctionLength = require_set_function_length();
    var $TypeError = require_type();
    var $apply = GetIntrinsic("%Function.prototype.apply%");
    var $call = GetIntrinsic("%Function.prototype.call%");
    var $reflectApply = GetIntrinsic("%Reflect.apply%", true) || bind.call($call, $apply);
    var $defineProperty = require_es_define_property();
    var $max = GetIntrinsic("%Math.max%");
    module2.exports = /* @__PURE__ */ __name(function callBind(originalFunction) {
      if (typeof originalFunction !== "function") {
        throw new $TypeError("a function is required");
      }
      var func = $reflectApply(bind, $call, arguments);
      return setFunctionLength(
        func,
        1 + $max(0, originalFunction.length - (arguments.length - 1)),
        true
      );
    }, "callBind");
    var applyBind = /* @__PURE__ */ __name(function applyBind2() {
      return $reflectApply(bind, $apply, arguments);
    }, "applyBind");
    if ($defineProperty) {
      $defineProperty(module2.exports, "apply", { value: applyBind });
    } else {
      module2.exports.apply = applyBind;
    }
  }
});

// node_modules/call-bind/callBound.js
var require_callBound = __commonJS({
  "node_modules/call-bind/callBound.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBind = require_call_bind();
    var $indexOf = callBind(GetIntrinsic("String.prototype.indexOf"));
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = GetIntrinsic(name, !!allowMissing);
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBind(intrinsic);
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/object-inspect/util.inspect.js"(exports2, module2) {
    init_crypto_shim();
    module2.exports = require("util").inspect;
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports2, module2) {
    init_crypto_shim();
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    __name(addNumericSeparator, "addNumericSeparator");
    var utilInspect = require_util_inspect();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    var quotes = {
      __proto__: null,
      "double": '"',
      single: "'"
    };
    var quoteREs = {
      __proto__: null,
      "double": /(["\\])/g,
      single: /(['\\])/g
    };
    module2.exports = /* @__PURE__ */ __name(function inspect_(obj, options, depth, seen) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && !has(quotes, opts.quoteStyle)) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
      }
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(opts, depth);
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        if (from) {
          seen = $arrSlice.call(seen);
          seen.push(from);
        }
        if (noIndent) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          return inspect_(value, newOpts, depth + 1, seen);
        }
        return inspect_(value, opts, depth + 1, seen);
      }
      __name(inspect, "inspect");
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var keys = arrObjKeys(obj, inspect);
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        var xs = arrObjKeys(obj, inspect);
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect(obj.cause), parts), ", ") + " }";
        }
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
          });
        }
        return collectionOf("Map", mapSize.call(obj), mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        if (setForEach) {
          setForEach.call(obj, function(value) {
            setParts.push(inspect(value, obj));
          });
        }
        return collectionOf("Set", setSize.call(obj), setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var ys = arrObjKeys(obj, inspect);
        var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = obj instanceof Object ? "" : "null prototype";
        var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    }, "inspect_");
    function wrapQuotes(s, defaultStyle, opts) {
      var style = opts.quoteStyle || defaultStyle;
      var quoteChar = quotes[style];
      return quoteChar + s + quoteChar;
    }
    __name(wrapQuotes, "wrapQuotes");
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    __name(quote, "quote");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isBoolean, "isBoolean");
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isSymbol, "isSymbol");
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isBigInt, "isBigInt");
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    __name(has, "has");
    function toStr(obj) {
      return objectToString.call(obj);
    }
    __name(toStr, "toStr");
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    __name(nameOf, "nameOf");
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    __name(indexOf, "indexOf");
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    __name(isMap, "isMap");
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakMap, "isWeakMap");
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakRef, "isWeakRef");
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    __name(isSet, "isSet");
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakSet, "isWeakSet");
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    __name(isElement, "isElement");
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var quoteRE = quoteREs[opts.quoteStyle || "single"];
      quoteRE.lastIndex = 0;
      var s = $replace.call($replace.call(str, quoteRE, "\\$1"), /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    __name(inspectString, "inspectString");
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    __name(lowbyte, "lowbyte");
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    __name(markBoxed, "markBoxed");
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    __name(weakCollectionOf, "weakCollectionOf");
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    __name(collectionOf, "collectionOf");
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    __name(singleLineValues, "singleLineValues");
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    __name(getIndent, "getIndent");
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    __name(indentedJoin, "indentedJoin");
    function arrObjKeys(obj, inspect) {
      var isArr = isArray(obj);
      var xs = [];
      if (isArr) {
        xs.length = obj.length;
        for (var i = 0; i < obj.length; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
    __name(arrObjKeys, "arrObjKeys");
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_callBound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $Map = GetIntrinsic("%Map%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var listGetNode = /* @__PURE__ */ __name(function(list, key) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) !== null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          curr.next = /** @type {NonNullable<typeof list.next>} */
          list.next;
          list.next = curr;
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('.').ListNode<typeof value>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      return !!listGetNode(objects, key);
    }, "listHas");
    module2.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $wm;
      var $m;
      var $o;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        get: function(key) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if ($wm) {
              return $weakMapGet($wm, key);
            }
          } else if ($Map) {
            if ($m) {
              return $mapGet($m, key);
            }
          } else {
            if ($o) {
              return listGet($o, key);
            }
          }
        },
        has: function(key) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if ($wm) {
              return $weakMapHas($wm, key);
            }
          } else if ($Map) {
            if ($m) {
              return $mapHas($m, key);
            }
          } else {
            if ($o) {
              return listHas($o, key);
            }
          }
          return false;
        },
        set: function(key, value) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if (!$wm) {
              $wm = new $WeakMap();
            }
            $weakMapSet($wm, key, value);
          } else if ($Map) {
            if (!$m) {
              $m = new $Map();
            }
            $mapSet($m, key, value);
          } else {
            if (!$o) {
              $o = { key: {}, next: null };
            }
            listSet($o, key, value);
          }
        }
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
    module2.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: function(value) {
          return replace.call(value, percentTwenties, "+");
        },
        RFC3986: function(value) {
          return String(value);
        }
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var hexTable = function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
      }
      return array;
    }();
    var compactQueue = /* @__PURE__ */ __name(function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          for (var j = 0; j < obj.length; ++j) {
            if (typeof obj[j] !== "undefined") {
              compacted.push(obj[j]);
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    }, "compactQueue");
    var arrayToObject = /* @__PURE__ */ __name(function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      for (var i = 0; i < source.length; ++i) {
        if (typeof source[i] !== "undefined") {
          obj[i] = source[i];
        }
      }
      return obj;
    }, "arrayToObject");
    var merge = /* @__PURE__ */ __name(function merge2(target, source, options) {
      if (!source) {
        return target;
      }
      if (typeof source !== "object") {
        if (isArray(target)) {
          target.push(source);
        } else if (target && typeof target === "object") {
          if (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source)) {
            target[source] = true;
          }
        } else {
          return [target, source];
        }
        return target;
      }
      if (!target || typeof target !== "object") {
        return [target].concat(source);
      }
      var mergeTarget = target;
      if (isArray(target) && !isArray(source)) {
        mergeTarget = arrayToObject(target, options);
      }
      if (isArray(target) && isArray(source)) {
        source.forEach(function(item, i) {
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge2(targetItem, item, options);
            } else {
              target.push(item);
            }
          } else {
            target[i] = item;
          }
        });
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          acc[key] = merge2(acc[key], value, options);
        } else {
          acc[key] = value;
        }
        return acc;
      }, mergeTarget);
    }, "merge");
    var assign = /* @__PURE__ */ __name(function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        acc[key] = source[key];
        return acc;
      }, target);
    }, "assignSingleSource");
    var decode = /* @__PURE__ */ __name(function(str, decoder, charset) {
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    }, "decode");
    var encode = /* @__PURE__ */ __name(function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(str);
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
          return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
        });
      }
      var out = "";
      for (var i = 0; i < string.length; ++i) {
        var c = string.charCodeAt(i);
        if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41)) {
          out += string.charAt(i);
          continue;
        }
        if (c < 128) {
          out = out + hexTable[c];
          continue;
        }
        if (c < 2048) {
          out = out + (hexTable[192 | c >> 6] + hexTable[128 | c & 63]);
          continue;
        }
        if (c < 55296 || c >= 57344) {
          out = out + (hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63]);
          continue;
        }
        i += 1;
        c = 65536 + ((c & 1023) << 10 | string.charCodeAt(i) & 1023);
        out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
      }
      return out;
    }, "encode");
    var compact = /* @__PURE__ */ __name(function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = [];
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && refs.indexOf(val) === -1) {
            queue.push({ obj, prop: key });
            refs.push(val);
          }
        }
      }
      compactQueue(queue);
      return value;
    }, "compact");
    var isRegExp = /* @__PURE__ */ __name(function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    }, "isRegExp");
    var isBuffer = /* @__PURE__ */ __name(function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
    }, "isBuffer");
    var combine = /* @__PURE__ */ __name(function combine2(a, b) {
      return [].concat(a, b);
    }, "combine");
    var maybeMap = /* @__PURE__ */ __name(function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped.push(fn(val[i]));
        }
        return mapped;
      }
      return fn(val);
    }, "maybeMap");
    module2.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isRegExp,
      maybeMap,
      merge
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: /* @__PURE__ */ __name(function brackets(prefix) {
        return prefix + "[]";
      }, "brackets"),
      comma: "comma",
      indices: /* @__PURE__ */ __name(function indices(prefix, key) {
        return prefix + "[" + key + "]";
      }, "indices"),
      repeat: /* @__PURE__ */ __name(function repeat(prefix) {
        return prefix;
      }, "repeat")
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = /* @__PURE__ */ __name(function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    }, "pushToArray");
    var toISO = Date.prototype.toISOString;
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      charset: "utf-8",
      charsetSentinel: false,
      delimiter: "&",
      encode: true,
      encoder: utils.encode,
      encodeValuesOnly: false,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: /* @__PURE__ */ __name(function serializeDate(date) {
        return toISO.call(date);
      }, "serializeDate"),
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = /* @__PURE__ */ __name(function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    }, "isNonNullishPrimitive");
    var sentinel = {};
    var stringify = /* @__PURE__ */ __name(function stringify2(object, prefix, generateArrayPrefix, commaRoundTrip, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel) {
      var obj = object;
      var tmpSc = sideChannel;
      var step = 0;
      var findFlag = false;
      while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
        var pos = tmpSc.get(object);
        step += 1;
        if (typeof pos !== "undefined") {
          if (pos === step) {
            throw new RangeError("Cyclic object value");
          } else {
            findFlag = true;
          }
        }
        if (typeof tmpSc.get(sentinel) === "undefined") {
          step = 0;
        }
      }
      if (typeof filter === "function") {
        obj = filter(prefix, obj);
      } else if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          if (value2 instanceof Date) {
            return serializeDate(value2);
          }
          return value2;
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix;
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encodeValuesOnly && encoder) {
          obj = utils.maybeMap(obj, encoder);
        }
        objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? prefix + "[]" : prefix;
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && typeof key.value !== "undefined" ? key.value : obj[key];
        if (skipNulls && value === null) {
          continue;
        }
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, key) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + key : "[" + key + "]");
        sideChannel.set(object, step);
        var valueSideChannel = getSideChannel();
        valueSideChannel.set(sentinel, sideChannel);
        pushToArray(values, stringify2(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          strictNullHandling,
          skipNulls,
          generateArrayPrefix === "comma" && encodeValuesOnly && isArray(obj) ? null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          valueSideChannel
        ));
      }
      return values;
    }, "stringify");
    var normalizeStringifyOptions = /* @__PURE__ */ __name(function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeStringifyOptions");
    module2.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter;
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var arrayFormat;
      if (opts && opts.arrayFormat in arrayPrefixGenerators) {
        arrayFormat = opts.arrayFormat;
      } else if (opts && "indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = "indices";
      }
      var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
      if (opts && "commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var commaRoundTrip = generateArrayPrefix === "comma" && opts && opts.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (options.skipNulls && obj[key] === null) {
          continue;
        }
        pushToArray(keys, stringify(
          obj[key],
          key,
          generateArrayPrefix,
          commaRoundTrip,
          options.strictNullHandling,
          options.skipNulls,
          options.encode ? options.encoder : null,
          options.filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B&";
        } else {
          prefix += "utf8=%E2%9C%93&";
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var defaults = {
      allowDots: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictNullHandling: false
    };
    var interpretNumericEntities = /* @__PURE__ */ __name(function(str) {
      return str.replace(/&#(\d+);/g, function($0, numberStr) {
        return String.fromCharCode(parseInt(numberStr, 10));
      });
    }, "interpretNumericEntities");
    var parseArrayValue = /* @__PURE__ */ __name(function(val, options) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        return val.split(",");
      }
      return val;
    }, "parseArrayValue");
    var isoSentinel = "utf8=%26%2310003%3B";
    var charsetSentinel = "utf8=%E2%9C%93";
    var parseValues = /* @__PURE__ */ __name(function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var parts = cleanStr.split(options.delimiter, limit);
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            if (parts[i] === charsetSentinel) {
              charset = "utf-8";
            } else if (parts[i] === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
        var key, val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          val = utils.maybeMap(
            parseArrayValue(part.slice(pos + 1), options),
            function(encodedVal) {
              return options.decoder(encodedVal, defaults.decoder, charset, "value");
            }
          );
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = interpretNumericEntities(val);
        }
        if (part.indexOf("[]=") > -1) {
          val = isArray(val) ? [val] : val;
        }
        if (has.call(obj, key)) {
          obj[key] = utils.combine(obj[key], val);
        } else {
          obj[key] = val;
        }
      }
      return obj;
    }, "parseQueryStringValues");
    var parseObject = /* @__PURE__ */ __name(function(chain, val, options, valuesParsed) {
      var leaf = valuesParsed ? val : parseArrayValue(val, options);
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          obj = [].concat(leaf);
        } else {
          obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var cleanRoot = root.charAt(0) === "[" && root.charAt(root.length - 1) === "]" ? root.slice(1, -1) : root;
          var index = parseInt(cleanRoot, 10);
          if (!options.parseArrays && cleanRoot === "") {
            obj = { 0: leaf };
          } else if (!isNaN(index) && root !== cleanRoot && String(index) === cleanRoot && index >= 0 && (options.parseArrays && index <= options.arrayLimit)) {
            obj = [];
            obj[index] = leaf;
          } else if (cleanRoot !== "__proto__") {
            obj[cleanRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    }, "parseObject");
    var parseKeys = /* @__PURE__ */ __name(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
      var brackets = /(\[[^[\]]*])/;
      var child = /(\[[^[\]]*])/g;
      var segment = options.depth > 0 && brackets.exec(key);
      var parent = segment ? key.slice(0, segment.index) : key;
      var keys = [];
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(parent);
      }
      var i = 0;
      while (options.depth > 0 && (segment = child.exec(key)) !== null && i < options.depth) {
        i += 1;
        if (!options.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(segment[1]);
      }
      if (segment) {
        keys.push("[" + key.slice(segment.index) + "]");
      }
      return parseObject(keys, val, options, valuesParsed);
    }, "parseQueryStringKeys");
    var normalizeParseOptions = /* @__PURE__ */ __name(function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.decoder !== null && opts.decoder !== void 0 && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      return {
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeParseOptions");
    module2.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      }
      var tempObj = typeof str === "string" ? parseValues(str, options) : str;
      var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
        obj = utils.merge(obj, newObj, options);
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var stringify = require_stringify();
    var parse = require_parse();
    var formats = require_formats();
    module2.exports = {
      formats,
      parse,
      stringify
    };
  }
});

// node_modules/requires-port/index.js
var require_requires_port = __commonJS({
  "node_modules/requires-port/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function required(port, protocol) {
      protocol = protocol.split(":")[0];
      port = +port;
      if (!port)
        return false;
      switch (protocol) {
        case "http":
        case "ws":
          return port !== 80;
        case "https":
        case "wss":
          return port !== 443;
        case "ftp":
          return port !== 21;
        case "gopher":
          return port !== 70;
        case "file":
          return false;
      }
      return port !== 0;
    }, "required");
  }
});

// node_modules/querystringify/index.js
var require_querystringify = __commonJS({
  "node_modules/querystringify/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var has = Object.prototype.hasOwnProperty;
    var undef;
    function decode(input) {
      try {
        return decodeURIComponent(input.replace(/\+/g, " "));
      } catch (e) {
        return null;
      }
    }
    __name(decode, "decode");
    function encode(input) {
      try {
        return encodeURIComponent(input);
      } catch (e) {
        return null;
      }
    }
    __name(encode, "encode");
    function querystring(query) {
      var parser = /([^=?#&]+)=?([^&]*)/g, result = {}, part;
      while (part = parser.exec(query)) {
        var key = decode(part[1]), value = decode(part[2]);
        if (key === null || value === null || key in result)
          continue;
        result[key] = value;
      }
      return result;
    }
    __name(querystring, "querystring");
    function querystringify(obj, prefix) {
      prefix = prefix || "";
      var pairs = [], value, key;
      if ("string" !== typeof prefix)
        prefix = "?";
      for (key in obj) {
        if (has.call(obj, key)) {
          value = obj[key];
          if (!value && (value === null || value === undef || isNaN(value))) {
            value = "";
          }
          key = encode(key);
          value = encode(value);
          if (key === null || value === null)
            continue;
          pairs.push(key + "=" + value);
        }
      }
      return pairs.length ? prefix + pairs.join("&") : "";
    }
    __name(querystringify, "querystringify");
    exports2.stringify = querystringify;
    exports2.parse = querystring;
  }
});

// node_modules/url-parse/index.js
var require_url_parse = __commonJS({
  "node_modules/url-parse/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var required = require_requires_port();
    var qs = require_querystringify();
    var controlOrWhitespace = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
    var CRHTLF = /[\n\r\t]/g;
    var slashes = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
    var port = /:\d+$/;
    var protocolre = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
    var windowsDriveLetter = /^[a-zA-Z]:/;
    function trimLeft(str) {
      return (str ? str : "").toString().replace(controlOrWhitespace, "");
    }
    __name(trimLeft, "trimLeft");
    var rules = [
      ["#", "hash"],
      // Extract from the back.
      ["?", "query"],
      // Extract from the back.
      /* @__PURE__ */ __name(function sanitize(address, url) {
        return isSpecial(url.protocol) ? address.replace(/\\/g, "/") : address;
      }, "sanitize"),
      ["/", "pathname"],
      // Extract from the back.
      ["@", "auth", 1],
      // Extract from the front.
      [NaN, "host", void 0, 1, 1],
      // Set left over value.
      [/:(\d*)$/, "port", void 0, 1],
      // RegExp the back.
      [NaN, "hostname", void 0, 1, 1]
      // Set left over.
    ];
    var ignore = { hash: 1, query: 1 };
    function lolcation(loc) {
      var globalVar;
      if (typeof window !== "undefined")
        globalVar = window;
      else if (typeof global !== "undefined")
        globalVar = global;
      else if (typeof self !== "undefined")
        globalVar = self;
      else
        globalVar = {};
      var location = globalVar.location || {};
      loc = loc || location;
      var finaldestination = {}, type = typeof loc, key;
      if ("blob:" === loc.protocol) {
        finaldestination = new Url(unescape(loc.pathname), {});
      } else if ("string" === type) {
        finaldestination = new Url(loc, {});
        for (key in ignore)
          delete finaldestination[key];
      } else if ("object" === type) {
        for (key in loc) {
          if (key in ignore)
            continue;
          finaldestination[key] = loc[key];
        }
        if (finaldestination.slashes === void 0) {
          finaldestination.slashes = slashes.test(loc.href);
        }
      }
      return finaldestination;
    }
    __name(lolcation, "lolcation");
    function isSpecial(scheme) {
      return scheme === "file:" || scheme === "ftp:" || scheme === "http:" || scheme === "https:" || scheme === "ws:" || scheme === "wss:";
    }
    __name(isSpecial, "isSpecial");
    function extractProtocol(address, location) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      location = location || {};
      var match = protocolre.exec(address);
      var protocol = match[1] ? match[1].toLowerCase() : "";
      var forwardSlashes = !!match[2];
      var otherSlashes = !!match[3];
      var slashesCount = 0;
      var rest;
      if (forwardSlashes) {
        if (otherSlashes) {
          rest = match[2] + match[3] + match[4];
          slashesCount = match[2].length + match[3].length;
        } else {
          rest = match[2] + match[4];
          slashesCount = match[2].length;
        }
      } else {
        if (otherSlashes) {
          rest = match[3] + match[4];
          slashesCount = match[3].length;
        } else {
          rest = match[4];
        }
      }
      if (protocol === "file:") {
        if (slashesCount >= 2) {
          rest = rest.slice(2);
        }
      } else if (isSpecial(protocol)) {
        rest = match[4];
      } else if (protocol) {
        if (forwardSlashes) {
          rest = rest.slice(2);
        }
      } else if (slashesCount >= 2 && isSpecial(location.protocol)) {
        rest = match[4];
      }
      return {
        protocol,
        slashes: forwardSlashes || isSpecial(protocol),
        slashesCount,
        rest
      };
    }
    __name(extractProtocol, "extractProtocol");
    function resolve(relative, base) {
      if (relative === "")
        return base;
      var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
      while (i--) {
        if (path[i] === ".") {
          path.splice(i, 1);
        } else if (path[i] === "..") {
          path.splice(i, 1);
          up++;
        } else if (up) {
          if (i === 0)
            unshift = true;
          path.splice(i, 1);
          up--;
        }
      }
      if (unshift)
        path.unshift("");
      if (last === "." || last === "..")
        path.push("");
      return path.join("/");
    }
    __name(resolve, "resolve");
    function Url(address, location, parser) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      if (!(this instanceof Url)) {
        return new Url(address, location, parser);
      }
      var relative, extracted, parse, instruction, index, key, instructions = rules.slice(), type = typeof location, url = this, i = 0;
      if ("object" !== type && "string" !== type) {
        parser = location;
        location = null;
      }
      if (parser && "function" !== typeof parser)
        parser = qs.parse;
      location = lolcation(location);
      extracted = extractProtocol(address || "", location);
      relative = !extracted.protocol && !extracted.slashes;
      url.slashes = extracted.slashes || relative && location.slashes;
      url.protocol = extracted.protocol || location.protocol || "";
      address = extracted.rest;
      if (extracted.protocol === "file:" && (extracted.slashesCount !== 2 || windowsDriveLetter.test(address)) || !extracted.slashes && (extracted.protocol || extracted.slashesCount < 2 || !isSpecial(url.protocol))) {
        instructions[3] = [/(.*)/, "pathname"];
      }
      for (; i < instructions.length; i++) {
        instruction = instructions[i];
        if (typeof instruction === "function") {
          address = instruction(address, url);
          continue;
        }
        parse = instruction[0];
        key = instruction[1];
        if (parse !== parse) {
          url[key] = address;
        } else if ("string" === typeof parse) {
          index = parse === "@" ? address.lastIndexOf(parse) : address.indexOf(parse);
          if (~index) {
            if ("number" === typeof instruction[2]) {
              url[key] = address.slice(0, index);
              address = address.slice(index + instruction[2]);
            } else {
              url[key] = address.slice(index);
              address = address.slice(0, index);
            }
          }
        } else if (index = parse.exec(address)) {
          url[key] = index[1];
          address = address.slice(0, index.index);
        }
        url[key] = url[key] || (relative && instruction[3] ? location[key] || "" : "");
        if (instruction[4])
          url[key] = url[key].toLowerCase();
      }
      if (parser)
        url.query = parser(url.query);
      if (relative && location.slashes && url.pathname.charAt(0) !== "/" && (url.pathname !== "" || location.pathname !== "")) {
        url.pathname = resolve(url.pathname, location.pathname);
      }
      if (url.pathname.charAt(0) !== "/" && isSpecial(url.protocol)) {
        url.pathname = "/" + url.pathname;
      }
      if (!required(url.port, url.protocol)) {
        url.host = url.hostname;
        url.port = "";
      }
      url.username = url.password = "";
      if (url.auth) {
        index = url.auth.indexOf(":");
        if (~index) {
          url.username = url.auth.slice(0, index);
          url.username = encodeURIComponent(decodeURIComponent(url.username));
          url.password = url.auth.slice(index + 1);
          url.password = encodeURIComponent(decodeURIComponent(url.password));
        } else {
          url.username = encodeURIComponent(decodeURIComponent(url.auth));
        }
        url.auth = url.password ? url.username + ":" + url.password : url.username;
      }
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
    }
    __name(Url, "Url");
    function set(part, value, fn) {
      var url = this;
      switch (part) {
        case "query":
          if ("string" === typeof value && value.length) {
            value = (fn || qs.parse)(value);
          }
          url[part] = value;
          break;
        case "port":
          url[part] = value;
          if (!required(value, url.protocol)) {
            url.host = url.hostname;
            url[part] = "";
          } else if (value) {
            url.host = url.hostname + ":" + value;
          }
          break;
        case "hostname":
          url[part] = value;
          if (url.port)
            value += ":" + url.port;
          url.host = value;
          break;
        case "host":
          url[part] = value;
          if (port.test(value)) {
            value = value.split(":");
            url.port = value.pop();
            url.hostname = value.join(":");
          } else {
            url.hostname = value;
            url.port = "";
          }
          break;
        case "protocol":
          url.protocol = value.toLowerCase();
          url.slashes = !fn;
          break;
        case "pathname":
        case "hash":
          if (value) {
            var char = part === "pathname" ? "/" : "#";
            url[part] = value.charAt(0) !== char ? char + value : value;
          } else {
            url[part] = value;
          }
          break;
        case "username":
        case "password":
          url[part] = encodeURIComponent(value);
          break;
        case "auth":
          var index = value.indexOf(":");
          if (~index) {
            url.username = value.slice(0, index);
            url.username = encodeURIComponent(decodeURIComponent(url.username));
            url.password = value.slice(index + 1);
            url.password = encodeURIComponent(decodeURIComponent(url.password));
          } else {
            url.username = encodeURIComponent(decodeURIComponent(value));
          }
      }
      for (var i = 0; i < rules.length; i++) {
        var ins = rules[i];
        if (ins[4])
          url[ins[1]] = url[ins[1]].toLowerCase();
      }
      url.auth = url.password ? url.username + ":" + url.password : url.username;
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
      return url;
    }
    __name(set, "set");
    function toString(stringify) {
      if (!stringify || "function" !== typeof stringify)
        stringify = qs.stringify;
      var query, url = this, host = url.host, protocol = url.protocol;
      if (protocol && protocol.charAt(protocol.length - 1) !== ":")
        protocol += ":";
      var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
      if (url.username) {
        result += url.username;
        if (url.password)
          result += ":" + url.password;
        result += "@";
      } else if (url.password) {
        result += ":" + url.password;
        result += "@";
      } else if (url.protocol !== "file:" && isSpecial(url.protocol) && !host && url.pathname !== "/") {
        result += "@";
      }
      if (host[host.length - 1] === ":" || port.test(url.hostname) && !url.port) {
        host += ":";
      }
      result += host + url.pathname;
      query = "object" === typeof url.query ? stringify(url.query) : url.query;
      if (query)
        result += "?" !== query.charAt(0) ? "?" + query : query;
      if (url.hash)
        result += url.hash;
      return result;
    }
    __name(toString, "toString");
    Url.prototype = { set, toString };
    Url.extractProtocol = extractProtocol;
    Url.location = lolcation;
    Url.trimLeft = trimLeft;
    Url.qs = qs;
    module2.exports = Url;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/url.js
var require_url = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/url.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.join = exports2.getQueryParams = exports2.withQueryParams = void 0;
    var ensure_1 = require_ensure();
    var qs_1 = __importDefault(require_lib());
    var url_parse_1 = __importDefault(require_url_parse());
    function withQueryParams(url, params) {
      if (!params) {
        return url;
      }
      const parsedUrl = (0, url_parse_1.default)(url);
      const updatedParams = Object.assign({}, qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true }), params);
      parsedUrl.set("query", qs_1.default.stringify(JSON.parse(JSON.stringify(updatedParams)), { addQueryPrefix: true }));
      return parsedUrl.toString();
    }
    __name(withQueryParams, "withQueryParams");
    exports2.withQueryParams = withQueryParams;
    function getQueryParams(url) {
      const parsedUrl = (0, url_parse_1.default)(url);
      return qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true });
    }
    __name(getQueryParams, "getQueryParams");
    exports2.getQueryParams = getQueryParams;
    function join(...tokens) {
      if (!tokens || !tokens.length) {
        return "";
      }
      const combinedTokens = [];
      for (const token of tokens) {
        (0, ensure_1.ensureNonEmptyString)(token);
        if (combinedTokens.length === 0) {
          combinedTokens.push(token);
        } else {
          combinedTokens.push(token.replace(/^\/+/, ""));
        }
        if (!token.endsWith("/")) {
          combinedTokens.push("/");
        }
      }
      const combined = combinedTokens.join("");
      if (!tokens[tokens.length - 1].endsWith("/")) {
        return combined.slice(0, combined.length - 1);
      }
      return combined;
    }
    __name(join, "join");
    exports2.join = join;
  }
});

// node_modules/@codahq/packs-sdk/dist/handler_templates.js
var require_handler_templates = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/handler_templates.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateObjectResponseHandler = exports2.untransformKeys = exports2.untransformBody = exports2.transformBody = exports2.generateRequestHandler = void 0;
    var clone_1 = __importDefault(require_clone());
    var object_utils_1 = require_object_utils();
    var ensure_1 = require_ensure();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var url_1 = require_url();
    function generateParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = val;
      });
      return map;
    }
    __name(generateParamMap, "generateParamMap");
    function generateQueryParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = encodeURIComponent(String(val));
      });
      return map;
    }
    __name(generateQueryParamMap, "generateQueryParamMap");
    function formatString(template, params) {
      let result = template;
      for (const [key, value] of Object.entries(params)) {
        result = result.replace(`{${key}}`, value);
      }
      return result;
    }
    __name(formatString, "formatString");
    function generateRequestHandler(request, parameters) {
      const { url, queryParams, nameMapping: paramNameMapping, bodyTemplate, bodyParams, method, headers, transforms } = request;
      const indexToNameMap = /* @__PURE__ */ new Map();
      const names = /* @__PURE__ */ new Set();
      const optionalNames = /* @__PURE__ */ new Set();
      parameters.forEach((arg, index) => {
        const name = paramNameMapping && paramNameMapping[arg.name] || arg.name;
        if (names.has(name)) {
          throw new Error(`Duplicate name ${name} detected`);
        }
        names.add(name);
        if (arg.optional) {
          optionalNames.add(name);
        }
        indexToNameMap.set(index, name);
      });
      const hasQueryParams = Boolean(queryParams && queryParams.length);
      const hasBodyParams = Boolean(bodyParams && bodyParams.length);
      return /* @__PURE__ */ __name(function requestHandler(params) {
        const nameMapping = {};
        params.forEach((param, index) => {
          const paramName = (0, ensure_1.ensureExists)(indexToNameMap.get(index));
          const paramTransform = transforms ? transforms[paramName] : void 0;
          if (paramTransform) {
            const transformResult = paramTransform(param);
            if (transformResult && typeof transformResult === "object") {
              Object.assign(nameMapping, transformResult);
            } else {
              nameMapping[paramName] = transformResult;
            }
          } else {
            nameMapping[paramName] = param;
          }
        });
        const baseUrl = formatString(url, generateQueryParamMap(Object.keys(nameMapping), nameMapping));
        const fullUrl = hasQueryParams ? (0, url_1.withQueryParams)(baseUrl, generateQueryParamMap((0, ensure_1.ensureExists)(queryParams), nameMapping, optionalNames)) : baseUrl;
        let body;
        if (bodyTemplate) {
          body = (0, clone_1.default)(bodyTemplate);
        }
        if (hasBodyParams) {
          const currentBodyParams = generateParamMap((0, ensure_1.ensureExists)(bodyParams), nameMapping, optionalNames);
          body = body ? { ...body, ...currentBodyParams } : currentBodyParams;
        }
        return {
          url: fullUrl,
          method,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...headers
          },
          body: body ? JSON.stringify(body) : void 0
        };
      }, "requestHandler");
    }
    __name(generateRequestHandler, "generateRequestHandler");
    exports2.generateRequestHandler = generateRequestHandler;
    function mapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const { properties } = schema;
      const remappedKeys = /* @__PURE__ */ new Map();
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(fromKey, [...remappedKeys.get(fromKey) || [], key]);
        }
      }
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const mappedKeys = remappedKeys.get(key) || [key];
        for (const newKey of mappedKeys) {
          if (!schema.properties[newKey] && !schema.includeUnknownProperties) {
            continue;
          }
          remappedObject[newKey] = mappedKeys.length > 1 ? (0, object_utils_1.deepCopy)(obj[key]) : obj[key];
          const keySchema = schema.properties[newKey];
          const currentValue = remappedObject[newKey];
          if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
            remappedObject[newKey] = currentValue.map((val) => mapKeys(val, keySchema.items));
          } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
            remappedObject[newKey] = mapKeys(currentValue, keySchema);
          }
        }
      }
      return remappedObject;
    }
    __name(mapKeys, "mapKeys");
    function transformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => mapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return mapKeys(body, schema);
      }
      return body;
    }
    __name(transformBody, "transformBody");
    exports2.transformBody = transformBody;
    function getUnmapKeyLookup(schema) {
      const remappedKeys = /* @__PURE__ */ new Map();
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return remappedKeys;
      }
      const { properties } = schema;
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(key, fromKey);
        }
      }
      return remappedKeys;
    }
    __name(getUnmapKeyLookup, "getUnmapKeyLookup");
    function unmapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const remappedKeys = getUnmapKeyLookup(schema);
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const newKey = remappedKeys.get(key) || key;
        if (!schema.properties[key] && !schema.includeUnknownProperties) {
          continue;
        }
        remappedObject[newKey] = (0, object_utils_1.deepCopy)(obj[key]);
        const keySchema = schema.properties[key];
        const currentValue = remappedObject[newKey];
        if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
          remappedObject[newKey] = currentValue.map((val) => unmapKeys(val, keySchema.items));
        } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
          remappedObject[newKey] = unmapKeys(currentValue, keySchema);
        }
      }
      return remappedObject;
    }
    __name(unmapKeys, "unmapKeys");
    function untransformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => unmapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return unmapKeys(body, schema);
      }
      return body;
    }
    __name(untransformBody, "untransformBody");
    exports2.untransformBody = untransformBody;
    function untransformKeys(keys, schema) {
      const schemaObject = (0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items) ? schema.items : schema;
      const remappedKeys = getUnmapKeyLookup(schemaObject);
      return keys.map((key) => remappedKeys.get(key) || key);
    }
    __name(untransformKeys, "untransformKeys");
    exports2.untransformKeys = untransformKeys;
    function generateObjectResponseHandler(response) {
      const { projectKey } = response;
      return /* @__PURE__ */ __name(function objectResponseHandler(resp) {
        const { body } = resp;
        if (typeof body !== "object") {
          return body;
        }
        const projectedBody = projectKey ? body[projectKey] : body;
        return projectedBody;
      }, "objectResponseHandler");
    }
    __name(generateObjectResponseHandler, "generateObjectResponseHandler");
    exports2.generateObjectResponseHandler = generateObjectResponseHandler;
  }
});

// node_modules/@codahq/packs-sdk/dist/api.js
var require_api = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.maybeRewriteConnectionForFormula = exports2.maybeRewriteConnectionForNamedPropertyOptions = exports2.makeEmptyFormula = exports2.makeTranslateObjectFormula = exports2.makeDynamicSyncTable = exports2.makeSyncTableLegacy = exports2.makeSyncTable = exports2.makeObjectFormula = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.simpleAutocomplete = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.normalizePropertyOptionsResults = exports2.makeFormula = exports2.makeStringFormula = exports2.makeNumericFormula = exports2.UpdateOutcome = exports2.isSyncPackFormula = exports2.isStringPackFormula = exports2.isObjectPackFormula = exports2.check = exports2.makeUserVisibleError = exports2.makeFileArrayParameter = exports2.makeFileParameter = exports2.makeImageArrayParameter = exports2.makeImageParameter = exports2.makeHtmlArrayParameter = exports2.makeHtmlParameter = exports2.makeDateArrayParameter = exports2.makeDateParameter = exports2.makeBooleanArrayParameter = exports2.makeBooleanParameter = exports2.makeNumericArrayParameter = exports2.makeNumericParameter = exports2.makeStringArrayParameter = exports2.makeStringParameter = exports2.makeParameter = exports2.wrapGetSchema = exports2.wrapMetadataFunction = exports2.isDynamicSyncTable = exports2.isUserVisibleError = exports2.ResponseSizeTooLargeError = exports2.MissingScopesError = exports2.StatusCodeError = exports2.UserVisibleError = void 0;
    var api_types_1 = require_api_types();
    var api_types_2 = require_api_types();
    var api_types_3 = require_api_types();
    var api_types_4 = require_api_types();
    var api_types_5 = require_api_types();
    var api_types_6 = require_api_types();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var ensure_1 = require_ensure();
    var api_types_7 = require_api_types();
    var api_types_8 = require_api_types();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var api_types_9 = require_api_types();
    var handler_templates_1 = require_handler_templates();
    var handler_templates_2 = require_handler_templates();
    var api_types_10 = require_api_types();
    var api_types_11 = require_api_types();
    var object_utils_2 = require_object_utils();
    var schema_3 = require_schema();
    var schema_4 = require_schema();
    var schema_5 = require_schema();
    var schema_6 = require_schema();
    var api_types_12 = require_api_types();
    var migration_1 = require_migration();
    var api_types_13 = require_api_types();
    var schema_7 = require_schema();
    var _UserVisibleError = class _UserVisibleError extends Error {
      /**
       * Use to construct a user-visible error.
       */
      constructor(message, internalError) {
        super(message);
        this.isUserVisible = true;
        this.internalError = internalError;
      }
    };
    __name(_UserVisibleError, "UserVisibleError");
    var UserVisibleError = _UserVisibleError;
    exports2.UserVisibleError = UserVisibleError;
    var _StatusCodeError = class _StatusCodeError extends Error {
      /** @hidden */
      constructor(statusCode, body, options, response) {
        super(`${statusCode} - ${JSON.stringify(body)}`);
        this.name = "StatusCodeError";
        this.statusCode = statusCode;
        this.body = body;
        this.error = body;
        this.options = options;
        let responseBody = response === null || response === void 0 ? void 0 : response.body;
        if (typeof responseBody === "object") {
          responseBody = JSON.stringify(responseBody);
        }
        this.response = { ...response, body: responseBody };
      }
      /** Returns if the error is an instance of StatusCodeError. Note that `instanceof` may not work. */
      static isStatusCodeError(err) {
        return "name" in err && err.name === _StatusCodeError.name;
      }
    };
    __name(_StatusCodeError, "StatusCodeError");
    var StatusCodeError = _StatusCodeError;
    exports2.StatusCodeError = StatusCodeError;
    var _MissingScopesError = class _MissingScopesError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Additional permissions are required");
        this.name = "MissingScopesError";
      }
      /** Returns if the error is an instance of MissingScopesError. Note that `instanceof` may not work. */
      static isMissingScopesError(err) {
        return "name" in err && err.name === _MissingScopesError.name;
      }
    };
    __name(_MissingScopesError, "MissingScopesError");
    var MissingScopesError = _MissingScopesError;
    exports2.MissingScopesError = MissingScopesError;
    var _ResponseSizeTooLargeError = class _ResponseSizeTooLargeError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Response size too large");
        this.name = "ResponseSizeTooLargeError";
      }
      /** Returns if the error is an instance of ResponseSizeTooLargeError. Note that `instanceof` may not work. */
      static isResponseSizeTooLargeError(err) {
        return "name" in err && err.name === _ResponseSizeTooLargeError.name;
      }
    };
    __name(_ResponseSizeTooLargeError, "ResponseSizeTooLargeError");
    var ResponseSizeTooLargeError = _ResponseSizeTooLargeError;
    exports2.ResponseSizeTooLargeError = ResponseSizeTooLargeError;
    function isUserVisibleError(error) {
      return "isUserVisible" in error && error.isUserVisible;
    }
    __name(isUserVisibleError, "isUserVisibleError");
    exports2.isUserVisibleError = isUserVisibleError;
    function isDynamicSyncTable(syncTable) {
      return "isDynamic" in syncTable;
    }
    __name(isDynamicSyncTable, "isDynamicSyncTable");
    exports2.isDynamicSyncTable = isDynamicSyncTable;
    function wrapMetadataFunction(fnOrFormula) {
      return typeof fnOrFormula === "function" ? makeMetadataFormula(fnOrFormula) : fnOrFormula;
    }
    __name(wrapMetadataFunction, "wrapMetadataFunction");
    exports2.wrapMetadataFunction = wrapMetadataFunction;
    function transformToArraySchema(schema) {
      if ((schema === null || schema === void 0 ? void 0 : schema.type) === schema_2.ValueType.Array) {
        return schema;
      } else {
        return {
          type: schema_2.ValueType.Array,
          items: schema
        };
      }
    }
    __name(transformToArraySchema, "transformToArraySchema");
    function wrapGetSchema(getSchema) {
      if (!getSchema) {
        return;
      }
      return {
        ...getSchema,
        execute(params, context) {
          const schema = getSchema.execute(params, context);
          if ((0, object_utils_2.isPromise)(schema)) {
            return schema.then((value) => transformToArraySchema(value));
          } else {
            return transformToArraySchema(schema);
          }
        }
      };
    }
    __name(wrapGetSchema, "wrapGetSchema");
    exports2.wrapGetSchema = wrapGetSchema;
    function makeParameter2(paramDefinition) {
      const { type, autocomplete: autocompleteDefOrItems, crawlStrategy: crawlStrategyDef, ...rest } = paramDefinition;
      const actualType = api_types_4.ParameterTypeInputMap[type];
      let autocomplete;
      if (Array.isArray(autocompleteDefOrItems)) {
        const autocompleteDef = makeSimpleAutocompleteMetadataFormula(autocompleteDefOrItems);
        autocomplete = wrapMetadataFunction(autocompleteDef);
      } else {
        autocomplete = wrapMetadataFunction(autocompleteDefOrItems);
      }
      let crawlStrategy;
      if (crawlStrategyDef) {
        if (crawlStrategyDef.parentTable) {
          const { tableName, propertyKey, inheritPermissions } = crawlStrategyDef.parentTable;
          crawlStrategy = {
            parentTable: {
              tableName,
              propertyKey: (0, schema_6.normalizeSchemaKey)(propertyKey),
              inheritPermissions
            }
          };
        } else {
          crawlStrategy = crawlStrategyDef;
        }
      }
      return Object.freeze({ ...rest, autocomplete, type: actualType, crawlStrategy });
    }
    __name(makeParameter2, "makeParameter");
    exports2.makeParameter = makeParameter2;
    function makeStringParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.string });
    }
    __name(makeStringParameter, "makeStringParameter");
    exports2.makeStringParameter = makeStringParameter;
    function makeStringArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_13.stringArray });
    }
    __name(makeStringArrayParameter, "makeStringArrayParameter");
    exports2.makeStringArrayParameter = makeStringArrayParameter;
    function makeNumericParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.number });
    }
    __name(makeNumericParameter, "makeNumericParameter");
    exports2.makeNumericParameter = makeNumericParameter;
    function makeNumericArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_12.numberArray });
    }
    __name(makeNumericArrayParameter, "makeNumericArrayParameter");
    exports2.makeNumericArrayParameter = makeNumericArrayParameter;
    function makeBooleanParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.boolean });
    }
    __name(makeBooleanParameter, "makeBooleanParameter");
    exports2.makeBooleanParameter = makeBooleanParameter;
    function makeBooleanArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_7.booleanArray });
    }
    __name(makeBooleanArrayParameter, "makeBooleanArrayParameter");
    exports2.makeBooleanArrayParameter = makeBooleanArrayParameter;
    function makeDateParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.date });
    }
    __name(makeDateParameter, "makeDateParameter");
    exports2.makeDateParameter = makeDateParameter;
    function makeDateArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_8.dateArray });
    }
    __name(makeDateArrayParameter, "makeDateArrayParameter");
    exports2.makeDateArrayParameter = makeDateArrayParameter;
    function makeHtmlParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.html });
    }
    __name(makeHtmlParameter, "makeHtmlParameter");
    exports2.makeHtmlParameter = makeHtmlParameter;
    function makeHtmlArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_10.htmlArray });
    }
    __name(makeHtmlArrayParameter, "makeHtmlArrayParameter");
    exports2.makeHtmlArrayParameter = makeHtmlArrayParameter;
    function makeImageParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.image });
    }
    __name(makeImageParameter, "makeImageParameter");
    exports2.makeImageParameter = makeImageParameter;
    function makeImageArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_11.imageArray });
    }
    __name(makeImageArrayParameter, "makeImageArrayParameter");
    exports2.makeImageArrayParameter = makeImageArrayParameter;
    function makeFileParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.file });
    }
    __name(makeFileParameter, "makeFileParameter");
    exports2.makeFileParameter = makeFileParameter;
    function makeFileArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_9.fileArray });
    }
    __name(makeFileArrayParameter, "makeFileArrayParameter");
    exports2.makeFileArrayParameter = makeFileArrayParameter;
    function makeUserVisibleError(msg) {
      return new UserVisibleError(msg);
    }
    __name(makeUserVisibleError, "makeUserVisibleError");
    exports2.makeUserVisibleError = makeUserVisibleError;
    function check(condition, msg) {
      if (!condition) {
        throw makeUserVisibleError(msg);
      }
    }
    __name(check, "check");
    exports2.check = check;
    function isObjectPackFormula(fn) {
      return fn.resultType === api_types_6.Type.object;
    }
    __name(isObjectPackFormula, "isObjectPackFormula");
    exports2.isObjectPackFormula = isObjectPackFormula;
    function isStringPackFormula(fn) {
      return fn.resultType === api_types_6.Type.string;
    }
    __name(isStringPackFormula, "isStringPackFormula");
    exports2.isStringPackFormula = isStringPackFormula;
    function isSyncPackFormula(fn) {
      return Boolean(fn.isSyncFormula);
    }
    __name(isSyncPackFormula, "isSyncPackFormula");
    exports2.isSyncPackFormula = isSyncPackFormula;
    var UpdateOutcome;
    (function(UpdateOutcome2) {
      UpdateOutcome2["Success"] = "success";
      UpdateOutcome2["Error"] = "error";
    })(UpdateOutcome || (exports2.UpdateOutcome = UpdateOutcome = {}));
    function makeNumericFormula(definition) {
      return Object.assign({}, definition, { resultType: api_types_6.Type.number });
    }
    __name(makeNumericFormula, "makeNumericFormula");
    exports2.makeNumericFormula = makeNumericFormula;
    function makeStringFormula(definition) {
      const { response } = definition;
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.string,
        ...response && { schema: response.schema }
      });
    }
    __name(makeStringFormula, "makeStringFormula");
    exports2.makeStringFormula = makeStringFormula;
    function makeFormula(fullDefinition) {
      let formula;
      switch (fullDefinition.resultType) {
        case schema_2.ValueType.String: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          (0, ensure_1.assertCondition)(codaType !== schema_1.ValueHintType.SelectList, "ValueHintType.SelectList is not supported for formula result types.");
          const stringFormula = {
            ...rest,
            resultType: api_types_6.Type.string,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.String, codaType } : void 0)
          };
          formula = stringFormula;
          break;
        }
        case schema_2.ValueType.Number: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          const numericFormula = {
            ...rest,
            resultType: api_types_6.Type.number,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.Number, codaType } : void 0)
          };
          formula = numericFormula;
          break;
        }
        case schema_2.ValueType.Boolean: {
          const { onError: _, resultType: unused, ...rest } = fullDefinition;
          const booleanFormula = {
            ...rest,
            resultType: api_types_6.Type.boolean
          };
          formula = booleanFormula;
          break;
        }
        case schema_2.ValueType.Array: {
          const { onError: _, resultType: unused, items, ...rest } = fullDefinition;
          const arrayFormula = {
            ...rest,
            // TypeOf<SchemaType<ArraySchema<SchemaT>>> is always Type.object but TS can't infer this.
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)({ type: schema_2.ValueType.Array, items }))
          };
          formula = arrayFormula;
          break;
        }
        case schema_2.ValueType.Object: {
          const { onError: _, resultType: unused, schema, ...rest } = fullDefinition;
          const objectFormula = {
            ...rest,
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)(schema))
          };
          formula = objectFormula;
          break;
        }
        default:
          return (0, ensure_2.ensureUnreachable)(fullDefinition);
      }
      const onError = fullDefinition.onError;
      if (onError) {
        const wrappedExecute = formula.execute;
        formula.execute = async function(params, context) {
          try {
            return await wrappedExecute(params, context);
          } catch (err) {
            return onError(err);
          }
        };
      }
      return maybeRewriteConnectionForFormula(formula, fullDefinition.connectionRequirement);
    }
    __name(makeFormula, "makeFormula");
    exports2.makeFormula = makeFormula;
    function normalizePropertyOptionsResultsArray(results) {
      return results.map((r) => {
        if (typeof r === "object" && Object.keys(r).length === 2 && "display" in r && "value" in r) {
          return { display: r.display, value: r.value };
        }
        return { display: void 0, value: r };
      });
    }
    __name(normalizePropertyOptionsResultsArray, "normalizePropertyOptionsResultsArray");
    function normalizePropertyOptionsResults(results) {
      if (Array.isArray(results)) {
        return {
          results: normalizePropertyOptionsResultsArray(results)
        };
      }
      const { result: resultsArray, ...otherProps } = results;
      return {
        results: normalizePropertyOptionsResultsArray(resultsArray),
        ...otherProps
      };
    }
    __name(normalizePropertyOptionsResults, "normalizePropertyOptionsResults");
    exports2.normalizePropertyOptionsResults = normalizePropertyOptionsResults;
    function makeMetadataFormula(execute, options) {
      return makeObjectFormula({
        name: "getMetadata",
        description: "Gets metadata",
        // Formula context is serialized here because we do not want to pass objects into
        // regular pack functions (which this is)
        execute([search, serializedFormulaContext], context) {
          let formulaContext = {};
          try {
            formulaContext = JSON.parse(serializedFormulaContext || "");
          } catch (err) {
          }
          return execute(context, search, formulaContext);
        },
        parameters: [
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "search",
            description: "Metadata to search for.",
            optional: true
          }),
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "formulaContext",
            description: "Serialized JSON for metadata.",
            optional: true
          })
        ],
        examples: [],
        connectionRequirement: (options === null || options === void 0 ? void 0 : options.connectionRequirement) || api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeMetadataFormula, "makeMetadataFormula");
    exports2.makeMetadataFormula = makeMetadataFormula;
    function makePropertyOptionsFormula({ execute, schema, name }) {
      if (!(execute instanceof Function)) {
        throw new Error(`Value for execute must be a function`);
      }
      const executeRetyped = execute;
      const innerExecute = /* @__PURE__ */ __name(async ([], context) => executeRetyped(context), "innerExecute");
      const formulaDefn = {
        connectionRequirement: api_types_1.ConnectionRequirement.Optional,
        execute: innerExecute,
        name,
        description: `A property options function for ${name}`,
        parameters: [],
        resultType: schema_2.ValueType.Array,
        items: schema
      };
      const formula = makeFormula(formulaDefn);
      return formula;
    }
    __name(makePropertyOptionsFormula, "makePropertyOptionsFormula");
    exports2.makePropertyOptionsFormula = makePropertyOptionsFormula;
    function simpleAutocomplete(search, options) {
      const normalizedSearch = (search || "").toLowerCase();
      const filtered = options.filter((option) => {
        const display = typeof option === "string" || typeof option === "number" ? option : option.display;
        return display.toString().toLowerCase().includes(normalizedSearch);
      });
      const metadataResults = [];
      for (const option of filtered) {
        if (typeof option === "string") {
          metadataResults.push({
            value: option,
            display: option
          });
        } else if (typeof option === "number") {
          metadataResults.push({
            value: option,
            display: option.toString()
          });
        } else {
          metadataResults.push(option);
        }
      }
      return Promise.resolve(metadataResults);
    }
    __name(simpleAutocomplete, "simpleAutocomplete");
    exports2.simpleAutocomplete = simpleAutocomplete;
    async function autocompleteSearchObjects(search, objs, displayKey, valueKey) {
      if (typeof search !== "string") {
        throw new TypeError(`Expecting a string for "search" parameter but received ${search}`);
      }
      const normalizedSearch = search.toLowerCase();
      const metadataResults = [];
      for (const obj of objs) {
        const display = obj[displayKey];
        if (!display.toLowerCase().includes(normalizedSearch)) {
          continue;
        }
        const value = obj[valueKey];
        metadataResults.push({ display, value });
      }
      return metadataResults;
    }
    __name(autocompleteSearchObjects, "autocompleteSearchObjects");
    exports2.autocompleteSearchObjects = autocompleteSearchObjects;
    function makeSimpleAutocompleteMetadataFormula(options) {
      return makeMetadataFormula((_context, search) => simpleAutocomplete(search, options), {
        // A connection won't be used here, but if the parent formula uses a connection
        // the execution code is going to try to pass it here. We should fix that.
        connectionRequirement: api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeSimpleAutocompleteMetadataFormula, "makeSimpleAutocompleteMetadataFormula");
    exports2.makeSimpleAutocompleteMetadataFormula = makeSimpleAutocompleteMetadataFormula;
    function isResponseHandlerTemplate(obj) {
      return obj && obj.schema;
    }
    __name(isResponseHandlerTemplate, "isResponseHandlerTemplate");
    function isResponseExampleTemplate(obj) {
      return obj && obj.example;
    }
    __name(isResponseExampleTemplate, "isResponseExampleTemplate");
    function makeObjectFormula({ response, ...definition }) {
      let schema;
      if (response) {
        if (isResponseHandlerTemplate(response) && response.schema) {
          const inputSchema = (0, object_utils_1.deepCopy)(response.schema);
          response.schema = (0, schema_5.normalizeSchema)(inputSchema);
          schema = response.schema;
        } else if (isResponseExampleTemplate(response)) {
        }
      }
      let execute = definition.execute;
      if (isResponseHandlerTemplate(response)) {
        const { onError } = response;
        const wrappedExecute = execute;
        const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
        execute = /* @__PURE__ */ __name(async function exec(params, context) {
          let result;
          try {
            result = await wrappedExecute(params, context);
          } catch (err) {
            if (onError) {
              result = onError(err);
            } else {
              throw err;
            }
          }
          return responseHandler({ body: result || {}, status: 200, headers: {} });
        }, "exec");
      }
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.object,
        execute,
        schema
      });
    }
    __name(makeObjectFormula, "makeObjectFormula");
    exports2.makeObjectFormula = makeObjectFormula;
    function makeSyncTable({ name, description, identityName, schema: inputSchema, formula, connectionRequirement, dynamicOptions = {}, role }) {
      const { getSchema: getSchemaDef, entityName, defaultAddDynamicColumns } = dynamicOptions;
      const { execute: wrappedExecute, executeUpdate: wrappedExecuteUpdate, executeGetPermissions, onError, ...definition } = maybeRewriteConnectionForFormula(formula, connectionRequirement);
      const schemaDef = (0, object_utils_1.deepCopy)(inputSchema);
      if (!identityName) {
        throw new Error(`Sync table schemas must set an identityName`);
      }
      if (schemaDef.identity) {
        if (schemaDef.identity.name && schemaDef.identity.name !== identityName) {
          throw new Error(`Identity name mismatch for sync table ${name}. Either remove the schema's identity.name (${schemaDef.identity.name}) or ensure it matches the table's identityName (${identityName}).`);
        }
        schemaDef.identity = { ...schemaDef.identity, name: identityName };
      } else {
        schemaDef.identity = { name: identityName };
      }
      if (role === api_types_5.TableRole.Users) {
        if (!schemaDef.userEmailProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userEmailProperty`);
        }
        if (!schemaDef.userIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userIdProperty`);
        }
      }
      if (role === api_types_5.TableRole.GroupMembers) {
        if (!schemaDef.groupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a groupIdProperty`);
        }
        if (!schemaDef.userIdProperty && !schemaDef.memberGroupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a userIdProperty or memberGroupIdProperty`);
        }
      }
      const getSchema = wrapGetSchema(wrapMetadataFunction(getSchemaDef));
      const schema = (0, schema_3.makeObjectSchema)(schemaDef);
      let namedPropertyOptions = moveJsPropertyOptionsFunctionsToFormulas({
        inputSchema,
        schema,
        identityName
      });
      if (dynamicOptions.propertyOptions) {
        namedPropertyOptions !== null && namedPropertyOptions !== void 0 ? namedPropertyOptions : namedPropertyOptions = {};
        namedPropertyOptions[api_types_2.OptionsType.Dynamic] = makePropertyOptionsFormula({
          execute: dynamicOptions.propertyOptions,
          schema: (0, schema_3.makeObjectSchema)({
            // A dynamic autocomplete formula can return different result types depending
            // on which property is being autocompleted, so there's no accurate schema
            // type to set on the formula. We just use an empty object schema, but it could
            // be anything.
            properties: {}
          }),
          name: `${identityName}.DynamicPropertyOptions`
        });
      }
      const normalizedSchema = (0, schema_5.normalizeSchema)(schema);
      const formulaSchema = getSchema ? void 0 : { type: schema_2.ValueType.Array, items: normalizedSchema };
      const { identity, id, primary } = (0, migration_1.objectSchemaHelper)(schema);
      if (!(primary && id)) {
        throw new Error(`Sync table schemas should have defined properties for idProperty and displayProperty`);
      }
      if (!identity) {
        throw new Error(`Unknown error creating sync table identity`);
      }
      if (name.includes(" ")) {
        throw new Error("Sync table name should not include spaces");
      }
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)({ schema: formulaSchema });
      const execute = /* @__PURE__ */ __name(async function exec(params, context) {
        let syncResult;
        try {
          syncResult = await wrappedExecute(params, context) || {};
        } catch (err) {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }
        const appliedSchema = context.sync.schema;
        const result = responseHandler({ body: syncResult.result || [], status: 200, headers: {} }, appliedSchema);
        const { continuation, completion, deletedItemIds, deletionPredicate } = syncResult;
        const returnValue = {
          result
        };
        if (continuation) {
          returnValue.continuation = continuation;
        }
        if (completion) {
          returnValue.completion = completion;
        }
        if (deletedItemIds) {
          returnValue.deletedItemIds = deletedItemIds;
        }
        if (deletionPredicate) {
          returnValue.deletionPredicate = deletionPredicate;
        }
        return returnValue;
      }, "exec");
      const executeUpdate = wrappedExecuteUpdate ? /* @__PURE__ */ __name(async function execUpdate(params, updates, context) {
        const { result } = await wrappedExecuteUpdate(params, updates, context) || {};
        const appliedSchema = context.sync.schema;
        return {
          result: responseHandler({ body: result || [], status: 200, headers: {} }, appliedSchema)
        };
      }, "execUpdate") : void 0;
      return {
        name,
        description,
        schema: normalizedSchema,
        identityName,
        getter: {
          ...definition,
          cacheTtlSecs: 0,
          execute,
          executeUpdate,
          schema: formulaSchema,
          isSyncFormula: true,
          supportsUpdates: Boolean(executeUpdate),
          supportsGetPermissions: Boolean(executeGetPermissions),
          connectionRequirement: definition.connectionRequirement || connectionRequirement,
          resultType: api_types_6.Type.object,
          executeGetPermissions
        },
        getSchema: maybeRewriteConnectionForFormula(getSchema, connectionRequirement),
        entityName,
        defaultAddDynamicColumns,
        namedPropertyOptions: maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement),
        role
      };
    }
    __name(makeSyncTable, "makeSyncTable");
    exports2.makeSyncTable = makeSyncTable;
    function makeSyncTableLegacy(name, schema, formula, connectionRequirement, dynamicOptions = {}) {
      var _a;
      if (!((_a = schema.identity) === null || _a === void 0 ? void 0 : _a.name)) {
        throw new Error("Legacy sync tables must specify identity.name");
      }
      if (schema.__packId) {
        throw new Error("Do not use the __packId field, it is only for internal Coda use.");
      }
      return makeSyncTable({
        name,
        identityName: schema.identity.name,
        schema,
        formula,
        connectionRequirement,
        dynamicOptions
      });
    }
    __name(makeSyncTableLegacy, "makeSyncTableLegacy");
    exports2.makeSyncTableLegacy = makeSyncTableLegacy;
    function makeDynamicSyncTable({ name, description, getName: getNameDef, getSchema: getSchemaDef, identityName, getDisplayUrl: getDisplayUrlDef, formula, listDynamicUrls: listDynamicUrlsDef, searchDynamicUrls: searchDynamicUrlsDef, entityName, connectionRequirement, defaultAddDynamicColumns, placeholderSchema: placeholderSchemaInput, propertyOptions }) {
      const placeholderSchema = placeholderSchemaInput || // default placeholder only shows a column of id, which will be replaced later by the dynamic schema.
      (0, schema_3.makeObjectSchema)({
        type: schema_2.ValueType.Object,
        idProperty: "id",
        displayProperty: "id",
        identity: { name: identityName },
        properties: {
          id: { type: schema_2.ValueType.String }
        }
      });
      const getName = wrapMetadataFunction(getNameDef);
      const getSchema = wrapMetadataFunction(getSchemaDef);
      const getDisplayUrl = wrapMetadataFunction(getDisplayUrlDef);
      const listDynamicUrls = wrapMetadataFunction(listDynamicUrlsDef);
      const searchDynamicUrls = wrapMetadataFunction(searchDynamicUrlsDef);
      const table = makeSyncTable({
        name,
        description,
        identityName,
        schema: placeholderSchema,
        formula,
        connectionRequirement,
        dynamicOptions: { getSchema, entityName, defaultAddDynamicColumns, propertyOptions }
      });
      return {
        ...table,
        isDynamic: true,
        getDisplayUrl: maybeRewriteConnectionForFormula(getDisplayUrl, connectionRequirement),
        listDynamicUrls: maybeRewriteConnectionForFormula(listDynamicUrls, connectionRequirement),
        searchDynamicUrls: maybeRewriteConnectionForFormula(searchDynamicUrls, connectionRequirement),
        getName: maybeRewriteConnectionForFormula(getName, connectionRequirement)
      };
    }
    __name(makeDynamicSyncTable, "makeDynamicSyncTable");
    exports2.makeDynamicSyncTable = makeDynamicSyncTable;
    function makeTranslateObjectFormula({ response, ...definition }) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      response.schema = response.schema ? (0, schema_5.normalizeSchema)(response.schema) : void 0;
      const { onError } = response;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).catch((err) => {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }).then(responseHandler);
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.object,
        schema: response.schema
      });
    }
    __name(makeTranslateObjectFormula, "makeTranslateObjectFormula");
    exports2.makeTranslateObjectFormula = makeTranslateObjectFormula;
    function makeEmptyFormula(definition) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).then(() => "");
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.string
      });
    }
    __name(makeEmptyFormula, "makeEmptyFormula");
    exports2.makeEmptyFormula = makeEmptyFormula;
    function maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement) {
      if (!namedPropertyOptions) {
        return namedPropertyOptions;
      }
      const result = {};
      for (const name of Object.keys(namedPropertyOptions)) {
        result[name] = maybeRewriteConnectionForFormula(namedPropertyOptions[name], connectionRequirement);
      }
      return result;
    }
    __name(maybeRewriteConnectionForNamedPropertyOptions, "maybeRewriteConnectionForNamedPropertyOptions");
    exports2.maybeRewriteConnectionForNamedPropertyOptions = maybeRewriteConnectionForNamedPropertyOptions;
    function maybeRewriteConnectionForFormula(formula, connectionRequirement) {
      var _a;
      if (formula && connectionRequirement) {
        return {
          ...formula,
          parameters: formula.parameters.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          varargParameters: (_a = formula.varargParameters) === null || _a === void 0 ? void 0 : _a.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          connectionRequirement
        };
      }
      return formula;
    }
    __name(maybeRewriteConnectionForFormula, "maybeRewriteConnectionForFormula");
    exports2.maybeRewriteConnectionForFormula = maybeRewriteConnectionForFormula;
    function listPropertiesWithOptionsFunctions(schema) {
      const result = [];
      for (const propertyName of Object.keys(schema.properties)) {
        const propertySchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        if (!propertySchema || !("options" in propertySchema)) {
          continue;
        }
        const { options } = propertySchema;
        if (!options) {
          continue;
        }
        if (typeof options !== "function") {
          continue;
        }
        result.push(propertyName);
      }
      return result;
    }
    __name(listPropertiesWithOptionsFunctions, "listPropertiesWithOptionsFunctions");
    function moveJsPropertyOptionsFunctionsToFormulas({
      inputSchema,
      // DO NOT MUTATE inputSchema!
      schema,
      identityName
    }) {
      const namedPropertyOptions = {};
      const propertiesWithOptionsFunctions = listPropertiesWithOptionsFunctions(inputSchema);
      if (!propertiesWithOptionsFunctions.length) {
        return void 0;
      }
      for (const propertyName of propertiesWithOptionsFunctions) {
        const inputSchemaWithoutArray = (0, schema_4.maybeUnwrapArraySchema)(inputSchema.properties[propertyName]);
        const outputSchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(inputSchemaWithoutArray), `Property "${propertyName}" must have codaType of ValueHintType.SelectList or ValueHintType.Reference to configure property options`);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(outputSchema), `Property "${propertyName}" lost codaType on deep copy?...`);
        outputSchema.options = propertyName;
        namedPropertyOptions[propertyName] = makePropertyOptionsFormula({
          execute: inputSchemaWithoutArray.options,
          schema: schema.properties[propertyName],
          name: `${identityName}.${propertyName}.Options`
        });
      }
      return namedPropertyOptions;
    }
    __name(moveJsPropertyOptionsFunctionsToFormulas, "moveJsPropertyOptionsFunctionsToFormulas");
  }
});

// node_modules/@codahq/packs-sdk/dist/builder.js
var require_builder = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/builder.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PackDefinitionBuilder = exports2.newPack = void 0;
    var types_1 = require_types();
    var api_types_1 = require_api_types();
    var api_1 = require_api();
    var api_2 = require_api();
    var api_3 = require_api();
    var api_4 = require_api();
    var api_5 = require_api();
    var api_6 = require_api();
    var migration_1 = require_migration();
    var api_7 = require_api();
    function newPack2(definition) {
      return new PackDefinitionBuilder(definition);
    }
    __name(newPack2, "newPack");
    exports2.newPack = newPack2;
    var _PackDefinitionBuilder = class _PackDefinitionBuilder {
      /**
       * Constructs a {@link PackDefinitionBuilder}. However, `coda.newPack()` should be used instead
       * rather than constructing a builder directly.
       */
      constructor(definition) {
        const { formulas, formats, syncTables, networkDomains, defaultAuthentication, systemConnectionAuthentication, version, formulaNamespace } = definition || {};
        this.formulas = formulas || [];
        this.formats = formats || [];
        this.syncTables = syncTables || [];
        this.networkDomains = networkDomains || [];
        this.defaultAuthentication = defaultAuthentication;
        this.systemConnectionAuthentication = systemConnectionAuthentication;
        this.version = version;
        this.formulaNamespace = formulaNamespace || "Deprecated";
      }
      /**
       * Adds a formula definition to this pack.
       *
       * In the web editor, the `/Formula` shortcut will insert a snippet of a skeleton formula.
       *
       * @example
       * ```
       * pack.addFormula({
       *   resultType: ValueType.String,
       *    name: 'MyFormula',
       *    description: 'My description.',
       *    parameters: [
       *      makeParameter({
       *        type: ParameterType.String,
       *        name: 'myParam',
       *        description: 'My param description.',
       *      }),
       *    ],
       *    execute: async ([param]) => {
       *      return `Hello ${param}`;
       *    },
       * });
       * ```
       */
      addFormula(definition) {
        const formula = (0, api_3.makeFormula)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.formulas.push(formula);
        return this;
      }
      /**
       * Adds a sync table definition to this pack.
       *
       * In the web editor, the `/SyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addSyncTable({
       *   name: 'MySyncTable',
       *   identityName: 'EntityName',
       *   schema: coda.makeObjectSchema({
       *     ...
       *   }),
       *   formula: {
       *     ...
       *   },
       * });
       * ```
       */
      addSyncTable(definition) {
        const connectionRequirementToUse = definition.connectionRequirement || this._defaultConnectionRequirement;
        const syncTable = (0, api_4.makeSyncTable)({
          ...definition,
          connectionRequirement: connectionRequirementToUse
        });
        this.syncTables.push(syncTable);
        return this;
      }
      /**
       * Adds a dynamic sync table definition to this pack.
       *
       * In the web editor, the `/DynamicSyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addDynamicSyncTable({
       *   name: "MySyncTable",
       *   getName: async funciton (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.name;
       *   },
       *   getName: async function (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.browserLink;
       *   },
       *   ...
       * });
       * ```
       */
      addDynamicSyncTable(definition) {
        const dynamicSyncTable = (0, api_2.makeDynamicSyncTable)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.syncTables.push(dynamicSyncTable);
        return this;
      }
      /**
       * Adds a column format definition to this pack.
       *
       * In the web editor, the `/ColumnFormat` shortcut will insert a snippet of a skeleton format.
       *
       * @example
       * ```
       * pack.addColumnFormat({
       *   name: 'MyColumn',
       *   formulaName: 'MyFormula',
       * });
       * ```
       */
      addColumnFormat(format) {
        this.formats.push(format);
        return this;
      }
      _wrapAuthenticationFunctions(authentication) {
        const { getConnectionName: getConnectionNameDef, getConnectionUserId: getConnectionUserIdDef, postSetup: postSetupDef, ...rest } = authentication;
        const getConnectionName = (0, api_7.wrapMetadataFunction)(getConnectionNameDef);
        const getConnectionUserId = (0, api_7.wrapMetadataFunction)(getConnectionUserIdDef);
        const postSetup = postSetupDef === null || postSetupDef === void 0 ? void 0 : postSetupDef.map((step) => {
          const getOptions = (0, api_7.wrapMetadataFunction)((0, migration_1.setEndpointDefHelper)(step).getOptions);
          const getOptionsFormula = (0, api_7.wrapMetadataFunction)(step.getOptionsFormula);
          return { ...step, getOptions, getOptionsFormula };
        });
        return { ...rest, getConnectionName, getConnectionUserId, postSetup };
      }
      /**
       * Sets this pack to use authentication for individual users, using the
       * authentication method is the given definition.
       *
       * Each user will need to register an account in order to use this pack.
       *
       * In the web editor, the `/UserAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * By default, this will set a default connection (account) requirement, making a user account
       * required to invoke all formulas in this pack unless you specify differently on a particular
       * formula. To change the default, you can pass a `defaultConnectionRequirement` option into
       * this method.
       *
       * @example
       * ```
       * pack.setUserAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setUserAuthentication(authDef) {
        const { defaultConnectionRequirement = api_types_1.ConnectionRequirement.Required, ...authentication } = authDef;
        if (authentication.type === types_1.AuthenticationType.None || authentication.type === types_1.AuthenticationType.Various) {
          this.defaultAuthentication = authentication;
        } else {
          this.defaultAuthentication = this._wrapAuthenticationFunctions(authentication);
        }
        if (authentication.type !== types_1.AuthenticationType.None) {
          this._setDefaultConnectionRequirement(defaultConnectionRequirement);
        }
        return this;
      }
      /**
       * Sets this pack to use authentication provided by you as the maker of this pack.
       *
       * You will need to register credentials to use with this pack. When users use the
       * pack, their requests will be authenticated with those system credentials, they need
       * not register their own account.
       *
       * In the web editor, the `/SystemAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * @example
       * ```
       * pack.setSystemAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setSystemAuthentication(systemAuthentication) {
        this.systemConnectionAuthentication = this._wrapAuthenticationFunctions(systemAuthentication);
        return this;
      }
      /**
       * TODO(patrick): Unhide this
       * @hidden
       */
      addAdminAuthentication(adminAuth) {
        if (!this.adminAuthentications) {
          this.adminAuthentications = [];
        }
        this.adminAuthentications.push({
          ...adminAuth,
          authentication: this._wrapAuthenticationFunctions(adminAuth.authentication)
        });
        return this;
      }
      /**
       * Adds the domain that this pack makes HTTP requests to.
       * For example, if your pack makes HTTP requests to "api.example.com",
       * use "example.com" as your network domain.
       *
       * If your pack make HTTP requests, it must declare a network domain,
       * for security purposes. Coda enforces that your pack cannot make requests to
       * any undeclared domains.
       *
       * You are allowed one network domain per pack by default. If your pack needs
       * to connect to multiple domains, contact Coda Support for approval.
       *
       * @example
       * ```
       * pack.addNetworkDomain('example.com');
       * ```
       */
      addNetworkDomain(...domain) {
        this.networkDomains.push(...domain);
        return this;
      }
      /**
       * Sets the semantic version of this pack version, e.g. `'1.2.3'`.
       *
       * This is optional, and you only need to provide a version if you are manually doing
       * semantic versioning, or using the CLI. If using the web editor, you can omit this
       * and the web editor will automatically provide an appropriate semantic version
       * each time you build a version.
       *
       * @example
       * ```
       * pack.setVersion('1.2.3');
       * ```
       */
      setVersion(version) {
        this.version = version;
        return this;
      }
      _setDefaultConnectionRequirement(connectionRequirement) {
        this._defaultConnectionRequirement = connectionRequirement;
        this.formulas = this.formulas.map((formula) => {
          return formula.connectionRequirement ? formula : (0, api_5.maybeRewriteConnectionForFormula)(formula, connectionRequirement);
        });
        this.syncTables = this.syncTables.map((syncTable) => {
          if (syncTable.getter.connectionRequirement) {
            return syncTable;
          } else if ((0, api_1.isDynamicSyncTable)(syncTable)) {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              // These 4 are metadata formulas, so they use ConnectionRequirement.Required
              // by default if you don't specify a connection requirement (a legacy behavior
              // that is confusing and perhaps undesirable now that we have better builders).
              // We don't know if the maker set Required explicitly or if was just the default,
              // so we don't know if we should overwrite the connection requirement. For lack
              // of a better option, we'll override it here regardless. This ensure that these
              // dynamic sync table metadata formulas have the same connetion requirement as the
              // sync table itself, which seems desirable basically 100% of the time and should
              // always work, but it does give rise to confusing behavior that calling
              // setDefaultConnectionRequirement() can wipe away an explicit connection
              // requirement override set on one of these 4 metadata formulas.
              getName: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getName, connectionRequirement),
              getDisplayUrl: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getDisplayUrl, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              listDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.listDynamicUrls, connectionRequirement),
              searchDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.searchDynamicUrls, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          } else {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          }
        });
        return this;
      }
    };
    __name(_PackDefinitionBuilder, "PackDefinitionBuilder");
    var PackDefinitionBuilder = _PackDefinitionBuilder;
    exports2.PackDefinitionBuilder = PackDefinitionBuilder;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/schema.js
var require_schema2 = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getEffectivePropertyKeysFromSchema = void 0;
    var schema_1 = require_schema();
    function getEffectivePropertyKeysFromSchema(schema) {
      if (schema.type === schema_1.ValueType.Array) {
        schema = schema.items;
      }
      if (schema.type !== schema_1.ValueType.Object) {
        return;
      }
      return [...new Set(Object.entries(schema.properties).map(([key, property]) => property.fromKey || key))];
    }
    __name(getEffectivePropertyKeysFromSchema, "getEffectivePropertyKeysFromSchema");
    exports2.getEffectivePropertyKeysFromSchema = getEffectivePropertyKeysFromSchema;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/svg.js
var require_svg = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/svg.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SvgConstants = void 0;
    var SvgConstants;
    (function(SvgConstants2) {
      SvgConstants2.DarkModeFragmentId = "DarkMode";
      SvgConstants2.DataUrlPrefix = "data:image/svg+xml;base64,";
      SvgConstants2.DataUrlPrefixWithDarkModeSupport = "data:image/svg+xml;supportsDarkMode=1;base64,";
    })(SvgConstants || (exports2.SvgConstants = SvgConstants = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.makeObjectSchema = exports2.makeAttributionNode = exports2.generateSchema = exports2.ValueType = exports2.ValueHintType = exports2.ScaleIconSet = exports2.PropertyLabelValueTemplate = exports2.LinkDisplayType = exports2.IndexingStrategy = exports2.ImageOutline = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.EmailDisplayType = exports2.DurationUnit = exports2.CurrencyFormat = exports2.AttributionNodeType = exports2.ensureUnreachable = exports2.ensureNonEmptyString = exports2.ensureExists = exports2.assertCondition = exports2.SvgConstants = exports2.getEffectivePropertyKeysFromSchema = exports2.withQueryParams = exports2.joinUrl = exports2.getQueryParams = exports2.simpleAutocomplete = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.makeParameter = exports2.makeTranslateObjectFormula = exports2.makeSyncTable = exports2.makeFormula = exports2.makeEmptyFormula = exports2.makeDynamicSyncTable = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.UserVisibleError = exports2.Type = exports2.MissingScopesError = exports2.StatusCodeError = exports2.PrecannedDateRange = exports2.ParameterType = exports2.NetworkConnection = exports2.UpdateOutcome = exports2.ConnectionRequirement = exports2.OptionsType = exports2.PackDefinitionBuilder = exports2.newPack = exports2.PostSetupType = exports2.AuthenticationType = void 0;
    exports2.TokenExchangeCredentialsLocation = exports2.ValidFetchMethods = exports2.withIdentity = exports2.makeSchema = exports2.makeReferenceSchemaFromObjectSchema = void 0;
    var types_1 = require_types();
    Object.defineProperty(exports2, "AuthenticationType", { enumerable: true, get: function() {
      return types_1.AuthenticationType;
    } });
    var types_2 = require_types();
    Object.defineProperty(exports2, "PostSetupType", { enumerable: true, get: function() {
      return types_2.PostSetupType;
    } });
    var builder_1 = require_builder();
    Object.defineProperty(exports2, "newPack", { enumerable: true, get: function() {
      return builder_1.newPack;
    } });
    var builder_2 = require_builder();
    Object.defineProperty(exports2, "PackDefinitionBuilder", { enumerable: true, get: function() {
      return builder_2.PackDefinitionBuilder;
    } });
    var api_types_1 = require_api_types();
    Object.defineProperty(exports2, "OptionsType", { enumerable: true, get: function() {
      return api_types_1.OptionsType;
    } });
    var api_types_2 = require_api_types();
    Object.defineProperty(exports2, "ConnectionRequirement", { enumerable: true, get: function() {
      return api_types_2.ConnectionRequirement;
    } });
    var api_1 = require_api();
    Object.defineProperty(exports2, "UpdateOutcome", { enumerable: true, get: function() {
      return api_1.UpdateOutcome;
    } });
    var api_types_3 = require_api_types();
    Object.defineProperty(exports2, "NetworkConnection", { enumerable: true, get: function() {
      return api_types_3.NetworkConnection;
    } });
    var api_types_4 = require_api_types();
    Object.defineProperty(exports2, "ParameterType", { enumerable: true, get: function() {
      return api_types_4.ParameterType;
    } });
    var api_types_5 = require_api_types();
    Object.defineProperty(exports2, "PrecannedDateRange", { enumerable: true, get: function() {
      return api_types_5.PrecannedDateRange;
    } });
    var api_2 = require_api();
    Object.defineProperty(exports2, "StatusCodeError", { enumerable: true, get: function() {
      return api_2.StatusCodeError;
    } });
    var api_3 = require_api();
    Object.defineProperty(exports2, "MissingScopesError", { enumerable: true, get: function() {
      return api_3.MissingScopesError;
    } });
    var api_types_6 = require_api_types();
    Object.defineProperty(exports2, "Type", { enumerable: true, get: function() {
      return api_types_6.Type;
    } });
    var api_4 = require_api();
    Object.defineProperty(exports2, "UserVisibleError", { enumerable: true, get: function() {
      return api_4.UserVisibleError;
    } });
    var api_5 = require_api();
    Object.defineProperty(exports2, "makeMetadataFormula", { enumerable: true, get: function() {
      return api_5.makeMetadataFormula;
    } });
    var api_6 = require_api();
    Object.defineProperty(exports2, "makePropertyOptionsFormula", { enumerable: true, get: function() {
      return api_6.makePropertyOptionsFormula;
    } });
    var api_7 = require_api();
    Object.defineProperty(exports2, "makeDynamicSyncTable", { enumerable: true, get: function() {
      return api_7.makeDynamicSyncTable;
    } });
    var api_8 = require_api();
    Object.defineProperty(exports2, "makeEmptyFormula", { enumerable: true, get: function() {
      return api_8.makeEmptyFormula;
    } });
    var api_9 = require_api();
    Object.defineProperty(exports2, "makeFormula", { enumerable: true, get: function() {
      return api_9.makeFormula;
    } });
    var api_10 = require_api();
    Object.defineProperty(exports2, "makeSyncTable", { enumerable: true, get: function() {
      return api_10.makeSyncTable;
    } });
    var api_11 = require_api();
    Object.defineProperty(exports2, "makeTranslateObjectFormula", { enumerable: true, get: function() {
      return api_11.makeTranslateObjectFormula;
    } });
    var api_12 = require_api();
    Object.defineProperty(exports2, "makeParameter", { enumerable: true, get: function() {
      return api_12.makeParameter;
    } });
    var api_13 = require_api();
    Object.defineProperty(exports2, "autocompleteSearchObjects", { enumerable: true, get: function() {
      return api_13.autocompleteSearchObjects;
    } });
    var api_14 = require_api();
    Object.defineProperty(exports2, "makeSimpleAutocompleteMetadataFormula", { enumerable: true, get: function() {
      return api_14.makeSimpleAutocompleteMetadataFormula;
    } });
    var api_15 = require_api();
    Object.defineProperty(exports2, "simpleAutocomplete", { enumerable: true, get: function() {
      return api_15.simpleAutocomplete;
    } });
    var url_1 = require_url();
    Object.defineProperty(exports2, "getQueryParams", { enumerable: true, get: function() {
      return url_1.getQueryParams;
    } });
    var url_2 = require_url();
    Object.defineProperty(exports2, "joinUrl", { enumerable: true, get: function() {
      return url_2.join;
    } });
    var url_3 = require_url();
    Object.defineProperty(exports2, "withQueryParams", { enumerable: true, get: function() {
      return url_3.withQueryParams;
    } });
    var schema_1 = require_schema2();
    Object.defineProperty(exports2, "getEffectivePropertyKeysFromSchema", { enumerable: true, get: function() {
      return schema_1.getEffectivePropertyKeysFromSchema;
    } });
    var svg_1 = require_svg();
    Object.defineProperty(exports2, "SvgConstants", { enumerable: true, get: function() {
      return svg_1.SvgConstants;
    } });
    var ensure_1 = require_ensure();
    Object.defineProperty(exports2, "assertCondition", { enumerable: true, get: function() {
      return ensure_1.assertCondition;
    } });
    var ensure_2 = require_ensure();
    Object.defineProperty(exports2, "ensureExists", { enumerable: true, get: function() {
      return ensure_2.ensureExists;
    } });
    var ensure_3 = require_ensure();
    Object.defineProperty(exports2, "ensureNonEmptyString", { enumerable: true, get: function() {
      return ensure_3.ensureNonEmptyString;
    } });
    var ensure_4 = require_ensure();
    Object.defineProperty(exports2, "ensureUnreachable", { enumerable: true, get: function() {
      return ensure_4.ensureUnreachable;
    } });
    var schema_2 = require_schema();
    Object.defineProperty(exports2, "AttributionNodeType", { enumerable: true, get: function() {
      return schema_2.AttributionNodeType;
    } });
    var schema_3 = require_schema();
    Object.defineProperty(exports2, "CurrencyFormat", { enumerable: true, get: function() {
      return schema_3.CurrencyFormat;
    } });
    var schema_4 = require_schema();
    Object.defineProperty(exports2, "DurationUnit", { enumerable: true, get: function() {
      return schema_4.DurationUnit;
    } });
    var schema_5 = require_schema();
    Object.defineProperty(exports2, "EmailDisplayType", { enumerable: true, get: function() {
      return schema_5.EmailDisplayType;
    } });
    var schema_6 = require_schema();
    Object.defineProperty(exports2, "ImageCornerStyle", { enumerable: true, get: function() {
      return schema_6.ImageCornerStyle;
    } });
    var schema_7 = require_schema();
    Object.defineProperty(exports2, "ImageShapeStyle", { enumerable: true, get: function() {
      return schema_7.ImageShapeStyle;
    } });
    var schema_8 = require_schema();
    Object.defineProperty(exports2, "ImageOutline", { enumerable: true, get: function() {
      return schema_8.ImageOutline;
    } });
    var schema_9 = require_schema();
    Object.defineProperty(exports2, "IndexingStrategy", { enumerable: true, get: function() {
      return schema_9.IndexingStrategy;
    } });
    var schema_10 = require_schema();
    Object.defineProperty(exports2, "LinkDisplayType", { enumerable: true, get: function() {
      return schema_10.LinkDisplayType;
    } });
    var schema_11 = require_schema();
    Object.defineProperty(exports2, "PropertyLabelValueTemplate", { enumerable: true, get: function() {
      return schema_11.PropertyLabelValueTemplate;
    } });
    var schema_12 = require_schema();
    Object.defineProperty(exports2, "ScaleIconSet", { enumerable: true, get: function() {
      return schema_12.ScaleIconSet;
    } });
    var schema_13 = require_schema();
    Object.defineProperty(exports2, "ValueHintType", { enumerable: true, get: function() {
      return schema_13.ValueHintType;
    } });
    var schema_14 = require_schema();
    Object.defineProperty(exports2, "ValueType", { enumerable: true, get: function() {
      return schema_14.ValueType;
    } });
    var schema_15 = require_schema();
    Object.defineProperty(exports2, "generateSchema", { enumerable: true, get: function() {
      return schema_15.generateSchema;
    } });
    var schema_16 = require_schema();
    Object.defineProperty(exports2, "makeAttributionNode", { enumerable: true, get: function() {
      return schema_16.makeAttributionNode;
    } });
    var schema_17 = require_schema();
    Object.defineProperty(exports2, "makeObjectSchema", { enumerable: true, get: function() {
      return schema_17.makeObjectSchema;
    } });
    var schema_18 = require_schema();
    Object.defineProperty(exports2, "makeReferenceSchemaFromObjectSchema", { enumerable: true, get: function() {
      return schema_18.makeReferenceSchemaFromObjectSchema;
    } });
    var schema_19 = require_schema();
    Object.defineProperty(exports2, "makeSchema", { enumerable: true, get: function() {
      return schema_19.makeSchema;
    } });
    var schema_20 = require_schema();
    Object.defineProperty(exports2, "withIdentity", { enumerable: true, get: function() {
      return schema_20.withIdentity;
    } });
    var api_types_7 = require_api_types();
    Object.defineProperty(exports2, "ValidFetchMethods", { enumerable: true, get: function() {
      return api_types_7.ValidFetchMethods;
    } });
    var types_3 = require_types();
    Object.defineProperty(exports2, "TokenExchangeCredentialsLocation", { enumerable: true, get: function() {
      return types_3.TokenExchangeCredentialsLocation;
    } });
  }
});

// src/pack.ts
var pack_exports = {};
__export(pack_exports, {
  pack: () => pack
});
module.exports = __toCommonJS(pack_exports);
init_crypto_shim();
var coda = __toESM(require_dist());

// src/helpers.ts
init_crypto_shim();
function calculatePayment(rate, periods, presentValue, paymentTiming = "end") {
  if (rate === 0)
    return -presentValue / periods;
  const factor = paymentTiming === "beginning" ? 1 + rate : 1;
  return -(rate * presentValue * factor) / (1 - Math.pow(1 + rate, -periods));
}
__name(calculatePayment, "calculatePayment");
function calculatePresentValue(rate, periods, payment, futureValue = 0, paymentTiming = "end") {
  const pvPayments = paymentTiming === "beginning" ? payment * (1 + rate) * (1 - Math.pow(1 + rate, -periods)) / rate : payment * (1 - Math.pow(1 + rate, -periods)) / rate;
  const pvFuture = futureValue / Math.pow(1 + rate, periods);
  return pvPayments + pvFuture;
}
__name(calculatePresentValue, "calculatePresentValue");
function calculateFutureValue(rate, periods, payment, presentValue = 0, paymentTiming = "end") {
  const fvPayments = paymentTiming === "beginning" ? payment * (Math.pow(1 + rate, periods) - 1) / rate * (1 + rate) : payment * (Math.pow(1 + rate, periods) - 1) / rate;
  const fvPresent = presentValue * Math.pow(1 + rate, periods);
  return fvPayments + fvPresent;
}
__name(calculateFutureValue, "calculateFutureValue");
function calculatePeriods(rate, payment, presentValue, futureValue = 0, paymentTiming = "end") {
  const denominator = payment + rate * presentValue * (paymentTiming === "beginning" ? 1 + rate : 1);
  if (denominator === 0)
    throw new Error("Denominator cannot be zero");
  return Math.log((payment + rate * futureValue) / denominator) / Math.log(1 + rate);
}
__name(calculatePeriods, "calculatePeriods");
function calculateRate(periods, payment, presentValue, futureValue = 0, paymentTiming = "end", guess = 0.1) {
  const maxIterations = 1e3;
  const tolerance = 1e-7;
  let rate = guess;
  for (let i = 0; i < maxIterations; i++) {
    const f = calculatePresentValue(rate, periods, payment, futureValue, paymentTiming) - presentValue;
    const delta = 1e-8;
    const f1 = calculatePresentValue(rate + delta, periods, payment, futureValue, paymentTiming) - presentValue;
    const derivative = (f1 - f) / delta;
    const newRate = rate - f / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error("Rate calculation did not converge");
}
__name(calculateRate, "calculateRate");
function cumulativeInterest(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end") {
  let totalInterest2 = 0;
  let balance = presentValue;
  for (let p = 1; p <= endPeriod; p++) {
    const interest = balance * rate;
    if (p >= startPeriod) {
      totalInterest2 += interest;
    }
    const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
    balance = balance + interest + payment;
  }
  return totalInterest2;
}
__name(cumulativeInterest, "cumulativeInterest");
function cumulativePrincipal(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end") {
  let totalPrincipal = 0;
  let balance = presentValue;
  for (let p = 1; p <= endPeriod; p++) {
    const interest = balance * rate;
    const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
    const principal = -payment - interest;
    if (p >= startPeriod) {
      totalPrincipal += principal;
    }
    balance = balance + interest + payment;
  }
  return totalPrincipal;
}
__name(cumulativePrincipal, "cumulativePrincipal");
function interestPayment(rate, periods, presentValue, period, paymentTiming = "end") {
  let balance = presentValue;
  for (let p = 1; p <= period; p++) {
    const interest = balance * rate;
    const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
    balance = balance + interest + payment;
    if (p === period) {
      return interest;
    }
  }
  throw new Error("Period out of range");
}
__name(interestPayment, "interestPayment");
function principalPayment(rate, periods, presentValue, period, paymentTiming = "end") {
  const interest = interestPayment(rate, periods, presentValue, period, paymentTiming);
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  return -payment - interest;
}
__name(principalPayment, "principalPayment");
function totalInterest(rate, periods, presentValue, paymentTiming = "end") {
  let total = 0;
  let balance = presentValue;
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  for (let p = 1; p <= periods; p++) {
    const interest = balance * rate;
    total += interest;
    balance = balance + interest + payment;
  }
  return total;
}
__name(totalInterest, "totalInterest");
function principalBalance(rate, periods, presentValue, period, paymentTiming = "end") {
  let balance = presentValue;
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  for (let p = 1; p <= period; p++) {
    const interest = balance * rate;
    balance = balance + interest + payment;
  }
  return balance;
}
__name(principalBalance, "principalBalance");
function npv(rate, amounts) {
  return amounts.reduce((acc, curr, idx) => acc + curr / Math.pow(1 + rate, idx + 1), 0);
}
__name(npv, "npv");
function irr(amounts, guess = 0.1) {
  const maxIterations = 1e3;
  const tolerance = 1e-7;
  let rate = guess;
  for (let i = 0; i < maxIterations; i++) {
    let npvValue = 0;
    let derivative = 0;
    for (let t = 0; t < amounts.length; t++) {
      npvValue += amounts[t] / Math.pow(1 + rate, t + 1);
      derivative -= (t + 1) * amounts[t] / Math.pow(1 + rate, t + 2);
    }
    const newRate = rate - npvValue / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error("IRR calculation did not converge");
}
__name(irr, "irr");
function xirr(dates, amounts, guess = 0.1) {
  if (dates.length !== amounts.length)
    throw new Error("Dates and amounts must have the same length");
  const maxIterations = 1e3;
  const tolerance = 1e-7;
  let rate = guess;
  const daysBetween = /* @__PURE__ */ __name((start, end) => (end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24), "daysBetween");
  const npvFunc = /* @__PURE__ */ __name((r) => {
    return amounts.reduce((acc, curr, idx) => {
      const days = daysBetween(dates[0], dates[idx]);
      return acc + curr / Math.pow(1 + r, days / 365);
    }, 0);
  }, "npvFunc");
  const derivativeFunc = /* @__PURE__ */ __name((r) => {
    return amounts.reduce((acc, curr, idx) => {
      const days = daysBetween(dates[0], dates[idx]);
      return acc - days / 365 * curr / Math.pow(1 + r, days / 365 + 1);
    }, 0);
  }, "derivativeFunc");
  for (let i = 0; i < maxIterations; i++) {
    const npvValue = npvFunc(rate);
    const derivative = derivativeFunc(rate);
    const newRate = rate - npvValue / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error("XIRR calculation did not converge");
}
__name(xirr, "xirr");
function daysBetweenDates(startDate, endDate) {
  const msInDay = 1e3 * 60 * 60 * 24;
  return Math.floor((endDate.getTime() - startDate.getTime()) / msInDay);
}
__name(daysBetweenDates, "daysBetweenDates");
function inDateRange(testDate, firstDate, secondDate) {
  return testDate >= firstDate && testDate <= secondDate;
}
__name(inDateRange, "inDateRange");
function toFiscal(date, firstMonth, type = "full") {
  const monthMap = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11
  };
  const firstMonthIndex = monthMap[firstMonth];
  if (firstMonthIndex === void 0)
    throw new Error("Invalid first month");
  let fiscalYear = date.getFullYear();
  if (date.getMonth() < firstMonthIndex)
    fiscalYear -= 1;
  let fiscalPeriod = "";
  switch (type) {
    case "year":
      fiscalPeriod = `${fiscalYear}`;
      break;
    case "quarter":
      const fiscalQuarter = Math.floor((date.getMonth() - firstMonthIndex + 12) % 12 / 3) + 1;
      fiscalPeriod = `Q${fiscalQuarter} ${fiscalYear}`;
      break;
    case "month":
      const fiscalMonth = (date.getMonth() - firstMonthIndex + 12) % 12 + 1;
      fiscalPeriod = `${fiscalMonth.toString().padStart(2, "0")} ${fiscalYear}`;
      break;
    case "full":
    default:
      fiscalPeriod = `${date.toISOString().split("T")[0]}`;
  }
  return fiscalPeriod;
}
__name(toFiscal, "toFiscal");
function inFiscal(date, firstMonth, fiscalPeriod) {
  const fiscal = toFiscal(date, firstMonth);
  return fiscal === fiscalPeriod;
}
__name(inFiscal, "inFiscal");

// src/pack.ts
var pack = coda.newPack();
pack.setUserAuthentication({
  type: coda.AuthenticationType.None
});
pack.addFormula({
  name: "Payment",
  description: "Calculates the periodic payment on a loan or annuity.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  // Output type
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, paymentTiming = "end"], context) {
    return calculatePayment(rate, periods, presentValue, paymentTiming);
  }
});
pack.addFormula({
  name: "PresentValue",
  description: "Calculates the present value of an annuity and/or a future amount.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "payment",
      description: "The periodic payment.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "futureValue",
      description: "A future amount after the last period.",
      required: false
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, payment, futureValue = 0, paymentTiming = "end"], context) {
    return calculatePresentValue(rate, periods, payment, futureValue, paymentTiming);
  }
});
pack.addFormula({
  name: "FutureValue",
  description: "Calculates the future value of an annuity and/or a current amount.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "payment",
      description: "The periodic payment.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "A current amount.",
      required: false
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, payment, presentValue = 0, paymentTiming = "end"], context) {
    return calculateFutureValue(rate, periods, payment, presentValue, paymentTiming);
  }
});
pack.addFormula({
  name: "Periods",
  description: "Calculates the number of periods for a loan or annuity.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal. May be zero if a payment is provided.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "payment",
      description: "The periodic payment. May be zero if a rate is provided.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "A current amount. May be zero if a futureValue is provided.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "futureValue",
      description: "A future amount after the last period.",
      required: false
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, payment, presentValue, futureValue = 0, paymentTiming = "end"], context) {
    return calculatePeriods(rate, payment, presentValue, futureValue, paymentTiming);
  }
});
pack.addFormula({
  name: "Rate",
  description: "Calculates the interest rate on a loan or the rate of return on an annuity.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "payment",
      description: "The periodic payment.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "A current amount.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "futureValue",
      description: "A future amount after the last period.",
      required: false
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "guess",
      description: "Rate guess to help calculation.",
      required: false,
      suggestedValue: 0.1
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([periods, payment, presentValue, futureValue = 0, paymentTiming = "end", guess = 0.1], context) {
    return calculateRate(periods, payment, presentValue, futureValue, paymentTiming, guess);
  }
});
pack.addFormula({
  name: "CumulativeInterest",
  description: "Calculates the cumulative interest payments for a given range of periods of an amortized loan.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "startPeriod",
      description: "The first period of the range.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "endPeriod",
      description: "The last period of the range.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end"], context) {
    return cumulativeInterest(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming);
  }
});
pack.addFormula({
  name: "CumulativePrincipal",
  description: "Calculates the cumulative principal payments for a given range of periods of an amortized loan.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "startPeriod",
      description: "The first period of the range.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "endPeriod",
      description: "The last period of the range.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end"], context) {
    return cumulativePrincipal(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming);
  }
});
pack.addFormula({
  name: "InterestPayment",
  description: "Calculates the interest portion of an amortized loan payment for a given period.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "period",
      description: "The period for which the interest payment is to be calculated.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return interestPayment(rate, periods, presentValue, period, paymentTiming);
  }
});
pack.addFormula({
  name: "PrincipalPayment",
  description: "Calculates the principal portion payment of an amortized loan payment for a given period.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "period",
      description: "The period for which the principal payment is to be calculated.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return principalPayment(rate, periods, presentValue, period, paymentTiming);
  }
});
pack.addFormula({
  name: "TotalInterest",
  description: "Calculates the total interest that would be paid on an amortized loan.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, paymentTiming = "end"], context) {
    return totalInterest(rate, periods, presentValue, paymentTiming);
  }
});
pack.addFormula({
  name: "PrincipalBalance",
  description: "Calculates the principal balance of an amortized loan as of a given period.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "periods",
      description: "The number of periods.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "presentValue",
      description: "The principal amount or present value.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "period",
      description: "The period for which the principal balance is to be calculated.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paymentTiming",
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: "end"
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return principalBalance(rate, periods, presentValue, period, paymentTiming);
  }
});
pack.addFormula({
  name: "NPV",
  description: "Calculates the net present value of a series of cash flows.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "rate",
      description: "The rate per period, expressed as a decimal.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: "amounts",
      description: "A list of cash flows with one cash flow per period. Use negative values for outflows and positive values for inflows.",
      required: true
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([rate, amounts], context) {
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    return npv(rate, amounts);
  }
});
pack.addFormula({
  name: "IRR",
  description: "Calculates the internal rate of return for a series of cash flows.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: "amounts",
      description: "A list of cash flows with one cash flow per period. Use negative values for outflows and positive values for inflows.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "guess",
      description: "IRR guess to help calculation.",
      required: false,
      suggestedValue: 0.1
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([amounts, guess], context) {
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    return irr(amounts, guess);
  }
});
pack.addFormula({
  name: "XIRR",
  description: "Calculates the extended internal rate of return for a series of dates and cash flows.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      isArray: true,
      name: "dates",
      description: "A list of dates that corresponds to the list of amounts provided.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: "amounts",
      description: "A list of cash flow amounts that corresponds to the dates provided.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "guess",
      description: "XIRR guess to help calculation.",
      required: false,
      suggestedValue: 0.1
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([dates, amounts, guess], context) {
    if (!dates || !Array.isArray(dates)) {
      throw new Error("Dates must be a defined array of strings.");
    }
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    const parsedDates = dates.map((d) => new Date(d));
    return xirr(parsedDates, amounts, guess);
  }
});
pack.addFormula({
  name: "DaysBetweenDates",
  description: "Calculates the number of days between two dates.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "startDate",
      description: "The first date.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "endDate",
      description: "The second date.",
      required: true
    })
  ],
  resultType: coda.ValueType.Number,
  execute: async function([startDate, endDate], context) {
    return daysBetweenDates(new Date(startDate), new Date(endDate));
  }
});
pack.addFormula({
  name: "InDateRange",
  description: "Checks if a given date is within a range of dates.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "testDate",
      description: "The date to test.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "firstDate",
      description: "The first date in the range.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "secondDate",
      description: "The second date in the range.",
      required: true
    })
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function([testDate, firstDate, secondDate], context) {
    return inDateRange(new Date(testDate), new Date(firstDate), new Date(secondDate));
  }
});
pack.addFormula({
  name: "ToFiscal",
  description: "Returns a fiscal date (as text) given a calendar date.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "date",
      description: "A calendar date.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "firstMonth",
      description: "The first month of the fiscal year, such as 'Mar', 'May', or 'Oct'.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "type",
      description: "The type of period to return.",
      required: false,
      suggestedValue: "full",
      options: [
        { text: "Full Date", value: "full" },
        { text: "Year", value: "year" },
        { text: "Quarter", value: "quarter" },
        { text: "Month", value: "month" }
      ]
    })
  ],
  resultType: coda.ValueType.String,
  execute: async function([date, firstMonth, type = "full"], context) {
    return toFiscal(new Date(date), firstMonth, type);
  }
});
pack.addFormula({
  name: "InFiscal",
  description: "Checks if a given date is within a fiscal period.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "date",
      description: "A calendar date to test.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "firstMonth",
      description: "The first month of the fiscal year, such as 'Mar', 'May', or 'Oct'.",
      required: true
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fiscalPeriod",
      description: "The fiscal period to test date against, e.g., '1984' for year, 'Q2 1984' for quarter, or '05 1984' for month.",
      required: false
    })
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function([date, firstMonth, fiscalPeriod = ""], context) {
    return inFiscal(new Date(date), firstMonth, fiscalPeriod);
  }
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  pack
});
/*! Bundled license information:

pascalcase/index.js:
  (*!
   * pascalcase <https://github.com/jonschlinkert/pascalcase>
   *
   * Copyright (c) 2015-present, Jon ("Schlink") Schlinkert.
   * Licensed under the MIT License.
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL21lcnNlbm5lLXR3aXN0ZXIvc3JjL21lcnNlbm5lLXR3aXN0ZXIuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvdGVzdGluZy9pbmplY3Rpb25zL2NyeXB0b19zaGltLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L3R5cGVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaV90eXBlcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL2Vuc3VyZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL29iamVjdF91dGlscy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL21pZ3JhdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcGFzY2FsY2FzZS9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9zY2hlbWEuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nsb25lL2Nsb25lLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9ldmFsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvcmFuZ2UuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9yZWYuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9zeW50YXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy90eXBlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdXJpLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9oYXMtc3ltYm9scy9zaGFtcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvaGFzLXN5bWJvbHMvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2hhcy1wcm90by9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvZnVuY3Rpb24tYmluZC9pbXBsZW1lbnRhdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvZnVuY3Rpb24tYmluZC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvaGFzb3duL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9nZXQtaW50cmluc2ljL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9lcy1kZWZpbmUtcHJvcGVydHkvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2dvcGQvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2RlZmluZS1kYXRhLXByb3BlcnR5L2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9oYXMtcHJvcGVydHktZGVzY3JpcHRvcnMvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NldC1mdW5jdGlvbi1sZW5ndGgvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2NhbGwtYmluZC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kL2NhbGxCb3VuZC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvb2JqZWN0LWluc3BlY3QvdXRpbC5pbnNwZWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9vYmplY3QtaW5zcGVjdC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9ub2RlX21vZHVsZXMvcXMvbGliL2Zvcm1hdHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL25vZGVfbW9kdWxlcy9xcy9saWIvdXRpbHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL25vZGVfbW9kdWxlcy9xcy9saWIvc3RyaW5naWZ5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9ub2RlX21vZHVsZXMvcXMvbGliL3BhcnNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9ub2RlX21vZHVsZXMvcXMvbGliL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9yZXF1aXJlcy1wb3J0L2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWVyeXN0cmluZ2lmeS9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdXJsLXBhcnNlL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hlbHBlcnMvdXJsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hhbmRsZXJfdGVtcGxhdGVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9idWlsZGVyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hlbHBlcnMvc2NoZW1hLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hlbHBlcnMvc3ZnLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2luZGV4LmpzIiwgIi4uLy4uLy4uL3NyYy9wYWNrLnRzIiwgIi4uLy4uLy4uL3NyYy9oZWxwZXJzLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKlxuICBodHRwczovL2dpdGh1Yi5jb20vYmFua3NlYW4gd3JhcHBlZCBNYWtvdG8gTWF0c3Vtb3RvIGFuZCBUYWt1amkgTmlzaGltdXJhJ3MgY29kZSBpbiBhIG5hbWVzcGFjZVxuICBzbyBpdCdzIGJldHRlciBlbmNhcHN1bGF0ZWQuIE5vdyB5b3UgY2FuIGhhdmUgbXVsdGlwbGUgcmFuZG9tIG51bWJlciBnZW5lcmF0b3JzXG4gIGFuZCB0aGV5IHdvbid0IHN0b21wIGFsbCBvdmVyIGVhY2hvdGhlcidzIHN0YXRlLlxuXG4gIElmIHlvdSB3YW50IHRvIHVzZSB0aGlzIGFzIGEgc3Vic3RpdHV0ZSBmb3IgTWF0aC5yYW5kb20oKSwgdXNlIHRoZSByYW5kb20oKVxuICBtZXRob2QgbGlrZSBzbzpcblxuICB2YXIgbSA9IG5ldyBNZXJzZW5uZVR3aXN0ZXIoKTtcbiAgdmFyIHJhbmRvbU51bWJlciA9IG0ucmFuZG9tKCk7XG5cbiAgWW91IGNhbiBhbHNvIGNhbGwgdGhlIG90aGVyIGdlbnJhbmRfe2Zvb30oKSBtZXRob2RzIG9uIHRoZSBpbnN0YW5jZS5cblxuICBJZiB5b3Ugd2FudCB0byB1c2UgYSBzcGVjaWZpYyBzZWVkIGluIG9yZGVyIHRvIGdldCBhIHJlcGVhdGFibGUgcmFuZG9tXG4gIHNlcXVlbmNlLCBwYXNzIGFuIGludGVnZXIgaW50byB0aGUgY29uc3RydWN0b3I6XG5cbiAgdmFyIG0gPSBuZXcgTWVyc2VubmVUd2lzdGVyKDEyMyk7XG5cbiAgYW5kIHRoYXQgd2lsbCBhbHdheXMgcHJvZHVjZSB0aGUgc2FtZSByYW5kb20gc2VxdWVuY2UuXG5cbiAgU2VhbiBNY0N1bGxvdWdoIChiYW5rc2VhbkBnbWFpbC5jb20pXG4qL1xuXG4vKlxuICAgQSBDLXByb2dyYW0gZm9yIE1UMTk5MzcsIHdpdGggaW5pdGlhbGl6YXRpb24gaW1wcm92ZWQgMjAwMi8xLzI2LlxuICAgQ29kZWQgYnkgVGFrdWppIE5pc2hpbXVyYSBhbmQgTWFrb3RvIE1hdHN1bW90by5cblxuICAgQmVmb3JlIHVzaW5nLCBpbml0aWFsaXplIHRoZSBzdGF0ZSBieSB1c2luZyBpbml0X3NlZWQoc2VlZClcbiAgIG9yIGluaXRfYnlfYXJyYXkoaW5pdF9rZXksIGtleV9sZW5ndGgpLlxuXG4gICBDb3B5cmlnaHQgKEMpIDE5OTcgLSAyMDAyLCBNYWtvdG8gTWF0c3Vtb3RvIGFuZCBUYWt1amkgTmlzaGltdXJhLFxuICAgQWxsIHJpZ2h0cyByZXNlcnZlZC5cblxuICAgUmVkaXN0cmlidXRpb24gYW5kIHVzZSBpbiBzb3VyY2UgYW5kIGJpbmFyeSBmb3Jtcywgd2l0aCBvciB3aXRob3V0XG4gICBtb2RpZmljYXRpb24sIGFyZSBwZXJtaXR0ZWQgcHJvdmlkZWQgdGhhdCB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnNcbiAgIGFyZSBtZXQ6XG5cbiAgICAgMS4gUmVkaXN0cmlidXRpb25zIG9mIHNvdXJjZSBjb2RlIG11c3QgcmV0YWluIHRoZSBhYm92ZSBjb3B5cmlnaHRcbiAgICAgICAgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyLlxuXG4gICAgIDIuIFJlZGlzdHJpYnV0aW9ucyBpbiBiaW5hcnkgZm9ybSBtdXN0IHJlcHJvZHVjZSB0aGUgYWJvdmUgY29weXJpZ2h0XG4gICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lciBpbiB0aGVcbiAgICAgICAgZG9jdW1lbnRhdGlvbiBhbmQvb3Igb3RoZXIgbWF0ZXJpYWxzIHByb3ZpZGVkIHdpdGggdGhlIGRpc3RyaWJ1dGlvbi5cblxuICAgICAzLiBUaGUgbmFtZXMgb2YgaXRzIGNvbnRyaWJ1dG9ycyBtYXkgbm90IGJlIHVzZWQgdG8gZW5kb3JzZSBvciBwcm9tb3RlXG4gICAgICAgIHByb2R1Y3RzIGRlcml2ZWQgZnJvbSB0aGlzIHNvZnR3YXJlIHdpdGhvdXQgc3BlY2lmaWMgcHJpb3Igd3JpdHRlblxuICAgICAgICBwZXJtaXNzaW9uLlxuXG4gICBUSElTIFNPRlRXQVJFIElTIFBST1ZJREVEIEJZIFRIRSBDT1BZUklHSFQgSE9MREVSUyBBTkQgQ09OVFJJQlVUT1JTXG4gICBcIkFTIElTXCIgQU5EIEFOWSBFWFBSRVNTIE9SIElNUExJRUQgV0FSUkFOVElFUywgSU5DTFVESU5HLCBCVVQgTk9UXG4gICBMSU1JVEVEIFRPLCBUSEUgSU1QTElFRCBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUyBGT1JcbiAgIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFSRSBESVNDTEFJTUVELiAgSU4gTk8gRVZFTlQgU0hBTEwgVEhFIENPUFlSSUdIVCBPV05FUiBPUlxuICAgQ09OVFJJQlVUT1JTIEJFIExJQUJMRSBGT1IgQU5ZIERJUkVDVCwgSU5ESVJFQ1QsIElOQ0lERU5UQUwsIFNQRUNJQUwsXG4gICBFWEVNUExBUlksIE9SIENPTlNFUVVFTlRJQUwgREFNQUdFUyAoSU5DTFVESU5HLCBCVVQgTk9UIExJTUlURUQgVE8sXG4gICBQUk9DVVJFTUVOVCBPRiBTVUJTVElUVVRFIEdPT0RTIE9SIFNFUlZJQ0VTOyBMT1NTIE9GIFVTRSwgREFUQSwgT1JcbiAgIFBST0ZJVFM7IE9SIEJVU0lORVNTIElOVEVSUlVQVElPTikgSE9XRVZFUiBDQVVTRUQgQU5EIE9OIEFOWSBUSEVPUlkgT0ZcbiAgIExJQUJJTElUWSwgV0hFVEhFUiBJTiBDT05UUkFDVCwgU1RSSUNUIExJQUJJTElUWSwgT1IgVE9SVCAoSU5DTFVESU5HXG4gICBORUdMSUdFTkNFIE9SIE9USEVSV0lTRSkgQVJJU0lORyBJTiBBTlkgV0FZIE9VVCBPRiBUSEUgVVNFIE9GIFRISVNcbiAgIFNPRlRXQVJFLCBFVkVOIElGIEFEVklTRUQgT0YgVEhFIFBPU1NJQklMSVRZIE9GIFNVQ0ggREFNQUdFLlxuXG5cbiAgIEFueSBmZWVkYmFjayBpcyB2ZXJ5IHdlbGNvbWUuXG4gICBodHRwOi8vd3d3Lm1hdGguc2NpLmhpcm9zaGltYS11LmFjLmpwL35tLW1hdC9NVC9lbXQuaHRtbFxuICAgZW1haWw6IG0tbWF0IEAgbWF0aC5zY2kuaGlyb3NoaW1hLXUuYWMuanAgKHJlbW92ZSBzcGFjZSlcbiovXG5cbnZhciBNZXJzZW5uZVR3aXN0ZXIgPSBmdW5jdGlvbihzZWVkKSB7XG5cdGlmIChzZWVkID09IHVuZGVmaW5lZCkge1xuXHRcdHNlZWQgPSBuZXcgRGF0ZSgpLmdldFRpbWUoKTtcblx0fVxuXG5cdC8qIFBlcmlvZCBwYXJhbWV0ZXJzICovXG5cdHRoaXMuTiA9IDYyNDtcblx0dGhpcy5NID0gMzk3O1xuXHR0aGlzLk1BVFJJWF9BID0gMHg5OTA4YjBkZjsgICAvKiBjb25zdGFudCB2ZWN0b3IgYSAqL1xuXHR0aGlzLlVQUEVSX01BU0sgPSAweDgwMDAwMDAwOyAvKiBtb3N0IHNpZ25pZmljYW50IHctciBiaXRzICovXG5cdHRoaXMuTE9XRVJfTUFTSyA9IDB4N2ZmZmZmZmY7IC8qIGxlYXN0IHNpZ25pZmljYW50IHIgYml0cyAqL1xuXG5cdHRoaXMubXQgPSBuZXcgQXJyYXkodGhpcy5OKTsgLyogdGhlIGFycmF5IGZvciB0aGUgc3RhdGUgdmVjdG9yICovXG5cdHRoaXMubXRpPXRoaXMuTisxOyAvKiBtdGk9PU4rMSBtZWFucyBtdFtOXSBpcyBub3QgaW5pdGlhbGl6ZWQgKi9cblxuXHRpZiAoc2VlZC5jb25zdHJ1Y3RvciA9PSBBcnJheSkge1xuXHRcdHRoaXMuaW5pdF9ieV9hcnJheShzZWVkLCBzZWVkLmxlbmd0aCk7XG5cdH1cblx0ZWxzZSB7XG5cdFx0dGhpcy5pbml0X3NlZWQoc2VlZCk7XG5cdH1cbn1cblxuLyogaW5pdGlhbGl6ZXMgbXRbTl0gd2l0aCBhIHNlZWQgKi9cbi8qIG9yaWdpbiBuYW1lIGluaXRfZ2VucmFuZCAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5pbml0X3NlZWQgPSBmdW5jdGlvbihzKSB7XG5cdHRoaXMubXRbMF0gPSBzID4+PiAwO1xuXHRmb3IgKHRoaXMubXRpPTE7IHRoaXMubXRpPHRoaXMuTjsgdGhpcy5tdGkrKykge1xuXHRcdHZhciBzID0gdGhpcy5tdFt0aGlzLm10aS0xXSBeICh0aGlzLm10W3RoaXMubXRpLTFdID4+PiAzMCk7XG5cdFx0dGhpcy5tdFt0aGlzLm10aV0gPSAoKCgoKHMgJiAweGZmZmYwMDAwKSA+Pj4gMTYpICogMTgxMjQzMzI1MykgPDwgMTYpICsgKHMgJiAweDAwMDBmZmZmKSAqIDE4MTI0MzMyNTMpXG5cdFx0KyB0aGlzLm10aTtcblx0XHQvKiBTZWUgS251dGggVEFPQ1AgVm9sMi4gM3JkIEVkLiBQLjEwNiBmb3IgbXVsdGlwbGllci4gKi9cblx0XHQvKiBJbiB0aGUgcHJldmlvdXMgdmVyc2lvbnMsIE1TQnMgb2YgdGhlIHNlZWQgYWZmZWN0ICAgKi9cblx0XHQvKiBvbmx5IE1TQnMgb2YgdGhlIGFycmF5IG10W10uICAgICAgICAgICAgICAgICAgICAgICAgKi9cblx0XHQvKiAyMDAyLzAxLzA5IG1vZGlmaWVkIGJ5IE1ha290byBNYXRzdW1vdG8gICAgICAgICAgICAgKi9cblx0XHR0aGlzLm10W3RoaXMubXRpXSA+Pj49IDA7XG5cdFx0LyogZm9yID4zMiBiaXQgbWFjaGluZXMgKi9cblx0fVxufVxuXG4vKiBpbml0aWFsaXplIGJ5IGFuIGFycmF5IHdpdGggYXJyYXktbGVuZ3RoICovXG4vKiBpbml0X2tleSBpcyB0aGUgYXJyYXkgZm9yIGluaXRpYWxpemluZyBrZXlzICovXG4vKiBrZXlfbGVuZ3RoIGlzIGl0cyBsZW5ndGggKi9cbi8qIHNsaWdodCBjaGFuZ2UgZm9yIEMrKywgMjAwNC8yLzI2ICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLmluaXRfYnlfYXJyYXkgPSBmdW5jdGlvbihpbml0X2tleSwga2V5X2xlbmd0aCkge1xuXHR2YXIgaSwgaiwgaztcblx0dGhpcy5pbml0X3NlZWQoMTk2NTAyMTgpO1xuXHRpPTE7IGo9MDtcblx0ayA9ICh0aGlzLk4+a2V5X2xlbmd0aCA/IHRoaXMuTiA6IGtleV9sZW5ndGgpO1xuXHRmb3IgKDsgazsgay0tKSB7XG5cdFx0dmFyIHMgPSB0aGlzLm10W2ktMV0gXiAodGhpcy5tdFtpLTFdID4+PiAzMClcblx0XHR0aGlzLm10W2ldID0gKHRoaXMubXRbaV0gXiAoKCgoKHMgJiAweGZmZmYwMDAwKSA+Pj4gMTYpICogMTY2NDUyNSkgPDwgMTYpICsgKChzICYgMHgwMDAwZmZmZikgKiAxNjY0NTI1KSkpXG5cdFx0KyBpbml0X2tleVtqXSArIGo7IC8qIG5vbiBsaW5lYXIgKi9cblx0XHR0aGlzLm10W2ldID4+Pj0gMDsgLyogZm9yIFdPUkRTSVpFID4gMzIgbWFjaGluZXMgKi9cblx0XHRpKys7IGorKztcblx0XHRpZiAoaT49dGhpcy5OKSB7IHRoaXMubXRbMF0gPSB0aGlzLm10W3RoaXMuTi0xXTsgaT0xOyB9XG5cdFx0aWYgKGo+PWtleV9sZW5ndGgpIGo9MDtcblx0fVxuXHRmb3IgKGs9dGhpcy5OLTE7IGs7IGstLSkge1xuXHRcdHZhciBzID0gdGhpcy5tdFtpLTFdIF4gKHRoaXMubXRbaS0xXSA+Pj4gMzApO1xuXHRcdHRoaXMubXRbaV0gPSAodGhpcy5tdFtpXSBeICgoKCgocyAmIDB4ZmZmZjAwMDApID4+PiAxNikgKiAxNTY2MDgzOTQxKSA8PCAxNikgKyAocyAmIDB4MDAwMGZmZmYpICogMTU2NjA4Mzk0MSkpXG5cdFx0LSBpOyAvKiBub24gbGluZWFyICovXG5cdFx0dGhpcy5tdFtpXSA+Pj49IDA7IC8qIGZvciBXT1JEU0laRSA+IDMyIG1hY2hpbmVzICovXG5cdFx0aSsrO1xuXHRcdGlmIChpPj10aGlzLk4pIHsgdGhpcy5tdFswXSA9IHRoaXMubXRbdGhpcy5OLTFdOyBpPTE7IH1cblx0fVxuXG5cdHRoaXMubXRbMF0gPSAweDgwMDAwMDAwOyAvKiBNU0IgaXMgMTsgYXNzdXJpbmcgbm9uLXplcm8gaW5pdGlhbCBhcnJheSAqL1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDB4ZmZmZmZmZmZdLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX2ludDMyICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9pbnQgPSBmdW5jdGlvbigpIHtcblx0dmFyIHk7XG5cdHZhciBtYWcwMSA9IG5ldyBBcnJheSgweDAsIHRoaXMuTUFUUklYX0EpO1xuXHQvKiBtYWcwMVt4XSA9IHggKiBNQVRSSVhfQSAgZm9yIHg9MCwxICovXG5cblx0aWYgKHRoaXMubXRpID49IHRoaXMuTikgeyAvKiBnZW5lcmF0ZSBOIHdvcmRzIGF0IG9uZSB0aW1lICovXG5cdFx0dmFyIGtrO1xuXG5cdFx0aWYgKHRoaXMubXRpID09IHRoaXMuTisxKSAgLyogaWYgaW5pdF9zZWVkKCkgaGFzIG5vdCBiZWVuIGNhbGxlZCwgKi9cblx0XHRcdHRoaXMuaW5pdF9zZWVkKDU0ODkpOyAgLyogYSBkZWZhdWx0IGluaXRpYWwgc2VlZCBpcyB1c2VkICovXG5cblx0XHRmb3IgKGtrPTA7a2s8dGhpcy5OLXRoaXMuTTtraysrKSB7XG5cdFx0XHR5ID0gKHRoaXMubXRba2tdJnRoaXMuVVBQRVJfTUFTSyl8KHRoaXMubXRba2srMV0mdGhpcy5MT1dFUl9NQVNLKTtcblx0XHRcdHRoaXMubXRba2tdID0gdGhpcy5tdFtrayt0aGlzLk1dIF4gKHkgPj4+IDEpIF4gbWFnMDFbeSAmIDB4MV07XG5cdFx0fVxuXHRcdGZvciAoO2trPHRoaXMuTi0xO2trKyspIHtcblx0XHRcdHkgPSAodGhpcy5tdFtra10mdGhpcy5VUFBFUl9NQVNLKXwodGhpcy5tdFtraysxXSZ0aGlzLkxPV0VSX01BU0spO1xuXHRcdFx0dGhpcy5tdFtra10gPSB0aGlzLm10W2trKyh0aGlzLk0tdGhpcy5OKV0gXiAoeSA+Pj4gMSkgXiBtYWcwMVt5ICYgMHgxXTtcblx0XHR9XG5cdFx0eSA9ICh0aGlzLm10W3RoaXMuTi0xXSZ0aGlzLlVQUEVSX01BU0spfCh0aGlzLm10WzBdJnRoaXMuTE9XRVJfTUFTSyk7XG5cdFx0dGhpcy5tdFt0aGlzLk4tMV0gPSB0aGlzLm10W3RoaXMuTS0xXSBeICh5ID4+PiAxKSBeIG1hZzAxW3kgJiAweDFdO1xuXG5cdFx0dGhpcy5tdGkgPSAwO1xuXHR9XG5cblx0eSA9IHRoaXMubXRbdGhpcy5tdGkrK107XG5cblx0LyogVGVtcGVyaW5nICovXG5cdHkgXj0gKHkgPj4+IDExKTtcblx0eSBePSAoeSA8PCA3KSAmIDB4OWQyYzU2ODA7XG5cdHkgXj0gKHkgPDwgMTUpICYgMHhlZmM2MDAwMDtcblx0eSBePSAoeSA+Pj4gMTgpO1xuXG5cdHJldHVybiB5ID4+PiAwO1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDB4N2ZmZmZmZmZdLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX2ludDMxICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9pbnQzMSA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gKHRoaXMucmFuZG9tX2ludCgpPj4+MSk7XG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMV0tcmVhbC1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9yZWFsMSAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW5jbCA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gdGhpcy5yYW5kb21faW50KCkqKDEuMC80Mjk0OTY3Mjk1LjApO1xuXHQvKiBkaXZpZGVkIGJ5IDJeMzItMSAqL1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDEpLXJlYWwtaW50ZXJ2YWwgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiB0aGlzLnJhbmRvbV9pbnQoKSooMS4wLzQyOTQ5NjcyOTYuMCk7XG5cdC8qIGRpdmlkZWQgYnkgMl4zMiAqL1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uICgwLDEpLXJlYWwtaW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfcmVhbDMgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2V4Y2wgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuICh0aGlzLnJhbmRvbV9pbnQoKSArIDAuNSkqKDEuMC80Mjk0OTY3Mjk2LjApO1xuXHQvKiBkaXZpZGVkIGJ5IDJeMzIgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwxKSB3aXRoIDUzLWJpdCByZXNvbHV0aW9uKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfcmVzNTMgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2xvbmcgPSBmdW5jdGlvbigpIHtcblx0dmFyIGE9dGhpcy5yYW5kb21faW50KCk+Pj41LCBiPXRoaXMucmFuZG9tX2ludCgpPj4+Njtcblx0cmV0dXJuKGEqNjcxMDg4NjQuMCtiKSooMS4wLzkwMDcxOTkyNTQ3NDA5OTIuMCk7XG59XG5cbi8qIFRoZXNlIHJlYWwgdmVyc2lvbnMgYXJlIGR1ZSB0byBJc2FrdSBXYWRhLCAyMDAyLzAxLzA5IGFkZGVkICovXG5cbm1vZHVsZS5leHBvcnRzID0gTWVyc2VubmVUd2lzdGVyO1xuIiwgIi8vIGl2bSBkb2Vucyd0IGhhdmUgYSBjcnlwdG8gaW1wbGVtZW50YXRpb24uIHNpbmNlIHdlIGJyb3dzZXJpZnkgbW9kdWxlcyBhbHJlYWR5LCB0aGlzIHNoaW0gaW1wbGVtZW50cyB0aGUgYnJvd3NlciBjcnlwdG8gaW50ZXJmYWNlLlxuLy8gaW5zcGlyZWQgYnkgaHR0cHM6Ly9naXRodWIuY29tL2t1bWF2aXMvcG9seWZpbGwtY3J5cHRvLmdldHJhbmRvbXZhbHVlcy9ibG9iL21hc3Rlci9pbmRleC5qc1xuXG52YXIgTWVyc2VubmVUd2lzdGVyID0gcmVxdWlyZSgnbWVyc2VubmUtdHdpc3RlcicpO1xuXG52YXIgdHdpc3RlciA9IG5ldyBNZXJzZW5uZVR3aXN0ZXIoTWF0aC5yYW5kb20oKSAqIE51bWJlci5NQVhfU0FGRV9JTlRFR0VSKTtcblxuZnVuY3Rpb24gZ2V0UmFuZG9tVmFsdWVzKGFidikge1xuICB2YXIgbCA9IGFidi5sZW5ndGg7XG4gIHdoaWxlIChsLS0pIHtcbiAgICBhYnZbbF0gPSBNYXRoLmZsb29yKHJhbmRvbUZsb2F0KCkgKiAyNTYpO1xuICB9XG4gIHJldHVybiBhYnY7XG59XG5cbmZ1bmN0aW9uIHJhbmRvbUZsb2F0KCkge1xuICByZXR1cm4gdHdpc3Rlci5yYW5kb20oKTtcbn1cblxuZXhwb3J0IGNvbnN0IGNyeXB0byA9IHtcbiAgZ2V0UmFuZG9tVmFsdWVzLFxufTtcblxuLy8gZXNidWlsZCBpc24ndCBpbmplY3RpbmcgdGhlIHNoaW0gZXhwb3J0cyBpbnRvIGdsb2JhbC4gaW4gdGhpcyBwYXJ0aWN1bGFyIGNhc2UsIGNyeXB0b1xuLy8gbGlicmFyeSBpcyB1c3VhbGx5IHVzZWQgYXMgZ2xvYmFsLmNyeXB0byB3aGljaCByZXR1cm5zIHVuZGVmaW5lZCBvdGhlcndpc2UuXG4vL1xuLy8gYWx0ZXJuYXRpdmVseSBhIGZldyBvdGhlciBhcHByb2FjaGVzIGFyZSB0cmllZDpcbi8vIC0gc2hpbSBnbG9iYWw6IHdoaWNoIGRvZXNuJ3Qgd29yayB3aXRoIFZNIHNvbWVob3cgc2luY2UgdGhlIFZNIG1hbmFnZXMgY29udGV4dC5nbG9iYWwgd2hpY2hcbi8vICAgc2VlbXMgYSBkaWZmZXJlbnQgb2JqZWN0IGZyb20gdGhlIGdsb2JhbCBoZXJlLiBjYXVzaW5nIG1hbmlmZXN0IHRvIGJlIHVuZGVmaW5lZC5cbi8vIC0gdXNlIGVzYnVpbGQgZGVmaW5lIGdsb2JhbC5jcnlwdG86IGNyeXB0by4gZGlkbid0IHdvcmsuXG4vLyAtIGh0dHBzOi8vZ2l0aHViLmNvbS9ldmFudy9lc2J1aWxkL2lzc3Vlcy8yOTYgRGlkbid0IHdvcmsgc2luY2Ugd2UgYmFubmVkIGV2YWwgaW4gVk0uXG4vL1xuLy8gTGFzdGx5LCB3ZSBjYW4gbW92ZSB0aGlzIHNoaW0gdG8gdGh1bmsgYnVuZGxlIGFuZCByZWdpc3RlciBpdCBpbnRvIGdsb2JhbCBmcm9tIHRoZSB0aHVuayBidW5kbGUuXG4vLyBJdCBoYXMgdGhlIHNhbWUgc2lkZSBlZmZlY3Qgb2YgdGhlIHNoaW0gdGhvdWdoLlxuLy9cbi8vIHBsZWFzZSBub3RlIHRoYXQgdGhpcyBjYXVzZXMgYSBnbG9iYWwgbGVhayBhbmQgbmVlZHMgYmUgaWdub3JlZCBpbiBzb21lIGNvbmZpZ3MuXG4vLyBOb2RlIDE5IGhhcyBuYXRpdmUgc3VwcG9ydCBmb3IgdGhlIGNyeXB0byBtb2R1bGUuXG5pZiAoIWdsb2JhbC5jcnlwdG8/LmdldFJhbmRvbVZhbHVlcykge1xuICBnbG9iYWwuY3J5cHRvID0gY3J5cHRvO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5IdHRwU3RhdHVzQ29kZSA9IGV4cG9ydHMuU3luY0ludGVydmFsID0gZXhwb3J0cy5RdW90YUxpbWl0VHlwZSA9IGV4cG9ydHMuRmVhdHVyZVNldCA9IGV4cG9ydHMuUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzID0gZXhwb3J0cy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IGV4cG9ydHMuUG9zdFNldHVwVHlwZSA9IGV4cG9ydHMuQXV0aGVudGljYXRpb25UeXBlID0gZXhwb3J0cy5QYWNrQ2F0ZWdvcnkgPSB2b2lkIDA7XG4vKipcbiAqIEBkZXByZWNhdGVkXG4gKi9cbnZhciBQYWNrQ2F0ZWdvcnk7XG4oZnVuY3Rpb24gKFBhY2tDYXRlZ29yeSkge1xuICAgIFBhY2tDYXRlZ29yeVtcIkNSTVwiXSA9IFwiQ1JNXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiQ2FsZW5kYXJcIl0gPSBcIkNhbGVuZGFyXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiQ29tbXVuaWNhdGlvblwiXSA9IFwiQ29tbXVuaWNhdGlvblwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkRhdGFTdG9yYWdlXCJdID0gXCJEYXRhU3RvcmFnZVwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkRlc2lnblwiXSA9IFwiRGVzaWduXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRmluYW5jaWFsXCJdID0gXCJGaW5hbmNpYWxcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJGdW5cIl0gPSBcIkZ1blwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkdlb1wiXSA9IFwiR2VvXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiSVRcIl0gPSBcIklUXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiTWF0aGVtYXRpY3NcIl0gPSBcIk1hdGhlbWF0aWNzXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiT3JnYW5pemF0aW9uXCJdID0gXCJPcmdhbml6YXRpb25cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJSZWNydWl0aW5nXCJdID0gXCJSZWNydWl0aW5nXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiU2hvcHBpbmdcIl0gPSBcIlNob3BwaW5nXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiU29jaWFsXCJdID0gXCJTb2NpYWxcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJTcG9ydHNcIl0gPSBcIlNwb3J0c1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlRyYXZlbFwiXSA9IFwiVHJhdmVsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiV2VhdGhlclwiXSA9IFwiV2VhdGhlclwiO1xufSkoUGFja0NhdGVnb3J5IHx8IChleHBvcnRzLlBhY2tDYXRlZ29yeSA9IFBhY2tDYXRlZ29yeSA9IHt9KSk7XG4vKipcbiAqIEF1dGhlbnRpY2F0aW9uIHR5cGVzIHN1cHBvcnRlZCBieSBDb2RhIFBhY2tzLlxuICpcbiAqIEBzZWUgW0F1dGhlbnRpY2F0aW5nIHdpdGggb3RoZXIgc2VydmljZXNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2Jhc2ljcy9hdXRoZW50aWNhdGlvbi8pXG4gKiBAc2VlIFtBdXRoZW50aWNhdGlvbiBzYW1wbGVzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L3NhbXBsZXMvdG9waWMvYXV0aGVudGljYXRpb24vKVxuICovXG52YXIgQXV0aGVudGljYXRpb25UeXBlO1xuKGZ1bmN0aW9uIChBdXRoZW50aWNhdGlvblR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhpcyBwYWNrIGRvZXMgbm90IHVzZSBhdXRoZW50aWNhdGlvbi4gWW91IG1heSBhbHNvIG9taXQgYW4gYXV0aGVudGljYXRpb24gZGVjbGFyYXRpb24gZW50aXJlbHkuXG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiTm9uZVwiXSA9IFwiTm9uZVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBhbiBIVFRQIGhlYWRlciBvZiB0aGUgZm9ybSBgQXV0aG9yaXphdGlvbjogQmVhcmVyIDx0b2tlbj5gLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgSGVhZGVyQmVhcmVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJIZWFkZXJCZWFyZXJUb2tlblwiXSA9IFwiSGVhZGVyQmVhcmVyVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYW4gSFRUUCBoZWFkZXIgd2l0aCBhIGN1c3RvbSBuYW1lIGFuZCB0b2tlbiBwcmVmaXggdGhhdCB5b3Ugc3BlY2lmeS5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEN1c3RvbUhlYWRlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQ3VzdG9tSGVhZGVyVG9rZW5cIl0gPSBcIkN1c3RvbUhlYWRlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIG11bHRpcGxlIEhUVFAgaGVhZGVycyB0aGF0IHlvdSBzcGVjaWZ5LlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgTXVsdGlIZWFkZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk11bHRpSGVhZGVyVG9rZW5cIl0gPSBcIk11bHRpSGVhZGVyVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYSB0b2tlbiB0aGF0IGlzIHBhc3NlZCBhcyBhIFVSTCBwYXJhbWV0ZXIgd2l0aCBlYWNoIHJlcXVlc3QsIGUuZy5cbiAgICAgKiBgaHR0cHM6Ly9leGFtcGxlLmNvbS9hcGk/cGFyYW1OYW1lPXRva2VuYC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIFF1ZXJ5UGFyYW1Ub2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIlF1ZXJ5UGFyYW1Ub2tlblwiXSA9IFwiUXVlcnlQYXJhbVRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIG11bHRpcGxlIHRva2VucywgZWFjaCBwYXNzZWQgYXMgYSBkaWZmZXJlbnQgVVJMIHBhcmFtZXRlciwgZS5nLlxuICAgICAqIGBodHRwczovL2V4YW1wbGUuY29tL2FwaT9wYXJhbTE9dG9rZW4xJnBhcmFtMj10b2tlbjJgXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBNdWx0aVF1ZXJ5UGFyYW1Ub2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk11bHRpUXVlcnlQYXJhbVRva2VuXCJdID0gXCJNdWx0aVF1ZXJ5UGFyYW1Ub2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBPQXV0aDIuIFRoaXMgaXMgdGhlIG1vc3QgY29tbW9uIHR5cGUgb2YgT0F1dGgyLCB3aGljaCBpbnZvbHZlcyB0aGUgdXNlciBhcHByb3ZpbmcgYWNjZXNzIHRvXG4gICAgICogdGhlaXIgYWNjb3VudCBiZWZvcmUgYmVpbmcgZ3JhbnRlZCBhIHRva2VuLlxuICAgICAqIFRoZSBBUEkgbXVzdCB1c2UgYSAobGFyZ2VseSkgc3RhbmRhcmRzLWNvbXBsaWFudCBpbXBsZW1lbnRhdGlvbiBvZiBPQXV0aDIuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBPQXV0aDJBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJPQXV0aDJcIl0gPSBcIk9BdXRoMlwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBPQXV0aDIgY2xpZW50IGNyZWRlbnRpYWxzLiBUaGlzIGlzIGEgbGVzcyBjb21tb24gdHlwZSBvZiBPQXV0aDIsXG4gICAgICogd2hpY2ggaW52b2x2ZXMgZXhjaGFuZ2luZyBhIGNsaWVudCBJRCBhbmQgc2VjcmV0IGZvciBhIHRlbXBvcmFyeSBhY2Nlc3MgdG9rZW4uXG4gICAgICpcbiAgICAgKiBAc2VlIFtPQXV0aDIgY2xpZW50IGNyZWRlbnRpYWxzIHNwZWNdKGh0dHBzOi8vb2F1dGgubmV0LzIvZ3JhbnQtdHlwZXMvY2xpZW50LWNyZWRlbnRpYWxzLylcbiAgICAgKiBAc2VlIHtAbGluayBPQXV0aDJDbGllbnRDcmVkZW50aWFsc31cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJPQXV0aDJDbGllbnRDcmVkZW50aWFsc1wiXSA9IFwiT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHNcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgSFRUUCBCYXNpYyBhdXRob3JpemF0aW9uLiBUaGUgdXNlciBwcm92aWRlcyBhIHVzZXJuYW1lIGFuZCBwYXNzd29yZFxuICAgICAqIChzb21ldGltZXMgb3B0aW9uYWwpIHdoaWNoIGFyZSBpbmNsdWRlZCBhcyBhbiBIVFRQIGhlYWRlciBhY2NvcmRpbmcgdG8gdGhlIEJhc2ljIGF1dGggc3RhbmRhcmQuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBXZWJCYXNpY0F1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIldlYkJhc2ljXCJdID0gXCJXZWJCYXNpY1wiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSBpbiBhIGN1c3RvbSB3YXkgYnkgaGF2aW5nIG9uZSBvciBtb3JlIGFyYml0cmFyeSBzZWNyZXQgdmFsdWVzIGluc2VydGVkIGludG8gdGhlIHJlcXVlc3QgVVJMLCBib2R5LFxuICAgICAqIGhlYWRlcnMsIG9yIHRoZSBmb3JtIGRhdGEgdXNpbmcgdGVtcGxhdGUgcmVwbGFjZW1lbnQuIEFwcHJvdmFsIGZyb20gQ29kYSBpcyByZXF1aXJlZC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEN1c3RvbUF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkN1c3RvbVwiXSA9IFwiQ3VzdG9tXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHRvIEFtYXpvbiBXZWIgU2VydmljZXMgdXNpbmcgYW4gSUFNIGFjY2VzcyBrZXkgaWQgJiBzZWNyZXQgYWNjZXNzIGtleSBwYWlyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQVdTQWNjZXNzS2V5QXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQVdTQWNjZXNzS2V5XCJdID0gXCJBV1NBY2Nlc3NLZXlcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdG8gQW1hem9uIFdlYiBTZXJ2aWNlcyBieSBhc3N1bWluZyBhbiBJQU0gcm9sZS5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEFXU0Fzc3VtZVJvbGVBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJBV1NBc3N1bWVSb2xlXCJdID0gXCJBV1NBc3N1bWVSb2xlXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGEgQ29kYSBSRVNUIEFQSSB0b2tlbiwgc2VudCBhcyBhbiBIVFRQIGhlYWRlci5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIENvZGFBcGlCZWFyZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkNvZGFBcGlIZWFkZXJCZWFyZXJUb2tlblwiXSA9IFwiQ29kYUFwaUhlYWRlckJlYXJlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogT25seSBmb3IgdXNlIGJ5IENvZGEtYXV0aG9yZWQgcGFja3MuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBHb29nbGVEb21haW5XaWRlRGVsZWdhdGlvbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqIFRPRE8obmVhbCk6IFVuaGlkZS5cbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiR29vZ2xlRG9tYWluV2lkZURlbGVnYXRpb25cIl0gPSBcIkdvb2dsZURvbWFpbldpZGVEZWxlZ2F0aW9uXCI7XG4gICAgLyoqXG4gICAgICogT25seSBmb3IgdXNlIGJ5IENvZGEtYXV0aG9yZWQgcGFja3MuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBHb29nbGVTZXJ2aWNlQWNjb3VudEF1dGhlbnRpY2F0aW9ufVxuICAgICAqIFRPRE8obmVhbCk6IFVuaGlkZS5cbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiR29vZ2xlU2VydmljZUFjY291bnRcIl0gPSBcIkdvb2dsZVNlcnZpY2VBY2NvdW50XCI7XG4gICAgLyoqXG4gICAgICogT25seSBmb3IgdXNlIGJ5IENvZGEtYXV0aG9yZWQgcGFja3MuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBWYXJpb3VzQXV0aGVudGljYXRpb259XG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIlZhcmlvdXNcIl0gPSBcIlZhcmlvdXNcIjtcbn0pKEF1dGhlbnRpY2F0aW9uVHlwZSB8fCAoZXhwb3J0cy5BdXRoZW50aWNhdGlvblR5cGUgPSBBdXRoZW50aWNhdGlvblR5cGUgPSB7fSkpO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiBwb3N0LWFjY291bnQtc2V0dXAgc3RlcCB0eXBlcy4gU2VlIHtAbGluayBQb3N0U2V0dXB9LlxuICovXG52YXIgUG9zdFNldHVwVHlwZTtcbihmdW5jdGlvbiAoUG9zdFNldHVwVHlwZSkge1xuICAgIC8qKlxuICAgICAqIFNlZSB7QGxpbmsgU2V0RW5kcG9pbnR9LlxuICAgICAqL1xuICAgIFBvc3RTZXR1cFR5cGVbXCJTZXRFbmRwb2ludFwiXSA9IFwiU2V0RW5kUG9pbnRcIjtcbn0pKFBvc3RTZXR1cFR5cGUgfHwgKGV4cG9ydHMuUG9zdFNldHVwVHlwZSA9IFBvc3RTZXR1cFR5cGUgPSB7fSkpO1xuLyoqXG4gKiBXaGVyZSB0byBwYXNzIHRoZSBjbGllbnQgY3JlZGVudGlhbHMgKGNsaWVudCBJRCBhbmQgY2xpZW50IHNlY3JldCkgd2hlbiBtYWtpbmcgdGhlIE9BdXRoMiB0b2tlblxuICogZXhjaGFuZ2UgcmVxdWVzdC4gVXNlZCBpbiB7QGxpbmsgT0F1dGgyQXV0aGVudGljYXRpb24uY3JlZGVudGlhbHNMb2NhdGlvbn0uXG4gKi9cbnZhciBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbjtcbihmdW5jdGlvbiAoVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24pIHtcbiAgICAvKipcbiAgICAgKiBBbGxvdyBDb2RhIHRvIGRldGVybWluZSB0aGlzIGF1dG9tYXRpY2FsbHkuIEN1cnJlbnRseSB0aGF0IG1lYW5zIENvZGEgdHJpZXMgcGFzc2luZyB0aGVcbiAgICAgKiBjcmVkZW50aWFscyBpbiB0aGUgYm9keSBmaXJzdCwgYW5kIGlmIHRoYXQgZmFpbHMgdGhlbiB0cmllcyBwYXNzaW5nIHRoZW0gaW4gdGhlIEF1dGhvcml6YXRpb25cbiAgICAgKiBoZWFkZXIuXG4gICAgICovXG4gICAgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25bXCJBdXRvbWF0aWNcIl0gPSBcIkF1dG9tYXRpY1wiO1xuICAgIC8qKlxuICAgICAqIFRoZSBjcmVkZW50aWFscyBhcmUgcGFzc2VkIGluIHRoZSBib2R5IG9mIHRoZSByZXF1ZXN0LCBlbmNvZGVkIGFzXG4gICAgICogYGFwcGxpY2F0aW9uL3gtd3d3LWZvcm0tdXJsZW5jb2RlZGAgYWxvbmcgd2l0aCB0aGUgb3RoZXIgcGFyYW1ldGVycy5cbiAgICAgKi9cbiAgICBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbltcIkJvZHlcIl0gPSBcIkJvZHlcIjtcbiAgICAvKipcbiAgICAgKiBUaGUgY3JlZGVudGlhbHMgYXJlIHBhc3NlZCBpbiB0aGUgQXV0aG9yaXphdGlvbiBoZWFkZXIgdXNpbmcgdGhlIGBCYXNpY2Agc2NoZW1lLlxuICAgICAqL1xuICAgIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uW1wiQXV0aG9yaXphdGlvbkhlYWRlclwiXSA9IFwiQXV0aG9yaXphdGlvbkhlYWRlclwiO1xufSkoVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gfHwgKGV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IHt9KSk7XG4vKipcbiAqIEBoaWRkZW5cbiAqL1xudmFyIFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcztcbihmdW5jdGlvbiAoUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzKSB7XG4gICAgLyoqXG4gICAgICogUmVmZXJlbmNlcyB0aGUgZGVmYXVsdCB1c2VyIGF1dGhlbnRpY2F0aW9uIG9mIHRoZSBwYWNrLlxuICAgICAqL1xuICAgIFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lc1tcIkRlZmF1bHRcIl0gPSBcImRlZmF1bHRVc2VyQXV0aGVudGljYXRpb25cIjtcbiAgICAvKipcbiAgICAgKiBSZWZlcmVuY2VzIHRoZSBzeXN0ZW0gYXV0aGVudGljYXRpb24gb2YgdGhlIHBhY2suXG4gICAgICovXG4gICAgUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzW1wiU3lzdGVtXCJdID0gXCJzeXN0ZW1BdXRoZW50aWNhdGlvblwiO1xufSkoUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzIHx8IChleHBvcnRzLlJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyA9IFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyA9IHt9KSk7XG4vKipcbiAqIEBkZXByZWNhdGVkXG4gKiBAaWdub3JlXG4gKi9cbnZhciBGZWF0dXJlU2V0O1xuKGZ1bmN0aW9uIChGZWF0dXJlU2V0KSB7XG4gICAgRmVhdHVyZVNldFtcIkJhc2ljXCJdID0gXCJCYXNpY1wiO1xuICAgIEZlYXR1cmVTZXRbXCJQcm9cIl0gPSBcIlByb1wiO1xuICAgIEZlYXR1cmVTZXRbXCJUZWFtXCJdID0gXCJUZWFtXCI7XG4gICAgRmVhdHVyZVNldFtcIkVudGVycHJpc2VcIl0gPSBcIkVudGVycHJpc2VcIjtcbn0pKEZlYXR1cmVTZXQgfHwgKGV4cG9ydHMuRmVhdHVyZVNldCA9IEZlYXR1cmVTZXQgPSB7fSkpO1xuLyoqXG4gKiBAaWdub3JlXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgUXVvdGFMaW1pdFR5cGU7XG4oZnVuY3Rpb24gKFF1b3RhTGltaXRUeXBlKSB7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJBY3Rpb25cIl0gPSBcIkFjdGlvblwiO1xuICAgIFF1b3RhTGltaXRUeXBlW1wiR2V0dGVyXCJdID0gXCJHZXR0ZXJcIjtcbiAgICBRdW90YUxpbWl0VHlwZVtcIlN5bmNcIl0gPSBcIlN5bmNcIjtcbiAgICBRdW90YUxpbWl0VHlwZVtcIk1ldGFkYXRhXCJdID0gXCJNZXRhZGF0YVwiO1xufSkoUXVvdGFMaW1pdFR5cGUgfHwgKGV4cG9ydHMuUXVvdGFMaW1pdFR5cGUgPSBRdW90YUxpbWl0VHlwZSA9IHt9KSk7XG4vKipcbiAqIEBpZ25vcmVcbiAqIEBkZXByZWNhdGVkXG4gKi9cbnZhciBTeW5jSW50ZXJ2YWw7XG4oZnVuY3Rpb24gKFN5bmNJbnRlcnZhbCkge1xuICAgIFN5bmNJbnRlcnZhbFtcIk1hbnVhbFwiXSA9IFwiTWFudWFsXCI7XG4gICAgU3luY0ludGVydmFsW1wiRGFpbHlcIl0gPSBcIkRhaWx5XCI7XG4gICAgU3luY0ludGVydmFsW1wiSG91cmx5XCJdID0gXCJIb3VybHlcIjtcbiAgICBTeW5jSW50ZXJ2YWxbXCJFdmVyeVRlbk1pbnV0ZXNcIl0gPSBcIkV2ZXJ5VGVuTWludXRlc1wiO1xufSkoU3luY0ludGVydmFsIHx8IChleHBvcnRzLlN5bmNJbnRlcnZhbCA9IFN5bmNJbnRlcnZhbCA9IHt9KSk7XG52YXIgSHR0cFN0YXR1c0NvZGU7XG4oZnVuY3Rpb24gKEh0dHBTdGF0dXNDb2RlKSB7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJPa1wiXSA9IDIwMF0gPSBcIk9rXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDcmVhdGVkXCJdID0gMjAxXSA9IFwiQ3JlYXRlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQWNjZXB0ZWRcIl0gPSAyMDJdID0gXCJBY2NlcHRlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm9Db250ZW50XCJdID0gMjA0XSA9IFwiTm9Db250ZW50XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJNb3ZlZFBlcm1hbmVudGx5XCJdID0gMzAxXSA9IFwiTW92ZWRQZXJtYW5lbnRseVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUmVkaXJlY3RGb3VuZFwiXSA9IDMwMl0gPSBcIlJlZGlyZWN0Rm91bmRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlBlcm1hbmVudFJlZGlyZWN0XCJdID0gMzA4XSA9IFwiUGVybWFuZW50UmVkaXJlY3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkJhZFJlcXVlc3RcIl0gPSA0MDBdID0gXCJCYWRSZXF1ZXN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJVbmF1dGhvcml6ZWRcIl0gPSA0MDFdID0gXCJVbmF1dGhvcml6ZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlBheW1lbnRSZXF1aXJlZFwiXSA9IDQwMl0gPSBcIlBheW1lbnRSZXF1aXJlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiRm9yYmlkZGVuXCJdID0gNDAzXSA9IFwiRm9yYmlkZGVuXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb3RGb3VuZFwiXSA9IDQwNF0gPSBcIk5vdEZvdW5kXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb3RBY2NlcHRhYmxlXCJdID0gNDA2XSA9IFwiTm90QWNjZXB0YWJsZVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQ29uZmxpY3RcIl0gPSA0MDldID0gXCJDb25mbGljdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiR29uZVwiXSA9IDQxMF0gPSBcIkdvbmVcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlBheWxvYWRUb29MYXJnZVwiXSA9IDQxM10gPSBcIlBheWxvYWRUb29MYXJnZVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiVW5wcm9jZXNzYWJsZUVudGl0eVwiXSA9IDQyMl0gPSBcIlVucHJvY2Vzc2FibGVFbnRpdHlcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkxvY2tlZFwiXSA9IDQyM10gPSBcIkxvY2tlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQ2xpZW50Q2xvc2VkUmVxdWVzdFwiXSA9IDQ5OV0gPSBcIkNsaWVudENsb3NlZFJlcXVlc3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEltcGxlbWVudGVkXCJdID0gNTAxXSA9IFwiTm90SW1wbGVtZW50ZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlRvb01hbnlSZXF1ZXN0c1wiXSA9IDQyOV0gPSBcIlRvb01hbnlSZXF1ZXN0c1wiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiSW50ZXJuYWxTZXJ2ZXJcIl0gPSA1MDBdID0gXCJJbnRlcm5hbFNlcnZlclwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQmFkR2F0ZXdheVwiXSA9IDUwMl0gPSBcIkJhZEdhdGV3YXlcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlNlcnZpY2VVbmF2YWlsYWJsZVwiXSA9IDUwM10gPSBcIlNlcnZpY2VVbmF2YWlsYWJsZVwiO1xufSkoSHR0cFN0YXR1c0NvZGUgfHwgKGV4cG9ydHMuSHR0cFN0YXR1c0NvZGUgPSBIdHRwU3RhdHVzQ29kZSA9IHt9KSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLlRhYmxlUm9sZSA9IGV4cG9ydHMuT3B0aW9uc1R5cGUgPSBleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IGV4cG9ydHMuSW52b2NhdGlvblNvdXJjZSA9IGV4cG9ydHMuSW52b2NhdGlvbkVycm9yVHlwZSA9IGV4cG9ydHMuUGVybWlzc2lvblN5bmNNb2RlID0gZXhwb3J0cy5WYWxpZEZldGNoTWV0aG9kcyA9IGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZUlucHV0TWFwID0gZXhwb3J0cy5QYXJhbWV0ZXJUeXBlID0gZXhwb3J0cy5maWxlQXJyYXkgPSBleHBvcnRzLmltYWdlQXJyYXkgPSBleHBvcnRzLmh0bWxBcnJheSA9IGV4cG9ydHMuZGF0ZUFycmF5ID0gZXhwb3J0cy5ib29sZWFuQXJyYXkgPSBleHBvcnRzLm51bWJlckFycmF5ID0gZXhwb3J0cy5zdHJpbmdBcnJheSA9IGV4cG9ydHMuaXNBcnJheVR5cGUgPSBleHBvcnRzLlR5cGUgPSB2b2lkIDA7XG4vKipcbiAqIE1hcmtlcnMgdXNlZCBpbnRlcm5hbGx5IHRvIHJlcHJlc2VudCBkYXRhIHR5cGVzIGZvciBwYXJhbWV0ZXJzIGFuZCByZXR1cm4gdmFsdWVzLlxuICogSXQgc2hvdWxkIG5vdCBiZSBuZWNlc3NhcnkgdG8gZXZlciB1c2UgdGhlc2UgdmFsdWVzIGRpcmVjdGx5LlxuICpcbiAqIFdoZW4gZGVmaW5pbmcgYSBwYXJhbWV0ZXIsIHVzZSB7QGxpbmsgUGFyYW1ldGVyVHlwZX0uIFdoZW4gZGVmaW5pbmdcbiAqIGEgZm9ybXVsYSByZXR1cm4gdmFsdWUsIG9yIHByb3BlcnRpZXMgd2l0aGluIGFuIG9iamVjdCByZXR1cm4gdmFsdWUsXG4gKiB1c2Uge0BsaW5rIFZhbHVlVHlwZX0uXG4gKi9cbnZhciBUeXBlO1xuKGZ1bmN0aW9uIChUeXBlKSB7XG4gICAgVHlwZVtUeXBlW1wic3RyaW5nXCJdID0gMF0gPSBcInN0cmluZ1wiO1xuICAgIFR5cGVbVHlwZVtcIm51bWJlclwiXSA9IDFdID0gXCJudW1iZXJcIjtcbiAgICBUeXBlW1R5cGVbXCJvYmplY3RcIl0gPSAyXSA9IFwib2JqZWN0XCI7XG4gICAgVHlwZVtUeXBlW1wiYm9vbGVhblwiXSA9IDNdID0gXCJib29sZWFuXCI7XG4gICAgVHlwZVtUeXBlW1wiZGF0ZVwiXSA9IDRdID0gXCJkYXRlXCI7XG4gICAgVHlwZVtUeXBlW1wiaHRtbFwiXSA9IDVdID0gXCJodG1sXCI7XG4gICAgVHlwZVtUeXBlW1wiaW1hZ2VcIl0gPSA2XSA9IFwiaW1hZ2VcIjtcbiAgICBUeXBlW1R5cGVbXCJmaWxlXCJdID0gN10gPSBcImZpbGVcIjtcbiAgICBUeXBlW1R5cGVbXCJtYXJrZG93blwiXSA9IDhdID0gXCJtYXJrZG93blwiO1xufSkoVHlwZSB8fCAoZXhwb3J0cy5UeXBlID0gVHlwZSA9IHt9KSk7XG5mdW5jdGlvbiBpc0FycmF5VHlwZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai50eXBlID09PSAnYXJyYXknICYmIHR5cGVvZiBvYmouaXRlbXMgPT09ICdudW1iZXInO1xufVxuZXhwb3J0cy5pc0FycmF5VHlwZSA9IGlzQXJyYXlUeXBlO1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLnN0cmluZ0FycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuc3RyaW5nLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5udW1iZXJBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLm51bWJlcixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuYm9vbGVhbkFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuYm9vbGVhbixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuZGF0ZUFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuZGF0ZSxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaHRtbEFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuaHRtbCxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaW1hZ2VBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmltYWdlLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5maWxlQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5maWxlLFxufTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgdHlwZXMgb2YgZm9ybXVsYSBwYXJhbWV0ZXJzLiBUaGVzZSBkZXNjcmliZSBDb2RhIHZhbHVlIHR5cGVzIChhcyBvcHBvc2VkIHRvIEphdmFTY3JpcHQgdmFsdWUgdHlwZXMpLlxuICovXG52YXIgUGFyYW1ldGVyVHlwZTtcbihmdW5jdGlvbiAoUGFyYW1ldGVyVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSB0ZXh0IHZhbHVlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTdHJpbmdcIl0gPSBcInN0cmluZ1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBudW1iZXIgdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk51bWJlclwiXSA9IFwibnVtYmVyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGJvb2xlYW4gdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgZGF0ZSB2YWx1ZSAod2hpY2ggaW5jbHVkZXMgdGltZSBhbmQgZGF0ZXRpbWUgdmFsdWVzKS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgaW1hZ2UuIFRoZSBwYWNrIGlzIHBhc3NlZCBhbiBpbWFnZSBVUkwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkltYWdlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBmaWxlLiBUaGUgcGFjayBpcyBwYXNzZWQgYSBmaWxlIFVSTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRmlsZVwiXSA9IFwiZmlsZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSB0ZXh0IHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3RyaW5nQXJyYXlcIl0gPSBcInN0cmluZ0FycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIFN0cmluZ0FycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZVN0cmluZ0FycmF5XCJdID0gXCJzcGFyc2VTdHJpbmdBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIG51bWJlciB2YWx1ZXMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk51bWJlckFycmF5XCJdID0gXCJudW1iZXJBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBOdW1iZXJBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VOdW1iZXJBcnJheVwiXSA9IFwic3BhcnNlTnVtYmVyQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBib29sZWFuIHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiQm9vbGVhbkFycmF5XCJdID0gXCJib29sZWFuQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgQm9vbGVhbkFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUJvb2xlYW5BcnJheVwiXSA9IFwic3BhcnNlQm9vbGVhbkFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgZGF0ZSB2YWx1ZXMgKHdoaWNoIGluY2x1ZGVzIHRpbWUgYW5kIGRhdGV0aW1lIHZhbHVlcykuXG4gICAgICpcbiAgICAgKiBDdXJyZW50bHksIHdoZW4gc3VjaCBhIHBhcmFtZXRlciBpcyB1c2VkIHdpdGggYSBzeW5jIHRhYmxlIGZvcm11bGEgb3IgYW4gYWN0aW9uIGZvcm11bGFcbiAgICAgKiAoe0BsaW5rIEJhc2VGb3JtdWxhRGVmLmlzQWN0aW9ufSksIHdoaWNoIHdpbGwgZ2VuZXJhdGUgYSBidWlsZGVyIFVJIGZvciBzZWxlY3RpbmcgcGFyYW1ldGVycywgYSBkYXRlIGFycmF5XG4gICAgICogcGFyYW1ldGVyIHdpbGwgYWx3YXlzIHJlbmRlciBhcyBhIGRhdGUgcmFuZ2Ugc2VsZWN0b3IuIEEgZGF0ZSByYW5nZSB3aWxsIGFsd2F5cyBiZSBwYXNzZWQgdG8gYSBwYWNrIGZvcm11bGFcbiAgICAgKiBhcyBhIGxpc3Qgb2YgdHdvIGVsZW1lbnRzLCB0aGUgYmVnaW5uaW5nIG9mIHRoZSByYW5nZSBhbmQgdGhlIGVuZCBvZiB0aGUgcmFuZ2UuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkRhdGVBcnJheVwiXSA9IFwiZGF0ZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIERhdGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VEYXRlQXJyYXlcIl0gPSBcInNwYXJzZURhdGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxBcnJheVwiXSA9IFwiaHRtbEFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBIdG1sQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlSHRtbEFycmF5XCJdID0gXCJzcGFyc2VIdG1sQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBpbWFnZSB2YWx1ZXMuIFRoZSBwYWNrIGlzIHBhc3NlZCBhIGxpc3Qgb2YgaW1hZ2UgVVJMcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSW1hZ2VBcnJheVwiXSA9IFwiaW1hZ2VBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBJbWFnZUFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUltYWdlQXJyYXlcIl0gPSBcInNwYXJzZUltYWdlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBmaWxlIHZhbHVlcy4gVGhlIHBhY2sgaXMgcGFzc2VkIGEgbGlzdCBvZiBmaWxlIFVSTHMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkZpbGVBcnJheVwiXSA9IFwiZmlsZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEZpbGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VGaWxlQXJyYXlcIl0gPSBcInNwYXJzZUZpbGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93bkFycmF5XCJdID0gXCJtYXJrZG93bkFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBNYXJrZG93bkFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZU1hcmtkb3duQXJyYXlcIl0gPSBcInNwYXJzZU1hcmtkb3duQXJyYXlcIjtcbn0pKFBhcmFtZXRlclR5cGUgfHwgKGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IFBhcmFtZXRlclR5cGUgPSB7fSkpO1xuZXhwb3J0cy5QYXJhbWV0ZXJUeXBlSW5wdXRNYXAgPSB7XG4gICAgW1BhcmFtZXRlclR5cGUuU3RyaW5nXTogVHlwZS5zdHJpbmcsXG4gICAgW1BhcmFtZXRlclR5cGUuTnVtYmVyXTogVHlwZS5udW1iZXIsXG4gICAgW1BhcmFtZXRlclR5cGUuQm9vbGVhbl06IFR5cGUuYm9vbGVhbixcbiAgICBbUGFyYW1ldGVyVHlwZS5EYXRlXTogVHlwZS5kYXRlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkh0bWxdOiBUeXBlLmh0bWwsXG4gICAgW1BhcmFtZXRlclR5cGUuSW1hZ2VdOiBUeXBlLmltYWdlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkZpbGVdOiBUeXBlLmZpbGUsXG4gICAgW1BhcmFtZXRlclR5cGUuTWFya2Rvd25dOiBUeXBlLm1hcmtkb3duLFxuICAgIFtQYXJhbWV0ZXJUeXBlLlN0cmluZ0FycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5zdHJpbmcgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5OdW1iZXJBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubnVtYmVyIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuQm9vbGVhbkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5ib29sZWFuIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuRGF0ZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5kYXRlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuSHRtbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5odG1sIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuSW1hZ2VBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaW1hZ2UgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5GaWxlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmZpbGUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5NYXJrZG93bkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5tYXJrZG93biB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZVN0cmluZ0FycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5zdHJpbmcsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VOdW1iZXJBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubnVtYmVyLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlQm9vbGVhbkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5ib29sZWFuLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlRGF0ZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5kYXRlLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSHRtbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5odG1sLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSW1hZ2VBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaW1hZ2UsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VGaWxlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmZpbGUsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VNYXJrZG93bkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5tYXJrZG93biwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxufTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgcmVxdWlyZW1lbnQgc3RhdGVzIGZvciB3aGV0aGVyIGEgZ2l2ZW4gZm9ybXVsYSBvciBzeW5jIHRhYmxlIHJlcXVpcmVzXG4gKiBhIGNvbm5lY3Rpb24gKGFjY291bnQpIHRvIHVzZS5cbiAqL1xudmFyIENvbm5lY3Rpb25SZXF1aXJlbWVudDtcbihmdW5jdGlvbiAoQ29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoaXMgYnVpbGRpbmcgYmxvY2sgZG9lcyBub3QgbWFrZSB1c2Ugb2YgYW4gYWNjb3VudC5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJOb25lXCJdID0gXCJub25lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoYXQgdGhpcyBidWlsZGluZyBibG9jayBjYW4gYmUgdXNlZCB3aXRoIG9yIHdpdGhvdXQgYW4gYWNjb3VudC5cbiAgICAgKlxuICAgICAqIEFuIG9wdGlvbmFsIHBhcmFtZXRlciB3aWxsIGJlIGFkZGVkIHRvIHRoZSBmb3JtdWxhIChvciBzeW5jIGZvcm11bGEpIGZvciB0aGUgY2FsbGluZyB1c2VyXG4gICAgICogdG8gc3BlY2lmeSBhbiBhY2NvdW50IHRvIHVzZS5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJPcHRpb25hbFwiXSA9IFwib3B0aW9uYWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhhdCB0aGlzIGJ1aWxkaW5nIGJsb2NrIG11c3QgYmUgdXNlZCB3aXRoIGFuIGFjY291bnQuXG4gICAgICpcbiAgICAgKiBBIHJlcXVpcmVkIHBhcmFtZXRlciB3aWxsIGJlIGFkZGVkIHRvIHRoZSBmb3JtdWxhIChvciBzeW5jIGZvcm11bGEpIGZvciB0aGUgY2FsbGluZyB1c2VyXG4gICAgICogdG8gc3BlY2lmeSBhbiBhY2NvdW50IHRvIHVzZS5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJSZXF1aXJlZFwiXSA9IFwicmVxdWlyZWRcIjtcbn0pKENvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCAoZXhwb3J0cy5Db25uZWN0aW9uUmVxdWlyZW1lbnQgPSBDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSB7fSkpO1xuLyoqIEBkZXByZWNhdGVkIHVzZSBgQ29ubmVjdGlvblJlcXVpcmVtZW50YCBpbnN0ZWFkICovXG52YXIgTmV0d29ya0Nvbm5lY3Rpb247XG4oZnVuY3Rpb24gKE5ldHdvcmtDb25uZWN0aW9uKSB7XG4gICAgTmV0d29ya0Nvbm5lY3Rpb25bXCJOb25lXCJdID0gXCJub25lXCI7XG4gICAgTmV0d29ya0Nvbm5lY3Rpb25bXCJPcHRpb25hbFwiXSA9IFwib3B0aW9uYWxcIjtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIlJlcXVpcmVkXCJdID0gXCJyZXF1aXJlZFwiO1xufSkoTmV0d29ya0Nvbm5lY3Rpb24gfHwgKGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBOZXR3b3JrQ29ubmVjdGlvbiA9IHt9KSk7XG4vKiogVGhlIEhUVFAgbWV0aG9kcyAodmVyYnMpIHN1cHBvcnRlZCBieSB0aGUgZmV0Y2hlci4gKi9cbmV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBbJ0dFVCcsICdQQVRDSCcsICdQT1NUJywgJ1BVVCcsICdERUxFVEUnLCAnSEVBRCddO1xuLyoqXG4gKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUGVybWlzc2lvblN5bmNNb2RlO1xuKGZ1bmN0aW9uIChQZXJtaXNzaW9uU3luY01vZGUpIHtcbiAgICBQZXJtaXNzaW9uU3luY01vZGVbXCJQZXJzb25hbFwiXSA9IFwiUGVyc29uYWxcIjtcbiAgICBQZXJtaXNzaW9uU3luY01vZGVbXCJQZXJtaXNzaW9uQXdhcmVcIl0gPSBcIlBlcm1pc3Npb25Bd2FyZVwiO1xufSkoUGVybWlzc2lvblN5bmNNb2RlIHx8IChleHBvcnRzLlBlcm1pc3Npb25TeW5jTW9kZSA9IFBlcm1pc3Npb25TeW5jTW9kZSA9IHt9KSk7XG52YXIgSW52b2NhdGlvbkVycm9yVHlwZTtcbihmdW5jdGlvbiAoSW52b2NhdGlvbkVycm9yVHlwZSkge1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJUaW1lb3V0XCJdID0gXCJUaW1lb3V0XCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlJlc3BvbnNlVG9vTGFyZ2VcIl0gPSBcIlJlc3BvbnNlVG9vTGFyZ2VcIjtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiSHR0cFN0YXR1c0Vycm9yXCJdID0gXCJIdHRwU3RhdHVzRXJyb3JcIjtcbiAgICAvKipcbiAgICAgKiBDb3VsZCBtZWFuIDNyZCBwYXJ0eSBBUEkgcmF0ZSBsaW1pdCBvciBhIHJhdGUgbGltaXQgaW1wb3NlZCBieSBDb2RhLlxuICAgICAqL1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJSYXRlTGltaXRFeGNlZWRlZFwiXSA9IFwiUmF0ZUxpbWl0RXhjZWVkZWRcIjtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiVW5rbm93blwiXSA9IFwiVW5rbm93blwiO1xufSkoSW52b2NhdGlvbkVycm9yVHlwZSB8fCAoZXhwb3J0cy5JbnZvY2F0aW9uRXJyb3JUeXBlID0gSW52b2NhdGlvbkVycm9yVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRPRE8ocGF0cmljayk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbnZvY2F0aW9uU291cmNlO1xuKGZ1bmN0aW9uIChJbnZvY2F0aW9uU291cmNlKSB7XG4gICAgSW52b2NhdGlvblNvdXJjZVtcIkJyYWluXCJdID0gXCJCcmFpblwiO1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJEb2NcIl0gPSBcIkRvY1wiO1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJOYXRpdmVJbnRlZ3JhdGlvblwiXSA9IFwiTmF0aXZlSW50ZWdyYXRpb25cIjtcbn0pKEludm9jYXRpb25Tb3VyY2UgfHwgKGV4cG9ydHMuSW52b2NhdGlvblNvdXJjZSA9IEludm9jYXRpb25Tb3VyY2UgPSB7fSkpO1xuLy8gQSBtYXBwaW5nIGV4aXN0cyBpbiBjb2RhIHRoYXQgYWxsb3dzIHRoZXNlIHRvIHNob3cgdXAgaW4gdGhlIFVJLlxuLy8gSWYgYWRkaW5nIG5ldyB2YWx1ZXMgaGVyZSwgYWRkIHRoZW0gdG8gdGhhdCBtYXBwaW5nIGFuZCB2aWNlIHZlcnNhLlxuLyoqXG4gKiBTcGVjaWFsIFwibGl2ZVwiIGRhdGUgcmFuZ2UgdmFsdWVzIHRoYXQgY2FuIGJlIHVzZWQgYXMgdGhlIHtAbGluayBQYXJhbURlZi5zdWdnZXN0ZWRWYWx1ZX1cbiAqIGZvciBhIGRhdGUgYXJyYXkgcGFyYW1ldGVyLlxuICpcbiAqIERhdGUgYXJyYXkgcGFyYW1ldGVycyBhcmUgbWVhbnQgdG8gcmVwcmVzZW50IGRhdGUgcmFuZ2VzLiBBIGRhdGUgcmFuZ2UgY2FuXG4gKiBiZSBhIGZpeGVkIHJhbmdlLCBlLmcuIEFwcmlsIDEsIDIwMjAgLSBNYXkgMTUsIDIwMjAsIG9yIGl0IGNhbiBiZSBhIFwibGl2ZVwiXG4gKiByYW5nZSwgbGlrZSBcImxhc3QgMzAgZGF5c1wiLlxuICpcbiAqIEF0IGV4ZWN1dGlvbiB0aW1lLCBhIGRhdGUgcmFuZ2Ugd2lsbCBhbHdheXMgYmUgcGFzc2VkIHRvIGEgcGFjayBhcyBhblxuICogYXJyYXkgb2YgdHdvIHNwZWNpZmljIGRhdGVzLCBidXQgZm9yIG1hbnkgdXNlIGNhc2VzLCBpdCBpcyBuZWNlc3NhcnlcbiAqIHRvIHByb3ZpZGUgYSBkZWZhdWx0IHZhbHVlIHRoYXQgaXMgYSBcImxpdmVcIiByYW5nZSByYXRoZXIgdGhhbiBoYXJkY29kZWRcbiAqIG9uZS4gRm9yIGV4YW1wbGUsIGlmIHlvdXIgcGFjayBoYXMgYSB0YWJsZSB0aGF0IHN5bmNzIHJlY2VudCBlbWFpbHMsXG4gKiB5b3UgbWlnaHQgd2FudCB0byBoYXZlIGEgZGF0ZSByYW5nZSBwYXJhbWV0ZXIgdGhhdCBkZWZhdWx0IHRvXG4gKiBcImxhc3QgNyBkYXlzXCIuIERlZmF1bHRpbmcgdG8gYSBoYXJkY29kZWQgZGF0ZSByYW5nZSB3b3VsZCBub3QgYmUgdXNlZnVsXG4gKiBhbmQgcmVxdWlyaW5nIHRoZSB1c2VyIHRvIGFsd2F5cyBzcGVjaWZ5IGEgZGF0ZSByYW5nZSBtYXkgYmUgaW5jb252ZW5pZW50LlxuICovXG52YXIgUHJlY2FubmVkRGF0ZVJhbmdlO1xuKGZ1bmN0aW9uIChQcmVjYW5uZWREYXRlUmFuZ2UpIHtcbiAgICAvLyBQYXN0XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiWWVzdGVyZGF5XCJdID0gXCJ5ZXN0ZXJkYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0N0RheXNcIl0gPSBcImxhc3RfN19kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDMwRGF5c1wiXSA9IFwibGFzdF8zMF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDkwRGF5c1wiXSA9IFwibGFzdF85MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDE4MERheXNcIl0gPSBcImxhc3RfMTgwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0MzY1RGF5c1wiXSA9IFwibGFzdF8zNjVfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3RXZWVrXCJdID0gXCJsYXN0X3dlZWtcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0TW9udGhcIl0gPSBcImxhc3RfbW9udGhcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0M01vbnRoc1wiXSA9IFwibGFzdF8zX21vbnRoc1wiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q2TW9udGhzXCJdID0gXCJsYXN0XzZfbW9udGhzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdFllYXJcIl0gPSBcImxhc3RfeWVhclwiO1xuICAgIC8vIFByZXNlbnRcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUb2RheVwiXSA9IFwidG9kYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUaGlzV2Vla1wiXSA9IFwidGhpc193ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc01vbnRoXCJdID0gXCJ0aGlzX21vbnRoXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiWWVhclRvRGF0ZVwiXSA9IFwieWVhcl90b19kYXRlXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc1llYXJcIl0gPSBcInRoaXNfeWVhclwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q3QW5kTmV4dDdEYXlzXCJdID0gXCJsYXN0XzdfYW5kX25leHRfN19kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDMwQW5kTmV4dDMwRGF5c1wiXSA9IFwibGFzdF8zMF9hbmRfbmV4dF8zMF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDkwQW5kTmV4dDkwRGF5c1wiXSA9IFwibGFzdF85MF9hbmRfbmV4dF85MF9kYXlzXCI7XG4gICAgLy8gRnV0dXJlXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVG9tb3Jyb3dcIl0gPSBcInRvbW9ycm93XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDdEYXlzXCJdID0gXCJuZXh0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzMERheXNcIl0gPSBcIm5leHRfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQ5MERheXNcIl0gPSBcIm5leHRfOTBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQxODBEYXlzXCJdID0gXCJuZXh0XzE4MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDM2NURheXNcIl0gPSBcIm5leHRfMzY1X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0V2Vla1wiXSA9IFwibmV4dF93ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dE1vbnRoXCJdID0gXCJuZXh0X21vbnRoXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDNNb250aHNcIl0gPSBcIm5leHRfM19tb250aHNcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0Nk1vbnRoc1wiXSA9IFwibmV4dF82X21vbnRoc1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHRZZWFyXCJdID0gXCJuZXh0X3llYXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBkYXRlIHJhbmdlIGJlZ2lubmluZyBpbiB0aGUgdmVyeSBkaXN0YW50IHBhc3QgKGUuZy4gMS8xLzEsIGFrYSAxIEEuRC4pXG4gICAgICogYW5kIGVuZGluZyBpbiB0aGUgZGlzdGFudCBmdXR1cmUgKGUuZy4gMTIvMzEvMzk5OSkuIEV4YWN0IGRhdGVzIGFyZSBzdWJqZWN0IHRvIGNoYW5nZS5cbiAgICAgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJFdmVyeXRoaW5nXCJdID0gXCJldmVyeXRoaW5nXCI7XG59KShQcmVjYW5uZWREYXRlUmFuZ2UgfHwgKGV4cG9ydHMuUHJlY2FubmVkRGF0ZVJhbmdlID0gUHJlY2FubmVkRGF0ZVJhbmdlID0ge30pKTtcbi8qKlxuICogQW4gZW51bSBkZWZpbmluZyBzcGVjaWFsIHR5cGVzIG9wdGlvbnMgaGFuZGxpbmcgZm9yIHByb3BlcnRpZXMuXG4gKi9cbnZhciBPcHRpb25zVHlwZTtcbihmdW5jdGlvbiAoT3B0aW9uc1R5cGUpIHtcbiAgICAvLyBUaGVzZSBhcmUgc3BlY2lhbCBzZW50aW5lbCB2YWx1ZXMgZm9yIHByb3BlcnR5IG9wdGlvbnMgZnVuY3Rpb25zIHRoYXQgYXJlbid0IG5hbWVkXG4gICAgLy8gYWZ0ZXIgdXNlci1kZWZpbmVkIHNjaGVtYSBwcm9wZXJ0aWVzLiBNYWtlIHN1cmUgdGhlIHZhbHVlcyBhcmVuJ3QgbGlrZWx5IHRvIGNvbGxpZGUgd2l0aFxuICAgIC8vIHVzZXItZGVmaW5lZCBwcm9wZXJ0aWVzLlxuICAgIC8qKlxuICAgICAqIFRoZSBwcm9wZXJ0eSdzIG9wdGlvbnMgc2hvdWxkIGJlIGdlbmVyYXRlZCBieSB0aGUgc3luYyB0YWJsZSdzXG4gICAgICoge0BsaW5rIER5bmFtaWNTeW5jVGFibGVPcHRpb25zLnByb3BlcnR5T3B0aW9uc30gZnVuY3Rpb24uXG4gICAgICovXG4gICAgT3B0aW9uc1R5cGVbXCJEeW5hbWljXCJdID0gXCJfX2NvZGFfZHluYW1pY19fXCI7XG59KShPcHRpb25zVHlwZSB8fCAoZXhwb3J0cy5PcHRpb25zVHlwZSA9IE9wdGlvbnNUeXBlID0ge30pKTtcbnZhciBUYWJsZVJvbGU7XG4oZnVuY3Rpb24gKFRhYmxlUm9sZSkge1xuICAgIFRhYmxlUm9sZVtcIlVzZXJzXCJdID0gXCJ1c2Vyc1wiO1xuICAgIFRhYmxlUm9sZVtcIkdyb3VwTWVtYmVyc1wiXSA9IFwiZ3JvdXBNZW1iZXJzXCI7XG59KShUYWJsZVJvbGUgfHwgKGV4cG9ydHMuVGFibGVSb2xlID0gVGFibGVSb2xlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZW5zdXJlTmV2ZXIgPSBleHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGV4cG9ydHMuZW5zdXJlVW5yZWFjaGFibGUgPSB2b2lkIDA7XG5jb25zdCBhcGlfMSA9IHJlcXVpcmUoXCIuLi9hcGlcIik7XG4vKipcbiAqIEhlbHBlciBmb3IgVHlwZVNjcmlwdCB0byBtYWtlIHN1cmUgdGhhdCBoYW5kbGluZyBvZiBjb2RlIGZvcmtzIGlzIGV4aGF1c3RpdmUsXG4gKiBtb3N0IGNvbW1vbmx5IHdpdGggYSBgc3dpdGNoYCBzdGF0ZW1lbnQuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZW51bSBNeUVudW0ge1xuICogICBGb28gPSAnRm9vJyxcbiAqICAgQmFyID0gJ0JhcicsXG4gKiB9XG4gKlxuICogZnVuY3Rpb24gaGFuZGxlRW51bSh2YWx1ZTogTXlFbnVtKSB7XG4gKiAgIHN3aXRjaCh2YWx1ZSkge1xuICogICAgIGNhc2UgTXlFbnVtLkZvbzpcbiAqICAgICAgIHJldHVybiAnZm9vJztcbiAqICAgICBjYXNlIE15RW51bS5CYXI6XG4gKiAgICAgICByZXR1cm4gJ2Jhcic7XG4gKiAgICAgZGVmYXVsdDpcbiAqICAgICAgIC8vIFRoaXMgY29kZSBpcyB1bnJlYWNoYWJsZSBzaW5jZSB0aGUgdHdvIGNhc2VzIGFib3ZlIGFyZSBleGhhdXN0aXZlLlxuICogICAgICAgLy8gSG93ZXZlciwgaWYgYSB0aGlyZCB2YWx1ZSB3ZXJlIGFkZGVkIHRvIE15RW51bSwgVHlwZVNjcmlwdCB3b3VsZCBmbGFnXG4gKiAgICAgICAvLyBhbiBlcnJvciBhdCB0aGlzIGxpbmUsIGluZm9ybWluZyB5b3UgdGhhdCB5b3UgbmVlZCB0byB1cGRhdGUgdGhpcyBwaWVjZSBvZiBjb2RlLlxuICogICAgICAgcmV0dXJuIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlKTtcbiAqICAgfVxuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlLCBtZXNzYWdlKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKG1lc3NhZ2UgfHwgYFVucmVhY2hhYmxlIGNvZGUgaGl0IHdpdGggdmFsdWUgJHtTdHJpbmcodmFsdWUpfWApO1xufVxuZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IGVuc3VyZVVucmVhY2hhYmxlO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGEgc3RyaW5nLCBhbmQgaXMgbm90IHRoZSBlbXB0eSBzdHJpbmcuXG4gKiBJZiB0aGUgdmFsdWUgaXMgbm90IGEgc3RyaW5nIG9yIGlzIGVtcHR5LCBhbiBlcnJvciB3aWxsIGJlIHJhaXNlZCBhdCBydW50aW1lLlxuICovXG5mdW5jdGlvbiBlbnN1cmVOb25FbXB0eVN0cmluZyh2YWx1ZSwgbWVzc2FnZSkge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdzdHJpbmcnIHx8IHZhbHVlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIG5vbi1lbXB0eSBzdHJpbmcgZm9yICR7U3RyaW5nKHZhbHVlKX1gKTtcbiAgICB9XG4gICAgcmV0dXJuIHZhbHVlO1xufVxuZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGVuc3VyZU5vbkVtcHR5U3RyaW5nO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGRlZmluZWQsIHRoYXQgaXMsIGlzIG5laXRoZXIgYHVuZGVmaW5lZGAgbm9yIGBudWxsYC5cbiAqIElmIHRoZSB2YWx1ZSBpcyBgdW5kZWZpbmVkYCBvciBgbnVsbGAsIGFuIGVycm9yIHdpbGwgYmUgcmFpc2VkIGF0IHJ1bnRpbWUuXG4gKlxuICogVGhpcyBpcyB0eXBpY2FsbHkgdXNlZCB0byBpbmZvcm0gVHlwZVNjcmlwdCB0aGF0IHlvdSBleHBlY3QgYSBnaXZlbiB2YWx1ZSB0byBhbHdheXMgZXhpc3QuXG4gKiBDYWxsaW5nIHRoaXMgZnVuY3Rpb24gcmVmaW5lcyBhIHR5cGUgdGhhdCBjYW4gb3RoZXJ3aXNlIGJlIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBlbnN1cmVFeGlzdHModmFsdWUsIG1lc3NhZ2UpIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAndW5kZWZpbmVkJyB8fCB2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIHZhbHVlIGZvciAke1N0cmluZyh2YWx1ZSl9YCk7XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZTtcbn1cbmV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZW5zdXJlRXhpc3RzO1xuZnVuY3Rpb24gZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgcmV0dXJuIG1lc3NhZ2UgPyBhcGlfMS5Vc2VyVmlzaWJsZUVycm9yIDogRXJyb3I7XG59XG4vKipcbiAqIEhlbHBlciB0byBhcHBseSBhIFR5cGVTY3JpcHQgYXNzZXJ0aW9uIHRvIHN1YnNlcXVlbnQgY29kZS4gVHlwZVNjcmlwdCBjYW4gaW5mZXJcbiAqIHR5cGUgaW5mb3JtYXRpb24gZnJvbSBtYW55IGV4cHJlc3Npb25zLCBhbmQgdGhpcyBoZWxwZXIgYXBwbGllcyB0aG9zZSBpbmZlcmVuY2VzXG4gKiB0byBhbGwgY29kZSB0aGF0IGZvbGxvd3MgY2FsbCB0byB0aGlzIGZ1bmN0aW9uLlxuICpcbiAqIFNlZSBodHRwczovL3d3dy50eXBlc2NyaXB0bGFuZy5vcmcvZG9jcy9oYW5kYm9vay9yZWxlYXNlLW5vdGVzL3R5cGVzY3JpcHQtMy03Lmh0bWwjYXNzZXJ0aW9uLWZ1bmN0aW9uc1xuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGZ1bmN0aW9uIGZvbyh2YWx1ZTogc3RyaW5nIHwgbnVtYmVyKSB7XG4gKiAgIGFzc2VydENvbmR0aW9uKHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycpO1xuICogICAvLyBUeXBlU2NyaXB0IHdvdWxkIG90aGVyd2lzZSBjb21wYWxpbiwgYmVjYXVzZSBgdmFsdWVgIGNvdWxkIGhhdmUgYmVlbiBudW1iZXIsXG4gKiAgIC8vIGJ1dCB0aGUgYWJvdmUgYXNzZXJ0aW9uIHJlZmluZXMgdGhlIHR5cGUgYmFzZWQgb24gdGhlIGB0eXBlb2ZgIGV4cHJlc3Npb24uXG4gKiAgIHJldHVybiB2YWx1ZS50b1VwcGVyQ2FzZSgpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGFzc2VydENvbmRpdGlvbihjb25kaXRpb24sIG1lc3NhZ2UpIHtcbiAgICBpZiAoIWNvbmRpdGlvbikge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgJ0Fzc2VydGlvbiBmYWlsZWQnKTtcbiAgICB9XG59XG5leHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGFzc2VydENvbmRpdGlvbjtcbi8qKlxuICogSGVscGVyIHRvIGNoZWNrIHRoYXQgYSBnaXZlbiB0eXBlIGlzIGVtcHR5L25ldmVyIGF0IGNvbXBpbGUgdGltZS5cbiAqIEluIHBhcnRpY3VsYXIsIHVzZWZ1bCB0byBjaGVjayB3aGV0aGVyIGEgZ2l2ZW4gYSBvYmplY3QgaXMgZW1wdHkgdmlhIGBlbnN1cmVOZXZlcjxrZXlvZiB0eXBlb2Ygb2JqPigpYC5cbiAqL1xuZnVuY3Rpb24gZW5zdXJlTmV2ZXIoXykgeyB9XG5leHBvcnRzLmVuc3VyZU5ldmVyID0gZW5zdXJlTmV2ZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmlzUHJvbWlzZSA9IGV4cG9ydHMuZGVlcENvcHkgPSBleHBvcnRzLmlzTmlsID0gZXhwb3J0cy5pc0RlZmluZWQgPSBleHBvcnRzLmRlZXBGcmVlemUgPSB2b2lkIDA7XG5mdW5jdGlvbiBkZWVwRnJlZXplKG9iaikge1xuICAgIE9iamVjdC5mcmVlemUob2JqKTtcbiAgICBmb3IgKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMob2JqKSkge1xuICAgICAgICBjb25zdCBrZXkgPSBrO1xuICAgICAgICBjb25zdCB2YWx1ZSA9IG9ialtrZXldO1xuICAgICAgICBpZiAodmFsdWUgIT09IG51bGwgJiYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nKSAmJiAhT2JqZWN0LmlzRnJvemVuKHZhbHVlKSkge1xuICAgICAgICAgICAgZGVlcEZyZWV6ZSh2YWx1ZSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG9iajtcbn1cbmV4cG9ydHMuZGVlcEZyZWV6ZSA9IGRlZXBGcmVlemU7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaXMgYWN0dWFsbHkgZGVmaW5lZCwgaS5lLiBpcyBhbnl0aGluZyBvdGhlciB0aGFuIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBpc0RlZmluZWQob2JqKSB7XG4gICAgcmV0dXJuICFpc05pbChvYmopO1xufVxuZXhwb3J0cy5pc0RlZmluZWQgPSBpc0RlZmluZWQ7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaGFzIG5vdCBiZWVuIGRlZmluZWQsIGkuZS4gaXMgbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGlzTmlsKG9iaikge1xuICAgIHJldHVybiB0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJyB8fCBvYmogPT09IG51bGw7XG59XG5leHBvcnRzLmlzTmlsID0gaXNOaWw7XG5mdW5jdGlvbiBkZWVwQ29weShvYmopIHtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShKU09OLnN0cmluZ2lmeShvYmopKTtcbn1cbmV4cG9ydHMuZGVlcENvcHkgPSBkZWVwQ29weTtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBpcyBhIFByb21pc2UuXG4gKi9cbmZ1bmN0aW9uIGlzUHJvbWlzZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmICd0aGVuJyBpbiBvYmo7XG59XG5leHBvcnRzLmlzUHJvbWlzZSA9IGlzUHJvbWlzZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMucG9zdFNldHVwTWV0YWRhdGFIZWxwZXIgPSBleHBvcnRzLnNldEVuZHBvaW50RGVmSGVscGVyID0gZXhwb3J0cy5zZXRFbmRwb2ludEhlbHBlciA9IGV4cG9ydHMucGFyYW1EZWZIZWxwZXIgPSBleHBvcnRzLm9iamVjdFNjaGVtYUhlbHBlciA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4uL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi4vaGVscGVycy9lbnN1cmVcIik7XG5mdW5jdGlvbiBvYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKSB7XG4gICAgcmV0dXJuIG5ldyBPYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKTtcbn1cbmV4cG9ydHMub2JqZWN0U2NoZW1hSGVscGVyID0gb2JqZWN0U2NoZW1hSGVscGVyO1xuY2xhc3MgT2JqZWN0U2NoZW1hSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzY2hlbWEpIHtcbiAgICAgICAgdGhpcy5fc2NoZW1hID0gc2NoZW1hO1xuICAgICAgICB0aGlzLl9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSk7XG4gICAgfVxuICAgIC8vIFRoaXMgbWV0aG9kIGRvZXNuJ3QgZG8gYW55dGhpbmcsIGJ1dCBpdCBnaXZlcyBkZXZlbG9wZXJzIGEgY2hhbmNlIHRvIGRvdWJsZS1jaGVjayBpZiB0aGV5J3ZlIGZvcmdvdHRlblxuICAgIC8vIHRvIHVwZGF0ZSBhIGNsaWVudCBvZiBPYmplY3RTY2hlbWFIZWxwZXIgd2hlbiB0aGV5IGFkZCBhIG5ldyBwcm9wZXJ0eSB0byBPYmplY3RTY2hlbWFEZWZpbml0aW9uLlxuICAgIC8vIEZvciBleGFtcGxlLCBjb2RhLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hKCkgZGVwZW5kcyBvbiBPYmplY3RTY2hlbWFIZWxwZXIgc28gaWYgeW91XG4gICAgLy8gYWRkIGEgbmV3IHNjaGVtYSBvcHRpb24gcmVsYXRlZCB0byBwcm9wZXJ0eSBvcHRpb25zIHlvdSB3b3VsZCBsaWtlbHkgbmVlZCB0byBhZGQgaXQgdG8gT2JqZWN0U2NoZW1hSGVscGVyXG4gICAgLy8gYW5kIHByb3BhZ2F0ZSBpdCB0aHJvdWdoIGNvZGEubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoKSBhbHNvLlxuICAgIF9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSkge1xuICAgICAgICBjb25zdCB7IFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5lZWRlZCBieSBPYmplY3RTY2hlbWFIZWxwZXIgY2xpZW50cy5cbiAgICAgICAgaWQsIGlkUHJvcGVydHksIHByaW1hcnksIGRpc3BsYXlQcm9wZXJ0eSwgZmVhdHVyZWRQcm9wZXJ0aWVzLCBmZWF0dXJlZCwgaWRlbnRpdHksIG9wdGlvbnMsIHByb3BlcnRpZXMsIHR5cGUsIGF0dHJpYnV0aW9uLCBjb2RhVHlwZSwgcmVxdWlyZUZvclVwZGF0ZXMsIFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5vdCBuZWVkZWQgYnkgT2JqZWN0U2NoZW1hSGVscGVyIGNsaWVudHMuXG4gICAgICAgIGluY2x1ZGVVbmtub3duUHJvcGVydGllcywgdGl0bGVQcm9wZXJ0eSwgbGlua1Byb3BlcnR5LCBzdWJ0aXRsZVByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgZGVzY3JpcHRpb24sIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIGJvZHlUZXh0UHJvcGVydHksIHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIHBhcmVudElkUHJvcGVydHksIHZlcnNpb25Qcm9wZXJ0eSwgaW5kZXgsIC4uLnJlc3QgfSA9IHNjaGVtYTtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZU5ldmVyKSgpO1xuICAgIH1cbiAgICBnZXQgaWQoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5pZFByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuaWQ7XG4gICAgfVxuICAgIGdldCBwcmltYXJ5KCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZGlzcGxheVByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEucHJpbWFyeTtcbiAgICB9XG4gICAgZ2V0IGZlYXR1cmVkKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZmVhdHVyZWRQcm9wZXJ0aWVzKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuZmVhdHVyZWQ7XG4gICAgfVxuICAgIGdldCBpZGVudGl0eSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5pZGVudGl0eTtcbiAgICB9XG4gICAgZ2V0IG9wdGlvbnMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEub3B0aW9ucztcbiAgICB9XG4gICAgZ2V0IHByb3BlcnRpZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucHJvcGVydGllcztcbiAgICB9XG4gICAgZ2V0IHR5cGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEudHlwZTtcbiAgICB9XG4gICAgZ2V0IGF0dHJpYnV0aW9uKCkge1xuICAgICAgICB2YXIgX2EsIF9iO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fc2NoZW1hLmF0dHJpYnV0aW9uKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiAoX2IgPSB0aGlzLl9zY2hlbWEuaWRlbnRpdHkpID09PSBudWxsIHx8IF9iID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYi5hdHRyaWJ1dGlvbjtcbiAgICB9XG4gICAgZ2V0IGNvZGFUeXBlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fc2NoZW1hLmNvZGFUeXBlO1xuICAgIH1cbiAgICBnZXQgcmVxdWlyZUZvclVwZGF0ZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucmVxdWlyZUZvclVwZGF0ZXM7XG4gICAgfVxufVxuZnVuY3Rpb24gcGFyYW1EZWZIZWxwZXIoZGVmKSB7XG4gICAgcmV0dXJuIG5ldyBQYXJhbURlZkhlbHBlcihkZWYpO1xufVxuZXhwb3J0cy5wYXJhbURlZkhlbHBlciA9IHBhcmFtRGVmSGVscGVyO1xuY2xhc3MgUGFyYW1EZWZIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKGRlZikge1xuICAgICAgICB0aGlzLl9kZWYgPSBkZWY7XG4gICAgfVxuICAgIGdldCBkZWZhdWx0VmFsdWUoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX2RlZi5zdWdnZXN0ZWRWYWx1ZSkgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fZGVmLmRlZmF1bHRWYWx1ZTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludEhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludEhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnRIZWxwZXIgPSBzZXRFbmRwb2ludEhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50SGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnREZWZIZWxwZXIgPSBzZXRFbmRwb2ludERlZkhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50RGVmSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBwb3N0U2V0dXBNZXRhZGF0YUhlbHBlcihtZXRhZGF0YSkge1xuICAgIHJldHVybiBuZXcgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIobWV0YWRhdGEpO1xufVxuZXhwb3J0cy5wb3N0U2V0dXBNZXRhZGF0YUhlbHBlciA9IHBvc3RTZXR1cE1ldGFkYXRhSGVscGVyO1xuY2xhc3MgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKG1ldGFkYXRhKSB7XG4gICAgICAgIHRoaXMuX21ldGFkYXRhID0gbWV0YWRhdGE7XG4gICAgfVxuICAgIGdldCBnZXRPcHRpb25zKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKSgoX2EgPSB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgfVxufVxuIiwgIi8qIVxuICogcGFzY2FsY2FzZSA8aHR0cHM6Ly9naXRodWIuY29tL2pvbnNjaGxpbmtlcnQvcGFzY2FsY2FzZT5cbiAqXG4gKiBDb3B5cmlnaHQgKGMpIDIwMTUtcHJlc2VudCwgSm9uIChcIlNjaGxpbmtcIikgU2NobGlua2VydC5cbiAqIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgTGljZW5zZS5cbiAqL1xuXG5jb25zdCB0aXRsZWNhc2UgPSBpbnB1dCA9PiBpbnB1dFswXS50b0xvY2FsZVVwcGVyQ2FzZSgpICsgaW5wdXQuc2xpY2UoMSk7XG5cbm1vZHVsZS5leHBvcnRzID0gdmFsdWUgPT4ge1xuICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHZvaWQgMCkgcmV0dXJuICcnO1xuICBpZiAodHlwZW9mIHZhbHVlLnRvU3RyaW5nICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gJyc7XG5cbiAgbGV0IGlucHV0ID0gdmFsdWUudG9TdHJpbmcoKS50cmltKCk7XG4gIGlmIChpbnB1dCA9PT0gJycpIHJldHVybiAnJztcbiAgaWYgKGlucHV0Lmxlbmd0aCA9PT0gMSkgcmV0dXJuIGlucHV0LnRvTG9jYWxlVXBwZXJDYXNlKCk7XG5cbiAgbGV0IG1hdGNoID0gaW5wdXQubWF0Y2goL1thLXpBLVowLTldKy9nKTtcbiAgaWYgKG1hdGNoKSB7XG4gICAgcmV0dXJuIG1hdGNoLm1hcChtID0+IHRpdGxlY2FzZShtKSkuam9pbignJyk7XG4gIH1cblxuICByZXR1cm4gaW5wdXQ7XG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy50aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbiA9IGV4cG9ydHMud2l0aElkZW50aXR5ID0gZXhwb3J0cy5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBleHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IGV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubWFrZVNjaGVtYSA9IGV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBleHBvcnRzLm1heWJlVW53cmFwQXJyYXlTY2hlbWEgPSBleHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSBleHBvcnRzLmlzQXJyYXkgPSBleHBvcnRzLmlzT2JqZWN0ID0gZXhwb3J0cy5tYWtlQXR0cmlidXRpb25Ob2RlID0gZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gZXhwb3J0cy5QZXJtaXNzaW9uVHlwZSA9IGV4cG9ydHMuUHJpbmNpcGFsVHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLlNpbXBsZVN0cmluZ0hpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5MaW5rRGlzcGxheVR5cGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF1dG9jb21wbGV0ZUhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5PYmplY3RIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5OdW1iZXJIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlZhbHVlVHlwZSA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzUgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBwYXNjYWxjYXNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInBhc2NhbGNhc2VcIikpO1xuLy8gRGVmaW5lcyBhIHN1YnNldCBvZiB0aGUgSlNPTiBPYmplY3Qgc2NoZW1hIGZvciB1c2UgaW4gYW5ub3RhdGluZyBBUEkgcmVzdWx0cy5cbi8vIGh0dHA6Ly9qc29uLXNjaGVtYS5vcmcvbGF0ZXN0L2pzb24tc2NoZW1hLWNvcmUuaHRtbCNyZmMuc2VjdGlvbi44LjJcbi8qKlxuICogVGhlIHNldCBvZiBwcmltaXRpdmUgdmFsdWUgdHlwZXMgdGhhdCBjYW4gYmUgdXNlZCBhcyByZXR1cm4gdmFsdWVzIGZvciBmb3JtdWxhc1xuICogb3IgaW4gb2JqZWN0IHNjaGVtYXMuXG4gKi9cbnZhciBWYWx1ZVR5cGU7XG4oZnVuY3Rpb24gKFZhbHVlVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgYm9vbGVhbiAodHJ1ZS9mYWxzZSkgc2hvdWxkIGJlIHJldHVybmVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG51bWJlciBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiTnVtYmVyXCJdID0gXCJudW1iZXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IHN0cmluZyBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiU3RyaW5nXCJdID0gXCJzdHJpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IGFycmF5IHNob3VsZCBiZSByZXR1cm5lZC4gVGhlIHNjaGVtYSBvZiB0aGUgYXJyYXkgaXRlbXMgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJBcnJheVwiXSA9IFwiYXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG9iamVjdCBzaG91bGQgYmUgcmV0dXJuZWQuIFRoZSBzY2hlbWEgb2YgZWFjaCBvYmplY3QgcHJvcGVydHkgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJPYmplY3RcIl0gPSBcIm9iamVjdFwiO1xufSkoVmFsdWVUeXBlIHx8IChleHBvcnRzLlZhbHVlVHlwZSA9IFZhbHVlVHlwZSA9IHt9KSk7XG4vKipcbiAqIFN5bnRoZXRpYyB0eXBlcyB0aGF0IGluc3RydWN0IENvZGEgaG93IHRvIGNvZXJjZSB2YWx1ZXMgZnJvbSBwcmltaXRpdmVzIGF0IGluZ2VzdGlvbiB0aW1lLlxuICovXG52YXIgVmFsdWVIaW50VHlwZTtcbihmdW5jdGlvbiAoVmFsdWVIaW50VHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZGF0ZSAoZS5nLiBNYXJjaCAzLCAyMDIxKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgdGltZSAoZS5nLiA1OjI0cG0pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUaW1lXCJdID0gXCJ0aW1lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkYXRldGltZSAoZS5nLiBNYXJjaCAzLCAyMDIxIGF0IDU6MjRwbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkRhdGVUaW1lXCJdID0gXCJkYXRldGltZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZHVyYXRpb24gKGUuZy4gMyBob3VycykuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkR1cmF0aW9uXCJdID0gXCJkdXJhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGFuIGVtYWlsIGFkZHJlc3MgKGUuZy4gam9lQGZvby5jb20pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJFbWFpbFwiXSA9IFwiZW1haWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgQ29kYSBwZXJzb24gcmVmZXJlbmNlLiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlXG4gICAgICogYW4gb2JqZWN0IHdob3NlIGBpZGAgcHJvcGVydHkgaXMgYW4gZW1haWwgYWRkcmVzcywgd2hpY2ggQ29kYSB3aWxsIHRyeSB0byByZXNvbHZlIHRvIGEgdXNlclxuICAgICAqIGFuZCByZW5kZXIgYW4gQC1yZWZlcmVuY2UgdG8gdGhlIHVzZXIuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlBlcnNvbixcbiAgICAgKiAgIGlkOiAnZW1haWwnLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBlbWFpbDoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgICAgbmFtZToge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcnNvblwiXSA9IFwicGVyc29uXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIHBlcmNlbnRhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcmNlbnRcIl0gPSBcInBlcmNlbnRcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgY3VycmVuY3kgdmFsdWUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGhvdGxpbmsgdG8gdGhlIGltYWdlIHdoZW4gcmVuZGVyaW5nIGl0IGEgZG9jLlxuICAgICAqXG4gICAgICogVXNpbmcge0BsaW5rIEltYWdlQXR0YWNobWVudH0gaXMgcmVjb21tZW5kZWQgaW5zdGVhZCwgc28gdGhhdCB0aGUgaW1hZ2UgaXMgYWx3YXlzIGFjY2Vzc2libGVcbiAgICAgKiBhbmQgd29uJ3QgYXBwZWFyIGFzIGJyb2tlbiBpZiB0aGUgc291cmNlIGltYWdlIGlzIGxhdGVyIGRlbGV0ZWQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkltYWdlUmVmZXJlbmNlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGluZ2VzdCB0aGUgaW1hZ2UgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJJbWFnZUF0dGFjaG1lbnRcIl0gPSBcImltYWdlQXR0YWNobWVudFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBVUkwgbGluay5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBNYXJrZG93biwgd2hpY2ggd2lsbCBiZSBjb252ZXJ0ZWQgYW5kIHJlbmRlcmVkIGFzIENvZGEgcmljaCB0ZXh0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBIVE1MLCB3aGljaCB3aWxsIGJlIGNvbnZlcnRlZCBhbmQgcmVuZGVyZWQgYXMgQ29kYSByaWNoIHRleHQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhbiBlbWJlZC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCBwb2ludGluZ1xuICAgICAqIHRvIGFuIGVtYmVkZGFibGUgd2ViIHBhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBDb2RhIEAtcmVmZXJlbmNlIHRvIGEgdGFibGUgcm93LiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkXG4gICAgICogYmUgYW4gb2JqZWN0IHdob3NlIGBpZGAgdmFsdWUgbWF0Y2hlcyB0aGUgaWQgb2Ygc29tZSByb3cgaW4gYSBzeW5jIHRhYmxlLiBUaGUgc2NoZW1hIHdoZXJlIHRoaXMgaGludCB0eXBlIGlzXG4gICAgICogdXNlZCBtdXN0IHNwZWNpZnkgYW4gaWRlbnRpdHkgdGhhdCBzcGVjaWZpZXMgdGhlIGRlc2lyZWQgc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIE5vcm1hbGx5IGEgcmVmZXJlbmNlIHNjaGVtYSBpcyBjb25zdHJ1Y3RlZCBmcm9tIHRoZSBzY2hlbWEgb2JqZWN0IGJlaW5nIHJlZmVyZW5jZWQgdXNpbmcgdGhlIGhlbHBlclxuICAgICAqIHtAbGluayBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYX0uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSxcbiAgICAgKiAgIGlkZW50aXR5OiB7XG4gICAgICogICAgIG5hbWU6IFwiU29tZVN5bmNUYWJsZUlkZW50aXR5XCJcbiAgICAgKiAgIH0sXG4gICAgICogICBpZDogJ2lkZW50aWZpZXInLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBpZGVudGlmaWVyOiB7dHlwZTogVmFsdWVUeXBlLk51bWJlciwgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgICBuYW1lOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUmVmZXJlbmNlXCJdID0gXCJyZWZlcmVuY2VcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhIGZpbGUgYXR0YWNobWVudC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTFxuICAgICAqIHBvaW50aW5nIHRvIGEgZmlsZSBvZiBhIENvZGEtc3VwcG9ydGVkIHR5cGUuIENvZGEgd2lsbCBpbmdlc3QgdGhlIGZpbGUgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJBdHRhY2htZW50XCJdID0gXCJhdHRhY2htZW50XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIG51bWVyaWMgdmFsdWUgYXMgYSBzbGlkZXIgVUkgY29tcG9uZW50LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTbGlkZXJcIl0gPSBcInNsaWRlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBudW1lcmljIHZhbHVlIGFzIGEgc2NhbGUgVUkgY29tcG9uZW50IChlLmcuIGEgc3RhciByYXRpbmcpLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTY2FsZVwiXSA9IFwic2NhbGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gcmVuZGVyIGEgbnVtZXJpYyB2YWx1ZSBhcyBhIHByb2dyZXNzIGJhciBVSSBjb21wb25lbnQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlByb2dyZXNzQmFyXCJdID0gXCJwcm9ncmVzc0JhclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBib29sZWFuIHZhbHVlIGFzIGEgdG9nZ2xlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUb2dnbGVcIl0gPSBcInRvZ2dsZVwiO1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkNvZGFJbnRlcm5hbFJpY2hUZXh0XCJdID0gXCJjb2RhSW50ZXJuYWxSaWNoVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSB2YWx1ZSBhcyBhIHNlbGVjdCBsaXN0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTZWxlY3RMaXN0XCJdID0gXCJzZWxlY3RMaXN0XCI7XG59KShWYWx1ZUhpbnRUeXBlIHx8IChleHBvcnRzLlZhbHVlSGludFR5cGUgPSBWYWx1ZUhpbnRUeXBlID0ge30pKTtcbmV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuRGF0ZSxcbiAgICBWYWx1ZUhpbnRUeXBlLlRpbWUsXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkR1cmF0aW9uLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5FbWJlZCxcbiAgICBWYWx1ZUhpbnRUeXBlLkh0bWwsXG4gICAgVmFsdWVIaW50VHlwZS5JbWFnZVJlZmVyZW5jZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkltYWdlQXR0YWNobWVudCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuQ29kYUludGVybmFsUmljaFRleHQsXG4gICAgVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuXTtcbmV4cG9ydHMuTnVtYmVySGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIFZhbHVlSGludFR5cGUuVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRHVyYXRpb24sXG4gICAgVmFsdWVIaW50VHlwZS5QZXJjZW50LFxuICAgIFZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgVmFsdWVIaW50VHlwZS5TbGlkZXIsXG4gICAgVmFsdWVIaW50VHlwZS5Qcm9ncmVzc0JhcixcbiAgICBWYWx1ZUhpbnRUeXBlLlNjYWxlLFxuXTtcbmV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gW1ZhbHVlSGludFR5cGUuVG9nZ2xlXTtcbmV4cG9ydHMuT2JqZWN0SGludFZhbHVlVHlwZXMgPSBbVmFsdWVIaW50VHlwZS5QZXJzb24sIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLCBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3RdO1xuZXhwb3J0cy5BdXRvY29tcGxldGVIaW50VmFsdWVUeXBlcyA9IFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgZm9ybWF0cyBzdXBwb3J0ZWQgYnkgc2NoZW1hcyB0aGF0IHVzZSB7QGxpbmsgVmFsdWVIaW50VHlwZS5DdXJyZW5jeX0uXG4gKlxuICogVGhlc2UgYWZmZWN0IGhvdyBhIG51bWVyaWMgdmFsdWUgaXMgcmVuZGVyZWQgaW4gZG9jcy5cbiAqL1xudmFyIEN1cnJlbmN5Rm9ybWF0O1xuKGZ1bmN0aW9uIChDdXJyZW5jeUZvcm1hdCkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGUuZy4gYCQyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGJ1dCBwYWRkZWRcbiAgICAgKiB0byBhbGxvdyB0aGUgbnVtZXJpYyB2YWx1ZXMgdG8gbGluZSB1cCB2ZXJ0aWNhbGx5LCBlLmcuXG4gICAgICpcbiAgICAgKiBgYGBcbiAgICAgKiAkICAgICAgIDIuNTBcbiAgICAgKiAkICAgICAgMjkuOTlcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkFjY291bnRpbmdcIl0gPSBcImFjY291bnRpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhlIHZhbHVlIHNob3VsZCBiZSByZW5kZXJlZCBhcyBhIG51bWJlciB3aXRob3V0IGEgY3VycmVuY3kgc3ltYm9sLCBlLmcuIGAyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkZpbmFuY2lhbFwiXSA9IFwiZmluYW5jaWFsXCI7XG59KShDdXJyZW5jeUZvcm1hdCB8fCAoZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IEN1cnJlbmN5Rm9ybWF0ID0ge30pKTtcbi8qKlxuICogSWNvbnMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIFNjYWxlU2NoZW1hfS5cbiAqXG4gKiBGb3IgZXhhbXBsZSwgdG8gcmVuZGVyIGEgc3RhciByYXRpbmcsIHVzZSBhIHtAbGluayBTY2FsZVNjaGVtYX0gd2l0aCBgaWNvbjogY29kYS5TY2FsZUljb25TZXQuU3RhcmAuXG4gKi9cbnZhciBTY2FsZUljb25TZXQ7XG4oZnVuY3Rpb24gKFNjYWxlSWNvblNldCkge1xuICAgIFNjYWxlSWNvblNldFtcIlN0YXJcIl0gPSBcInN0YXJcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaXJjbGVcIl0gPSBcImNpcmNsZVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkZpcmVcIl0gPSBcImZpcmVcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCdWdcIl0gPSBcImJ1Z1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkRpYW1vbmRcIl0gPSBcImRpYW1vbmRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCZWxsXCJdID0gXCJiZWxsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiVGh1bWJzVXBcIl0gPSBcInRodW1ic3VwXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiSGVhcnRcIl0gPSBcImhlYXJ0XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2hpbGlcIl0gPSBcImNoaWxpXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU21pbGV5XCJdID0gXCJzbWlsZXlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJMaWdodG5pbmdcIl0gPSBcImxpZ2h0bmluZ1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNvZmZlZVwiXSA9IFwiY29mZmVlXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiUGVyc29uXCJdID0gXCJwZXJzb25cIjtcbiAgICBTY2FsZUljb25TZXRbXCJCYXR0ZXJ5XCJdID0gXCJiYXR0ZXJ5XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ29ja3RhaWxcIl0gPSBcImNvY2t0YWlsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2xvdWRcIl0gPSBcImNsb3VkXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU3VuXCJdID0gXCJzdW5cIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaGVja21hcmtcIl0gPSBcImNoZWNrbWFya1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkxpZ2h0QnVsYlwiXSA9IFwibGlnaHRidWxiXCI7XG59KShTY2FsZUljb25TZXQgfHwgKGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gU2NhbGVJY29uU2V0ID0ge30pKTtcbi8qKlxuICogRGlzcGxheSB0eXBlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYW4ge0BsaW5rIEVtYWlsU2NoZW1hfS5cbiAqL1xudmFyIEVtYWlsRGlzcGxheVR5cGU7XG4oZnVuY3Rpb24gKEVtYWlsRGlzcGxheVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGJvdGggaWNvbiBhbmQgZW1haWwgKGRlZmF1bHQpLlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uQW5kRW1haWxcIl0gPSBcImljb25BbmRFbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgaWNvbiBvbmx5LlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uT25seVwiXSA9IFwiaWNvbk9ubHlcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGVtYWlsIGFkZHJlc3Mgb25seS5cbiAgICAgKi9cbiAgICBFbWFpbERpc3BsYXlUeXBlW1wiRW1haWxPbmx5XCJdID0gXCJlbWFpbE9ubHlcIjtcbn0pKEVtYWlsRGlzcGxheVR5cGUgfHwgKGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IEVtYWlsRGlzcGxheVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBEaXNwbGF5IHR5cGVzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBMaW5rU2NoZW1hfS5cbiAqL1xudmFyIExpbmtEaXNwbGF5VHlwZTtcbihmdW5jdGlvbiAoTGlua0Rpc3BsYXlUeXBlKSB7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBpY29uIG9ubHkuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiSWNvbk9ubHlcIl0gPSBcImljb25Pbmx5XCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBVUkwuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHdlYiBwYWdlIHRpdGxlLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIlRpdGxlXCJdID0gXCJ0aXRsZVwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgdGhlIHJlZmVyZW5jZWQgd2ViIHBhZ2UgYXMgYSBjYXJkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkNhcmRcIl0gPSBcImNhcmRcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHRoZSByZWZlcmVuY2VkIHdlYiBwYWdlIGFzIGFuIGVtYmVkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xufSkoTGlua0Rpc3BsYXlUeXBlIHx8IChleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IExpbmtEaXNwbGF5VHlwZSA9IHt9KSk7XG4vKipcbiAqIFN0YXRlIG9mIG91dGxpbmUgb24gaW1hZ2VzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBJbWFnZVNjaGVtYX0uXG4gKi9cbnZhciBJbWFnZU91dGxpbmU7XG4oZnVuY3Rpb24gKEltYWdlT3V0bGluZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRob3V0IG91dGxpbmUuICovXG4gICAgSW1hZ2VPdXRsaW5lW1wiRGlzYWJsZWRcIl0gPSBcImRpc2FibGVkXCI7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggb3V0bGluZS4gKi9cbiAgICBJbWFnZU91dGxpbmVbXCJTb2xpZFwiXSA9IFwic29saWRcIjtcbn0pKEltYWdlT3V0bGluZSB8fCAoZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBJbWFnZU91dGxpbmUgPSB7fSkpO1xuLyoqXG4gKiBTdGF0ZSBvZiBjb3JuZXJzIG9uIGltYWdlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYSB7QGxpbmsgSW1hZ2VTY2hlbWF9LlxuICovXG52YXIgSW1hZ2VDb3JuZXJTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VDb3JuZXJTdHlsZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHJvdW5kZWQgY29ybmVycy4gKi9cbiAgICBJbWFnZUNvcm5lclN0eWxlW1wiUm91bmRlZFwiXSA9IFwicm91bmRlZFwiO1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHNxdWFyZSBjb3JuZXJzLiAqL1xuICAgIEltYWdlQ29ybmVyU3R5bGVbXCJTcXVhcmVcIl0gPSBcInNxdWFyZVwiO1xufSkoSW1hZ2VDb3JuZXJTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gSW1hZ2VDb3JuZXJTdHlsZSA9IHt9KSk7XG4vKipcbiAqIEltYWdlIHNoYXBlIHN0eWxlcyBzdXBwb3J0ZWQgYnkge0BsaW5rIEltYWdlU2NoZW1hfS5cbiAqL1xudmFyIEltYWdlU2hhcGVTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VTaGFwZVN0eWxlKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIG5vcm1hbGx5LiAqL1xuICAgIEltYWdlU2hhcGVTdHlsZVtcIkF1dG9cIl0gPSBcImF1dG9cIjtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgYXMgYSBjaXJjbGUuICovXG4gICAgSW1hZ2VTaGFwZVN0eWxlW1wiQ2lyY2xlXCJdID0gXCJjaXJjbGVcIjtcbn0pKEltYWdlU2hhcGVTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBJbWFnZVNoYXBlU3R5bGUgPSB7fSkpO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiB1bml0cyBzdXBwb3J0ZWQgYnkgZHVyYXRpb24gc2NoZW1hcy4gU2VlIHtAbGluayBEdXJhdGlvblNjaGVtYS5tYXhVbml0fS5cbiAqL1xudmFyIER1cmF0aW9uVW5pdDtcbihmdW5jdGlvbiAoRHVyYXRpb25Vbml0KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBkYXlzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkRheXNcIl0gPSBcImRheXNcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIGhvdXJzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkhvdXJzXCJdID0gXCJob3Vyc1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRpb25zIGEgZHVyYXRpb24gYXMgYSBudW1iZXIgb2YgbWludXRlcy5cbiAgICAgKi9cbiAgICBEdXJhdGlvblVuaXRbXCJNaW51dGVzXCJdID0gXCJtaW51dGVzXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBzZWNvbmRzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIlNlY29uZHNcIl0gPSBcInNlY29uZHNcIjtcbn0pKER1cmF0aW9uVW5pdCB8fCAoZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBEdXJhdGlvblVuaXQgPSB7fSkpO1xuLyoqXG4gKiBUaGUgc3Vic2V0IG9mIFN0cmluZ0hpbnRUeXBlcyB0aGF0IGRvbid0IGhhdmUgc3BlY2lmaWMgc2NoZW1hIGF0dHJpYnV0ZXMuXG4gKi9cbmV4cG9ydHMuU2ltcGxlU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuSHRtbCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5Db2RhSW50ZXJuYWxSaWNoVGV4dCxcbl07XG4vKipcbiAqIEFuIGlkZW50aWZpZXIgZm9yIHRoZSB2YWx1ZSBvZiBhIHByb3BlcnR5IGZvciB1c2UgaW4gdGhlIHtAbGluayBQcm9wZXJ0eUlkZW50aWZpZXJEZXRhaWxzLmxhYmVsfSBmaWVsZC5cbiAqIFdoZW4gdXNlZCwgdGhpcyB3aWxsIGJlIHN1YnN0aXR1dGVkIHdpdGggdGhlIHZhbHVlIG9mIHRoZSBwcm9wZXJ0eSBmb3IgdGhlIGZpbmFsIG91dHB1dCBvZiB0aGUgbGFiZWwuXG4gKlxuICogSWYgbm90IHByZXNlbnQsIHRoZSBsYWJlbCB3aWxsIGJlIHVzZWQgYXMtaXMgaW4gdGhlIGRlZmF1bHQgbGFiZWwgZm9ybWF0IG9mICdcXHtsYWJlbFxcfTogXFx7VkFMVUVcXH0nLlxuICovXG5leHBvcnRzLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlID0gJ3tWQUxVRX0nO1xuLyoqXG4gKiBTcGVjaWZpZXMgaG93IHRoaXMgcHJvcGVydHkgc2hvdWxkIGJlIGluZGV4ZWQuXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbmRleGluZ1N0cmF0ZWd5O1xuKGZ1bmN0aW9uIChJbmRleGluZ1N0cmF0ZWd5KSB7XG4gICAgSW5kZXhpbmdTdHJhdGVneVtcIlN0YW5kYXJkXCJdID0gXCJzdGFuZGFyZFwiO1xuICAgIEluZGV4aW5nU3RyYXRlZ3lbXCJSYXdcIl0gPSBcInJhd1wiO1xufSkoSW5kZXhpbmdTdHJhdGVneSB8fCAoZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gSW5kZXhpbmdTdHJhdGVneSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHByaW5jaXBhbCB0aGF0IGNhbiBiZSBhcHBsaWVkIHRvIGEgcGVybWlzc2lvbi5cbiAqXG4gKiBUT0RPKHNhbSk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBQcmluY2lwYWxUeXBlO1xuKGZ1bmN0aW9uIChQcmluY2lwYWxUeXBlKSB7XG4gICAgUHJpbmNpcGFsVHlwZVtcIlVzZXJcIl0gPSBcInVzZXJcIjtcbiAgICBQcmluY2lwYWxUeXBlW1wiR3JvdXBcIl0gPSBcImdyb3VwXCI7XG4gICAgLyoqXG4gICAgICogQGRlcHJlY2F0ZWRcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgUHJpbmNpcGFsVHlwZVtcIkFueW9uZVwiXSA9IFwiYW55b25lXCI7XG4gICAgUHJpbmNpcGFsVHlwZVtcIkFsbFVzZXJzXCJdID0gXCJhbGxVc2Vyc1wiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJEb21haW5cIl0gPSBcImRvbWFpblwiO1xufSkoUHJpbmNpcGFsVHlwZSB8fCAoZXhwb3J0cy5QcmluY2lwYWxUeXBlID0gUHJpbmNpcGFsVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHBlcm1pc3Npb24uXG4gKiBEZWxlZ2F0ZWQgcGVybWlzc2lvbnMgYXJlIHBlcm1pc3Npb25zIHRoYXQgYXJlIGluaGVyaXRlZCBmcm9tIGFub3RoZXIgb2JqZWN0IHRoYXQgYXJlbid0XG4gKiB3aXRoaW4gdGhlIHNhbWUgc3luYyB0YWJsZS5cbiAqIERpcmVjdCBwZXJtaXNzaW9ucyBhcmUgcGVybWlzc2lvbnMgdGhhdCBhcmUgZGlyZWN0bHkgYXBwbGllZCB0byB0aGUgb2JqZWN0LiBFLmcuIGEgdXNlciBvciBncm91cCwgZXRjXG4gKiBUT0RPKGRyZXcpOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUGVybWlzc2lvblR5cGU7XG4oZnVuY3Rpb24gKFBlcm1pc3Npb25UeXBlKSB7XG4gICAgUGVybWlzc2lvblR5cGVbXCJEZWxlZ2F0ZWRcIl0gPSBcImRlbGVnYXRlZFwiO1xuICAgIFBlcm1pc3Npb25UeXBlW1wiRGlyZWN0XCJdID0gXCJkaXJlY3RcIjtcbn0pKFBlcm1pc3Npb25UeXBlIHx8IChleHBvcnRzLlBlcm1pc3Npb25UeXBlID0gUGVybWlzc2lvblR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBjb250ZW50IGluIHRoaXMgYXR0cmlidXRpb24gbm9kZS5cbiAqXG4gKiBNdWx0aXBsZSBhdHRyaWJ1dGlvbiBub2RlcyBjYW4gYmUgcmVuZGVyZWQgYWxsIHRvZ2V0aGVyLCBmb3IgZXhhbXBsZSB0byBoYXZlXG4gKiBhdHRyaWJ1dGlvbiB0aGF0IGNvbnRhaW5zIGJvdGggdGV4dCBhbmQgYSBsb2dvIGltYWdlLlxuICpcbiAqIEBzZWUgW1N0cnVjdHVyaW5nIGRhdGEgd2l0aCBzY2hlbWFzIC0gRGF0YSBhdHRyaWJ1dGlvbl0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvc2NoZW1hcy8jYXR0cmlidXRpb24pXG4gKi9cbnZhciBBdHRyaWJ1dGlvbk5vZGVUeXBlO1xuKGZ1bmN0aW9uIChBdHRyaWJ1dGlvbk5vZGVUeXBlKSB7XG4gICAgLyoqXG4gICAgICogVGV4dCBhdHRyaWJ1dGlvbiBjb250ZW50LlxuICAgICAqL1xuICAgIEF0dHJpYnV0aW9uTm9kZVR5cGVbQXR0cmlidXRpb25Ob2RlVHlwZVtcIlRleHRcIl0gPSAxXSA9IFwiVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEEgaHlwZXJsaW5rIHBvaW50aW5nIHRvIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJMaW5rXCJdID0gMl0gPSBcIkxpbmtcIjtcbiAgICAvKipcbiAgICAgKiBBbiBpbWFnZSwgb2Z0ZW4gYSBsb2dvIG9mIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJJbWFnZVwiXSA9IDNdID0gXCJJbWFnZVwiO1xufSkoQXR0cmlidXRpb25Ob2RlVHlwZSB8fCAoZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gQXR0cmlidXRpb25Ob2RlVHlwZSA9IHt9KSk7XG4vKipcbiAqIEEgaGVscGVyIGZvciBjb25zdHJ1Y3RpbmcgYXR0cmlidXRpb24gdGV4dCwgbGlua3MsIG9yIGltYWdlcyB0aGF0IHJlbmRlciBhbG9uZyB3aXRoIGEgUGFjayB2YWx1ZS5cbiAqXG4gKiBNYW55IEFQSXMgaGF2ZSBsaWNlbnNpbmcgcmVxdWlyZW1lbnRzIHRoYXQgYXNrIGZvciBzcGVjaWZpYyBhdHRyaWJ1dGlvbiB0byBiZSBpbmNsdWRlZFxuICogd2hlbiB1c2luZyB0aGVpciBkYXRhLiBGb3IgZXhhbXBsZSwgYSBzdG9jayBwaG90byBBUEkgbWF5IHJlcXVpcmUgYXR0cmlidXRpb24gdGV4dFxuICogYW5kIGEgbG9nby5cbiAqXG4gKiBBbnkge0BsaW5rIElkZW50aXR5RGVmaW5pdGlvbn0gY2FuIGluY2x1ZGUgb25lIG9yIG1vcmUgYXR0cmlidXRpb24gbm9kZXMgdGhhdCB3aWxsIGJlXG4gKiByZW5kZXJlZCBhbnkgdGltZSBhIHZhbHVlIHdpdGggdGhhdCBpZGVudGl0eSBpcyByZW5kZXJlZCBpbiBhIGRvYy5cbiAqL1xuZnVuY3Rpb24gbWFrZUF0dHJpYnV0aW9uTm9kZShub2RlKSB7XG4gICAgcmV0dXJuIG5vZGU7XG59XG5leHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBtYWtlQXR0cmlidXRpb25Ob2RlO1xuZnVuY3Rpb24gaXNPYmplY3QodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuT2JqZWN0KTtcbn1cbmV4cG9ydHMuaXNPYmplY3QgPSBpc09iamVjdDtcbmZ1bmN0aW9uIGlzQXJyYXkodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuQXJyYXkpO1xufVxuZXhwb3J0cy5pc0FycmF5ID0gaXNBcnJheTtcbmZ1bmN0aW9uIHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyhzY2hlbWEpIHtcbiAgICByZXR1cm4gQm9vbGVhbihzY2hlbWEgPT09IG51bGwgfHwgc2NoZW1hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBzY2hlbWEuY29kYVR5cGUpICYmIFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXS5pbmNsdWRlcyhzY2hlbWEuY29kYVR5cGUpO1xufVxuZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSB1bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnM7XG5mdW5jdGlvbiBtYXliZVNjaGVtYU9wdGlvbnNWYWx1ZShzY2hlbWEpIHtcbiAgICBjb25zdCB1bndyYXBwZWRTY2hlbWEgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hKHNjaGVtYSk7XG4gICAgaWYgKHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyh1bndyYXBwZWRTY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB1bndyYXBwZWRTY2hlbWEub3B0aW9ucztcbiAgICB9XG59XG5leHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gbWF5YmVTY2hlbWFPcHRpb25zVmFsdWU7XG4vKipcbiAqIFB1bGxzIG91dCB0aGUgaXRlbSB0eXBlIG9mIGFuIEFycmF5IHNjaGVtYSwgcmV0dXJuaW5nIHVuZGVmaW5lZCBpZiB0aGUgQXJyYXkgY29udGFpbnMgYW5vdGhlciBBcnJheS5cbiAqL1xuZnVuY3Rpb24gbWF5YmVVbndyYXBBcnJheVNjaGVtYSh2YWwpIHtcbiAgICBpZiAoIWlzQXJyYXkodmFsKSkge1xuICAgICAgICByZXR1cm4gdmFsO1xuICAgIH1cbiAgICBpZiAoIWlzQXJyYXkodmFsLml0ZW1zKSkge1xuICAgICAgICByZXR1cm4gdmFsLml0ZW1zO1xuICAgIH1cbn1cbmV4cG9ydHMubWF5YmVVbndyYXBBcnJheVNjaGVtYSA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWE7XG4vKipcbiAqIFV0aWxpdHkgdGhhdCBleGFtaW5lcyBhIEphdmFTY3JpcHQgdmFsdWUgYW5kIGF0dGVtcHRzIHRvIGluZmVyIGEgc2NoZW1hIGRlZmluaXRpb25cbiAqIHRoYXQgZGVzY3JpYmVzIGl0LlxuICpcbiAqIEl0IGlzIHZhc3RseSBwcmVmZXJhYmxlIHRvIGRlZmluZSBhIHNjaGVtYSBtYW51YWxseS4gQSBjbGVhciBhbmQgYWNjdXJhdGUgc2NoZW1hIGlzIG9uZSBvZiB0aGVcbiAqIGZ1bmRhbWVudGFscyBvZiBhIGdvb2QgcGFjay4gSG93ZXZlciwgZm9yIGRhdGEgdGhhdCBpcyB0cnVseSBkeW5hbWljIGZvciB3aGljaCBhIHNjaGVtYSBjYW4ndFxuICogYmUga25vd24gaW4gYWR2YW5jZSBub3IgY2FuIGEgZnVuY3Rpb24gYmUgd3JpdHRlbiB0byBnZW5lcmF0ZSBhIGR5bmFtaWMgc2NoZW1hIGZyb20gb3RoZXJcbiAqIGlucHV0cywgaXQgbWF5IGJlIHVzZWZ1bCB0byB1cyB0aGlzIGhlbHBlciB0byBzbmlmZiB0aGUgcmV0dXJuIHZhbHVlIGFuZCBnZW5lcmF0ZSBhIGJhc2ljXG4gKiBpbmZlcnJlZCBzY2hlbWEgZnJvbSBpdC5cbiAqXG4gKiBUaGlzIHV0aWxpdHkgZG9lcyBOT1QgYXR0ZW1wdCB0byBkZXRlcm1pbmUge0BsaW5rIE9iamVjdFNjaGVtYURlZmluaXRpb24uaWRQcm9wZXJ0eX0gb3JcbiAqIHtAbGluayBPYmplY3RTY2hlbWFEZWZpbml0aW9uLmRpc3BsYXlQcm9wZXJ0eX0gYXR0cmlidXRlcyBmb3JcbiAqIGFuIG9iamVjdCBzY2hlbWEsIHRob3NlIGFyZSBsZWZ0IHVuZGVmaW5lZC5cbiAqL1xuZnVuY3Rpb24gZ2VuZXJhdGVTY2hlbWEob2JqKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuICAgICAgICBpZiAob2JqLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdNdXN0IGhhdmUgcmVwcmVzZW50YXRpdmUgdmFsdWUuJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkFycmF5LCBpdGVtczogZ2VuZXJhdGVTY2hlbWEob2JqWzBdKSB9O1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgY29uc3QgcHJvcGVydGllcyA9IHt9O1xuICAgICAgICBpZiAob2JqID09PSBudWxsKSB7XG4gICAgICAgICAgICAvLyBEZWZhdWx0IG51bGxzIHRvIHN0cmluZyB3aGljaCBpcyB0aGUgbGVhc3QgY29tbW9uIGRlbm9taW5hdG9yLlxuICAgICAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICAgICAgaWYgKG9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICAgICAgcHJvcGVydGllc1trZXldID0gZ2VuZXJhdGVTY2hlbWEob2JqW2tleV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXMgfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgIH1cbiAgICBlbHNlIGlmICh0eXBlb2Ygb2JqID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkJvb2xlYW4gfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLk51bWJlciB9O1xuICAgIH1cbiAgICByZXR1cm4gKDAsIGVuc3VyZV81LmVuc3VyZVVucmVhY2hhYmxlKShvYmopO1xufVxuZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGFueSBzY2hlbWEgZGVmaW5pdGlvbi5cbiAqXG4gKiBJZiB5b3UgYXJlIGNyZWF0aW5nIGEgc2NoZW1hIGZvciBhbiBvYmplY3QgKGFzIG9wcG9zZWQgdG8gYSBzY2FsYXIgb3IgYXJyYXkpLFxuICogdXNlIHRoZSBtb3JlIHNwZWNpZmljIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBBdCB0aGlzIHRpbWUsIHRoaXMgd3JhcHBlciBwcm92aWRlcyBvbmx5IGJldHRlciBUeXBlU2NyaXB0IHR5cGUgaW5mZXJlbmNlLFxuICogYnV0IGl0IG1heSBkbyB2YWxpZGF0aW9uIGluIGEgZnV0dXJlIFNESyB2ZXJzaW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZVNjaGVtYSh7XG4gKiAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICogICBpdGVtczoge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZ30sXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlU2NoZW1hKHNjaGVtYSkge1xuICAgIHJldHVybiBzY2hlbWE7XG59XG5leHBvcnRzLm1ha2VTY2hlbWEgPSBtYWtlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGEgc2NoZW1hIGRlZmluaXRpb24gZm9yIGFuIG9iamVjdCB2YWx1ZS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICogICBpZDogXCJlbWFpbFwiLFxuICogICBwcmltYXJ5OiBcIm5hbWVcIixcbiAqICAgcHJvcGVydGllczoge1xuICogICAgIGVtYWlsOiB7dHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCByZXF1aXJlZDogdHJ1ZX0sXG4gKiAgICAgbmFtZToge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICogICB9LFxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZU9iamVjdFNjaGVtYShzY2hlbWFEZWYpIHtcbiAgICBjb25zdCBzY2hlbWEgPSB7IC4uLnNjaGVtYURlZiwgdHlwZTogVmFsdWVUeXBlLk9iamVjdCB9O1xuICAgIC8vIEluIGNhc2UgYSBzaW5nbGUgc2NoZW1hIG9iamVjdCB3YXMgdXNlZCBmb3IgbXVsdGlwbGUgcHJvcGVydGllcywgbWFrZSBjb3BpZXMgZm9yIGVhY2ggb2YgdGhlbS5cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgLy8gJ3R5cGUnIHdhcyBqdXN0IGNyZWF0ZWQgZnJvbSBzY3JhdGNoIGFib3ZlXG4gICAgICAgIGlmIChrZXkgIT09ICd0eXBlJykge1xuICAgICAgICAgICAgLy8gVHlwZXNjcmlwdCBkb2Vzbid0IGxpa2UgdGhlIHJhdyBzY2hlbWEucHJvcGVydGllc1trZXldIChvbiB0aGUgbGVmdCBvbmx5IHRob3VnaC4uLilcbiAgICAgICAgICAgIGNvbnN0IHR5cGVkS2V5ID0ga2V5O1xuICAgICAgICAgICAgY29uc3Qgc2NoZW1hRm9yT3B0aW9ucyA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWEoc2NoZW1hLnByb3BlcnRpZXNba2V5XSk7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25zVmFsdWUgPSBzY2hlbWFGb3JPcHRpb25zID09PSBudWxsIHx8IHNjaGVtYUZvck9wdGlvbnMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYUZvck9wdGlvbnMub3B0aW9ucztcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbnNGdW5jdGlvbiA9IHR5cGVvZiBvcHRpb25zVmFsdWUgPT09ICdmdW5jdGlvbicgPyBvcHRpb25zVmFsdWUgOiB1bmRlZmluZWQ7XG4gICAgICAgICAgICBzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0gPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYS5wcm9wZXJ0aWVzW2tleV0pO1xuICAgICAgICAgICAgLy8gT3B0aW9ucyBnZXRzIG1hbnVhbGx5IGNvcGllZCBvdmVyIGJlY2F1c2UgaXQgbWF5IGJlIGEgZnVuY3Rpb24sIHdoaWNoIGRlZXBDb3B5IHdvdWxkbid0XG4gICAgICAgICAgICAvLyBzdXBwb3J0LlxuICAgICAgICAgICAgaWYgKG9wdGlvbnNGdW5jdGlvbikge1xuICAgICAgICAgICAgICAgIGNvbnN0IHNjaGVtYUNvcHlGb3JPcHRpb25zID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYShzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0pO1xuICAgICAgICAgICAgICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHNjaGVtYUNvcHlGb3JPcHRpb25zLCAnZGVlcENvcHkoKSBicm9rZSBtYXliZVVud3JhcEFycmF5U2NoZW1hPy4uLicpO1xuICAgICAgICAgICAgICAgIHNjaGVtYUNvcHlGb3JPcHRpb25zLm9wdGlvbnMgPSBvcHRpb25zRnVuY3Rpb247XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgdmFsaWRhdGVPYmplY3RTY2hlbWEoc2NoZW1hKTtcbiAgICByZXR1cm4gc2NoZW1hO1xufVxuZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gbWFrZU9iamVjdFNjaGVtYTtcbmZ1bmN0aW9uIHZhbGlkYXRlT2JqZWN0U2NoZW1hKHNjaGVtYSkge1xuICAgIC8vIFRPRE8oam9uYXRoYW4pOiBUaGVzZSBzaG91bGQgYWxsIG1vdmUgdG8gdXBsb2FkX3ZhbGlkYXRpb24gY2hlY2tzLCBzaW5jZSB0aGVzZSBhcmVuJ3QgZ2V0dGluZ1xuICAgIC8vIGVuZm9yY2VkIG9uIHVwbG9hZCBhbmQgYSBoYWNrZWQgQ0xJIGNvdWxkIGp1c3QgYnlwYXNzIHRoZXNlLlxuICAgIC8vIFRoZXNlIGFyZW4ndCBwYXJ0aWN1bGFybHkgaW1wb3J0YW50IGNoZWNrcywgdGhleSdyZSBtb3JlIGp1c3QgYWlkcyBmb3IgdGhlIG1ha2VyXG4gICAgLy8gc28gdGhhdCB0aGVpciByZWZlcmVuY2UgYW5kIHBlb3BsZSB2YWx1ZXMgd29uJ3QgYmUgYnJva2VuIGF0IHJ1bnRpbWUuXG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UpIHtcbiAgICAgICAgY29uc3QgeyBpZCwgaWRlbnRpdHksIHByaW1hcnkgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkLCAnaWRQcm9wZXJ0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkZW50aXR5LCAnaWRlbnRpdHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShwcmltYXJ5LCAnZGlzcGxheVByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgICAgIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKCgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHByaW1hcnkpLCBzY2hlbWEsICdkaXNwbGF5UHJvcGVydHknKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5QZXJzb24pIHtcbiAgICAgICAgY29uc3QgeyBpZCB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoaWQsICdpZFByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgW19wcm9wZXJ0eUtleSwgcHJvcGVydHlTY2hlbWFdIG9mIE9iamVjdC5lbnRyaWVzKHNjaGVtYS5wcm9wZXJ0aWVzKSkge1xuICAgICAgICBpZiAocHJvcGVydHlTY2hlbWEudHlwZSA9PT0gVmFsdWVUeXBlLk9iamVjdCkge1xuICAgICAgICAgICAgdmFsaWRhdGVPYmplY3RTY2hlbWEocHJvcGVydHlTY2hlbWEpO1xuICAgICAgICB9XG4gICAgfVxufVxuZnVuY3Rpb24gY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoZmllbGQsIGZpZWxkTmFtZSwgY29kYVR5cGUpIHtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShmaWVsZCwgYE9iamVjdHMgd2l0aCBjb2RhVHlwZSBcIiR7Y29kYVR5cGV9XCIgcmVxdWlyZSBhIFwiJHtmaWVsZE5hbWV9XCIgcHJvcGVydHkgaW4gdGhlIHNjaGVtYSBkZWZpbml0aW9uLmApO1xufVxuZnVuY3Rpb24gY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoZmllbGQsIHNjaGVtYSwgcmVmZXJlbmNlZEJ5UHJvcGVydHlOYW1lKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb2RhVHlwZSB9ID0gc2NoZW1hO1xuICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKHByb3BlcnRpZXNbZmllbGRdLCBgJHtyZWZlcmVuY2VkQnlQcm9wZXJ0eU5hbWV9IHNldCB0byB1bmRlZmluZWQgZmllbGQgXCIke2ZpZWxkfVwiYCk7XG4gICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikocHJvcGVydGllc1tmaWVsZF0ucmVxdWlyZWQsIGBGaWVsZCBcIiR7ZmllbGR9XCIgbXVzdCBiZSBtYXJrZWQgYXMgcmVxdWlyZWQgaW4gc2NoZW1hIHdpdGggY29kYVR5cGUgXCIke2NvZGFUeXBlfVwiLmApO1xufVxuLyoqXG4gKiBOb3JtYWxpemVzIGEgc2NoZW1hIGtleSBpbnRvIFBhc2NhbENhc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpIHtcbiAgICAvLyBDb2xvbnMgY2F1c2UgcHJvYmxlbXMgaW4gb3VyIGZvcm11bGEgaGFuZGxpbmcuXG4gICAgcmV0dXJuICgwLCBwYXNjYWxjYXNlXzEuZGVmYXVsdCkoa2V5KS5yZXBsYWNlKC86L2csICdfJyk7XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IG5vcm1hbGl6ZVNjaGVtYUtleTtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBwcm9wZXJ0eSBrZXkgcGF0aC4gVGhpcyBpbnRlcnByZXRzIFwiLlwicyBhcyBhY2Nlc3Npbmcgb2JqZWN0IHByb3BlcnRpZXNcbiAqIGFuZCBcIltdXCIgYXMgYWNjZXNzaW5nIGFycmF5IGl0ZW1zLiBVc2VzIG5vcm1hbGl6ZVNjaGVtYUtleSB0byBub3JtYWxpemUgZWFjaCBwYXJ0IGluLWJldHdlZW4uXG4gKlxuICogVGhpcyBpcyB1c2VkIGZvciBvYmplY3Qgc2NoZW1hIHByb3BlcnRpZXMgdGhhdCBzdXBwb3J0IHBhdGggcHJvamVjdGlvbi5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgLy8gVHJ5IGFuIGV4YWN0IG1hdGNoIG9uIHRoZSBwcm9wZXJ0aWVzIGZpcnN0LlxuICAgIGlmIChub3JtYWxpemVkUHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShub3JtYWxpemVTY2hlbWFLZXkoa2V5KSkpIHtcbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpO1xuICAgIH1cbiAgICAvLyBUcnkgc3BsaXR0aW5nIGJ5IC4gdG8gaGFuZGxlIGpzb24gcGF0aHMuXG4gICAgcmV0dXJuIGtleVxuICAgICAgICAuc3BsaXQoJy4nKVxuICAgICAgICAubWFwKHZhbCA9PiB7XG4gICAgICAgIGxldCBwYXJ0VG9Ob3JtYWxpemUgPSB2YWw7XG4gICAgICAgIGxldCBwYXJ0VG9JZ25vcmVOb3JtYWxpemF0aW9uID0gJyc7XG4gICAgICAgIC8vIEhhbmRsZXMgYXJyYXkgcGF0aGluZy5cbiAgICAgICAgaWYgKHZhbC5pbmNsdWRlcygnWycpKSB7XG4gICAgICAgICAgICBwYXJ0VG9Ob3JtYWxpemUgPSB2YWwuc3Vic3RyaW5nKDAsIHZhbC5pbmRleE9mKCdbJykpO1xuICAgICAgICAgICAgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbiA9IHZhbC5zdWJzdHJpbmcodmFsLmluZGV4T2YoJ1snKSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShwYXJ0VG9Ob3JtYWxpemUpICsgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbjtcbiAgICB9KVxuICAgICAgICAuam9pbignLicpO1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWFLZXlQYXRoID0gbm9ybWFsaXplU2NoZW1hS2V5UGF0aDtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBQcm9wZXJ0eUlkZW50aWZpZXIgYnkgY29udmVydGluZyBpdCB0byBQYXNjYWxDYXNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoa2V5LCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIGlmICh0eXBlb2Yga2V5ID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKTtcbiAgICB9XG4gICAgY29uc3QgeyBsYWJlbCwgcHJvcGVydHk6IHZhbHVlLCBwbGFjZWhvbGRlciwgLi4ucmVzdCB9ID0ga2V5O1xuICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICByZXR1cm4ge1xuICAgICAgICBwcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hS2V5UGF0aCh2YWx1ZSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcGxhY2Vob2xkZXIsXG4gICAgfTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZUluZGV4UHJvcGVydHkodmFsdWUsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgJ3N0cmF0ZWd5JyBpbiB2YWx1ZSkge1xuICAgICAgICBjb25zdCB7IHByb3BlcnR5LCBzdHJhdGVneSwgLi4ucmVzdCB9ID0gdmFsdWU7XG4gICAgICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHByb3BlcnR5OiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSxcbiAgICAgICAgICAgIHN0cmF0ZWd5LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcyk7XG59XG5mdW5jdGlvbiBub3JtYWxpemVJbmRleERlZmluaXRpb24oaW5kZXgsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb250ZXh0UHJvcGVydGllcywgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgLi4ucmVzdCB9ID0gaW5kZXg7XG4gICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgIHJldHVybiB7XG4gICAgICAgIHByb3BlcnRpZXM6IHByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplSW5kZXhQcm9wZXJ0eShwcm9wLCBub3JtYWxpemVkUHJvcGVydGllcykpLFxuICAgICAgICBjb250ZXh0UHJvcGVydGllczogY29udGV4dFByb3BlcnRpZXNcbiAgICAgICAgICAgID8gY29udGV4dFByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSlcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBwb3B1bGFyaXR5UmFua1Byb3BlcnR5OiBwb3B1bGFyaXR5UmFua1Byb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwb3B1bGFyaXR5UmFua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgIH07XG59XG4vKipcbiAqIEF0dGVtcHRzIHRvIHRyYW5zZm9ybSBhIHByb3BlcnR5IHZhbHVlICh3aGljaCBtYXkgYmUgYSBqc29uLXBhdGggc3RyaW5nIG9yIGEgbm9ybWFsIG9iamVjdCBzY2hlbWEgcHJvcGVydHkpIGludG9cbiAqIGEgcGF0aCB0byBhY2Nlc3MgdGhlIHJlbGV2YW50IHNjaGVtYS4gU3BlY2lmaWNhbGx5IHRoaXMgaGFuZGxlcyB0aGUgY2FzZSBvZlxuICogICAxKSBvYmplY3Qgc2NoZW1hcyB3aGljaCBoYXZlIGFuIGludGVybWVkaWF0ZSBgcHJvcGVydGllc2Agb2JqZWN0IGFuZFxuICogICAyKSBhcnJheSBzY2hlbWFzIHdoaWNoIGhhdmUgYW4gaW50ZXJtZWRpYXRlIGBpdGVtc2Agb2JqZWN0IHRvIHRyYXZlcnNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoKHByb3BlcnR5VmFsdWUpIHtcbiAgICBjb25zdCBub3JtYWxpemVkVmFsdWUgPSBwcm9wZXJ0eVZhbHVlXG4gICAgICAgIC5zcGxpdCgnLicpXG4gICAgICAgIC5tYXAodmFsID0+IHtcbiAgICAgICAgcmV0dXJuIHZhbC5yZXBsYWNlKC9cXFsoLio/KVxcXS8sICcuaXRlbXMnKTtcbiAgICB9KVxuICAgICAgICAuam9pbignLnByb3BlcnRpZXMuJyk7XG4gICAgcmV0dXJuIG5vcm1hbGl6ZWRWYWx1ZTtcbn1cbmV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aCA9IG5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGg7XG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWEoc2NoZW1hKSB7XG4gICAgaWYgKGlzQXJyYXkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgLi4uc2NoZW1hLFxuICAgICAgICAgICAgdHlwZTogVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IG5vcm1hbGl6ZVNjaGVtYShzY2hlbWEuaXRlbXMpLFxuICAgICAgICB9O1xuICAgIH1cbiAgICBlbHNlIGlmIChpc09iamVjdChzY2hlbWEpKSB7XG4gICAgICAgIC8vIFRoZSBgYXMgVGAgaGVyZSBzZWVtcyBsaWtlIGEgdHlwZXNjcmlwdCBidWcuLi4gc2hvdWxkbid0IHRoZSBhYm92ZSB0eXBlZ3VhcmQgYmVcbiAgICAgICAgLy8gc3VmZmljaWVudCB0byBkZWZpbmUgVCA9PT0gR2VuZXJpY09iamVjdFNjaGVtYT9cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZU9iamVjdFNjaGVtYShzY2hlbWEpO1xuICAgIH1cbiAgICAvLyBXZSBhbHdheXMgbWFrZSBhIGNvcHkgb2YgdGhlIGlucHV0IHNjaGVtYSBzbyB3ZSBuZXZlciBhY2NpZGVudGFsbHkgbXV0YXRlIGl0LlxuICAgIHJldHVybiB7IC4uLnNjaGVtYSB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBub3JtYWxpemVTY2hlbWE7XG5mdW5jdGlvbiBub3JtYWxpemVPYmplY3RTY2hlbWEoc2NoZW1hKSB7XG4gICAgY29uc3Qgbm9ybWFsaXplZFByb3BlcnRpZXMgPSB7fTtcbiAgICBjb25zdCB7IGF0dHJpYnV0aW9uLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcywgY29kYVR5cGUsIGRlc2NyaXB0aW9uLCBkaXNwbGF5UHJvcGVydHksIGZlYXR1cmVkLCBmZWF0dXJlZFByb3BlcnRpZXMsIGlkLCBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgcGFyZW50SWRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLCBsaW5rUHJvcGVydHksIHByaW1hcnksIHByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgc3VidGl0bGVQcm9wZXJ0aWVzLCB0aXRsZVByb3BlcnR5LCB0eXBlLCBcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25hbWluZy1jb252ZW50aW9uXG4gICAgX19wYWNrSWQsIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIGJvZHlUZXh0UHJvcGVydHksIHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIHZlcnNpb25Qcm9wZXJ0eSwgaW5kZXgsIC4uLnJlc3QgfSA9IHNjaGVtYTtcbiAgICAvLyBIYXZlIFRTIGVuc3VyZSB3ZSBkb24ndCBmb3JnZXQgYWJvdXQgbmV3IGZpZWxkcyBpbiB0aGlzIGZ1bmN0aW9uLlxuICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhwcm9wZXJ0aWVzKSkge1xuICAgICAgICBjb25zdCBub3JtYWxpemVkS2V5ID0gbm9ybWFsaXplU2NoZW1hS2V5KGtleSk7XG4gICAgICAgIGNvbnN0IHByb3BlcnR5ID0gcHJvcGVydGllc1trZXldO1xuICAgICAgICBjb25zdCB7IGRpc3BsYXlOYW1lLCBmaXhlZElkLCBmcm9tS2V5LCBtdXRhYmxlLCBvcmlnaW5hbEtleSwgcmVxdWlyZWQgfSA9IHByb3BlcnR5O1xuICAgICAgICBpZiAob3JpZ2luYWxLZXkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignT3JpZ2luYWwga2V5IGlzIG9ubHkgZm9yIGludGVybmFsIHVzZS4nKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBub3JtYWxpemVkUHJvcGVydHlBdHRycyA9IHtcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lLFxuICAgICAgICAgICAgZml4ZWRJZCxcbiAgICAgICAgICAgIGZyb21LZXk6IGZyb21LZXkgfHwgKG5vcm1hbGl6ZWRLZXkgIT09IGtleSA/IGtleSA6IHVuZGVmaW5lZCksXG4gICAgICAgICAgICBtdXRhYmxlLFxuICAgICAgICAgICAgb3JpZ2luYWxLZXk6IGtleSxcbiAgICAgICAgICAgIHJlcXVpcmVkLFxuICAgICAgICB9O1xuICAgICAgICBub3JtYWxpemVkUHJvcGVydGllc1tub3JtYWxpemVkS2V5XSA9IE9iamVjdC5hc3NpZ24obm9ybWFsaXplU2NoZW1hKHByb3BlcnR5KSwgbm9ybWFsaXplZFByb3BlcnR5QXR0cnMpO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBhdHRyaWJ1dGlvbixcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgcmVxdWlyZUZvclVwZGF0ZXMsXG4gICAgICAgIGNvZGFUeXBlLFxuICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgZGlzcGxheVByb3BlcnR5OiBkaXNwbGF5UHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFLZXkoZGlzcGxheVByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgZmVhdHVyZWQ6IGZlYXR1cmVkID8gZmVhdHVyZWQubWFwKG5vcm1hbGl6ZVNjaGVtYUtleSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGZlYXR1cmVkUHJvcGVydGllczogZmVhdHVyZWRQcm9wZXJ0aWVzID8gZmVhdHVyZWRQcm9wZXJ0aWVzLm1hcChub3JtYWxpemVTY2hlbWFLZXkpIDogdW5kZWZpbmVkLFxuICAgICAgICBpZDogaWQgPyBub3JtYWxpemVTY2hlbWFLZXkoaWQpIDogdW5kZWZpbmVkLFxuICAgICAgICBpZGVudGl0eSxcbiAgICAgICAgaWRQcm9wZXJ0eTogaWRQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYUtleShpZFByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgcGFyZW50SWRQcm9wZXJ0eTogcGFyZW50SWRQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYUtleShwYXJlbnRJZFByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaW1hZ2VQcm9wZXJ0eTogaW1hZ2VQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihpbWFnZVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIGluY2x1ZGVVbmtub3duUHJvcGVydGllcyxcbiAgICAgICAgbGlua1Byb3BlcnR5OiBsaW5rUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIobGlua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIHByaW1hcnk6IHByaW1hcnkgPyBub3JtYWxpemVTY2hlbWFLZXkocHJpbWFyeSkgOiB1bmRlZmluZWQsXG4gICAgICAgIHByb3BlcnRpZXM6IG5vcm1hbGl6ZWRQcm9wZXJ0aWVzLFxuICAgICAgICBzbmlwcGV0UHJvcGVydHk6IHNuaXBwZXRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoc25pcHBldFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBzdWJ0aXRsZVByb3BlcnRpZXM6IHN1YnRpdGxlUHJvcGVydGllc1xuICAgICAgICAgICAgPyBzdWJ0aXRsZVByb3BlcnRpZXMubWFwKHN1YlByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHN1YlByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSlcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICB0aXRsZVByb3BlcnR5OiB0aXRsZVByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHRpdGxlUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgY3JlYXRlZEF0UHJvcGVydHk6IGNyZWF0ZWRBdFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihjcmVhdGVkQXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgY3JlYXRlZEJ5UHJvcGVydHk6IGNyZWF0ZWRCeVByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihjcmVhdGVkQnlQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbW9kaWZpZWRBdFByb3BlcnR5OiBtb2RpZmllZEF0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1vZGlmaWVkQXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbW9kaWZpZWRCeVByb3BlcnR5OiBtb2RpZmllZEJ5UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1vZGlmaWVkQnlQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdXNlckVtYWlsUHJvcGVydHk6IHVzZXJFbWFpbFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih1c2VyRW1haWxQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdXNlcklkUHJvcGVydHk6IHVzZXJJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih1c2VySWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgZ3JvdXBJZFByb3BlcnR5OiBncm91cElkUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGdyb3VwSWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbWVtYmVyR3JvdXBJZFByb3BlcnR5OiBtZW1iZXJHcm91cElkUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgYm9keVRleHRQcm9wZXJ0eTogYm9keVRleHRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoYm9keVRleHRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eTogcG9wdWxhcml0eVJhbmtQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdmVyc2lvblByb3BlcnR5OiB2ZXJzaW9uUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHZlcnNpb25Qcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgaW5kZXg6IGluZGV4ID8gbm9ybWFsaXplSW5kZXhEZWZpbml0aW9uKGluZGV4LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsXG4gICAgfTtcbn1cbmV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gbm9ybWFsaXplT2JqZWN0U2NoZW1hO1xuLyoqXG4gKiBDb252ZW5pZW5jZSBmb3IgY3JlYXRpbmcgYSByZWZlcmVuY2Ugb2JqZWN0IHNjaGVtYSBmcm9tIGFuIGV4aXN0aW5nIHNjaGVtYSBmb3IgdGhlXG4gKiBvYmplY3QuIENvcGllcyBvdmVyIHRoZSBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgYW5kIGRpc3BsYXlQcm9wZXJ0eSBmcm9tIHRoZSBzY2hlbWEsXG4gKiBhbmQgdGhlIHN1YnNldCBvZiBwcm9wZXJ0aWVzIGluZGljYXRlZCBieSB0aGUgaWRQcm9wZXJ0eSBhbmQgZGlzcGxheVByb3BlcnR5LlxuICogQSByZWZlcmVuY2Ugc2NoZW1hIGNhbiBhbHdheXMgYmUgZGVmaW5lZCBkaXJlY3RseSwgYnV0IGlmIHlvdSBhbHJlYWR5IGhhdmUgYW4gb2JqZWN0XG4gKiBzY2hlbWEgaXQgcHJvdmlkZXMgYmV0dGVyIGNvZGUgcmV1c2UgdG8gZGVyaXZlIGEgcmVmZXJlbmNlIHNjaGVtYSBpbnN0ZWFkLlxuICovXG5mdW5jdGlvbiBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYShzY2hlbWEsIGlkZW50aXR5TmFtZSkge1xuICAgIGNvbnN0IHsgdHlwZSwgaWQsIHByaW1hcnksIGlkZW50aXR5LCBwcm9wZXJ0aWVzLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcyB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICBjb25zdCB7IG11dGFibGUgfSA9IHNjaGVtYTtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZGVudGl0eSB8fCBpZGVudGl0eU5hbWUsICdTb3VyY2Ugc2NoZW1hIG11c3QgaGF2ZSBhbiBpZGVudGl0eSBmaWVsZCwgb3IgeW91IG11c3QgcHJvdmlkZSBhbiBpZGVudGl0eSBuYW1lIGZvciB0aGUgcmVmZXJlbmNlLicpO1xuICAgIGNvbnN0IHZhbGlkSWQgPSAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZCk7XG4gICAgY29uc3QgcmVmZXJlbmNlUHJvcGVydGllcyA9IHsgW3ZhbGlkSWRdOiBwcm9wZXJ0aWVzW3ZhbGlkSWRdIH07XG4gICAgaWYgKHByaW1hcnkgJiYgcHJpbWFyeSAhPT0gaWQpIHtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1twcmltYXJ5XSwgYERpc3BsYXkgcHJvcGVydHkgXCIke3ByaW1hcnl9XCIgbXVzdCByZWZlciB0byBhIHZhbGlkIHByb3BlcnR5IHNjaGVtYS5gKTtcbiAgICAgICAgcmVmZXJlbmNlUHJvcGVydGllc1twcmltYXJ5XSA9IHByb3BlcnRpZXNbcHJpbWFyeV07XG4gICAgfVxuICAgIGNvbnN0IHJlZmVyZW5jZVNjaGVtYSA9IHtcbiAgICAgICAgY29kYVR5cGU6IFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLFxuICAgICAgICBkaXNwbGF5UHJvcGVydHk6IHByaW1hcnksXG4gICAgICAgIGlkZW50aXR5OiBpZGVudGl0eSB8fCB7IG5hbWU6ICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkZW50aXR5TmFtZSkgfSxcbiAgICAgICAgaWRQcm9wZXJ0eTogaWQsXG4gICAgICAgIG11dGFibGUsXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIHByb3BlcnRpZXM6IHJlZmVyZW5jZVByb3BlcnRpZXMsXG4gICAgICAgIHR5cGUsXG4gICAgICAgIHJlcXVpcmVGb3JVcGRhdGVzLFxuICAgIH07XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEocmVmZXJlbmNlU2NoZW1hKTtcbn1cbmV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYTtcbi8qKlxuICogQ29udmVuaWVuY2UgZm9yIGRlZmluaW5nIHRoZSByZXN1bHQgc2NoZW1hIGZvciBhbiBhY3Rpb24uIFRoZSBpZGVudGl0eSBlbmFibGVzIENvZGEgdG9cbiAqIHVwZGF0ZSB0aGUgY29ycmVzcG9uZGluZyBzeW5jIHRhYmxlIHJvdywgaWYgaXQgZXhpc3RzLlxuICogWW91IGNvdWxkIGFkZCB0aGUgaWRlbnRpdHkgZGlyZWN0bHksIGJ1dCB0aGF0IHdvdWxkIG1ha2UgdGhlIHNjaGVtYSBsZXNzIHJlLXVzYWJsZS5cbiAqL1xuZnVuY3Rpb24gd2l0aElkZW50aXR5KHNjaGVtYSwgaWRlbnRpdHlOYW1lKSB7XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAgICAuLi4oMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYSksXG4gICAgICAgIGlkZW50aXR5OiB7IG5hbWU6ICgwLCBlbnN1cmVfNC5lbnN1cmVOb25FbXB0eVN0cmluZykoaWRlbnRpdHlOYW1lKSB9LFxuICAgIH0pO1xufVxuZXhwb3J0cy53aXRoSWRlbnRpdHkgPSB3aXRoSWRlbnRpdHk7XG4vKipcbiAqIElmIHNvbWVvbmUgdHJpZXMgdG8gcHV0IGEganMgZnVuY3Rpb24gaW50byBhIGdldFNjaGVtYSByZXN1bHQgaW4gYSBkeW5hbWljIHNjaGVtYSwgaXQncyBub3QgZ29pbmcgdG8gd29yay5cbiAqIFRoaXMgbWV0aG9kIGlzIHRvIGRldGVjdCB0aGlzIHByb2FjdGl2ZWx5IGFuZCBnaXZlIGEgY2xlYXIsIHVzZXItdmlzaWJsZSBlcnJvciBtZXNzYWdlLiBPdGhlcndpc2UgdGhlIGVycm9yXG4gKiB0aGV5J2QgZ2V0IHdvdWxkIGJlIGFuIGludGVybmFsIGVycm9yLCBhbmQgdGhlIHBhY2sgbWFrZXIgdG9vbHMgbG9ncyB3b3VsZCBqdXN0IG1lbnRpb24gdGhhdCBzdHJ1Y3R1cmVkIGNsb25lXG4gKiBmYWlsZWQgdG8gY29weSBhIGZ1bmN0aW9uLlxuICovXG5mdW5jdGlvbiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihkeW5hbWljU2NoZW1hLCBwYXJlbnRLZXkpIHtcbiAgICBpZiAoIWR5bmFtaWNTY2hlbWEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoQXJyYXkuaXNBcnJheShkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICBkeW5hbWljU2NoZW1hLmZvckVhY2goaXRlbSA9PiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihpdGVtKSk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBkeW5hbWljU2NoZW1hID09PSAnb2JqZWN0Jykge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICAgICAgdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24oZHluYW1pY1NjaGVtYVtrZXldLCBrZXkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZHluYW1pY1NjaGVtYSA9PT0gJ2Z1bmN0aW9uJyAmJiBwYXJlbnRLZXkgPT09ICdvcHRpb25zJykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N5bmMgdGFibGVzIHdpdGggZHluYW1pYyBzY2hlbWFzIG11c3QgdXNlIFwib3B0aW9uczogT3B0aW9uc1R5cGUuRHluYW1pY1wiIGluc3RlYWQgb2YgXCJvcHRpb25zOiAoKSA9PiB7Li4ufScpO1xuICAgIH1cbn1cbmV4cG9ydHMudGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24gPSB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbjtcbiIsICJ2YXIgY2xvbmUgPSAoZnVuY3Rpb24oKSB7XG4ndXNlIHN0cmljdCc7XG5cbmZ1bmN0aW9uIF9pbnN0YW5jZW9mKG9iaiwgdHlwZSkge1xuICByZXR1cm4gdHlwZSAhPSBudWxsICYmIG9iaiBpbnN0YW5jZW9mIHR5cGU7XG59XG5cbnZhciBuYXRpdmVNYXA7XG50cnkge1xuICBuYXRpdmVNYXAgPSBNYXA7XG59IGNhdGNoKF8pIHtcbiAgLy8gbWF5YmUgYSByZWZlcmVuY2UgZXJyb3IgYmVjYXVzZSBubyBgTWFwYC4gR2l2ZSBpdCBhIGR1bW15IHZhbHVlIHRoYXQgbm9cbiAgLy8gdmFsdWUgd2lsbCBldmVyIGJlIGFuIGluc3RhbmNlb2YuXG4gIG5hdGl2ZU1hcCA9IGZ1bmN0aW9uKCkge307XG59XG5cbnZhciBuYXRpdmVTZXQ7XG50cnkge1xuICBuYXRpdmVTZXQgPSBTZXQ7XG59IGNhdGNoKF8pIHtcbiAgbmF0aXZlU2V0ID0gZnVuY3Rpb24oKSB7fTtcbn1cblxudmFyIG5hdGl2ZVByb21pc2U7XG50cnkge1xuICBuYXRpdmVQcm9taXNlID0gUHJvbWlzZTtcbn0gY2F0Y2goXykge1xuICBuYXRpdmVQcm9taXNlID0gZnVuY3Rpb24oKSB7fTtcbn1cblxuLyoqXG4gKiBDbG9uZXMgKGNvcGllcykgYW4gT2JqZWN0IHVzaW5nIGRlZXAgY29weWluZy5cbiAqXG4gKiBUaGlzIGZ1bmN0aW9uIHN1cHBvcnRzIGNpcmN1bGFyIHJlZmVyZW5jZXMgYnkgZGVmYXVsdCwgYnV0IGlmIHlvdSBhcmUgY2VydGFpblxuICogdGhlcmUgYXJlIG5vIGNpcmN1bGFyIHJlZmVyZW5jZXMgaW4geW91ciBvYmplY3QsIHlvdSBjYW4gc2F2ZSBzb21lIENQVSB0aW1lXG4gKiBieSBjYWxsaW5nIGNsb25lKG9iaiwgZmFsc2UpLlxuICpcbiAqIENhdXRpb246IGlmIGBjaXJjdWxhcmAgaXMgZmFsc2UgYW5kIGBwYXJlbnRgIGNvbnRhaW5zIGNpcmN1bGFyIHJlZmVyZW5jZXMsXG4gKiB5b3VyIHByb2dyYW0gbWF5IGVudGVyIGFuIGluZmluaXRlIGxvb3AgYW5kIGNyYXNoLlxuICpcbiAqIEBwYXJhbSBgcGFyZW50YCAtIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkXG4gKiBAcGFyYW0gYGNpcmN1bGFyYCAtIHNldCB0byB0cnVlIGlmIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkIG1heSBjb250YWluXG4gKiAgICBjaXJjdWxhciByZWZlcmVuY2VzLiAob3B0aW9uYWwgLSB0cnVlIGJ5IGRlZmF1bHQpXG4gKiBAcGFyYW0gYGRlcHRoYCAtIHNldCB0byBhIG51bWJlciBpZiB0aGUgb2JqZWN0IGlzIG9ubHkgdG8gYmUgY2xvbmVkIHRvXG4gKiAgICBhIHBhcnRpY3VsYXIgZGVwdGguIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIEluZmluaXR5KVxuICogQHBhcmFtIGBwcm90b3R5cGVgIC0gc2V0cyB0aGUgcHJvdG90eXBlIHRvIGJlIHVzZWQgd2hlbiBjbG9uaW5nIGFuIG9iamVjdC5cbiAqICAgIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIHBhcmVudCBwcm90b3R5cGUpLlxuICogQHBhcmFtIGBpbmNsdWRlTm9uRW51bWVyYWJsZWAgLSBzZXQgdG8gdHJ1ZSBpZiB0aGUgbm9uLWVudW1lcmFibGUgcHJvcGVydGllc1xuICogICAgc2hvdWxkIGJlIGNsb25lZCBhcyB3ZWxsLiBOb24tZW51bWVyYWJsZSBwcm9wZXJ0aWVzIG9uIHRoZSBwcm90b3R5cGVcbiAqICAgIGNoYWluIHdpbGwgYmUgaWdub3JlZC4gKG9wdGlvbmFsIC0gZmFsc2UgYnkgZGVmYXVsdClcbiovXG5mdW5jdGlvbiBjbG9uZShwYXJlbnQsIGNpcmN1bGFyLCBkZXB0aCwgcHJvdG90eXBlLCBpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICBpZiAodHlwZW9mIGNpcmN1bGFyID09PSAnb2JqZWN0Jykge1xuICAgIGRlcHRoID0gY2lyY3VsYXIuZGVwdGg7XG4gICAgcHJvdG90eXBlID0gY2lyY3VsYXIucHJvdG90eXBlO1xuICAgIGluY2x1ZGVOb25FbnVtZXJhYmxlID0gY2lyY3VsYXIuaW5jbHVkZU5vbkVudW1lcmFibGU7XG4gICAgY2lyY3VsYXIgPSBjaXJjdWxhci5jaXJjdWxhcjtcbiAgfVxuICAvLyBtYWludGFpbiB0d28gYXJyYXlzIGZvciBjaXJjdWxhciByZWZlcmVuY2VzLCB3aGVyZSBjb3JyZXNwb25kaW5nIHBhcmVudHNcbiAgLy8gYW5kIGNoaWxkcmVuIGhhdmUgdGhlIHNhbWUgaW5kZXhcbiAgdmFyIGFsbFBhcmVudHMgPSBbXTtcbiAgdmFyIGFsbENoaWxkcmVuID0gW107XG5cbiAgdmFyIHVzZUJ1ZmZlciA9IHR5cGVvZiBCdWZmZXIgIT0gJ3VuZGVmaW5lZCc7XG5cbiAgaWYgKHR5cGVvZiBjaXJjdWxhciA9PSAndW5kZWZpbmVkJylcbiAgICBjaXJjdWxhciA9IHRydWU7XG5cbiAgaWYgKHR5cGVvZiBkZXB0aCA9PSAndW5kZWZpbmVkJylcbiAgICBkZXB0aCA9IEluZmluaXR5O1xuXG4gIC8vIHJlY3Vyc2UgdGhpcyBmdW5jdGlvbiBzbyB3ZSBkb24ndCByZXNldCBhbGxQYXJlbnRzIGFuZCBhbGxDaGlsZHJlblxuICBmdW5jdGlvbiBfY2xvbmUocGFyZW50LCBkZXB0aCkge1xuICAgIC8vIGNsb25pbmcgbnVsbCBhbHdheXMgcmV0dXJucyBudWxsXG4gICAgaWYgKHBhcmVudCA9PT0gbnVsbClcbiAgICAgIHJldHVybiBudWxsO1xuXG4gICAgaWYgKGRlcHRoID09PSAwKVxuICAgICAgcmV0dXJuIHBhcmVudDtcblxuICAgIHZhciBjaGlsZDtcbiAgICB2YXIgcHJvdG87XG4gICAgaWYgKHR5cGVvZiBwYXJlbnQgIT0gJ29iamVjdCcpIHtcbiAgICAgIHJldHVybiBwYXJlbnQ7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlTWFwKCk7XG4gICAgfSBlbHNlIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZVNldCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IG5hdGl2ZVNldCgpO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVQcm9taXNlKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgIHBhcmVudC50aGVuKGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICAgICAgcmVzb2x2ZShfY2xvbmUodmFsdWUsIGRlcHRoIC0gMSkpO1xuICAgICAgICB9LCBmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgICByZWplY3QoX2Nsb25lKGVyciwgZGVwdGggLSAxKSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChjbG9uZS5fX2lzQXJyYXkocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBbXTtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNSZWdFeHAocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBuZXcgUmVnRXhwKHBhcmVudC5zb3VyY2UsIF9fZ2V0UmVnRXhwRmxhZ3MocGFyZW50KSk7XG4gICAgICBpZiAocGFyZW50Lmxhc3RJbmRleCkgY2hpbGQubGFzdEluZGV4ID0gcGFyZW50Lmxhc3RJbmRleDtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNEYXRlKHBhcmVudCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IERhdGUocGFyZW50LmdldFRpbWUoKSk7XG4gICAgfSBlbHNlIGlmICh1c2VCdWZmZXIgJiYgQnVmZmVyLmlzQnVmZmVyKHBhcmVudCkpIHtcbiAgICAgIGlmIChCdWZmZXIuYWxsb2NVbnNhZmUpIHtcbiAgICAgICAgLy8gTm9kZS5qcyA+PSA0LjUuMFxuICAgICAgICBjaGlsZCA9IEJ1ZmZlci5hbGxvY1Vuc2FmZShwYXJlbnQubGVuZ3RoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE9sZGVyIE5vZGUuanMgdmVyc2lvbnNcbiAgICAgICAgY2hpbGQgPSBuZXcgQnVmZmVyKHBhcmVudC5sZW5ndGgpO1xuICAgICAgfVxuICAgICAgcGFyZW50LmNvcHkoY2hpbGQpO1xuICAgICAgcmV0dXJuIGNoaWxkO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBFcnJvcikpIHtcbiAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwYXJlbnQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodHlwZW9mIHByb3RvdHlwZSA9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBwcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihwYXJlbnQpO1xuICAgICAgICBjaGlsZCA9IE9iamVjdC5jcmVhdGUocHJvdG8pO1xuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwcm90b3R5cGUpO1xuICAgICAgICBwcm90byA9IHByb3RvdHlwZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoY2lyY3VsYXIpIHtcbiAgICAgIHZhciBpbmRleCA9IGFsbFBhcmVudHMuaW5kZXhPZihwYXJlbnQpO1xuXG4gICAgICBpZiAoaW5kZXggIT0gLTEpIHtcbiAgICAgICAgcmV0dXJuIGFsbENoaWxkcmVuW2luZGV4XTtcbiAgICAgIH1cbiAgICAgIGFsbFBhcmVudHMucHVzaChwYXJlbnQpO1xuICAgICAgYWxsQ2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgcGFyZW50LmZvckVhY2goZnVuY3Rpb24odmFsdWUsIGtleSkge1xuICAgICAgICB2YXIga2V5Q2hpbGQgPSBfY2xvbmUoa2V5LCBkZXB0aCAtIDEpO1xuICAgICAgICB2YXIgdmFsdWVDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuc2V0KGtleUNoaWxkLCB2YWx1ZUNoaWxkKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVTZXQpKSB7XG4gICAgICBwYXJlbnQuZm9yRWFjaChmdW5jdGlvbih2YWx1ZSkge1xuICAgICAgICB2YXIgZW50cnlDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuYWRkKGVudHJ5Q2hpbGQpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZm9yICh2YXIgaSBpbiBwYXJlbnQpIHtcbiAgICAgIHZhciBhdHRycztcbiAgICAgIGlmIChwcm90bykge1xuICAgICAgICBhdHRycyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIGkpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYXR0cnMgJiYgYXR0cnMuc2V0ID09IG51bGwpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjaGlsZFtpXSA9IF9jbG9uZShwYXJlbnRbaV0sIGRlcHRoIC0gMSk7XG4gICAgfVxuXG4gICAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICAgIHZhciBzeW1ib2xzID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzeW1ib2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIERvbid0IG5lZWQgdG8gd29ycnkgYWJvdXQgY2xvbmluZyBhIHN5bWJvbCBiZWNhdXNlIGl0IGlzIGEgcHJpbWl0aXZlLFxuICAgICAgICAvLyBsaWtlIGEgbnVtYmVyIG9yIHN0cmluZy5cbiAgICAgICAgdmFyIHN5bWJvbCA9IHN5bWJvbHNbaV07XG4gICAgICAgIHZhciBkZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihwYXJlbnQsIHN5bWJvbCk7XG4gICAgICAgIGlmIChkZXNjcmlwdG9yICYmICFkZXNjcmlwdG9yLmVudW1lcmFibGUgJiYgIWluY2x1ZGVOb25FbnVtZXJhYmxlKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY2hpbGRbc3ltYm9sXSA9IF9jbG9uZShwYXJlbnRbc3ltYm9sXSwgZGVwdGggLSAxKTtcbiAgICAgICAgaWYgKCFkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHN5bWJvbCwge1xuICAgICAgICAgICAgZW51bWVyYWJsZTogZmFsc2VcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICAgICAgdmFyIGFsbFByb3BlcnR5TmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhbGxQcm9wZXJ0eU5hbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBwcm9wZXJ0eU5hbWUgPSBhbGxQcm9wZXJ0eU5hbWVzW2ldO1xuICAgICAgICB2YXIgZGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBwcm9wZXJ0eU5hbWUpO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciAmJiBkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjaGlsZFtwcm9wZXJ0eU5hbWVdID0gX2Nsb25lKHBhcmVudFtwcm9wZXJ0eU5hbWVdLCBkZXB0aCAtIDEpO1xuICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHByb3BlcnR5TmFtZSwge1xuICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBjaGlsZDtcbiAgfVxuXG4gIHJldHVybiBfY2xvbmUocGFyZW50LCBkZXB0aCk7XG59XG5cbi8qKlxuICogU2ltcGxlIGZsYXQgY2xvbmUgdXNpbmcgcHJvdG90eXBlLCBhY2NlcHRzIG9ubHkgb2JqZWN0cywgdXNlZnVsbCBmb3IgcHJvcGVydHlcbiAqIG92ZXJyaWRlIG9uIEZMQVQgY29uZmlndXJhdGlvbiBvYmplY3QgKG5vIG5lc3RlZCBwcm9wcykuXG4gKlxuICogVVNFIFdJVEggQ0FVVElPTiEgVGhpcyBtYXkgbm90IGJlaGF2ZSBhcyB5b3Ugd2lzaCBpZiB5b3UgZG8gbm90IGtub3cgaG93IHRoaXNcbiAqIHdvcmtzLlxuICovXG5jbG9uZS5jbG9uZVByb3RvdHlwZSA9IGZ1bmN0aW9uIGNsb25lUHJvdG90eXBlKHBhcmVudCkge1xuICBpZiAocGFyZW50ID09PSBudWxsKVxuICAgIHJldHVybiBudWxsO1xuXG4gIHZhciBjID0gZnVuY3Rpb24gKCkge307XG4gIGMucHJvdG90eXBlID0gcGFyZW50O1xuICByZXR1cm4gbmV3IGMoKTtcbn07XG5cbi8vIHByaXZhdGUgdXRpbGl0eSBmdW5jdGlvbnNcblxuZnVuY3Rpb24gX19vYmpUb1N0cihvKSB7XG4gIHJldHVybiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwobyk7XG59XG5jbG9uZS5fX29ialRvU3RyID0gX19vYmpUb1N0cjtcblxuZnVuY3Rpb24gX19pc0RhdGUobykge1xuICByZXR1cm4gdHlwZW9mIG8gPT09ICdvYmplY3QnICYmIF9fb2JqVG9TdHIobykgPT09ICdbb2JqZWN0IERhdGVdJztcbn1cbmNsb25lLl9faXNEYXRlID0gX19pc0RhdGU7XG5cbmZ1bmN0aW9uIF9faXNBcnJheShvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgQXJyYXldJztcbn1cbmNsb25lLl9faXNBcnJheSA9IF9faXNBcnJheTtcblxuZnVuY3Rpb24gX19pc1JlZ0V4cChvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgUmVnRXhwXSc7XG59XG5jbG9uZS5fX2lzUmVnRXhwID0gX19pc1JlZ0V4cDtcblxuZnVuY3Rpb24gX19nZXRSZWdFeHBGbGFncyhyZSkge1xuICB2YXIgZmxhZ3MgPSAnJztcbiAgaWYgKHJlLmdsb2JhbCkgZmxhZ3MgKz0gJ2cnO1xuICBpZiAocmUuaWdub3JlQ2FzZSkgZmxhZ3MgKz0gJ2knO1xuICBpZiAocmUubXVsdGlsaW5lKSBmbGFncyArPSAnbSc7XG4gIHJldHVybiBmbGFncztcbn1cbmNsb25lLl9fZ2V0UmVnRXhwRmxhZ3MgPSBfX2dldFJlZ0V4cEZsYWdzO1xuXG5yZXR1cm4gY2xvbmU7XG59KSgpO1xuXG5pZiAodHlwZW9mIG1vZHVsZSA9PT0gJ29iamVjdCcgJiYgbW9kdWxlLmV4cG9ydHMpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBjbG9uZTtcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZXZhbCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBFdmFsRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9yYW5nZScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBSYW5nZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmVmJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFJlZmVyZW5jZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vc3ludGF4Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFN5bnRheEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vdHlwZScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBUeXBlRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi91cmknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gVVJJRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiBlc2xpbnQgY29tcGxleGl0eTogWzIsIDE4XSwgbWF4LXN0YXRlbWVudHM6IFsyLCAzM10gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaGFzU3ltYm9scygpIHtcblx0aWYgKHR5cGVvZiBTeW1ib2wgIT09ICdmdW5jdGlvbicgfHwgdHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2YgU3ltYm9sLml0ZXJhdG9yID09PSAnc3ltYm9sJykgeyByZXR1cm4gdHJ1ZTsgfVxuXG5cdHZhciBvYmogPSB7fTtcblx0dmFyIHN5bSA9IFN5bWJvbCgndGVzdCcpO1xuXHR2YXIgc3ltT2JqID0gT2JqZWN0KHN5bSk7XG5cdGlmICh0eXBlb2Ygc3ltID09PSAnc3RyaW5nJykgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAoT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN5bSkgIT09ICdbb2JqZWN0IFN5bWJvbF0nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAoT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN5bU9iaikgIT09ICdbb2JqZWN0IFN5bWJvbF0nKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdC8vIHRlbXAgZGlzYWJsZWQgcGVyIGh0dHBzOi8vZ2l0aHViLmNvbS9samhhcmIvb2JqZWN0LmFzc2lnbi9pc3N1ZXMvMTdcblx0Ly8gaWYgKHN5bSBpbnN0YW5jZW9mIFN5bWJvbCkgeyByZXR1cm4gZmFsc2U7IH1cblx0Ly8gdGVtcCBkaXNhYmxlZCBwZXIgaHR0cHM6Ly9naXRodWIuY29tL1dlYlJlZmxlY3Rpb24vZ2V0LW93bi1wcm9wZXJ0eS1zeW1ib2xzL2lzc3Vlcy80XG5cdC8vIGlmICghKHN5bU9iaiBpbnN0YW5jZW9mIFN5bWJvbCkpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0Ly8gaWYgKHR5cGVvZiBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHQvLyBpZiAoU3RyaW5nKHN5bSkgIT09IFN5bWJvbC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzeW0pKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHZhciBzeW1WYWwgPSA0Mjtcblx0b2JqW3N5bV0gPSBzeW1WYWw7XG5cdGZvciAoc3ltIGluIG9iaikgeyByZXR1cm4gZmFsc2U7IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tdW5yZWFjaGFibGUtbG9vcFxuXHRpZiAodHlwZW9mIE9iamVjdC5rZXlzID09PSAnZnVuY3Rpb24nICYmIE9iamVjdC5rZXlzKG9iaikubGVuZ3RoICE9PSAwKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICh0eXBlb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMgPT09ICdmdW5jdGlvbicgJiYgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMob2JqKS5sZW5ndGggIT09IDApIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0dmFyIHN5bXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKG9iaik7XG5cdGlmIChzeW1zLmxlbmd0aCAhPT0gMSB8fCBzeW1zWzBdICE9PSBzeW0pIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0aWYgKCFPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlLmNhbGwob2JqLCBzeW0pKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICh0eXBlb2YgT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdHZhciBkZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvYmosIHN5bSk7XG5cdFx0aWYgKGRlc2NyaXB0b3IudmFsdWUgIT09IHN5bVZhbCB8fCBkZXNjcmlwdG9yLmVudW1lcmFibGUgIT09IHRydWUpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdH1cblxuXHRyZXR1cm4gdHJ1ZTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgb3JpZ1N5bWJvbCA9IHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbDtcbnZhciBoYXNTeW1ib2xTaGFtID0gcmVxdWlyZSgnLi9zaGFtcycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc05hdGl2ZVN5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKHR5cGVvZiBTeW1ib2wgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCgnZm9vJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbCgnYmFyJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHJldHVybiBoYXNTeW1ib2xTaGFtKCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHRlc3QgPSB7XG5cdF9fcHJvdG9fXzogbnVsbCxcblx0Zm9vOiB7fVxufTtcblxudmFyICRPYmplY3QgPSBPYmplY3Q7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc1Byb3RvKCkge1xuXHQvLyBAdHMtZXhwZWN0LWVycm9yOiBUUyBlcnJvcnMgb24gYW4gaW5oZXJpdGVkIHByb3BlcnR5IGZvciBzb21lIHJlYXNvblxuXHRyZXR1cm4geyBfX3Byb3RvX186IHRlc3QgfS5mb28gPT09IHRlc3QuZm9vXG5cdFx0JiYgISh0ZXN0IGluc3RhbmNlb2YgJE9iamVjdCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyogZXNsaW50IG5vLWludmFsaWQtdGhpczogMSAqL1xuXG52YXIgRVJST1JfTUVTU0FHRSA9ICdGdW5jdGlvbi5wcm90b3R5cGUuYmluZCBjYWxsZWQgb24gaW5jb21wYXRpYmxlICc7XG52YXIgdG9TdHIgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIG1heCA9IE1hdGgubWF4O1xudmFyIGZ1bmNUeXBlID0gJ1tvYmplY3QgRnVuY3Rpb25dJztcblxudmFyIGNvbmNhdHR5ID0gZnVuY3Rpb24gY29uY2F0dHkoYSwgYikge1xuICAgIHZhciBhcnIgPSBbXTtcblxuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYS5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBhcnJbaV0gPSBhW2ldO1xuICAgIH1cbiAgICBmb3IgKHZhciBqID0gMDsgaiA8IGIubGVuZ3RoOyBqICs9IDEpIHtcbiAgICAgICAgYXJyW2ogKyBhLmxlbmd0aF0gPSBiW2pdO1xuICAgIH1cblxuICAgIHJldHVybiBhcnI7XG59O1xuXG52YXIgc2xpY3kgPSBmdW5jdGlvbiBzbGljeShhcnJMaWtlLCBvZmZzZXQpIHtcbiAgICB2YXIgYXJyID0gW107XG4gICAgZm9yICh2YXIgaSA9IG9mZnNldCB8fCAwLCBqID0gMDsgaSA8IGFyckxpa2UubGVuZ3RoOyBpICs9IDEsIGogKz0gMSkge1xuICAgICAgICBhcnJbal0gPSBhcnJMaWtlW2ldO1xuICAgIH1cbiAgICByZXR1cm4gYXJyO1xufTtcblxudmFyIGpvaW55ID0gZnVuY3Rpb24gKGFyciwgam9pbmVyKSB7XG4gICAgdmFyIHN0ciA9ICcnO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXJyLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIHN0ciArPSBhcnJbaV07XG4gICAgICAgIGlmIChpICsgMSA8IGFyci5sZW5ndGgpIHtcbiAgICAgICAgICAgIHN0ciArPSBqb2luZXI7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHN0cjtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gYmluZCh0aGF0KSB7XG4gICAgdmFyIHRhcmdldCA9IHRoaXM7XG4gICAgaWYgKHR5cGVvZiB0YXJnZXQgIT09ICdmdW5jdGlvbicgfHwgdG9TdHIuYXBwbHkodGFyZ2V0KSAhPT0gZnVuY1R5cGUpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihFUlJPUl9NRVNTQUdFICsgdGFyZ2V0KTtcbiAgICB9XG4gICAgdmFyIGFyZ3MgPSBzbGljeShhcmd1bWVudHMsIDEpO1xuXG4gICAgdmFyIGJvdW5kO1xuICAgIHZhciBiaW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGlmICh0aGlzIGluc3RhbmNlb2YgYm91bmQpIHtcbiAgICAgICAgICAgIHZhciByZXN1bHQgPSB0YXJnZXQuYXBwbHkoXG4gICAgICAgICAgICAgICAgdGhpcyxcbiAgICAgICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKE9iamVjdChyZXN1bHQpID09PSByZXN1bHQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRhcmdldC5hcHBseShcbiAgICAgICAgICAgIHRoYXQsXG4gICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICk7XG5cbiAgICB9O1xuXG4gICAgdmFyIGJvdW5kTGVuZ3RoID0gbWF4KDAsIHRhcmdldC5sZW5ndGggLSBhcmdzLmxlbmd0aCk7XG4gICAgdmFyIGJvdW5kQXJncyA9IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYm91bmRMZW5ndGg7IGkrKykge1xuICAgICAgICBib3VuZEFyZ3NbaV0gPSAnJCcgKyBpO1xuICAgIH1cblxuICAgIGJvdW5kID0gRnVuY3Rpb24oJ2JpbmRlcicsICdyZXR1cm4gZnVuY3Rpb24gKCcgKyBqb2lueShib3VuZEFyZ3MsICcsJykgKyAnKXsgcmV0dXJuIGJpbmRlci5hcHBseSh0aGlzLGFyZ3VtZW50cyk7IH0nKShiaW5kZXIpO1xuXG4gICAgaWYgKHRhcmdldC5wcm90b3R5cGUpIHtcbiAgICAgICAgdmFyIEVtcHR5ID0gZnVuY3Rpb24gRW1wdHkoKSB7fTtcbiAgICAgICAgRW1wdHkucHJvdG90eXBlID0gdGFyZ2V0LnByb3RvdHlwZTtcbiAgICAgICAgYm91bmQucHJvdG90eXBlID0gbmV3IEVtcHR5KCk7XG4gICAgICAgIEVtcHR5LnByb3RvdHlwZSA9IG51bGw7XG4gICAgfVxuXG4gICAgcmV0dXJuIGJvdW5kO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBpbXBsZW1lbnRhdGlvbiA9IHJlcXVpcmUoJy4vaW1wbGVtZW50YXRpb24nKTtcblxubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuYmluZCB8fCBpbXBsZW1lbnRhdGlvbjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBjYWxsID0gRnVuY3Rpb24ucHJvdG90eXBlLmNhbGw7XG52YXIgJGhhc093biA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gYmluZC5jYWxsKGNhbGwsICRoYXNPd24pO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHVuZGVmaW5lZDtcblxudmFyICRFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycycpO1xudmFyICRFdmFsRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvZXZhbCcpO1xudmFyICRSYW5nZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JhbmdlJyk7XG52YXIgJFJlZmVyZW5jZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JlZicpO1xudmFyICRTeW50YXhFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9zeW50YXgnKTtcbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkVVJJRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdXJpJyk7XG5cbnZhciAkRnVuY3Rpb24gPSBGdW5jdGlvbjtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG52YXIgZ2V0RXZhbGxlZENvbnN0cnVjdG9yID0gZnVuY3Rpb24gKGV4cHJlc3Npb25TeW50YXgpIHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gJEZ1bmN0aW9uKCdcInVzZSBzdHJpY3RcIjsgcmV0dXJuICgnICsgZXhwcmVzc2lvblN5bnRheCArICcpLmNvbnN0cnVjdG9yOycpKCk7XG5cdH0gY2F0Y2ggKGUpIHt9XG59O1xuXG52YXIgJGdPUEQgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yO1xuaWYgKCRnT1BEKSB7XG5cdHRyeSB7XG5cdFx0JGdPUEQoe30sICcnKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdCRnT1BEID0gbnVsbDsgLy8gdGhpcyBpcyBJRSA4LCB3aGljaCBoYXMgYSBicm9rZW4gZ09QRFxuXHR9XG59XG5cbnZhciB0aHJvd1R5cGVFcnJvciA9IGZ1bmN0aW9uICgpIHtcblx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoKTtcbn07XG52YXIgVGhyb3dUeXBlRXJyb3IgPSAkZ09QRFxuXHQ/IChmdW5jdGlvbiAoKSB7XG5cdFx0dHJ5IHtcblx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnMsIG5vLWNhbGxlciwgbm8tcmVzdHJpY3RlZC1wcm9wZXJ0aWVzXG5cdFx0XHRhcmd1bWVudHMuY2FsbGVlOyAvLyBJRSA4IGRvZXMgbm90IHRocm93IGhlcmVcblx0XHRcdHJldHVybiB0aHJvd1R5cGVFcnJvcjtcblx0XHR9IGNhdGNoIChjYWxsZWVUaHJvd3MpIHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdC8vIElFIDggdGhyb3dzIG9uIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoYXJndW1lbnRzLCAnJylcblx0XHRcdFx0cmV0dXJuICRnT1BEKGFyZ3VtZW50cywgJ2NhbGxlZScpLmdldDtcblx0XHRcdH0gY2F0Y2ggKGdPUER0aHJvd3MpIHtcblx0XHRcdFx0cmV0dXJuIHRocm93VHlwZUVycm9yO1xuXHRcdFx0fVxuXHRcdH1cblx0fSgpKVxuXHQ6IHRocm93VHlwZUVycm9yO1xuXG52YXIgaGFzU3ltYm9scyA9IHJlcXVpcmUoJ2hhcy1zeW1ib2xzJykoKTtcbnZhciBoYXNQcm90byA9IHJlcXVpcmUoJ2hhcy1wcm90bycpKCk7XG5cbnZhciBnZXRQcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZiB8fCAoXG5cdGhhc1Byb3RvXG5cdFx0PyBmdW5jdGlvbiAoeCkgeyByZXR1cm4geC5fX3Byb3RvX187IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wcm90b1xuXHRcdDogbnVsbFxuKTtcblxudmFyIG5lZWRzRXZhbCA9IHt9O1xuXG52YXIgVHlwZWRBcnJheSA9IHR5cGVvZiBVaW50OEFycmF5ID09PSAndW5kZWZpbmVkJyB8fCAhZ2V0UHJvdG8gPyB1bmRlZmluZWQgOiBnZXRQcm90byhVaW50OEFycmF5KTtcblxudmFyIElOVFJJTlNJQ1MgPSB7XG5cdF9fcHJvdG9fXzogbnVsbCxcblx0JyVBZ2dyZWdhdGVFcnJvciUnOiB0eXBlb2YgQWdncmVnYXRlRXJyb3IgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQWdncmVnYXRlRXJyb3IsXG5cdCclQXJyYXklJzogQXJyYXksXG5cdCclQXJyYXlCdWZmZXIlJzogdHlwZW9mIEFycmF5QnVmZmVyID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEFycmF5QnVmZmVyLFxuXHQnJUFycmF5SXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKFtdW1N5bWJvbC5pdGVyYXRvcl0oKSkgOiB1bmRlZmluZWQsXG5cdCclQXN5bmNGcm9tU3luY0l0ZXJhdG9yUHJvdG90eXBlJSc6IHVuZGVmaW5lZCxcblx0JyVBc3luY0Z1bmN0aW9uJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0dlbmVyYXRvciUnOiBuZWVkc0V2YWwsXG5cdCclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnOiBuZWVkc0V2YWwsXG5cdCclQXN5bmNJdGVyYXRvclByb3RvdHlwZSUnOiBuZWVkc0V2YWwsXG5cdCclQXRvbWljcyUnOiB0eXBlb2YgQXRvbWljcyA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBBdG9taWNzLFxuXHQnJUJpZ0ludCUnOiB0eXBlb2YgQmlnSW50ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ0ludCxcblx0JyVCaWdJbnQ2NEFycmF5JSc6IHR5cGVvZiBCaWdJbnQ2NEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ0ludDY0QXJyYXksXG5cdCclQmlnVWludDY0QXJyYXklJzogdHlwZW9mIEJpZ1VpbnQ2NEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ1VpbnQ2NEFycmF5LFxuXHQnJUJvb2xlYW4lJzogQm9vbGVhbixcblx0JyVEYXRhVmlldyUnOiB0eXBlb2YgRGF0YVZpZXcgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRGF0YVZpZXcsXG5cdCclRGF0ZSUnOiBEYXRlLFxuXHQnJWRlY29kZVVSSSUnOiBkZWNvZGVVUkksXG5cdCclZGVjb2RlVVJJQ29tcG9uZW50JSc6IGRlY29kZVVSSUNvbXBvbmVudCxcblx0JyVlbmNvZGVVUkklJzogZW5jb2RlVVJJLFxuXHQnJWVuY29kZVVSSUNvbXBvbmVudCUnOiBlbmNvZGVVUklDb21wb25lbnQsXG5cdCclRXJyb3IlJzogJEVycm9yLFxuXHQnJWV2YWwlJzogZXZhbCwgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1ldmFsXG5cdCclRXZhbEVycm9yJSc6ICRFdmFsRXJyb3IsXG5cdCclRmxvYXQzMkFycmF5JSc6IHR5cGVvZiBGbG9hdDMyQXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRmxvYXQzMkFycmF5LFxuXHQnJUZsb2F0NjRBcnJheSUnOiB0eXBlb2YgRmxvYXQ2NEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEZsb2F0NjRBcnJheSxcblx0JyVGaW5hbGl6YXRpb25SZWdpc3RyeSUnOiB0eXBlb2YgRmluYWxpemF0aW9uUmVnaXN0cnkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRmluYWxpemF0aW9uUmVnaXN0cnksXG5cdCclRnVuY3Rpb24lJzogJEZ1bmN0aW9uLFxuXHQnJUdlbmVyYXRvckZ1bmN0aW9uJSc6IG5lZWRzRXZhbCxcblx0JyVJbnQ4QXJyYXklJzogdHlwZW9mIEludDhBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBJbnQ4QXJyYXksXG5cdCclSW50MTZBcnJheSUnOiB0eXBlb2YgSW50MTZBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBJbnQxNkFycmF5LFxuXHQnJUludDMyQXJyYXklJzogdHlwZW9mIEludDMyQXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogSW50MzJBcnJheSxcblx0JyVpc0Zpbml0ZSUnOiBpc0Zpbml0ZSxcblx0JyVpc05hTiUnOiBpc05hTixcblx0JyVJdGVyYXRvclByb3RvdHlwZSUnOiBoYXNTeW1ib2xzICYmIGdldFByb3RvID8gZ2V0UHJvdG8oZ2V0UHJvdG8oW11bU3ltYm9sLml0ZXJhdG9yXSgpKSkgOiB1bmRlZmluZWQsXG5cdCclSlNPTiUnOiB0eXBlb2YgSlNPTiA9PT0gJ29iamVjdCcgPyBKU09OIDogdW5kZWZpbmVkLFxuXHQnJU1hcCUnOiB0eXBlb2YgTWFwID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IE1hcCxcblx0JyVNYXBJdGVyYXRvclByb3RvdHlwZSUnOiB0eXBlb2YgTWFwID09PSAndW5kZWZpbmVkJyB8fCAhaGFzU3ltYm9scyB8fCAhZ2V0UHJvdG8gPyB1bmRlZmluZWQgOiBnZXRQcm90byhuZXcgTWFwKClbU3ltYm9sLml0ZXJhdG9yXSgpKSxcblx0JyVNYXRoJSc6IE1hdGgsXG5cdCclTnVtYmVyJSc6IE51bWJlcixcblx0JyVPYmplY3QlJzogT2JqZWN0LFxuXHQnJXBhcnNlRmxvYXQlJzogcGFyc2VGbG9hdCxcblx0JyVwYXJzZUludCUnOiBwYXJzZUludCxcblx0JyVQcm9taXNlJSc6IHR5cGVvZiBQcm9taXNlID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFByb21pc2UsXG5cdCclUHJveHklJzogdHlwZW9mIFByb3h5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFByb3h5LFxuXHQnJVJhbmdlRXJyb3IlJzogJFJhbmdlRXJyb3IsXG5cdCclUmVmZXJlbmNlRXJyb3IlJzogJFJlZmVyZW5jZUVycm9yLFxuXHQnJVJlZmxlY3QlJzogdHlwZW9mIFJlZmxlY3QgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogUmVmbGVjdCxcblx0JyVSZWdFeHAlJzogUmVnRXhwLFxuXHQnJVNldCUnOiB0eXBlb2YgU2V0ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFNldCxcblx0JyVTZXRJdGVyYXRvclByb3RvdHlwZSUnOiB0eXBlb2YgU2V0ID09PSAndW5kZWZpbmVkJyB8fCAhaGFzU3ltYm9scyB8fCAhZ2V0UHJvdG8gPyB1bmRlZmluZWQgOiBnZXRQcm90byhuZXcgU2V0KClbU3ltYm9sLml0ZXJhdG9yXSgpKSxcblx0JyVTaGFyZWRBcnJheUJ1ZmZlciUnOiB0eXBlb2YgU2hhcmVkQXJyYXlCdWZmZXIgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogU2hhcmVkQXJyYXlCdWZmZXIsXG5cdCclU3RyaW5nJSc6IFN0cmluZyxcblx0JyVTdHJpbmdJdGVyYXRvclByb3RvdHlwZSUnOiBoYXNTeW1ib2xzICYmIGdldFByb3RvID8gZ2V0UHJvdG8oJydbU3ltYm9sLml0ZXJhdG9yXSgpKSA6IHVuZGVmaW5lZCxcblx0JyVTeW1ib2wlJzogaGFzU3ltYm9scyA/IFN5bWJvbCA6IHVuZGVmaW5lZCxcblx0JyVTeW50YXhFcnJvciUnOiAkU3ludGF4RXJyb3IsXG5cdCclVGhyb3dUeXBlRXJyb3IlJzogVGhyb3dUeXBlRXJyb3IsXG5cdCclVHlwZWRBcnJheSUnOiBUeXBlZEFycmF5LFxuXHQnJVR5cGVFcnJvciUnOiAkVHlwZUVycm9yLFxuXHQnJVVpbnQ4QXJyYXklJzogdHlwZW9mIFVpbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDhBcnJheSxcblx0JyVVaW50OENsYW1wZWRBcnJheSUnOiB0eXBlb2YgVWludDhDbGFtcGVkQXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDhDbGFtcGVkQXJyYXksXG5cdCclVWludDE2QXJyYXklJzogdHlwZW9mIFVpbnQxNkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQxNkFycmF5LFxuXHQnJVVpbnQzMkFycmF5JSc6IHR5cGVvZiBVaW50MzJBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50MzJBcnJheSxcblx0JyVVUklFcnJvciUnOiAkVVJJRXJyb3IsXG5cdCclV2Vha01hcCUnOiB0eXBlb2YgV2Vha01hcCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBXZWFrTWFwLFxuXHQnJVdlYWtSZWYlJzogdHlwZW9mIFdlYWtSZWYgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogV2Vha1JlZixcblx0JyVXZWFrU2V0JSc6IHR5cGVvZiBXZWFrU2V0ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFdlYWtTZXRcbn07XG5cbmlmIChnZXRQcm90bykge1xuXHR0cnkge1xuXHRcdG51bGwuZXJyb3I7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tdW51c2VkLWV4cHJlc3Npb25zXG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1zaGFkb3dyZWFsbS9wdWxsLzM4NCNpc3N1ZWNvbW1lbnQtMTM2NDI2NDIyOVxuXHRcdHZhciBlcnJvclByb3RvID0gZ2V0UHJvdG8oZ2V0UHJvdG8oZSkpO1xuXHRcdElOVFJJTlNJQ1NbJyVFcnJvci5wcm90b3R5cGUlJ10gPSBlcnJvclByb3RvO1xuXHR9XG59XG5cbnZhciBkb0V2YWwgPSBmdW5jdGlvbiBkb0V2YWwobmFtZSkge1xuXHR2YXIgdmFsdWU7XG5cdGlmIChuYW1lID09PSAnJUFzeW5jRnVuY3Rpb24lJykge1xuXHRcdHZhbHVlID0gZ2V0RXZhbGxlZENvbnN0cnVjdG9yKCdhc3luYyBmdW5jdGlvbiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclR2VuZXJhdG9yRnVuY3Rpb24lJykge1xuXHRcdHZhbHVlID0gZ2V0RXZhbGxlZENvbnN0cnVjdG9yKCdmdW5jdGlvbiogKCkge30nKTtcblx0fSBlbHNlIGlmIChuYW1lID09PSAnJUFzeW5jR2VuZXJhdG9yRnVuY3Rpb24lJykge1xuXHRcdHZhbHVlID0gZ2V0RXZhbGxlZENvbnN0cnVjdG9yKCdhc3luYyBmdW5jdGlvbiogKCkge30nKTtcblx0fSBlbHNlIGlmIChuYW1lID09PSAnJUFzeW5jR2VuZXJhdG9yJScpIHtcblx0XHR2YXIgZm4gPSBkb0V2YWwoJyVBc3luY0dlbmVyYXRvckZ1bmN0aW9uJScpO1xuXHRcdGlmIChmbikge1xuXHRcdFx0dmFsdWUgPSBmbi5wcm90b3R5cGU7XG5cdFx0fVxuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNJdGVyYXRvclByb3RvdHlwZSUnKSB7XG5cdFx0dmFyIGdlbiA9IGRvRXZhbCgnJUFzeW5jR2VuZXJhdG9yJScpO1xuXHRcdGlmIChnZW4gJiYgZ2V0UHJvdG8pIHtcblx0XHRcdHZhbHVlID0gZ2V0UHJvdG8oZ2VuLnByb3RvdHlwZSk7XG5cdFx0fVxuXHR9XG5cblx0SU5UUklOU0lDU1tuYW1lXSA9IHZhbHVlO1xuXG5cdHJldHVybiB2YWx1ZTtcbn07XG5cbnZhciBMRUdBQ1lfQUxJQVNFUyA9IHtcblx0X19wcm90b19fOiBudWxsLFxuXHQnJUFycmF5QnVmZmVyUHJvdG90eXBlJSc6IFsnQXJyYXlCdWZmZXInLCAncHJvdG90eXBlJ10sXG5cdCclQXJyYXlQcm90b3R5cGUlJzogWydBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVBcnJheVByb3RvX2VudHJpZXMlJzogWydBcnJheScsICdwcm90b3R5cGUnLCAnZW50cmllcyddLFxuXHQnJUFycmF5UHJvdG9fZm9yRWFjaCUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICdmb3JFYWNoJ10sXG5cdCclQXJyYXlQcm90b19rZXlzJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ2tleXMnXSxcblx0JyVBcnJheVByb3RvX3ZhbHVlcyUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICd2YWx1ZXMnXSxcblx0JyVBc3luY0Z1bmN0aW9uUHJvdG90eXBlJSc6IFsnQXN5bmNGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVBc3luY0dlbmVyYXRvciUnOiBbJ0FzeW5jR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJ10sXG5cdCclQXN5bmNHZW5lcmF0b3JQcm90b3R5cGUlJzogWydBc3luY0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZScsICdwcm90b3R5cGUnXSxcblx0JyVCb29sZWFuUHJvdG90eXBlJSc6IFsnQm9vbGVhbicsICdwcm90b3R5cGUnXSxcblx0JyVEYXRhVmlld1Byb3RvdHlwZSUnOiBbJ0RhdGFWaWV3JywgJ3Byb3RvdHlwZSddLFxuXHQnJURhdGVQcm90b3R5cGUlJzogWydEYXRlJywgJ3Byb3RvdHlwZSddLFxuXHQnJUVycm9yUHJvdG90eXBlJSc6IFsnRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclRXZhbEVycm9yUHJvdG90eXBlJSc6IFsnRXZhbEVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJUZsb2F0MzJBcnJheVByb3RvdHlwZSUnOiBbJ0Zsb2F0MzJBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVGbG9hdDY0QXJyYXlQcm90b3R5cGUlJzogWydGbG9hdDY0QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclRnVuY3Rpb25Qcm90b3R5cGUlJzogWydGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVHZW5lcmF0b3IlJzogWydHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVHZW5lcmF0b3JQcm90b3R5cGUlJzogWydHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnLCAncHJvdG90eXBlJ10sXG5cdCclSW50OEFycmF5UHJvdG90eXBlJSc6IFsnSW50OEFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUludDE2QXJyYXlQcm90b3R5cGUlJzogWydJbnQxNkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUludDMyQXJyYXlQcm90b3R5cGUlJzogWydJbnQzMkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUpTT05QYXJzZSUnOiBbJ0pTT04nLCAncGFyc2UnXSxcblx0JyVKU09OU3RyaW5naWZ5JSc6IFsnSlNPTicsICdzdHJpbmdpZnknXSxcblx0JyVNYXBQcm90b3R5cGUlJzogWydNYXAnLCAncHJvdG90eXBlJ10sXG5cdCclTnVtYmVyUHJvdG90eXBlJSc6IFsnTnVtYmVyJywgJ3Byb3RvdHlwZSddLFxuXHQnJU9iamVjdFByb3RvdHlwZSUnOiBbJ09iamVjdCcsICdwcm90b3R5cGUnXSxcblx0JyVPYmpQcm90b190b1N0cmluZyUnOiBbJ09iamVjdCcsICdwcm90b3R5cGUnLCAndG9TdHJpbmcnXSxcblx0JyVPYmpQcm90b192YWx1ZU9mJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZScsICd2YWx1ZU9mJ10sXG5cdCclUHJvbWlzZVByb3RvdHlwZSUnOiBbJ1Byb21pc2UnLCAncHJvdG90eXBlJ10sXG5cdCclUHJvbWlzZVByb3RvX3RoZW4lJzogWydQcm9taXNlJywgJ3Byb3RvdHlwZScsICd0aGVuJ10sXG5cdCclUHJvbWlzZV9hbGwlJzogWydQcm9taXNlJywgJ2FsbCddLFxuXHQnJVByb21pc2VfcmVqZWN0JSc6IFsnUHJvbWlzZScsICdyZWplY3QnXSxcblx0JyVQcm9taXNlX3Jlc29sdmUlJzogWydQcm9taXNlJywgJ3Jlc29sdmUnXSxcblx0JyVSYW5nZUVycm9yUHJvdG90eXBlJSc6IFsnUmFuZ2VFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVSZWZlcmVuY2VFcnJvclByb3RvdHlwZSUnOiBbJ1JlZmVyZW5jZUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVJlZ0V4cFByb3RvdHlwZSUnOiBbJ1JlZ0V4cCcsICdwcm90b3R5cGUnXSxcblx0JyVTZXRQcm90b3R5cGUlJzogWydTZXQnLCAncHJvdG90eXBlJ10sXG5cdCclU2hhcmVkQXJyYXlCdWZmZXJQcm90b3R5cGUlJzogWydTaGFyZWRBcnJheUJ1ZmZlcicsICdwcm90b3R5cGUnXSxcblx0JyVTdHJpbmdQcm90b3R5cGUlJzogWydTdHJpbmcnLCAncHJvdG90eXBlJ10sXG5cdCclU3ltYm9sUHJvdG90eXBlJSc6IFsnU3ltYm9sJywgJ3Byb3RvdHlwZSddLFxuXHQnJVN5bnRheEVycm9yUHJvdG90eXBlJSc6IFsnU3ludGF4RXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclVHlwZWRBcnJheVByb3RvdHlwZSUnOiBbJ1R5cGVkQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVHlwZUVycm9yUHJvdG90eXBlJSc6IFsnVHlwZUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQ4QXJyYXlQcm90b3R5cGUlJzogWydVaW50OEFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQ4Q2xhbXBlZEFycmF5UHJvdG90eXBlJSc6IFsnVWludDhDbGFtcGVkQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVWludDE2QXJyYXlQcm90b3R5cGUlJzogWydVaW50MTZBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVaW50MzJBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQzMkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVSSUVycm9yUHJvdG90eXBlJSc6IFsnVVJJRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclV2Vha01hcFByb3RvdHlwZSUnOiBbJ1dlYWtNYXAnLCAncHJvdG90eXBlJ10sXG5cdCclV2Vha1NldFByb3RvdHlwZSUnOiBbJ1dlYWtTZXQnLCAncHJvdG90eXBlJ11cbn07XG5cbnZhciBiaW5kID0gcmVxdWlyZSgnZnVuY3Rpb24tYmluZCcpO1xudmFyIGhhc093biA9IHJlcXVpcmUoJ2hhc293bicpO1xudmFyICRjb25jYXQgPSBiaW5kLmNhbGwoRnVuY3Rpb24uY2FsbCwgQXJyYXkucHJvdG90eXBlLmNvbmNhdCk7XG52YXIgJHNwbGljZUFwcGx5ID0gYmluZC5jYWxsKEZ1bmN0aW9uLmFwcGx5LCBBcnJheS5wcm90b3R5cGUuc3BsaWNlKTtcbnZhciAkcmVwbGFjZSA9IGJpbmQuY2FsbChGdW5jdGlvbi5jYWxsLCBTdHJpbmcucHJvdG90eXBlLnJlcGxhY2UpO1xudmFyICRzdHJTbGljZSA9IGJpbmQuY2FsbChGdW5jdGlvbi5jYWxsLCBTdHJpbmcucHJvdG90eXBlLnNsaWNlKTtcbnZhciAkZXhlYyA9IGJpbmQuY2FsbChGdW5jdGlvbi5jYWxsLCBSZWdFeHAucHJvdG90eXBlLmV4ZWMpO1xuXG4vKiBhZGFwdGVkIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2xvZGFzaC9sb2Rhc2gvYmxvYi80LjE3LjE1L2Rpc3QvbG9kYXNoLmpzI0w2NzM1LUw2NzQ0ICovXG52YXIgcmVQcm9wTmFtZSA9IC9bXiUuW1xcXV0rfFxcWyg/OigtP1xcZCsoPzpcXC5cXGQrKT8pfChbXCInXSkoKD86KD8hXFwyKVteXFxcXF18XFxcXC4pKj8pXFwyKVxcXXwoPz0oPzpcXC58XFxbXFxdKSg/OlxcLnxcXFtcXF18JSQpKS9nO1xudmFyIHJlRXNjYXBlQ2hhciA9IC9cXFxcKFxcXFwpPy9nOyAvKiogVXNlZCB0byBtYXRjaCBiYWNrc2xhc2hlcyBpbiBwcm9wZXJ0eSBwYXRocy4gKi9cbnZhciBzdHJpbmdUb1BhdGggPSBmdW5jdGlvbiBzdHJpbmdUb1BhdGgoc3RyaW5nKSB7XG5cdHZhciBmaXJzdCA9ICRzdHJTbGljZShzdHJpbmcsIDAsIDEpO1xuXHR2YXIgbGFzdCA9ICRzdHJTbGljZShzdHJpbmcsIC0xKTtcblx0aWYgKGZpcnN0ID09PSAnJScgJiYgbGFzdCAhPT0gJyUnKSB7XG5cdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW52YWxpZCBpbnRyaW5zaWMgc3ludGF4LCBleHBlY3RlZCBjbG9zaW5nIGAlYCcpO1xuXHR9IGVsc2UgaWYgKGxhc3QgPT09ICclJyAmJiBmaXJzdCAhPT0gJyUnKSB7XG5cdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW52YWxpZCBpbnRyaW5zaWMgc3ludGF4LCBleHBlY3RlZCBvcGVuaW5nIGAlYCcpO1xuXHR9XG5cdHZhciByZXN1bHQgPSBbXTtcblx0JHJlcGxhY2Uoc3RyaW5nLCByZVByb3BOYW1lLCBmdW5jdGlvbiAobWF0Y2gsIG51bWJlciwgcXVvdGUsIHN1YlN0cmluZykge1xuXHRcdHJlc3VsdFtyZXN1bHQubGVuZ3RoXSA9IHF1b3RlID8gJHJlcGxhY2Uoc3ViU3RyaW5nLCByZUVzY2FwZUNoYXIsICckMScpIDogbnVtYmVyIHx8IG1hdGNoO1xuXHR9KTtcblx0cmV0dXJuIHJlc3VsdDtcbn07XG4vKiBlbmQgYWRhcHRhdGlvbiAqL1xuXG52YXIgZ2V0QmFzZUludHJpbnNpYyA9IGZ1bmN0aW9uIGdldEJhc2VJbnRyaW5zaWMobmFtZSwgYWxsb3dNaXNzaW5nKSB7XG5cdHZhciBpbnRyaW5zaWNOYW1lID0gbmFtZTtcblx0dmFyIGFsaWFzO1xuXHRpZiAoaGFzT3duKExFR0FDWV9BTElBU0VTLCBpbnRyaW5zaWNOYW1lKSkge1xuXHRcdGFsaWFzID0gTEVHQUNZX0FMSUFTRVNbaW50cmluc2ljTmFtZV07XG5cdFx0aW50cmluc2ljTmFtZSA9ICclJyArIGFsaWFzWzBdICsgJyUnO1xuXHR9XG5cblx0aWYgKGhhc093bihJTlRSSU5TSUNTLCBpbnRyaW5zaWNOYW1lKSkge1xuXHRcdHZhciB2YWx1ZSA9IElOVFJJTlNJQ1NbaW50cmluc2ljTmFtZV07XG5cdFx0aWYgKHZhbHVlID09PSBuZWVkc0V2YWwpIHtcblx0XHRcdHZhbHVlID0gZG9FdmFsKGludHJpbnNpY05hbWUpO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIHZhbHVlID09PSAndW5kZWZpbmVkJyAmJiAhYWxsb3dNaXNzaW5nKSB7XG5cdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignaW50cmluc2ljICcgKyBuYW1lICsgJyBleGlzdHMsIGJ1dCBpcyBub3QgYXZhaWxhYmxlLiBQbGVhc2UgZmlsZSBhbiBpc3N1ZSEnKTtcblx0XHR9XG5cblx0XHRyZXR1cm4ge1xuXHRcdFx0YWxpYXM6IGFsaWFzLFxuXHRcdFx0bmFtZTogaW50cmluc2ljTmFtZSxcblx0XHRcdHZhbHVlOiB2YWx1ZVxuXHRcdH07XG5cdH1cblxuXHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdpbnRyaW5zaWMgJyArIG5hbWUgKyAnIGRvZXMgbm90IGV4aXN0IScpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBHZXRJbnRyaW5zaWMobmFtZSwgYWxsb3dNaXNzaW5nKSB7XG5cdGlmICh0eXBlb2YgbmFtZSAhPT0gJ3N0cmluZycgfHwgbmFtZS5sZW5ndGggPT09IDApIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignaW50cmluc2ljIG5hbWUgbXVzdCBiZSBhIG5vbi1lbXB0eSBzdHJpbmcnKTtcblx0fVxuXHRpZiAoYXJndW1lbnRzLmxlbmd0aCA+IDEgJiYgdHlwZW9mIGFsbG93TWlzc2luZyAhPT0gJ2Jvb2xlYW4nKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1wiYWxsb3dNaXNzaW5nXCIgYXJndW1lbnQgbXVzdCBiZSBhIGJvb2xlYW4nKTtcblx0fVxuXG5cdGlmICgkZXhlYygvXiU/W14lXSolPyQvLCBuYW1lKSA9PT0gbnVsbCkge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2AlYCBtYXkgbm90IGJlIHByZXNlbnQgYW55d2hlcmUgYnV0IGF0IHRoZSBiZWdpbm5pbmcgYW5kIGVuZCBvZiB0aGUgaW50cmluc2ljIG5hbWUnKTtcblx0fVxuXHR2YXIgcGFydHMgPSBzdHJpbmdUb1BhdGgobmFtZSk7XG5cdHZhciBpbnRyaW5zaWNCYXNlTmFtZSA9IHBhcnRzLmxlbmd0aCA+IDAgPyBwYXJ0c1swXSA6ICcnO1xuXG5cdHZhciBpbnRyaW5zaWMgPSBnZXRCYXNlSW50cmluc2ljKCclJyArIGludHJpbnNpY0Jhc2VOYW1lICsgJyUnLCBhbGxvd01pc3NpbmcpO1xuXHR2YXIgaW50cmluc2ljUmVhbE5hbWUgPSBpbnRyaW5zaWMubmFtZTtcblx0dmFyIHZhbHVlID0gaW50cmluc2ljLnZhbHVlO1xuXHR2YXIgc2tpcEZ1cnRoZXJDYWNoaW5nID0gZmFsc2U7XG5cblx0dmFyIGFsaWFzID0gaW50cmluc2ljLmFsaWFzO1xuXHRpZiAoYWxpYXMpIHtcblx0XHRpbnRyaW5zaWNCYXNlTmFtZSA9IGFsaWFzWzBdO1xuXHRcdCRzcGxpY2VBcHBseShwYXJ0cywgJGNvbmNhdChbMCwgMV0sIGFsaWFzKSk7XG5cdH1cblxuXHRmb3IgKHZhciBpID0gMSwgaXNPd24gPSB0cnVlOyBpIDwgcGFydHMubGVuZ3RoOyBpICs9IDEpIHtcblx0XHR2YXIgcGFydCA9IHBhcnRzW2ldO1xuXHRcdHZhciBmaXJzdCA9ICRzdHJTbGljZShwYXJ0LCAwLCAxKTtcblx0XHR2YXIgbGFzdCA9ICRzdHJTbGljZShwYXJ0LCAtMSk7XG5cdFx0aWYgKFxuXHRcdFx0KFxuXHRcdFx0XHQoZmlyc3QgPT09ICdcIicgfHwgZmlyc3QgPT09IFwiJ1wiIHx8IGZpcnN0ID09PSAnYCcpXG5cdFx0XHRcdHx8IChsYXN0ID09PSAnXCInIHx8IGxhc3QgPT09IFwiJ1wiIHx8IGxhc3QgPT09ICdgJylcblx0XHRcdClcblx0XHRcdCYmIGZpcnN0ICE9PSBsYXN0XG5cdFx0KSB7XG5cdFx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdwcm9wZXJ0eSBuYW1lcyB3aXRoIHF1b3RlcyBtdXN0IGhhdmUgbWF0Y2hpbmcgcXVvdGVzJyk7XG5cdFx0fVxuXHRcdGlmIChwYXJ0ID09PSAnY29uc3RydWN0b3InIHx8ICFpc093bikge1xuXHRcdFx0c2tpcEZ1cnRoZXJDYWNoaW5nID0gdHJ1ZTtcblx0XHR9XG5cblx0XHRpbnRyaW5zaWNCYXNlTmFtZSArPSAnLicgKyBwYXJ0O1xuXHRcdGludHJpbnNpY1JlYWxOYW1lID0gJyUnICsgaW50cmluc2ljQmFzZU5hbWUgKyAnJSc7XG5cblx0XHRpZiAoaGFzT3duKElOVFJJTlNJQ1MsIGludHJpbnNpY1JlYWxOYW1lKSkge1xuXHRcdFx0dmFsdWUgPSBJTlRSSU5TSUNTW2ludHJpbnNpY1JlYWxOYW1lXTtcblx0XHR9IGVsc2UgaWYgKHZhbHVlICE9IG51bGwpIHtcblx0XHRcdGlmICghKHBhcnQgaW4gdmFsdWUpKSB7XG5cdFx0XHRcdGlmICghYWxsb3dNaXNzaW5nKSB7XG5cdFx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2Jhc2UgaW50cmluc2ljIGZvciAnICsgbmFtZSArICcgZXhpc3RzLCBidXQgdGhlIHByb3BlcnR5IGlzIG5vdCBhdmFpbGFibGUuJyk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIHZvaWQgdW5kZWZpbmVkO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCRnT1BEICYmIChpICsgMSkgPj0gcGFydHMubGVuZ3RoKSB7XG5cdFx0XHRcdHZhciBkZXNjID0gJGdPUEQodmFsdWUsIHBhcnQpO1xuXHRcdFx0XHRpc093biA9ICEhZGVzYztcblxuXHRcdFx0XHQvLyBCeSBjb252ZW50aW9uLCB3aGVuIGEgZGF0YSBwcm9wZXJ0eSBpcyBjb252ZXJ0ZWQgdG8gYW4gYWNjZXNzb3Jcblx0XHRcdFx0Ly8gcHJvcGVydHkgdG8gZW11bGF0ZSBhIGRhdGEgcHJvcGVydHkgdGhhdCBkb2VzIG5vdCBzdWZmZXIgZnJvbVxuXHRcdFx0XHQvLyB0aGUgb3ZlcnJpZGUgbWlzdGFrZSwgdGhhdCBhY2Nlc3NvcidzIGdldHRlciBpcyBtYXJrZWQgd2l0aFxuXHRcdFx0XHQvLyBhbiBgb3JpZ2luYWxWYWx1ZWAgcHJvcGVydHkuIEhlcmUsIHdoZW4gd2UgZGV0ZWN0IHRoaXMsIHdlXG5cdFx0XHRcdC8vIHVwaG9sZCB0aGUgaWxsdXNpb24gYnkgcHJldGVuZGluZyB0byBzZWUgdGhhdCBvcmlnaW5hbCBkYXRhXG5cdFx0XHRcdC8vIHByb3BlcnR5LCBpLmUuLCByZXR1cm5pbmcgdGhlIHZhbHVlIHJhdGhlciB0aGFuIHRoZSBnZXR0ZXJcblx0XHRcdFx0Ly8gaXRzZWxmLlxuXHRcdFx0XHRpZiAoaXNPd24gJiYgJ2dldCcgaW4gZGVzYyAmJiAhKCdvcmlnaW5hbFZhbHVlJyBpbiBkZXNjLmdldCkpIHtcblx0XHRcdFx0XHR2YWx1ZSA9IGRlc2MuZ2V0O1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdHZhbHVlID0gdmFsdWVbcGFydF07XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlzT3duID0gaGFzT3duKHZhbHVlLCBwYXJ0KTtcblx0XHRcdFx0dmFsdWUgPSB2YWx1ZVtwYXJ0XTtcblx0XHRcdH1cblxuXHRcdFx0aWYgKGlzT3duICYmICFza2lwRnVydGhlckNhY2hpbmcpIHtcblx0XHRcdFx0SU5UUklOU0lDU1tpbnRyaW5zaWNSZWFsTmFtZV0gPSB2YWx1ZTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIHZhbHVlO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG52YXIgJGRlZmluZVByb3BlcnR5ID0gR2V0SW50cmluc2ljKCclT2JqZWN0LmRlZmluZVByb3BlcnR5JScsIHRydWUpIHx8IGZhbHNlO1xuaWYgKCRkZWZpbmVQcm9wZXJ0eSkge1xuXHR0cnkge1xuXHRcdCRkZWZpbmVQcm9wZXJ0eSh7fSwgJ2EnLCB7IHZhbHVlOiAxIH0pO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Ly8gSUUgOCBoYXMgYSBicm9rZW4gZGVmaW5lUHJvcGVydHlcblx0XHQkZGVmaW5lUHJvcGVydHkgPSBmYWxzZTtcblx0fVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9ICRkZWZpbmVQcm9wZXJ0eTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG5cbnZhciAkZ09QRCA9IEdldEludHJpbnNpYygnJU9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IlJywgdHJ1ZSk7XG5cbmlmICgkZ09QRCkge1xuXHR0cnkge1xuXHRcdCRnT1BEKFtdLCAnbGVuZ3RoJyk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBJRSA4IGhhcyBhIGJyb2tlbiBnT1BEXG5cdFx0JGdPUEQgPSBudWxsO1xuXHR9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gJGdPUEQ7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnZXMtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciAkU3ludGF4RXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvc3ludGF4Jyk7XG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG5cbnZhciBnb3BkID0gcmVxdWlyZSgnZ29wZCcpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBkZWZpbmVEYXRhUHJvcGVydHkoXG5cdG9iaixcblx0cHJvcGVydHksXG5cdHZhbHVlXG4pIHtcblx0aWYgKCFvYmogfHwgKHR5cGVvZiBvYmogIT09ICdvYmplY3QnICYmIHR5cGVvZiBvYmogIT09ICdmdW5jdGlvbicpKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2BvYmpgIG11c3QgYmUgYW4gb2JqZWN0IG9yIGEgZnVuY3Rpb25gJyk7XG5cdH1cblx0aWYgKHR5cGVvZiBwcm9wZXJ0eSAhPT0gJ3N0cmluZycgJiYgdHlwZW9mIHByb3BlcnR5ICE9PSAnc3ltYm9sJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgcHJvcGVydHlgIG11c3QgYmUgYSBzdHJpbmcgb3IgYSBzeW1ib2xgJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAzICYmIHR5cGVvZiBhcmd1bWVudHNbM10gIT09ICdib29sZWFuJyAmJiBhcmd1bWVudHNbM10gIT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYG5vbkVudW1lcmFibGVgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4gb3IgbnVsbCcpO1xuXHR9XG5cdGlmIChhcmd1bWVudHMubGVuZ3RoID4gNCAmJiB0eXBlb2YgYXJndW1lbnRzWzRdICE9PSAnYm9vbGVhbicgJiYgYXJndW1lbnRzWzRdICE9PSBudWxsKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2Bub25Xcml0YWJsZWAsIGlmIHByb3ZpZGVkLCBtdXN0IGJlIGEgYm9vbGVhbiBvciBudWxsJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiA1ICYmIHR5cGVvZiBhcmd1bWVudHNbNV0gIT09ICdib29sZWFuJyAmJiBhcmd1bWVudHNbNV0gIT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYG5vbkNvbmZpZ3VyYWJsZWAsIGlmIHByb3ZpZGVkLCBtdXN0IGJlIGEgYm9vbGVhbiBvciBudWxsJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiA2ICYmIHR5cGVvZiBhcmd1bWVudHNbNl0gIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgbG9vc2VgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4nKTtcblx0fVxuXG5cdHZhciBub25FbnVtZXJhYmxlID0gYXJndW1lbnRzLmxlbmd0aCA+IDMgPyBhcmd1bWVudHNbM10gOiBudWxsO1xuXHR2YXIgbm9uV3JpdGFibGUgPSBhcmd1bWVudHMubGVuZ3RoID4gNCA/IGFyZ3VtZW50c1s0XSA6IG51bGw7XG5cdHZhciBub25Db25maWd1cmFibGUgPSBhcmd1bWVudHMubGVuZ3RoID4gNSA/IGFyZ3VtZW50c1s1XSA6IG51bGw7XG5cdHZhciBsb29zZSA9IGFyZ3VtZW50cy5sZW5ndGggPiA2ID8gYXJndW1lbnRzWzZdIDogZmFsc2U7XG5cblx0LyogQHR5cGUge2ZhbHNlIHwgVHlwZWRQcm9wZXJ0eURlc2NyaXB0b3I8dW5rbm93bj59ICovXG5cdHZhciBkZXNjID0gISFnb3BkICYmIGdvcGQob2JqLCBwcm9wZXJ0eSk7XG5cblx0aWYgKCRkZWZpbmVQcm9wZXJ0eSkge1xuXHRcdCRkZWZpbmVQcm9wZXJ0eShvYmosIHByb3BlcnR5LCB7XG5cdFx0XHRjb25maWd1cmFibGU6IG5vbkNvbmZpZ3VyYWJsZSA9PT0gbnVsbCAmJiBkZXNjID8gZGVzYy5jb25maWd1cmFibGUgOiAhbm9uQ29uZmlndXJhYmxlLFxuXHRcdFx0ZW51bWVyYWJsZTogbm9uRW51bWVyYWJsZSA9PT0gbnVsbCAmJiBkZXNjID8gZGVzYy5lbnVtZXJhYmxlIDogIW5vbkVudW1lcmFibGUsXG5cdFx0XHR2YWx1ZTogdmFsdWUsXG5cdFx0XHR3cml0YWJsZTogbm9uV3JpdGFibGUgPT09IG51bGwgJiYgZGVzYyA/IGRlc2Mud3JpdGFibGUgOiAhbm9uV3JpdGFibGVcblx0XHR9KTtcblx0fSBlbHNlIGlmIChsb29zZSB8fCAoIW5vbkVudW1lcmFibGUgJiYgIW5vbldyaXRhYmxlICYmICFub25Db25maWd1cmFibGUpKSB7XG5cdFx0Ly8gbXVzdCBmYWxsIGJhY2sgdG8gW1tTZXRdXSwgYW5kIHdhcyBub3QgZXhwbGljaXRseSBhc2tlZCB0byBtYWtlIG5vbi1lbnVtZXJhYmxlLCBub24td3JpdGFibGUsIG9yIG5vbi1jb25maWd1cmFibGVcblx0XHRvYmpbcHJvcGVydHldID0gdmFsdWU7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cblx0fSBlbHNlIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdUaGlzIGVudmlyb25tZW50IGRvZXMgbm90IHN1cHBvcnQgZGVmaW5pbmcgYSBwcm9wZXJ0eSBhcyBub24tY29uZmlndXJhYmxlLCBub24td3JpdGFibGUsIG9yIG5vbi1lbnVtZXJhYmxlLicpO1xuXHR9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyICRkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJ2VzLWRlZmluZS1wcm9wZXJ0eScpO1xuXG52YXIgaGFzUHJvcGVydHlEZXNjcmlwdG9ycyA9IGZ1bmN0aW9uIGhhc1Byb3BlcnR5RGVzY3JpcHRvcnMoKSB7XG5cdHJldHVybiAhISRkZWZpbmVQcm9wZXJ0eTtcbn07XG5cbmhhc1Byb3BlcnR5RGVzY3JpcHRvcnMuaGFzQXJyYXlMZW5ndGhEZWZpbmVCdWcgPSBmdW5jdGlvbiBoYXNBcnJheUxlbmd0aERlZmluZUJ1ZygpIHtcblx0Ly8gbm9kZSB2MC42IGhhcyBhIGJ1ZyB3aGVyZSBhcnJheSBsZW5ndGhzIGNhbiBiZSBTZXQgYnV0IG5vdCBEZWZpbmVkXG5cdGlmICghJGRlZmluZVByb3BlcnR5KSB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblx0dHJ5IHtcblx0XHRyZXR1cm4gJGRlZmluZVByb3BlcnR5KFtdLCAnbGVuZ3RoJywgeyB2YWx1ZTogMSB9KS5sZW5ndGggIT09IDE7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBJbiBGaXJlZm94IDQtMjIsIGRlZmluaW5nIGxlbmd0aCBvbiBhbiBhcnJheSB0aHJvd3MgYW4gZXhjZXB0aW9uLlxuXHRcdHJldHVybiB0cnVlO1xuXHR9XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGhhc1Byb3BlcnR5RGVzY3JpcHRvcnM7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xudmFyIGRlZmluZSA9IHJlcXVpcmUoJ2RlZmluZS1kYXRhLXByb3BlcnR5Jyk7XG52YXIgaGFzRGVzY3JpcHRvcnMgPSByZXF1aXJlKCdoYXMtcHJvcGVydHktZGVzY3JpcHRvcnMnKSgpO1xudmFyIGdPUEQgPSByZXF1aXJlKCdnb3BkJyk7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkZmxvb3IgPSBHZXRJbnRyaW5zaWMoJyVNYXRoLmZsb29yJScpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBzZXRGdW5jdGlvbkxlbmd0aChmbiwgbGVuZ3RoKSB7XG5cdGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYGZuYCBpcyBub3QgYSBmdW5jdGlvbicpO1xuXHR9XG5cdGlmICh0eXBlb2YgbGVuZ3RoICE9PSAnbnVtYmVyJyB8fCBsZW5ndGggPCAwIHx8IGxlbmd0aCA+IDB4RkZGRkZGRkYgfHwgJGZsb29yKGxlbmd0aCkgIT09IGxlbmd0aCkge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgbGVuZ3RoYCBtdXN0IGJlIGEgcG9zaXRpdmUgMzItYml0IGludGVnZXInKTtcblx0fVxuXG5cdHZhciBsb29zZSA9IGFyZ3VtZW50cy5sZW5ndGggPiAyICYmICEhYXJndW1lbnRzWzJdO1xuXG5cdHZhciBmdW5jdGlvbkxlbmd0aElzQ29uZmlndXJhYmxlID0gdHJ1ZTtcblx0dmFyIGZ1bmN0aW9uTGVuZ3RoSXNXcml0YWJsZSA9IHRydWU7XG5cdGlmICgnbGVuZ3RoJyBpbiBmbiAmJiBnT1BEKSB7XG5cdFx0dmFyIGRlc2MgPSBnT1BEKGZuLCAnbGVuZ3RoJyk7XG5cdFx0aWYgKGRlc2MgJiYgIWRlc2MuY29uZmlndXJhYmxlKSB7XG5cdFx0XHRmdW5jdGlvbkxlbmd0aElzQ29uZmlndXJhYmxlID0gZmFsc2U7XG5cdFx0fVxuXHRcdGlmIChkZXNjICYmICFkZXNjLndyaXRhYmxlKSB7XG5cdFx0XHRmdW5jdGlvbkxlbmd0aElzV3JpdGFibGUgPSBmYWxzZTtcblx0XHR9XG5cdH1cblxuXHRpZiAoZnVuY3Rpb25MZW5ndGhJc0NvbmZpZ3VyYWJsZSB8fCBmdW5jdGlvbkxlbmd0aElzV3JpdGFibGUgfHwgIWxvb3NlKSB7XG5cdFx0aWYgKGhhc0Rlc2NyaXB0b3JzKSB7XG5cdFx0XHRkZWZpbmUoLyoqIEB0eXBlIHtQYXJhbWV0ZXJzPGRlZmluZT5bMF19ICovIChmbiksICdsZW5ndGgnLCBsZW5ndGgsIHRydWUsIHRydWUpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRkZWZpbmUoLyoqIEB0eXBlIHtQYXJhbWV0ZXJzPGRlZmluZT5bMF19ICovIChmbiksICdsZW5ndGgnLCBsZW5ndGgpO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gZm47XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xudmFyIHNldEZ1bmN0aW9uTGVuZ3RoID0gcmVxdWlyZSgnc2V0LWZ1bmN0aW9uLWxlbmd0aCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJGFwcGx5ID0gR2V0SW50cmluc2ljKCclRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5JScpO1xudmFyICRjYWxsID0gR2V0SW50cmluc2ljKCclRnVuY3Rpb24ucHJvdG90eXBlLmNhbGwlJyk7XG52YXIgJHJlZmxlY3RBcHBseSA9IEdldEludHJpbnNpYygnJVJlZmxlY3QuYXBwbHklJywgdHJ1ZSkgfHwgYmluZC5jYWxsKCRjYWxsLCAkYXBwbHkpO1xuXG52YXIgJGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnZXMtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgJG1heCA9IEdldEludHJpbnNpYygnJU1hdGgubWF4JScpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGNhbGxCaW5kKG9yaWdpbmFsRnVuY3Rpb24pIHtcblx0aWYgKHR5cGVvZiBvcmlnaW5hbEZ1bmN0aW9uICE9PSAnZnVuY3Rpb24nKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2EgZnVuY3Rpb24gaXMgcmVxdWlyZWQnKTtcblx0fVxuXHR2YXIgZnVuYyA9ICRyZWZsZWN0QXBwbHkoYmluZCwgJGNhbGwsIGFyZ3VtZW50cyk7XG5cdHJldHVybiBzZXRGdW5jdGlvbkxlbmd0aChcblx0XHRmdW5jLFxuXHRcdDEgKyAkbWF4KDAsIG9yaWdpbmFsRnVuY3Rpb24ubGVuZ3RoIC0gKGFyZ3VtZW50cy5sZW5ndGggLSAxKSksXG5cdFx0dHJ1ZVxuXHQpO1xufTtcblxudmFyIGFwcGx5QmluZCA9IGZ1bmN0aW9uIGFwcGx5QmluZCgpIHtcblx0cmV0dXJuICRyZWZsZWN0QXBwbHkoYmluZCwgJGFwcGx5LCBhcmd1bWVudHMpO1xufTtcblxuaWYgKCRkZWZpbmVQcm9wZXJ0eSkge1xuXHQkZGVmaW5lUHJvcGVydHkobW9kdWxlLmV4cG9ydHMsICdhcHBseScsIHsgdmFsdWU6IGFwcGx5QmluZCB9KTtcbn0gZWxzZSB7XG5cdG1vZHVsZS5leHBvcnRzLmFwcGx5ID0gYXBwbHlCaW5kO1xufVxuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIEdldEludHJpbnNpYyA9IHJlcXVpcmUoJ2dldC1pbnRyaW5zaWMnKTtcblxudmFyIGNhbGxCaW5kID0gcmVxdWlyZSgnLi8nKTtcblxudmFyICRpbmRleE9mID0gY2FsbEJpbmQoR2V0SW50cmluc2ljKCdTdHJpbmcucHJvdG90eXBlLmluZGV4T2YnKSk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gY2FsbEJvdW5kSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHR2YXIgaW50cmluc2ljID0gR2V0SW50cmluc2ljKG5hbWUsICEhYWxsb3dNaXNzaW5nKTtcblx0aWYgKHR5cGVvZiBpbnRyaW5zaWMgPT09ICdmdW5jdGlvbicgJiYgJGluZGV4T2YobmFtZSwgJy5wcm90b3R5cGUuJykgPiAtMSkge1xuXHRcdHJldHVybiBjYWxsQmluZChpbnRyaW5zaWMpO1xuXHR9XG5cdHJldHVybiBpbnRyaW5zaWM7XG59O1xuIiwgIm1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgndXRpbCcpLmluc3BlY3Q7XG4iLCAidmFyIGhhc01hcCA9IHR5cGVvZiBNYXAgPT09ICdmdW5jdGlvbicgJiYgTWFwLnByb3RvdHlwZTtcbnZhciBtYXBTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzTWFwID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihNYXAucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBtYXBTaXplID0gaGFzTWFwICYmIG1hcFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBtYXBTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBtYXBTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIG1hcEZvckVhY2ggPSBoYXNNYXAgJiYgTWFwLnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1NldCA9IHR5cGVvZiBTZXQgPT09ICdmdW5jdGlvbicgJiYgU2V0LnByb3RvdHlwZTtcbnZhciBzZXRTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzU2V0ID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihTZXQucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBzZXRTaXplID0gaGFzU2V0ICYmIHNldFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBzZXRTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBzZXRTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIHNldEZvckVhY2ggPSBoYXNTZXQgJiYgU2V0LnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1dlYWtNYXAgPSB0eXBlb2YgV2Vha01hcCA9PT0gJ2Z1bmN0aW9uJyAmJiBXZWFrTWFwLnByb3RvdHlwZTtcbnZhciB3ZWFrTWFwSGFzID0gaGFzV2Vha01hcCA/IFdlYWtNYXAucHJvdG90eXBlLmhhcyA6IG51bGw7XG52YXIgaGFzV2Vha1NldCA9IHR5cGVvZiBXZWFrU2V0ID09PSAnZnVuY3Rpb24nICYmIFdlYWtTZXQucHJvdG90eXBlO1xudmFyIHdlYWtTZXRIYXMgPSBoYXNXZWFrU2V0ID8gV2Vha1NldC5wcm90b3R5cGUuaGFzIDogbnVsbDtcbnZhciBoYXNXZWFrUmVmID0gdHlwZW9mIFdlYWtSZWYgPT09ICdmdW5jdGlvbicgJiYgV2Vha1JlZi5wcm90b3R5cGU7XG52YXIgd2Vha1JlZkRlcmVmID0gaGFzV2Vha1JlZiA/IFdlYWtSZWYucHJvdG90eXBlLmRlcmVmIDogbnVsbDtcbnZhciBib29sZWFuVmFsdWVPZiA9IEJvb2xlYW4ucHJvdG90eXBlLnZhbHVlT2Y7XG52YXIgb2JqZWN0VG9TdHJpbmcgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIGZ1bmN0aW9uVG9TdHJpbmcgPSBGdW5jdGlvbi5wcm90b3R5cGUudG9TdHJpbmc7XG52YXIgJG1hdGNoID0gU3RyaW5nLnByb3RvdHlwZS5tYXRjaDtcbnZhciAkc2xpY2UgPSBTdHJpbmcucHJvdG90eXBlLnNsaWNlO1xudmFyICRyZXBsYWNlID0gU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlO1xudmFyICR0b1VwcGVyQ2FzZSA9IFN0cmluZy5wcm90b3R5cGUudG9VcHBlckNhc2U7XG52YXIgJHRvTG93ZXJDYXNlID0gU3RyaW5nLnByb3RvdHlwZS50b0xvd2VyQ2FzZTtcbnZhciAkdGVzdCA9IFJlZ0V4cC5wcm90b3R5cGUudGVzdDtcbnZhciAkY29uY2F0ID0gQXJyYXkucHJvdG90eXBlLmNvbmNhdDtcbnZhciAkam9pbiA9IEFycmF5LnByb3RvdHlwZS5qb2luO1xudmFyICRhcnJTbGljZSA9IEFycmF5LnByb3RvdHlwZS5zbGljZTtcbnZhciAkZmxvb3IgPSBNYXRoLmZsb29yO1xudmFyIGJpZ0ludFZhbHVlT2YgPSB0eXBlb2YgQmlnSW50ID09PSAnZnVuY3Rpb24nID8gQmlnSW50LnByb3RvdHlwZS52YWx1ZU9mIDogbnVsbDtcbnZhciBnT1BTID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scztcbnZhciBzeW1Ub1N0cmluZyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcgPyBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nIDogbnVsbDtcbnZhciBoYXNTaGFtbWVkU3ltYm9scyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ29iamVjdCc7XG4vLyBpZSwgYGhhcy10b3N0cmluZ3RhZy9zaGFtc1xudmFyIHRvU3RyaW5nVGFnID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcgJiYgKHR5cGVvZiBTeW1ib2wudG9TdHJpbmdUYWcgPT09IGhhc1NoYW1tZWRTeW1ib2xzID8gJ29iamVjdCcgOiAnc3ltYm9sJylcbiAgICA/IFN5bWJvbC50b1N0cmluZ1RhZ1xuICAgIDogbnVsbDtcbnZhciBpc0VudW1lcmFibGUgPSBPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlO1xuXG52YXIgZ1BPID0gKHR5cGVvZiBSZWZsZWN0ID09PSAnZnVuY3Rpb24nID8gUmVmbGVjdC5nZXRQcm90b3R5cGVPZiA6IE9iamVjdC5nZXRQcm90b3R5cGVPZikgfHwgKFxuICAgIFtdLl9fcHJvdG9fXyA9PT0gQXJyYXkucHJvdG90eXBlIC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcHJvdG9cbiAgICAgICAgPyBmdW5jdGlvbiAoTykge1xuICAgICAgICAgICAgcmV0dXJuIE8uX19wcm90b19fOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXByb3RvXG4gICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4pO1xuXG5mdW5jdGlvbiBhZGROdW1lcmljU2VwYXJhdG9yKG51bSwgc3RyKSB7XG4gICAgaWYgKFxuICAgICAgICBudW0gPT09IEluZmluaXR5XG4gICAgICAgIHx8IG51bSA9PT0gLUluZmluaXR5XG4gICAgICAgIHx8IG51bSAhPT0gbnVtXG4gICAgICAgIHx8IChudW0gJiYgbnVtID4gLTEwMDAgJiYgbnVtIDwgMTAwMClcbiAgICAgICAgfHwgJHRlc3QuY2FsbCgvZS8sIHN0cilcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG4gICAgdmFyIHNlcFJlZ2V4ID0gL1swLTldKD89KD86WzAtOV17M30pKyg/IVswLTldKSkvZztcbiAgICBpZiAodHlwZW9mIG51bSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIGludCA9IG51bSA8IDAgPyAtJGZsb29yKC1udW0pIDogJGZsb29yKG51bSk7IC8vIHRydW5jKG51bSlcbiAgICAgICAgaWYgKGludCAhPT0gbnVtKSB7XG4gICAgICAgICAgICB2YXIgaW50U3RyID0gU3RyaW5nKGludCk7XG4gICAgICAgICAgICB2YXIgZGVjID0gJHNsaWNlLmNhbGwoc3RyLCBpbnRTdHIubGVuZ3RoICsgMSk7XG4gICAgICAgICAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChpbnRTdHIsIHNlcFJlZ2V4LCAnJCZfJykgKyAnLicgKyAkcmVwbGFjZS5jYWxsKCRyZXBsYWNlLmNhbGwoZGVjLCAvKFswLTldezN9KS9nLCAnJCZfJyksIC9fJC8sICcnKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChzdHIsIHNlcFJlZ2V4LCAnJCZfJyk7XG59XG5cbnZhciB1dGlsSW5zcGVjdCA9IHJlcXVpcmUoJy4vdXRpbC5pbnNwZWN0Jyk7XG52YXIgaW5zcGVjdEN1c3RvbSA9IHV0aWxJbnNwZWN0LmN1c3RvbTtcbnZhciBpbnNwZWN0U3ltYm9sID0gaXNTeW1ib2woaW5zcGVjdEN1c3RvbSkgPyBpbnNwZWN0Q3VzdG9tIDogbnVsbDtcblxudmFyIHF1b3RlcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6ICdcIicsXG4gICAgc2luZ2xlOiBcIidcIlxufTtcbnZhciBxdW90ZVJFcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6IC8oW1wiXFxcXF0pL2csXG4gICAgc2luZ2xlOiAvKFsnXFxcXF0pL2dcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaW5zcGVjdF8ob2JqLCBvcHRpb25zLCBkZXB0aCwgc2Vlbikge1xuICAgIHZhciBvcHRzID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSAmJiAhaGFzKHF1b3Rlcywgb3B0cy5xdW90ZVN0eWxlKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJxdW90ZVN0eWxlXCIgbXVzdCBiZSBcInNpbmdsZVwiIG9yIFwiZG91YmxlXCInKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgICBoYXMob3B0cywgJ21heFN0cmluZ0xlbmd0aCcpICYmICh0eXBlb2Ygb3B0cy5tYXhTdHJpbmdMZW5ndGggPT09ICdudW1iZXInXG4gICAgICAgICAgICA/IG9wdHMubWF4U3RyaW5nTGVuZ3RoIDwgMCAmJiBvcHRzLm1heFN0cmluZ0xlbmd0aCAhPT0gSW5maW5pdHlcbiAgICAgICAgICAgIDogb3B0cy5tYXhTdHJpbmdMZW5ndGggIT09IG51bGxcbiAgICAgICAgKVxuICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJtYXhTdHJpbmdMZW5ndGhcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBwb3NpdGl2ZSBpbnRlZ2VyLCBJbmZpbml0eSwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIHZhciBjdXN0b21JbnNwZWN0ID0gaGFzKG9wdHMsICdjdXN0b21JbnNwZWN0JykgPyBvcHRzLmN1c3RvbUluc3BlY3QgOiB0cnVlO1xuICAgIGlmICh0eXBlb2YgY3VzdG9tSW5zcGVjdCAhPT0gJ2Jvb2xlYW4nICYmIGN1c3RvbUluc3BlY3QgIT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImN1c3RvbUluc3BlY3RcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYHRydWVgLCBgZmFsc2VgLCBvciBgXFwnc3ltYm9sXFwnYCcpO1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgICAgaGFzKG9wdHMsICdpbmRlbnQnKVxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gbnVsbFxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gJ1xcdCdcbiAgICAgICAgJiYgIShwYXJzZUludChvcHRzLmluZGVudCwgMTApID09PSBvcHRzLmluZGVudCAmJiBvcHRzLmluZGVudCA+IDApXG4gICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImluZGVudFwiIG11c3QgYmUgXCJcXFxcdFwiLCBhbiBpbnRlZ2VyID4gMCwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIGlmIChoYXMob3B0cywgJ251bWVyaWNTZXBhcmF0b3InKSAmJiB0eXBlb2Ygb3B0cy5udW1lcmljU2VwYXJhdG9yICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwibnVtZXJpY1NlcGFyYXRvclwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBgdHJ1ZWAgb3IgYGZhbHNlYCcpO1xuICAgIH1cbiAgICB2YXIgbnVtZXJpY1NlcGFyYXRvciA9IG9wdHMubnVtZXJpY1NlcGFyYXRvcjtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gJ3VuZGVmaW5lZCc7XG4gICAgfVxuICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICdudWxsJztcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdib29sZWFuJykge1xuICAgICAgICByZXR1cm4gb2JqID8gJ3RydWUnIDogJ2ZhbHNlJztcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcob2JqLCBvcHRzKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlmIChvYmogPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eSAvIG9iaiA+IDAgPyAnMCcgOiAnLTAnO1xuICAgICAgICB9XG4gICAgICAgIHZhciBzdHIgPSBTdHJpbmcob2JqKTtcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgc3RyKSA6IHN0cjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdiaWdpbnQnKSB7XG4gICAgICAgIHZhciBiaWdJbnRTdHIgPSBTdHJpbmcob2JqKSArICduJztcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgYmlnSW50U3RyKSA6IGJpZ0ludFN0cjtcbiAgICB9XG5cbiAgICB2YXIgbWF4RGVwdGggPSB0eXBlb2Ygb3B0cy5kZXB0aCA9PT0gJ3VuZGVmaW5lZCcgPyA1IDogb3B0cy5kZXB0aDtcbiAgICBpZiAodHlwZW9mIGRlcHRoID09PSAndW5kZWZpbmVkJykgeyBkZXB0aCA9IDA7IH1cbiAgICBpZiAoZGVwdGggPj0gbWF4RGVwdGggJiYgbWF4RGVwdGggPiAwICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBpc0FycmF5KG9iaikgPyAnW0FycmF5XScgOiAnW09iamVjdF0nO1xuICAgIH1cblxuICAgIHZhciBpbmRlbnQgPSBnZXRJbmRlbnQob3B0cywgZGVwdGgpO1xuXG4gICAgaWYgKHR5cGVvZiBzZWVuID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWVuID0gW107XG4gICAgfSBlbHNlIGlmIChpbmRleE9mKHNlZW4sIG9iaikgPj0gMCkge1xuICAgICAgICByZXR1cm4gJ1tDaXJjdWxhcl0nO1xuICAgIH1cblxuICAgIGZ1bmN0aW9uIGluc3BlY3QodmFsdWUsIGZyb20sIG5vSW5kZW50KSB7XG4gICAgICAgIGlmIChmcm9tKSB7XG4gICAgICAgICAgICBzZWVuID0gJGFyclNsaWNlLmNhbGwoc2Vlbik7XG4gICAgICAgICAgICBzZWVuLnB1c2goZnJvbSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vSW5kZW50KSB7XG4gICAgICAgICAgICB2YXIgbmV3T3B0cyA9IHtcbiAgICAgICAgICAgICAgICBkZXB0aDogb3B0cy5kZXB0aFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSkge1xuICAgICAgICAgICAgICAgIG5ld09wdHMucXVvdGVTdHlsZSA9IG9wdHMucXVvdGVTdHlsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBpbnNwZWN0Xyh2YWx1ZSwgbmV3T3B0cywgZGVwdGggKyAxLCBzZWVuKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gaW5zcGVjdF8odmFsdWUsIG9wdHMsIGRlcHRoICsgMSwgc2Vlbik7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdmdW5jdGlvbicgJiYgIWlzUmVnRXhwKG9iaikpIHsgLy8gaW4gb2xkZXIgZW5naW5lcywgcmVnZXhlcyBhcmUgY2FsbGFibGVcbiAgICAgICAgdmFyIG5hbWUgPSBuYW1lT2Yob2JqKTtcbiAgICAgICAgdmFyIGtleXMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIHJldHVybiAnW0Z1bmN0aW9uJyArIChuYW1lID8gJzogJyArIG5hbWUgOiAnIChhbm9ueW1vdXMpJykgKyAnXScgKyAoa2V5cy5sZW5ndGggPiAwID8gJyB7ICcgKyAkam9pbi5jYWxsKGtleXMsICcsICcpICsgJyB9JyA6ICcnKTtcbiAgICB9XG4gICAgaWYgKGlzU3ltYm9sKG9iaikpIHtcbiAgICAgICAgdmFyIHN5bVN0cmluZyA9IGhhc1NoYW1tZWRTeW1ib2xzID8gJHJlcGxhY2UuY2FsbChTdHJpbmcob2JqKSwgL14oU3ltYm9sXFwoLipcXCkpX1teKV0qJC8sICckMScpIDogc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgIWhhc1NoYW1tZWRTeW1ib2xzID8gbWFya0JveGVkKHN5bVN0cmluZykgOiBzeW1TdHJpbmc7XG4gICAgfVxuICAgIGlmIChpc0VsZW1lbnQob2JqKSkge1xuICAgICAgICB2YXIgcyA9ICc8JyArICR0b0xvd2VyQ2FzZS5jYWxsKFN0cmluZyhvYmoubm9kZU5hbWUpKTtcbiAgICAgICAgdmFyIGF0dHJzID0gb2JqLmF0dHJpYnV0ZXMgfHwgW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXR0cnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHMgKz0gJyAnICsgYXR0cnNbaV0ubmFtZSArICc9JyArIHdyYXBRdW90ZXMocXVvdGUoYXR0cnNbaV0udmFsdWUpLCAnZG91YmxlJywgb3B0cyk7XG4gICAgICAgIH1cbiAgICAgICAgcyArPSAnPic7XG4gICAgICAgIGlmIChvYmouY2hpbGROb2RlcyAmJiBvYmouY2hpbGROb2Rlcy5sZW5ndGgpIHsgcyArPSAnLi4uJzsgfVxuICAgICAgICBzICs9ICc8LycgKyAkdG9Mb3dlckNhc2UuY2FsbChTdHJpbmcob2JqLm5vZGVOYW1lKSkgKyAnPic7XG4gICAgICAgIHJldHVybiBzO1xuICAgIH1cbiAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgIGlmIChvYmoubGVuZ3RoID09PSAwKSB7IHJldHVybiAnW10nOyB9XG4gICAgICAgIHZhciB4cyA9IGFyck9iaktleXMob2JqLCBpbnNwZWN0KTtcbiAgICAgICAgaWYgKGluZGVudCAmJiAhc2luZ2xlTGluZVZhbHVlcyh4cykpIHtcbiAgICAgICAgICAgIHJldHVybiAnWycgKyBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkgKyAnXSc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICdbICcgKyAkam9pbi5jYWxsKHhzLCAnLCAnKSArICcgXSc7XG4gICAgfVxuICAgIGlmIChpc0Vycm9yKG9iaikpIHtcbiAgICAgICAgdmFyIHBhcnRzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICBpZiAoISgnY2F1c2UnIGluIEVycm9yLnByb3RvdHlwZSkgJiYgJ2NhdXNlJyBpbiBvYmogJiYgIWlzRW51bWVyYWJsZS5jYWxsKG9iaiwgJ2NhdXNlJykpIHtcbiAgICAgICAgICAgIHJldHVybiAneyBbJyArIFN0cmluZyhvYmopICsgJ10gJyArICRqb2luLmNhbGwoJGNvbmNhdC5jYWxsKCdbY2F1c2VdOiAnICsgaW5zcGVjdChvYmouY2F1c2UpLCBwYXJ0cyksICcsICcpICsgJyB9JztcbiAgICAgICAgfVxuICAgICAgICBpZiAocGFydHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnWycgKyBTdHJpbmcob2JqKSArICddJzsgfVxuICAgICAgICByZXR1cm4gJ3sgWycgKyBTdHJpbmcob2JqKSArICddICcgKyAkam9pbi5jYWxsKHBhcnRzLCAnLCAnKSArICcgfSc7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBjdXN0b21JbnNwZWN0KSB7XG4gICAgICAgIGlmIChpbnNwZWN0U3ltYm9sICYmIHR5cGVvZiBvYmpbaW5zcGVjdFN5bWJvbF0gPT09ICdmdW5jdGlvbicgJiYgdXRpbEluc3BlY3QpIHtcbiAgICAgICAgICAgIHJldHVybiB1dGlsSW5zcGVjdChvYmosIHsgZGVwdGg6IG1heERlcHRoIC0gZGVwdGggfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY3VzdG9tSW5zcGVjdCAhPT0gJ3N5bWJvbCcgJiYgdHlwZW9mIG9iai5pbnNwZWN0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICByZXR1cm4gb2JqLmluc3BlY3QoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAoaXNNYXAob2JqKSkge1xuICAgICAgICB2YXIgbWFwUGFydHMgPSBbXTtcbiAgICAgICAgaWYgKG1hcEZvckVhY2gpIHtcbiAgICAgICAgICAgIG1hcEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSwga2V5KSB7XG4gICAgICAgICAgICAgICAgbWFwUGFydHMucHVzaChpbnNwZWN0KGtleSwgb2JqLCB0cnVlKSArICcgPT4gJyArIGluc3BlY3QodmFsdWUsIG9iaikpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGNvbGxlY3Rpb25PZignTWFwJywgbWFwU2l6ZS5jYWxsKG9iaiksIG1hcFBhcnRzLCBpbmRlbnQpO1xuICAgIH1cbiAgICBpZiAoaXNTZXQob2JqKSkge1xuICAgICAgICB2YXIgc2V0UGFydHMgPSBbXTtcbiAgICAgICAgaWYgKHNldEZvckVhY2gpIHtcbiAgICAgICAgICAgIHNldEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgIHNldFBhcnRzLnB1c2goaW5zcGVjdCh2YWx1ZSwgb2JqKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY29sbGVjdGlvbk9mKCdTZXQnLCBzZXRTaXplLmNhbGwob2JqKSwgc2V0UGFydHMsIGluZGVudCk7XG4gICAgfVxuICAgIGlmIChpc1dlYWtNYXAob2JqKSkge1xuICAgICAgICByZXR1cm4gd2Vha0NvbGxlY3Rpb25PZignV2Vha01hcCcpO1xuICAgIH1cbiAgICBpZiAoaXNXZWFrU2V0KG9iaikpIHtcbiAgICAgICAgcmV0dXJuIHdlYWtDb2xsZWN0aW9uT2YoJ1dlYWtTZXQnKTtcbiAgICB9XG4gICAgaWYgKGlzV2Vha1JlZihvYmopKSB7XG4gICAgICAgIHJldHVybiB3ZWFrQ29sbGVjdGlvbk9mKCdXZWFrUmVmJyk7XG4gICAgfVxuICAgIGlmIChpc051bWJlcihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoaW5zcGVjdChOdW1iZXIob2JqKSkpO1xuICAgIH1cbiAgICBpZiAoaXNCaWdJbnQob2JqKSkge1xuICAgICAgICByZXR1cm4gbWFya0JveGVkKGluc3BlY3QoYmlnSW50VmFsdWVPZi5jYWxsKG9iaikpKTtcbiAgICB9XG4gICAgaWYgKGlzQm9vbGVhbihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoYm9vbGVhblZhbHVlT2YuY2FsbChvYmopKTtcbiAgICB9XG4gICAgaWYgKGlzU3RyaW5nKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChpbnNwZWN0KFN0cmluZyhvYmopKSk7XG4gICAgfVxuICAgIC8vIG5vdGU6IGluIElFIDgsIHNvbWV0aW1lcyBgZ2xvYmFsICE9PSB3aW5kb3dgIGJ1dCBib3RoIGFyZSB0aGUgcHJvdG90eXBlcyBvZiBlYWNoIG90aGVyXG4gICAgLyogZXNsaW50LWVudiBicm93c2VyICovXG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gd2luZG93KSB7XG4gICAgICAgIHJldHVybiAneyBbb2JqZWN0IFdpbmRvd10gfSc7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICAgKHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbFRoaXMpXG4gICAgICAgIHx8ICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbClcbiAgICApIHtcbiAgICAgICAgcmV0dXJuICd7IFtvYmplY3QgZ2xvYmFsVGhpc10gfSc7XG4gICAgfVxuICAgIGlmICghaXNEYXRlKG9iaikgJiYgIWlzUmVnRXhwKG9iaikpIHtcbiAgICAgICAgdmFyIHlzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICB2YXIgaXNQbGFpbk9iamVjdCA9IGdQTyA/IGdQTyhvYmopID09PSBPYmplY3QucHJvdG90eXBlIDogb2JqIGluc3RhbmNlb2YgT2JqZWN0IHx8IG9iai5jb25zdHJ1Y3RvciA9PT0gT2JqZWN0O1xuICAgICAgICB2YXIgcHJvdG9UYWcgPSBvYmogaW5zdGFuY2VvZiBPYmplY3QgPyAnJyA6ICdudWxsIHByb3RvdHlwZSc7XG4gICAgICAgIHZhciBzdHJpbmdUYWcgPSAhaXNQbGFpbk9iamVjdCAmJiB0b1N0cmluZ1RhZyAmJiBPYmplY3Qob2JqKSA9PT0gb2JqICYmIHRvU3RyaW5nVGFnIGluIG9iaiA/ICRzbGljZS5jYWxsKHRvU3RyKG9iaiksIDgsIC0xKSA6IHByb3RvVGFnID8gJ09iamVjdCcgOiAnJztcbiAgICAgICAgdmFyIGNvbnN0cnVjdG9yVGFnID0gaXNQbGFpbk9iamVjdCB8fCB0eXBlb2Ygb2JqLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nID8gJycgOiBvYmouY29uc3RydWN0b3IubmFtZSA/IG9iai5jb25zdHJ1Y3Rvci5uYW1lICsgJyAnIDogJyc7XG4gICAgICAgIHZhciB0YWcgPSBjb25zdHJ1Y3RvclRhZyArIChzdHJpbmdUYWcgfHwgcHJvdG9UYWcgPyAnWycgKyAkam9pbi5jYWxsKCRjb25jYXQuY2FsbChbXSwgc3RyaW5nVGFnIHx8IFtdLCBwcm90b1RhZyB8fCBbXSksICc6ICcpICsgJ10gJyA6ICcnKTtcbiAgICAgICAgaWYgKHlzLmxlbmd0aCA9PT0gMCkgeyByZXR1cm4gdGFnICsgJ3t9JzsgfVxuICAgICAgICBpZiAoaW5kZW50KSB7XG4gICAgICAgICAgICByZXR1cm4gdGFnICsgJ3snICsgaW5kZW50ZWRKb2luKHlzLCBpbmRlbnQpICsgJ30nO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0YWcgKyAneyAnICsgJGpvaW4uY2FsbCh5cywgJywgJykgKyAnIH0nO1xuICAgIH1cbiAgICByZXR1cm4gU3RyaW5nKG9iaik7XG59O1xuXG5mdW5jdGlvbiB3cmFwUXVvdGVzKHMsIGRlZmF1bHRTdHlsZSwgb3B0cykge1xuICAgIHZhciBzdHlsZSA9IG9wdHMucXVvdGVTdHlsZSB8fCBkZWZhdWx0U3R5bGU7XG4gICAgdmFyIHF1b3RlQ2hhciA9IHF1b3Rlc1tzdHlsZV07XG4gICAgcmV0dXJuIHF1b3RlQ2hhciArIHMgKyBxdW90ZUNoYXI7XG59XG5cbmZ1bmN0aW9uIHF1b3RlKHMpIHtcbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChTdHJpbmcocyksIC9cIi9nLCAnJnF1b3Q7Jyk7XG59XG5cbmZ1bmN0aW9uIGlzQXJyYXkob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBBcnJheV0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNEYXRlKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgRGF0ZV0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNSZWdFeHAob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBSZWdFeHBdJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzRXJyb3Iob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBFcnJvcl0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNTdHJpbmcob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBTdHJpbmddJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzTnVtYmVyKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgTnVtYmVyXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc0Jvb2xlYW4ob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBCb29sZWFuXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5cbi8vIFN5bWJvbCBhbmQgQmlnSW50IGRvIGhhdmUgU3ltYm9sLnRvU3RyaW5nVGFnIGJ5IHNwZWMsIHNvIHRoYXQgY2FuJ3QgYmUgdXNlZCB0byBlbGltaW5hdGUgZmFsc2UgcG9zaXRpdmVzXG5mdW5jdGlvbiBpc1N5bWJvbChvYmopIHtcbiAgICBpZiAoaGFzU2hhbW1lZFN5bWJvbHMpIHtcbiAgICAgICAgcmV0dXJuIG9iaiAmJiB0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBvYmogaW5zdGFuY2VvZiBTeW1ib2w7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnc3ltYm9sJykge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgIXN5bVRvU3RyaW5nKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNCaWdJbnQob2JqKSB7XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgIWJpZ0ludFZhbHVlT2YpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBiaWdJbnRWYWx1ZU9mLmNhbGwob2JqKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbnZhciBoYXNPd24gPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5IHx8IGZ1bmN0aW9uIChrZXkpIHsgcmV0dXJuIGtleSBpbiB0aGlzOyB9O1xuZnVuY3Rpb24gaGFzKG9iaiwga2V5KSB7XG4gICAgcmV0dXJuIGhhc093bi5jYWxsKG9iaiwga2V5KTtcbn1cblxuZnVuY3Rpb24gdG9TdHIob2JqKSB7XG4gICAgcmV0dXJuIG9iamVjdFRvU3RyaW5nLmNhbGwob2JqKTtcbn1cblxuZnVuY3Rpb24gbmFtZU9mKGYpIHtcbiAgICBpZiAoZi5uYW1lKSB7IHJldHVybiBmLm5hbWU7IH1cbiAgICB2YXIgbSA9ICRtYXRjaC5jYWxsKGZ1bmN0aW9uVG9TdHJpbmcuY2FsbChmKSwgL15mdW5jdGlvblxccyooW1xcdyRdKykvKTtcbiAgICBpZiAobSkgeyByZXR1cm4gbVsxXTsgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBpbmRleE9mKHhzLCB4KSB7XG4gICAgaWYgKHhzLmluZGV4T2YpIHsgcmV0dXJuIHhzLmluZGV4T2YoeCk7IH1cbiAgICBmb3IgKHZhciBpID0gMCwgbCA9IHhzLmxlbmd0aDsgaSA8IGw7IGkrKykge1xuICAgICAgICBpZiAoeHNbaV0gPT09IHgpIHsgcmV0dXJuIGk7IH1cbiAgICB9XG4gICAgcmV0dXJuIC0xO1xufVxuXG5mdW5jdGlvbiBpc01hcCh4KSB7XG4gICAgaWYgKCFtYXBTaXplIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIG1hcFNpemUuY2FsbCh4KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHNldFNpemUuY2FsbCh4KTtcbiAgICAgICAgfSBjYXRjaCAocykge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBNYXA7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtNYXAoeCkge1xuICAgIGlmICghd2Vha01hcEhhcyB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICB3ZWFrTWFwSGFzLmNhbGwoeCwgd2Vha01hcEhhcyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB3ZWFrU2V0SGFzLmNhbGwoeCwgd2Vha1NldEhhcyk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgV2Vha01hcDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzV2Vha1JlZih4KSB7XG4gICAgaWYgKCF3ZWFrUmVmRGVyZWYgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha1JlZkRlcmVmLmNhbGwoeCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1NldCh4KSB7XG4gICAgaWYgKCFzZXRTaXplIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHNldFNpemUuY2FsbCh4KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIG1hcFNpemUuY2FsbCh4KTtcbiAgICAgICAgfSBjYXRjaCAobSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBTZXQ7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtTZXQoeCkge1xuICAgIGlmICghd2Vha1NldEhhcyB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICB3ZWFrU2V0SGFzLmNhbGwoeCwgd2Vha1NldEhhcyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB3ZWFrTWFwSGFzLmNhbGwoeCwgd2Vha01hcEhhcyk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgV2Vha1NldDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzRWxlbWVudCh4KSB7XG4gICAgaWYgKCF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0JykgeyByZXR1cm4gZmFsc2U7IH1cbiAgICBpZiAodHlwZW9mIEhUTUxFbGVtZW50ICE9PSAndW5kZWZpbmVkJyAmJiB4IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiB0eXBlb2YgeC5ub2RlTmFtZSA9PT0gJ3N0cmluZycgJiYgdHlwZW9mIHguZ2V0QXR0cmlidXRlID09PSAnZnVuY3Rpb24nO1xufVxuXG5mdW5jdGlvbiBpbnNwZWN0U3RyaW5nKHN0ciwgb3B0cykge1xuICAgIGlmIChzdHIubGVuZ3RoID4gb3B0cy5tYXhTdHJpbmdMZW5ndGgpIHtcbiAgICAgICAgdmFyIHJlbWFpbmluZyA9IHN0ci5sZW5ndGggLSBvcHRzLm1heFN0cmluZ0xlbmd0aDtcbiAgICAgICAgdmFyIHRyYWlsZXIgPSAnLi4uICcgKyByZW1haW5pbmcgKyAnIG1vcmUgY2hhcmFjdGVyJyArIChyZW1haW5pbmcgPiAxID8gJ3MnIDogJycpO1xuICAgICAgICByZXR1cm4gaW5zcGVjdFN0cmluZygkc2xpY2UuY2FsbChzdHIsIDAsIG9wdHMubWF4U3RyaW5nTGVuZ3RoKSwgb3B0cykgKyB0cmFpbGVyO1xuICAgIH1cbiAgICB2YXIgcXVvdGVSRSA9IHF1b3RlUkVzW29wdHMucXVvdGVTdHlsZSB8fCAnc2luZ2xlJ107XG4gICAgcXVvdGVSRS5sYXN0SW5kZXggPSAwO1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1jb250cm9sLXJlZ2V4XG4gICAgdmFyIHMgPSAkcmVwbGFjZS5jYWxsKCRyZXBsYWNlLmNhbGwoc3RyLCBxdW90ZVJFLCAnXFxcXCQxJyksIC9bXFx4MDAtXFx4MWZdL2csIGxvd2J5dGUpO1xuICAgIHJldHVybiB3cmFwUXVvdGVzKHMsICdzaW5nbGUnLCBvcHRzKTtcbn1cblxuZnVuY3Rpb24gbG93Ynl0ZShjKSB7XG4gICAgdmFyIG4gPSBjLmNoYXJDb2RlQXQoMCk7XG4gICAgdmFyIHggPSB7XG4gICAgICAgIDg6ICdiJyxcbiAgICAgICAgOTogJ3QnLFxuICAgICAgICAxMDogJ24nLFxuICAgICAgICAxMjogJ2YnLFxuICAgICAgICAxMzogJ3InXG4gICAgfVtuXTtcbiAgICBpZiAoeCkgeyByZXR1cm4gJ1xcXFwnICsgeDsgfVxuICAgIHJldHVybiAnXFxcXHgnICsgKG4gPCAweDEwID8gJzAnIDogJycpICsgJHRvVXBwZXJDYXNlLmNhbGwobi50b1N0cmluZygxNikpO1xufVxuXG5mdW5jdGlvbiBtYXJrQm94ZWQoc3RyKSB7XG4gICAgcmV0dXJuICdPYmplY3QoJyArIHN0ciArICcpJztcbn1cblxuZnVuY3Rpb24gd2Vha0NvbGxlY3Rpb25PZih0eXBlKSB7XG4gICAgcmV0dXJuIHR5cGUgKyAnIHsgPyB9Jztcbn1cblxuZnVuY3Rpb24gY29sbGVjdGlvbk9mKHR5cGUsIHNpemUsIGVudHJpZXMsIGluZGVudCkge1xuICAgIHZhciBqb2luZWRFbnRyaWVzID0gaW5kZW50ID8gaW5kZW50ZWRKb2luKGVudHJpZXMsIGluZGVudCkgOiAkam9pbi5jYWxsKGVudHJpZXMsICcsICcpO1xuICAgIHJldHVybiB0eXBlICsgJyAoJyArIHNpemUgKyAnKSB7JyArIGpvaW5lZEVudHJpZXMgKyAnfSc7XG59XG5cbmZ1bmN0aW9uIHNpbmdsZUxpbmVWYWx1ZXMoeHMpIHtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHhzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChpbmRleE9mKHhzW2ldLCAnXFxuJykgPj0gMCkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xufVxuXG5mdW5jdGlvbiBnZXRJbmRlbnQob3B0cywgZGVwdGgpIHtcbiAgICB2YXIgYmFzZUluZGVudDtcbiAgICBpZiAob3B0cy5pbmRlbnQgPT09ICdcXHQnKSB7XG4gICAgICAgIGJhc2VJbmRlbnQgPSAnXFx0JztcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBvcHRzLmluZGVudCA9PT0gJ251bWJlcicgJiYgb3B0cy5pbmRlbnQgPiAwKSB7XG4gICAgICAgIGJhc2VJbmRlbnQgPSAkam9pbi5jYWxsKEFycmF5KG9wdHMuaW5kZW50ICsgMSksICcgJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICAgIGJhc2U6IGJhc2VJbmRlbnQsXG4gICAgICAgIHByZXY6ICRqb2luLmNhbGwoQXJyYXkoZGVwdGggKyAxKSwgYmFzZUluZGVudClcbiAgICB9O1xufVxuXG5mdW5jdGlvbiBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkge1xuICAgIGlmICh4cy5sZW5ndGggPT09IDApIHsgcmV0dXJuICcnOyB9XG4gICAgdmFyIGxpbmVKb2luZXIgPSAnXFxuJyArIGluZGVudC5wcmV2ICsgaW5kZW50LmJhc2U7XG4gICAgcmV0dXJuIGxpbmVKb2luZXIgKyAkam9pbi5jYWxsKHhzLCAnLCcgKyBsaW5lSm9pbmVyKSArICdcXG4nICsgaW5kZW50LnByZXY7XG59XG5cbmZ1bmN0aW9uIGFyck9iaktleXMob2JqLCBpbnNwZWN0KSB7XG4gICAgdmFyIGlzQXJyID0gaXNBcnJheShvYmopO1xuICAgIHZhciB4cyA9IFtdO1xuICAgIGlmIChpc0Fycikge1xuICAgICAgICB4cy5sZW5ndGggPSBvYmoubGVuZ3RoO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IG9iai5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgeHNbaV0gPSBoYXMob2JqLCBpKSA/IGluc3BlY3Qob2JqW2ldLCBvYmopIDogJyc7XG4gICAgICAgIH1cbiAgICB9XG4gICAgdmFyIHN5bXMgPSB0eXBlb2YgZ09QUyA9PT0gJ2Z1bmN0aW9uJyA/IGdPUFMob2JqKSA6IFtdO1xuICAgIHZhciBzeW1NYXA7XG4gICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzKSB7XG4gICAgICAgIHN5bU1hcCA9IHt9O1xuICAgICAgICBmb3IgKHZhciBrID0gMDsgayA8IHN5bXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgICAgIHN5bU1hcFsnJCcgKyBzeW1zW2tdXSA9IHN5bXNba107XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqKSB7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXhcbiAgICAgICAgaWYgKCFoYXMob2JqLCBrZXkpKSB7IGNvbnRpbnVlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLWNvbnRpbnVlXG4gICAgICAgIGlmIChpc0FyciAmJiBTdHJpbmcoTnVtYmVyKGtleSkpID09PSBrZXkgJiYga2V5IDwgb2JqLmxlbmd0aCkgeyBjb250aW51ZTsgfSAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4LCBuby1jb250aW51ZVxuICAgICAgICBpZiAoaGFzU2hhbW1lZFN5bWJvbHMgJiYgc3ltTWFwWyckJyArIGtleV0gaW5zdGFuY2VvZiBTeW1ib2wpIHtcbiAgICAgICAgICAgIC8vIHRoaXMgaXMgdG8gcHJldmVudCBzaGFtbWVkIFN5bWJvbHMsIHdoaWNoIGFyZSBzdG9yZWQgYXMgc3RyaW5ncywgZnJvbSBiZWluZyBpbmNsdWRlZCBpbiB0aGUgc3RyaW5nIGtleSBzZWN0aW9uXG4gICAgICAgICAgICBjb250aW51ZTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tY29udGludWVcbiAgICAgICAgfSBlbHNlIGlmICgkdGVzdC5jYWxsKC9bXlxcdyRdLywga2V5KSkge1xuICAgICAgICAgICAgeHMucHVzaChpbnNwZWN0KGtleSwgb2JqKSArICc6ICcgKyBpbnNwZWN0KG9ialtrZXldLCBvYmopKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHhzLnB1c2goa2V5ICsgJzogJyArIGluc3BlY3Qob2JqW2tleV0sIG9iaikpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZ09QUyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IHN5bXMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIGlmIChpc0VudW1lcmFibGUuY2FsbChvYmosIHN5bXNbal0pKSB7XG4gICAgICAgICAgICAgICAgeHMucHVzaCgnWycgKyBpbnNwZWN0KHN5bXNbal0pICsgJ106ICcgKyBpbnNwZWN0KG9ialtzeW1zW2pdXSwgb2JqKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHhzO1xufVxuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIEdldEludHJpbnNpYyA9IHJlcXVpcmUoJ2dldC1pbnRyaW5zaWMnKTtcbnZhciBjYWxsQm91bmQgPSByZXF1aXJlKCdjYWxsLWJpbmQvY2FsbEJvdW5kJyk7XG52YXIgaW5zcGVjdCA9IHJlcXVpcmUoJ29iamVjdC1pbnNwZWN0Jyk7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkV2Vha01hcCA9IEdldEludHJpbnNpYygnJVdlYWtNYXAlJywgdHJ1ZSk7XG52YXIgJE1hcCA9IEdldEludHJpbnNpYygnJU1hcCUnLCB0cnVlKTtcblxudmFyICR3ZWFrTWFwR2V0ID0gY2FsbEJvdW5kKCdXZWFrTWFwLnByb3RvdHlwZS5nZXQnLCB0cnVlKTtcbnZhciAkd2Vha01hcFNldCA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuc2V0JywgdHJ1ZSk7XG52YXIgJHdlYWtNYXBIYXMgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmhhcycsIHRydWUpO1xudmFyICRtYXBHZXQgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuZ2V0JywgdHJ1ZSk7XG52YXIgJG1hcFNldCA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5zZXQnLCB0cnVlKTtcbnZhciAkbWFwSGFzID0gY2FsbEJvdW5kKCdNYXAucHJvdG90eXBlLmhhcycsIHRydWUpO1xuXG4vKlxuKiBUaGlzIGZ1bmN0aW9uIHRyYXZlcnNlcyB0aGUgbGlzdCByZXR1cm5pbmcgdGhlIG5vZGUgY29ycmVzcG9uZGluZyB0byB0aGUgZ2l2ZW4ga2V5LlxuKlxuKiBUaGF0IG5vZGUgaXMgYWxzbyBtb3ZlZCB0byB0aGUgaGVhZCBvZiB0aGUgbGlzdCwgc28gdGhhdCBpZiBpdCdzIGFjY2Vzc2VkIGFnYWluIHdlIGRvbid0IG5lZWQgdG8gdHJhdmVyc2UgdGhlIHdob2xlIGxpc3QuIEJ5IGRvaW5nIHNvLCBhbGwgdGhlIHJlY2VudGx5IHVzZWQgbm9kZXMgY2FuIGJlIGFjY2Vzc2VkIHJlbGF0aXZlbHkgcXVpY2tseS5cbiovXG4vKiogQHR5cGUge2ltcG9ydCgnLicpLmxpc3RHZXROb2RlfSAqL1xudmFyIGxpc3RHZXROb2RlID0gZnVuY3Rpb24gKGxpc3QsIGtleSkgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG5cdC8qKiBAdHlwZSB7dHlwZW9mIGxpc3QgfCBOb25OdWxsYWJsZTwodHlwZW9mIGxpc3QpWyduZXh0J10+fSAqL1xuXHR2YXIgcHJldiA9IGxpc3Q7XG5cdC8qKiBAdHlwZSB7KHR5cGVvZiBsaXN0KVsnbmV4dCddfSAqL1xuXHR2YXIgY3Vycjtcblx0Zm9yICg7IChjdXJyID0gcHJldi5uZXh0KSAhPT0gbnVsbDsgcHJldiA9IGN1cnIpIHtcblx0XHRpZiAoY3Vyci5rZXkgPT09IGtleSkge1xuXHRcdFx0cHJldi5uZXh0ID0gY3Vyci5uZXh0O1xuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0Y3Vyci5uZXh0ID0gLyoqIEB0eXBlIHtOb25OdWxsYWJsZTx0eXBlb2YgbGlzdC5uZXh0Pn0gKi8gKGxpc3QubmV4dCk7XG5cdFx0XHRsaXN0Lm5leHQgPSBjdXJyOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXBhcmFtLXJlYXNzaWduXG5cdFx0XHRyZXR1cm4gY3Vycjtcblx0XHR9XG5cdH1cbn07XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJykubGlzdEdldH0gKi9cbnZhciBsaXN0R2V0ID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSkge1xuXHR2YXIgbm9kZSA9IGxpc3RHZXROb2RlKG9iamVjdHMsIGtleSk7XG5cdHJldHVybiBub2RlICYmIG5vZGUudmFsdWU7XG59O1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKS5saXN0U2V0fSAqL1xudmFyIGxpc3RTZXQgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5LCB2YWx1ZSkge1xuXHR2YXIgbm9kZSA9IGxpc3RHZXROb2RlKG9iamVjdHMsIGtleSk7XG5cdGlmIChub2RlKSB7XG5cdFx0bm9kZS52YWx1ZSA9IHZhbHVlO1xuXHR9IGVsc2Uge1xuXHRcdC8vIFByZXBlbmQgdGhlIG5ldyBub2RlIHRvIHRoZSBiZWdpbm5pbmcgb2YgdGhlIGxpc3Rcblx0XHRvYmplY3RzLm5leHQgPSAvKiogQHR5cGUge2ltcG9ydCgnLicpLkxpc3ROb2RlPHR5cGVvZiB2YWx1ZT59ICovICh7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcGFyYW0tcmVhc3NpZ24sIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0a2V5OiBrZXksXG5cdFx0XHRuZXh0OiBvYmplY3RzLm5leHQsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9KTtcblx0fVxufTtcbi8qKiBAdHlwZSB7aW1wb3J0KCcuJykubGlzdEhhc30gKi9cbnZhciBsaXN0SGFzID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSkge1xuXHRyZXR1cm4gISFsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xufTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gZ2V0U2lkZUNoYW5uZWwoKSB7XG5cdC8qKiBAdHlwZSB7V2Vha01hcDxvYmplY3QsIHVua25vd24+fSAqLyB2YXIgJHdtO1xuXHQvKiogQHR5cGUge01hcDxvYmplY3QsIHVua25vd24+fSAqLyB2YXIgJG07XG5cdC8qKiBAdHlwZSB7aW1wb3J0KCcuJykuUm9vdE5vZGU8dW5rbm93bj59ICovIHZhciAkbztcblxuXHQvKiogQHR5cGUge2ltcG9ydCgnLicpLkNoYW5uZWx9ICovXG5cdHZhciBjaGFubmVsID0ge1xuXHRcdGFzc2VydDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCFjaGFubmVsLmhhcyhrZXkpKSB7XG5cdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdTaWRlIGNoYW5uZWwgZG9lcyBub3QgY29udGFpbiAnICsgaW5zcGVjdChrZXkpKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG5cdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRpZiAoJHdtKSB7XG5cdFx0XHRcdFx0cmV0dXJuICR3ZWFrTWFwR2V0KCR3bSwga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIGlmICgkTWFwKSB7XG5cdFx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRcdHJldHVybiAkbWFwR2V0KCRtLCBrZXkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZiAoJG8pIHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1sb25lbHktaWZcblx0XHRcdFx0XHRyZXR1cm4gbGlzdEdldCgkbywga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0sXG5cdFx0aGFzOiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRpZiAoJHdtKSB7XG5cdFx0XHRcdFx0cmV0dXJuICR3ZWFrTWFwSGFzKCR3bSwga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIGlmICgkTWFwKSB7XG5cdFx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRcdHJldHVybiAkbWFwSGFzKCRtLCBrZXkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZiAoJG8pIHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1sb25lbHktaWZcblx0XHRcdFx0XHRyZXR1cm4gbGlzdEhhcygkbywga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoa2V5LCB2YWx1ZSkge1xuXHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0aWYgKCEkd20pIHtcblx0XHRcdFx0XHQkd20gPSBuZXcgJFdlYWtNYXAoKTtcblx0XHRcdFx0fVxuXHRcdFx0XHQkd2Vha01hcFNldCgkd20sIGtleSwgdmFsdWUpO1xuXHRcdFx0fSBlbHNlIGlmICgkTWFwKSB7XG5cdFx0XHRcdGlmICghJG0pIHtcblx0XHRcdFx0XHQkbSA9IG5ldyAkTWFwKCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0JG1hcFNldCgkbSwga2V5LCB2YWx1ZSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZiAoISRvKSB7XG5cdFx0XHRcdFx0Ly8gSW5pdGlhbGl6ZSB0aGUgbGlua2VkIGxpc3QgYXMgYW4gZW1wdHkgbm9kZSwgc28gdGhhdCB3ZSBkb24ndCBoYXZlIHRvIHNwZWNpYWwtY2FzZSBoYW5kbGluZyBvZiB0aGUgZmlyc3Qgbm9kZTogd2UgY2FuIGFsd2F5cyByZWZlciB0byBpdCBhcyAocHJldmlvdXMgbm9kZSkubmV4dCwgaW5zdGVhZCBvZiBzb21ldGhpbmcgbGlrZSAobGlzdCkuaGVhZFxuXHRcdFx0XHRcdCRvID0geyBrZXk6IHt9LCBuZXh0OiBudWxsIH07XG5cdFx0XHRcdH1cblx0XHRcdFx0bGlzdFNldCgkbywga2V5LCB2YWx1ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHRyZXR1cm4gY2hhbm5lbDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgcmVwbGFjZSA9IFN0cmluZy5wcm90b3R5cGUucmVwbGFjZTtcbnZhciBwZXJjZW50VHdlbnRpZXMgPSAvJTIwL2c7XG5cbnZhciBGb3JtYXQgPSB7XG4gICAgUkZDMTczODogJ1JGQzE3MzgnLFxuICAgIFJGQzM5ODY6ICdSRkMzOTg2J1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gICAgJ2RlZmF1bHQnOiBGb3JtYXQuUkZDMzk4NixcbiAgICBmb3JtYXR0ZXJzOiB7XG4gICAgICAgIFJGQzE3Mzg6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgcmV0dXJuIHJlcGxhY2UuY2FsbCh2YWx1ZSwgcGVyY2VudFR3ZW50aWVzLCAnKycpO1xuICAgICAgICB9LFxuICAgICAgICBSRkMzOTg2OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICAgIHJldHVybiBTdHJpbmcodmFsdWUpO1xuICAgICAgICB9XG4gICAgfSxcbiAgICBSRkMxNzM4OiBGb3JtYXQuUkZDMTczOCxcbiAgICBSRkMzOTg2OiBGb3JtYXQuUkZDMzk4NlxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBmb3JtYXRzID0gcmVxdWlyZSgnLi9mb3JtYXRzJyk7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xuXG52YXIgaGV4VGFibGUgPSAoZnVuY3Rpb24gKCkge1xuICAgIHZhciBhcnJheSA9IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgMjU2OyArK2kpIHtcbiAgICAgICAgYXJyYXkucHVzaCgnJScgKyAoKGkgPCAxNiA/ICcwJyA6ICcnKSArIGkudG9TdHJpbmcoMTYpKS50b1VwcGVyQ2FzZSgpKTtcbiAgICB9XG5cbiAgICByZXR1cm4gYXJyYXk7XG59KCkpO1xuXG52YXIgY29tcGFjdFF1ZXVlID0gZnVuY3Rpb24gY29tcGFjdFF1ZXVlKHF1ZXVlKSB7XG4gICAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgdmFyIGl0ZW0gPSBxdWV1ZS5wb3AoKTtcbiAgICAgICAgdmFyIG9iaiA9IGl0ZW0ub2JqW2l0ZW0ucHJvcF07XG5cbiAgICAgICAgaWYgKGlzQXJyYXkob2JqKSkge1xuICAgICAgICAgICAgdmFyIGNvbXBhY3RlZCA9IFtdO1xuXG4gICAgICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IG9iai5sZW5ndGg7ICsraikge1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2Ygb2JqW2pdICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgICAgICBjb21wYWN0ZWQucHVzaChvYmpbal0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaXRlbS5vYmpbaXRlbS5wcm9wXSA9IGNvbXBhY3RlZDtcbiAgICAgICAgfVxuICAgIH1cbn07XG5cbnZhciBhcnJheVRvT2JqZWN0ID0gZnVuY3Rpb24gYXJyYXlUb09iamVjdChzb3VyY2UsIG9wdGlvbnMpIHtcbiAgICB2YXIgb2JqID0gb3B0aW9ucyAmJiBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHNvdXJjZS5sZW5ndGg7ICsraSkge1xuICAgICAgICBpZiAodHlwZW9mIHNvdXJjZVtpXSAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIG9ialtpXSA9IHNvdXJjZVtpXTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBvYmo7XG59O1xuXG52YXIgbWVyZ2UgPSBmdW5jdGlvbiBtZXJnZSh0YXJnZXQsIHNvdXJjZSwgb3B0aW9ucykge1xuICAgIC8qIGVzbGludCBuby1wYXJhbS1yZWFzc2lnbjogMCAqL1xuICAgIGlmICghc291cmNlKSB7XG4gICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBzb3VyY2UgIT09ICdvYmplY3QnKSB7XG4gICAgICAgIGlmIChpc0FycmF5KHRhcmdldCkpIHtcbiAgICAgICAgICAgIHRhcmdldC5wdXNoKHNvdXJjZSk7XG4gICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0ICYmIHR5cGVvZiB0YXJnZXQgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICBpZiAoKG9wdGlvbnMgJiYgKG9wdGlvbnMucGxhaW5PYmplY3RzIHx8IG9wdGlvbnMuYWxsb3dQcm90b3R5cGVzKSkgfHwgIWhhcy5jYWxsKE9iamVjdC5wcm90b3R5cGUsIHNvdXJjZSkpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRbc291cmNlXSA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gW3RhcmdldCwgc291cmNlXTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgfVxuXG4gICAgaWYgKCF0YXJnZXQgfHwgdHlwZW9mIHRhcmdldCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIFt0YXJnZXRdLmNvbmNhdChzb3VyY2UpO1xuICAgIH1cblxuICAgIHZhciBtZXJnZVRhcmdldCA9IHRhcmdldDtcbiAgICBpZiAoaXNBcnJheSh0YXJnZXQpICYmICFpc0FycmF5KHNvdXJjZSkpIHtcbiAgICAgICAgbWVyZ2VUYXJnZXQgPSBhcnJheVRvT2JqZWN0KHRhcmdldCwgb3B0aW9ucyk7XG4gICAgfVxuXG4gICAgaWYgKGlzQXJyYXkodGFyZ2V0KSAmJiBpc0FycmF5KHNvdXJjZSkpIHtcbiAgICAgICAgc291cmNlLmZvckVhY2goZnVuY3Rpb24gKGl0ZW0sIGkpIHtcbiAgICAgICAgICAgIGlmIChoYXMuY2FsbCh0YXJnZXQsIGkpKSB7XG4gICAgICAgICAgICAgICAgdmFyIHRhcmdldEl0ZW0gPSB0YXJnZXRbaV07XG4gICAgICAgICAgICAgICAgaWYgKHRhcmdldEl0ZW0gJiYgdHlwZW9mIHRhcmdldEl0ZW0gPT09ICdvYmplY3QnICYmIGl0ZW0gJiYgdHlwZW9mIGl0ZW0gPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFtpXSA9IG1lcmdlKHRhcmdldEl0ZW0sIGl0ZW0sIG9wdGlvbnMpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldC5wdXNoKGl0ZW0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0W2ldID0gaXRlbTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0YXJnZXQ7XG4gICAgfVxuXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKHNvdXJjZSkucmVkdWNlKGZ1bmN0aW9uIChhY2MsIGtleSkge1xuICAgICAgICB2YXIgdmFsdWUgPSBzb3VyY2Vba2V5XTtcblxuICAgICAgICBpZiAoaGFzLmNhbGwoYWNjLCBrZXkpKSB7XG4gICAgICAgICAgICBhY2Nba2V5XSA9IG1lcmdlKGFjY1trZXldLCB2YWx1ZSwgb3B0aW9ucyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhY2Nba2V5XSA9IHZhbHVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBhY2M7XG4gICAgfSwgbWVyZ2VUYXJnZXQpO1xufTtcblxudmFyIGFzc2lnbiA9IGZ1bmN0aW9uIGFzc2lnblNpbmdsZVNvdXJjZSh0YXJnZXQsIHNvdXJjZSkge1xuICAgIHJldHVybiBPYmplY3Qua2V5cyhzb3VyY2UpLnJlZHVjZShmdW5jdGlvbiAoYWNjLCBrZXkpIHtcbiAgICAgICAgYWNjW2tleV0gPSBzb3VyY2Vba2V5XTtcbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCB0YXJnZXQpO1xufTtcblxudmFyIGRlY29kZSA9IGZ1bmN0aW9uIChzdHIsIGRlY29kZXIsIGNoYXJzZXQpIHtcbiAgICB2YXIgc3RyV2l0aG91dFBsdXMgPSBzdHIucmVwbGFjZSgvXFwrL2csICcgJyk7XG4gICAgaWYgKGNoYXJzZXQgPT09ICdpc28tODg1OS0xJykge1xuICAgICAgICAvLyB1bmVzY2FwZSBuZXZlciB0aHJvd3MsIG5vIHRyeS4uLmNhdGNoIG5lZWRlZDpcbiAgICAgICAgcmV0dXJuIHN0cldpdGhvdXRQbHVzLnJlcGxhY2UoLyVbMC05YS1mXXsyfS9naSwgdW5lc2NhcGUpO1xuICAgIH1cbiAgICAvLyB1dGYtOFxuICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBkZWNvZGVVUklDb21wb25lbnQoc3RyV2l0aG91dFBsdXMpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgcmV0dXJuIHN0cldpdGhvdXRQbHVzO1xuICAgIH1cbn07XG5cbnZhciBlbmNvZGUgPSBmdW5jdGlvbiBlbmNvZGUoc3RyLCBkZWZhdWx0RW5jb2RlciwgY2hhcnNldCwga2luZCwgZm9ybWF0KSB7XG4gICAgLy8gVGhpcyBjb2RlIHdhcyBvcmlnaW5hbGx5IHdyaXR0ZW4gYnkgQnJpYW4gV2hpdGUgKG1zY2RleCkgZm9yIHRoZSBpby5qcyBjb3JlIHF1ZXJ5c3RyaW5nIGxpYnJhcnkuXG4gICAgLy8gSXQgaGFzIGJlZW4gYWRhcHRlZCBoZXJlIGZvciBzdHJpY3RlciBhZGhlcmVuY2UgdG8gUkZDIDM5ODZcbiAgICBpZiAoc3RyLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICByZXR1cm4gc3RyO1xuICAgIH1cblxuICAgIHZhciBzdHJpbmcgPSBzdHI7XG4gICAgaWYgKHR5cGVvZiBzdHIgPT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHN0cmluZyA9IFN5bWJvbC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzdHIpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHN0ciAhPT0gJ3N0cmluZycpIHtcbiAgICAgICAgc3RyaW5nID0gU3RyaW5nKHN0cik7XG4gICAgfVxuXG4gICAgaWYgKGNoYXJzZXQgPT09ICdpc28tODg1OS0xJykge1xuICAgICAgICByZXR1cm4gZXNjYXBlKHN0cmluZykucmVwbGFjZSgvJXVbMC05YS1mXXs0fS9naSwgZnVuY3Rpb24gKCQwKSB7XG4gICAgICAgICAgICByZXR1cm4gJyUyNiUyMycgKyBwYXJzZUludCgkMC5zbGljZSgyKSwgMTYpICsgJyUzQic7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHZhciBvdXQgPSAnJztcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHN0cmluZy5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIgYyA9IHN0cmluZy5jaGFyQ29kZUF0KGkpO1xuXG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIGMgPT09IDB4MkQgLy8gLVxuICAgICAgICAgICAgfHwgYyA9PT0gMHgyRSAvLyAuXG4gICAgICAgICAgICB8fCBjID09PSAweDVGIC8vIF9cbiAgICAgICAgICAgIHx8IGMgPT09IDB4N0UgLy8gflxuICAgICAgICAgICAgfHwgKGMgPj0gMHgzMCAmJiBjIDw9IDB4MzkpIC8vIDAtOVxuICAgICAgICAgICAgfHwgKGMgPj0gMHg0MSAmJiBjIDw9IDB4NUEpIC8vIGEtelxuICAgICAgICAgICAgfHwgKGMgPj0gMHg2MSAmJiBjIDw9IDB4N0EpIC8vIEEtWlxuICAgICAgICAgICAgfHwgKGZvcm1hdCA9PT0gZm9ybWF0cy5SRkMxNzM4ICYmIChjID09PSAweDI4IHx8IGMgPT09IDB4MjkpKSAvLyAoIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBvdXQgKz0gc3RyaW5nLmNoYXJBdChpKTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGMgPCAweDgwKSB7XG4gICAgICAgICAgICBvdXQgPSBvdXQgKyBoZXhUYWJsZVtjXTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGMgPCAweDgwMCkge1xuICAgICAgICAgICAgb3V0ID0gb3V0ICsgKGhleFRhYmxlWzB4QzAgfCAoYyA+PiA2KV0gKyBoZXhUYWJsZVsweDgwIHwgKGMgJiAweDNGKV0pO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYyA8IDB4RDgwMCB8fCBjID49IDB4RTAwMCkge1xuICAgICAgICAgICAgb3V0ID0gb3V0ICsgKGhleFRhYmxlWzB4RTAgfCAoYyA+PiAxMildICsgaGV4VGFibGVbMHg4MCB8ICgoYyA+PiA2KSAmIDB4M0YpXSArIGhleFRhYmxlWzB4ODAgfCAoYyAmIDB4M0YpXSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGkgKz0gMTtcbiAgICAgICAgYyA9IDB4MTAwMDAgKyAoKChjICYgMHgzRkYpIDw8IDEwKSB8IChzdHJpbmcuY2hhckNvZGVBdChpKSAmIDB4M0ZGKSk7XG4gICAgICAgIC8qIGVzbGludCBvcGVyYXRvci1saW5lYnJlYWs6IFsyLCBcImJlZm9yZVwiXSAqL1xuICAgICAgICBvdXQgKz0gaGV4VGFibGVbMHhGMCB8IChjID4+IDE4KV1cbiAgICAgICAgICAgICsgaGV4VGFibGVbMHg4MCB8ICgoYyA+PiAxMikgJiAweDNGKV1cbiAgICAgICAgICAgICsgaGV4VGFibGVbMHg4MCB8ICgoYyA+PiA2KSAmIDB4M0YpXVxuICAgICAgICAgICAgKyBoZXhUYWJsZVsweDgwIHwgKGMgJiAweDNGKV07XG4gICAgfVxuXG4gICAgcmV0dXJuIG91dDtcbn07XG5cbnZhciBjb21wYWN0ID0gZnVuY3Rpb24gY29tcGFjdCh2YWx1ZSkge1xuICAgIHZhciBxdWV1ZSA9IFt7IG9iajogeyBvOiB2YWx1ZSB9LCBwcm9wOiAnbycgfV07XG4gICAgdmFyIHJlZnMgPSBbXTtcblxuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgcXVldWUubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGl0ZW0gPSBxdWV1ZVtpXTtcbiAgICAgICAgdmFyIG9iaiA9IGl0ZW0ub2JqW2l0ZW0ucHJvcF07XG5cbiAgICAgICAgdmFyIGtleXMgPSBPYmplY3Qua2V5cyhvYmopO1xuICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IGtleXMubGVuZ3RoOyArK2opIHtcbiAgICAgICAgICAgIHZhciBrZXkgPSBrZXlzW2pdO1xuICAgICAgICAgICAgdmFyIHZhbCA9IG9ialtrZXldO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiB2YWwgPT09ICdvYmplY3QnICYmIHZhbCAhPT0gbnVsbCAmJiByZWZzLmluZGV4T2YodmFsKSA9PT0gLTEpIHtcbiAgICAgICAgICAgICAgICBxdWV1ZS5wdXNoKHsgb2JqOiBvYmosIHByb3A6IGtleSB9KTtcbiAgICAgICAgICAgICAgICByZWZzLnB1c2godmFsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNvbXBhY3RRdWV1ZShxdWV1ZSk7XG5cbiAgICByZXR1cm4gdmFsdWU7XG59O1xuXG52YXIgaXNSZWdFeHAgPSBmdW5jdGlvbiBpc1JlZ0V4cChvYmopIHtcbiAgICByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKG9iaikgPT09ICdbb2JqZWN0IFJlZ0V4cF0nO1xufTtcblxudmFyIGlzQnVmZmVyID0gZnVuY3Rpb24gaXNCdWZmZXIob2JqKSB7XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHJldHVybiAhIShvYmouY29uc3RydWN0b3IgJiYgb2JqLmNvbnN0cnVjdG9yLmlzQnVmZmVyICYmIG9iai5jb25zdHJ1Y3Rvci5pc0J1ZmZlcihvYmopKTtcbn07XG5cbnZhciBjb21iaW5lID0gZnVuY3Rpb24gY29tYmluZShhLCBiKSB7XG4gICAgcmV0dXJuIFtdLmNvbmNhdChhLCBiKTtcbn07XG5cbnZhciBtYXliZU1hcCA9IGZ1bmN0aW9uIG1heWJlTWFwKHZhbCwgZm4pIHtcbiAgICBpZiAoaXNBcnJheSh2YWwpKSB7XG4gICAgICAgIHZhciBtYXBwZWQgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB2YWwubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgICAgIG1hcHBlZC5wdXNoKGZuKHZhbFtpXSkpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBtYXBwZWQ7XG4gICAgfVxuICAgIHJldHVybiBmbih2YWwpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gICAgYXJyYXlUb09iamVjdDogYXJyYXlUb09iamVjdCxcbiAgICBhc3NpZ246IGFzc2lnbixcbiAgICBjb21iaW5lOiBjb21iaW5lLFxuICAgIGNvbXBhY3Q6IGNvbXBhY3QsXG4gICAgZGVjb2RlOiBkZWNvZGUsXG4gICAgZW5jb2RlOiBlbmNvZGUsXG4gICAgaXNCdWZmZXI6IGlzQnVmZmVyLFxuICAgIGlzUmVnRXhwOiBpc1JlZ0V4cCxcbiAgICBtYXliZU1hcDogbWF5YmVNYXAsXG4gICAgbWVyZ2U6IG1lcmdlXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGdldFNpZGVDaGFubmVsID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsJyk7XG52YXIgdXRpbHMgPSByZXF1aXJlKCcuL3V0aWxzJyk7XG52YXIgZm9ybWF0cyA9IHJlcXVpcmUoJy4vZm9ybWF0cycpO1xudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG5cbnZhciBhcnJheVByZWZpeEdlbmVyYXRvcnMgPSB7XG4gICAgYnJhY2tldHM6IGZ1bmN0aW9uIGJyYWNrZXRzKHByZWZpeCkge1xuICAgICAgICByZXR1cm4gcHJlZml4ICsgJ1tdJztcbiAgICB9LFxuICAgIGNvbW1hOiAnY29tbWEnLFxuICAgIGluZGljZXM6IGZ1bmN0aW9uIGluZGljZXMocHJlZml4LCBrZXkpIHtcbiAgICAgICAgcmV0dXJuIHByZWZpeCArICdbJyArIGtleSArICddJztcbiAgICB9LFxuICAgIHJlcGVhdDogZnVuY3Rpb24gcmVwZWF0KHByZWZpeCkge1xuICAgICAgICByZXR1cm4gcHJlZml4O1xuICAgIH1cbn07XG5cbnZhciBpc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcbnZhciBwdXNoID0gQXJyYXkucHJvdG90eXBlLnB1c2g7XG52YXIgcHVzaFRvQXJyYXkgPSBmdW5jdGlvbiAoYXJyLCB2YWx1ZU9yQXJyYXkpIHtcbiAgICBwdXNoLmFwcGx5KGFyciwgaXNBcnJheSh2YWx1ZU9yQXJyYXkpID8gdmFsdWVPckFycmF5IDogW3ZhbHVlT3JBcnJheV0pO1xufTtcblxudmFyIHRvSVNPID0gRGF0ZS5wcm90b3R5cGUudG9JU09TdHJpbmc7XG5cbnZhciBkZWZhdWx0Rm9ybWF0ID0gZm9ybWF0c1snZGVmYXVsdCddO1xudmFyIGRlZmF1bHRzID0ge1xuICAgIGFkZFF1ZXJ5UHJlZml4OiBmYWxzZSxcbiAgICBhbGxvd0RvdHM6IGZhbHNlLFxuICAgIGNoYXJzZXQ6ICd1dGYtOCcsXG4gICAgY2hhcnNldFNlbnRpbmVsOiBmYWxzZSxcbiAgICBkZWxpbWl0ZXI6ICcmJyxcbiAgICBlbmNvZGU6IHRydWUsXG4gICAgZW5jb2RlcjogdXRpbHMuZW5jb2RlLFxuICAgIGVuY29kZVZhbHVlc09ubHk6IGZhbHNlLFxuICAgIGZvcm1hdDogZGVmYXVsdEZvcm1hdCxcbiAgICBmb3JtYXR0ZXI6IGZvcm1hdHMuZm9ybWF0dGVyc1tkZWZhdWx0Rm9ybWF0XSxcbiAgICAvLyBkZXByZWNhdGVkXG4gICAgaW5kaWNlczogZmFsc2UsXG4gICAgc2VyaWFsaXplRGF0ZTogZnVuY3Rpb24gc2VyaWFsaXplRGF0ZShkYXRlKSB7XG4gICAgICAgIHJldHVybiB0b0lTTy5jYWxsKGRhdGUpO1xuICAgIH0sXG4gICAgc2tpcE51bGxzOiBmYWxzZSxcbiAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IGZhbHNlXG59O1xuXG52YXIgaXNOb25OdWxsaXNoUHJpbWl0aXZlID0gZnVuY3Rpb24gaXNOb25OdWxsaXNoUHJpbWl0aXZlKHYpIHtcbiAgICByZXR1cm4gdHlwZW9mIHYgPT09ICdzdHJpbmcnXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnbnVtYmVyJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnc3ltYm9sJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ2JpZ2ludCc7XG59O1xuXG52YXIgc2VudGluZWwgPSB7fTtcblxudmFyIHN0cmluZ2lmeSA9IGZ1bmN0aW9uIHN0cmluZ2lmeShcbiAgICBvYmplY3QsXG4gICAgcHJlZml4LFxuICAgIGdlbmVyYXRlQXJyYXlQcmVmaXgsXG4gICAgY29tbWFSb3VuZFRyaXAsXG4gICAgc3RyaWN0TnVsbEhhbmRsaW5nLFxuICAgIHNraXBOdWxscyxcbiAgICBlbmNvZGVyLFxuICAgIGZpbHRlcixcbiAgICBzb3J0LFxuICAgIGFsbG93RG90cyxcbiAgICBzZXJpYWxpemVEYXRlLFxuICAgIGZvcm1hdCxcbiAgICBmb3JtYXR0ZXIsXG4gICAgZW5jb2RlVmFsdWVzT25seSxcbiAgICBjaGFyc2V0LFxuICAgIHNpZGVDaGFubmVsXG4pIHtcbiAgICB2YXIgb2JqID0gb2JqZWN0O1xuXG4gICAgdmFyIHRtcFNjID0gc2lkZUNoYW5uZWw7XG4gICAgdmFyIHN0ZXAgPSAwO1xuICAgIHZhciBmaW5kRmxhZyA9IGZhbHNlO1xuICAgIHdoaWxlICgodG1wU2MgPSB0bXBTYy5nZXQoc2VudGluZWwpKSAhPT0gdm9pZCB1bmRlZmluZWQgJiYgIWZpbmRGbGFnKSB7XG4gICAgICAgIC8vIFdoZXJlIG9iamVjdCBsYXN0IGFwcGVhcmVkIGluIHRoZSByZWYgdHJlZVxuICAgICAgICB2YXIgcG9zID0gdG1wU2MuZ2V0KG9iamVjdCk7XG4gICAgICAgIHN0ZXAgKz0gMTtcbiAgICAgICAgaWYgKHR5cGVvZiBwb3MgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBpZiAocG9zID09PSBzdGVwKSB7XG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IFJhbmdlRXJyb3IoJ0N5Y2xpYyBvYmplY3QgdmFsdWUnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgZmluZEZsYWcgPSB0cnVlOyAvLyBCcmVhayB3aGlsZVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2YgdG1wU2MuZ2V0KHNlbnRpbmVsKSA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIHN0ZXAgPSAwO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBmaWx0ZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgb2JqID0gZmlsdGVyKHByZWZpeCwgb2JqKTtcbiAgICB9IGVsc2UgaWYgKG9iaiBpbnN0YW5jZW9mIERhdGUpIHtcbiAgICAgICAgb2JqID0gc2VyaWFsaXplRGF0ZShvYmopO1xuICAgIH0gZWxzZSBpZiAoZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBpc0FycmF5KG9iaikpIHtcbiAgICAgICAgb2JqID0gdXRpbHMubWF5YmVNYXAob2JqLCBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICAgIGlmICh2YWx1ZSBpbnN0YW5jZW9mIERhdGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2VyaWFsaXplRGF0ZSh2YWx1ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gdmFsdWU7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgaWYgKHN0cmljdE51bGxIYW5kbGluZykge1xuICAgICAgICAgICAgcmV0dXJuIGVuY29kZXIgJiYgIWVuY29kZVZhbHVlc09ubHkgPyBlbmNvZGVyKHByZWZpeCwgZGVmYXVsdHMuZW5jb2RlciwgY2hhcnNldCwgJ2tleScsIGZvcm1hdCkgOiBwcmVmaXg7XG4gICAgICAgIH1cblxuICAgICAgICBvYmogPSAnJztcbiAgICB9XG5cbiAgICBpZiAoaXNOb25OdWxsaXNoUHJpbWl0aXZlKG9iaikgfHwgdXRpbHMuaXNCdWZmZXIob2JqKSkge1xuICAgICAgICBpZiAoZW5jb2Rlcikge1xuICAgICAgICAgICAgdmFyIGtleVZhbHVlID0gZW5jb2RlVmFsdWVzT25seSA/IHByZWZpeCA6IGVuY29kZXIocHJlZml4LCBkZWZhdWx0cy5lbmNvZGVyLCBjaGFyc2V0LCAna2V5JywgZm9ybWF0KTtcbiAgICAgICAgICAgIHJldHVybiBbZm9ybWF0dGVyKGtleVZhbHVlKSArICc9JyArIGZvcm1hdHRlcihlbmNvZGVyKG9iaiwgZGVmYXVsdHMuZW5jb2RlciwgY2hhcnNldCwgJ3ZhbHVlJywgZm9ybWF0KSldO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBbZm9ybWF0dGVyKHByZWZpeCkgKyAnPScgKyBmb3JtYXR0ZXIoU3RyaW5nKG9iaikpXTtcbiAgICB9XG5cbiAgICB2YXIgdmFsdWVzID0gW107XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcmV0dXJuIHZhbHVlcztcbiAgICB9XG5cbiAgICB2YXIgb2JqS2V5cztcbiAgICBpZiAoZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBpc0FycmF5KG9iaikpIHtcbiAgICAgICAgLy8gd2UgbmVlZCB0byBqb2luIGVsZW1lbnRzIGluXG4gICAgICAgIGlmIChlbmNvZGVWYWx1ZXNPbmx5ICYmIGVuY29kZXIpIHtcbiAgICAgICAgICAgIG9iaiA9IHV0aWxzLm1heWJlTWFwKG9iaiwgZW5jb2Rlcik7XG4gICAgICAgIH1cbiAgICAgICAgb2JqS2V5cyA9IFt7IHZhbHVlOiBvYmoubGVuZ3RoID4gMCA/IG9iai5qb2luKCcsJykgfHwgbnVsbCA6IHZvaWQgdW5kZWZpbmVkIH1dO1xuICAgIH0gZWxzZSBpZiAoaXNBcnJheShmaWx0ZXIpKSB7XG4gICAgICAgIG9iaktleXMgPSBmaWx0ZXI7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgdmFyIGtleXMgPSBPYmplY3Qua2V5cyhvYmopO1xuICAgICAgICBvYmpLZXlzID0gc29ydCA/IGtleXMuc29ydChzb3J0KSA6IGtleXM7XG4gICAgfVxuXG4gICAgdmFyIGFkanVzdGVkUHJlZml4ID0gY29tbWFSb3VuZFRyaXAgJiYgaXNBcnJheShvYmopICYmIG9iai5sZW5ndGggPT09IDEgPyBwcmVmaXggKyAnW10nIDogcHJlZml4O1xuXG4gICAgZm9yICh2YXIgaiA9IDA7IGogPCBvYmpLZXlzLmxlbmd0aDsgKytqKSB7XG4gICAgICAgIHZhciBrZXkgPSBvYmpLZXlzW2pdO1xuICAgICAgICB2YXIgdmFsdWUgPSB0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyAmJiB0eXBlb2Yga2V5LnZhbHVlICE9PSAndW5kZWZpbmVkJyA/IGtleS52YWx1ZSA6IG9ialtrZXldO1xuXG4gICAgICAgIGlmIChza2lwTnVsbHMgJiYgdmFsdWUgPT09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgdmFyIGtleVByZWZpeCA9IGlzQXJyYXkob2JqKVxuICAgICAgICAgICAgPyB0eXBlb2YgZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2Z1bmN0aW9uJyA/IGdlbmVyYXRlQXJyYXlQcmVmaXgoYWRqdXN0ZWRQcmVmaXgsIGtleSkgOiBhZGp1c3RlZFByZWZpeFxuICAgICAgICAgICAgOiBhZGp1c3RlZFByZWZpeCArIChhbGxvd0RvdHMgPyAnLicgKyBrZXkgOiAnWycgKyBrZXkgKyAnXScpO1xuXG4gICAgICAgIHNpZGVDaGFubmVsLnNldChvYmplY3QsIHN0ZXApO1xuICAgICAgICB2YXIgdmFsdWVTaWRlQ2hhbm5lbCA9IGdldFNpZGVDaGFubmVsKCk7XG4gICAgICAgIHZhbHVlU2lkZUNoYW5uZWwuc2V0KHNlbnRpbmVsLCBzaWRlQ2hhbm5lbCk7XG4gICAgICAgIHB1c2hUb0FycmF5KHZhbHVlcywgc3RyaW5naWZ5KFxuICAgICAgICAgICAgdmFsdWUsXG4gICAgICAgICAgICBrZXlQcmVmaXgsXG4gICAgICAgICAgICBnZW5lcmF0ZUFycmF5UHJlZml4LFxuICAgICAgICAgICAgY29tbWFSb3VuZFRyaXAsXG4gICAgICAgICAgICBzdHJpY3ROdWxsSGFuZGxpbmcsXG4gICAgICAgICAgICBza2lwTnVsbHMsXG4gICAgICAgICAgICBnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIGVuY29kZVZhbHVlc09ubHkgJiYgaXNBcnJheShvYmopID8gbnVsbCA6IGVuY29kZXIsXG4gICAgICAgICAgICBmaWx0ZXIsXG4gICAgICAgICAgICBzb3J0LFxuICAgICAgICAgICAgYWxsb3dEb3RzLFxuICAgICAgICAgICAgc2VyaWFsaXplRGF0ZSxcbiAgICAgICAgICAgIGZvcm1hdCxcbiAgICAgICAgICAgIGZvcm1hdHRlcixcbiAgICAgICAgICAgIGVuY29kZVZhbHVlc09ubHksXG4gICAgICAgICAgICBjaGFyc2V0LFxuICAgICAgICAgICAgdmFsdWVTaWRlQ2hhbm5lbFxuICAgICAgICApKTtcbiAgICB9XG5cbiAgICByZXR1cm4gdmFsdWVzO1xufTtcblxudmFyIG5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMgPSBmdW5jdGlvbiBub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zKG9wdHMpIHtcbiAgICBpZiAoIW9wdHMpIHtcbiAgICAgICAgcmV0dXJuIGRlZmF1bHRzO1xuICAgIH1cblxuICAgIGlmIChvcHRzLmVuY29kZXIgIT09IG51bGwgJiYgdHlwZW9mIG9wdHMuZW5jb2RlciAhPT0gJ3VuZGVmaW5lZCcgJiYgdHlwZW9mIG9wdHMuZW5jb2RlciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFbmNvZGVyIGhhcyB0byBiZSBhIGZ1bmN0aW9uLicpO1xuICAgIH1cblxuICAgIHZhciBjaGFyc2V0ID0gb3B0cy5jaGFyc2V0IHx8IGRlZmF1bHRzLmNoYXJzZXQ7XG4gICAgaWYgKHR5cGVvZiBvcHRzLmNoYXJzZXQgIT09ICd1bmRlZmluZWQnICYmIG9wdHMuY2hhcnNldCAhPT0gJ3V0Zi04JyAmJiBvcHRzLmNoYXJzZXQgIT09ICdpc28tODg1OS0xJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgY2hhcnNldCBvcHRpb24gbXVzdCBiZSBlaXRoZXIgdXRmLTgsIGlzby04ODU5LTEsIG9yIHVuZGVmaW5lZCcpO1xuICAgIH1cblxuICAgIHZhciBmb3JtYXQgPSBmb3JtYXRzWydkZWZhdWx0J107XG4gICAgaWYgKHR5cGVvZiBvcHRzLmZvcm1hdCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgaWYgKCFoYXMuY2FsbChmb3JtYXRzLmZvcm1hdHRlcnMsIG9wdHMuZm9ybWF0KSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVW5rbm93biBmb3JtYXQgb3B0aW9uIHByb3ZpZGVkLicpO1xuICAgICAgICB9XG4gICAgICAgIGZvcm1hdCA9IG9wdHMuZm9ybWF0O1xuICAgIH1cbiAgICB2YXIgZm9ybWF0dGVyID0gZm9ybWF0cy5mb3JtYXR0ZXJzW2Zvcm1hdF07XG5cbiAgICB2YXIgZmlsdGVyID0gZGVmYXVsdHMuZmlsdGVyO1xuICAgIGlmICh0eXBlb2Ygb3B0cy5maWx0ZXIgPT09ICdmdW5jdGlvbicgfHwgaXNBcnJheShvcHRzLmZpbHRlcikpIHtcbiAgICAgICAgZmlsdGVyID0gb3B0cy5maWx0ZXI7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgYWRkUXVlcnlQcmVmaXg6IHR5cGVvZiBvcHRzLmFkZFF1ZXJ5UHJlZml4ID09PSAnYm9vbGVhbicgPyBvcHRzLmFkZFF1ZXJ5UHJlZml4IDogZGVmYXVsdHMuYWRkUXVlcnlQcmVmaXgsXG4gICAgICAgIGFsbG93RG90czogdHlwZW9mIG9wdHMuYWxsb3dEb3RzID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmFsbG93RG90cyA6ICEhb3B0cy5hbGxvd0RvdHMsXG4gICAgICAgIGNoYXJzZXQ6IGNoYXJzZXQsXG4gICAgICAgIGNoYXJzZXRTZW50aW5lbDogdHlwZW9mIG9wdHMuY2hhcnNldFNlbnRpbmVsID09PSAnYm9vbGVhbicgPyBvcHRzLmNoYXJzZXRTZW50aW5lbCA6IGRlZmF1bHRzLmNoYXJzZXRTZW50aW5lbCxcbiAgICAgICAgZGVsaW1pdGVyOiB0eXBlb2Ygb3B0cy5kZWxpbWl0ZXIgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuZGVsaW1pdGVyIDogb3B0cy5kZWxpbWl0ZXIsXG4gICAgICAgIGVuY29kZTogdHlwZW9mIG9wdHMuZW5jb2RlID09PSAnYm9vbGVhbicgPyBvcHRzLmVuY29kZSA6IGRlZmF1bHRzLmVuY29kZSxcbiAgICAgICAgZW5jb2RlcjogdHlwZW9mIG9wdHMuZW5jb2RlciA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuZW5jb2RlciA6IGRlZmF1bHRzLmVuY29kZXIsXG4gICAgICAgIGVuY29kZVZhbHVlc09ubHk6IHR5cGVvZiBvcHRzLmVuY29kZVZhbHVlc09ubHkgPT09ICdib29sZWFuJyA/IG9wdHMuZW5jb2RlVmFsdWVzT25seSA6IGRlZmF1bHRzLmVuY29kZVZhbHVlc09ubHksXG4gICAgICAgIGZpbHRlcjogZmlsdGVyLFxuICAgICAgICBmb3JtYXQ6IGZvcm1hdCxcbiAgICAgICAgZm9ybWF0dGVyOiBmb3JtYXR0ZXIsXG4gICAgICAgIHNlcmlhbGl6ZURhdGU6IHR5cGVvZiBvcHRzLnNlcmlhbGl6ZURhdGUgPT09ICdmdW5jdGlvbicgPyBvcHRzLnNlcmlhbGl6ZURhdGUgOiBkZWZhdWx0cy5zZXJpYWxpemVEYXRlLFxuICAgICAgICBza2lwTnVsbHM6IHR5cGVvZiBvcHRzLnNraXBOdWxscyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5za2lwTnVsbHMgOiBkZWZhdWx0cy5za2lwTnVsbHMsXG4gICAgICAgIHNvcnQ6IHR5cGVvZiBvcHRzLnNvcnQgPT09ICdmdW5jdGlvbicgPyBvcHRzLnNvcnQgOiBudWxsLFxuICAgICAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IHR5cGVvZiBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgOiBkZWZhdWx0cy5zdHJpY3ROdWxsSGFuZGxpbmdcbiAgICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAob2JqZWN0LCBvcHRzKSB7XG4gICAgdmFyIG9iaiA9IG9iamVjdDtcbiAgICB2YXIgb3B0aW9ucyA9IG5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMob3B0cyk7XG5cbiAgICB2YXIgb2JqS2V5cztcbiAgICB2YXIgZmlsdGVyO1xuXG4gICAgaWYgKHR5cGVvZiBvcHRpb25zLmZpbHRlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBmaWx0ZXIgPSBvcHRpb25zLmZpbHRlcjtcbiAgICAgICAgb2JqID0gZmlsdGVyKCcnLCBvYmopO1xuICAgIH0gZWxzZSBpZiAoaXNBcnJheShvcHRpb25zLmZpbHRlcikpIHtcbiAgICAgICAgZmlsdGVyID0gb3B0aW9ucy5maWx0ZXI7XG4gICAgICAgIG9iaktleXMgPSBmaWx0ZXI7XG4gICAgfVxuXG4gICAgdmFyIGtleXMgPSBbXTtcblxuICAgIGlmICh0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JyB8fCBvYmogPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICcnO1xuICAgIH1cblxuICAgIHZhciBhcnJheUZvcm1hdDtcbiAgICBpZiAob3B0cyAmJiBvcHRzLmFycmF5Rm9ybWF0IGluIGFycmF5UHJlZml4R2VuZXJhdG9ycykge1xuICAgICAgICBhcnJheUZvcm1hdCA9IG9wdHMuYXJyYXlGb3JtYXQ7XG4gICAgfSBlbHNlIGlmIChvcHRzICYmICdpbmRpY2VzJyBpbiBvcHRzKSB7XG4gICAgICAgIGFycmF5Rm9ybWF0ID0gb3B0cy5pbmRpY2VzID8gJ2luZGljZXMnIDogJ3JlcGVhdCc7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgYXJyYXlGb3JtYXQgPSAnaW5kaWNlcyc7XG4gICAgfVxuXG4gICAgdmFyIGdlbmVyYXRlQXJyYXlQcmVmaXggPSBhcnJheVByZWZpeEdlbmVyYXRvcnNbYXJyYXlGb3JtYXRdO1xuICAgIGlmIChvcHRzICYmICdjb21tYVJvdW5kVHJpcCcgaW4gb3B0cyAmJiB0eXBlb2Ygb3B0cy5jb21tYVJvdW5kVHJpcCAhPT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ2Bjb21tYVJvdW5kVHJpcGAgbXVzdCBiZSBhIGJvb2xlYW4sIG9yIGFic2VudCcpO1xuICAgIH1cbiAgICB2YXIgY29tbWFSb3VuZFRyaXAgPSBnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIG9wdHMgJiYgb3B0cy5jb21tYVJvdW5kVHJpcDtcblxuICAgIGlmICghb2JqS2V5cykge1xuICAgICAgICBvYmpLZXlzID0gT2JqZWN0LmtleXMob2JqKTtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5zb3J0KSB7XG4gICAgICAgIG9iaktleXMuc29ydChvcHRpb25zLnNvcnQpO1xuICAgIH1cblxuICAgIHZhciBzaWRlQ2hhbm5lbCA9IGdldFNpZGVDaGFubmVsKCk7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBvYmpLZXlzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBrZXkgPSBvYmpLZXlzW2ldO1xuXG4gICAgICAgIGlmIChvcHRpb25zLnNraXBOdWxscyAmJiBvYmpba2V5XSA9PT0gbnVsbCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcHVzaFRvQXJyYXkoa2V5cywgc3RyaW5naWZ5KFxuICAgICAgICAgICAgb2JqW2tleV0sXG4gICAgICAgICAgICBrZXksXG4gICAgICAgICAgICBnZW5lcmF0ZUFycmF5UHJlZml4LFxuICAgICAgICAgICAgY29tbWFSb3VuZFRyaXAsXG4gICAgICAgICAgICBvcHRpb25zLnN0cmljdE51bGxIYW5kbGluZyxcbiAgICAgICAgICAgIG9wdGlvbnMuc2tpcE51bGxzLFxuICAgICAgICAgICAgb3B0aW9ucy5lbmNvZGUgPyBvcHRpb25zLmVuY29kZXIgOiBudWxsLFxuICAgICAgICAgICAgb3B0aW9ucy5maWx0ZXIsXG4gICAgICAgICAgICBvcHRpb25zLnNvcnQsXG4gICAgICAgICAgICBvcHRpb25zLmFsbG93RG90cyxcbiAgICAgICAgICAgIG9wdGlvbnMuc2VyaWFsaXplRGF0ZSxcbiAgICAgICAgICAgIG9wdGlvbnMuZm9ybWF0LFxuICAgICAgICAgICAgb3B0aW9ucy5mb3JtYXR0ZXIsXG4gICAgICAgICAgICBvcHRpb25zLmVuY29kZVZhbHVlc09ubHksXG4gICAgICAgICAgICBvcHRpb25zLmNoYXJzZXQsXG4gICAgICAgICAgICBzaWRlQ2hhbm5lbFxuICAgICAgICApKTtcbiAgICB9XG5cbiAgICB2YXIgam9pbmVkID0ga2V5cy5qb2luKG9wdGlvbnMuZGVsaW1pdGVyKTtcbiAgICB2YXIgcHJlZml4ID0gb3B0aW9ucy5hZGRRdWVyeVByZWZpeCA9PT0gdHJ1ZSA/ICc/JyA6ICcnO1xuXG4gICAgaWYgKG9wdGlvbnMuY2hhcnNldFNlbnRpbmVsKSB7XG4gICAgICAgIGlmIChvcHRpb25zLmNoYXJzZXQgPT09ICdpc28tODg1OS0xJykge1xuICAgICAgICAgICAgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCcmIzEwMDAzOycpLCB0aGUgXCJudW1lcmljIGVudGl0eVwiIHJlcHJlc2VudGF0aW9uIG9mIGEgY2hlY2ttYXJrXG4gICAgICAgICAgICBwcmVmaXggKz0gJ3V0Zjg9JTI2JTIzMTAwMDMlM0ImJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIGVuY29kZVVSSUNvbXBvbmVudCgnXHUyNzEzJylcbiAgICAgICAgICAgIHByZWZpeCArPSAndXRmOD0lRTIlOUMlOTMmJztcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBqb2luZWQubGVuZ3RoID4gMCA/IHByZWZpeCArIGpvaW5lZCA6ICcnO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciB1dGlscyA9IHJlcXVpcmUoJy4vdXRpbHMnKTtcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG5cbnZhciBkZWZhdWx0cyA9IHtcbiAgICBhbGxvd0RvdHM6IGZhbHNlLFxuICAgIGFsbG93UHJvdG90eXBlczogZmFsc2UsXG4gICAgYWxsb3dTcGFyc2U6IGZhbHNlLFxuICAgIGFycmF5TGltaXQ6IDIwLFxuICAgIGNoYXJzZXQ6ICd1dGYtOCcsXG4gICAgY2hhcnNldFNlbnRpbmVsOiBmYWxzZSxcbiAgICBjb21tYTogZmFsc2UsXG4gICAgZGVjb2RlcjogdXRpbHMuZGVjb2RlLFxuICAgIGRlbGltaXRlcjogJyYnLFxuICAgIGRlcHRoOiA1LFxuICAgIGlnbm9yZVF1ZXJ5UHJlZml4OiBmYWxzZSxcbiAgICBpbnRlcnByZXROdW1lcmljRW50aXRpZXM6IGZhbHNlLFxuICAgIHBhcmFtZXRlckxpbWl0OiAxMDAwLFxuICAgIHBhcnNlQXJyYXlzOiB0cnVlLFxuICAgIHBsYWluT2JqZWN0czogZmFsc2UsXG4gICAgc3RyaWN0TnVsbEhhbmRsaW5nOiBmYWxzZVxufTtcblxudmFyIGludGVycHJldE51bWVyaWNFbnRpdGllcyA9IGZ1bmN0aW9uIChzdHIpIHtcbiAgICByZXR1cm4gc3RyLnJlcGxhY2UoLyYjKFxcZCspOy9nLCBmdW5jdGlvbiAoJDAsIG51bWJlclN0cikge1xuICAgICAgICByZXR1cm4gU3RyaW5nLmZyb21DaGFyQ29kZShwYXJzZUludChudW1iZXJTdHIsIDEwKSk7XG4gICAgfSk7XG59O1xuXG52YXIgcGFyc2VBcnJheVZhbHVlID0gZnVuY3Rpb24gKHZhbCwgb3B0aW9ucykge1xuICAgIGlmICh2YWwgJiYgdHlwZW9mIHZhbCA9PT0gJ3N0cmluZycgJiYgb3B0aW9ucy5jb21tYSAmJiB2YWwuaW5kZXhPZignLCcpID4gLTEpIHtcbiAgICAgICAgcmV0dXJuIHZhbC5zcGxpdCgnLCcpO1xuICAgIH1cblxuICAgIHJldHVybiB2YWw7XG59O1xuXG4vLyBUaGlzIGlzIHdoYXQgYnJvd3NlcnMgd2lsbCBzdWJtaXQgd2hlbiB0aGUgXHUyNzEzIGNoYXJhY3RlciBvY2N1cnMgaW4gYW5cbi8vIGFwcGxpY2F0aW9uL3gtd3d3LWZvcm0tdXJsZW5jb2RlZCBib2R5IGFuZCB0aGUgZW5jb2Rpbmcgb2YgdGhlIHBhZ2UgY29udGFpbmluZ1xuLy8gdGhlIGZvcm0gaXMgaXNvLTg4NTktMSwgb3Igd2hlbiB0aGUgc3VibWl0dGVkIGZvcm0gaGFzIGFuIGFjY2VwdC1jaGFyc2V0XG4vLyBhdHRyaWJ1dGUgb2YgaXNvLTg4NTktMS4gUHJlc3VtYWJseSBhbHNvIHdpdGggb3RoZXIgY2hhcnNldHMgdGhhdCBkbyBub3QgY29udGFpblxuLy8gdGhlIFx1MjcxMyBjaGFyYWN0ZXIsIHN1Y2ggYXMgdXMtYXNjaWkuXG52YXIgaXNvU2VudGluZWwgPSAndXRmOD0lMjYlMjMxMDAwMyUzQic7IC8vIGVuY29kZVVSSUNvbXBvbmVudCgnJiMxMDAwMzsnKVxuXG4vLyBUaGVzZSBhcmUgdGhlIHBlcmNlbnQtZW5jb2RlZCB1dGYtOCBvY3RldHMgcmVwcmVzZW50aW5nIGEgY2hlY2ttYXJrLCBpbmRpY2F0aW5nIHRoYXQgdGhlIHJlcXVlc3QgYWN0dWFsbHkgaXMgdXRmLTggZW5jb2RlZC5cbnZhciBjaGFyc2V0U2VudGluZWwgPSAndXRmOD0lRTIlOUMlOTMnOyAvLyBlbmNvZGVVUklDb21wb25lbnQoJ1x1MjcxMycpXG5cbnZhciBwYXJzZVZhbHVlcyA9IGZ1bmN0aW9uIHBhcnNlUXVlcnlTdHJpbmdWYWx1ZXMoc3RyLCBvcHRpb25zKSB7XG4gICAgdmFyIG9iaiA9IHsgX19wcm90b19fOiBudWxsIH07XG5cbiAgICB2YXIgY2xlYW5TdHIgPSBvcHRpb25zLmlnbm9yZVF1ZXJ5UHJlZml4ID8gc3RyLnJlcGxhY2UoL15cXD8vLCAnJykgOiBzdHI7XG4gICAgdmFyIGxpbWl0ID0gb3B0aW9ucy5wYXJhbWV0ZXJMaW1pdCA9PT0gSW5maW5pdHkgPyB1bmRlZmluZWQgOiBvcHRpb25zLnBhcmFtZXRlckxpbWl0O1xuICAgIHZhciBwYXJ0cyA9IGNsZWFuU3RyLnNwbGl0KG9wdGlvbnMuZGVsaW1pdGVyLCBsaW1pdCk7XG4gICAgdmFyIHNraXBJbmRleCA9IC0xOyAvLyBLZWVwIHRyYWNrIG9mIHdoZXJlIHRoZSB1dGY4IHNlbnRpbmVsIHdhcyBmb3VuZFxuICAgIHZhciBpO1xuXG4gICAgdmFyIGNoYXJzZXQgPSBvcHRpb25zLmNoYXJzZXQ7XG4gICAgaWYgKG9wdGlvbnMuY2hhcnNldFNlbnRpbmVsKSB7XG4gICAgICAgIGZvciAoaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgaWYgKHBhcnRzW2ldLmluZGV4T2YoJ3V0Zjg9JykgPT09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAocGFydHNbaV0gPT09IGNoYXJzZXRTZW50aW5lbCkge1xuICAgICAgICAgICAgICAgICAgICBjaGFyc2V0ID0gJ3V0Zi04JztcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHBhcnRzW2ldID09PSBpc29TZW50aW5lbCkge1xuICAgICAgICAgICAgICAgICAgICBjaGFyc2V0ID0gJ2lzby04ODU5LTEnO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBza2lwSW5kZXggPSBpO1xuICAgICAgICAgICAgICAgIGkgPSBwYXJ0cy5sZW5ndGg7IC8vIFRoZSBlc2xpbnQgc2V0dGluZ3MgZG8gbm90IGFsbG93IGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChpID0gMDsgaSA8IHBhcnRzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIGlmIChpID09PSBza2lwSW5kZXgpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHZhciBwYXJ0ID0gcGFydHNbaV07XG5cbiAgICAgICAgdmFyIGJyYWNrZXRFcXVhbHNQb3MgPSBwYXJ0LmluZGV4T2YoJ109Jyk7XG4gICAgICAgIHZhciBwb3MgPSBicmFja2V0RXF1YWxzUG9zID09PSAtMSA/IHBhcnQuaW5kZXhPZignPScpIDogYnJhY2tldEVxdWFsc1BvcyArIDE7XG5cbiAgICAgICAgdmFyIGtleSwgdmFsO1xuICAgICAgICBpZiAocG9zID09PSAtMSkge1xuICAgICAgICAgICAga2V5ID0gb3B0aW9ucy5kZWNvZGVyKHBhcnQsIGRlZmF1bHRzLmRlY29kZXIsIGNoYXJzZXQsICdrZXknKTtcbiAgICAgICAgICAgIHZhbCA9IG9wdGlvbnMuc3RyaWN0TnVsbEhhbmRsaW5nID8gbnVsbCA6ICcnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAga2V5ID0gb3B0aW9ucy5kZWNvZGVyKHBhcnQuc2xpY2UoMCwgcG9zKSwgZGVmYXVsdHMuZGVjb2RlciwgY2hhcnNldCwgJ2tleScpO1xuICAgICAgICAgICAgdmFsID0gdXRpbHMubWF5YmVNYXAoXG4gICAgICAgICAgICAgICAgcGFyc2VBcnJheVZhbHVlKHBhcnQuc2xpY2UocG9zICsgMSksIG9wdGlvbnMpLFxuICAgICAgICAgICAgICAgIGZ1bmN0aW9uIChlbmNvZGVkVmFsKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBvcHRpb25zLmRlY29kZXIoZW5jb2RlZFZhbCwgZGVmYXVsdHMuZGVjb2RlciwgY2hhcnNldCwgJ3ZhbHVlJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh2YWwgJiYgb3B0aW9ucy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMgJiYgY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgICAgICB2YWwgPSBpbnRlcnByZXROdW1lcmljRW50aXRpZXModmFsKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwYXJ0LmluZGV4T2YoJ1tdPScpID4gLTEpIHtcbiAgICAgICAgICAgIHZhbCA9IGlzQXJyYXkodmFsKSA/IFt2YWxdIDogdmFsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGhhcy5jYWxsKG9iaiwga2V5KSkge1xuICAgICAgICAgICAgb2JqW2tleV0gPSB1dGlscy5jb21iaW5lKG9ialtrZXldLCB2YWwpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgb2JqW2tleV0gPSB2YWw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gb2JqO1xufTtcblxudmFyIHBhcnNlT2JqZWN0ID0gZnVuY3Rpb24gKGNoYWluLCB2YWwsIG9wdGlvbnMsIHZhbHVlc1BhcnNlZCkge1xuICAgIHZhciBsZWFmID0gdmFsdWVzUGFyc2VkID8gdmFsIDogcGFyc2VBcnJheVZhbHVlKHZhbCwgb3B0aW9ucyk7XG5cbiAgICBmb3IgKHZhciBpID0gY2hhaW4ubGVuZ3RoIC0gMTsgaSA+PSAwOyAtLWkpIHtcbiAgICAgICAgdmFyIG9iajtcbiAgICAgICAgdmFyIHJvb3QgPSBjaGFpbltpXTtcblxuICAgICAgICBpZiAocm9vdCA9PT0gJ1tdJyAmJiBvcHRpb25zLnBhcnNlQXJyYXlzKSB7XG4gICAgICAgICAgICBvYmogPSBbXS5jb25jYXQobGVhZik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvYmogPSBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcbiAgICAgICAgICAgIHZhciBjbGVhblJvb3QgPSByb290LmNoYXJBdCgwKSA9PT0gJ1snICYmIHJvb3QuY2hhckF0KHJvb3QubGVuZ3RoIC0gMSkgPT09ICddJyA/IHJvb3Quc2xpY2UoMSwgLTEpIDogcm9vdDtcbiAgICAgICAgICAgIHZhciBpbmRleCA9IHBhcnNlSW50KGNsZWFuUm9vdCwgMTApO1xuICAgICAgICAgICAgaWYgKCFvcHRpb25zLnBhcnNlQXJyYXlzICYmIGNsZWFuUm9vdCA9PT0gJycpIHtcbiAgICAgICAgICAgICAgICBvYmogPSB7IDA6IGxlYWYgfTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgICAgICAgIWlzTmFOKGluZGV4KVxuICAgICAgICAgICAgICAgICYmIHJvb3QgIT09IGNsZWFuUm9vdFxuICAgICAgICAgICAgICAgICYmIFN0cmluZyhpbmRleCkgPT09IGNsZWFuUm9vdFxuICAgICAgICAgICAgICAgICYmIGluZGV4ID49IDBcbiAgICAgICAgICAgICAgICAmJiAob3B0aW9ucy5wYXJzZUFycmF5cyAmJiBpbmRleCA8PSBvcHRpb25zLmFycmF5TGltaXQpXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICBvYmogPSBbXTtcbiAgICAgICAgICAgICAgICBvYmpbaW5kZXhdID0gbGVhZjtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoY2xlYW5Sb290ICE9PSAnX19wcm90b19fJykge1xuICAgICAgICAgICAgICAgIG9ialtjbGVhblJvb3RdID0gbGVhZjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxlYWYgPSBvYmo7XG4gICAgfVxuXG4gICAgcmV0dXJuIGxlYWY7XG59O1xuXG52YXIgcGFyc2VLZXlzID0gZnVuY3Rpb24gcGFyc2VRdWVyeVN0cmluZ0tleXMoZ2l2ZW5LZXksIHZhbCwgb3B0aW9ucywgdmFsdWVzUGFyc2VkKSB7XG4gICAgaWYgKCFnaXZlbktleSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVHJhbnNmb3JtIGRvdCBub3RhdGlvbiB0byBicmFja2V0IG5vdGF0aW9uXG4gICAgdmFyIGtleSA9IG9wdGlvbnMuYWxsb3dEb3RzID8gZ2l2ZW5LZXkucmVwbGFjZSgvXFwuKFteLltdKykvZywgJ1skMV0nKSA6IGdpdmVuS2V5O1xuXG4gICAgLy8gVGhlIHJlZ2V4IGNodW5rc1xuXG4gICAgdmFyIGJyYWNrZXRzID0gLyhcXFtbXltcXF1dKl0pLztcbiAgICB2YXIgY2hpbGQgPSAvKFxcW1teW1xcXV0qXSkvZztcblxuICAgIC8vIEdldCB0aGUgcGFyZW50XG5cbiAgICB2YXIgc2VnbWVudCA9IG9wdGlvbnMuZGVwdGggPiAwICYmIGJyYWNrZXRzLmV4ZWMoa2V5KTtcbiAgICB2YXIgcGFyZW50ID0gc2VnbWVudCA/IGtleS5zbGljZSgwLCBzZWdtZW50LmluZGV4KSA6IGtleTtcblxuICAgIC8vIFN0YXNoIHRoZSBwYXJlbnQgaWYgaXQgZXhpc3RzXG5cbiAgICB2YXIga2V5cyA9IFtdO1xuICAgIGlmIChwYXJlbnQpIHtcbiAgICAgICAgLy8gSWYgd2UgYXJlbid0IHVzaW5nIHBsYWluIG9iamVjdHMsIG9wdGlvbmFsbHkgcHJlZml4IGtleXMgdGhhdCB3b3VsZCBvdmVyd3JpdGUgb2JqZWN0IHByb3RvdHlwZSBwcm9wZXJ0aWVzXG4gICAgICAgIGlmICghb3B0aW9ucy5wbGFpbk9iamVjdHMgJiYgaGFzLmNhbGwoT2JqZWN0LnByb3RvdHlwZSwgcGFyZW50KSkge1xuICAgICAgICAgICAgaWYgKCFvcHRpb25zLmFsbG93UHJvdG90eXBlcykge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGtleXMucHVzaChwYXJlbnQpO1xuICAgIH1cblxuICAgIC8vIExvb3AgdGhyb3VnaCBjaGlsZHJlbiBhcHBlbmRpbmcgdG8gdGhlIGFycmF5IHVudGlsIHdlIGhpdCBkZXB0aFxuXG4gICAgdmFyIGkgPSAwO1xuICAgIHdoaWxlIChvcHRpb25zLmRlcHRoID4gMCAmJiAoc2VnbWVudCA9IGNoaWxkLmV4ZWMoa2V5KSkgIT09IG51bGwgJiYgaSA8IG9wdGlvbnMuZGVwdGgpIHtcbiAgICAgICAgaSArPSAxO1xuICAgICAgICBpZiAoIW9wdGlvbnMucGxhaW5PYmplY3RzICYmIGhhcy5jYWxsKE9iamVjdC5wcm90b3R5cGUsIHNlZ21lbnRbMV0uc2xpY2UoMSwgLTEpKSkge1xuICAgICAgICAgICAgaWYgKCFvcHRpb25zLmFsbG93UHJvdG90eXBlcykge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBrZXlzLnB1c2goc2VnbWVudFsxXSk7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlcmUncyBhIHJlbWFpbmRlciwganVzdCBhZGQgd2hhdGV2ZXIgaXMgbGVmdFxuXG4gICAgaWYgKHNlZ21lbnQpIHtcbiAgICAgICAga2V5cy5wdXNoKCdbJyArIGtleS5zbGljZShzZWdtZW50LmluZGV4KSArICddJyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHBhcnNlT2JqZWN0KGtleXMsIHZhbCwgb3B0aW9ucywgdmFsdWVzUGFyc2VkKTtcbn07XG5cbnZhciBub3JtYWxpemVQYXJzZU9wdGlvbnMgPSBmdW5jdGlvbiBub3JtYWxpemVQYXJzZU9wdGlvbnMob3B0cykge1xuICAgIGlmICghb3B0cykge1xuICAgICAgICByZXR1cm4gZGVmYXVsdHM7XG4gICAgfVxuXG4gICAgaWYgKG9wdHMuZGVjb2RlciAhPT0gbnVsbCAmJiBvcHRzLmRlY29kZXIgIT09IHVuZGVmaW5lZCAmJiB0eXBlb2Ygb3B0cy5kZWNvZGVyICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0RlY29kZXIgaGFzIHRvIGJlIGEgZnVuY3Rpb24uJyk7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvcHRzLmNoYXJzZXQgIT09ICd1bmRlZmluZWQnICYmIG9wdHMuY2hhcnNldCAhPT0gJ3V0Zi04JyAmJiBvcHRzLmNoYXJzZXQgIT09ICdpc28tODg1OS0xJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgY2hhcnNldCBvcHRpb24gbXVzdCBiZSBlaXRoZXIgdXRmLTgsIGlzby04ODU5LTEsIG9yIHVuZGVmaW5lZCcpO1xuICAgIH1cbiAgICB2YXIgY2hhcnNldCA9IHR5cGVvZiBvcHRzLmNoYXJzZXQgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuY2hhcnNldCA6IG9wdHMuY2hhcnNldDtcblxuICAgIHJldHVybiB7XG4gICAgICAgIGFsbG93RG90czogdHlwZW9mIG9wdHMuYWxsb3dEb3RzID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmFsbG93RG90cyA6ICEhb3B0cy5hbGxvd0RvdHMsXG4gICAgICAgIGFsbG93UHJvdG90eXBlczogdHlwZW9mIG9wdHMuYWxsb3dQcm90b3R5cGVzID09PSAnYm9vbGVhbicgPyBvcHRzLmFsbG93UHJvdG90eXBlcyA6IGRlZmF1bHRzLmFsbG93UHJvdG90eXBlcyxcbiAgICAgICAgYWxsb3dTcGFyc2U6IHR5cGVvZiBvcHRzLmFsbG93U3BhcnNlID09PSAnYm9vbGVhbicgPyBvcHRzLmFsbG93U3BhcnNlIDogZGVmYXVsdHMuYWxsb3dTcGFyc2UsXG4gICAgICAgIGFycmF5TGltaXQ6IHR5cGVvZiBvcHRzLmFycmF5TGltaXQgPT09ICdudW1iZXInID8gb3B0cy5hcnJheUxpbWl0IDogZGVmYXVsdHMuYXJyYXlMaW1pdCxcbiAgICAgICAgY2hhcnNldDogY2hhcnNldCxcbiAgICAgICAgY2hhcnNldFNlbnRpbmVsOiB0eXBlb2Ygb3B0cy5jaGFyc2V0U2VudGluZWwgPT09ICdib29sZWFuJyA/IG9wdHMuY2hhcnNldFNlbnRpbmVsIDogZGVmYXVsdHMuY2hhcnNldFNlbnRpbmVsLFxuICAgICAgICBjb21tYTogdHlwZW9mIG9wdHMuY29tbWEgPT09ICdib29sZWFuJyA/IG9wdHMuY29tbWEgOiBkZWZhdWx0cy5jb21tYSxcbiAgICAgICAgZGVjb2RlcjogdHlwZW9mIG9wdHMuZGVjb2RlciA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuZGVjb2RlciA6IGRlZmF1bHRzLmRlY29kZXIsXG4gICAgICAgIGRlbGltaXRlcjogdHlwZW9mIG9wdHMuZGVsaW1pdGVyID09PSAnc3RyaW5nJyB8fCB1dGlscy5pc1JlZ0V4cChvcHRzLmRlbGltaXRlcikgPyBvcHRzLmRlbGltaXRlciA6IGRlZmF1bHRzLmRlbGltaXRlcixcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWltcGxpY2l0LWNvZXJjaW9uLCBuby1leHRyYS1wYXJlbnNcbiAgICAgICAgZGVwdGg6ICh0eXBlb2Ygb3B0cy5kZXB0aCA9PT0gJ251bWJlcicgfHwgb3B0cy5kZXB0aCA9PT0gZmFsc2UpID8gK29wdHMuZGVwdGggOiBkZWZhdWx0cy5kZXB0aCxcbiAgICAgICAgaWdub3JlUXVlcnlQcmVmaXg6IG9wdHMuaWdub3JlUXVlcnlQcmVmaXggPT09IHRydWUsXG4gICAgICAgIGludGVycHJldE51bWVyaWNFbnRpdGllczogdHlwZW9mIG9wdHMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzID09PSAnYm9vbGVhbicgPyBvcHRzLmludGVycHJldE51bWVyaWNFbnRpdGllcyA6IGRlZmF1bHRzLmludGVycHJldE51bWVyaWNFbnRpdGllcyxcbiAgICAgICAgcGFyYW1ldGVyTGltaXQ6IHR5cGVvZiBvcHRzLnBhcmFtZXRlckxpbWl0ID09PSAnbnVtYmVyJyA/IG9wdHMucGFyYW1ldGVyTGltaXQgOiBkZWZhdWx0cy5wYXJhbWV0ZXJMaW1pdCxcbiAgICAgICAgcGFyc2VBcnJheXM6IG9wdHMucGFyc2VBcnJheXMgIT09IGZhbHNlLFxuICAgICAgICBwbGFpbk9iamVjdHM6IHR5cGVvZiBvcHRzLnBsYWluT2JqZWN0cyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5wbGFpbk9iamVjdHMgOiBkZWZhdWx0cy5wbGFpbk9iamVjdHMsXG4gICAgICAgIHN0cmljdE51bGxIYW5kbGluZzogdHlwZW9mIG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nID09PSAnYm9vbGVhbicgPyBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA6IGRlZmF1bHRzLnN0cmljdE51bGxIYW5kbGluZ1xuICAgIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChzdHIsIG9wdHMpIHtcbiAgICB2YXIgb3B0aW9ucyA9IG5vcm1hbGl6ZVBhcnNlT3B0aW9ucyhvcHRzKTtcblxuICAgIGlmIChzdHIgPT09ICcnIHx8IHN0ciA9PT0gbnVsbCB8fCB0eXBlb2Ygc3RyID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG4gICAgfVxuXG4gICAgdmFyIHRlbXBPYmogPSB0eXBlb2Ygc3RyID09PSAnc3RyaW5nJyA/IHBhcnNlVmFsdWVzKHN0ciwgb3B0aW9ucykgOiBzdHI7XG4gICAgdmFyIG9iaiA9IG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuXG4gICAgLy8gSXRlcmF0ZSBvdmVyIHRoZSBrZXlzIGFuZCBzZXR1cCB0aGUgbmV3IG9iamVjdFxuXG4gICAgdmFyIGtleXMgPSBPYmplY3Qua2V5cyh0ZW1wT2JqKTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGtleXMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGtleSA9IGtleXNbaV07XG4gICAgICAgIHZhciBuZXdPYmogPSBwYXJzZUtleXMoa2V5LCB0ZW1wT2JqW2tleV0sIG9wdGlvbnMsIHR5cGVvZiBzdHIgPT09ICdzdHJpbmcnKTtcbiAgICAgICAgb2JqID0gdXRpbHMubWVyZ2Uob2JqLCBuZXdPYmosIG9wdGlvbnMpO1xuICAgIH1cblxuICAgIGlmIChvcHRpb25zLmFsbG93U3BhcnNlID09PSB0cnVlKSB7XG4gICAgICAgIHJldHVybiBvYmo7XG4gICAgfVxuXG4gICAgcmV0dXJuIHV0aWxzLmNvbXBhY3Qob2JqKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgc3RyaW5naWZ5ID0gcmVxdWlyZSgnLi9zdHJpbmdpZnknKTtcbnZhciBwYXJzZSA9IHJlcXVpcmUoJy4vcGFyc2UnKTtcbnZhciBmb3JtYXRzID0gcmVxdWlyZSgnLi9mb3JtYXRzJyk7XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgIGZvcm1hdHM6IGZvcm1hdHMsXG4gICAgcGFyc2U6IHBhcnNlLFxuICAgIHN0cmluZ2lmeTogc3RyaW5naWZ5XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqXG4gKiBDaGVjayBpZiB3ZSdyZSByZXF1aXJlZCB0byBhZGQgYSBwb3J0IG51bWJlci5cbiAqXG4gKiBAc2VlIGh0dHBzOi8vdXJsLnNwZWMud2hhdHdnLm9yZy8jZGVmYXVsdC1wb3J0XG4gKiBAcGFyYW0ge051bWJlcnxTdHJpbmd9IHBvcnQgUG9ydCBudW1iZXIgd2UgbmVlZCB0byBjaGVja1xuICogQHBhcmFtIHtTdHJpbmd9IHByb3RvY29sIFByb3RvY29sIHdlIG5lZWQgdG8gY2hlY2sgYWdhaW5zdC5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBJcyBpdCBhIGRlZmF1bHQgcG9ydCBmb3IgdGhlIGdpdmVuIHByb3RvY29sXG4gKiBAYXBpIHByaXZhdGVcbiAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiByZXF1aXJlZChwb3J0LCBwcm90b2NvbCkge1xuICBwcm90b2NvbCA9IHByb3RvY29sLnNwbGl0KCc6JylbMF07XG4gIHBvcnQgPSArcG9ydDtcblxuICBpZiAoIXBvcnQpIHJldHVybiBmYWxzZTtcblxuICBzd2l0Y2ggKHByb3RvY29sKSB7XG4gICAgY2FzZSAnaHR0cCc6XG4gICAgY2FzZSAnd3MnOlxuICAgIHJldHVybiBwb3J0ICE9PSA4MDtcblxuICAgIGNhc2UgJ2h0dHBzJzpcbiAgICBjYXNlICd3c3MnOlxuICAgIHJldHVybiBwb3J0ICE9PSA0NDM7XG5cbiAgICBjYXNlICdmdHAnOlxuICAgIHJldHVybiBwb3J0ICE9PSAyMTtcblxuICAgIGNhc2UgJ2dvcGhlcic6XG4gICAgcmV0dXJuIHBvcnQgIT09IDcwO1xuXG4gICAgY2FzZSAnZmlsZSc6XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcmV0dXJuIHBvcnQgIT09IDA7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCB1bmRlZjtcblxuLyoqXG4gKiBEZWNvZGUgYSBVUkkgZW5jb2RlZCBzdHJpbmcuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IGlucHV0IFRoZSBVUkkgZW5jb2RlZCBzdHJpbmcuXG4gKiBAcmV0dXJucyB7U3RyaW5nfE51bGx9IFRoZSBkZWNvZGVkIHN0cmluZy5cbiAqIEBhcGkgcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBkZWNvZGUoaW5wdXQpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KGlucHV0LnJlcGxhY2UoL1xcKy9nLCAnICcpKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8qKlxuICogQXR0ZW1wdHMgdG8gZW5jb2RlIGEgZ2l2ZW4gaW5wdXQuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IGlucHV0IFRoZSBzdHJpbmcgdGhhdCBuZWVkcyB0byBiZSBlbmNvZGVkLlxuICogQHJldHVybnMge1N0cmluZ3xOdWxsfSBUaGUgZW5jb2RlZCBzdHJpbmcuXG4gKiBAYXBpIHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gZW5jb2RlKGlucHV0KSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGVuY29kZVVSSUNvbXBvbmVudChpbnB1dCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG4vKipcbiAqIFNpbXBsZSBxdWVyeSBzdHJpbmcgcGFyc2VyLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBxdWVyeSBUaGUgcXVlcnkgc3RyaW5nIHRoYXQgbmVlZHMgdG8gYmUgcGFyc2VkLlxuICogQHJldHVybnMge09iamVjdH1cbiAqIEBhcGkgcHVibGljXG4gKi9cbmZ1bmN0aW9uIHF1ZXJ5c3RyaW5nKHF1ZXJ5KSB7XG4gIHZhciBwYXJzZXIgPSAvKFtePT8jJl0rKT0/KFteJl0qKS9nXG4gICAgLCByZXN1bHQgPSB7fVxuICAgICwgcGFydDtcblxuICB3aGlsZSAocGFydCA9IHBhcnNlci5leGVjKHF1ZXJ5KSkge1xuICAgIHZhciBrZXkgPSBkZWNvZGUocGFydFsxXSlcbiAgICAgICwgdmFsdWUgPSBkZWNvZGUocGFydFsyXSk7XG5cbiAgICAvL1xuICAgIC8vIFByZXZlbnQgb3ZlcnJpZGluZyBvZiBleGlzdGluZyBwcm9wZXJ0aWVzLiBUaGlzIGVuc3VyZXMgdGhhdCBidWlsZC1pblxuICAgIC8vIG1ldGhvZHMgbGlrZSBgdG9TdHJpbmdgIG9yIF9fcHJvdG9fXyBhcmUgbm90IG92ZXJyaWRlbiBieSBtYWxpY2lvdXNcbiAgICAvLyBxdWVyeXN0cmluZ3MuXG4gICAgLy9cbiAgICAvLyBJbiB0aGUgY2FzZSBpZiBmYWlsZWQgZGVjb2RpbmcsIHdlIHdhbnQgdG8gb21pdCB0aGUga2V5L3ZhbHVlIHBhaXJzXG4gICAgLy8gZnJvbSB0aGUgcmVzdWx0LlxuICAgIC8vXG4gICAgaWYgKGtleSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gbnVsbCB8fCBrZXkgaW4gcmVzdWx0KSBjb250aW51ZTtcbiAgICByZXN1bHRba2V5XSA9IHZhbHVlO1xuICB9XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuLyoqXG4gKiBUcmFuc2Zvcm0gYSBxdWVyeSBzdHJpbmcgdG8gYW4gb2JqZWN0LlxuICpcbiAqIEBwYXJhbSB7T2JqZWN0fSBvYmogT2JqZWN0IHRoYXQgc2hvdWxkIGJlIHRyYW5zZm9ybWVkLlxuICogQHBhcmFtIHtTdHJpbmd9IHByZWZpeCBPcHRpb25hbCBwcmVmaXguXG4gKiBAcmV0dXJucyB7U3RyaW5nfVxuICogQGFwaSBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gcXVlcnlzdHJpbmdpZnkob2JqLCBwcmVmaXgpIHtcbiAgcHJlZml4ID0gcHJlZml4IHx8ICcnO1xuXG4gIHZhciBwYWlycyA9IFtdXG4gICAgLCB2YWx1ZVxuICAgICwga2V5O1xuXG4gIC8vXG4gIC8vIE9wdGlvbmFsbHkgcHJlZml4IHdpdGggYSAnPycgaWYgbmVlZGVkXG4gIC8vXG4gIGlmICgnc3RyaW5nJyAhPT0gdHlwZW9mIHByZWZpeCkgcHJlZml4ID0gJz8nO1xuXG4gIGZvciAoa2V5IGluIG9iaikge1xuICAgIGlmIChoYXMuY2FsbChvYmosIGtleSkpIHtcbiAgICAgIHZhbHVlID0gb2JqW2tleV07XG5cbiAgICAgIC8vXG4gICAgICAvLyBFZGdlIGNhc2VzIHdoZXJlIHdlIGFjdHVhbGx5IHdhbnQgdG8gZW5jb2RlIHRoZSB2YWx1ZSB0byBhbiBlbXB0eVxuICAgICAgLy8gc3RyaW5nIGluc3RlYWQgb2YgdGhlIHN0cmluZ2lmaWVkIHZhbHVlLlxuICAgICAgLy9cbiAgICAgIGlmICghdmFsdWUgJiYgKHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZiB8fCBpc05hTih2YWx1ZSkpKSB7XG4gICAgICAgIHZhbHVlID0gJyc7XG4gICAgICB9XG5cbiAgICAgIGtleSA9IGVuY29kZShrZXkpO1xuICAgICAgdmFsdWUgPSBlbmNvZGUodmFsdWUpO1xuXG4gICAgICAvL1xuICAgICAgLy8gSWYgd2UgZmFpbGVkIHRvIGVuY29kZSB0aGUgc3RyaW5ncywgd2Ugc2hvdWxkIGJhaWwgb3V0IGFzIHdlIGRvbid0XG4gICAgICAvLyB3YW50IHRvIGFkZCBpbnZhbGlkIHN0cmluZ3MgdG8gdGhlIHF1ZXJ5LlxuICAgICAgLy9cbiAgICAgIGlmIChrZXkgPT09IG51bGwgfHwgdmFsdWUgPT09IG51bGwpIGNvbnRpbnVlO1xuICAgICAgcGFpcnMucHVzaChrZXkgKyc9JysgdmFsdWUpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBwYWlycy5sZW5ndGggPyBwcmVmaXggKyBwYWlycy5qb2luKCcmJykgOiAnJztcbn1cblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmV4cG9ydHMuc3RyaW5naWZ5ID0gcXVlcnlzdHJpbmdpZnk7XG5leHBvcnRzLnBhcnNlID0gcXVlcnlzdHJpbmc7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgcmVxdWlyZWQgPSByZXF1aXJlKCdyZXF1aXJlcy1wb3J0JylcbiAgLCBxcyA9IHJlcXVpcmUoJ3F1ZXJ5c3RyaW5naWZ5JylcbiAgLCBjb250cm9sT3JXaGl0ZXNwYWNlID0gL15bXFx4MDAtXFx4MjBcXHUwMGEwXFx1MTY4MFxcdTIwMDAtXFx1MjAwYVxcdTIwMjhcXHUyMDI5XFx1MjAyZlxcdTIwNWZcXHUzMDAwXFx1ZmVmZl0rL1xuICAsIENSSFRMRiA9IC9bXFxuXFxyXFx0XS9nXG4gICwgc2xhc2hlcyA9IC9eW0EtWmEtel1bQS1aYS16MC05Ky0uXSo6XFwvXFwvL1xuICAsIHBvcnQgPSAvOlxcZCskL1xuICAsIHByb3RvY29scmUgPSAvXihbYS16XVthLXowLTkuKy1dKjopPyhcXC9cXC8pPyhbXFxcXC9dKyk/KFtcXFNcXHNdKikvaVxuICAsIHdpbmRvd3NEcml2ZUxldHRlciA9IC9eW2EtekEtWl06LztcblxuLyoqXG4gKiBSZW1vdmUgY29udHJvbCBjaGFyYWN0ZXJzIGFuZCB3aGl0ZXNwYWNlIGZyb20gdGhlIGJlZ2lubmluZyBvZiBhIHN0cmluZy5cbiAqXG4gKiBAcGFyYW0ge09iamVjdHxTdHJpbmd9IHN0ciBTdHJpbmcgdG8gdHJpbS5cbiAqIEByZXR1cm5zIHtTdHJpbmd9IEEgbmV3IHN0cmluZyByZXByZXNlbnRpbmcgYHN0cmAgc3RyaXBwZWQgb2YgY29udHJvbFxuICogICAgIGNoYXJhY3RlcnMgYW5kIHdoaXRlc3BhY2UgZnJvbSBpdHMgYmVnaW5uaW5nLlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiB0cmltTGVmdChzdHIpIHtcbiAgcmV0dXJuIChzdHIgPyBzdHIgOiAnJykudG9TdHJpbmcoKS5yZXBsYWNlKGNvbnRyb2xPcldoaXRlc3BhY2UsICcnKTtcbn1cblxuLyoqXG4gKiBUaGVzZSBhcmUgdGhlIHBhcnNlIHJ1bGVzIGZvciB0aGUgVVJMIHBhcnNlciwgaXQgaW5mb3JtcyB0aGUgcGFyc2VyXG4gKiBhYm91dDpcbiAqXG4gKiAwLiBUaGUgY2hhciBpdCBOZWVkcyB0byBwYXJzZSwgaWYgaXQncyBhIHN0cmluZyBpdCBzaG91bGQgYmUgZG9uZSB1c2luZ1xuICogICAgaW5kZXhPZiwgUmVnRXhwIHVzaW5nIGV4ZWMgYW5kIE5hTiBtZWFucyBzZXQgYXMgY3VycmVudCB2YWx1ZS5cbiAqIDEuIFRoZSBwcm9wZXJ0eSB3ZSBzaG91bGQgc2V0IHdoZW4gcGFyc2luZyB0aGlzIHZhbHVlLlxuICogMi4gSW5kaWNhdGlvbiBpZiBpdCdzIGJhY2t3YXJkcyBvciBmb3J3YXJkIHBhcnNpbmcsIHdoZW4gc2V0IGFzIG51bWJlciBpdCdzXG4gKiAgICB0aGUgdmFsdWUgb2YgZXh0cmEgY2hhcnMgdGhhdCBzaG91bGQgYmUgc3BsaXQgb2ZmLlxuICogMy4gSW5oZXJpdCBmcm9tIGxvY2F0aW9uIGlmIG5vbiBleGlzdGluZyBpbiB0aGUgcGFyc2VyLlxuICogNC4gYHRvTG93ZXJDYXNlYCB0aGUgcmVzdWx0aW5nIHZhbHVlLlxuICovXG52YXIgcnVsZXMgPSBbXG4gIFsnIycsICdoYXNoJ10sICAgICAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBiYWNrLlxuICBbJz8nLCAncXVlcnknXSwgICAgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgYmFjay5cbiAgZnVuY3Rpb24gc2FuaXRpemUoYWRkcmVzcywgdXJsKSB7ICAgICAvLyBTYW5pdGl6ZSB3aGF0IGlzIGxlZnQgb2YgdGhlIGFkZHJlc3NcbiAgICByZXR1cm4gaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgPyBhZGRyZXNzLnJlcGxhY2UoL1xcXFwvZywgJy8nKSA6IGFkZHJlc3M7XG4gIH0sXG4gIFsnLycsICdwYXRobmFtZSddLCAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBiYWNrLlxuICBbJ0AnLCAnYXV0aCcsIDFdLCAgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgZnJvbnQuXG4gIFtOYU4sICdob3N0JywgdW5kZWZpbmVkLCAxLCAxXSwgICAgICAgLy8gU2V0IGxlZnQgb3ZlciB2YWx1ZS5cbiAgWy86KFxcZCopJC8sICdwb3J0JywgdW5kZWZpbmVkLCAxXSwgICAgLy8gUmVnRXhwIHRoZSBiYWNrLlxuICBbTmFOLCAnaG9zdG5hbWUnLCB1bmRlZmluZWQsIDEsIDFdICAgIC8vIFNldCBsZWZ0IG92ZXIuXG5dO1xuXG4vKipcbiAqIFRoZXNlIHByb3BlcnRpZXMgc2hvdWxkIG5vdCBiZSBjb3BpZWQgb3IgaW5oZXJpdGVkIGZyb20uIFRoaXMgaXMgb25seSBuZWVkZWRcbiAqIGZvciBhbGwgbm9uIGJsb2IgVVJMJ3MgYXMgYSBibG9iIFVSTCBkb2VzIG5vdCBpbmNsdWRlIGEgaGFzaCwgb25seSB0aGVcbiAqIG9yaWdpbi5cbiAqXG4gKiBAdHlwZSB7T2JqZWN0fVxuICogQHByaXZhdGVcbiAqL1xudmFyIGlnbm9yZSA9IHsgaGFzaDogMSwgcXVlcnk6IDEgfTtcblxuLyoqXG4gKiBUaGUgbG9jYXRpb24gb2JqZWN0IGRpZmZlcnMgd2hlbiB5b3VyIGNvZGUgaXMgbG9hZGVkIHRocm91Z2ggYSBub3JtYWwgcGFnZSxcbiAqIFdvcmtlciBvciB0aHJvdWdoIGEgd29ya2VyIHVzaW5nIGEgYmxvYi4gQW5kIHdpdGggdGhlIGJsb2JibGUgYmVnaW5zIHRoZVxuICogdHJvdWJsZSBhcyB0aGUgbG9jYXRpb24gb2JqZWN0IHdpbGwgY29udGFpbiB0aGUgVVJMIG9mIHRoZSBibG9iLCBub3QgdGhlXG4gKiBsb2NhdGlvbiBvZiB0aGUgcGFnZSB3aGVyZSBvdXIgY29kZSBpcyBsb2FkZWQgaW4uIFRoZSBhY3R1YWwgb3JpZ2luIGlzXG4gKiBlbmNvZGVkIGluIHRoZSBgcGF0aG5hbWVgIHNvIHdlIGNhbiB0aGFua2Z1bGx5IGdlbmVyYXRlIGEgZ29vZCBcImRlZmF1bHRcIlxuICogbG9jYXRpb24gZnJvbSBpdCBzbyB3ZSBjYW4gZ2VuZXJhdGUgcHJvcGVyIHJlbGF0aXZlIFVSTCdzIGFnYWluLlxuICpcbiAqIEBwYXJhbSB7T2JqZWN0fFN0cmluZ30gbG9jIE9wdGlvbmFsIGRlZmF1bHQgbG9jYXRpb24gb2JqZWN0LlxuICogQHJldHVybnMge09iamVjdH0gbG9sY2F0aW9uIG9iamVjdC5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gbG9sY2F0aW9uKGxvYykge1xuICB2YXIgZ2xvYmFsVmFyO1xuXG4gIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJykgZ2xvYmFsVmFyID0gd2luZG93O1xuICBlbHNlIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJykgZ2xvYmFsVmFyID0gZ2xvYmFsO1xuICBlbHNlIGlmICh0eXBlb2Ygc2VsZiAhPT0gJ3VuZGVmaW5lZCcpIGdsb2JhbFZhciA9IHNlbGY7XG4gIGVsc2UgZ2xvYmFsVmFyID0ge307XG5cbiAgdmFyIGxvY2F0aW9uID0gZ2xvYmFsVmFyLmxvY2F0aW9uIHx8IHt9O1xuICBsb2MgPSBsb2MgfHwgbG9jYXRpb247XG5cbiAgdmFyIGZpbmFsZGVzdGluYXRpb24gPSB7fVxuICAgICwgdHlwZSA9IHR5cGVvZiBsb2NcbiAgICAsIGtleTtcblxuICBpZiAoJ2Jsb2I6JyA9PT0gbG9jLnByb3RvY29sKSB7XG4gICAgZmluYWxkZXN0aW5hdGlvbiA9IG5ldyBVcmwodW5lc2NhcGUobG9jLnBhdGhuYW1lKSwge30pO1xuICB9IGVsc2UgaWYgKCdzdHJpbmcnID09PSB0eXBlKSB7XG4gICAgZmluYWxkZXN0aW5hdGlvbiA9IG5ldyBVcmwobG9jLCB7fSk7XG4gICAgZm9yIChrZXkgaW4gaWdub3JlKSBkZWxldGUgZmluYWxkZXN0aW5hdGlvbltrZXldO1xuICB9IGVsc2UgaWYgKCdvYmplY3QnID09PSB0eXBlKSB7XG4gICAgZm9yIChrZXkgaW4gbG9jKSB7XG4gICAgICBpZiAoa2V5IGluIGlnbm9yZSkgY29udGludWU7XG4gICAgICBmaW5hbGRlc3RpbmF0aW9uW2tleV0gPSBsb2Nba2V5XTtcbiAgICB9XG5cbiAgICBpZiAoZmluYWxkZXN0aW5hdGlvbi5zbGFzaGVzID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGZpbmFsZGVzdGluYXRpb24uc2xhc2hlcyA9IHNsYXNoZXMudGVzdChsb2MuaHJlZik7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGZpbmFsZGVzdGluYXRpb247XG59XG5cbi8qKlxuICogQ2hlY2sgd2hldGhlciBhIHByb3RvY29sIHNjaGVtZSBpcyBzcGVjaWFsLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBUaGUgcHJvdG9jb2wgc2NoZW1lIG9mIHRoZSBVUkxcbiAqIEByZXR1cm4ge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgcHJvdG9jb2wgc2NoZW1lIGlzIHNwZWNpYWwsIGVsc2UgYGZhbHNlYFxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gaXNTcGVjaWFsKHNjaGVtZSkge1xuICByZXR1cm4gKFxuICAgIHNjaGVtZSA9PT0gJ2ZpbGU6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ2Z0cDonIHx8XG4gICAgc2NoZW1lID09PSAnaHR0cDonIHx8XG4gICAgc2NoZW1lID09PSAnaHR0cHM6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ3dzOicgfHxcbiAgICBzY2hlbWUgPT09ICd3c3M6J1xuICApO1xufVxuXG4vKipcbiAqIEB0eXBlZGVmIFByb3RvY29sRXh0cmFjdFxuICogQHR5cGUgT2JqZWN0XG4gKiBAcHJvcGVydHkge1N0cmluZ30gcHJvdG9jb2wgUHJvdG9jb2wgbWF0Y2hlZCBpbiB0aGUgVVJMLCBpbiBsb3dlcmNhc2UuXG4gKiBAcHJvcGVydHkge0Jvb2xlYW59IHNsYXNoZXMgYHRydWVgIGlmIHByb3RvY29sIGlzIGZvbGxvd2VkIGJ5IFwiLy9cIiwgZWxzZSBgZmFsc2VgLlxuICogQHByb3BlcnR5IHtTdHJpbmd9IHJlc3QgUmVzdCBvZiB0aGUgVVJMIHRoYXQgaXMgbm90IHBhcnQgb2YgdGhlIHByb3RvY29sLlxuICovXG5cbi8qKlxuICogRXh0cmFjdCBwcm90b2NvbCBpbmZvcm1hdGlvbiBmcm9tIGEgVVJMIHdpdGgvd2l0aG91dCBkb3VibGUgc2xhc2ggKFwiLy9cIikuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IGFkZHJlc3MgVVJMIHdlIHdhbnQgdG8gZXh0cmFjdCBmcm9tLlxuICogQHBhcmFtIHtPYmplY3R9IGxvY2F0aW9uXG4gKiBAcmV0dXJuIHtQcm90b2NvbEV4dHJhY3R9IEV4dHJhY3RlZCBpbmZvcm1hdGlvbi5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGV4dHJhY3RQcm90b2NvbChhZGRyZXNzLCBsb2NhdGlvbikge1xuICBhZGRyZXNzID0gdHJpbUxlZnQoYWRkcmVzcyk7XG4gIGFkZHJlc3MgPSBhZGRyZXNzLnJlcGxhY2UoQ1JIVExGLCAnJyk7XG4gIGxvY2F0aW9uID0gbG9jYXRpb24gfHwge307XG5cbiAgdmFyIG1hdGNoID0gcHJvdG9jb2xyZS5leGVjKGFkZHJlc3MpO1xuICB2YXIgcHJvdG9jb2wgPSBtYXRjaFsxXSA/IG1hdGNoWzFdLnRvTG93ZXJDYXNlKCkgOiAnJztcbiAgdmFyIGZvcndhcmRTbGFzaGVzID0gISFtYXRjaFsyXTtcbiAgdmFyIG90aGVyU2xhc2hlcyA9ICEhbWF0Y2hbM107XG4gIHZhciBzbGFzaGVzQ291bnQgPSAwO1xuICB2YXIgcmVzdDtcblxuICBpZiAoZm9yd2FyZFNsYXNoZXMpIHtcbiAgICBpZiAob3RoZXJTbGFzaGVzKSB7XG4gICAgICByZXN0ID0gbWF0Y2hbMl0gKyBtYXRjaFszXSArIG1hdGNoWzRdO1xuICAgICAgc2xhc2hlc0NvdW50ID0gbWF0Y2hbMl0ubGVuZ3RoICsgbWF0Y2hbM10ubGVuZ3RoO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXN0ID0gbWF0Y2hbMl0gKyBtYXRjaFs0XTtcbiAgICAgIHNsYXNoZXNDb3VudCA9IG1hdGNoWzJdLmxlbmd0aDtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgaWYgKG90aGVyU2xhc2hlcykge1xuICAgICAgcmVzdCA9IG1hdGNoWzNdICsgbWF0Y2hbNF07XG4gICAgICBzbGFzaGVzQ291bnQgPSBtYXRjaFszXS5sZW5ndGg7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlc3QgPSBtYXRjaFs0XVxuICAgIH1cbiAgfVxuXG4gIGlmIChwcm90b2NvbCA9PT0gJ2ZpbGU6Jykge1xuICAgIGlmIChzbGFzaGVzQ291bnQgPj0gMikge1xuICAgICAgcmVzdCA9IHJlc3Quc2xpY2UoMik7XG4gICAgfVxuICB9IGVsc2UgaWYgKGlzU3BlY2lhbChwcm90b2NvbCkpIHtcbiAgICByZXN0ID0gbWF0Y2hbNF07XG4gIH0gZWxzZSBpZiAocHJvdG9jb2wpIHtcbiAgICBpZiAoZm9yd2FyZFNsYXNoZXMpIHtcbiAgICAgIHJlc3QgPSByZXN0LnNsaWNlKDIpO1xuICAgIH1cbiAgfSBlbHNlIGlmIChzbGFzaGVzQ291bnQgPj0gMiAmJiBpc1NwZWNpYWwobG9jYXRpb24ucHJvdG9jb2wpKSB7XG4gICAgcmVzdCA9IG1hdGNoWzRdO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBwcm90b2NvbDogcHJvdG9jb2wsXG4gICAgc2xhc2hlczogZm9yd2FyZFNsYXNoZXMgfHwgaXNTcGVjaWFsKHByb3RvY29sKSxcbiAgICBzbGFzaGVzQ291bnQ6IHNsYXNoZXNDb3VudCxcbiAgICByZXN0OiByZXN0XG4gIH07XG59XG5cbi8qKlxuICogUmVzb2x2ZSBhIHJlbGF0aXZlIFVSTCBwYXRobmFtZSBhZ2FpbnN0IGEgYmFzZSBVUkwgcGF0aG5hbWUuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IHJlbGF0aXZlIFBhdGhuYW1lIG9mIHRoZSByZWxhdGl2ZSBVUkwuXG4gKiBAcGFyYW0ge1N0cmluZ30gYmFzZSBQYXRobmFtZSBvZiB0aGUgYmFzZSBVUkwuXG4gKiBAcmV0dXJuIHtTdHJpbmd9IFJlc29sdmVkIHBhdGhuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gcmVzb2x2ZShyZWxhdGl2ZSwgYmFzZSkge1xuICBpZiAocmVsYXRpdmUgPT09ICcnKSByZXR1cm4gYmFzZTtcblxuICB2YXIgcGF0aCA9IChiYXNlIHx8ICcvJykuc3BsaXQoJy8nKS5zbGljZSgwLCAtMSkuY29uY2F0KHJlbGF0aXZlLnNwbGl0KCcvJykpXG4gICAgLCBpID0gcGF0aC5sZW5ndGhcbiAgICAsIGxhc3QgPSBwYXRoW2kgLSAxXVxuICAgICwgdW5zaGlmdCA9IGZhbHNlXG4gICAgLCB1cCA9IDA7XG5cbiAgd2hpbGUgKGktLSkge1xuICAgIGlmIChwYXRoW2ldID09PSAnLicpIHtcbiAgICAgIHBhdGguc3BsaWNlKGksIDEpO1xuICAgIH0gZWxzZSBpZiAocGF0aFtpXSA9PT0gJy4uJykge1xuICAgICAgcGF0aC5zcGxpY2UoaSwgMSk7XG4gICAgICB1cCsrO1xuICAgIH0gZWxzZSBpZiAodXApIHtcbiAgICAgIGlmIChpID09PSAwKSB1bnNoaWZ0ID0gdHJ1ZTtcbiAgICAgIHBhdGguc3BsaWNlKGksIDEpO1xuICAgICAgdXAtLTtcbiAgICB9XG4gIH1cblxuICBpZiAodW5zaGlmdCkgcGF0aC51bnNoaWZ0KCcnKTtcbiAgaWYgKGxhc3QgPT09ICcuJyB8fCBsYXN0ID09PSAnLi4nKSBwYXRoLnB1c2goJycpO1xuXG4gIHJldHVybiBwYXRoLmpvaW4oJy8nKTtcbn1cblxuLyoqXG4gKiBUaGUgYWN0dWFsIFVSTCBpbnN0YW5jZS4gSW5zdGVhZCBvZiByZXR1cm5pbmcgYW4gb2JqZWN0IHdlJ3ZlIG9wdGVkLWluIHRvXG4gKiBjcmVhdGUgYW4gYWN0dWFsIGNvbnN0cnVjdG9yIGFzIGl0J3MgbXVjaCBtb3JlIG1lbW9yeSBlZmZpY2llbnQgYW5kXG4gKiBmYXN0ZXIgYW5kIGl0IHBsZWFzZXMgbXkgT0NELlxuICpcbiAqIEl0IGlzIHdvcnRoIG5vdGluZyB0aGF0IHdlIHNob3VsZCBub3QgdXNlIGBVUkxgIGFzIGNsYXNzIG5hbWUgdG8gcHJldmVudFxuICogY2xhc2hlcyB3aXRoIHRoZSBnbG9iYWwgVVJMIGluc3RhbmNlIHRoYXQgZ290IGludHJvZHVjZWQgaW4gYnJvd3NlcnMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcGFyYW0ge1N0cmluZ30gYWRkcmVzcyBVUkwgd2Ugd2FudCB0byBwYXJzZS5cbiAqIEBwYXJhbSB7T2JqZWN0fFN0cmluZ30gW2xvY2F0aW9uXSBMb2NhdGlvbiBkZWZhdWx0cyBmb3IgcmVsYXRpdmUgcGF0aHMuXG4gKiBAcGFyYW0ge0Jvb2xlYW58RnVuY3Rpb259IFtwYXJzZXJdIFBhcnNlciBmb3IgdGhlIHF1ZXJ5IHN0cmluZy5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIFVybChhZGRyZXNzLCBsb2NhdGlvbiwgcGFyc2VyKSB7XG4gIGFkZHJlc3MgPSB0cmltTGVmdChhZGRyZXNzKTtcbiAgYWRkcmVzcyA9IGFkZHJlc3MucmVwbGFjZShDUkhUTEYsICcnKTtcblxuICBpZiAoISh0aGlzIGluc3RhbmNlb2YgVXJsKSkge1xuICAgIHJldHVybiBuZXcgVXJsKGFkZHJlc3MsIGxvY2F0aW9uLCBwYXJzZXIpO1xuICB9XG5cbiAgdmFyIHJlbGF0aXZlLCBleHRyYWN0ZWQsIHBhcnNlLCBpbnN0cnVjdGlvbiwgaW5kZXgsIGtleVxuICAgICwgaW5zdHJ1Y3Rpb25zID0gcnVsZXMuc2xpY2UoKVxuICAgICwgdHlwZSA9IHR5cGVvZiBsb2NhdGlvblxuICAgICwgdXJsID0gdGhpc1xuICAgICwgaSA9IDA7XG5cbiAgLy9cbiAgLy8gVGhlIGZvbGxvd2luZyBpZiBzdGF0ZW1lbnRzIGFsbG93cyB0aGlzIG1vZHVsZSB0d28gaGF2ZSBjb21wYXRpYmlsaXR5IHdpdGhcbiAgLy8gMiBkaWZmZXJlbnQgQVBJOlxuICAvL1xuICAvLyAxLiBOb2RlLmpzJ3MgYHVybC5wYXJzZWAgYXBpIHdoaWNoIGFjY2VwdHMgYSBVUkwsIGJvb2xlYW4gYXMgYXJndW1lbnRzXG4gIC8vICAgIHdoZXJlIHRoZSBib29sZWFuIGluZGljYXRlcyB0aGF0IHRoZSBxdWVyeSBzdHJpbmcgc2hvdWxkIGFsc28gYmUgcGFyc2VkLlxuICAvL1xuICAvLyAyLiBUaGUgYFVSTGAgaW50ZXJmYWNlIG9mIHRoZSBicm93c2VyIHdoaWNoIGFjY2VwdHMgYSBVUkwsIG9iamVjdCBhc1xuICAvLyAgICBhcmd1bWVudHMuIFRoZSBzdXBwbGllZCBvYmplY3Qgd2lsbCBiZSB1c2VkIGFzIGRlZmF1bHQgdmFsdWVzIC8gZmFsbC1iYWNrXG4gIC8vICAgIGZvciByZWxhdGl2ZSBwYXRocy5cbiAgLy9cbiAgaWYgKCdvYmplY3QnICE9PSB0eXBlICYmICdzdHJpbmcnICE9PSB0eXBlKSB7XG4gICAgcGFyc2VyID0gbG9jYXRpb247XG4gICAgbG9jYXRpb24gPSBudWxsO1xuICB9XG5cbiAgaWYgKHBhcnNlciAmJiAnZnVuY3Rpb24nICE9PSB0eXBlb2YgcGFyc2VyKSBwYXJzZXIgPSBxcy5wYXJzZTtcblxuICBsb2NhdGlvbiA9IGxvbGNhdGlvbihsb2NhdGlvbik7XG5cbiAgLy9cbiAgLy8gRXh0cmFjdCBwcm90b2NvbCBpbmZvcm1hdGlvbiBiZWZvcmUgcnVubmluZyB0aGUgaW5zdHJ1Y3Rpb25zLlxuICAvL1xuICBleHRyYWN0ZWQgPSBleHRyYWN0UHJvdG9jb2woYWRkcmVzcyB8fCAnJywgbG9jYXRpb24pO1xuICByZWxhdGl2ZSA9ICFleHRyYWN0ZWQucHJvdG9jb2wgJiYgIWV4dHJhY3RlZC5zbGFzaGVzO1xuICB1cmwuc2xhc2hlcyA9IGV4dHJhY3RlZC5zbGFzaGVzIHx8IHJlbGF0aXZlICYmIGxvY2F0aW9uLnNsYXNoZXM7XG4gIHVybC5wcm90b2NvbCA9IGV4dHJhY3RlZC5wcm90b2NvbCB8fCBsb2NhdGlvbi5wcm90b2NvbCB8fCAnJztcbiAgYWRkcmVzcyA9IGV4dHJhY3RlZC5yZXN0O1xuXG4gIC8vXG4gIC8vIFdoZW4gdGhlIGF1dGhvcml0eSBjb21wb25lbnQgaXMgYWJzZW50IHRoZSBVUkwgc3RhcnRzIHdpdGggYSBwYXRoXG4gIC8vIGNvbXBvbmVudC5cbiAgLy9cbiAgaWYgKFxuICAgIGV4dHJhY3RlZC5wcm90b2NvbCA9PT0gJ2ZpbGU6JyAmJiAoXG4gICAgICBleHRyYWN0ZWQuc2xhc2hlc0NvdW50ICE9PSAyIHx8IHdpbmRvd3NEcml2ZUxldHRlci50ZXN0KGFkZHJlc3MpKSB8fFxuICAgICghZXh0cmFjdGVkLnNsYXNoZXMgJiZcbiAgICAgIChleHRyYWN0ZWQucHJvdG9jb2wgfHxcbiAgICAgICAgZXh0cmFjdGVkLnNsYXNoZXNDb3VudCA8IDIgfHxcbiAgICAgICAgIWlzU3BlY2lhbCh1cmwucHJvdG9jb2wpKSlcbiAgKSB7XG4gICAgaW5zdHJ1Y3Rpb25zWzNdID0gWy8oLiopLywgJ3BhdGhuYW1lJ107XG4gIH1cblxuICBmb3IgKDsgaSA8IGluc3RydWN0aW9ucy5sZW5ndGg7IGkrKykge1xuICAgIGluc3RydWN0aW9uID0gaW5zdHJ1Y3Rpb25zW2ldO1xuXG4gICAgaWYgKHR5cGVvZiBpbnN0cnVjdGlvbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgYWRkcmVzcyA9IGluc3RydWN0aW9uKGFkZHJlc3MsIHVybCk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBwYXJzZSA9IGluc3RydWN0aW9uWzBdO1xuICAgIGtleSA9IGluc3RydWN0aW9uWzFdO1xuXG4gICAgaWYgKHBhcnNlICE9PSBwYXJzZSkge1xuICAgICAgdXJsW2tleV0gPSBhZGRyZXNzO1xuICAgIH0gZWxzZSBpZiAoJ3N0cmluZycgPT09IHR5cGVvZiBwYXJzZSkge1xuICAgICAgaW5kZXggPSBwYXJzZSA9PT0gJ0AnXG4gICAgICAgID8gYWRkcmVzcy5sYXN0SW5kZXhPZihwYXJzZSlcbiAgICAgICAgOiBhZGRyZXNzLmluZGV4T2YocGFyc2UpO1xuXG4gICAgICBpZiAofmluZGV4KSB7XG4gICAgICAgIGlmICgnbnVtYmVyJyA9PT0gdHlwZW9mIGluc3RydWN0aW9uWzJdKSB7XG4gICAgICAgICAgdXJsW2tleV0gPSBhZGRyZXNzLnNsaWNlKDAsIGluZGV4KTtcbiAgICAgICAgICBhZGRyZXNzID0gYWRkcmVzcy5zbGljZShpbmRleCArIGluc3RydWN0aW9uWzJdKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB1cmxba2V5XSA9IGFkZHJlc3Muc2xpY2UoaW5kZXgpO1xuICAgICAgICAgIGFkZHJlc3MgPSBhZGRyZXNzLnNsaWNlKDAsIGluZGV4KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoKGluZGV4ID0gcGFyc2UuZXhlYyhhZGRyZXNzKSkpIHtcbiAgICAgIHVybFtrZXldID0gaW5kZXhbMV07XG4gICAgICBhZGRyZXNzID0gYWRkcmVzcy5zbGljZSgwLCBpbmRleC5pbmRleCk7XG4gICAgfVxuXG4gICAgdXJsW2tleV0gPSB1cmxba2V5XSB8fCAoXG4gICAgICByZWxhdGl2ZSAmJiBpbnN0cnVjdGlvblszXSA/IGxvY2F0aW9uW2tleV0gfHwgJycgOiAnJ1xuICAgICk7XG5cbiAgICAvL1xuICAgIC8vIEhvc3RuYW1lLCBob3N0IGFuZCBwcm90b2NvbCBzaG91bGQgYmUgbG93ZXJjYXNlZCBzbyB0aGV5IGNhbiBiZSB1c2VkIHRvXG4gICAgLy8gY3JlYXRlIGEgcHJvcGVyIGBvcmlnaW5gLlxuICAgIC8vXG4gICAgaWYgKGluc3RydWN0aW9uWzRdKSB1cmxba2V5XSA9IHVybFtrZXldLnRvTG93ZXJDYXNlKCk7XG4gIH1cblxuICAvL1xuICAvLyBBbHNvIHBhcnNlIHRoZSBzdXBwbGllZCBxdWVyeSBzdHJpbmcgaW4gdG8gYW4gb2JqZWN0LiBJZiB3ZSdyZSBzdXBwbGllZFxuICAvLyB3aXRoIGEgY3VzdG9tIHBhcnNlciBhcyBmdW5jdGlvbiB1c2UgdGhhdCBpbnN0ZWFkIG9mIHRoZSBkZWZhdWx0IGJ1aWxkLWluXG4gIC8vIHBhcnNlci5cbiAgLy9cbiAgaWYgKHBhcnNlcikgdXJsLnF1ZXJ5ID0gcGFyc2VyKHVybC5xdWVyeSk7XG5cbiAgLy9cbiAgLy8gSWYgdGhlIFVSTCBpcyByZWxhdGl2ZSwgcmVzb2x2ZSB0aGUgcGF0aG5hbWUgYWdhaW5zdCB0aGUgYmFzZSBVUkwuXG4gIC8vXG4gIGlmIChcbiAgICAgIHJlbGF0aXZlXG4gICAgJiYgbG9jYXRpb24uc2xhc2hlc1xuICAgICYmIHVybC5wYXRobmFtZS5jaGFyQXQoMCkgIT09ICcvJ1xuICAgICYmICh1cmwucGF0aG5hbWUgIT09ICcnIHx8IGxvY2F0aW9uLnBhdGhuYW1lICE9PSAnJylcbiAgKSB7XG4gICAgdXJsLnBhdGhuYW1lID0gcmVzb2x2ZSh1cmwucGF0aG5hbWUsIGxvY2F0aW9uLnBhdGhuYW1lKTtcbiAgfVxuXG4gIC8vXG4gIC8vIERlZmF1bHQgdG8gYSAvIGZvciBwYXRobmFtZSBpZiBub25lIGV4aXN0cy4gVGhpcyBub3JtYWxpemVzIHRoZSBVUkxcbiAgLy8gdG8gYWx3YXlzIGhhdmUgYSAvXG4gIC8vXG4gIGlmICh1cmwucGF0aG5hbWUuY2hhckF0KDApICE9PSAnLycgJiYgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkpIHtcbiAgICB1cmwucGF0aG5hbWUgPSAnLycgKyB1cmwucGF0aG5hbWU7XG4gIH1cblxuICAvL1xuICAvLyBXZSBzaG91bGQgbm90IGFkZCBwb3J0IG51bWJlcnMgaWYgdGhleSBhcmUgYWxyZWFkeSB0aGUgZGVmYXVsdCBwb3J0IG51bWJlclxuICAvLyBmb3IgYSBnaXZlbiBwcm90b2NvbC4gQXMgdGhlIGhvc3QgYWxzbyBjb250YWlucyB0aGUgcG9ydCBudW1iZXIgd2UncmUgZ29pbmdcbiAgLy8gb3ZlcnJpZGUgaXQgd2l0aCB0aGUgaG9zdG5hbWUgd2hpY2ggY29udGFpbnMgbm8gcG9ydCBudW1iZXIuXG4gIC8vXG4gIGlmICghcmVxdWlyZWQodXJsLnBvcnQsIHVybC5wcm90b2NvbCkpIHtcbiAgICB1cmwuaG9zdCA9IHVybC5ob3N0bmFtZTtcbiAgICB1cmwucG9ydCA9ICcnO1xuICB9XG5cbiAgLy9cbiAgLy8gUGFyc2UgZG93biB0aGUgYGF1dGhgIGZvciB0aGUgdXNlcm5hbWUgYW5kIHBhc3N3b3JkLlxuICAvL1xuICB1cmwudXNlcm5hbWUgPSB1cmwucGFzc3dvcmQgPSAnJztcblxuICBpZiAodXJsLmF1dGgpIHtcbiAgICBpbmRleCA9IHVybC5hdXRoLmluZGV4T2YoJzonKTtcblxuICAgIGlmICh+aW5kZXgpIHtcbiAgICAgIHVybC51c2VybmFtZSA9IHVybC5hdXRoLnNsaWNlKDAsIGluZGV4KTtcbiAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnVzZXJuYW1lKSk7XG5cbiAgICAgIHVybC5wYXNzd29yZCA9IHVybC5hdXRoLnNsaWNlKGluZGV4ICsgMSk7XG4gICAgICB1cmwucGFzc3dvcmQgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC5wYXNzd29yZCkpXG4gICAgfSBlbHNlIHtcbiAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLmF1dGgpKTtcbiAgICB9XG5cbiAgICB1cmwuYXV0aCA9IHVybC5wYXNzd29yZCA/IHVybC51c2VybmFtZSArJzonKyB1cmwucGFzc3dvcmQgOiB1cmwudXNlcm5hbWU7XG4gIH1cblxuICB1cmwub3JpZ2luID0gdXJsLnByb3RvY29sICE9PSAnZmlsZTonICYmIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpICYmIHVybC5ob3N0XG4gICAgPyB1cmwucHJvdG9jb2wgKycvLycrIHVybC5ob3N0XG4gICAgOiAnbnVsbCc7XG5cbiAgLy9cbiAgLy8gVGhlIGhyZWYgaXMganVzdCB0aGUgY29tcGlsZWQgcmVzdWx0LlxuICAvL1xuICB1cmwuaHJlZiA9IHVybC50b1N0cmluZygpO1xufVxuXG4vKipcbiAqIFRoaXMgaXMgY29udmVuaWVuY2UgbWV0aG9kIGZvciBjaGFuZ2luZyBwcm9wZXJ0aWVzIGluIHRoZSBVUkwgaW5zdGFuY2UgdG9cbiAqIGluc3VyZSB0aGF0IHRoZXkgYWxsIHByb3BhZ2F0ZSBjb3JyZWN0bHkuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IHBhcnQgICAgICAgICAgUHJvcGVydHkgd2UgbmVlZCB0byBhZGp1c3QuXG4gKiBAcGFyYW0ge01peGVkfSB2YWx1ZSAgICAgICAgICBUaGUgbmV3bHkgYXNzaWduZWQgdmFsdWUuXG4gKiBAcGFyYW0ge0Jvb2xlYW58RnVuY3Rpb259IGZuICBXaGVuIHNldHRpbmcgdGhlIHF1ZXJ5LCBpdCB3aWxsIGJlIHRoZSBmdW5jdGlvblxuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXNlZCB0byBwYXJzZSB0aGUgcXVlcnkuXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBXaGVuIHNldHRpbmcgdGhlIHByb3RvY29sLCBkb3VibGUgc2xhc2ggd2lsbCBiZVxuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVtb3ZlZCBmcm9tIHRoZSBmaW5hbCB1cmwgaWYgaXQgaXMgdHJ1ZS5cbiAqIEByZXR1cm5zIHtVUkx9IFVSTCBpbnN0YW5jZSBmb3IgY2hhaW5pbmcuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIHNldChwYXJ0LCB2YWx1ZSwgZm4pIHtcbiAgdmFyIHVybCA9IHRoaXM7XG5cbiAgc3dpdGNoIChwYXJ0KSB7XG4gICAgY2FzZSAncXVlcnknOlxuICAgICAgaWYgKCdzdHJpbmcnID09PSB0eXBlb2YgdmFsdWUgJiYgdmFsdWUubGVuZ3RoKSB7XG4gICAgICAgIHZhbHVlID0gKGZuIHx8IHFzLnBhcnNlKSh2YWx1ZSk7XG4gICAgICB9XG5cbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdwb3J0JzpcbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuXG4gICAgICBpZiAoIXJlcXVpcmVkKHZhbHVlLCB1cmwucHJvdG9jb2wpKSB7XG4gICAgICAgIHVybC5ob3N0ID0gdXJsLmhvc3RuYW1lO1xuICAgICAgICB1cmxbcGFydF0gPSAnJztcbiAgICAgIH0gZWxzZSBpZiAodmFsdWUpIHtcbiAgICAgICAgdXJsLmhvc3QgPSB1cmwuaG9zdG5hbWUgKyc6JysgdmFsdWU7XG4gICAgICB9XG5cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAnaG9zdG5hbWUnOlxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG5cbiAgICAgIGlmICh1cmwucG9ydCkgdmFsdWUgKz0gJzonKyB1cmwucG9ydDtcbiAgICAgIHVybC5ob3N0ID0gdmFsdWU7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2hvc3QnOlxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG5cbiAgICAgIGlmIChwb3J0LnRlc3QodmFsdWUpKSB7XG4gICAgICAgIHZhbHVlID0gdmFsdWUuc3BsaXQoJzonKTtcbiAgICAgICAgdXJsLnBvcnQgPSB2YWx1ZS5wb3AoKTtcbiAgICAgICAgdXJsLmhvc3RuYW1lID0gdmFsdWUuam9pbignOicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsLmhvc3RuYW1lID0gdmFsdWU7XG4gICAgICAgIHVybC5wb3J0ID0gJyc7XG4gICAgICB9XG5cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncHJvdG9jb2wnOlxuICAgICAgdXJsLnByb3RvY29sID0gdmFsdWUudG9Mb3dlckNhc2UoKTtcbiAgICAgIHVybC5zbGFzaGVzID0gIWZuO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdwYXRobmFtZSc6XG4gICAgY2FzZSAnaGFzaCc6XG4gICAgICBpZiAodmFsdWUpIHtcbiAgICAgICAgdmFyIGNoYXIgPSBwYXJ0ID09PSAncGF0aG5hbWUnID8gJy8nIDogJyMnO1xuICAgICAgICB1cmxbcGFydF0gPSB2YWx1ZS5jaGFyQXQoMCkgIT09IGNoYXIgPyBjaGFyICsgdmFsdWUgOiB2YWx1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICd1c2VybmFtZSc6XG4gICAgY2FzZSAncGFzc3dvcmQnOlxuICAgICAgdXJsW3BhcnRdID0gZW5jb2RlVVJJQ29tcG9uZW50KHZhbHVlKTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAnYXV0aCc6XG4gICAgICB2YXIgaW5kZXggPSB2YWx1ZS5pbmRleE9mKCc6Jyk7XG5cbiAgICAgIGlmICh+aW5kZXgpIHtcbiAgICAgICAgdXJsLnVzZXJuYW1lID0gdmFsdWUuc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC51c2VybmFtZSkpO1xuXG4gICAgICAgIHVybC5wYXNzd29yZCA9IHZhbHVlLnNsaWNlKGluZGV4ICsgMSk7XG4gICAgICAgIHVybC5wYXNzd29yZCA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnBhc3N3b3JkKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHZhbHVlKSk7XG4gICAgICB9XG4gIH1cblxuICBmb3IgKHZhciBpID0gMDsgaSA8IHJ1bGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGlucyA9IHJ1bGVzW2ldO1xuXG4gICAgaWYgKGluc1s0XSkgdXJsW2luc1sxXV0gPSB1cmxbaW5zWzFdXS50b0xvd2VyQ2FzZSgpO1xuICB9XG5cbiAgdXJsLmF1dGggPSB1cmwucGFzc3dvcmQgPyB1cmwudXNlcm5hbWUgKyc6JysgdXJsLnBhc3N3b3JkIDogdXJsLnVzZXJuYW1lO1xuXG4gIHVybC5vcmlnaW4gPSB1cmwucHJvdG9jb2wgIT09ICdmaWxlOicgJiYgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgJiYgdXJsLmhvc3RcbiAgICA/IHVybC5wcm90b2NvbCArJy8vJysgdXJsLmhvc3RcbiAgICA6ICdudWxsJztcblxuICB1cmwuaHJlZiA9IHVybC50b1N0cmluZygpO1xuXG4gIHJldHVybiB1cmw7XG59XG5cbi8qKlxuICogVHJhbnNmb3JtIHRoZSBwcm9wZXJ0aWVzIGJhY2sgaW4gdG8gYSB2YWxpZCBhbmQgZnVsbCBVUkwgc3RyaW5nLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IHN0cmluZ2lmeSBPcHRpb25hbCBxdWVyeSBzdHJpbmdpZnkgZnVuY3Rpb24uXG4gKiBAcmV0dXJucyB7U3RyaW5nfSBDb21waWxlZCB2ZXJzaW9uIG9mIHRoZSBVUkwuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIHRvU3RyaW5nKHN0cmluZ2lmeSkge1xuICBpZiAoIXN0cmluZ2lmeSB8fCAnZnVuY3Rpb24nICE9PSB0eXBlb2Ygc3RyaW5naWZ5KSBzdHJpbmdpZnkgPSBxcy5zdHJpbmdpZnk7XG5cbiAgdmFyIHF1ZXJ5XG4gICAgLCB1cmwgPSB0aGlzXG4gICAgLCBob3N0ID0gdXJsLmhvc3RcbiAgICAsIHByb3RvY29sID0gdXJsLnByb3RvY29sO1xuXG4gIGlmIChwcm90b2NvbCAmJiBwcm90b2NvbC5jaGFyQXQocHJvdG9jb2wubGVuZ3RoIC0gMSkgIT09ICc6JykgcHJvdG9jb2wgKz0gJzonO1xuXG4gIHZhciByZXN1bHQgPVxuICAgIHByb3RvY29sICtcbiAgICAoKHVybC5wcm90b2NvbCAmJiB1cmwuc2xhc2hlcykgfHwgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgPyAnLy8nIDogJycpO1xuXG4gIGlmICh1cmwudXNlcm5hbWUpIHtcbiAgICByZXN1bHQgKz0gdXJsLnVzZXJuYW1lO1xuICAgIGlmICh1cmwucGFzc3dvcmQpIHJlc3VsdCArPSAnOicrIHVybC5wYXNzd29yZDtcbiAgICByZXN1bHQgKz0gJ0AnO1xuICB9IGVsc2UgaWYgKHVybC5wYXNzd29yZCkge1xuICAgIHJlc3VsdCArPSAnOicrIHVybC5wYXNzd29yZDtcbiAgICByZXN1bHQgKz0gJ0AnO1xuICB9IGVsc2UgaWYgKFxuICAgIHVybC5wcm90b2NvbCAhPT0gJ2ZpbGU6JyAmJlxuICAgIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpICYmXG4gICAgIWhvc3QgJiZcbiAgICB1cmwucGF0aG5hbWUgIT09ICcvJ1xuICApIHtcbiAgICAvL1xuICAgIC8vIEFkZCBiYWNrIHRoZSBlbXB0eSB1c2VyaW5mbywgb3RoZXJ3aXNlIHRoZSBvcmlnaW5hbCBpbnZhbGlkIFVSTFxuICAgIC8vIG1pZ2h0IGJlIHRyYW5zZm9ybWVkIGludG8gYSB2YWxpZCBvbmUgd2l0aCBgdXJsLnBhdGhuYW1lYCBhcyBob3N0LlxuICAgIC8vXG4gICAgcmVzdWx0ICs9ICdAJztcbiAgfVxuXG4gIC8vXG4gIC8vIFRyYWlsaW5nIGNvbG9uIGlzIHJlbW92ZWQgZnJvbSBgdXJsLmhvc3RgIHdoZW4gaXQgaXMgcGFyc2VkLiBJZiBpdCBzdGlsbFxuICAvLyBlbmRzIHdpdGggYSBjb2xvbiwgdGhlbiBhZGQgYmFjayB0aGUgdHJhaWxpbmcgY29sb24gdGhhdCB3YXMgcmVtb3ZlZC4gVGhpc1xuICAvLyBwcmV2ZW50cyBhbiBpbnZhbGlkIFVSTCBmcm9tIGJlaW5nIHRyYW5zZm9ybWVkIGludG8gYSB2YWxpZCBvbmUuXG4gIC8vXG4gIGlmIChob3N0W2hvc3QubGVuZ3RoIC0gMV0gPT09ICc6JyB8fCAocG9ydC50ZXN0KHVybC5ob3N0bmFtZSkgJiYgIXVybC5wb3J0KSkge1xuICAgIGhvc3QgKz0gJzonO1xuICB9XG5cbiAgcmVzdWx0ICs9IGhvc3QgKyB1cmwucGF0aG5hbWU7XG5cbiAgcXVlcnkgPSAnb2JqZWN0JyA9PT0gdHlwZW9mIHVybC5xdWVyeSA/IHN0cmluZ2lmeSh1cmwucXVlcnkpIDogdXJsLnF1ZXJ5O1xuICBpZiAocXVlcnkpIHJlc3VsdCArPSAnPycgIT09IHF1ZXJ5LmNoYXJBdCgwKSA/ICc/JysgcXVlcnkgOiBxdWVyeTtcblxuICBpZiAodXJsLmhhc2gpIHJlc3VsdCArPSB1cmwuaGFzaDtcblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG5VcmwucHJvdG90eXBlID0geyBzZXQ6IHNldCwgdG9TdHJpbmc6IHRvU3RyaW5nIH07XG5cbi8vXG4vLyBFeHBvc2UgdGhlIFVSTCBwYXJzZXIgYW5kIHNvbWUgYWRkaXRpb25hbCBwcm9wZXJ0aWVzIHRoYXQgbWlnaHQgYmUgdXNlZnVsIGZvclxuLy8gb3RoZXJzIG9yIHRlc3RpbmcuXG4vL1xuVXJsLmV4dHJhY3RQcm90b2NvbCA9IGV4dHJhY3RQcm90b2NvbDtcblVybC5sb2NhdGlvbiA9IGxvbGNhdGlvbjtcblVybC50cmltTGVmdCA9IHRyaW1MZWZ0O1xuVXJsLnFzID0gcXM7XG5cbm1vZHVsZS5leHBvcnRzID0gVXJsO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5qb2luID0gZXhwb3J0cy5nZXRRdWVyeVBhcmFtcyA9IGV4cG9ydHMud2l0aFF1ZXJ5UGFyYW1zID0gdm9pZCAwO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9lbnN1cmVcIik7XG5jb25zdCBxc18xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJxc1wiKSk7XG5jb25zdCB1cmxfcGFyc2VfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwidXJsLXBhcnNlXCIpKTtcbi8qKlxuICogSGVscGVyIHRvIGNyZWF0ZSBhIG5ldyBVUkwgYnkgYXBwZW5kaW5nIHBhcmFtZXRlcnMgdG8gYSBiYXNlIFVSTC5cbiAqXG4gKiBUaGUgaW5wdXQgVVJMIG1heSBvciBtYXkgbm90IGhhdmluZyBleGlzdGluZyBwYXJhbWV0ZXJzLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIC8vIFJldHVybnMgYFwiL3NvbWVBcGkvc29tZUVuZHBvaW50P3Rva2VuPWFzZGYmbGltaXQ9NVwiYFxuICogbGV0IHVybCA9IHdpdGhRdWVyeVBhcmFtcyhcIi9zb21lQXBpL3NvbWVFbmRwb2ludFwiLCB7dG9rZW46IFwiYXNkZlwiLCBsaW1pdDogNX0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIHdpdGhRdWVyeVBhcmFtcyh1cmwsIHBhcmFtcykge1xuICAgIGlmICghcGFyYW1zKSB7XG4gICAgICAgIHJldHVybiB1cmw7XG4gICAgfVxuICAgIGNvbnN0IHBhcnNlZFVybCA9ICgwLCB1cmxfcGFyc2VfMS5kZWZhdWx0KSh1cmwpO1xuICAgIC8vIE1lcmdlIHRoZSBwYXJhbXMgdG9nZXRoZXJcbiAgICBjb25zdCB1cGRhdGVkUGFyYW1zID0gT2JqZWN0LmFzc2lnbih7fSwgcXNfMS5kZWZhdWx0LnBhcnNlKHBhcnNlZFVybC5xdWVyeSwgeyBpZ25vcmVRdWVyeVByZWZpeDogdHJ1ZSB9KSwgcGFyYW1zKTtcbiAgICBwYXJzZWRVcmwuc2V0KCdxdWVyeScsIHFzXzEuZGVmYXVsdC5zdHJpbmdpZnkoSlNPTi5wYXJzZShKU09OLnN0cmluZ2lmeSh1cGRhdGVkUGFyYW1zKSksIHsgYWRkUXVlcnlQcmVmaXg6IHRydWUgfSkpO1xuICAgIHJldHVybiBwYXJzZWRVcmwudG9TdHJpbmcoKTtcbn1cbmV4cG9ydHMud2l0aFF1ZXJ5UGFyYW1zID0gd2l0aFF1ZXJ5UGFyYW1zO1xuLyoqXG4gKiBIZWxwZXIgdG8gdGFrZSBhIFVSTCBzdHJpbmcgYW5kIHJldHVybiB0aGUgcGFyYW1ldGVycyAoaWYgYW55KSBhcyBhIEphdmFTY3JpcHQgb2JqZWN0LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIC8vIFJldHVybnMgYHt0b2tlbjogXCJhc2RmXCIsIGxpbWl0OiBcIjVcIn1gXG4gKiBsZXQgcGFyYW1zID0gZ2V0UXVlcnlQYXJhbXMoXCIvc29tZUFwaS9zb21lRW5kcG9pbnQ/dG9rZW49YXNkZiZsaW1pdD01XCIpO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGdldFF1ZXJ5UGFyYW1zKHVybCkge1xuICAgIGNvbnN0IHBhcnNlZFVybCA9ICgwLCB1cmxfcGFyc2VfMS5kZWZhdWx0KSh1cmwpO1xuICAgIC8vIE1lcmdlIHRoZSBwYXJhbXMgdG9nZXRoZXJcbiAgICByZXR1cm4gcXNfMS5kZWZhdWx0LnBhcnNlKHBhcnNlZFVybC5xdWVyeSwgeyBpZ25vcmVRdWVyeVByZWZpeDogdHJ1ZSB9KTtcbn1cbmV4cG9ydHMuZ2V0UXVlcnlQYXJhbXMgPSBnZXRRdWVyeVBhcmFtcztcbi8qKlxuICogSm9pbnMgYWxsIHRoZSB0b2tlbnMgaW50byBhIHNpbmdsZSBVUkwgc3RyaW5nIHNlcGFyYXRlZCBieSAnLycuIFplcm8gbGVuZ3RoIHRva2VucyBjYXVzZSBlcnJvcnMuXG4gKiBAcGFyYW0gdG9rZW5zIFplcm8gb3IgbW9yZSB0b2tlbnMgdG8gYmUgY29tYmluZWQuIElmIHRva2VuIGRvZXNuJ3QgZW5kIHdpdGggJy8nLCBvbmUgd2lsbCBiZSBhZGRlZCBhcyB0aGUgc2VwYXJhdG9yXG4gKi9cbmZ1bmN0aW9uIGpvaW4oLi4udG9rZW5zKSB7XG4gICAgaWYgKCF0b2tlbnMgfHwgIXRva2Vucy5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuICcnO1xuICAgIH1cbiAgICBjb25zdCBjb21iaW5lZFRva2VucyA9IFtdO1xuICAgIGZvciAoY29uc3QgdG9rZW4gb2YgdG9rZW5zKSB7XG4gICAgICAgICgwLCBlbnN1cmVfMS5lbnN1cmVOb25FbXB0eVN0cmluZykodG9rZW4pO1xuICAgICAgICBpZiAoY29tYmluZWRUb2tlbnMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICBjb21iaW5lZFRva2Vucy5wdXNoKHRva2VuKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIC8vIEVuc3VyZSB0b2tlbnMgKG90aGVyIHRoYW4gdGhlIGZpcnN0KSBkb24ndCBoYXZlIGxlYWRpbmcgc2xhc2hlc1xuICAgICAgICAgICAgY29tYmluZWRUb2tlbnMucHVzaCh0b2tlbi5yZXBsYWNlKC9eXFwvKy8sICcnKSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0b2tlbi5lbmRzV2l0aCgnLycpKSB7XG4gICAgICAgICAgICBjb21iaW5lZFRva2Vucy5wdXNoKCcvJyk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgY29tYmluZWQgPSBjb21iaW5lZFRva2Vucy5qb2luKCcnKTtcbiAgICBpZiAoIXRva2Vuc1t0b2tlbnMubGVuZ3RoIC0gMV0uZW5kc1dpdGgoJy8nKSkge1xuICAgICAgICAvLyBVc2VyIGRpZG4ndCBwcm92aWRlIHRva2VuIHdpdGggLywgc3RyaXAgb3V0IHRoZSBsYXN0IG9uZVxuICAgICAgICByZXR1cm4gY29tYmluZWQuc2xpY2UoMCwgY29tYmluZWQubGVuZ3RoIC0gMSk7XG4gICAgfVxuICAgIHJldHVybiBjb21iaW5lZDtcbn1cbmV4cG9ydHMuam9pbiA9IGpvaW47XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyID0gZXhwb3J0cy51bnRyYW5zZm9ybUtleXMgPSBleHBvcnRzLnVudHJhbnNmb3JtQm9keSA9IGV4cG9ydHMudHJhbnNmb3JtQm9keSA9IGV4cG9ydHMuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlciA9IHZvaWQgMDtcbmNvbnN0IGNsb25lXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcImNsb25lXCIpKTtcbmNvbnN0IG9iamVjdF91dGlsc18xID0gcmVxdWlyZShcIi4vaGVscGVycy9vYmplY3RfdXRpbHNcIik7XG5jb25zdCBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3Qgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHVybF8xID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5mdW5jdGlvbiBnZW5lcmF0ZVBhcmFtTWFwKGtleXMsIG5hbWVUb1ZhbHVlTWFwLCBvcHRpb25hbE5hbWVzKSB7XG4gICAgY29uc3QgbWFwID0ge307XG4gICAga2V5cy5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgIGxldCB2YWwgPSBuYW1lVG9WYWx1ZU1hcFtrZXldO1xuICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIGlmIChvcHRpb25hbE5hbWVzICYmIG9wdGlvbmFsTmFtZXMuaGFzKGtleSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBOZXZlciBwYXNzIHVuZGVmaW5lZDtcbiAgICAgICAgICAgIHZhbCA9ICcnO1xuICAgICAgICB9XG4gICAgICAgIG1hcFtrZXldID0gdmFsO1xuICAgIH0pO1xuICAgIHJldHVybiBtYXA7XG59XG5mdW5jdGlvbiBnZW5lcmF0ZVF1ZXJ5UGFyYW1NYXAoa2V5cywgbmFtZVRvVmFsdWVNYXAsIG9wdGlvbmFsTmFtZXMpIHtcbiAgICBjb25zdCBtYXAgPSB7fTtcbiAgICBrZXlzLmZvckVhY2goa2V5ID0+IHtcbiAgICAgICAgbGV0IHZhbCA9IG5hbWVUb1ZhbHVlTWFwW2tleV07XG4gICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgaWYgKG9wdGlvbmFsTmFtZXMgJiYgb3B0aW9uYWxOYW1lcy5oYXMoa2V5KSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIE5ldmVyIHBhc3MgdW5kZWZpbmVkO1xuICAgICAgICAgICAgdmFsID0gJyc7XG4gICAgICAgIH1cbiAgICAgICAgbWFwW2tleV0gPSBlbmNvZGVVUklDb21wb25lbnQoU3RyaW5nKHZhbCkpO1xuICAgIH0pO1xuICAgIHJldHVybiBtYXA7XG59XG4vLyBBIHF1aWNrIGltcGxlbWVuYXRpb24gb2Ygc3RyaW5nLXRlbXBsYXRlLiBOZWVkIHRvIHJlbW92ZSB0aGUgcGFja2FnZSBiZWNhdXNlIGl0IHVzZXMgdGhlXG4vLyBgbmV3IEZ1bmN0aW9uKDxjb2RlPilgIHN5bnRheC5cbmZ1bmN0aW9uIGZvcm1hdFN0cmluZyh0ZW1wbGF0ZSwgcGFyYW1zKSB7XG4gICAgbGV0IHJlc3VsdCA9IHRlbXBsYXRlO1xuICAgIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIE9iamVjdC5lbnRyaWVzKHBhcmFtcykpIHtcbiAgICAgICAgcmVzdWx0ID0gcmVzdWx0LnJlcGxhY2UoYHske2tleX19YCwgdmFsdWUpO1xuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcihyZXF1ZXN0LCBwYXJhbWV0ZXJzKSB7XG4gICAgY29uc3QgeyB1cmwsIHF1ZXJ5UGFyYW1zLCBuYW1lTWFwcGluZzogcGFyYW1OYW1lTWFwcGluZywgYm9keVRlbXBsYXRlLCBib2R5UGFyYW1zLCBtZXRob2QsIGhlYWRlcnMsIHRyYW5zZm9ybXMsIH0gPSByZXF1ZXN0O1xuICAgIC8vIEdlbmVyYXRlIGEgbWFwIGZyb20gaW5kZXggdG8gbmFtZSB0aGF0IHdlIHdpbGwgdXNlIHRvIGJpbmQgYXJncyB0byB0aGUgYXBwcm9wcmlhdGUgc3BvdHMuXG4gICAgY29uc3QgaW5kZXhUb05hbWVNYXAgPSBuZXcgTWFwKCk7XG4gICAgY29uc3QgbmFtZXMgPSBuZXcgU2V0KCk7XG4gICAgY29uc3Qgb3B0aW9uYWxOYW1lcyA9IG5ldyBTZXQoKTtcbiAgICAvLyBUT0RPOiBSZW1vdmUgdGhpcyBjYXN0IG9uY2UgVFMgdW5kZXJzdGFuZHMgYW4gYXJyYXkgb2Ygc2l6ZSAwIGluIHRoZSB0eXBlZGVmLlxuICAgIHBhcmFtZXRlcnMuZm9yRWFjaCgoYXJnLCBpbmRleCkgPT4ge1xuICAgICAgICAvLyBDb252ZXJ0IHBhcmFtZXRlciBuYW1lIHRvIGludGVybmFsIG5hbWUsIGlmIG5lY2Vzc2FyeS5cbiAgICAgICAgY29uc3QgbmFtZSA9IChwYXJhbU5hbWVNYXBwaW5nICYmIHBhcmFtTmFtZU1hcHBpbmdbYXJnLm5hbWVdKSB8fCBhcmcubmFtZTtcbiAgICAgICAgaWYgKG5hbWVzLmhhcyhuYW1lKSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBEdXBsaWNhdGUgbmFtZSAke25hbWV9IGRldGVjdGVkYCk7XG4gICAgICAgIH1cbiAgICAgICAgbmFtZXMuYWRkKG5hbWUpO1xuICAgICAgICBpZiAoYXJnLm9wdGlvbmFsKSB7XG4gICAgICAgICAgICBvcHRpb25hbE5hbWVzLmFkZChuYW1lKTtcbiAgICAgICAgfVxuICAgICAgICBpbmRleFRvTmFtZU1hcC5zZXQoaW5kZXgsIG5hbWUpO1xuICAgIH0pO1xuICAgIGNvbnN0IGhhc1F1ZXJ5UGFyYW1zID0gQm9vbGVhbihxdWVyeVBhcmFtcyAmJiBxdWVyeVBhcmFtcy5sZW5ndGgpO1xuICAgIGNvbnN0IGhhc0JvZHlQYXJhbXMgPSBCb29sZWFuKGJvZHlQYXJhbXMgJiYgYm9keVBhcmFtcy5sZW5ndGgpO1xuICAgIHJldHVybiBmdW5jdGlvbiByZXF1ZXN0SGFuZGxlcihwYXJhbXMpIHtcbiAgICAgICAgY29uc3QgbmFtZU1hcHBpbmcgPSB7fTtcbiAgICAgICAgcGFyYW1zLmZvckVhY2goKHBhcmFtLCBpbmRleCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcGFyYW1OYW1lID0gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoaW5kZXhUb05hbWVNYXAuZ2V0KGluZGV4KSk7XG4gICAgICAgICAgICBjb25zdCBwYXJhbVRyYW5zZm9ybSA9IHRyYW5zZm9ybXMgPyB0cmFuc2Zvcm1zW3BhcmFtTmFtZV0gOiB1bmRlZmluZWQ7XG4gICAgICAgICAgICBpZiAocGFyYW1UcmFuc2Zvcm0pIHtcbiAgICAgICAgICAgICAgICBjb25zdCB0cmFuc2Zvcm1SZXN1bHQgPSBwYXJhbVRyYW5zZm9ybShwYXJhbSk7XG4gICAgICAgICAgICAgICAgaWYgKHRyYW5zZm9ybVJlc3VsdCAmJiB0eXBlb2YgdHJhbnNmb3JtUmVzdWx0ID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgICAgICAgICAvLyBNZXJnZSB0aGVzZSByZXN1bHRzIGludG8gdGhlIG5hbWUgbWFwcGluZyBzaW5jZSB3ZSBhcmUgc3BsYXlpbmcgb3V0IHJlc3VsdHMuXG4gICAgICAgICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24obmFtZU1hcHBpbmcsIHRyYW5zZm9ybVJlc3VsdCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBuYW1lTWFwcGluZ1twYXJhbU5hbWVdID0gdHJhbnNmb3JtUmVzdWx0O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIG5hbWVNYXBwaW5nW3BhcmFtTmFtZV0gPSBwYXJhbTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIC8vIFdlIGRvbid0IGtub3cgYSBwcmlvcmkgd2hpY2ggcGFyYW1zIGFyZSB1c2VkIHdpdGhpbiB0aGUgVVJMLCBzbyBnZW5lcmF0ZSBhIG1hcCBmb3IgYWxsIG9mIHRoZW0uXG4gICAgICAgIGNvbnN0IGJhc2VVcmwgPSBmb3JtYXRTdHJpbmcodXJsLCBnZW5lcmF0ZVF1ZXJ5UGFyYW1NYXAoT2JqZWN0LmtleXMobmFtZU1hcHBpbmcpLCBuYW1lTWFwcGluZykpO1xuICAgICAgICBjb25zdCBmdWxsVXJsID0gaGFzUXVlcnlQYXJhbXNcbiAgICAgICAgICAgID8gKDAsIHVybF8xLndpdGhRdWVyeVBhcmFtcykoYmFzZVVybCwgZ2VuZXJhdGVRdWVyeVBhcmFtTWFwKCgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKHF1ZXJ5UGFyYW1zKSwgbmFtZU1hcHBpbmcsIG9wdGlvbmFsTmFtZXMpKVxuICAgICAgICAgICAgOiBiYXNlVXJsO1xuICAgICAgICBsZXQgYm9keTtcbiAgICAgICAgaWYgKGJvZHlUZW1wbGF0ZSkge1xuICAgICAgICAgICAgYm9keSA9ICgwLCBjbG9uZV8xLmRlZmF1bHQpKGJvZHlUZW1wbGF0ZSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGhhc0JvZHlQYXJhbXMpIHtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRCb2R5UGFyYW1zID0gZ2VuZXJhdGVQYXJhbU1hcCgoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShib2R5UGFyYW1zKSwgbmFtZU1hcHBpbmcsIG9wdGlvbmFsTmFtZXMpO1xuICAgICAgICAgICAgLy8gTWVyZ2UgdGhlIHBhcmFtIGlmIG5lZWRlZC5cbiAgICAgICAgICAgIGJvZHkgPSBib2R5ID8geyAuLi5ib2R5LCAuLi5jdXJyZW50Qm9keVBhcmFtcyB9IDogY3VycmVudEJvZHlQYXJhbXM7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHVybDogZnVsbFVybCxcbiAgICAgICAgICAgIG1ldGhvZCxcbiAgICAgICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAgICAgICBBY2NlcHQ6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgIC4uLmhlYWRlcnMsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgYm9keTogYm9keSA/IEpTT04uc3RyaW5naWZ5KGJvZHkpIDogdW5kZWZpbmVkLFxuICAgICAgICB9O1xuICAgIH07XG59XG5leHBvcnRzLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIgPSBnZW5lcmF0ZVJlcXVlc3RIYW5kbGVyO1xuZnVuY3Rpb24gbWFwS2V5cyhvYmosIHNjaGVtYSkge1xuICAgIGlmICghKHNjaGVtYSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpKSB7XG4gICAgICAgIHJldHVybiBvYmo7XG4gICAgfVxuICAgIGNvbnN0IHsgcHJvcGVydGllcyB9ID0gc2NoZW1hO1xuICAgIC8vIExvb2sgYXQgdGhlIHByb3BlcnRpZXMgb2YgdGhlIHNjaGVtYSBhbmQgaW52ZXJ0IGFueSBrZXlzIGlmIHByZXNlbnQuXG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gbmV3IE1hcCgpO1xuICAgIGZvciAoY29uc3Qga2V5IGluIHByb3BlcnRpZXMpIHtcbiAgICAgICAgaWYgKHByb3BlcnRpZXMuaGFzT3duUHJvcGVydHkoa2V5KSAmJiBwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSkge1xuICAgICAgICAgICAgY29uc3QgZnJvbUtleSA9ICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KTtcbiAgICAgICAgICAgIHJlbWFwcGVkS2V5cy5zZXQoZnJvbUtleSwgWy4uLihyZW1hcHBlZEtleXMuZ2V0KGZyb21LZXkpIHx8IFtdKSwga2V5XSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgcmVtYXBwZWRPYmplY3QgPSB7fTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmopIHtcbiAgICAgICAgaWYgKCFvYmouaGFzT3duUHJvcGVydHkoa2V5KSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbWFwcGVkS2V5cyA9IHJlbWFwcGVkS2V5cy5nZXQoa2V5KSB8fCBba2V5XTtcbiAgICAgICAgZm9yIChjb25zdCBuZXdLZXkgb2YgbWFwcGVkS2V5cykge1xuICAgICAgICAgICAgaWYgKCFzY2hlbWEucHJvcGVydGllc1tuZXdLZXldICYmICFzY2hlbWEuaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzKSB7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gbWFwcGVkS2V5cy5sZW5ndGggPiAxID8gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShvYmpba2V5XSkgOiBvYmpba2V5XTtcbiAgICAgICAgICAgIGNvbnN0IGtleVNjaGVtYSA9IHNjaGVtYS5wcm9wZXJ0aWVzW25ld0tleV07XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50VmFsdWUgPSByZW1hcHBlZE9iamVjdFtuZXdLZXldO1xuICAgICAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoY3VycmVudFZhbHVlKSAmJiAoMCwgc2NoZW1hXzEuaXNBcnJheSkoa2V5U2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKGtleVNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gY3VycmVudFZhbHVlLm1hcCh2YWwgPT4gbWFwS2V5cyh2YWwsIGtleVNjaGVtYS5pdGVtcykpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAodHlwZW9mIGN1cnJlbnRWYWx1ZSA9PT0gJ29iamVjdCcgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEpKSB7XG4gICAgICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IG1hcEtleXMoY3VycmVudFZhbHVlLCBrZXlTY2hlbWEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiByZW1hcHBlZE9iamVjdDtcbn1cbmZ1bmN0aW9uIHRyYW5zZm9ybUJvZHkoYm9keSwgc2NoZW1hKSB7XG4gICAgaWYgKCgwLCBzY2hlbWFfMS5pc0FycmF5KShzY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hLml0ZW1zKSkge1xuICAgICAgICBjb25zdCBvYmplY3RzID0gYm9keTtcbiAgICAgICAgY29uc3QgbWFwcGVkT2JqcyA9IG9iamVjdHMubWFwKG9iaiA9PiBtYXBLZXlzKG9iaiwgc2NoZW1hLml0ZW1zKSk7XG4gICAgICAgIHJldHVybiBtYXBwZWRPYmpzO1xuICAgIH1cbiAgICBpZiAoKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiBtYXBLZXlzKGJvZHksIHNjaGVtYSk7XG4gICAgfVxuICAgIHJldHVybiBib2R5O1xufVxuZXhwb3J0cy50cmFuc2Zvcm1Cb2R5ID0gdHJhbnNmb3JtQm9keTtcbmZ1bmN0aW9uIGdldFVubWFwS2V5TG9va3VwKHNjaGVtYSkge1xuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IG5ldyBNYXAoKTtcbiAgICBpZiAoIShzY2hlbWEgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSkge1xuICAgICAgICByZXR1cm4gcmVtYXBwZWRLZXlzO1xuICAgIH1cbiAgICBjb25zdCB7IHByb3BlcnRpZXMgfSA9IHNjaGVtYTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBwcm9wZXJ0aWVzKSB7XG4gICAgICAgIGlmIChwcm9wZXJ0aWVzLmhhc093blByb3BlcnR5KGtleSkgJiYgcHJvcGVydGllc1trZXldLmZyb21LZXkpIHtcbiAgICAgICAgICAgIGNvbnN0IGZyb21LZXkgPSAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSk7XG4gICAgICAgICAgICByZW1hcHBlZEtleXMuc2V0KGtleSwgZnJvbUtleSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlbWFwcGVkS2V5cztcbn1cbmZ1bmN0aW9uIHVubWFwS2V5cyhvYmosIHNjaGVtYSkge1xuICAgIGlmICghKHNjaGVtYSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpKSB7XG4gICAgICAgIHJldHVybiBvYmo7XG4gICAgfVxuICAgIC8vIExvb2sgYXQgdGhlIHByb3BlcnRpZXMgb2YgdGhlIHNjaGVtYSBhbmQgaW52ZXJ0IGFueSBrZXlzIGlmIHByZXNlbnQuXG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gZ2V0VW5tYXBLZXlMb29rdXAoc2NoZW1hKTtcbiAgICBjb25zdCByZW1hcHBlZE9iamVjdCA9IHt9O1xuICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICBpZiAoIW9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBuZXdLZXkgPSByZW1hcHBlZEtleXMuZ2V0KGtleSkgfHwga2V5O1xuICAgICAgICBpZiAoIXNjaGVtYS5wcm9wZXJ0aWVzW2tleV0gJiYgIXNjaGVtYS5pbmNsdWRlVW5rbm93blByb3BlcnRpZXMpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKG9ialtrZXldKTtcbiAgICAgICAgY29uc3Qga2V5U2NoZW1hID0gc2NoZW1hLnByb3BlcnRpZXNba2V5XTtcbiAgICAgICAgY29uc3QgY3VycmVudFZhbHVlID0gcmVtYXBwZWRPYmplY3RbbmV3S2V5XTtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoY3VycmVudFZhbHVlKSAmJiAoMCwgc2NoZW1hXzEuaXNBcnJheSkoa2V5U2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKGtleVNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBjdXJyZW50VmFsdWUubWFwKHZhbCA9PiB1bm1hcEtleXModmFsLCBrZXlTY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0eXBlb2YgY3VycmVudFZhbHVlID09PSAnb2JqZWN0JyAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKGtleVNjaGVtYSkpIHtcbiAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSB1bm1hcEtleXMoY3VycmVudFZhbHVlLCBrZXlTY2hlbWEpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiByZW1hcHBlZE9iamVjdDtcbn1cbmZ1bmN0aW9uIHVudHJhbnNmb3JtQm9keShib2R5LCBzY2hlbWEpIHtcbiAgICBpZiAoKDAsIHNjaGVtYV8xLmlzQXJyYXkpKHNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgIGNvbnN0IG9iamVjdHMgPSBib2R5O1xuICAgICAgICBjb25zdCBtYXBwZWRPYmpzID0gb2JqZWN0cy5tYXAob2JqID0+IHVubWFwS2V5cyhvYmosIHNjaGVtYS5pdGVtcykpO1xuICAgICAgICByZXR1cm4gbWFwcGVkT2JqcztcbiAgICB9XG4gICAgaWYgKCgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4gdW5tYXBLZXlzKGJvZHksIHNjaGVtYSk7XG4gICAgfVxuICAgIHJldHVybiBib2R5O1xufVxuZXhwb3J0cy51bnRyYW5zZm9ybUJvZHkgPSB1bnRyYW5zZm9ybUJvZHk7XG4vKipcbiAqIFJldmVyc2VzIHRoZSB0cmFuc2Zvcm1hdGlvbiBvZiBzY2hlbWEgb2JqZWN0IGtleXMgdG8gdGhlIHZhbHVlcyBleHBlY3RlZCBieSB0aGUgcGFjay5cbiAqIFVzZWZ1bCB3aGVuIHBhc3NpbmcgaW4gYSBsaXN0IG9mIGtleXMgZnJvbSBDb2RhIC0+IFBhY2ssIHN1Y2ggYXMgd2hlbiBzZW5kaW5nIHRoZSBhZ2dyZWdhdGVkXG4gKiBzeW5jIHRhYmxlIHVwZGF0ZSBwYXlsb2FkLlxuICovXG5mdW5jdGlvbiB1bnRyYW5zZm9ybUtleXMoa2V5cywgc2NoZW1hKSB7XG4gICAgY29uc3Qgc2NoZW1hT2JqZWN0ID0gKDAsIHNjaGVtYV8xLmlzQXJyYXkpKHNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEuaXRlbXMpID8gc2NoZW1hLml0ZW1zIDogc2NoZW1hO1xuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IGdldFVubWFwS2V5TG9va3VwKHNjaGVtYU9iamVjdCk7XG4gICAgcmV0dXJuIGtleXMubWFwKGtleSA9PiByZW1hcHBlZEtleXMuZ2V0KGtleSkgfHwga2V5KTtcbn1cbmV4cG9ydHMudW50cmFuc2Zvcm1LZXlzID0gdW50cmFuc2Zvcm1LZXlzO1xuZnVuY3Rpb24gZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIocmVzcG9uc2UpIHtcbiAgICBjb25zdCB7IHByb2plY3RLZXkgfSA9IHJlc3BvbnNlO1xuICAgIHJldHVybiBmdW5jdGlvbiBvYmplY3RSZXNwb25zZUhhbmRsZXIocmVzcCkge1xuICAgICAgICBjb25zdCB7IGJvZHkgfSA9IHJlc3A7XG4gICAgICAgIGlmICh0eXBlb2YgYm9keSAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIC8vIFRoaXMgaXMgYW4gZXJyb3IsIHdlJ2xsIGZsYWcgaXQgZHVyaW5nIHZhbGlkYXRpb24uXG4gICAgICAgICAgICByZXR1cm4gYm9keTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBwcm9qZWN0ZWRCb2R5ID0gcHJvamVjdEtleSA/IGJvZHlbcHJvamVjdEtleV0gOiBib2R5O1xuICAgICAgICByZXR1cm4gcHJvamVjdGVkQm9keTtcbiAgICB9O1xufVxuZXhwb3J0cy5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlciA9IGdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSA9IGV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zID0gZXhwb3J0cy5tYWtlRW1wdHlGb3JtdWxhID0gZXhwb3J0cy5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSA9IGV4cG9ydHMubWFrZUR5bmFtaWNTeW5jVGFibGUgPSBleHBvcnRzLm1ha2VTeW5jVGFibGVMZWdhY3kgPSBleHBvcnRzLm1ha2VTeW5jVGFibGUgPSBleHBvcnRzLm1ha2VPYmplY3RGb3JtdWxhID0gZXhwb3J0cy5tYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBleHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gZXhwb3J0cy5tYWtlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzID0gZXhwb3J0cy5tYWtlRm9ybXVsYSA9IGV4cG9ydHMubWFrZVN0cmluZ0Zvcm11bGEgPSBleHBvcnRzLm1ha2VOdW1lcmljRm9ybXVsYSA9IGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IGV4cG9ydHMuaXNTeW5jUGFja0Zvcm11bGEgPSBleHBvcnRzLmlzU3RyaW5nUGFja0Zvcm11bGEgPSBleHBvcnRzLmlzT2JqZWN0UGFja0Zvcm11bGEgPSBleHBvcnRzLmNoZWNrID0gZXhwb3J0cy5tYWtlVXNlclZpc2libGVFcnJvciA9IGV4cG9ydHMubWFrZUZpbGVBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUZpbGVQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VJbWFnZUFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSW1hZ2VQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VIdG1sQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VIdG1sUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlRGF0ZUFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlRGF0ZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUJvb2xlYW5QYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VOdW1lcmljQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VOdW1lcmljUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VTdHJpbmdQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBleHBvcnRzLndyYXBHZXRTY2hlbWEgPSBleHBvcnRzLndyYXBNZXRhZGF0YUZ1bmN0aW9uID0gZXhwb3J0cy5pc0R5bmFtaWNTeW5jVGFibGUgPSBleHBvcnRzLmlzVXNlclZpc2libGVFcnJvciA9IGV4cG9ydHMuUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvciA9IGV4cG9ydHMuTWlzc2luZ1Njb3Blc0Vycm9yID0gZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBleHBvcnRzLlVzZXJWaXNpYmxlRXJyb3IgPSB2b2lkIDA7XG5jb25zdCBhcGlfdHlwZXNfMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18yID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfNCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc181ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzYgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGFwaV90eXBlc183ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzggPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGFwaV90eXBlc185ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgaGFuZGxlcl90ZW1wbGF0ZXNfMSA9IHJlcXVpcmUoXCIuL2hhbmRsZXJfdGVtcGxhdGVzXCIpO1xuY29uc3QgaGFuZGxlcl90ZW1wbGF0ZXNfMiA9IHJlcXVpcmUoXCIuL2hhbmRsZXJfdGVtcGxhdGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEwID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzExID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IHNjaGVtYV8zID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzQgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV82ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEyID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgbWlncmF0aW9uXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL21pZ3JhdGlvblwiKTtcbmNvbnN0IGFwaV90eXBlc18xMyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IHNjaGVtYV83ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuLyoqXG4gKiBBbiBlcnJvciB3aG9zZSBtZXNzYWdlIHdpbGwgYmUgc2hvd24gdG8gdGhlIGVuZCB1c2VyIGluIHRoZSBVSSB3aGVuIGl0IG9jY3Vycy5cbiAqIElmIGFuIGVycm9yIGlzIGVuY291bnRlcmVkIGluIGEgZm9ybXVsYSBhbmQgeW91IHdhbnQgdG8gZGVzY3JpYmUgdGhlIGVycm9yXG4gKiB0byB0aGUgZW5kIHVzZXIsIHRocm93IGEgVXNlclZpc2libGVFcnJvciB3aXRoIGEgdXNlci1mcmllbmRseSBtZXNzYWdlXG4gKiBhbmQgdGhlIENvZGEgVUkgd2lsbCBkaXNwbGF5IHRoZSBtZXNzYWdlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGlmICghdXJsLnN0YXJ0c1dpdGgoXCJodHRwczovL1wiKSkge1xuICogICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFwiUGxlYXNlIHByb3ZpZGUgYSB2YWxpZCB1cmwuXCIpO1xuICogfVxuICogYGBgXG4gKlxuICogQHNlZVxuICogLSBbSGFuZGxpbmcgZXJyb3JzIC0gVXNlci12aXNpYmxlIGVycm9yc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvZXJyb3JzLyN1c2VyLXZpc2libGUtZXJyb3JzKVxuICovXG5jbGFzcyBVc2VyVmlzaWJsZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKlxuICAgICAqIFVzZSB0byBjb25zdHJ1Y3QgYSB1c2VyLXZpc2libGUgZXJyb3IuXG4gICAgICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSwgaW50ZXJuYWxFcnJvcikge1xuICAgICAgICBzdXBlcihtZXNzYWdlKTtcbiAgICAgICAgLyoqIEBoaWRkZW4gKi9cbiAgICAgICAgdGhpcy5pc1VzZXJWaXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5pbnRlcm5hbEVycm9yID0gaW50ZXJuYWxFcnJvcjtcbiAgICB9XG59XG5leHBvcnRzLlVzZXJWaXNpYmxlRXJyb3IgPSBVc2VyVmlzaWJsZUVycm9yO1xuLy8gU3RhdHVzQ29kZUVycm9yIGlzIGEgc2ltcGxlIHZlcnNpb24gb2YgU3RhdHVzQ29kZUVycm9yIGluIHJlcXVlc3QtcHJvbWlzZSB0byBrZWVwIGJhY2t3YXJkcyBjb21wYXRpYmlsaXR5LlxuLy8gVGhpcyB0cmllcyB0byByZXBsaWNhdGUgaXRzIGV4YWN0IHN0cnVjdHVyZSwgbWFzc2FnaW5nIGFzIG5lY2Vzc2FyeSB0byBoYW5kbGUgdGhlIHZhcmlvdXMgdHJhbnNmb3Jtc1xuLy8gaW4gb3VyIHN0YWNrLlxuLy9cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9yZXF1ZXN0L3Byb21pc2UtY29yZS9ibG9iL21hc3Rlci9saWIvZXJyb3JzLmpzI0wyMlxuLyoqXG4gKiBBbiBlcnJvciB0aGF0IHdpbGwgYmUgdGhyb3duIGJ5IHtAbGluayBGZXRjaGVyLmZldGNofSB3aGVuIHRoZSBmZXRjaGVyIHJlc3BvbnNlIGhhcyBhblxuICogSFRUUCBzdGF0dXMgY29kZSBvZiA0MDAgb3IgZ3JlYXRlci5cbiAqXG4gKiBUaGlzIGNsYXNzIGxhcmdlbHkgbW9kZWxzIHRoZSBgU3RhdHVzQ29kZUVycm9yYCBmcm9tIHRoZSAobm93IGRlcHJlY2F0ZWQpIGByZXF1ZXN0LXByb21pc2VgIGxpYnJhcnksXG4gKiB3aGljaCBoYXMgYSBxdWlya3kgc3RydWN0dXJlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c1xuICogbGV0IHJlc3BvbnNlO1xuICogdHJ5IHtcbiAqICAgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICogICAgIG1ldGhvZDogXCJHRVRcIixcbiAqICAgICAvLyBPcGVuIHRoaXMgVVJMIGluIHlvdXIgYnJvd3NlciB0byBzZWUgd2hhdCB0aGUgZGF0YSBsb29rcyBsaWtlLlxuICogICAgIHVybDogXCJodHRwczovL2FwaS5hcnRpYy5lZHUvYXBpL3YxL2FydHdvcmtzLzEyM1wiLFxuICogICB9KTtcbiAqIH0gY2F0Y2ggKGVycm9yKSB7XG4gKiAgIC8vIElmIHRoZSByZXF1ZXN0IGZhaWxlZCBiZWNhdXNlIHRoZSBzZXJ2ZXIgcmV0dXJuZWQgYSAzMDArIHN0YXR1cyBjb2RlLlxuICogICBpZiAoY29kYS5TdGF0dXNDb2RlRXJyb3IuaXNTdGF0dXNDb2RlRXJyb3IoZXJyb3IpKSB7XG4gKiAgICAgLy8gQ2FzdCB0aGUgZXJyb3IgYXMgYSBTdGF0dXNDb2RlRXJyb3IsIGZvciBiZXR0ZXIgaW50ZWxsaXNlbnNlLlxuICogICAgIGxldCBzdGF0dXNFcnJvciA9IGVycm9yIGFzIGNvZGEuU3RhdHVzQ29kZUVycm9yO1xuICogICAgIC8vIElmIHRoZSBBUEkgcmV0dXJuZWQgYW4gZXJyb3IgbWVzc2FnZSBpbiB0aGUgYm9keSwgc2hvdyBpdCB0byB0aGUgdXNlci5cbiAqICAgICBsZXQgbWVzc2FnZSA9IHN0YXR1c0Vycm9yLmJvZHk/LmRldGFpbDtcbiAqICAgICBpZiAobWVzc2FnZSkge1xuICogICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihtZXNzYWdlKTtcbiAqICAgICB9XG4gKiAgIH1cbiAqICAgLy8gVGhlIHJlcXVlc3QgZmFpbGVkIGZvciBzb21lIG90aGVyIHJlYXNvbi4gUmUtdGhyb3cgdGhlIGVycm9yIHNvIHRoYXQgaXRcbiAqICAgLy8gYnViYmxlcyB1cC5cbiAqICAgdGhyb3cgZXJyb3I7XG4gKiB9XG4gKiBgYGBcbiAqXG4gKiBAc2VlIFtGZXRjaGluZyByZW1vdGUgZGF0YSAtIEVycm9yc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYmFzaWNzL2ZldGNoZXIvI2Vycm9ycylcbiAqL1xuY2xhc3MgU3RhdHVzQ29kZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3Ioc3RhdHVzQ29kZSwgYm9keSwgb3B0aW9ucywgcmVzcG9uc2UpIHtcbiAgICAgICAgc3VwZXIoYCR7c3RhdHVzQ29kZX0gLSAke0pTT04uc3RyaW5naWZ5KGJvZHkpfWApO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnU3RhdHVzQ29kZUVycm9yJztcbiAgICAgICAgdGhpcy5zdGF0dXNDb2RlID0gc3RhdHVzQ29kZTtcbiAgICAgICAgdGhpcy5ib2R5ID0gYm9keTtcbiAgICAgICAgdGhpcy5lcnJvciA9IGJvZHk7XG4gICAgICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gICAgICAgIGxldCByZXNwb25zZUJvZHkgPSByZXNwb25zZSA9PT0gbnVsbCB8fCByZXNwb25zZSA9PT0gdm9pZCAwID8gdm9pZCAwIDogcmVzcG9uc2UuYm9keTtcbiAgICAgICAgaWYgKHR5cGVvZiByZXNwb25zZUJvZHkgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAvLyBcInJlcXVlc3QtcHJvbWlzZVwiJ3MgZXJyb3IucmVzcG9uc2UuYm9keSBpcyBhbHdheXMgdGhlIG9yaWdpbmFsLCB1bnBhcnNlZCByZXNwb25zZSBib2R5LFxuICAgICAgICAgICAgLy8gd2hpbGUgb3VyIGZldGNoZXIgc2VydmljZSBtYXkgYXR0ZW1wdCBhIEpTT04ucGFyc2UgZm9yIGFueSByZXNwb25zZSBib2R5IGFuZCBhbHRlciB0aGUgYmVoYXZpb3IuXG4gICAgICAgICAgICAvLyBIZXJlIHdlIGF0dGVtcHQgdG8gcmVzdG9yZSB0aGUgb3JpZ2luYWwgcmVzcG9uc2UgYm9keSBmb3IgYSBmZXcgdjEgcGFja3MgY29tcGF0aWJpbGl0eS5cbiAgICAgICAgICAgIHJlc3BvbnNlQm9keSA9IEpTT04uc3RyaW5naWZ5KHJlc3BvbnNlQm9keSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZXNwb25zZSA9IHsgLi4ucmVzcG9uc2UsIGJvZHk6IHJlc3BvbnNlQm9keSB9O1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgU3RhdHVzQ29kZUVycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNTdGF0dXNDb2RlRXJyb3IoZXJyKSB7XG4gICAgICAgIHJldHVybiAnbmFtZScgaW4gZXJyICYmIGVyci5uYW1lID09PSBTdGF0dXNDb2RlRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLlN0YXR1c0NvZGVFcnJvciA9IFN0YXR1c0NvZGVFcnJvcjtcbi8qKlxuICogVGhyb3cgdGhpcyBlcnJvciBpZiB0aGUgdXNlciBuZWVkcyB0byByZS1hdXRoZW50aWNhdGUgdG8gZ2FpbiBPQXV0aCBzY29wZXMgdGhhdCBoYXZlIGJlZW4gYWRkZWRcbiAqIHRvIHRoZSBwYWNrIHNpbmNlIHRoZWlyIGNvbm5lY3Rpb24gd2FzIGNyZWF0ZWQsIG9yIHNjb3BlcyB0aGF0IGFyZSBzcGVjaWZpYyB0byBhIGNlcnRhaW4gZm9ybXVsYS5cbiAqIFRoaXMgaXMgdXNlZnVsIGJlY2F1c2UgQ29kYSB3aWxsIGFsd2F5cyBhdHRlbXB0IHRvIGV4ZWN1dGUgYSBmb3JtdWxhIGV2ZW4gaWYgYSB1c2VyIGhhcyBub3QgeWV0XG4gKiByZS1hdXRoZW50aWNhdGVkIHdpdGggYWxsIHJlbGV2YW50IHNjb3Blcy5cbiAqXG4gKiBZb3UgZG9uJ3QgKmFsd2F5cyogbmVlZCB0byB0aHJvdyB0aGlzIHNwZWNpZmljIGVycm9yLCBhcyBDb2RhIHdpbGwgaW50ZXJwcmV0IGEgNDAzIChGb3JiaWRkZW4pXG4gKiBzdGF0dXMgY29kZSBlcnJvciBhcyBhIE1pc3NpbmdTY29wZXNFcnJvciB3aGVuIHRoZSB1c2VyJ3MgY29ubmVjdGlvbiB3YXMgbWFkZSB3aXRob3V0IGFsbFxuICogY3VycmVudGx5IHJlbGV2YW50IHNjb3Blcy4gVGhpcyBlcnJvciBleGlzdHMgYmVjYXVzZSB0aGF0IGRlZmF1bHQgYmVoYXZpb3IgaXMgaW5zdWZmaWNpZW50IGlmXG4gKiB0aGUgT0F1dGggc2VydmljZSBkb2VzIG5vdCBzZXQgYSA0MDMgc3RhdHVzIGNvZGUgKHRoZSBPQXV0aCBzcGVjIGRvZXNuJ3Qgc3BlY2lmaWNhbGx5IHJlcXVpcmVcbiAqIHRoZW0gdG8sIGFmdGVyIGFsbCkuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYHRzXG4gKiB0cnkge1xuICogICBsZXQgcmVzcG9uc2UgPSBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICogICAgIC8vIC4uLlxuICogICB9KTtcbiAqIH0gY2F0Y2ggKGVycm9yKSB7XG4gKiAgIC8vIERldGVybWluZSBpZiB0aGUgZXJyb3IgaXMgZHVlIHRvIG1pc3Npbmcgc2NvcGVzLlxuICogICBpZiAoZXJyb3Iuc3RhdHVzQ29kZSA9PSA0MDAgJiYgZXJyb3IuYm9keT8ubWVzc2FnZS5pbmNsdWRlcyhcInBlcm1pc3Npb25cIikpIHtcbiAqICAgICB0aHJvdyBuZXcgY29kYS5NaXNzaW5nU2NvcGVzRXJyb3IoKTtcbiAqICAgfVxuICogICAvLyBFbHNlIGhhbmRsZSBvciB0aHJvdyB0aGUgZXJyb3IgYXMgbm9ybWFsLlxuICogfVxuICogYGBgXG4gKlxuICogQHNlZVxuICogLSBbR3VpZGU6IEF1dGhlbnRpY2F0aW5nIHVzaW5nIE9BdXRoXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvYXV0aGVudGljYXRpb24vb2F1dGgyLyN0cmlnZ2VyaW5nLWEtcHJvbXB0KVxuICovXG5jbGFzcyBNaXNzaW5nU2NvcGVzRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gICAgLyoqIEBoaWRkZW4gKi9cbiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgICAgIHN1cGVyKG1lc3NhZ2UgfHwgJ0FkZGl0aW9uYWwgcGVybWlzc2lvbnMgYXJlIHJlcXVpcmVkJyk7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiBUaGUgbmFtZSBvZiB0aGUgZXJyb3IsIGZvciBpZGVudGlmaWNhdGlvbiBwdXJwb3Nlcy5cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMubmFtZSA9ICdNaXNzaW5nU2NvcGVzRXJyb3InO1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgTWlzc2luZ1Njb3Blc0Vycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNNaXNzaW5nU2NvcGVzRXJyb3IoZXJyKSB7XG4gICAgICAgIHJldHVybiAnbmFtZScgaW4gZXJyICYmIGVyci5uYW1lID09PSBNaXNzaW5nU2NvcGVzRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLk1pc3NpbmdTY29wZXNFcnJvciA9IE1pc3NpbmdTY29wZXNFcnJvcjtcbi8qKlxuICogQW4gZXJyb3IgdGhhdCB3aWxsIGJlIHRocm93biBieSB7QGxpbmsgRmV0Y2hlci5mZXRjaH0gd2hlbiB0aGUgcmVzcG9uc2UgYm9keSBmcm9tIHRoZSBleHRlcm5hbCBzeXN0ZW1cbiAqIGV4Y2VlZHMgcGFja3MgcGxhdGZvcm0gbGltaXRzXG4gKlxuICogVGhpcyBlcnJvciBjYW4gYmUgY2F1Z2h0IGFuZCByZXRyaWVkIGJ5IHJlcXVlc3RpbmcgbGVzcyBkYXRhIGZyb20gdGhlIGV4dGVybmFsIHN5c3RlbSB0aHJvdWdoXG4gKiBhIHNtYWxsZXIgcGFnZSBzaXplIG9yIG9taXR0aW5nIGxhcmdlIGZpZWxkcy5cbiAqXG4gKiBAaGlkZGVuXG4gKi9cbmNsYXNzIFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gICAgLyoqIEBoaWRkZW4gKi9cbiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgICAgIHN1cGVyKG1lc3NhZ2UgfHwgJ1Jlc3BvbnNlIHNpemUgdG9vIGxhcmdlJyk7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiBUaGUgbmFtZSBvZiB0aGUgZXJyb3IsIGZvciBpZGVudGlmaWNhdGlvbiBwdXJwb3Nlcy5cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMubmFtZSA9ICdSZXNwb25zZVNpemVUb29MYXJnZUVycm9yJztcbiAgICB9XG4gICAgLyoqIFJldHVybnMgaWYgdGhlIGVycm9yIGlzIGFuIGluc3RhbmNlIG9mIFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IuIE5vdGUgdGhhdCBgaW5zdGFuY2VvZmAgbWF5IG5vdCB3b3JrLiAqL1xuICAgIHN0YXRpYyBpc1Jlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IoZXJyKSB7XG4gICAgICAgIHJldHVybiAnbmFtZScgaW4gZXJyICYmIGVyci5uYW1lID09PSBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5SZXNwb25zZVNpemVUb29MYXJnZUVycm9yID0gUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvcjtcbi8qKlxuICogSGVscGVyIHRvIGRldGVybWluZSBpZiBhbiBlcnJvciBpcyBjb25zaWRlcmVkIHVzZXItdmlzaWJsZSBhbmQgY2FuIGJlIHNob3duIGluIHRoZSBVSS5cbiAqIFNlZSB7QGxpbmsgVXNlclZpc2libGVFcnJvcn0uXG4gKiBAcGFyYW0gZXJyb3IgQW55IGVycm9yIG9iamVjdC5cbiAqL1xuZnVuY3Rpb24gaXNVc2VyVmlzaWJsZUVycm9yKGVycm9yKSB7XG4gICAgcmV0dXJuICdpc1VzZXJWaXNpYmxlJyBpbiBlcnJvciAmJiBlcnJvci5pc1VzZXJWaXNpYmxlO1xufVxuZXhwb3J0cy5pc1VzZXJWaXNpYmxlRXJyb3IgPSBpc1VzZXJWaXNpYmxlRXJyb3I7XG5mdW5jdGlvbiBpc0R5bmFtaWNTeW5jVGFibGUoc3luY1RhYmxlKSB7XG4gICAgcmV0dXJuICdpc0R5bmFtaWMnIGluIHN5bmNUYWJsZTtcbn1cbmV4cG9ydHMuaXNEeW5hbWljU3luY1RhYmxlID0gaXNEeW5hbWljU3luY1RhYmxlO1xuZnVuY3Rpb24gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZm5PckZvcm11bGEpIHtcbiAgICByZXR1cm4gdHlwZW9mIGZuT3JGb3JtdWxhID09PSAnZnVuY3Rpb24nID8gbWFrZU1ldGFkYXRhRm9ybXVsYShmbk9yRm9ybXVsYSkgOiBmbk9yRm9ybXVsYTtcbn1cbmV4cG9ydHMud3JhcE1ldGFkYXRhRnVuY3Rpb24gPSB3cmFwTWV0YWRhdGFGdW5jdGlvbjtcbmZ1bmN0aW9uIHRyYW5zZm9ybVRvQXJyYXlTY2hlbWEoc2NoZW1hKSB7XG4gICAgaWYgKChzY2hlbWEgPT09IG51bGwgfHwgc2NoZW1hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBzY2hlbWEudHlwZSkgPT09IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSkge1xuICAgICAgICByZXR1cm4gc2NoZW1hO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgICAgICAgIGl0ZW1zOiBzY2hlbWEsXG4gICAgICAgIH07XG4gICAgfVxufVxuZnVuY3Rpb24gd3JhcEdldFNjaGVtYShnZXRTY2hlbWEpIHtcbiAgICBpZiAoIWdldFNjaGVtYSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICAgIC4uLmdldFNjaGVtYSxcbiAgICAgICAgZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgICAgIGNvbnN0IHNjaGVtYSA9IGdldFNjaGVtYS5leGVjdXRlKHBhcmFtcywgY29udGV4dCk7XG4gICAgICAgICAgICBpZiAoKDAsIG9iamVjdF91dGlsc18yLmlzUHJvbWlzZSkoc2NoZW1hKSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzY2hlbWEudGhlbih2YWx1ZSA9PiB0cmFuc2Zvcm1Ub0FycmF5U2NoZW1hKHZhbHVlKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdHJhbnNmb3JtVG9BcnJheVNjaGVtYShzY2hlbWEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgIH07XG59XG5leHBvcnRzLndyYXBHZXRTY2hlbWEgPSB3cmFwR2V0U2NoZW1hO1xuLyoqXG4gKiBDcmVhdGUgYSBkZWZpbml0aW9uIGZvciBhIHBhcmFtZXRlciBmb3IgYSBmb3JtdWxhIG9yIHN5bmMuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZVBhcmFtZXRlcih7dHlwZTogUGFyYW1ldGVyVHlwZS5TdHJpbmcsIG5hbWU6ICdteVBhcmFtJywgZGVzY3JpcHRpb246ICdNeSBkZXNjcmlwdGlvbid9KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VQYXJhbWV0ZXIoe3R5cGU6IFBhcmFtZXRlclR5cGUuU3RyaW5nQXJyYXksIG5hbWU6ICdteUFycmF5UGFyYW0nLCBkZXNjcmlwdGlvbjogJ015IGRlc2NyaXB0aW9uJ30pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VQYXJhbWV0ZXIocGFyYW1EZWZpbml0aW9uKSB7XG4gICAgY29uc3QgeyB0eXBlLCBhdXRvY29tcGxldGU6IGF1dG9jb21wbGV0ZURlZk9ySXRlbXMsIGNyYXdsU3RyYXRlZ3k6IGNyYXdsU3RyYXRlZ3lEZWYsIC4uLnJlc3QgfSA9IHBhcmFtRGVmaW5pdGlvbjtcbiAgICBjb25zdCBhY3R1YWxUeXBlID0gYXBpX3R5cGVzXzQuUGFyYW1ldGVyVHlwZUlucHV0TWFwW3R5cGVdO1xuICAgIGxldCBhdXRvY29tcGxldGU7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoYXV0b2NvbXBsZXRlRGVmT3JJdGVtcykpIHtcbiAgICAgICAgY29uc3QgYXV0b2NvbXBsZXRlRGVmID0gbWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYShhdXRvY29tcGxldGVEZWZPckl0ZW1zKTtcbiAgICAgICAgYXV0b2NvbXBsZXRlID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oYXV0b2NvbXBsZXRlRGVmKTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIGF1dG9jb21wbGV0ZSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGF1dG9jb21wbGV0ZURlZk9ySXRlbXMpO1xuICAgIH1cbiAgICBsZXQgY3Jhd2xTdHJhdGVneTtcbiAgICBpZiAoY3Jhd2xTdHJhdGVneURlZikge1xuICAgICAgICBpZiAoY3Jhd2xTdHJhdGVneURlZi5wYXJlbnRUYWJsZSkge1xuICAgICAgICAgICAgY29uc3QgeyB0YWJsZU5hbWUsIHByb3BlcnR5S2V5LCBpbmhlcml0UGVybWlzc2lvbnMgfSA9IGNyYXdsU3RyYXRlZ3lEZWYucGFyZW50VGFibGU7XG4gICAgICAgICAgICBjcmF3bFN0cmF0ZWd5ID0ge1xuICAgICAgICAgICAgICAgIHBhcmVudFRhYmxlOiB7XG4gICAgICAgICAgICAgICAgICAgIHRhYmxlTmFtZSxcbiAgICAgICAgICAgICAgICAgICAgcHJvcGVydHlLZXk6ICgwLCBzY2hlbWFfNi5ub3JtYWxpemVTY2hlbWFLZXkpKHByb3BlcnR5S2V5KSxcbiAgICAgICAgICAgICAgICAgICAgaW5oZXJpdFBlcm1pc3Npb25zLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgY3Jhd2xTdHJhdGVneSA9IGNyYXdsU3RyYXRlZ3lEZWY7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5yZXN0LCBhdXRvY29tcGxldGUsIHR5cGU6IGFjdHVhbFR5cGUsIGNyYXdsU3RyYXRlZ3kgfSk7XG59XG5leHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBtYWtlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3RyaW5nUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyB9KTtcbn1cbmV4cG9ydHMubWFrZVN0cmluZ1BhcmFtZXRlciA9IG1ha2VTdHJpbmdQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEzLnN0cmluZ0FycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXIgPSBtYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VOdW1lcmljUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlciB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNQYXJhbWV0ZXIgPSBtYWtlTnVtZXJpY1BhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEyLm51bWJlckFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyID0gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5QYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuYm9vbGVhbiB9KTtcbn1cbmV4cG9ydHMubWFrZUJvb2xlYW5QYXJhbWV0ZXIgPSBtYWtlQm9vbGVhblBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzcuYm9vbGVhbkFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyID0gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuZGF0ZSB9KTtcbn1cbmV4cG9ydHMubWFrZURhdGVQYXJhbWV0ZXIgPSBtYWtlRGF0ZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzguZGF0ZUFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlRGF0ZUFycmF5UGFyYW1ldGVyID0gbWFrZURhdGVBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuaHRtbCB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxQYXJhbWV0ZXIgPSBtYWtlSHRtbFBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEwLmh0bWxBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxBcnJheVBhcmFtZXRlciA9IG1ha2VIdG1sQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VJbWFnZVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5pbWFnZSB9KTtcbn1cbmV4cG9ydHMubWFrZUltYWdlUGFyYW1ldGVyID0gbWFrZUltYWdlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSW1hZ2VBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzExLmltYWdlQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VJbWFnZUFycmF5UGFyYW1ldGVyID0gbWFrZUltYWdlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmZpbGUgfSk7XG59XG5leHBvcnRzLm1ha2VGaWxlUGFyYW1ldGVyID0gbWFrZUZpbGVQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc185LmZpbGVBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUZpbGVBcnJheVBhcmFtZXRlciA9IG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZykge1xuICAgIHJldHVybiBuZXcgVXNlclZpc2libGVFcnJvcihtc2cpO1xufVxuZXhwb3J0cy5tYWtlVXNlclZpc2libGVFcnJvciA9IG1ha2VVc2VyVmlzaWJsZUVycm9yO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBjaGVjayhjb25kaXRpb24sIG1zZykge1xuICAgIGlmICghY29uZGl0aW9uKSB7XG4gICAgICAgIHRocm93IG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZyk7XG4gICAgfVxufVxuZXhwb3J0cy5jaGVjayA9IGNoZWNrO1xuZnVuY3Rpb24gaXNPYmplY3RQYWNrRm9ybXVsYShmbikge1xuICAgIHJldHVybiBmbi5yZXN1bHRUeXBlID09PSBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdDtcbn1cbmV4cG9ydHMuaXNPYmplY3RQYWNrRm9ybXVsYSA9IGlzT2JqZWN0UGFja0Zvcm11bGE7XG5mdW5jdGlvbiBpc1N0cmluZ1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIGZuLnJlc3VsdFR5cGUgPT09IGFwaV90eXBlc182LlR5cGUuc3RyaW5nO1xufVxuZXhwb3J0cy5pc1N0cmluZ1BhY2tGb3JtdWxhID0gaXNTdHJpbmdQYWNrRm9ybXVsYTtcbmZ1bmN0aW9uIGlzU3luY1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4oZm4uaXNTeW5jRm9ybXVsYSk7XG59XG5leHBvcnRzLmlzU3luY1BhY2tGb3JtdWxhID0gaXNTeW5jUGFja0Zvcm11bGE7XG4vKipcbiAqIFBvc3NpYmxlIG91dGNvbWVzIGZvciBhIHNpbmdsZSBzeW5jIHVwZGF0ZS5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIFVwZGF0ZU91dGNvbWU7XG4oZnVuY3Rpb24gKFVwZGF0ZU91dGNvbWUpIHtcbiAgICBVcGRhdGVPdXRjb21lW1wiU3VjY2Vzc1wiXSA9IFwic3VjY2Vzc1wiO1xuICAgIFVwZGF0ZU91dGNvbWVbXCJFcnJvclwiXSA9IFwiZXJyb3JcIjtcbn0pKFVwZGF0ZU91dGNvbWUgfHwgKGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IFVwZGF0ZU91dGNvbWUgPSB7fSkpO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICpcbiAqIEhlbHBlciBmb3IgcmV0dXJuaW5nIHRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBudW1iZXIuIEFkZHMgcmVzdWx0IHR5cGUgaW5mb3JtYXRpb25cbiAqIHRvIGEgZ2VuZXJpYyBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogQHBhcmFtIGRlZmluaXRpb24gVGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIG51bWJlci5cbiAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwgeyByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlciB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNGb3JtdWxhID0gbWFrZU51bWVyaWNGb3JtdWxhO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICpcbiAqIEhlbHBlciBmb3IgcmV0dXJuaW5nIHRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBzdHJpbmcuIEFkZHMgcmVzdWx0IHR5cGUgaW5mb3JtYXRpb25cbiAqIHRvIGEgZ2VuZXJpYyBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogQHBhcmFtIGRlZmluaXRpb24gVGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIHN0cmluZy5cbiAqL1xuZnVuY3Rpb24gbWFrZVN0cmluZ0Zvcm11bGEoZGVmaW5pdGlvbikge1xuICAgIGNvbnN0IHsgcmVzcG9uc2UgfSA9IGRlZmluaXRpb247XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGRlZmluaXRpb24sIHtcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcsXG4gICAgICAgIC4uLihyZXNwb25zZSAmJiB7IHNjaGVtYTogcmVzcG9uc2Uuc2NoZW1hIH0pLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nRm9ybXVsYSA9IG1ha2VTdHJpbmdGb3JtdWxhO1xuLyoqXG4gKiBDcmVhdGVzIGEgZm9ybXVsYSBkZWZpbml0aW9uLlxuICpcbiAqIFlvdSBtdXN0IGluZGljYXRlIHRoZSBraW5kIG9mIHZhbHVlIHRoYXQgdGhpcyBmb3JtdWxhIHJldHVybnMgKHN0cmluZywgbnVtYmVyLCBib29sZWFuLCBhcnJheSwgb3Igb2JqZWN0KVxuICogdXNpbmcgdGhlIGByZXN1bHRUeXBlYCBmaWVsZC5cbiAqXG4gKiBGb3JtdWxhcyBhbHdheXMgcmV0dXJuIGJhc2ljIHR5cGVzLCBidXQgeW91IG1heSBvcHRpb25hbGx5IGdpdmUgYSB0eXBlIGhpbnQgdXNpbmdcbiAqIGBjb2RhVHlwZWAgdG8gdGVsbCBDb2RhIGhvdyB0byBpbnRlcnByZXQgYSBnaXZlbiB2YWx1ZS4gRm9yIGV4YW1wbGUsIHlvdSBjYW4gcmV0dXJuXG4gKiBhIHN0cmluZyB0aGF0IHJlcHJlc2VudHMgYSBkYXRlLCBidXQgdXNlIGBjb2RhVHlwZTogVmFsdWVUeXBlLkRhdGVgIHRvIHRlbGwgQ29kYVxuICogdG8gaW50ZXJwcmV0IGFzIGEgZGF0ZSBpbiBhIGRvY3VtZW50LlxuICpcbiAqIElmIHlvdXIgZm9ybXVsYSByZXR1cm5zIGFuIG9iamVjdCwgeW91IG11c3QgcHJvdmlkZSBhIGBzY2hlbWFgIHByb3BlcnR5IHRoYXQgZGVzY3JpYmVzXG4gKiB0aGUgc3RydWN0dXJlIG9mIHRoZSBvYmplY3QuIFNlZSB7QGxpbmsgbWFrZU9iamVjdFNjaGVtYX0gZm9yIGhvdyB0byBjb25zdHJ1Y3QgYW4gb2JqZWN0IHNjaGVtYS5cbiAqXG4gKiBJZiB5b3VyIGZvcm11bGEgcmV0dXJucyBhIGxpc3QgKGFycmF5KSwgeW91IG11c3QgcHJvdmlkZSBhbiBgaXRlbXNgIHByb3BlcnR5IHRoYXQgZGVzY3JpYmVzXG4gKiB3aGF0IHRoZSBlbGVtZW50cyBvZiB0aGUgYXJyYXkgYXJlLiBUaGlzIGNvdWxkIGJlIGEgc2ltcGxlIHNjaGVtYSBsaWtlIGB7dHlwZTogVmFsdWVUeXBlLlN0cmluZ31gXG4gKiBpbmRpY2F0aW5nIHRoYXQgdGhlIGFycmF5IGVsZW1lbnRzIGFyZSBhbGwganVzdCBzdHJpbmdzLCBvciBpdCBjb3VsZCBiZSBhbiBvYmplY3Qgc2NoZW1hXG4gKiBjcmVhdGVkIHVzaW5nIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfSBpZiB0aGUgZWxlbWVudHMgYXJlIG9iamVjdHMuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIG5hbWU6ICdIZWxsbycsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIGNvZGFUeXBlOiBWYWx1ZVR5cGUuSHRtbCwgbmFtZTogJ0hlbGxvSHRtbCcsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5BcnJheSwgaXRlbXM6IHt0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nfSwgbmFtZTogJ0hlbGxvU3RyaW5nQXJyYXknLCAuLi59KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtcbiAqICAgcmVzdWx0VHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAqICAgc2NoZW1hOiBtYWtlT2JqZWN0U2NoZW1hKHt0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LCBwcm9wZXJ0aWVzOiB7Li4ufX0pLFxuICogICBuYW1lOiAnSGVsbG9PYmplY3QnLFxuICogICAuLi5cbiAqIH0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe1xuICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuQXJyYXksXG4gKiAgIGl0ZW1zOiBtYWtlT2JqZWN0U2NoZW1hKHt0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LCBwcm9wZXJ0aWVzOiB7Li4ufX0pLFxuICogICBuYW1lOiAnSGVsbG9PYmplY3RBcnJheScsXG4gKiAgIC4uLlxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZUZvcm11bGEoZnVsbERlZmluaXRpb24pIHtcbiAgICBsZXQgZm9ybXVsYTtcbiAgICBzd2l0Y2ggKGZ1bGxEZWZpbml0aW9uLnJlc3VsdFR5cGUpIHtcbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuU3RyaW5nOiB7XG4gICAgICAgICAgICAvLyB2ZXJ5IHN0cmFuZ2UgdHMga25vd3MgdGhhdCBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSBpcyBTdHJpbmdIaW50VHlwZXMgYnV0IGRvZXNuJ3Qga25vdyBpZlxuICAgICAgICAgICAgLy8gZnVsbERlZmluaXRpb24gaXMgU3RyaW5nRm9ybXVsYURlZlYyLlxuICAgICAgICAgICAgY29uc3QgZGVmID0ge1xuICAgICAgICAgICAgICAgIC4uLmZ1bGxEZWZpbml0aW9uLFxuICAgICAgICAgICAgICAgIGNvZGFUeXBlOiAnY29kYVR5cGUnIGluIGZ1bGxEZWZpbml0aW9uID8gZnVsbERlZmluaXRpb24uY29kYVR5cGUgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgZm9ybXVsYVNjaGVtYTogJ3NjaGVtYScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5zY2hlbWEgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGNvZGFUeXBlLCBmb3JtdWxhU2NoZW1hLCAuLi5yZXN0IH0gPSBkZWY7XG4gICAgICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKShjb2RhVHlwZSAhPT0gc2NoZW1hXzEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LCAnVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0IGlzIG5vdCBzdXBwb3J0ZWQgZm9yIGZvcm11bGEgcmVzdWx0IHR5cGVzLicpO1xuICAgICAgICAgICAgY29uc3Qgc3RyaW5nRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSB8fCAoY29kYVR5cGUgPyB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmcsIGNvZGFUeXBlIH0gOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBzdHJpbmdGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuTnVtYmVyOiB7XG4gICAgICAgICAgICBjb25zdCBkZWYgPSB7XG4gICAgICAgICAgICAgICAgLi4uZnVsbERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgY29kYVR5cGU6ICdjb2RhVHlwZScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmb3JtdWxhU2NoZW1hOiAnc2NoZW1hJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLnNjaGVtYSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgY29kYVR5cGUsIGZvcm11bGFTY2hlbWEsIC4uLnJlc3QgfSA9IGRlZjtcbiAgICAgICAgICAgIGNvbnN0IG51bWVyaWNGb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5udW1iZXIsXG4gICAgICAgICAgICAgICAgc2NoZW1hOiBmb3JtdWxhU2NoZW1hIHx8IChjb2RhVHlwZSA/IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLk51bWJlciwgY29kYVR5cGUgfSA6IHVuZGVmaW5lZCksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IG51bWVyaWNGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuQm9vbGVhbjoge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIC4uLnJlc3QgfSA9IGZ1bGxEZWZpbml0aW9uO1xuICAgICAgICAgICAgY29uc3QgYm9vbGVhbkZvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLmJvb2xlYW4sXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IGJvb2xlYW5Gb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXk6IHtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCBpdGVtcywgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICBjb25zdCBhcnJheUZvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICAvLyBUeXBlT2Y8U2NoZW1hVHlwZTxBcnJheVNjaGVtYTxTY2hlbWFUPj4+IGlzIGFsd2F5cyBUeXBlLm9iamVjdCBidXQgVFMgY2FuJ3QgaW5mZXIgdGhpcy5cbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgICAgICAgICAvLyBUaGUgZGVlcENvcHkoKSBpcyBoZXJlIHRvIGRyb3AgcHJvcGVydHkgb3B0aW9uIGZ1bmN0aW9ucywgd2hpY2ggaGF2ZSBubyBlZmZlY3Qgb24gbm9uLXN5bmMgZm9ybXVsYXMuXG4gICAgICAgICAgICAgICAgc2NoZW1hOiAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKCgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LCBpdGVtcyB9KSksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IGFycmF5Rm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLk9iamVjdDoge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIHNjaGVtYSwgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICAvLyBuZWVkIGEgZm9yY2UgY2FzdCBzaW5jZSBleGVjdXRlIGhhcyBhIGRpZmZlcmVudCByZXR1cm4gdmFsdWUgZHVlIHRvIGtleSBub3JtYWxpemF0aW9uLlxuICAgICAgICAgICAgY29uc3Qgb2JqZWN0Rm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgICAgIC8vIFRoZSBkZWVwQ29weSgpIGlzIGhlcmUgdG8gZHJvcCBwcm9wZXJ0eSBvcHRpb24gZnVuY3Rpb25zLCB3aGljaCBoYXZlIG5vIGVmZmVjdCBvbiBub24tc3luYyBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICBzY2hlbWE6ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoc2NoZW1hKSksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IG9iamVjdEZvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgcmV0dXJuICgwLCBlbnN1cmVfMi5lbnN1cmVVbnJlYWNoYWJsZSkoZnVsbERlZmluaXRpb24pO1xuICAgIH1cbiAgICBjb25zdCBvbkVycm9yID0gZnVsbERlZmluaXRpb24ub25FcnJvcjtcbiAgICBpZiAob25FcnJvcikge1xuICAgICAgICBjb25zdCB3cmFwcGVkRXhlY3V0ZSA9IGZvcm11bGEuZXhlY3V0ZTtcbiAgICAgICAgZm9ybXVsYS5leGVjdXRlID0gYXN5bmMgZnVuY3Rpb24gKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gb25FcnJvcihlcnIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgZnVsbERlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbn1cbmV4cG9ydHMubWFrZUZvcm11bGEgPSBtYWtlRm9ybXVsYTtcbmZ1bmN0aW9uIG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzKSB7XG4gICAgcmV0dXJuIHJlc3VsdHMubWFwKHIgPT4ge1xuICAgICAgICBpZiAodHlwZW9mIHIgPT09ICdvYmplY3QnICYmIE9iamVjdC5rZXlzKHIpLmxlbmd0aCA9PT0gMiAmJiAnZGlzcGxheScgaW4gciAmJiAndmFsdWUnIGluIHIpIHtcbiAgICAgICAgICAgIHJldHVybiB7IGRpc3BsYXk6IHIuZGlzcGxheSwgdmFsdWU6IHIudmFsdWUgfTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geyBkaXNwbGF5OiB1bmRlZmluZWQsIHZhbHVlOiByIH07XG4gICAgfSk7XG59XG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzKHJlc3VsdHMpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShyZXN1bHRzKSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcmVzdWx0czogbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0c0FycmF5KHJlc3VsdHMpLFxuICAgICAgICB9O1xuICAgIH1cbiAgICBjb25zdCB7IHJlc3VsdDogcmVzdWx0c0FycmF5LCAuLi5vdGhlclByb3BzIH0gPSByZXN1bHRzO1xuICAgIHJldHVybiB7XG4gICAgICAgIHJlc3VsdHM6IG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzQXJyYXkpLFxuICAgICAgICAuLi5vdGhlclByb3BzLFxuICAgIH07XG59XG5leHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHMgPSBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzO1xuLyoqXG4gKiBBIHdyYXBwZXIgdGhhdCBnZW5lcmF0ZXMgYSBmb3JtdWxhIGRlZmluaXRpb24gZnJvbSB0aGUgZnVuY3Rpb24gdGhhdCBpbXBsZW1lbnRzIGEgbWV0YWRhdGEgZm9ybXVsYS5cbiAqIEl0IGlzIHVuY29tbW9uIHRvIGV2ZXIgbmVlZCB0byBjYWxsIHRoaXMgZGlyZWN0bHksIG5vcm1hbGx5IHlvdSB3b3VsZCBqdXN0IGRlZmluZSB0aGUgSmF2YVNjcmlwdFxuICogZnVuY3Rpb24gaW1wbGVtZW50YXRpb24sIGFuZCBDb2RhIHdpbGwgd3JhcCBpdCB3aXRoIHRoaXMgdG8gZ2VuZXJhdGUgYSBmdWxsIG1ldGFkYXRhIGZvcm11bGFcbiAqIGRlZmluaXRpb24uXG4gKlxuICogQWxsIGZ1bmN0aW9uLWxpa2UgYmVoYXZpb3IgaW4gYSBwYWNrIGlzIHVsdGltYXRlbHkgaW1wbGVtZW50ZWQgdXNpbmcgZm9ybXVsYXMsIGxpa2UgeW91IHdvdWxkXG4gKiBkZWZpbmUgdXNpbmcge0BsaW5rIG1ha2VGb3JtdWxhfS4gVGhhdCBpcywgYSBmb3JtdWxhIHdpdGggYSBuYW1lLCBkZXNjcmlwdGlvbiwgcGFyYW1ldGVyIGxpc3QsXG4gKiBhbmQgYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIGJvZHkuIFRoaXMgaW5jbHVkZXMgc3VwcG9ydGluZyB1dGlsaXRpZXMgbGlrZSBwYXJhbWV0ZXIgYXV0b2NvbXBsZXRlIGZ1bmN0aW9ucy5cbiAqIFRoaXMgd3JhcHBlciBzaW1wbHkgYWRkcyB0aGUgc3Vycm91bmRpbmcgYm9pbGVycGxhdGUgZm9yIGEgZ2l2ZW4gSmF2YVNjcmlwdCBmdW5jdGlvbiBzbyB0aGF0XG4gKiBpdCBpcyBzaGFwZWQgbGlrZSBhIENvZGEgZm9ybXVsYSB0byBiZSB1c2VkIGF0IHJ1bnRpbWUuXG4gKi9cbmZ1bmN0aW9uIG1ha2VNZXRhZGF0YUZvcm11bGEoZXhlY3V0ZSwgb3B0aW9ucykge1xuICAgIHJldHVybiBtYWtlT2JqZWN0Rm9ybXVsYSh7XG4gICAgICAgIG5hbWU6ICdnZXRNZXRhZGF0YScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnR2V0cyBtZXRhZGF0YScsXG4gICAgICAgIC8vIEZvcm11bGEgY29udGV4dCBpcyBzZXJpYWxpemVkIGhlcmUgYmVjYXVzZSB3ZSBkbyBub3Qgd2FudCB0byBwYXNzIG9iamVjdHMgaW50b1xuICAgICAgICAvLyByZWd1bGFyIHBhY2sgZnVuY3Rpb25zICh3aGljaCB0aGlzIGlzKVxuICAgICAgICBleGVjdXRlKFtzZWFyY2gsIHNlcmlhbGl6ZWRGb3JtdWxhQ29udGV4dF0sIGNvbnRleHQpIHtcbiAgICAgICAgICAgIGxldCBmb3JtdWxhQ29udGV4dCA9IHt9O1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBmb3JtdWxhQ29udGV4dCA9IEpTT04ucGFyc2Uoc2VyaWFsaXplZEZvcm11bGFDb250ZXh0IHx8ICcnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAvLyAgSWdub3JlLlxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gVE9ETyhvbGVnKTogb25jZSBNZXRhZGF0YUZ1bmN0aW9uIHR5cGVzIGFyZSBmaXhlZCwgcmVtb3ZlIG5vbi1udWxsIGFzc2VydGlvbi5cbiAgICAgICAgICAgIHJldHVybiBleGVjdXRlKGNvbnRleHQsIHNlYXJjaCwgZm9ybXVsYUNvbnRleHQpO1xuICAgICAgICB9LFxuICAgICAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICAgICAgICBtYWtlUGFyYW1ldGVyKHtcbiAgICAgICAgICAgICAgICB0eXBlOiBhcGlfdHlwZXNfMy5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgICAgICAgICAgICBuYW1lOiAnc2VhcmNoJyxcbiAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogJ01ldGFkYXRhIHRvIHNlYXJjaCBmb3IuJyxcbiAgICAgICAgICAgICAgICBvcHRpb25hbDogdHJ1ZSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICAgICAgICAgICAgdHlwZTogYXBpX3R5cGVzXzMuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICAgICAgICAgICAgbmFtZTogJ2Zvcm11bGFDb250ZXh0JyxcbiAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NlcmlhbGl6ZWQgSlNPTiBmb3IgbWV0YWRhdGEuJyxcbiAgICAgICAgICAgICAgICBvcHRpb25hbDogdHJ1ZSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICBdLFxuICAgICAgICBleGFtcGxlczogW10sXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogKG9wdGlvbnMgPT09IG51bGwgfHwgb3B0aW9ucyA9PT0gdm9pZCAwID8gdm9pZCAwIDogb3B0aW9ucy5jb25uZWN0aW9uUmVxdWlyZW1lbnQpIHx8IGFwaV90eXBlc18xLkNvbm5lY3Rpb25SZXF1aXJlbWVudC5PcHRpb25hbCxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IG1ha2VNZXRhZGF0YUZvcm11bGE7XG4vKipcbiAqIEJ1aWxkcyBhIGZvcm11bGEgdG8gc3RvcmUgaW4ge0BsaW5rIFN5bmNUYWJsZVByb3BlcnR5T3B0aW9uc30uXG4gKiBAaGlkZGVuXG4gKi9cbmZ1bmN0aW9uIG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHsgZXhlY3V0ZSwgc2NoZW1hLCBuYW1lLCB9KSB7XG4gICAgaWYgKCEoZXhlY3V0ZSBpbnN0YW5jZW9mIEZ1bmN0aW9uKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFZhbHVlIGZvciBleGVjdXRlIG11c3QgYmUgYSBmdW5jdGlvbmApO1xuICAgIH1cbiAgICAvLyBUaGlzIGNhc3QgaXMgbmVjZXNzYXJ5IGZvciB0d28gcmVhc29uczpcbiAgICAvLyAxKSBUaGUgdHlwZSBTY2hlbWFUeXBlPEFycmF5U2NoZW1hPFQ+PiBpcyBlcXVpdmFsZW50IHRvIEFycmF5PFNjaGVtYVR5cGU8VD4+LCBidXQgdHlwZXNjcmlwdCBkb2Vzbid0IGtub3cgdGhhdC5cbiAgICAvLyAyKSBUaGlzIG1ldGFkYXRhIGZ1bmN0aW9uIGl0c2VsZiBoYXMgYSBmbGV4aWJsZSByZXR1cm4gdHlwZSBvZiBlaXRoZXIgQXJyYXk8UmVzdWx0VHlwZT4gb3JcbiAgICAvLyAgICB7cmVzdWx0czogQXJyYXk8UmVzdWx0VHlwZT4sIGNhY2hlVHRsU2VjczogbnVtYmVyfSwgd2hpY2ggaXMgbm90IHNvbWV0aGluZyBhIHBhY2sgc2NoZW1hIGNhbiBuYXRpdmVseSByZXByZXNlbnQuXG4gICAgY29uc3QgZXhlY3V0ZVJldHlwZWQgPSBleGVjdXRlO1xuICAgIC8vIEJlbmQgdGhlIHR5cGUgdG8gc2F0aXNmeSBQYWNrRm9ybXVsYURlZidzIGRlY2xhcmF0aW9uLlxuICAgIGNvbnN0IGlubmVyRXhlY3V0ZSA9IGFzeW5jIChbXSwgY29udGV4dCkgPT4gZXhlY3V0ZVJldHlwZWQoY29udGV4dCk7XG4gICAgY29uc3QgZm9ybXVsYURlZm4gPSB7XG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50Lk9wdGlvbmFsLFxuICAgICAgICBleGVjdXRlOiBpbm5lckV4ZWN1dGUsXG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiBgQSBwcm9wZXJ0eSBvcHRpb25zIGZ1bmN0aW9uIGZvciAke25hbWV9YCxcbiAgICAgICAgcGFyYW1ldGVyczogW10sXG4gICAgICAgIHJlc3VsdFR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgICAgaXRlbXM6IHNjaGVtYSxcbiAgICB9O1xuICAgIGNvbnN0IGZvcm11bGEgPSBtYWtlRm9ybXVsYShmb3JtdWxhRGVmbik7XG4gICAgcmV0dXJuIGZvcm11bGE7XG59XG5leHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGE7XG4vKipcbiAqIFV0aWxpdHkgdG8gc2VhcmNoIG92ZXIgYW4gYXJyYXkgb2YgYXV0b2NvbXBsZXRlIHJlc3VsdHMgYW5kIHJldHVybiBvbmx5IHRob3NlIHRoYXRcbiAqIG1hdGNoIHRoZSBnaXZlbiBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIFlvdSBjYW4gZG8gdGhpcyB5b3Vyc2VsZiBidXQgdGhpcyBmdW5jdGlvbiBoZWxwcyBzaW1wbGlmeSBtYW55IGNvbW1vbiBzY2VuYXJpb3MuXG4gKiBOb3RlIHRoYXQgaWYgeW91IGhhdmUgYSBoYXJkY29kZWQgbGlzdCBvZiBhdXRvY29tcGxldGUgb3B0aW9ucywgeW91IGNhbiBzaW1wbHkgc3BlY2lmeVxuICogdGhlbSBkaXJlY3RseSBhcyBhIGxpc3QsIHlvdSBuZWVkIG5vdCBhY3R1YWxseSBpbXBsZW1lbnQgYW4gYXV0b2NvbXBsZXRlIGZ1bmN0aW9uLlxuICpcbiAqIFRoZSBwcmltYXJ5IHVzZSBjYXNlIGhlcmUgaXMgZmV0Y2hpbmcgYSBsaXN0IG9mIGFsbCBwb3NzaWJsZSByZXN1bHRzIGZyb20gYW4gQVBJXG4gKiBhbmQgdGhlbiByZWZpbmluZyB0aGVtIHVzaW5nIHRoZSB1c2VyJ3MgY3VycmVudCBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCwgc2VhcmNoKSB7XG4gKiAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogXCIvYXBpL2VudGl0aWVzXCJ9KTtcbiAqICAgY29uc3QgYWxsT3B0aW9ucyA9IHJlc3BvbnNlLmJvZHkuZW50aXRpZXMubWFwKGVudGl0eSA9PiBlbnRpdHkubmFtZSk7XG4gKiAgIHJldHVybiBjb2RhLnNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIGFsbE9wdGlvbnMpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpIHtcbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gKHNlYXJjaCB8fCAnJykudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCBmaWx0ZXJlZCA9IG9wdGlvbnMuZmlsdGVyKG9wdGlvbiA9PiB7XG4gICAgICAgIGNvbnN0IGRpc3BsYXkgPSB0eXBlb2Ygb3B0aW9uID09PSAnc3RyaW5nJyB8fCB0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJyA/IG9wdGlvbiA6IG9wdGlvbi5kaXNwbGF5O1xuICAgICAgICByZXR1cm4gZGlzcGxheS50b1N0cmluZygpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZFNlYXJjaCk7XG4gICAgfSk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvcHRpb24gb2YgZmlsdGVyZWQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBvcHRpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgdmFsdWU6IG9wdGlvbixcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBvcHRpb24sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIHZhbHVlOiBvcHRpb24sXG4gICAgICAgICAgICAgICAgZGlzcGxheTogb3B0aW9uLnRvU3RyaW5nKCksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKG9wdGlvbik7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShtZXRhZGF0YVJlc3VsdHMpO1xufVxuZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBzaW1wbGVBdXRvY29tcGxldGU7XG4vKipcbiAqIEEgaGVscGVyIHRvIHNlYXJjaCBvdmVyIGEgbGlzdCBvZiBvYmplY3RzIHJlcHJlc2VudGluZyBjYW5kaWRhdGUgc2VhcmNoIHJlc3VsdHMsXG4gKiBmaWx0ZXJpbmcgdG8gb25seSB0aG9zZSB0aGF0IG1hdGNoIGEgc2VhcmNoIHN0cmluZywgYW5kIGNvbnZlcnRpbmcgdGhlIG1hdGNoaW5nXG4gKiBvYmplY3RzIGludG8gdGhlIGZvcm1hdCBuZWVkZWQgZm9yIGF1dG9jb21wbGV0ZSByZXN1bHRzLlxuICpcbiAqIEEgY2FzZS1pbnNlbnNpdGl2ZSBzZWFyY2ggaXMgcGVyZm9ybWVkIG92ZXIgZWFjaCBvYmplY3QncyBgZGlzcGxheUtleWAgcHJvcGVydHkuXG4gKlxuICogQSBjb21tb24gcGF0dGVybiBmb3IgaW1wbGVtZW50aW5nIGF1dG9jb21wbGV0ZSBmb3IgYSBmb3JtdWxhIHBhdHRlcm4gaXMgdG9cbiAqIG1ha2UgYSByZXF1ZXN0IHRvIGFuIEFQSSBlbmRwb2ludCB0aGF0IHJldHVybnMgYSBsaXN0IG9mIGFsbCBlbnRpdGllcyxcbiAqIGFuZCB0aGVuIHRvIHRha2UgdGhlIHVzZXIncyBwYXJ0aWFsIGlucHV0IGFuZCBzZWFyY2ggb3ZlciB0aG9zZSBlbnRpdGllc1xuICogZm9yIG1hdGNoZXMuIFRoZSBoZWxwZXIgZ2VuZXJhbGl6ZXMgdGhpcyB1c2UgY2FzZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICogICB0eXBlOiBQYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAqICAgbmFtZTogXCJ1c2VySWRcIixcbiAqICAgZGVzY3JpcHRpb246IFwiVGhlIElEIG9mIGEgdXNlci5cIixcbiAqICAgYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbihjb250ZXh0LCBzZWFyY2gpIHtcbiAqICAgICAvLyBTdXBwb3NlIHRoaXMgZW5kcG9pbnQgcmV0dXJucyBhIGxpc3Qgb2YgdXNlcnMgdGhhdCBoYXZlIHRoZSBmb3JtXG4gKiAgICAgLy8gYHtuYW1lOiBcIkphbmUgRG9lXCIsIHVzZXJJZDogMTIzLCBlbWFpbDogXCJqYW5lQGRvZS5jb21cIn1gXG4gKiAgICAgY29uc3QgdXNlcnNSZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaChcIi9hcGkvdXNlcnNcIik7XG4gKiAgICAgLy8gVGhpcyB3aWxsIHNlYXJjaCBvdmVyIHRoZSBuYW1lIHByb3BlcnR5IG9mIGVhY2ggb2JqZWN0IGFuZCBmaWx0ZXIgdG8gb25seVxuICogICAgIC8vIHRob3NlIHRoYXQgbWF0Y2guIFRoZW4gaXQgd2lsbCB0cmFuc2Zvcm0gdGhlIG1hdGNoaW5nIG9iamVjdHMgaW50byB0aGUgZm9ybVxuICogICAgIC8vIGB7ZGlzcGxheTogXCJKYW5lIERvZVwiLCB2YWx1ZTogMTIzfWAgd2hpY2ggaXMgd2hhdCBpcyByZXF1aXJlZCB0byByZW5kZXJcbiAqICAgICAvLyBhdXRvY29tcGxldGUgcmVzcG9uc2VzLlxuICogICAgIHJldHVybiBjb2RhLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoc2VhcmNoLCB1c2Vyc1Jlc3BvbnNlLmJvZHksIFwibmFtZVwiLCBcInVzZXJJZFwiKTtcbiAqICAgfVxuICogfSk7XG4gKiBgYGBcbiAqL1xuYXN5bmMgZnVuY3Rpb24gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIG9ianMsIGRpc3BsYXlLZXksIHZhbHVlS2V5KSB7XG4gICAgaWYgKHR5cGVvZiBzZWFyY2ggIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGluZyBhIHN0cmluZyBmb3IgXCJzZWFyY2hcIiBwYXJhbWV0ZXIgYnV0IHJlY2VpdmVkICR7c2VhcmNofWApO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gc2VhcmNoLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvYmogb2Ygb2Jqcykge1xuICAgICAgICBjb25zdCBkaXNwbGF5ID0gb2JqW2Rpc3BsYXlLZXldO1xuICAgICAgICBpZiAoIWRpc3BsYXkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkU2VhcmNoKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgdmFsdWUgPSBvYmpbdmFsdWVLZXldO1xuICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7IGRpc3BsYXksIHZhbHVlIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbWV0YWRhdGFSZXN1bHRzO1xufVxuZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cztcbi8qKlxuICogQGRlcHJlY2F0ZWQgSWYgeW91IGhhdmUgYSBoYXJkY29kZWQgYXJyYXkgb2YgYXV0b2NvbXBsZXRlIG9wdGlvbnMsIHNpbXBseSBpbmNsdWRlIHRoYXQgYXJyYXlcbiAqIGFzIHRoZSB2YWx1ZSBvZiB0aGUgYGF1dG9jb21wbGV0ZWAgcHJvcGVydHkgaW4geW91ciBwYXJhbWV0ZXIgZGVmaW5pdGlvbi4gVGhlcmUgaXMgbm8gbG9uZ2VyXG4gKiBhbnkgbmVlZGVkIHRvIHdyYXAgYSB2YWx1ZSB3aXRoIHRoaXMgZm9ybXVsYS5cbiAqL1xuZnVuY3Rpb24gbWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYShvcHRpb25zKSB7XG4gICAgcmV0dXJuIG1ha2VNZXRhZGF0YUZvcm11bGEoKF9jb250ZXh0LCBzZWFyY2gpID0+IHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpLCB7XG4gICAgICAgIC8vIEEgY29ubmVjdGlvbiB3b24ndCBiZSB1c2VkIGhlcmUsIGJ1dCBpZiB0aGUgcGFyZW50IGZvcm11bGEgdXNlcyBhIGNvbm5lY3Rpb25cbiAgICAgICAgLy8gdGhlIGV4ZWN1dGlvbiBjb2RlIGlzIGdvaW5nIHRvIHRyeSB0byBwYXNzIGl0IGhlcmUuIFdlIHNob3VsZCBmaXggdGhhdC5cbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhO1xuZnVuY3Rpb24gaXNSZXNwb25zZUhhbmRsZXJUZW1wbGF0ZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai5zY2hlbWE7XG59XG5mdW5jdGlvbiBpc1Jlc3BvbnNlRXhhbXBsZVRlbXBsYXRlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgb2JqLmV4YW1wbGU7XG59XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VPYmplY3RGb3JtdWxhKHsgcmVzcG9uc2UsIC4uLmRlZmluaXRpb24gfSkge1xuICAgIGxldCBzY2hlbWE7XG4gICAgaWYgKHJlc3BvbnNlKSB7XG4gICAgICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSAmJiByZXNwb25zZS5zY2hlbWEpIHtcbiAgICAgICAgICAgIC8vIFNpbmNlIHRoZSBzY2hlbWEgbWF5IGJlIHJlLXVzZWQsIG1ha2UgYSBjb3B5LlxuICAgICAgICAgICAgY29uc3QgaW5wdXRTY2hlbWEgPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHJlc3BvbnNlLnNjaGVtYSk7XG4gICAgICAgICAgICByZXNwb25zZS5zY2hlbWEgPSAoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShpbnB1dFNjaGVtYSk7XG4gICAgICAgICAgICBzY2hlbWEgPSByZXNwb25zZS5zY2hlbWE7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAoaXNSZXNwb25zZUV4YW1wbGVUZW1wbGF0ZShyZXNwb25zZSkpIHtcbiAgICAgICAgICAgIC8vIFRPRE8oYWxleGQpOiBGaWd1cmUgb3V0IHdoYXQgdG8gZG8gd2l0aCBleGFtcGxlcy5cbiAgICAgICAgICAgIC8vIHNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hKHJlc3BvbnNlLmV4YW1wbGUpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGxldCBleGVjdXRlID0gZGVmaW5pdGlvbi5leGVjdXRlO1xuICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSkge1xuICAgICAgICBjb25zdCB7IG9uRXJyb3IgfSA9IHJlc3BvbnNlO1xuICAgICAgICBjb25zdCB3cmFwcGVkRXhlY3V0ZSA9IGV4ZWN1dGU7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKShyZXNwb25zZSk7XG4gICAgICAgIGV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiBleGVjKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgbGV0IHJlc3VsdDtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICBpZiAob25FcnJvcikge1xuICAgICAgICAgICAgICAgICAgICByZXN1bHQgPSBvbkVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHJlc3VsdCB8fCB7fSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0pO1xuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwge1xuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgc2NoZW1hLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlT2JqZWN0Rm9ybXVsYSA9IG1ha2VPYmplY3RGb3JtdWxhO1xuLyoqXG4gKiBXcmFwcGVyIHRvIHByb2R1Y2UgYSBzeW5jIHRhYmxlIGRlZmluaXRpb24uIEFsbCAobm9uLWR5bmFtaWMpIHN5bmMgdGFibGVzIHNob3VsZCBiZSBjcmVhdGVkXG4gKiB1c2luZyB0aGlzIHdyYXBwZXIgcmF0aGVyIHRoYW4gZGVjbGFyaW5nIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uIG9iamVjdCBkaXJlY3RseS5cbiAqXG4gKiBUaGlzIHdyYXBwZXIgZG9lcyBhIHZhcmlldHkgb2YgaGVscGZ1bCB0aGluZ3MsIGluY2x1ZGluZ1xuICogKiBEb2luZyBiYXNpYyB2YWxpZGF0aW9uIG9mIHRoZSBwcm92aWRlZCBkZWZpbml0aW9uLlxuICogKiBOb3JtYWxpemluZyB0aGUgc2NoZW1hIGRlZmluaXRpb24gdG8gY29uZm9ybSB0byBDb2RhLXJlY29tbWVuZGVkIHN5bnRheC5cbiAqICogV3JhcHBpbmcgdGhlIGV4ZWN1dGUgZm9ybXVsYSB0byBub3JtYWxpemUgcmV0dXJuIHZhbHVlcyB0byBtYXRjaCB0aGUgbm9ybWFsaXplZCBzY2hlbWEuXG4gKlxuICogU2VlIFtOb3JtYWxpemF0aW9uXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9hZHZhbmNlZC9zY2hlbWFzLyNub3JtYWxpemF0aW9uKSBmb3IgbW9yZSBpbmZvcm1hdGlvbiBhYm91dCBzY2hlbWEgbm9ybWFsaXphdGlvbi5cbiAqL1xuZnVuY3Rpb24gbWFrZVN5bmNUYWJsZSh7IG5hbWUsIGRlc2NyaXB0aW9uLCBpZGVudGl0eU5hbWUsIHNjaGVtYTogaW5wdXRTY2hlbWEsIGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCwgZHluYW1pY09wdGlvbnMgPSB7fSwgcm9sZSwgfSkge1xuICAgIGNvbnN0IHsgZ2V0U2NoZW1hOiBnZXRTY2hlbWFEZWYsIGVudGl0eU5hbWUsIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucyB9ID0gZHluYW1pY09wdGlvbnM7XG4gICAgY29uc3QgeyBleGVjdXRlOiB3cmFwcGVkRXhlY3V0ZSwgZXhlY3V0ZVVwZGF0ZTogd3JhcHBlZEV4ZWN1dGVVcGRhdGUsIGV4ZWN1dGVHZXRQZXJtaXNzaW9ucywgb25FcnJvciwgLi4uZGVmaW5pdGlvbiB9ID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAvLyBTaW5jZSB3ZSBtdXRhdGUgc2NoZW1hRGVmLCB3ZSBuZWVkIHRvIG1ha2UgYSBjb3B5IHNvIHRoZSBpbnB1dCBzY2hlbWEgY2FuIGJlIHJldXNlZCBhY3Jvc3Mgc3luYyB0YWJsZXMuXG4gICAgY29uc3Qgc2NoZW1hRGVmID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShpbnB1dFNjaGVtYSk7XG4gICAgLy8gSHlkcmF0ZSB0aGUgc2NoZW1hJ3MgaWRlbnRpdHkuXG4gICAgaWYgKCFpZGVudGl0eU5hbWUpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgbXVzdCBzZXQgYW4gaWRlbnRpdHlOYW1lYCk7XG4gICAgfVxuICAgIGlmIChzY2hlbWFEZWYuaWRlbnRpdHkpIHtcbiAgICAgICAgaWYgKHNjaGVtYURlZi5pZGVudGl0eS5uYW1lICYmIHNjaGVtYURlZi5pZGVudGl0eS5uYW1lICE9PSBpZGVudGl0eU5hbWUpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgSWRlbnRpdHkgbmFtZSBtaXNtYXRjaCBmb3Igc3luYyB0YWJsZSAke25hbWV9LiBFaXRoZXIgcmVtb3ZlIHRoZSBzY2hlbWEncyBpZGVudGl0eS5uYW1lICgke3NjaGVtYURlZi5pZGVudGl0eS5uYW1lfSkgb3IgZW5zdXJlIGl0IG1hdGNoZXMgdGhlIHRhYmxlJ3MgaWRlbnRpdHlOYW1lICgke2lkZW50aXR5TmFtZX0pLmApO1xuICAgICAgICB9XG4gICAgICAgIHNjaGVtYURlZi5pZGVudGl0eSA9IHsgLi4uc2NoZW1hRGVmLmlkZW50aXR5LCBuYW1lOiBpZGVudGl0eU5hbWUgfTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIHNjaGVtYURlZi5pZGVudGl0eSA9IHsgbmFtZTogaWRlbnRpdHlOYW1lIH07XG4gICAgfVxuICAgIGlmIChyb2xlID09PSBhcGlfdHlwZXNfNS5UYWJsZVJvbGUuVXNlcnMpIHtcbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlckVtYWlsUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vyc30gbXVzdCBzZXQgYSB1c2VyRW1haWxQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgICAgIGlmICghc2NoZW1hRGVmLnVzZXJJZFByb3BlcnR5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyB3aXRoIHJvbGUgJHthcGlfdHlwZXNfNS5UYWJsZVJvbGUuVXNlcnN9IG11c3Qgc2V0IGEgdXNlcklkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAocm9sZSA9PT0gYXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVycykge1xuICAgICAgICBpZiAoIXNjaGVtYURlZi5ncm91cElkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Hcm91cE1lbWJlcnN9IG11c3Qgc2V0IGEgZ3JvdXBJZFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlcklkUHJvcGVydHkgJiYgIXNjaGVtYURlZi5tZW1iZXJHcm91cElkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Hcm91cE1lbWJlcnN9IG11c3Qgc2V0IGEgdXNlcklkUHJvcGVydHkgb3IgbWVtYmVyR3JvdXBJZFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgZ2V0U2NoZW1hID0gd3JhcEdldFNjaGVtYSh3cmFwTWV0YWRhdGFGdW5jdGlvbihnZXRTY2hlbWFEZWYpKTtcbiAgICBjb25zdCBzY2hlbWEgPSAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoc2NoZW1hRGVmKTtcbiAgICBsZXQgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBtb3ZlSnNQcm9wZXJ0eU9wdGlvbnNGdW5jdGlvbnNUb0Zvcm11bGFzKHtcbiAgICAgICAgaW5wdXRTY2hlbWEsXG4gICAgICAgIHNjaGVtYSxcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgIH0pO1xuICAgIGlmIChkeW5hbWljT3B0aW9ucy5wcm9wZXJ0eU9wdGlvbnMpIHtcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgIT09IG51bGwgJiYgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgIT09IHZvaWQgMCA/IG5hbWVkUHJvcGVydHlPcHRpb25zIDogKG5hbWVkUHJvcGVydHlPcHRpb25zID0ge30pO1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uc1thcGlfdHlwZXNfMi5PcHRpb25zVHlwZS5EeW5hbWljXSA9IG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHtcbiAgICAgICAgICAgIGV4ZWN1dGU6IGR5bmFtaWNPcHRpb25zLnByb3BlcnR5T3B0aW9ucyxcbiAgICAgICAgICAgIHNjaGVtYTogKDAsIHNjaGVtYV8zLm1ha2VPYmplY3RTY2hlbWEpKHtcbiAgICAgICAgICAgICAgICAvLyBBIGR5bmFtaWMgYXV0b2NvbXBsZXRlIGZvcm11bGEgY2FuIHJldHVybiBkaWZmZXJlbnQgcmVzdWx0IHR5cGVzIGRlcGVuZGluZ1xuICAgICAgICAgICAgICAgIC8vIG9uIHdoaWNoIHByb3BlcnR5IGlzIGJlaW5nIGF1dG9jb21wbGV0ZWQsIHNvIHRoZXJlJ3Mgbm8gYWNjdXJhdGUgc2NoZW1hXG4gICAgICAgICAgICAgICAgLy8gdHlwZSB0byBzZXQgb24gdGhlIGZvcm11bGEuIFdlIGp1c3QgdXNlIGFuIGVtcHR5IG9iamVjdCBzY2hlbWEsIGJ1dCBpdCBjb3VsZFxuICAgICAgICAgICAgICAgIC8vIGJlIGFueXRoaW5nLlxuICAgICAgICAgICAgICAgIHByb3BlcnRpZXM6IHt9LFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBuYW1lOiBgJHtpZGVudGl0eU5hbWV9LkR5bmFtaWNQcm9wZXJ0eU9wdGlvbnNgLFxuICAgICAgICB9KTtcbiAgICB9XG4gICAgY29uc3Qgbm9ybWFsaXplZFNjaGVtYSA9ICgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHNjaGVtYSk7XG4gICAgY29uc3QgZm9ybXVsYVNjaGVtYSA9IGdldFNjaGVtYVxuICAgICAgICA/IHVuZGVmaW5lZFxuICAgICAgICA6IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LCBpdGVtczogbm9ybWFsaXplZFNjaGVtYSB9O1xuICAgIGNvbnN0IHsgaWRlbnRpdHksIGlkLCBwcmltYXJ5IH0gPSAoMCwgbWlncmF0aW9uXzEub2JqZWN0U2NoZW1hSGVscGVyKShzY2hlbWEpO1xuICAgIGlmICghKHByaW1hcnkgJiYgaWQpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHNob3VsZCBoYXZlIGRlZmluZWQgcHJvcGVydGllcyBmb3IgaWRQcm9wZXJ0eSBhbmQgZGlzcGxheVByb3BlcnR5YCk7XG4gICAgfVxuICAgIGlmICghaWRlbnRpdHkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIGVycm9yIGNyZWF0aW5nIHN5bmMgdGFibGUgaWRlbnRpdHlgKTtcbiAgICB9XG4gICAgaWYgKG5hbWUuaW5jbHVkZXMoJyAnKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N5bmMgdGFibGUgbmFtZSBzaG91bGQgbm90IGluY2x1ZGUgc3BhY2VzJyk7XG4gICAgfVxuICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKSh7IHNjaGVtYTogZm9ybXVsYVNjaGVtYSB9KTtcbiAgICBjb25zdCBleGVjdXRlID0gYXN5bmMgZnVuY3Rpb24gZXhlYyhwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgbGV0IHN5bmNSZXN1bHQ7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzeW5jUmVzdWx0ID0gKGF3YWl0IHdyYXBwZWRFeGVjdXRlKHBhcmFtcywgY29udGV4dCkpIHx8IHt9O1xuICAgICAgICB9XG4gICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8vIG9uRXJyb3Igc2hvdWxkIHRocm93LCBidXQgaWYgaXQgZG9lc24ndCB3ZSdsbCBqdXN0IHJldGhyb3cgdGhlIG9yaWdpbmFsIGVycm9yLlxuICAgICAgICAgICAgb25FcnJvciA9PT0gbnVsbCB8fCBvbkVycm9yID09PSB2b2lkIDAgPyB2b2lkIDAgOiBvbkVycm9yKGVycik7XG4gICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXBwbGllZFNjaGVtYSA9IGNvbnRleHQuc3luYy5zY2hlbWE7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHN5bmNSZXN1bHQucmVzdWx0IHx8IFtdLCBzdGF0dXM6IDIwMCwgaGVhZGVyczoge30gfSwgYXBwbGllZFNjaGVtYSk7XG4gICAgICAgIGNvbnN0IHsgY29udGludWF0aW9uLCBjb21wbGV0aW9uLCBkZWxldGVkSXRlbUlkcywgZGVsZXRpb25QcmVkaWNhdGUgfSA9IHN5bmNSZXN1bHQ7XG4gICAgICAgIGNvbnN0IHJldHVyblZhbHVlID0ge1xuICAgICAgICAgICAgcmVzdWx0LFxuICAgICAgICB9O1xuICAgICAgICBpZiAoY29udGludWF0aW9uKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5jb250aW51YXRpb24gPSBjb250aW51YXRpb247XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNvbXBsZXRpb24pIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmNvbXBsZXRpb24gPSBjb21wbGV0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkZWxldGVkSXRlbUlkcykge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRlZEl0ZW1JZHMgPSBkZWxldGVkSXRlbUlkcztcbiAgICAgICAgfVxuICAgICAgICBpZiAoZGVsZXRpb25QcmVkaWNhdGUpIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmRlbGV0aW9uUHJlZGljYXRlID0gZGVsZXRpb25QcmVkaWNhdGU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJldHVyblZhbHVlO1xuICAgIH07XG4gICAgY29uc3QgZXhlY3V0ZVVwZGF0ZSA9IHdyYXBwZWRFeGVjdXRlVXBkYXRlXG4gICAgICAgID8gYXN5bmMgZnVuY3Rpb24gZXhlY1VwZGF0ZShwYXJhbXMsIHVwZGF0ZXMsIGNvbnRleHQpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgcmVzdWx0IH0gPSAoYXdhaXQgd3JhcHBlZEV4ZWN1dGVVcGRhdGUocGFyYW1zLCB1cGRhdGVzLCBjb250ZXh0KSkgfHwge307XG4gICAgICAgICAgICBjb25zdCBhcHBsaWVkU2NoZW1hID0gY29udGV4dC5zeW5jLnNjaGVtYTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgcmVzdWx0OiByZXNwb25zZUhhbmRsZXIoeyBib2R5OiByZXN1bHQgfHwgW10sIHN0YXR1czogMjAwLCBoZWFkZXJzOiB7fSB9LCBhcHBsaWVkU2NoZW1hKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgOiB1bmRlZmluZWQ7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmFtZSxcbiAgICAgICAgZGVzY3JpcHRpb24sXG4gICAgICAgIHNjaGVtYTogbm9ybWFsaXplZFNjaGVtYSxcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgICAgICBnZXR0ZXI6IHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjYWNoZVR0bFNlY3M6IDAsXG4gICAgICAgICAgICBleGVjdXRlLFxuICAgICAgICAgICAgZXhlY3V0ZVVwZGF0ZSxcbiAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSxcbiAgICAgICAgICAgIGlzU3luY0Zvcm11bGE6IHRydWUsXG4gICAgICAgICAgICBzdXBwb3J0c1VwZGF0ZXM6IEJvb2xlYW4oZXhlY3V0ZVVwZGF0ZSksXG4gICAgICAgICAgICBzdXBwb3J0c0dldFBlcm1pc3Npb25zOiBCb29sZWFuKGV4ZWN1dGVHZXRQZXJtaXNzaW9ucyksXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgZXhlY3V0ZUdldFBlcm1pc3Npb25zOiBleGVjdXRlR2V0UGVybWlzc2lvbnMsXG4gICAgICAgIH0sXG4gICAgICAgIGdldFNjaGVtYTogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZ2V0U2NoZW1hLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBlbnRpdHlOYW1lLFxuICAgICAgICBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMsXG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMobmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIHJvbGUsXG4gICAgfTtcbn1cbmV4cG9ydHMubWFrZVN5bmNUYWJsZSA9IG1ha2VTeW5jVGFibGU7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VTeW5jVGFibGVMZWdhY3kobmFtZSwgc2NoZW1hLCBmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsIGR5bmFtaWNPcHRpb25zID0ge30pIHtcbiAgICB2YXIgX2E7XG4gICAgaWYgKCEoKF9hID0gc2NoZW1hLmlkZW50aXR5KSA9PT0gbnVsbCB8fCBfYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2EubmFtZSkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdMZWdhY3kgc3luYyB0YWJsZXMgbXVzdCBzcGVjaWZ5IGlkZW50aXR5Lm5hbWUnKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYS5fX3BhY2tJZCkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0RvIG5vdCB1c2UgdGhlIF9fcGFja0lkIGZpZWxkLCBpdCBpcyBvbmx5IGZvciBpbnRlcm5hbCBDb2RhIHVzZS4nKTtcbiAgICB9XG4gICAgcmV0dXJuIG1ha2VTeW5jVGFibGUoe1xuICAgICAgICBuYW1lLFxuICAgICAgICBpZGVudGl0eU5hbWU6IHNjaGVtYS5pZGVudGl0eS5uYW1lLFxuICAgICAgICBzY2hlbWEsXG4gICAgICAgIGZvcm11bGEsXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgZHluYW1pY09wdGlvbnMsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTeW5jVGFibGVMZWdhY3kgPSBtYWtlU3luY1RhYmxlTGVnYWN5O1xuLyoqXG4gKiBDcmVhdGVzIGEgZHluYW1pYyBzeW5jIHRhYmxlIGRlZmluaXRpb24uXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlRHluYW1pY1N5bmNUYWJsZSh7XG4gKiAgIG5hbWU6IFwiTXlTeW5jVGFibGVcIixcbiAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCkgPT4ge1xuICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5uYW1lO1xuICogICB9LFxuICogICBnZXROYW1lOiBhc3luYyBmdW5jdGlvbihjb250ZXh0KSA9PiB7XG4gKiAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBjb250ZXh0LnN5bmMuZHluYW1pY1VybH0pO1xuICogICAgIHJldHVybiByZXNwb25zZS5ib2R5LmJyb3dzZXJMaW5rO1xuICogICB9LFxuICogICAuLi5cbiAqIH0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VEeW5hbWljU3luY1RhYmxlKHsgbmFtZSwgZGVzY3JpcHRpb24sIGdldE5hbWU6IGdldE5hbWVEZWYsIGdldFNjaGVtYTogZ2V0U2NoZW1hRGVmLCBpZGVudGl0eU5hbWUsIGdldERpc3BsYXlVcmw6IGdldERpc3BsYXlVcmxEZWYsIGZvcm11bGEsIGxpc3REeW5hbWljVXJsczogbGlzdER5bmFtaWNVcmxzRGVmLCBzZWFyY2hEeW5hbWljVXJsczogc2VhcmNoRHluYW1pY1VybHNEZWYsIGVudGl0eU5hbWUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCwgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zLCBwbGFjZWhvbGRlclNjaGVtYTogcGxhY2Vob2xkZXJTY2hlbWFJbnB1dCwgcHJvcGVydHlPcHRpb25zLCB9KSB7XG4gICAgY29uc3QgcGxhY2Vob2xkZXJTY2hlbWEgPSBwbGFjZWhvbGRlclNjaGVtYUlucHV0IHx8XG4gICAgICAgIC8vIGRlZmF1bHQgcGxhY2Vob2xkZXIgb25seSBzaG93cyBhIGNvbHVtbiBvZiBpZCwgd2hpY2ggd2lsbCBiZSByZXBsYWNlZCBsYXRlciBieSB0aGUgZHluYW1pYyBzY2hlbWEuXG4gICAgICAgICgwLCBzY2hlbWFfMy5tYWtlT2JqZWN0U2NoZW1hKSh7XG4gICAgICAgICAgICB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgICAgICAgaWRQcm9wZXJ0eTogJ2lkJyxcbiAgICAgICAgICAgIGRpc3BsYXlQcm9wZXJ0eTogJ2lkJyxcbiAgICAgICAgICAgIGlkZW50aXR5OiB7IG5hbWU6IGlkZW50aXR5TmFtZSB9LFxuICAgICAgICAgICAgcHJvcGVydGllczoge1xuICAgICAgICAgICAgICAgIGlkOiB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgIGNvbnN0IGdldE5hbWUgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihnZXROYW1lRGVmKTtcbiAgICBjb25zdCBnZXRTY2hlbWEgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihnZXRTY2hlbWFEZWYpO1xuICAgIGNvbnN0IGdldERpc3BsYXlVcmwgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihnZXREaXNwbGF5VXJsRGVmKTtcbiAgICBjb25zdCBsaXN0RHluYW1pY1VybHMgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihsaXN0RHluYW1pY1VybHNEZWYpO1xuICAgIGNvbnN0IHNlYXJjaER5bmFtaWNVcmxzID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oc2VhcmNoRHluYW1pY1VybHNEZWYpO1xuICAgIGNvbnN0IHRhYmxlID0gbWFrZVN5bmNUYWJsZSh7XG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICBpZGVudGl0eU5hbWUsXG4gICAgICAgIHNjaGVtYTogcGxhY2Vob2xkZXJTY2hlbWEsXG4gICAgICAgIGZvcm11bGEsXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgZHluYW1pY09wdGlvbnM6IHsgZ2V0U2NoZW1hLCBlbnRpdHlOYW1lLCBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMsIHByb3BlcnR5T3B0aW9ucyB9LFxuICAgIH0pO1xuICAgIHJldHVybiB7XG4gICAgICAgIC4uLnRhYmxlLFxuICAgICAgICBpc0R5bmFtaWM6IHRydWUsXG4gICAgICAgIGdldERpc3BsYXlVcmw6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldERpc3BsYXlVcmwsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGxpc3REeW5hbWljVXJsczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEobGlzdER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBzZWFyY2hEeW5hbWljVXJsczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoc2VhcmNoRHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGdldE5hbWU6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldE5hbWUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgfTtcbn1cbmV4cG9ydHMubWFrZUR5bmFtaWNTeW5jVGFibGUgPSBtYWtlRHluYW1pY1N5bmNUYWJsZTtcbi8qKlxuICogSGVscGVyIHRvIGdlbmVyYXRlIGEgZm9ybXVsYSB0aGF0IGZldGNoZXMgYSBsaXN0IG9mIGVudGl0aWVzIGZyb20gYSBnaXZlbiBVUkwgYW5kIHJldHVybnMgdGhlbS5cbiAqXG4gKiBPbmUgb2YgdGhlIHNpbXBsZXN0IGJ1dCBtb3N0IGNvbW1vbiB1c2UgY2FzZXMgZm9yIGEgcGFjayBmb3JtdWxhIGlzIHRvIG1ha2UgYSByZXF1ZXN0IHRvIGFuIEFQSVxuICogZW5kcG9pbnQgdGhhdCByZXR1cm5zIGEgbGlzdCBvZiBvYmplY3RzLCBhbmQgdGhlbiByZXR1cm4gdGhvc2Ugb2JqZWN0cyBlaXRoZXIgYXMtaXNcbiAqIG9yIHdpdGggc2xpZ2h0IHRyYW5zZm9ybWF0aW9ucy4gVGhlIGNhbiBiZSBhY2NvbXBsaXNoZWQgd2l0aCBhbiBgZXhlY3V0ZWAgZnVuY3Rpb24gdGhhdCBkb2VzXG4gKiBleGFjdGx5IHRoYXQsIGJ1dCBhbHRlcm5hdGl2ZWx5IHlvdSBjb3VsZCB1c2UgYG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhYCBhbmQgYW5cbiAqIGBleGVjdXRlYCBpbXBsZW1lbnRhdGlvbiB3aWxsIGJlIGdlbmVyYXRlZCBmb3IgeW91LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhKHtcbiAqICAgbmFtZTogXCJVc2Vyc1wiLFxuICogICBkZXNjcmlwdGlvbjogXCJSZXR1cm5zIGEgbGlzdCBvZiB1c2Vycy5cIlxuICogICAvLyBUaGlzIHdpbGwgZ2VuZXJhdGUgYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgbWFrZXMgYSBHRVQgcmVxdWVzdCB0byB0aGUgZ2l2ZW4gVVJMLlxuICogICByZXF1ZXN0OiB7XG4gKiAgICAgbWV0aG9kOiAnR0VUJyxcbiAqICAgICB1cmw6ICdodHRwczovL2FwaS5leGFtcGxlLmNvbS91c2VycycsXG4gKiAgIH0sXG4gKiAgIHJlc3BvbnNlOiB7XG4gKiAgICAgLy8gU3VwcG9zZSB0aGUgcmVzcG9uc2UgYm9keSBoYXMgdGhlIGZvcm0gYHt1c2VyczogW3sgLi4udXNlcjEgfSwgeyAuLi51c2VyMiB9XX1gLlxuICogICAgIC8vIFRoaXMgXCJwcm9qZWN0aW9uXCIga2V5IHRlbGxzIHRoZSBgZXhlY3V0ZWAgZnVuY3Rpb24gdGhhdCB0aGUgbGlzdCBvZiByZXN1bHRzIHRvIHJldHVyblxuICogICAgIC8vIGNhbiBiZSBmb3VuZCBpbiB0aGUgb2JqZWN0IHByb3BlcnR5IGB1c2Vyc2AuIElmIG9taXR0ZWQsIHRoZSByZXNwb25zZSBib2R5IGl0c2VsZlxuICogICAgIC8vIHNob3VsZCBiZSB0aGUgbGlzdCBvZiByZXN1bHRzLlxuICogICAgIHByb2plY3RLZXk6ICd1c2VycycsXG4gKiAgICAgc2NoZW1hOiBVc2VyU2NoZW1hLFxuICogICB9LFxuICogfSk7XG4gKi9cbmZ1bmN0aW9uIG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhKHsgcmVzcG9uc2UsIC4uLmRlZmluaXRpb24gfSkge1xuICAgIGNvbnN0IHsgcmVxdWVzdCwgLi4ucmVzdCB9ID0gZGVmaW5pdGlvbjtcbiAgICBjb25zdCB7IHBhcmFtZXRlcnMgfSA9IHJlc3Q7XG4gICAgcmVzcG9uc2Uuc2NoZW1hID0gcmVzcG9uc2Uuc2NoZW1hID8gKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkocmVzcG9uc2Uuc2NoZW1hKSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCB7IG9uRXJyb3IgfSA9IHJlc3BvbnNlO1xuICAgIGNvbnN0IHJlcXVlc3RIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzIuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcikocmVxdWVzdCwgcGFyYW1ldGVycyk7XG4gICAgY29uc3QgcmVzcG9uc2VIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzEuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIpKHJlc3BvbnNlKTtcbiAgICBmdW5jdGlvbiBleGVjdXRlKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICByZXR1cm4gY29udGV4dC5mZXRjaGVyXG4gICAgICAgICAgICAuZmV0Y2gocmVxdWVzdEhhbmRsZXIocGFyYW1zKSlcbiAgICAgICAgICAgIC5jYXRjaChlcnIgPT4ge1xuICAgICAgICAgICAgLy8gb25FcnJvciBzaG91bGQgdGhyb3csIGJ1dCBpZiBpdCBkb2Vzbid0IHdlJ2xsIGp1c3QgcmV0aHJvdyB0aGUgb3JpZ2luYWwgZXJyb3IuXG4gICAgICAgICAgICBvbkVycm9yID09PSBudWxsIHx8IG9uRXJyb3IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC50aGVuKHJlc3BvbnNlSGFuZGxlcik7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCByZXN0LCB7XG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICBzY2hlbWE6IHJlc3BvbnNlLnNjaGVtYSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEgPSBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYTtcbi8vIFRPRE8oam9uYXRoYW4vZWtvbGVkYSk6IEZsZXNoIG91dCBhIGd1aWRlIGZvciBlbXB0eSBmb3JtdWxhcyBpZiB0aGlzIGlzIHNvbWV0aGluZyB3ZSBjYXJlIHRvIHN1cHBvcnQuXG4vLyBXZSBwcm9iYWJseSBhbHNvIG5lZWQgdGhlIGJ1aWxkZXIncyBhZGRGb3JtdWxhKCkgbWV0aG9kIHRvIHN1cHBvcnQgZW1wdHkgZm9ybXVsYSBkZWZzIGlmIGl0IGRvZXNuJ3QgYWxyZWFkeS5cbi8qKlxuICogQ3JlYXRlcyB0aGUgZGVmaW5pdGlvbiBvZiBhbiBcImVtcHR5XCIgZm9ybXVsYSwgdGhhdCBpcywgYSBmb3JtdWxhIHRoYXQgdXNlcyBhIHtAbGluayBSZXF1ZXN0SGFuZGxlclRlbXBsYXRlfVxuICogdG8gZGVmaW5lIGFuIGltcGxlbWVudGF0aW9uIGZvciB0aGUgZm9ybXVsYSByYXRoZXIgdGhhbiBpbXBsZW1lbnRpbmcgYW4gYWN0dWFsIGBleGVjdXRlYCBmdW5jdGlvblxuICogaW4gSmF2YVNjcmlwdC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VFbXB0eUZvcm11bGEoe1xuICAgIG5hbWU6IFwiR2V0V2lkZ2V0XCIsXG4gICAgZGVzY3JpcHRpb246IFwiR2V0cyBhIHdpZGdldC5cIixcbiAgICByZXF1ZXN0OiB7XG4gICAgICB1cmw6IFwiaHR0cHM6Ly9leGFtcGxlLmNvbS93aWRnZXRzL3tpZH1cIixcbiAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICB9LFxuICAgIHBhcmFtZXRlcnM6IFtcbiAgICAgIGNvZGEubWFrZVBhcmFtZXRlcih7dHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlciwgbmFtZTogXCJpZFwiLCBkZXNjcmlwdGlvbjogXCJUaGUgSUQgb2YgdGhlIHdpZGdldCB0byBnZXQuXCJ9KSxcbiAgICBdLFxuICB9KSxcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRW1wdHlGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHJlcXVlc3QsIC4uLnJlc3QgfSA9IGRlZmluaXRpb247XG4gICAgY29uc3QgeyBwYXJhbWV0ZXJzIH0gPSByZXN0O1xuICAgIGNvbnN0IHJlcXVlc3RIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzIuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcikocmVxdWVzdCwgcGFyYW1ldGVycyk7XG4gICAgZnVuY3Rpb24gZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgcmV0dXJuIGNvbnRleHQuZmV0Y2hlci5mZXRjaChyZXF1ZXN0SGFuZGxlcihwYXJhbXMpKS50aGVuKCgpID0+ICcnKTtcbiAgICB9XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHJlc3QsIHtcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBtYWtlRW1wdHlGb3JtdWxhO1xuZnVuY3Rpb24gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKG5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICBpZiAoIW5hbWVkUHJvcGVydHlPcHRpb25zKSB7XG4gICAgICAgIHJldHVybiBuYW1lZFByb3BlcnR5T3B0aW9ucztcbiAgICB9XG4gICAgY29uc3QgcmVzdWx0ID0ge307XG4gICAgZm9yIChjb25zdCBuYW1lIG9mIE9iamVjdC5rZXlzKG5hbWVkUHJvcGVydHlPcHRpb25zKSkge1xuICAgICAgICByZXN1bHRbbmFtZV0gPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShuYW1lZFByb3BlcnR5T3B0aW9uc1tuYW1lXSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zO1xuZnVuY3Rpb24gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgdmFyIF9hO1xuICAgIGlmIChmb3JtdWxhICYmIGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgLi4uZm9ybXVsYSxcbiAgICAgICAgICAgIHBhcmFtZXRlcnM6IGZvcm11bGEucGFyYW1ldGVycy5tYXAoKHBhcmFtKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4ucGFyYW0sXG4gICAgICAgICAgICAgICAgICAgIGF1dG9jb21wbGV0ZTogcGFyYW0uYXV0b2NvbXBsZXRlXG4gICAgICAgICAgICAgICAgICAgICAgICA/IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHBhcmFtLmF1dG9jb21wbGV0ZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgdmFyYXJnUGFyYW1ldGVyczogKF9hID0gZm9ybXVsYS52YXJhcmdQYXJhbWV0ZXJzKSA9PT0gbnVsbCB8fCBfYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2EubWFwKChwYXJhbSkgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnBhcmFtLFxuICAgICAgICAgICAgICAgICAgICBhdXRvY29tcGxldGU6IHBhcmFtLmF1dG9jb21wbGV0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgPyBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShwYXJhbS5hdXRvY29tcGxldGUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudClcbiAgICAgICAgICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIGZvcm11bGE7XG59XG5leHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGE7XG4vLyBUaGlzIGhlbHBlciBtZXRob2QgZmluZHMgYW55IGlubGluZSBvcHRpb25zIGZ1bmN0aW9ucyBpbiBhIHN0YXRpYyBzeW5jIHRhYmxlIHNjaGVtYS5cbi8vIFRoZXNlIGZ1bmN0aW9ucyB3aWxsIG5lZWQgdG8gYmUgZXh0cmFjdGVkIGludG8gdGhlIFwibmFtZWRQcm9wZXJ0eU9wdGlvbnNcIiBwcm9wZXJ0eSBvbiB0aGUgc3luY1xuLy8gdGFibGUgYW5kIHJlcGxhY2VkIHdpdGggc3RyaW5ncy5cbi8vXG4vLyBOb3QgdGhhdCB3ZSB3b24ndCBkZXRlY3Qgb3B0aW9ucyBmdW5jdGlvbnMgd2l0aGluIG5lc3RlZCBvYmplY3Qgc2NoZW1hcywgYnV0IHRoYXQncyBub3QgbmVjZXNzYXJ5XG4vLyBoZXJlOiB0aGUgb25seSB0eXBlcyB5b3UgY2FuIG9wdGlvbnMgaW4gYSAyLXdheSBzY2hlbWEgYXJlIHRoZSB0b3AtbGV2ZWwgb25lcy5cbmZ1bmN0aW9uIGxpc3RQcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMoc2NoZW1hKSB7XG4gICAgY29uc3QgcmVzdWx0ID0gW107XG4gICAgZm9yIChjb25zdCBwcm9wZXJ0eU5hbWUgb2YgT2JqZWN0LmtleXMoc2NoZW1hLnByb3BlcnRpZXMpKSB7XG4gICAgICAgIGNvbnN0IHByb3BlcnR5U2NoZW1hID0gKDAsIHNjaGVtYV80Lm1heWJlVW53cmFwQXJyYXlTY2hlbWEpKHNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICBpZiAoIXByb3BlcnR5U2NoZW1hIHx8ICEoJ29wdGlvbnMnIGluIHByb3BlcnR5U2NoZW1hKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgeyBvcHRpb25zIH0gPSBwcm9wZXJ0eVNjaGVtYTtcbiAgICAgICAgaWYgKCFvcHRpb25zKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIG9wdGlvbnMgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHJlc3VsdC5wdXNoKHByb3BlcnR5TmFtZSk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG59XG4vLyBUT0RPKGR3ZWl0em1hbik6IFVzZSBmaXhlZElkIGZvciB0aGUgYXV0b2NvbXBsZXRlIG5hbWUgd2hlbiBhdmFpbGFibGUgdG8gc3VwcG9ydCBwcm9wZXJ0eSByZW5hbWVzLlxuLy8gRmluZHMgYW55IGlubGluZSBvcHRpb25zIGZ1bmN0aW9ucyB3aXRoaW4gdGhlIGlucHV0U2NoZW1hIGFuZCByZXBsYWNlcyB0aGVtXG4vLyB3aXRoIHN0cmluZ3MgcmVmZXJlbmNlcyBpbnRvIHRoZSByZXR1cm5lZCBuYW1lZFByb3BlcnR5T3B0aW9ucy5cbmZ1bmN0aW9uIG1vdmVKc1Byb3BlcnR5T3B0aW9uc0Z1bmN0aW9uc1RvRm9ybXVsYXMoeyBpbnB1dFNjaGVtYSwgLy8gRE8gTk9UIE1VVEFURSBpbnB1dFNjaGVtYSFcbnNjaGVtYSwgaWRlbnRpdHlOYW1lLCB9KSB7XG4gICAgLy8gQ29udmVydGluZyBKUyBmdW5jdGlvbnMgdG8gc3RyaW5ncyBoYXBwZW5zIG9uIGlucHV0U2NoZW1hIGluc3RlYWQgb2YgdGhlIGRlZXAgY29waWVkIHZlcnNpb24gYmVjYXVzZSB0aGVcbiAgICAvLyBkZWVwIGNvcHkgd2lsbCBoYXZlIGFscmVhZHkgdGhyb3duIGF3YXkgYW55IEpTIGZ1bmN0aW9ucy5cbiAgICBjb25zdCBuYW1lZFByb3BlcnR5T3B0aW9ucyA9IHt9O1xuICAgIGNvbnN0IHByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyA9IGxpc3RQcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMoaW5wdXRTY2hlbWEpO1xuICAgIGlmICghcHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zLmxlbmd0aCkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHByb3BlcnR5TmFtZSBvZiBwcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMpIHtcbiAgICAgICAgY29uc3QgaW5wdXRTY2hlbWFXaXRob3V0QXJyYXkgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoaW5wdXRTY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdKTtcbiAgICAgICAgY29uc3Qgb3V0cHV0U2NoZW1hID0gKDAsIHNjaGVtYV80Lm1heWJlVW53cmFwQXJyYXlTY2hlbWEpKHNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKSgoMCwgc2NoZW1hXzcudW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKShpbnB1dFNjaGVtYVdpdGhvdXRBcnJheSksIGBQcm9wZXJ0eSBcIiR7cHJvcGVydHlOYW1lfVwiIG11c3QgaGF2ZSBjb2RhVHlwZSBvZiBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3Qgb3IgVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UgdG8gY29uZmlndXJlIHByb3BlcnR5IG9wdGlvbnNgKTtcbiAgICAgICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikoKDAsIHNjaGVtYV83LnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucykob3V0cHV0U2NoZW1hKSwgYFByb3BlcnR5IFwiJHtwcm9wZXJ0eU5hbWV9XCIgbG9zdCBjb2RhVHlwZSBvbiBkZWVwIGNvcHk/Li4uYCk7XG4gICAgICAgIG91dHB1dFNjaGVtYS5vcHRpb25zID0gcHJvcGVydHlOYW1lO1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uc1twcm9wZXJ0eU5hbWVdID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEoe1xuICAgICAgICAgICAgZXhlY3V0ZTogaW5wdXRTY2hlbWFXaXRob3V0QXJyYXkub3B0aW9ucyxcbiAgICAgICAgICAgIHNjaGVtYTogc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSxcbiAgICAgICAgICAgIG5hbWU6IGAke2lkZW50aXR5TmFtZX0uJHtwcm9wZXJ0eU5hbWV9Lk9wdGlvbnNgLFxuICAgICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIG5hbWVkUHJvcGVydHlPcHRpb25zO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5QYWNrRGVmaW5pdGlvbkJ1aWxkZXIgPSBleHBvcnRzLm5ld1BhY2sgPSB2b2lkIDA7XG5jb25zdCB0eXBlc18xID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV8xID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfMyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV80ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzUgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfNiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBhcGlfNyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbi8qKlxuICogQ3JlYXRlcyBhIG5ldyBza2VsZXRvbiBwYWNrIGRlZmluaXRpb24gdGhhdCBjYW4gYmUgYWRkZWQgdG8uXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZXhwb3J0IGNvbnN0IHBhY2sgPSBuZXdQYWNrKCk7XG4gKiBwYWNrLmFkZEZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIG5hbWU6ICdNeUZvcm11bGEnLCAuLi59KTtcbiAqIHBhY2suYWRkU3luY1RhYmxlKCdNeVRhYmxlJywgLi4uKTtcbiAqIHBhY2suc2V0VXNlckF1dGhlbnRpY2F0aW9uKHt0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW59KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBuZXdQYWNrKGRlZmluaXRpb24pIHtcbiAgICByZXR1cm4gbmV3IFBhY2tEZWZpbml0aW9uQnVpbGRlcihkZWZpbml0aW9uKTtcbn1cbmV4cG9ydHMubmV3UGFjayA9IG5ld1BhY2s7XG4vKipcbiAqIEEgY2xhc3MgdGhhdCBhc3Npc3RzIGluIGNvbnN0cnVjdGluZyBhIHBhY2sgZGVmaW5pdGlvbi4gVXNlIHtAbGluayBuZXdQYWNrfSB0byBjcmVhdGUgb25lLlxuICovXG5jbGFzcyBQYWNrRGVmaW5pdGlvbkJ1aWxkZXIge1xuICAgIC8qKlxuICAgICAqIENvbnN0cnVjdHMgYSB7QGxpbmsgUGFja0RlZmluaXRpb25CdWlsZGVyfS4gSG93ZXZlciwgYGNvZGEubmV3UGFjaygpYCBzaG91bGQgYmUgdXNlZCBpbnN0ZWFkXG4gICAgICogcmF0aGVyIHRoYW4gY29uc3RydWN0aW5nIGEgYnVpbGRlciBkaXJlY3RseS5cbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IHsgZm9ybXVsYXMsIGZvcm1hdHMsIHN5bmNUYWJsZXMsIG5ldHdvcmtEb21haW5zLCBkZWZhdWx0QXV0aGVudGljYXRpb24sIHN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiwgdmVyc2lvbiwgZm9ybXVsYU5hbWVzcGFjZSwgfSA9IGRlZmluaXRpb24gfHwge307XG4gICAgICAgIHRoaXMuZm9ybXVsYXMgPSBmb3JtdWxhcyB8fCBbXTtcbiAgICAgICAgdGhpcy5mb3JtYXRzID0gZm9ybWF0cyB8fCBbXTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzID0gc3luY1RhYmxlcyB8fCBbXTtcbiAgICAgICAgdGhpcy5uZXR3b3JrRG9tYWlucyA9IG5ldHdvcmtEb21haW5zIHx8IFtdO1xuICAgICAgICB0aGlzLmRlZmF1bHRBdXRoZW50aWNhdGlvbiA9IGRlZmF1bHRBdXRoZW50aWNhdGlvbjtcbiAgICAgICAgdGhpcy5zeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24gPSBzeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb247XG4gICAgICAgIHRoaXMudmVyc2lvbiA9IHZlcnNpb247XG4gICAgICAgIHRoaXMuZm9ybXVsYU5hbWVzcGFjZSA9IGZvcm11bGFOYW1lc3BhY2UgfHwgJ0RlcHJlY2F0ZWQnO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgZm9ybXVsYSBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9Gb3JtdWxhYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBmb3JtdWxhLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZEZvcm11bGEoe1xuICAgICAqICAgcmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgKiAgICBuYW1lOiAnTXlGb3JtdWxhJyxcbiAgICAgKiAgICBkZXNjcmlwdGlvbjogJ015IGRlc2NyaXB0aW9uLicsXG4gICAgICogICAgcGFyYW1ldGVyczogW1xuICAgICAqICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICogICAgICAgIHR5cGU6IFBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAqICAgICAgICBuYW1lOiAnbXlQYXJhbScsXG4gICAgICogICAgICAgIGRlc2NyaXB0aW9uOiAnTXkgcGFyYW0gZGVzY3JpcHRpb24uJyxcbiAgICAgKiAgICAgIH0pLFxuICAgICAqICAgIF0sXG4gICAgICogICAgZXhlY3V0ZTogYXN5bmMgKFtwYXJhbV0pID0+IHtcbiAgICAgKiAgICAgIHJldHVybiBgSGVsbG8gJHtwYXJhbX1gO1xuICAgICAqICAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkRm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IGZvcm11bGEgPSAoMCwgYXBpXzMubWFrZUZvcm11bGEpKHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmZvcm11bGFzLnB1c2goZm9ybXVsYSk7IC8vIFdURlxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIHN5bmMgdGFibGUgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvU3luY1RhYmxlYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBzeW5jIHRhYmxlLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZFN5bmNUYWJsZSh7XG4gICAgICogICBuYW1lOiAnTXlTeW5jVGFibGUnLFxuICAgICAqICAgaWRlbnRpdHlOYW1lOiAnRW50aXR5TmFtZScsXG4gICAgICogICBzY2hlbWE6IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICogICAgIC4uLlxuICAgICAqICAgfSksXG4gICAgICogICBmb3JtdWxhOiB7XG4gICAgICogICAgIC4uLlxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRTeW5jVGFibGUoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCBjb25uZWN0aW9uUmVxdWlyZW1lbnRUb1VzZSA9IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQ7XG4gICAgICAgIGNvbnN0IHN5bmNUYWJsZSA9ICgwLCBhcGlfNC5tYWtlU3luY1RhYmxlKSh7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBjb25uZWN0aW9uUmVxdWlyZW1lbnRUb1VzZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcy5wdXNoKHN5bmNUYWJsZSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgZHluYW1pYyBzeW5jIHRhYmxlIGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL0R5bmFtaWNTeW5jVGFibGVgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIHN5bmMgdGFibGUuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkRHluYW1pY1N5bmNUYWJsZSh7XG4gICAgICogICBuYW1lOiBcIk15U3luY1RhYmxlXCIsXG4gICAgICogICBnZXROYW1lOiBhc3luYyBmdW5jaXRvbiAoY29udGV4dCkgPT4ge1xuICAgICAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gICAgICogICAgIHJldHVybiByZXNwb25zZS5ib2R5Lm5hbWU7XG4gICAgICogICB9LFxuICAgICAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQpID0+IHtcbiAgICAgKiAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBjb250ZXh0LnN5bmMuZHluYW1pY1VybH0pO1xuICAgICAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5icm93c2VyTGluaztcbiAgICAgKiAgIH0sXG4gICAgICogICAuLi5cbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGREeW5hbWljU3luY1RhYmxlKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgZHluYW1pY1N5bmNUYWJsZSA9ICgwLCBhcGlfMi5tYWtlRHluYW1pY1N5bmNUYWJsZSkoe1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcy5wdXNoKGR5bmFtaWNTeW5jVGFibGUpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIGNvbHVtbiBmb3JtYXQgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvQ29sdW1uRm9ybWF0YCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBmb3JtYXQuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkQ29sdW1uRm9ybWF0KHtcbiAgICAgKiAgIG5hbWU6ICdNeUNvbHVtbicsXG4gICAgICogICBmb3JtdWxhTmFtZTogJ015Rm9ybXVsYScsXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkQ29sdW1uRm9ybWF0KGZvcm1hdCkge1xuICAgICAgICB0aGlzLmZvcm1hdHMucHVzaChmb3JtYXQpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhhdXRoZW50aWNhdGlvbikge1xuICAgICAgICBjb25zdCB7IGdldENvbm5lY3Rpb25OYW1lOiBnZXRDb25uZWN0aW9uTmFtZURlZiwgZ2V0Q29ubmVjdGlvblVzZXJJZDogZ2V0Q29ubmVjdGlvblVzZXJJZERlZiwgcG9zdFNldHVwOiBwb3N0U2V0dXBEZWYsIC4uLnJlc3QgfSA9IGF1dGhlbnRpY2F0aW9uO1xuICAgICAgICBjb25zdCBnZXRDb25uZWN0aW9uTmFtZSA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoZ2V0Q29ubmVjdGlvbk5hbWVEZWYpO1xuICAgICAgICBjb25zdCBnZXRDb25uZWN0aW9uVXNlcklkID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShnZXRDb25uZWN0aW9uVXNlcklkRGVmKTtcbiAgICAgICAgY29uc3QgcG9zdFNldHVwID0gcG9zdFNldHVwRGVmID09PSBudWxsIHx8IHBvc3RTZXR1cERlZiA9PT0gdm9pZCAwID8gdm9pZCAwIDogcG9zdFNldHVwRGVmLm1hcChzdGVwID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGdldE9wdGlvbnMgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKCgwLCBtaWdyYXRpb25fMS5zZXRFbmRwb2ludERlZkhlbHBlcikoc3RlcCkuZ2V0T3B0aW9ucyk7XG4gICAgICAgICAgICBjb25zdCBnZXRPcHRpb25zRm9ybXVsYSA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoc3RlcC5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgICAgICAgICByZXR1cm4geyAuLi5zdGVwLCBnZXRPcHRpb25zLCBnZXRPcHRpb25zRm9ybXVsYSB9O1xuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHsgLi4ucmVzdCwgZ2V0Q29ubmVjdGlvbk5hbWUsIGdldENvbm5lY3Rpb25Vc2VySWQsIHBvc3RTZXR1cCB9O1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoaXMgcGFjayB0byB1c2UgYXV0aGVudGljYXRpb24gZm9yIGluZGl2aWR1YWwgdXNlcnMsIHVzaW5nIHRoZVxuICAgICAqIGF1dGhlbnRpY2F0aW9uIG1ldGhvZCBpcyB0aGUgZ2l2ZW4gZGVmaW5pdGlvbi5cbiAgICAgKlxuICAgICAqIEVhY2ggdXNlciB3aWxsIG5lZWQgdG8gcmVnaXN0ZXIgYW4gYWNjb3VudCBpbiBvcmRlciB0byB1c2UgdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL1VzZXJBdXRoZW50aWNhdGlvbmAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b25cbiAgICAgKiBhdXRoZW50aWNhdGlvbiBkZWZpbml0aW9uLlxuICAgICAqXG4gICAgICogQnkgZGVmYXVsdCwgdGhpcyB3aWxsIHNldCBhIGRlZmF1bHQgY29ubmVjdGlvbiAoYWNjb3VudCkgcmVxdWlyZW1lbnQsIG1ha2luZyBhIHVzZXIgYWNjb3VudFxuICAgICAqIHJlcXVpcmVkIHRvIGludm9rZSBhbGwgZm9ybXVsYXMgaW4gdGhpcyBwYWNrIHVubGVzcyB5b3Ugc3BlY2lmeSBkaWZmZXJlbnRseSBvbiBhIHBhcnRpY3VsYXJcbiAgICAgKiBmb3JtdWxhLiBUbyBjaGFuZ2UgdGhlIGRlZmF1bHQsIHlvdSBjYW4gcGFzcyBhIGBkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50YCBvcHRpb24gaW50b1xuICAgICAqIHRoaXMgbWV0aG9kLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLnNldFVzZXJBdXRoZW50aWNhdGlvbih7XG4gICAgICogICB0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW4sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0VXNlckF1dGhlbnRpY2F0aW9uKGF1dGhEZWYpIHtcbiAgICAgICAgY29uc3QgeyBkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50ID0gYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50LlJlcXVpcmVkLCAuLi5hdXRoZW50aWNhdGlvbiB9ID0gYXV0aERlZjtcbiAgICAgICAgaWYgKGF1dGhlbnRpY2F0aW9uLnR5cGUgPT09IHR5cGVzXzEuQXV0aGVudGljYXRpb25UeXBlLk5vbmUgfHwgYXV0aGVudGljYXRpb24udHlwZSA9PT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuVmFyaW91cykge1xuICAgICAgICAgICAgdGhpcy5kZWZhdWx0QXV0aGVudGljYXRpb24gPSBhdXRoZW50aWNhdGlvbjtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuZGVmYXVsdEF1dGhlbnRpY2F0aW9uID0gdGhpcy5fd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKGF1dGhlbnRpY2F0aW9uKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYXV0aGVudGljYXRpb24udHlwZSAhPT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuTm9uZSkge1xuICAgICAgICAgICAgdGhpcy5fc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudChkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogU2V0cyB0aGlzIHBhY2sgdG8gdXNlIGF1dGhlbnRpY2F0aW9uIHByb3ZpZGVkIGJ5IHlvdSBhcyB0aGUgbWFrZXIgb2YgdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogWW91IHdpbGwgbmVlZCB0byByZWdpc3RlciBjcmVkZW50aWFscyB0byB1c2Ugd2l0aCB0aGlzIHBhY2suIFdoZW4gdXNlcnMgdXNlIHRoZVxuICAgICAqIHBhY2ssIHRoZWlyIHJlcXVlc3RzIHdpbGwgYmUgYXV0aGVudGljYXRlZCB3aXRoIHRob3NlIHN5c3RlbSBjcmVkZW50aWFscywgdGhleSBuZWVkXG4gICAgICogbm90IHJlZ2lzdGVyIHRoZWlyIG93biBhY2NvdW50LlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL1N5c3RlbUF1dGhlbnRpY2F0aW9uYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvblxuICAgICAqIGF1dGhlbnRpY2F0aW9uIGRlZmluaXRpb24uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0U3lzdGVtQXV0aGVudGljYXRpb24oe1xuICAgICAqICAgdHlwZTogQXV0aGVudGljYXRpb25UeXBlLkhlYWRlckJlYXJlclRva2VuLFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIHNldFN5c3RlbUF1dGhlbnRpY2F0aW9uKHN5c3RlbUF1dGhlbnRpY2F0aW9uKSB7XG4gICAgICAgIC8vIFRPRE8ocGF0cmljayk6IFJlbW92ZSB0aGlzIGNhc3RcbiAgICAgICAgdGhpcy5zeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24gPSB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoc3lzdGVtQXV0aGVudGljYXRpb24pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogVE9ETyhwYXRyaWNrKTogVW5oaWRlIHRoaXNcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgYWRkQWRtaW5BdXRoZW50aWNhdGlvbihhZG1pbkF1dGgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmFkbWluQXV0aGVudGljYXRpb25zKSB7XG4gICAgICAgICAgICB0aGlzLmFkbWluQXV0aGVudGljYXRpb25zID0gW107XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hZG1pbkF1dGhlbnRpY2F0aW9ucy5wdXNoKHtcbiAgICAgICAgICAgIC4uLmFkbWluQXV0aCxcbiAgICAgICAgICAgIGF1dGhlbnRpY2F0aW9uOiB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoYWRtaW5BdXRoLmF1dGhlbnRpY2F0aW9uKSxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIHRoZSBkb21haW4gdGhhdCB0aGlzIHBhY2sgbWFrZXMgSFRUUCByZXF1ZXN0cyB0by5cbiAgICAgKiBGb3IgZXhhbXBsZSwgaWYgeW91ciBwYWNrIG1ha2VzIEhUVFAgcmVxdWVzdHMgdG8gXCJhcGkuZXhhbXBsZS5jb21cIixcbiAgICAgKiB1c2UgXCJleGFtcGxlLmNvbVwiIGFzIHlvdXIgbmV0d29yayBkb21haW4uXG4gICAgICpcbiAgICAgKiBJZiB5b3VyIHBhY2sgbWFrZSBIVFRQIHJlcXVlc3RzLCBpdCBtdXN0IGRlY2xhcmUgYSBuZXR3b3JrIGRvbWFpbixcbiAgICAgKiBmb3Igc2VjdXJpdHkgcHVycG9zZXMuIENvZGEgZW5mb3JjZXMgdGhhdCB5b3VyIHBhY2sgY2Fubm90IG1ha2UgcmVxdWVzdHMgdG9cbiAgICAgKiBhbnkgdW5kZWNsYXJlZCBkb21haW5zLlxuICAgICAqXG4gICAgICogWW91IGFyZSBhbGxvd2VkIG9uZSBuZXR3b3JrIGRvbWFpbiBwZXIgcGFjayBieSBkZWZhdWx0LiBJZiB5b3VyIHBhY2sgbmVlZHNcbiAgICAgKiB0byBjb25uZWN0IHRvIG11bHRpcGxlIGRvbWFpbnMsIGNvbnRhY3QgQ29kYSBTdXBwb3J0IGZvciBhcHByb3ZhbC5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGROZXR3b3JrRG9tYWluKCdleGFtcGxlLmNvbScpO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZE5ldHdvcmtEb21haW4oLi4uZG9tYWluKSB7XG4gICAgICAgIHRoaXMubmV0d29ya0RvbWFpbnMucHVzaCguLi5kb21haW4pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogU2V0cyB0aGUgc2VtYW50aWMgdmVyc2lvbiBvZiB0aGlzIHBhY2sgdmVyc2lvbiwgZS5nLiBgJzEuMi4zJ2AuXG4gICAgICpcbiAgICAgKiBUaGlzIGlzIG9wdGlvbmFsLCBhbmQgeW91IG9ubHkgbmVlZCB0byBwcm92aWRlIGEgdmVyc2lvbiBpZiB5b3UgYXJlIG1hbnVhbGx5IGRvaW5nXG4gICAgICogc2VtYW50aWMgdmVyc2lvbmluZywgb3IgdXNpbmcgdGhlIENMSS4gSWYgdXNpbmcgdGhlIHdlYiBlZGl0b3IsIHlvdSBjYW4gb21pdCB0aGlzXG4gICAgICogYW5kIHRoZSB3ZWIgZWRpdG9yIHdpbGwgYXV0b21hdGljYWxseSBwcm92aWRlIGFuIGFwcHJvcHJpYXRlIHNlbWFudGljIHZlcnNpb25cbiAgICAgKiBlYWNoIHRpbWUgeW91IGJ1aWxkIGEgdmVyc2lvbi5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5zZXRWZXJzaW9uKCcxLjIuMycpO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIHNldFZlcnNpb24odmVyc2lvbikge1xuICAgICAgICB0aGlzLnZlcnNpb24gPSB2ZXJzaW9uO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3NldERlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQoY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgICAgIHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSBjb25uZWN0aW9uUmVxdWlyZW1lbnQ7XG4gICAgICAgIC8vIFJld3JpdGUgYW55IGZvcm11bGFzIG9yIHN5bmMgdGFibGVzIHRoYXQgd2VyZSBhbHJlYWR5IGRlZmluZWQsIGluIGNhc2UgdGhlIG1ha2VyIHNldHMgdGhlIGRlZmF1bHRcbiAgICAgICAgLy8gYWZ0ZXIgdGhlIGZhY3QuXG4gICAgICAgIHRoaXMuZm9ybXVsYXMgPSB0aGlzLmZvcm11bGFzLm1hcChmb3JtdWxhID0+IHtcbiAgICAgICAgICAgIHJldHVybiBmb3JtdWxhLmNvbm5lY3Rpb25SZXF1aXJlbWVudCA/IGZvcm11bGEgOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnN5bmNUYWJsZXMgPSB0aGlzLnN5bmNUYWJsZXMubWFwKHN5bmNUYWJsZSA9PiB7XG4gICAgICAgICAgICBpZiAoc3luY1RhYmxlLmdldHRlci5jb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc3luY1RhYmxlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAoKDAsIGFwaV8xLmlzRHluYW1pY1N5bmNUYWJsZSkoc3luY1RhYmxlKSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN5bmNUYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0dGVyOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXR0ZXIsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIC8vIFRoZXNlIDQgYXJlIG1ldGFkYXRhIGZvcm11bGFzLCBzbyB0aGV5IHVzZSBDb25uZWN0aW9uUmVxdWlyZW1lbnQuUmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgLy8gYnkgZGVmYXVsdCBpZiB5b3UgZG9uJ3Qgc3BlY2lmeSBhIGNvbm5lY3Rpb24gcmVxdWlyZW1lbnQgKGEgbGVnYWN5IGJlaGF2aW9yXG4gICAgICAgICAgICAgICAgICAgIC8vIHRoYXQgaXMgY29uZnVzaW5nIGFuZCBwZXJoYXBzIHVuZGVzaXJhYmxlIG5vdyB0aGF0IHdlIGhhdmUgYmV0dGVyIGJ1aWxkZXJzKS5cbiAgICAgICAgICAgICAgICAgICAgLy8gV2UgZG9uJ3Qga25vdyBpZiB0aGUgbWFrZXIgc2V0IFJlcXVpcmVkIGV4cGxpY2l0bHkgb3IgaWYgd2FzIGp1c3QgdGhlIGRlZmF1bHQsXG4gICAgICAgICAgICAgICAgICAgIC8vIHNvIHdlIGRvbid0IGtub3cgaWYgd2Ugc2hvdWxkIG92ZXJ3cml0ZSB0aGUgY29ubmVjdGlvbiByZXF1aXJlbWVudC4gRm9yIGxhY2tcbiAgICAgICAgICAgICAgICAgICAgLy8gb2YgYSBiZXR0ZXIgb3B0aW9uLCB3ZSdsbCBvdmVycmlkZSBpdCBoZXJlIHJlZ2FyZGxlc3MuIFRoaXMgZW5zdXJlIHRoYXQgdGhlc2VcbiAgICAgICAgICAgICAgICAgICAgLy8gZHluYW1pYyBzeW5jIHRhYmxlIG1ldGFkYXRhIGZvcm11bGFzIGhhdmUgdGhlIHNhbWUgY29ubmV0aW9uIHJlcXVpcmVtZW50IGFzIHRoZVxuICAgICAgICAgICAgICAgICAgICAvLyBzeW5jIHRhYmxlIGl0c2VsZiwgd2hpY2ggc2VlbXMgZGVzaXJhYmxlIGJhc2ljYWxseSAxMDAlIG9mIHRoZSB0aW1lIGFuZCBzaG91bGRcbiAgICAgICAgICAgICAgICAgICAgLy8gYWx3YXlzIHdvcmssIGJ1dCBpdCBkb2VzIGdpdmUgcmlzZSB0byBjb25mdXNpbmcgYmVoYXZpb3IgdGhhdCBjYWxsaW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIHNldERlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQoKSBjYW4gd2lwZSBhd2F5IGFuIGV4cGxpY2l0IGNvbm5lY3Rpb25cbiAgICAgICAgICAgICAgICAgICAgLy8gcmVxdWlyZW1lbnQgb3ZlcnJpZGUgc2V0IG9uIG9uZSBvZiB0aGVzZSA0IG1ldGFkYXRhIGZvcm11bGFzLlxuICAgICAgICAgICAgICAgICAgICBnZXROYW1lOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXROYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXREaXNwbGF5VXJsOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXREaXNwbGF5VXJsLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXRTY2hlbWE6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbGlzdER5bmFtaWNVcmxzOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5saXN0RHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIHNlYXJjaER5bmFtaWNVcmxzOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5zZWFyY2hEeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6ICgwLCBhcGlfNi5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMpKHN5bmNUYWJsZS5uYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3luY1RhYmxlLFxuICAgICAgICAgICAgICAgICAgICBnZXR0ZXI6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldHRlciwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0U2NoZW1hOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXRTY2hlbWEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zOiAoMCwgYXBpXzYubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKShzeW5jVGFibGUubmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbn1cbmV4cG9ydHMuUGFja0RlZmluaXRpb25CdWlsZGVyID0gUGFja0RlZmluaXRpb25CdWlsZGVyO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gdm9pZCAwO1xuY29uc3Qgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi4vc2NoZW1hXCIpO1xuLyoqXG4gKiBBIGhlbHBlciB0byBleHRyYWN0IHByb3BlcnRpZXMgZnJvbUtleXMgZnJvbSBhIHNjaGVtYSBvYmplY3QuIFRoaXMgaXMgbW9zdGx5IHVzZWZ1bFxuICogaW4gcHJvY2Vzc2luZyB0aGUgY29udGV4dC5zeW5jLnNjaGVtYSBpbiBhIHN5bmMgZm9ybXVsYSwgd2hlcmUgdGhlIHNjaGVtYSB3b3VsZCBvbmx5XG4gKiBpbmNsdWRlIGEgc3Vic2V0IG9mIHByb3BlcnRpZXMgd2hpY2ggd2VyZSBtYW51YWxseSBzZWxlY3RlZCBieSB0aGUgUGFjayB1c2VyLlxuICovXG5mdW5jdGlvbiBnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hKHNjaGVtYSkge1xuICAgIC8vIG1ha2UgaXQgZWFzaWVyIGlmIHRoZSBjYWxsZXIgc2ltcGx5IHBhc3NlZCBpbiB0aGUgZnVsbCBzeW5jIHNjaGVtYS5cbiAgICBpZiAoc2NoZW1hLnR5cGUgPT09IHNjaGVtYV8xLlZhbHVlVHlwZS5BcnJheSkge1xuICAgICAgICBzY2hlbWEgPSBzY2hlbWEuaXRlbXM7XG4gICAgfVxuICAgIGlmIChzY2hlbWEudHlwZSAhPT0gc2NoZW1hXzEuVmFsdWVUeXBlLk9iamVjdCkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHJldHVybiBbLi4ubmV3IFNldChPYmplY3QuZW50cmllcyhzY2hlbWEucHJvcGVydGllcykubWFwKChba2V5LCBwcm9wZXJ0eV0pID0+IHByb3BlcnR5LmZyb21LZXkgfHwga2V5KSldO1xufVxuZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gdm9pZCAwO1xuLyoqIENvbnN0YW50cyBmb3Igd29ya2luZyB3aXRoIFNWRyBpbWFnZXMuICovXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLW5hbWVzcGFjZVxudmFyIFN2Z0NvbnN0YW50cztcbihmdW5jdGlvbiAoU3ZnQ29uc3RhbnRzKSB7XG4gICAgLyoqIElEIG9mIHRoZSBub2RlIGluIGEgcmV0dXJuZWQgU1ZHIGZpbGUgdGhhdCBpcyB0YXJnZXRlZCB3aGVuIERhcmsgTW9kZSBpcyBlbmFibGVkIGluIENvZGEuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhcmtNb2RlRnJhZ21lbnRJZCA9ICdEYXJrTW9kZSc7XG4gICAgLyoqIFByZWZpeCB0byB1c2UgZm9yIGJhc2UtNjQgZW5jb2RlZCBTVkdzIHJldHVybmVkIGJ5IGZvcm11bGFzLiAqL1xuICAgIFN2Z0NvbnN0YW50cy5EYXRhVXJsUHJlZml4ID0gJ2RhdGE6aW1hZ2Uvc3ZnK3htbDtiYXNlNjQsJztcbiAgICAvKiogUHJlZml4IHRvIHVzZSBmb3IgYmFzZS02NCBlbmNvZGVkIFNWR3MgKHRoYXQgc3VwcG9ydCBEYXJrIE1vZGUpIHJldHVybmVkIGJ5IGZvcm11bGFzLiAqL1xuICAgIFN2Z0NvbnN0YW50cy5EYXRhVXJsUHJlZml4V2l0aERhcmtNb2RlU3VwcG9ydCA9ICdkYXRhOmltYWdlL3N2Zyt4bWw7c3VwcG9ydHNEYXJrTW9kZT0xO2Jhc2U2NCwnO1xufSkoU3ZnQ29uc3RhbnRzIHx8IChleHBvcnRzLlN2Z0NvbnN0YW50cyA9IFN2Z0NvbnN0YW50cyA9IHt9KSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG4vKipcbiAqIFRoZSBjb3JlIGNvbXBvbmVudHMgb2YgdGhlIFBhY2sgU0RLLiBUaGVzZSBmdW5jdGlvbnMgYW5kIHR5cGVzIGFyZSB1c2VkIHRvXG4gKiBkZWZpbmUgeW91ciBQYWNrLCBpdCdzIGJ1aWxkaW5nIGJsb2NrcywgYW5kIHRoZWlyIGxvZ2ljLlxuICpcbiAqIFRoaXMgbW9kdWxlIGlzIGltcG9ydGVkIHVzaW5nIHRoZSBmb2xsb3dpbmcgY29kZTpcbiAqXG4gKiBgYGB0c1xuICogaW1wb3J0ICogYXMgY29kYSBmcm9tIFwiQGNvZGFocS9wYWNrcy1zZGtcIjtcbiAqIGBgYFxuICpcbiAqIEBtb2R1bGUgY29yZVxuICovXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLm1ha2VPYmplY3RTY2hlbWEgPSBleHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBleHBvcnRzLmdlbmVyYXRlU2NoZW1hID0gZXhwb3J0cy5WYWx1ZVR5cGUgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBleHBvcnRzLkltYWdlQ29ybmVyU3R5bGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLkR1cmF0aW9uVW5pdCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF0dHJpYnV0aW9uTm9kZVR5cGUgPSBleHBvcnRzLmVuc3VyZVVucmVhY2hhYmxlID0gZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZXhwb3J0cy5hc3NlcnRDb25kaXRpb24gPSBleHBvcnRzLlN2Z0NvbnN0YW50cyA9IGV4cG9ydHMuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYSA9IGV4cG9ydHMud2l0aFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy5qb2luVXJsID0gZXhwb3J0cy5nZXRRdWVyeVBhcmFtcyA9IGV4cG9ydHMuc2ltcGxlQXV0b2NvbXBsZXRlID0gZXhwb3J0cy5tYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gZXhwb3J0cy5tYWtlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZSA9IGV4cG9ydHMubWFrZUZvcm11bGEgPSBleHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBleHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSA9IGV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMuVXNlclZpc2libGVFcnJvciA9IGV4cG9ydHMuVHlwZSA9IGV4cG9ydHMuTWlzc2luZ1Njb3Blc0Vycm9yID0gZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBleHBvcnRzLlVwZGF0ZU91dGNvbWUgPSBleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGV4cG9ydHMuT3B0aW9uc1R5cGUgPSBleHBvcnRzLlBhY2tEZWZpbml0aW9uQnVpbGRlciA9IGV4cG9ydHMubmV3UGFjayA9IGV4cG9ydHMuUG9zdFNldHVwVHlwZSA9IGV4cG9ydHMuQXV0aGVudGljYXRpb25UeXBlID0gdm9pZCAwO1xuZXhwb3J0cy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IGV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBleHBvcnRzLndpdGhJZGVudGl0eSA9IGV4cG9ydHMubWFrZVNjaGVtYSA9IGV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSB2b2lkIDA7XG52YXIgdHlwZXNfMSA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQXV0aGVudGljYXRpb25UeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZTsgfSB9KTtcbnZhciB0eXBlc18yID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQb3N0U2V0dXBUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0eXBlc18yLlBvc3RTZXR1cFR5cGU7IH0gfSk7XG52YXIgYnVpbGRlcl8xID0gcmVxdWlyZShcIi4vYnVpbGRlclwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm5ld1BhY2tcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGJ1aWxkZXJfMS5uZXdQYWNrOyB9IH0pO1xudmFyIGJ1aWxkZXJfMiA9IHJlcXVpcmUoXCIuL2J1aWxkZXJcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQYWNrRGVmaW5pdGlvbkJ1aWxkZXJcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGJ1aWxkZXJfMi5QYWNrRGVmaW5pdGlvbkJ1aWxkZXI7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJPcHRpb25zVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzEuT3B0aW9uc1R5cGU7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzIgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJDb25uZWN0aW9uUmVxdWlyZW1lbnRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18yLkNvbm5lY3Rpb25SZXF1aXJlbWVudDsgfSB9KTtcbnZhciBhcGlfMSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlVwZGF0ZU91dGNvbWVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xLlVwZGF0ZU91dGNvbWU7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJOZXR3b3JrQ29ubmVjdGlvblwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzMuTmV0d29ya0Nvbm5lY3Rpb247IH0gfSk7XG52YXIgYXBpX3R5cGVzXzQgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQYXJhbWV0ZXJUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNC5QYXJhbWV0ZXJUeXBlOyB9IH0pO1xudmFyIGFwaV90eXBlc181ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUHJlY2FubmVkRGF0ZVJhbmdlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNS5QcmVjYW5uZWREYXRlUmFuZ2U7IH0gfSk7XG52YXIgYXBpXzIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTdGF0dXNDb2RlRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8yLlN0YXR1c0NvZGVFcnJvcjsgfSB9KTtcbnZhciBhcGlfMyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIk1pc3NpbmdTY29wZXNFcnJvclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzMuTWlzc2luZ1Njb3Blc0Vycm9yOyB9IH0pO1xudmFyIGFwaV90eXBlc182ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzYuVHlwZTsgfSB9KTtcbnZhciBhcGlfNCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlVzZXJWaXNpYmxlRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV80LlVzZXJWaXNpYmxlRXJyb3I7IH0gfSk7XG4vLyBGb3JtdWxhIGRlZmluaXRpb24gaGVscGVyc1xudmFyIGFwaV81ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZU1ldGFkYXRhRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzUubWFrZU1ldGFkYXRhRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfNiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNi5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfNyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VEeW5hbWljU3luY1RhYmxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNy5tYWtlRHluYW1pY1N5bmNUYWJsZTsgfSB9KTtcbnZhciBhcGlfOCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VFbXB0eUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV84Lm1ha2VFbXB0eUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzkgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzkubWFrZUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzEwID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVN5bmNUYWJsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEwLm1ha2VTeW5jVGFibGU7IH0gfSk7XG52YXIgYXBpXzExID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMS5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfMTIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlUGFyYW1ldGVyXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTIubWFrZVBhcmFtZXRlcjsgfSB9KTtcbnZhciBhcGlfMTMgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJhdXRvY29tcGxldGVTZWFyY2hPYmplY3RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0czsgfSB9KTtcbnZhciBhcGlfMTQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTQubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfMTUgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJzaW1wbGVBdXRvY29tcGxldGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xNS5zaW1wbGVBdXRvY29tcGxldGU7IH0gfSk7XG4vLyBVUkwgaGVscGVycy5cbnZhciB1cmxfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZ2V0UXVlcnlQYXJhbXNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHVybF8xLmdldFF1ZXJ5UGFyYW1zOyB9IH0pO1xudmFyIHVybF8yID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJqb2luVXJsXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMi5qb2luOyB9IH0pO1xudmFyIHVybF8zID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJ3aXRoUXVlcnlQYXJhbXNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHVybF8zLndpdGhRdWVyeVBhcmFtczsgfSB9KTtcbi8vIFNjaGVtYSBoZWxwZXJzLlxudmFyIHNjaGVtYV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMS5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hOyB9IH0pO1xuLy8gU1ZHIGNvbnN0YW50cy5cbnZhciBzdmdfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvc3ZnXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU3ZnQ29uc3RhbnRzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzdmdfMS5TdmdDb25zdGFudHM7IH0gfSk7XG4vLyBHZW5lcmFsIFV0aWxpdGllc1xudmFyIGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJhc3NlcnRDb25kaXRpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbjsgfSB9KTtcbnZhciBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZW5zdXJlRXhpc3RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMi5lbnN1cmVFeGlzdHM7IH0gfSk7XG52YXIgZW5zdXJlXzMgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZU5vbkVtcHR5U3RyaW5nXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMy5lbnN1cmVOb25FbXB0eVN0cmluZzsgfSB9KTtcbnZhciBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZW5zdXJlVW5yZWFjaGFibGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV80LmVuc3VyZVVucmVhY2hhYmxlOyB9IH0pO1xudmFyIHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQXR0cmlidXRpb25Ob2RlVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzIuQXR0cmlidXRpb25Ob2RlVHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkN1cnJlbmN5Rm9ybWF0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMy5DdXJyZW5jeUZvcm1hdDsgfSB9KTtcbnZhciBzY2hlbWFfNCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkR1cmF0aW9uVW5pdFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzQuRHVyYXRpb25Vbml0OyB9IH0pO1xudmFyIHNjaGVtYV81ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiRW1haWxEaXNwbGF5VHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzUuRW1haWxEaXNwbGF5VHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkltYWdlQ29ybmVyU3R5bGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV82LkltYWdlQ29ybmVyU3R5bGU7IH0gfSk7XG52YXIgc2NoZW1hXzcgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZVNoYXBlU3R5bGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV83LkltYWdlU2hhcGVTdHlsZTsgfSB9KTtcbnZhciBzY2hlbWFfOCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkltYWdlT3V0bGluZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzguSW1hZ2VPdXRsaW5lOyB9IH0pO1xudmFyIHNjaGVtYV85ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW5kZXhpbmdTdHJhdGVneVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzkuSW5kZXhpbmdTdHJhdGVneTsgfSB9KTtcbnZhciBzY2hlbWFfMTAgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJMaW5rRGlzcGxheVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMC5MaW5rRGlzcGxheVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzExID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMS5Qcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZTsgfSB9KTtcbnZhciBzY2hlbWFfMTIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTY2FsZUljb25TZXRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMi5TY2FsZUljb25TZXQ7IH0gfSk7XG52YXIgc2NoZW1hXzEzID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVmFsdWVIaW50VHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEzLlZhbHVlSGludFR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzE0ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVmFsdWVUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTQuVmFsdWVUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImdlbmVyYXRlU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTUuZ2VuZXJhdGVTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE2ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUF0dHJpYnV0aW9uTm9kZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE2Lm1ha2VBdHRyaWJ1dGlvbk5vZGU7IH0gfSk7XG52YXIgc2NoZW1hXzE3ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZU9iamVjdFNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE3Lm1ha2VPYmplY3RTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE4ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xOC5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMTkgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTkubWFrZVNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMjAgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJ3aXRoSWRlbnRpdHlcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8yMC53aXRoSWRlbnRpdHk7IH0gfSk7XG4vLyBFeHBvcnRzIGZvciBpbnRlcm1lZGlhdGUgZW50aXRpZXMgd2Ugd2FudCBpbmNsdWRlZCBpbiB0aGUgVHlwZURvYyBkb2N1bWVudGF0aW9uXG4vLyBidXQgb3RoZXJ3aXNlIHdvdWxkbid0IGNhcmUgYWJvdXQgaW5jbHVkaW5nIGFzIHRvcC1sZXZlbCBleHBvcnRzIG9mIHRoZSBTREtcbnZhciBhcGlfdHlwZXNfNyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbGlkRmV0Y2hNZXRob2RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNy5WYWxpZEZldGNoTWV0aG9kczsgfSB9KTtcbnZhciB0eXBlc18zID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvblwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbjsgfSB9KTtcbiIsICIvLyBwYWNrLnRzXG5cbmltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5pbXBvcnQgeyBjYWxjdWxhdGVQYXltZW50LCBjYWxjdWxhdGVQcmVzZW50VmFsdWUsIGNhbGN1bGF0ZUZ1dHVyZVZhbHVlLCBjYWxjdWxhdGVQZXJpb2RzLCBjYWxjdWxhdGVSYXRlLCBjdW11bGF0aXZlSW50ZXJlc3QsIGN1bXVsYXRpdmVQcmluY2lwYWwsIGludGVyZXN0UGF5bWVudCwgcHJpbmNpcGFsUGF5bWVudCwgdG90YWxJbnRlcmVzdCwgcHJpbmNpcGFsQmFsYW5jZSwgbnB2LCBpcnIsIHhpcnIsIGRheXNCZXR3ZWVuRGF0ZXMsIGluRGF0ZVJhbmdlLCB0b0Zpc2NhbCwgaW5GaXNjYWwgfSBmcm9tIFwiLi9oZWxwZXJzXCI7XG5pbXBvcnQgeyBmb3JtdWxhSW5wdXRTY2hlbWEsIGZvcm11bGFPdXRwdXRTY2hlbWEgfSBmcm9tIFwiLi9zY2hlbWFcIjtcbmltcG9ydCB7IFN0YXRpc3RpY3NQYXJhbXMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vLyBJbml0aWFsaXplIHRoZSBDb2RhIFBhY2tcbmV4cG9ydCBjb25zdCBwYWNrID0gY29kYS5uZXdQYWNrKCk7XG5cbi8vIENvbmZpZ3VyZSBwYWNrIG1ldGFkYXRhXG5wYWNrLnNldFVzZXJBdXRoZW50aWNhdGlvbih7XG4gIHR5cGU6IGNvZGEuQXV0aGVudGljYXRpb25UeXBlLk5vbmUsXG59KTtcblxuLy8gRGVmaW5lIGZvcm11bGFzXG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUGF5bWVudFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBwZXJpb2RpYyBwYXltZW50IG9uIGEgbG9hbiBvciBhbm51aXR5LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgLy8gT3V0cHV0IHR5cGVcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUHJlc2VudFZhbHVlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIHByZXNlbnQgdmFsdWUgb2YgYW4gYW5udWl0eSBhbmQvb3IgYSBmdXR1cmUgYW1vdW50LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHBheW1lbnQsIGZ1dHVyZVZhbHVlID0gMCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNhbGN1bGF0ZVByZXNlbnRWYWx1ZShyYXRlLCBwZXJpb2RzLCBwYXltZW50LCBmdXR1cmVWYWx1ZSwgcGF5bWVudFRpbWluZyBhcyAnZW5kJyB8ICdiZWdpbm5pbmcnKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkZ1dHVyZVZhbHVlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIGZ1dHVyZSB2YWx1ZSBvZiBhbiBhbm51aXR5IGFuZC9vciBhIGN1cnJlbnQgYW1vdW50LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBjdXJyZW50IGFtb3VudC5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwicGF5bWVudFRpbWluZ1wiLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgYXNzdW1lZCB0aW1pbmcgb2YgcGF5bWVudHMuIFwiZW5kXCIgb3IgXCJiZWdpbm5pbmdcIi4nLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgICAgc3VnZ2VzdGVkVmFsdWU6IFwiZW5kXCIsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtyYXRlLCBwZXJpb2RzLCBwYXltZW50LCBwcmVzZW50VmFsdWUgPSAwLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY2FsY3VsYXRlRnV0dXJlVmFsdWUocmF0ZSwgcGVyaW9kcywgcGF5bWVudCwgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUGVyaW9kc1wiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBudW1iZXIgb2YgcGVyaW9kcyBmb3IgYSBsb2FuIG9yIGFubnVpdHkuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC4gTWF5IGJlIHplcm8gaWYgYSBwYXltZW50IGlzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LiBNYXkgYmUgemVybyBpZiBhIHJhdGUgaXMgcHJvdmlkZWQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGN1cnJlbnQgYW1vdW50LiBNYXkgYmUgemVybyBpZiBhIGZ1dHVyZVZhbHVlIGlzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBheW1lbnQsIHByZXNlbnRWYWx1ZSwgZnV0dXJlVmFsdWUgPSAwLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY2FsY3VsYXRlUGVyaW9kcyhyYXRlLCBwYXltZW50LCBwcmVzZW50VmFsdWUsIGZ1dHVyZVZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUmF0ZVwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBpbnRlcmVzdCByYXRlIG9uIGEgbG9hbiBvciB0aGUgcmF0ZSBvZiByZXR1cm4gb24gYW4gYW5udWl0eS5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGF5bWVudFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHBlcmlvZGljIHBheW1lbnQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGN1cnJlbnQgYW1vdW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlJhdGUgZ3Vlc3MgdG8gaGVscCBjYWxjdWxhdGlvbi5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiAwLjEsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtwZXJpb2RzLCBwYXltZW50LCBwcmVzZW50VmFsdWUsIGZ1dHVyZVZhbHVlID0gMCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCIsIGd1ZXNzID0gMC4xXSwgY29udGV4dCkge1xuICAgIHJldHVybiBjYWxjdWxhdGVSYXRlKHBlcmlvZHMsIHBheW1lbnQsIHByZXNlbnRWYWx1ZSwgZnV0dXJlVmFsdWUsIHBheW1lbnRUaW1pbmcgYXMgJ2VuZCcgfCAnYmVnaW5uaW5nJywgZ3Vlc3MpO1xuICB9LFxufSk7XG5cbi8vIEFtb3J0aXphdGlvbiBGdW5jdGlvbnNcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJDdW11bGF0aXZlSW50ZXJlc3RcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgY3VtdWxhdGl2ZSBpbnRlcmVzdCBwYXltZW50cyBmb3IgYSBnaXZlbiByYW5nZSBvZiBwZXJpb2RzIG9mIGFuIGFtb3J0aXplZCBsb2FuLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJzdGFydFBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGZpcnN0IHBlcmlvZCBvZiB0aGUgcmFuZ2UuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZW5kUGVyaW9kXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbGFzdCBwZXJpb2Qgb2YgdGhlIHJhbmdlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBzdGFydFBlcmlvZCwgZW5kUGVyaW9kLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY3VtdWxhdGl2ZUludGVyZXN0KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgc3RhcnRQZXJpb2QsIGVuZFBlcmlvZCwgcGF5bWVudFRpbWluZyBhcyAnZW5kJyB8ICdiZWdpbm5pbmcnKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkN1bXVsYXRpdmVQcmluY2lwYWxcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgY3VtdWxhdGl2ZSBwcmluY2lwYWwgcGF5bWVudHMgZm9yIGEgZ2l2ZW4gcmFuZ2Ugb2YgcGVyaW9kcyBvZiBhbiBhbW9ydGl6ZWQgbG9hbi5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJyYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcmF0ZSBwZXIgcGVyaW9kLCBleHByZXNzZWQgYXMgYSBkZWNpbWFsLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBlcmlvZHNcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBudW1iZXIgb2YgcGVyaW9kcy5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwcmVzZW50VmFsdWVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwcmluY2lwYWwgYW1vdW50IG9yIHByZXNlbnQgdmFsdWUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwic3RhcnRQZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXJzdCBwZXJpb2Qgb2YgdGhlIHJhbmdlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImVuZFBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGxhc3QgcGVyaW9kIG9mIHRoZSByYW5nZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgc3RhcnRQZXJpb2QsIGVuZFBlcmlvZCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGN1bXVsYXRpdmVQcmluY2lwYWwocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBzdGFydFBlcmlvZCwgZW5kUGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiSW50ZXJlc3RQYXltZW50XCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIGludGVyZXN0IHBvcnRpb24gb2YgYW4gYW1vcnRpemVkIGxvYW4gcGF5bWVudCBmb3IgYSBnaXZlbiBwZXJpb2QuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcHJpbmNpcGFsIGFtb3VudCBvciBwcmVzZW50IHZhbHVlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHBlcmlvZCBmb3Igd2hpY2ggdGhlIGludGVyZXN0IHBheW1lbnQgaXMgdG8gYmUgY2FsY3VsYXRlZC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gaW50ZXJlc3RQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUHJpbmNpcGFsUGF5bWVudFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBwcmluY2lwYWwgcG9ydGlvbiBwYXltZW50IG9mIGFuIGFtb3J0aXplZCBsb2FuIHBheW1lbnQgZm9yIGEgZ2l2ZW4gcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2QgZm9yIHdoaWNoIHRoZSBwcmluY2lwYWwgcGF5bWVudCBpcyB0byBiZSBjYWxjdWxhdGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcgPSBcImVuZFwiXSwgY29udGV4dCkge1xuICAgIHJldHVybiBwcmluY2lwYWxQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiVG90YWxJbnRlcmVzdFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSB0b3RhbCBpbnRlcmVzdCB0aGF0IHdvdWxkIGJlIHBhaWQgb24gYW4gYW1vcnRpemVkIGxvYW4uXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcHJpbmNpcGFsIGFtb3VudCBvciBwcmVzZW50IHZhbHVlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gdG90YWxJbnRlcmVzdChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcgYXMgJ2VuZCcgfCAnYmVnaW5uaW5nJyk7XG4gIH0sXG59KTtcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJQcmluY2lwYWxCYWxhbmNlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIHByaW5jaXBhbCBiYWxhbmNlIG9mIGFuIGFtb3J0aXplZCBsb2FuIGFzIG9mIGEgZ2l2ZW4gcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2QgZm9yIHdoaWNoIHRoZSBwcmluY2lwYWwgYmFsYW5jZSBpcyB0byBiZSBjYWxjdWxhdGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcgPSBcImVuZFwiXSwgY29udGV4dCkge1xuICAgIHJldHVybiBwcmluY2lwYWxCYWxhbmNlKHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbi8vIERpc2NvdW50ZWQgQ2FzaCBGbG93IEFuYWx5c2lzXG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiTlBWXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIG5ldCBwcmVzZW50IHZhbHVlIG9mIGEgc2VyaWVzIG9mIGNhc2ggZmxvd3MuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgaXNBcnJheTogdHJ1ZSxcbiAgICAgIG5hbWU6IFwiYW1vdW50c1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBsaXN0IG9mIGNhc2ggZmxvd3Mgd2l0aCBvbmUgY2FzaCBmbG93IHBlciBwZXJpb2QuIFVzZSBuZWdhdGl2ZSB2YWx1ZXMgZm9yIG91dGZsb3dzIGFuZCBwb3NpdGl2ZSB2YWx1ZXMgZm9yIGluZmxvd3MuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIGFtb3VudHNdLCBjb250ZXh0KSB7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFtb3VudHMpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0Ftb3VudHMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2YgbnVtYmVycy4nKTtcbiAgICB9XG4gICAgcmV0dXJuIG5wdihyYXRlLCBhbW91bnRzKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIklSUlwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBpbnRlcm5hbCByYXRlIG9mIHJldHVybiBmb3IgYSBzZXJpZXMgb2YgY2FzaCBmbG93cy5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgaXNBcnJheTogdHJ1ZSxcbiAgICAgIG5hbWU6IFwiYW1vdW50c1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBsaXN0IG9mIGNhc2ggZmxvd3Mgd2l0aCBvbmUgY2FzaCBmbG93IHBlciBwZXJpb2QuIFVzZSBuZWdhdGl2ZSB2YWx1ZXMgZm9yIG91dGZsb3dzIGFuZCBwb3NpdGl2ZSB2YWx1ZXMgZm9yIGluZmxvd3MuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIklSUiBndWVzcyB0byBoZWxwIGNhbGN1bGF0aW9uLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgICAgc3VnZ2VzdGVkVmFsdWU6IDAuMSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW2Ftb3VudHMsIGd1ZXNzXSwgY29udGV4dCkge1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhbW91bnRzKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdBbW91bnRzIG11c3QgYmUgYSBkZWZpbmVkIGFycmF5IG9mIG51bWJlcnMuJyk7XG4gICAgfVxuICAgIHJldHVybiBpcnIoYW1vdW50cyBhcyBudW1iZXJbXSwgZ3Vlc3MpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiWElSUlwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBleHRlbmRlZCBpbnRlcm5hbCByYXRlIG9mIHJldHVybiBmb3IgYSBzZXJpZXMgb2YgZGF0ZXMgYW5kIGNhc2ggZmxvd3MuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIGlzQXJyYXk6IHRydWUsXG4gICAgICBuYW1lOiBcImRhdGVzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGxpc3Qgb2YgZGF0ZXMgdGhhdCBjb3JyZXNwb25kcyB0byB0aGUgbGlzdCBvZiBhbW91bnRzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBpc0FycmF5OiB0cnVlLFxuICAgICAgbmFtZTogXCJhbW91bnRzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGxpc3Qgb2YgY2FzaCBmbG93IGFtb3VudHMgdGhhdCBjb3JyZXNwb25kcyB0byB0aGUgZGF0ZXMgcHJvdmlkZWQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlhJUlIgZ3Vlc3MgdG8gaGVscCBjYWxjdWxhdGlvbi5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiAwLjEsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlcywgYW1vdW50cywgZ3Vlc3NdLCBjb250ZXh0KSB7XG4gICAgaWYgKCFkYXRlcyB8fCAhQXJyYXkuaXNBcnJheShkYXRlcykpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignRGF0ZXMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2Ygc3RyaW5ncy4nKTtcbiAgICB9XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFtb3VudHMpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0Ftb3VudHMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2YgbnVtYmVycy4nKTtcbiAgICB9XG4gICAgY29uc3QgcGFyc2VkRGF0ZXMgPSAoZGF0ZXMgYXMgc3RyaW5nW10pLm1hcCgoZDogc3RyaW5nKSA9PiBuZXcgRGF0ZShkKSk7XG4gICAgcmV0dXJuIHhpcnIocGFyc2VkRGF0ZXMsIGFtb3VudHMgYXMgbnVtYmVyW10sIGd1ZXNzKTtcbiAgfSxcbn0pO1xuXG4vLyBEYXRlIEZ1bmN0aW9uc1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkRheXNCZXR3ZWVuRGF0ZXNcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgbnVtYmVyIG9mIGRheXMgYmV0d2VlbiB0d28gZGF0ZXMuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwic3RhcnREYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgZmlyc3QgZGF0ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJlbmREYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgc2Vjb25kIGRhdGUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3N0YXJ0RGF0ZSwgZW5kRGF0ZV06IFtzdHJpbmcsIHN0cmluZ10sIGNvbnRleHQpOiBQcm9taXNlPG51bWJlcj4ge1xuICAgIHJldHVybiBkYXlzQmV0d2VlbkRhdGVzKG5ldyBEYXRlKHN0YXJ0RGF0ZSksIG5ldyBEYXRlKGVuZERhdGUpKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkluRGF0ZVJhbmdlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNoZWNrcyBpZiBhIGdpdmVuIGRhdGUgaXMgd2l0aGluIGEgcmFuZ2Ugb2YgZGF0ZXMuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwidGVzdERhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBkYXRlIHRvIHRlc3QuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwiZmlyc3REYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgZmlyc3QgZGF0ZSBpbiB0aGUgcmFuZ2UuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwic2Vjb25kRGF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHNlY29uZCBkYXRlIGluIHRoZSByYW5nZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5Cb29sZWFuLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3Rlc3REYXRlLCBmaXJzdERhdGUsIHNlY29uZERhdGVdOiBbc3RyaW5nLCBzdHJpbmcsIHN0cmluZ10sIGNvbnRleHQpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICByZXR1cm4gaW5EYXRlUmFuZ2UobmV3IERhdGUodGVzdERhdGUpLCBuZXcgRGF0ZShmaXJzdERhdGUpLCBuZXcgRGF0ZShzZWNvbmREYXRlKSk7XG4gIH0sXG59KTtcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJUb0Zpc2NhbFwiLFxuICBkZXNjcmlwdGlvbjogXCJSZXR1cm5zIGEgZmlzY2FsIGRhdGUgKGFzIHRleHQpIGdpdmVuIGEgY2FsZW5kYXIgZGF0ZS5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJkYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGNhbGVuZGFyIGRhdGUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwiZmlyc3RNb250aFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGZpcnN0IG1vbnRoIG9mIHRoZSBmaXNjYWwgeWVhciwgc3VjaCBhcyAnTWFyJywgJ01heScsIG9yICdPY3QnLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInR5cGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB0eXBlIG9mIHBlcmlvZCB0byByZXR1cm4uXCIsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJmdWxsXCIsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIHsgdGV4dDogXCJGdWxsIERhdGVcIiwgdmFsdWU6IFwiZnVsbFwiIH0sXG4gICAgICAgIHsgdGV4dDogXCJZZWFyXCIsIHZhbHVlOiBcInllYXJcIiB9LFxuICAgICAgICB7IHRleHQ6IFwiUXVhcnRlclwiLCB2YWx1ZTogXCJxdWFydGVyXCIgfSxcbiAgICAgICAgeyB0ZXh0OiBcIk1vbnRoXCIsIHZhbHVlOiBcIm1vbnRoXCIgfSxcbiAgICAgIF0sXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlLCBmaXJzdE1vbnRoLCB0eXBlID0gXCJmdWxsXCJdOiBbc3RyaW5nLCBzdHJpbmcsICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCddLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIHRvRmlzY2FsKG5ldyBEYXRlKGRhdGUpLCBmaXJzdE1vbnRoLCB0eXBlIGFzICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCcpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiSW5GaXNjYWxcIixcbiAgZGVzY3JpcHRpb246IFwiQ2hlY2tzIGlmIGEgZ2l2ZW4gZGF0ZSBpcyB3aXRoaW4gYSBmaXNjYWwgcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcImRhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkEgY2FsZW5kYXIgZGF0ZSB0byB0ZXN0LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcImZpcnN0TW9udGhcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXJzdCBtb250aCBvZiB0aGUgZmlzY2FsIHllYXIsIHN1Y2ggYXMgJ01hcicsICdNYXknLCBvciAnT2N0Jy5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJmaXNjYWxQZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXNjYWwgcGVyaW9kIHRvIHRlc3QgZGF0ZSBhZ2FpbnN0LCBlLmcuLCAnMTk4NCcgZm9yIHllYXIsICdRMiAxOTg0JyBmb3IgcXVhcnRlciwgb3IgJzA1IDE5ODQnIGZvciBtb250aC5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuQm9vbGVhbixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlLCBmaXJzdE1vbnRoLCBmaXNjYWxQZXJpb2QgPSBcIlwiXTogW3N0cmluZywgc3RyaW5nLCBzdHJpbmddLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGluRmlzY2FsKG5ldyBEYXRlKGRhdGUpLCBmaXJzdE1vbnRoLCBmaXNjYWxQZXJpb2QpO1xuICB9LFxufSk7XG4iLCAiLy8gaGVscGVycy50c1xuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUGF5bWVudChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGlmIChyYXRlID09PSAwKSByZXR1cm4gLXByZXNlbnRWYWx1ZSAvIHBlcmlvZHM7XG4gIGNvbnN0IGZhY3RvciA9IHBheW1lbnRUaW1pbmcgPT09ICdiZWdpbm5pbmcnID8gMSArIHJhdGUgOiAxO1xuICByZXR1cm4gLShyYXRlICogcHJlc2VudFZhbHVlICogZmFjdG9yKSAvICgxIC0gTWF0aC5wb3coMSArIHJhdGUsIC1wZXJpb2RzKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVQcmVzZW50VmFsdWUoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIGZ1dHVyZVZhbHVlOiBudW1iZXIgPSAwLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGNvbnN0IHB2UGF5bWVudHMgPSBwYXltZW50VGltaW5nID09PSAnYmVnaW5uaW5nJ1xuICAgID8gcGF5bWVudCAqICgxICsgcmF0ZSkgKiAoMSAtIE1hdGgucG93KDEgKyByYXRlLCAtcGVyaW9kcykpIC8gcmF0ZVxuICAgIDogcGF5bWVudCAqICgxIC0gTWF0aC5wb3coMSArIHJhdGUsIC1wZXJpb2RzKSkgLyByYXRlO1xuICBjb25zdCBwdkZ1dHVyZSA9IGZ1dHVyZVZhbHVlIC8gTWF0aC5wb3coMSArIHJhdGUsIHBlcmlvZHMpO1xuICByZXR1cm4gcHZQYXltZW50cyArIHB2RnV0dXJlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlRnV0dXJlVmFsdWUoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyID0gMCxcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBjb25zdCBmdlBheW1lbnRzID0gcGF5bWVudFRpbWluZyA9PT0gJ2JlZ2lubmluZydcbiAgICA/IHBheW1lbnQgKiAoTWF0aC5wb3coMSArIHJhdGUsIHBlcmlvZHMpIC0gMSkgLyByYXRlICogKDEgKyByYXRlKVxuICAgIDogcGF5bWVudCAqIChNYXRoLnBvdygxICsgcmF0ZSwgcGVyaW9kcykgLSAxKSAvIHJhdGU7XG4gIGNvbnN0IGZ2UHJlc2VudCA9IHByZXNlbnRWYWx1ZSAqIE1hdGgucG93KDEgKyByYXRlLCBwZXJpb2RzKTtcbiAgcmV0dXJuIGZ2UGF5bWVudHMgKyBmdlByZXNlbnQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVQZXJpb2RzKFxuICByYXRlOiBudW1iZXIsXG4gIHBheW1lbnQ6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIGZ1dHVyZVZhbHVlOiBudW1iZXIgPSAwLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGNvbnN0IGRlbm9taW5hdG9yID0gcGF5bWVudCArIHJhdGUgKiBwcmVzZW50VmFsdWUgKiAocGF5bWVudFRpbWluZyA9PT0gJ2JlZ2lubmluZycgPyAoMSArIHJhdGUpIDogMSk7XG4gIGlmIChkZW5vbWluYXRvciA9PT0gMCkgdGhyb3cgbmV3IEVycm9yKCdEZW5vbWluYXRvciBjYW5ub3QgYmUgemVybycpO1xuICByZXR1cm4gTWF0aC5sb2coKHBheW1lbnQgKyByYXRlICogZnV0dXJlVmFsdWUpIC8gZGVub21pbmF0b3IpIC8gTWF0aC5sb2coMSArIHJhdGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUmF0ZShcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBmdXR1cmVWYWx1ZTogbnVtYmVyID0gMCxcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnLFxuICBndWVzczogbnVtYmVyID0gMC4xXG4pOiBudW1iZXIge1xuICBjb25zdCBtYXhJdGVyYXRpb25zID0gMTAwMDtcbiAgY29uc3QgdG9sZXJhbmNlID0gMWUtNztcbiAgbGV0IHJhdGUgPSBndWVzcztcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IG1heEl0ZXJhdGlvbnM7IGkrKykge1xuICAgIGNvbnN0IGYgPSBjYWxjdWxhdGVQcmVzZW50VmFsdWUocmF0ZSwgcGVyaW9kcywgcGF5bWVudCwgZnV0dXJlVmFsdWUsIHBheW1lbnRUaW1pbmcpIC0gcHJlc2VudFZhbHVlO1xuICAgIGNvbnN0IGRlbHRhID0gMWUtODtcbiAgICBjb25zdCBmMSA9IGNhbGN1bGF0ZVByZXNlbnRWYWx1ZShyYXRlICsgZGVsdGEsIHBlcmlvZHMsIHBheW1lbnQsIGZ1dHVyZVZhbHVlLCBwYXltZW50VGltaW5nKSAtIHByZXNlbnRWYWx1ZTtcbiAgICBjb25zdCBkZXJpdmF0aXZlID0gKGYxIC0gZikgLyBkZWx0YTtcbiAgICBjb25zdCBuZXdSYXRlID0gcmF0ZSAtIGYgLyBkZXJpdmF0aXZlO1xuICAgIGlmIChNYXRoLmFicyhuZXdSYXRlIC0gcmF0ZSkgPCB0b2xlcmFuY2UpIHtcbiAgICAgIHJldHVybiBuZXdSYXRlO1xuICAgIH1cbiAgICByYXRlID0gbmV3UmF0ZTtcbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ1JhdGUgY2FsY3VsYXRpb24gZGlkIG5vdCBjb252ZXJnZScpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VtdWxhdGl2ZUludGVyZXN0KFxuICByYXRlOiBudW1iZXIsXG4gIHBlcmlvZHM6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIHN0YXJ0UGVyaW9kOiBudW1iZXIsXG4gIGVuZFBlcmlvZDogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGxldCB0b3RhbEludGVyZXN0ID0gMDtcbiAgbGV0IGJhbGFuY2UgPSBwcmVzZW50VmFsdWU7XG5cbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gZW5kUGVyaW9kOyBwKyspIHtcbiAgICBjb25zdCBpbnRlcmVzdCA9IGJhbGFuY2UgKiByYXRlO1xuICAgIGlmIChwID49IHN0YXJ0UGVyaW9kKSB7XG4gICAgICB0b3RhbEludGVyZXN0ICs9IGludGVyZXN0O1xuICAgIH1cbiAgICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICAgIGJhbGFuY2UgPSBiYWxhbmNlICsgaW50ZXJlc3QgKyBwYXltZW50O1xuICB9XG4gIHJldHVybiB0b3RhbEludGVyZXN0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VtdWxhdGl2ZVByaW5jaXBhbChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBzdGFydFBlcmlvZDogbnVtYmVyLFxuICBlbmRQZXJpb2Q6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgdG90YWxQcmluY2lwYWwgPSAwO1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcblxuICBmb3IgKGxldCBwID0gMTsgcCA8PSBlbmRQZXJpb2Q7IHArKykge1xuICAgIGNvbnN0IGludGVyZXN0ID0gYmFsYW5jZSAqIHJhdGU7XG4gICAgY29uc3QgcGF5bWVudCA9IGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nKTtcbiAgICBjb25zdCBwcmluY2lwYWwgPSAtcGF5bWVudCAtIGludGVyZXN0O1xuICAgIGlmIChwID49IHN0YXJ0UGVyaW9kKSB7XG4gICAgICB0b3RhbFByaW5jaXBhbCArPSBwcmluY2lwYWw7XG4gICAgfVxuICAgIGJhbGFuY2UgPSBiYWxhbmNlICsgaW50ZXJlc3QgKyBwYXltZW50O1xuICB9XG4gIHJldHVybiB0b3RhbFByaW5jaXBhbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGludGVyZXN0UGF5bWVudChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBwZXJpb2Q6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gcGVyaW9kOyBwKyspIHtcbiAgICBjb25zdCBpbnRlcmVzdCA9IGJhbGFuY2UgKiByYXRlO1xuICAgIGNvbnN0IHBheW1lbnQgPSBjYWxjdWxhdGVQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGF5bWVudFRpbWluZyk7XG4gICAgYmFsYW5jZSA9IGJhbGFuY2UgKyBpbnRlcmVzdCArIHBheW1lbnQ7XG4gICAgaWYgKHAgPT09IHBlcmlvZCkge1xuICAgICAgcmV0dXJuIGludGVyZXN0O1xuICAgIH1cbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ1BlcmlvZCBvdXQgb2YgcmFuZ2UnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHByaW5jaXBhbFBheW1lbnQoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwcmVzZW50VmFsdWU6IG51bWJlcixcbiAgcGVyaW9kOiBudW1iZXIsXG4gIHBheW1lbnRUaW1pbmc6ICdlbmQnIHwgJ2JlZ2lubmluZycgPSAnZW5kJ1xuKTogbnVtYmVyIHtcbiAgY29uc3QgaW50ZXJlc3QgPSBpbnRlcmVzdFBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcpO1xuICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICByZXR1cm4gLXBheW1lbnQgLSBpbnRlcmVzdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvdGFsSW50ZXJlc3QoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwcmVzZW50VmFsdWU6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgdG90YWwgPSAwO1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcbiAgY29uc3QgcGF5bWVudCA9IGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nKTtcbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gcGVyaW9kczsgcCsrKSB7XG4gICAgY29uc3QgaW50ZXJlc3QgPSBiYWxhbmNlICogcmF0ZTtcbiAgICB0b3RhbCArPSBpbnRlcmVzdDtcbiAgICBiYWxhbmNlID0gYmFsYW5jZSArIGludGVyZXN0ICsgcGF5bWVudDtcbiAgfVxuICByZXR1cm4gdG90YWw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcmluY2lwYWxCYWxhbmNlKFxuICByYXRlOiBudW1iZXIsXG4gIHBlcmlvZHM6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIHBlcmlvZDogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGxldCBiYWxhbmNlID0gcHJlc2VudFZhbHVlO1xuICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICBmb3IgKGxldCBwID0gMTsgcCA8PSBwZXJpb2Q7IHArKykge1xuICAgIGNvbnN0IGludGVyZXN0ID0gYmFsYW5jZSAqIHJhdGU7XG4gICAgYmFsYW5jZSA9IGJhbGFuY2UgKyBpbnRlcmVzdCArIHBheW1lbnQ7XG4gIH1cbiAgcmV0dXJuIGJhbGFuY2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBucHYocmF0ZTogbnVtYmVyLCBhbW91bnRzOiBudW1iZXJbXSk6IG51bWJlciB7XG4gIHJldHVybiBhbW91bnRzLnJlZHVjZSgoYWNjLCBjdXJyLCBpZHgpID0+IGFjYyArIGN1cnIgLyBNYXRoLnBvdygxICsgcmF0ZSwgaWR4ICsgMSksIDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXJyKGFtb3VudHM6IG51bWJlcltdLCBndWVzczogbnVtYmVyID0gMC4xKTogbnVtYmVyIHtcbiAgY29uc3QgbWF4SXRlcmF0aW9ucyA9IDEwMDA7XG4gIGNvbnN0IHRvbGVyYW5jZSA9IDFlLTc7XG4gIGxldCByYXRlID0gZ3Vlc3M7XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBtYXhJdGVyYXRpb25zOyBpKyspIHtcbiAgICBsZXQgbnB2VmFsdWUgPSAwO1xuICAgIGxldCBkZXJpdmF0aXZlID0gMDtcbiAgICBmb3IgKGxldCB0ID0gMDsgdCA8IGFtb3VudHMubGVuZ3RoOyB0KyspIHtcbiAgICAgIG5wdlZhbHVlICs9IGFtb3VudHNbdF0gLyBNYXRoLnBvdygxICsgcmF0ZSwgdCArIDEpO1xuICAgICAgZGVyaXZhdGl2ZSAtPSAodCArIDEpICogYW1vdW50c1t0XSAvIE1hdGgucG93KDEgKyByYXRlLCB0ICsgMik7XG4gICAgfVxuICAgIGNvbnN0IG5ld1JhdGUgPSByYXRlIC0gbnB2VmFsdWUgLyBkZXJpdmF0aXZlO1xuICAgIGlmIChNYXRoLmFicyhuZXdSYXRlIC0gcmF0ZSkgPCB0b2xlcmFuY2UpIHtcbiAgICAgIHJldHVybiBuZXdSYXRlO1xuICAgIH1cbiAgICByYXRlID0gbmV3UmF0ZTtcbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ0lSUiBjYWxjdWxhdGlvbiBkaWQgbm90IGNvbnZlcmdlJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB4aXJyKGRhdGVzOiBEYXRlW10sIGFtb3VudHM6IG51bWJlcltdLCBndWVzczogbnVtYmVyID0gMC4xKTogbnVtYmVyIHtcbiAgaWYgKGRhdGVzLmxlbmd0aCAhPT0gYW1vdW50cy5sZW5ndGgpIHRocm93IG5ldyBFcnJvcignRGF0ZXMgYW5kIGFtb3VudHMgbXVzdCBoYXZlIHRoZSBzYW1lIGxlbmd0aCcpO1xuICBjb25zdCBtYXhJdGVyYXRpb25zID0gMTAwMDtcbiAgY29uc3QgdG9sZXJhbmNlID0gMWUtNztcbiAgbGV0IHJhdGUgPSBndWVzcztcblxuICBjb25zdCBkYXlzQmV0d2VlbiA9IChzdGFydDogRGF0ZSwgZW5kOiBEYXRlKSA9PiAoZW5kLmdldFRpbWUoKSAtIHN0YXJ0LmdldFRpbWUoKSkgLyAoMTAwMCAqIDYwICogNjAgKiAyNCk7XG5cbiAgY29uc3QgbnB2RnVuYyA9IChyOiBudW1iZXIpID0+IHtcbiAgICByZXR1cm4gYW1vdW50cy5yZWR1Y2UoKGFjYywgY3VyciwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBkYXlzID0gZGF5c0JldHdlZW4oZGF0ZXNbMF0sIGRhdGVzW2lkeF0pO1xuICAgICAgcmV0dXJuIGFjYyArIGN1cnIgLyBNYXRoLnBvdygxICsgciwgZGF5cyAvIDM2NSk7XG4gICAgfSwgMCk7XG4gIH07XG5cbiAgY29uc3QgZGVyaXZhdGl2ZUZ1bmMgPSAocjogbnVtYmVyKSA9PiB7XG4gICAgcmV0dXJuIGFtb3VudHMucmVkdWNlKChhY2MsIGN1cnIsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgZGF5cyA9IGRheXNCZXR3ZWVuKGRhdGVzWzBdLCBkYXRlc1tpZHhdKTtcbiAgICAgIHJldHVybiBhY2MgLSAoZGF5cyAvIDM2NSkgKiBjdXJyIC8gTWF0aC5wb3coMSArIHIsIGRheXMgLyAzNjUgKyAxKTtcbiAgICB9LCAwKTtcbiAgfTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IG1heEl0ZXJhdGlvbnM7IGkrKykge1xuICAgIGNvbnN0IG5wdlZhbHVlID0gbnB2RnVuYyhyYXRlKTtcbiAgICBjb25zdCBkZXJpdmF0aXZlID0gZGVyaXZhdGl2ZUZ1bmMocmF0ZSk7XG4gICAgY29uc3QgbmV3UmF0ZSA9IHJhdGUgLSBucHZWYWx1ZSAvIGRlcml2YXRpdmU7XG4gICAgaWYgKE1hdGguYWJzKG5ld1JhdGUgLSByYXRlKSA8IHRvbGVyYW5jZSkge1xuICAgICAgcmV0dXJuIG5ld1JhdGU7XG4gICAgfVxuICAgIHJhdGUgPSBuZXdSYXRlO1xuICB9XG4gIHRocm93IG5ldyBFcnJvcignWElSUiBjYWxjdWxhdGlvbiBkaWQgbm90IGNvbnZlcmdlJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkYXlzQmV0d2VlbkRhdGVzKHN0YXJ0RGF0ZTogRGF0ZSwgZW5kRGF0ZTogRGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IG1zSW5EYXkgPSAxMDAwICogNjAgKiA2MCAqIDI0O1xuICByZXR1cm4gTWF0aC5mbG9vcigoZW5kRGF0ZS5nZXRUaW1lKCkgLSBzdGFydERhdGUuZ2V0VGltZSgpKSAvIG1zSW5EYXkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5EYXRlUmFuZ2UodGVzdERhdGU6IERhdGUsIGZpcnN0RGF0ZTogRGF0ZSwgc2Vjb25kRGF0ZTogRGF0ZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gdGVzdERhdGUgPj0gZmlyc3REYXRlICYmIHRlc3REYXRlIDw9IHNlY29uZERhdGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b0Zpc2NhbChkYXRlOiBEYXRlLCBmaXJzdE1vbnRoOiBzdHJpbmcsIHR5cGU6ICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCcgPSAnZnVsbCcpOiBzdHJpbmcge1xuICBjb25zdCBtb250aE1hcDogeyBba2V5OiBzdHJpbmddOiBudW1iZXIgfSA9IHtcbiAgICBKYW46IDAsIEZlYjogMSwgTWFyOiAyLCBBcHI6IDMsXG4gICAgTWF5OiA0LCBKdW46IDUsIEp1bDogNiwgQXVnOiA3LFxuICAgIFNlcDogOCwgT2N0OiA5LCBOb3Y6IDEwLCBEZWM6IDExLFxuICB9O1xuICBjb25zdCBmaXJzdE1vbnRoSW5kZXggPSBtb250aE1hcFtmaXJzdE1vbnRoXTtcbiAgaWYgKGZpcnN0TW9udGhJbmRleCA9PT0gdW5kZWZpbmVkKSB0aHJvdyBuZXcgRXJyb3IoJ0ludmFsaWQgZmlyc3QgbW9udGgnKTtcbiAgbGV0IGZpc2NhbFllYXIgPSBkYXRlLmdldEZ1bGxZZWFyKCk7XG4gIGlmIChkYXRlLmdldE1vbnRoKCkgPCBmaXJzdE1vbnRoSW5kZXgpIGZpc2NhbFllYXIgLT0gMTtcbiAgbGV0IGZpc2NhbFBlcmlvZCA9ICcnO1xuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlICd5ZWFyJzpcbiAgICAgIGZpc2NhbFBlcmlvZCA9IGAke2Zpc2NhbFllYXJ9YDtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3F1YXJ0ZXInOlxuICAgICAgY29uc3QgZmlzY2FsUXVhcnRlciA9IE1hdGguZmxvb3IoKGRhdGUuZ2V0TW9udGgoKSAtIGZpcnN0TW9udGhJbmRleCArIDEyKSAlIDEyIC8gMykgKyAxO1xuICAgICAgZmlzY2FsUGVyaW9kID0gYFEke2Zpc2NhbFF1YXJ0ZXJ9ICR7ZmlzY2FsWWVhcn1gO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnbW9udGgnOlxuICAgICAgY29uc3QgZmlzY2FsTW9udGggPSAoZGF0ZS5nZXRNb250aCgpIC0gZmlyc3RNb250aEluZGV4ICsgMTIpICUgMTIgKyAxO1xuICAgICAgZmlzY2FsUGVyaW9kID0gYCR7ZmlzY2FsTW9udGgudG9TdHJpbmcoKS5wYWRTdGFydCgyLCAnMCcpfSAke2Zpc2NhbFllYXJ9YDtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2Z1bGwnOlxuICAgIGRlZmF1bHQ6XG4gICAgICBmaXNjYWxQZXJpb2QgPSBgJHtkYXRlLnRvSVNPU3RyaW5nKCkuc3BsaXQoJ1QnKVswXX1gO1xuICB9XG4gIHJldHVybiBmaXNjYWxQZXJpb2Q7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbkZpc2NhbChkYXRlOiBEYXRlLCBmaXJzdE1vbnRoOiBzdHJpbmcsIGZpc2NhbFBlcmlvZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIC8vIFNpbXBsZSBleGFtcGxlIGFzc3VtaW5nIGZpc2NhbFBlcmlvZCBpcyB5ZWFyLCBxdWFydGVyLCBvciBtb250aFxuICBjb25zdCBmaXNjYWwgPSB0b0Zpc2NhbChkYXRlLCBmaXJzdE1vbnRoKTtcbiAgcmV0dXJuIGZpc2NhbCA9PT0gZmlzY2FsUGVyaW9kO1xufSJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQSwwREFBQUEsVUFBQUMsU0FBQTtBQUFBO0FBa0VBLFFBQUlDLG1CQUFrQixnQ0FBUyxNQUFNO0FBQ3BDLFVBQUksUUFBUSxRQUFXO0FBQ3RCLGdCQUFPLG9CQUFJLEtBQUssR0FBRSxRQUFRO0FBQUEsTUFDM0I7QUFHQSxXQUFLLElBQUk7QUFDVCxXQUFLLElBQUk7QUFDVCxXQUFLLFdBQVc7QUFDaEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUVsQixXQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssQ0FBQztBQUMxQixXQUFLLE1BQUksS0FBSyxJQUFFO0FBRWhCLFVBQUksS0FBSyxlQUFlLE9BQU87QUFDOUIsYUFBSyxjQUFjLE1BQU0sS0FBSyxNQUFNO0FBQUEsTUFDckMsT0FDSztBQUNKLGFBQUssVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxJQUNELEdBckJzQjtBQXlCdEIsSUFBQUEsaUJBQWdCLFVBQVUsWUFBWSxTQUFTLEdBQUc7QUFDakQsV0FBSyxHQUFHLENBQUMsSUFBSSxNQUFNO0FBQ25CLFdBQUssS0FBSyxNQUFJLEdBQUcsS0FBSyxNQUFJLEtBQUssR0FBRyxLQUFLLE9BQU87QUFDN0MsWUFBSSxJQUFJLEtBQUssR0FBRyxLQUFLLE1BQUksQ0FBQyxJQUFLLEtBQUssR0FBRyxLQUFLLE1BQUksQ0FBQyxNQUFNO0FBQ3ZELGFBQUssR0FBRyxLQUFLLEdBQUcsT0FBUyxJQUFJLGdCQUFnQixNQUFNLGNBQWUsT0FBTyxJQUFJLFNBQWMsYUFDekYsS0FBSztBQUtQLGFBQUssR0FBRyxLQUFLLEdBQUcsT0FBTztBQUFBLE1BRXhCO0FBQUEsSUFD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QyxFQUFFLE1BQU0sU0FBUyxPQUFPLFFBQVE7QUFBQSxNQUNsQztBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0g7QUFBQSxFQUNBLFlBQWlCLGVBQVU7QUFBQSxFQUMzQixTQUFTLGVBQWdCLENBQUMsTUFBTSxZQUFZLE9BQU8sTUFBTSxHQUE0RCxTQUFTO0FBQzVILFdBQU8sU0FBUyxJQUFJLEtBQUssSUFBSSxHQUFHLFlBQVksSUFBNkM7QUFBQSxFQUMzRjtBQUNGLENBQUM7QUFFRCxLQUFLLFdBQVc7QUFBQSxFQUNkLE1BQU07QUFBQSxFQUNOLGFBQWE7QUFBQSxFQUNiLFlBQVk7QUFBQSxJQUNMLG1CQUFjO0FBQUEsTUFDakIsTUFBVyxtQkFBYztBQUFBLE1BQ3pCLE1BQU07QUFBQSxNQUNOLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaLENBQUM7QUFBQSxJQUNJLG1CQUFjO0FBQUEsTUFDakIsTUFBVyxtQkFBYztBQUFBLE1BQ3pCLE1BQU07QUFBQSxNQUNOLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaLENBQUM7QUFBQSxJQUNJLG1CQUFjO0FBQUEsTUFDakIsTUFBVyxtQkFBYztBQUFBLE1BQ3pCLE1BQU07QUFBQSxNQUNOLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaLENBQUM7QUFBQSxFQUNIO0FBQUEsRUFDQSxZQUFpQixlQUFVO0FBQUEsRUFDM0IsU0FBUyxlQUFnQixDQUFDLE1BQU0sWUFBWSxlQUFlLEVBQUUsR0FBNkIsU0FBUztBQUNqRyxXQUFPLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxZQUFZLFlBQVk7QUFBQSxFQUMxRDtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbImV4cG9ydHMiLCAibW9kdWxlIiwgIk1lcnNlbm5lVHdpc3RlciIsICJleHBvcnRzIiwgIlBhY2tDYXRlZ29yeSIsICJBdXRoZW50aWNhdGlvblR5cGUiLCAiUG9zdFNldHVwVHlwZSIsICJUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiIsICJSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMiLCAiRmVhdHVyZVNldCIsICJRdW90YUxpbWl0VHlwZSIsICJTeW5jSW50ZXJ2YWwiLCAiSHR0cFN0YXR1c0NvZGUiLCAiZXhwb3J0cyIsICJUeXBlIiwgIlBhcmFtZXRlclR5cGUiLCAiQ29ubmVjdGlvblJlcXVpcmVtZW50IiwgIk5ldHdvcmtDb25uZWN0aW9uIiwgIlBlcm1pc3Npb25TeW5jTW9kZSIsICJJbnZvY2F0aW9uRXJyb3JUeXBlIiwgIkludm9jYXRpb25Tb3VyY2UiLCAiUHJlY2FubmVkRGF0ZVJhbmdlIiwgIk9wdGlvbnNUeXBlIiwgIlRhYmxlUm9sZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIlZhbHVlVHlwZSIsICJWYWx1ZUhpbnRUeXBlIiwgIkN1cnJlbmN5Rm9ybWF0IiwgIlNjYWxlSWNvblNldCIsICJFbWFpbERpc3BsYXlUeXBlIiwgIkxpbmtEaXNwbGF5VHlwZSIsICJJbWFnZU91dGxpbmUiLCAiSW1hZ2VDb3JuZXJTdHlsZSIsICJJbWFnZVNoYXBlU3R5bGUiLCAiRHVyYXRpb25Vbml0IiwgIkluZGV4aW5nU3RyYXRlZ3kiLCAiUHJpbmNpcGFsVHlwZSIsICJQZXJtaXNzaW9uVHlwZSIsICJBdHRyaWJ1dGlvbk5vZGVUeXBlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNsb25lIiwgInBhcmVudCIsICJkZXB0aCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJjb25jYXR0eSIsICJzbGljeSIsICJFbXB0eSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJ1bmRlZmluZWQiLCAiZG9FdmFsIiwgInN0cmluZ1RvUGF0aCIsICJnZXRCYXNlSW50cmluc2ljIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImhhc1Byb3BlcnR5RGVzY3JpcHRvcnMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiYXBwbHlCaW5kIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNvbXBhY3RRdWV1ZSIsICJhcnJheVRvT2JqZWN0IiwgIm1lcmdlIiwgImVuY29kZSIsICJjb21wYWN0IiwgImlzUmVnRXhwIiwgImlzQnVmZmVyIiwgImNvbWJpbmUiLCAibWF5YmVNYXAiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiaXNOb25OdWxsaXNoUHJpbWl0aXZlIiwgInN0cmluZ2lmeSIsICJ2YWx1ZSIsICJub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIm5vcm1hbGl6ZVBhcnNlT3B0aW9ucyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1ha2VQYXJhbWV0ZXIiLCAiVXBkYXRlT3V0Y29tZSIsICJleHBvcnRzIiwgIm5ld1BhY2siLCAicmVxdWlyZV9zY2hlbWEiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIlN2Z0NvbnN0YW50cyIsICJleHBvcnRzIiwgInRvdGFsSW50ZXJlc3QiXQp9Cg==
