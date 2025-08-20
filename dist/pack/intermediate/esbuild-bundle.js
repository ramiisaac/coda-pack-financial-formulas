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

// node_modules/.pnpm/mersenne-twister@1.1.0/node_modules/mersenne-twister/src/mersenne-twister.js
var require_mersenne_twister = __commonJS({
  "node_modules/.pnpm/mersenne-twister@1.1.0/node_modules/mersenne-twister/src/mersenne-twister.js"(exports2, module2) {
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
        if (j >= key_length) j = 0;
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js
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
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js"() {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/types.js
var require_types = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = exports2.ScreenAnnotationType = exports2.KnowledgeToolSourceType = exports2.ToolType = exports2.SyncInterval = exports2.QuotaLimitType = exports2.FeatureSet = exports2.ReservedAuthenticationNames = exports2.TokenExchangeCredentialsLocation = exports2.PostSetupType = exports2.AuthenticationType = exports2.PackCategory = void 0;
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
    var ToolType;
    (function(ToolType2) {
      ToolType2["Pack"] = "Pack";
      ToolType2["Knowledge"] = "Knowledge";
      ToolType2["ScreenAnnotation"] = "ScreenAnnotation";
      ToolType2["AssistantMessage"] = "AssistantMessage";
    })(ToolType || (exports2.ToolType = ToolType = {}));
    var KnowledgeToolSourceType;
    (function(KnowledgeToolSourceType2) {
      KnowledgeToolSourceType2["Global"] = "Global";
      KnowledgeToolSourceType2["Pack"] = "Pack";
    })(KnowledgeToolSourceType || (exports2.KnowledgeToolSourceType = KnowledgeToolSourceType = {}));
    var ScreenAnnotationType;
    (function(ScreenAnnotationType2) {
      ScreenAnnotationType2["Rewrite"] = "Rewrite";
      ScreenAnnotationType2["Guide"] = "Guide";
    })(ScreenAnnotationType || (exports2.ScreenAnnotationType = ScreenAnnotationType = {}));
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/api_types.js
var require_api_types = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/api_types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TableRole = exports2.OptionsType = exports2.FutureLiveDates = exports2.PastLiveDates = exports2.AllPrecannedDates = exports2.PrecannedDate = exports2.FromNowDateRanges = exports2.PastLiveDateRanges = exports2.UntilNowDateRanges = exports2.PrecannedDateRange = exports2.isSyncExecutionContext = exports2.InvocationSource = exports2.InvocationErrorType = exports2.PermissionSyncMode = exports2.ValidFetchMethods = exports2.NetworkConnection = exports2.ConnectionRequirement = exports2.ParameterTypeInputMap = exports2.ParameterType = exports2.fileArray = exports2.imageArray = exports2.htmlArray = exports2.dateArray = exports2.booleanArray = exports2.numberArray = exports2.stringArray = exports2.isArrayType = exports2.Type = void 0;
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
      Type2[Type2["email"] = 9] = "email";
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
      ParameterType3["Email"] = "email";
      ParameterType3["StringArray"] = "stringArray";
      ParameterType3["SparseStringArray"] = "sparseStringArray";
      ParameterType3["NumberArray"] = "numberArray";
      ParameterType3["SparseNumberArray"] = "sparseNumberArray";
      ParameterType3["BooleanArray"] = "booleanArray";
      ParameterType3["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType3["EmailArray"] = "emailArray";
      ParameterType3["SparseEmailArray"] = "sparseEmailArray";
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
      [ParameterType2.Email]: Type.email,
      [ParameterType2.StringArray]: { type: "array", items: Type.string },
      [ParameterType2.NumberArray]: { type: "array", items: Type.number },
      [ParameterType2.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType2.DateArray]: { type: "array", items: Type.date },
      [ParameterType2.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType2.ImageArray]: { type: "array", items: Type.image },
      [ParameterType2.FileArray]: { type: "array", items: Type.file },
      [ParameterType2.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType2.EmailArray]: { type: "array", items: Type.email },
      [ParameterType2.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType2.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType2.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType2.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType2.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType2.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType2.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType2.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true },
      [ParameterType2.SparseEmailArray]: { type: "array", items: Type.email, allowEmpty: true }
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
    function isSyncExecutionContext(context) {
      return context.hasOwnProperty("sync") && context.hasOwnProperty("syncStateService");
    }
    __name(isSyncExecutionContext, "isSyncExecutionContext");
    exports2.isSyncExecutionContext = isSyncExecutionContext;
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
    exports2.UntilNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Last7Days,
      PrecannedDateRange.Last30Days,
      PrecannedDateRange.Last90Days,
      PrecannedDateRange.Last180Days,
      PrecannedDateRange.Last365Days,
      PrecannedDateRange.YearToDate
    ];
    exports2.PastLiveDateRanges = [
      ...exports2.UntilNowDateRanges,
      PrecannedDateRange.Yesterday,
      PrecannedDateRange.LastWeek,
      PrecannedDateRange.LastMonth,
      PrecannedDateRange.LastYear,
      PrecannedDateRange.ThisWeek,
      PrecannedDateRange.ThisMonth,
      PrecannedDateRange.ThisYear,
      PrecannedDateRange.Everything
    ];
    exports2.FromNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Next7Days,
      PrecannedDateRange.Next30Days,
      PrecannedDateRange.Next90Days,
      PrecannedDateRange.Next180Days,
      PrecannedDateRange.Next365Days
    ];
    var PrecannedDate;
    (function(PrecannedDate2) {
      PrecannedDate2["Today"] = "today";
      PrecannedDate2["Yesterday"] = "yesterday";
      PrecannedDate2["Tomorrow"] = "tomorrow";
      PrecannedDate2["DaysAgo7"] = "7_days_ago";
      PrecannedDate2["DaysAgo30"] = "30_days_ago";
      PrecannedDate2["DaysAgo90"] = "90_days_ago";
      PrecannedDate2["DaysAgo180"] = "180_days_ago";
      PrecannedDate2["DaysAgo365"] = "365_days_ago";
      PrecannedDate2["DaysAhead7"] = "7_days_ahead";
      PrecannedDate2["DaysAhead30"] = "30_days_ahead";
      PrecannedDate2["DaysAhead90"] = "90_days_ahead";
      PrecannedDate2["DaysAhead180"] = "180_days_ahead";
      PrecannedDate2["DaysAhead365"] = "365_days_ahead";
    })(PrecannedDate || (exports2.PrecannedDate = PrecannedDate = {}));
    exports2.AllPrecannedDates = Object.values(PrecannedDate);
    exports2.PastLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Yesterday,
      PrecannedDate.DaysAgo7,
      PrecannedDate.DaysAgo30,
      PrecannedDate.DaysAgo90,
      PrecannedDate.DaysAgo180,
      PrecannedDate.DaysAgo365
    ];
    exports2.FutureLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Tomorrow,
      PrecannedDate.DaysAhead7,
      PrecannedDate.DaysAhead30,
      PrecannedDate.DaysAhead90,
      PrecannedDate.DaysAhead180,
      PrecannedDate.DaysAhead365
    ];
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/ensure.js
var require_ensure = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/ensure.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js
var require_object_utils = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/migration.js
var require_migration = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/migration.js"(exports2) {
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
          versionProperty,
          index,
          parent,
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
      get titleProperty() {
        var _a;
        return (_a = this._schema.titleProperty) !== null && _a !== void 0 ? _a : this._schema.displayProperty;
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

// node_modules/.pnpm/pascalcase@1.0.0/node_modules/pascalcase/index.js
var require_pascalcase = __commonJS({
  "node_modules/.pnpm/pascalcase@1.0.0/node_modules/pascalcase/index.js"(exports2, module2) {
    init_crypto_shim();
    var titlecase = /* @__PURE__ */ __name((input) => input[0].toLocaleUpperCase() + input.slice(1), "titlecase");
    module2.exports = (value) => {
      if (value === null || value === void 0) return "";
      if (typeof value.toString !== "function") return "";
      let input = value.toString().trim();
      if (input === "") return "";
      if (input.length === 1) return input.toLocaleUpperCase();
      let match = input.match(/[a-zA-Z0-9]+/g);
      if (match) {
        return match.map((m) => titlecase(m)).join("");
      }
      return input;
    };
  }
});

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/schema.js
var require_schema = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = exports2.withIdentity = exports2.makeReferenceSchemaFromObjectSchema = exports2.normalizeObjectSchema = exports2.normalizeSchema = exports2.normalizePropertyValuePathIntoSchemaPath = exports2.isCustomIndexDefinition = exports2.isCategorizationIndexDefinition = exports2.normalizeSchemaKeyPath = exports2.normalizeSchemaKey = exports2.makeObjectSchema = exports2.makeSchema = exports2.generateSchema = exports2.maybeUnwrapArraySchema = exports2.maybeSchemaOptionsValue = exports2.unwrappedSchemaSupportsOptions = exports2.isArray = exports2.isObject = exports2.makeAttributionNode = exports2.AttributionNodeType = exports2.PermissionType = exports2.PrincipalType = exports2.LifecycleBehavior = exports2.PermissionsBehavior = exports2.ContentCategorizationType = exports2.IndexingStrategy = exports2.PropertyLabelValueTemplate = exports2.SimpleStringHintValueTypes = exports2.DurationUnit = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.ImageOutline = exports2.LinkDisplayType = exports2.EmailDisplayType = exports2.ScaleIconSet = exports2.CurrencyFormat = exports2.AutocompleteHintValueTypes = exports2.ObjectHintValueTypes = exports2.BooleanHintValueTypes = exports2.NumberHintValueTypes = exports2.StringHintValueTypes = exports2.ValueHintType = exports2.ValueType = void 0;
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
    var ContentCategorizationType;
    (function(ContentCategorizationType2) {
      ContentCategorizationType2["Messaging"] = "Messaging";
      ContentCategorizationType2["Document"] = "Document";
      ContentCategorizationType2["Email"] = "Email";
      ContentCategorizationType2["Comment"] = "Comment";
    })(ContentCategorizationType || (exports2.ContentCategorizationType = ContentCategorizationType = {}));
    var PermissionsBehavior;
    (function(PermissionsBehavior2) {
      PermissionsBehavior2["Inherit"] = "Inherit";
    })(PermissionsBehavior || (exports2.PermissionsBehavior = PermissionsBehavior = {}));
    var LifecycleBehavior;
    (function(LifecycleBehavior2) {
      LifecycleBehavior2["Inherit"] = "Inherit";
    })(LifecycleBehavior || (exports2.LifecycleBehavior = LifecycleBehavior = {}));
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
    function normalizeContentCategorization(value, normalizedProperties) {
      switch (value.type) {
        case ContentCategorizationType.Messaging:
        case ContentCategorizationType.Document:
        case ContentCategorizationType.Comment: {
          const { type, ...rest } = value;
          (0, ensure_3.ensureNever)();
          return { type };
        }
        case ContentCategorizationType.Email: {
          const { type, toProperty, fromProperty, subjectProperty, htmlBodyProperty, plainTextBodyProperty, ...rest } = value;
          (0, ensure_3.ensureNever)();
          return {
            type,
            toProperty: normalizeSchemaPropertyIdentifier(toProperty, normalizedProperties),
            fromProperty: normalizeSchemaPropertyIdentifier(fromProperty, normalizedProperties),
            subjectProperty: normalizeSchemaPropertyIdentifier(subjectProperty, normalizedProperties),
            htmlBodyProperty: normalizeSchemaPropertyIdentifier(htmlBodyProperty, normalizedProperties),
            plainTextBodyProperty: normalizeSchemaPropertyIdentifier(plainTextBodyProperty, normalizedProperties)
          };
        }
        default:
          return (0, ensure_5.ensureUnreachable)(value);
      }
    }
    __name(normalizeContentCategorization, "normalizeContentCategorization");
    function isCategorizationIndexDefinition(index) {
      return "contentCategorization" in index;
    }
    __name(isCategorizationIndexDefinition, "isCategorizationIndexDefinition");
    exports2.isCategorizationIndexDefinition = isCategorizationIndexDefinition;
    function isCustomIndexDefinition(index) {
      return "properties" in index;
    }
    __name(isCustomIndexDefinition, "isCustomIndexDefinition");
    exports2.isCustomIndexDefinition = isCustomIndexDefinition;
    function normalizeIndexDefinition(index, normalizedProperties) {
      if (isCategorizationIndexDefinition(index)) {
        const { contentCategorization, authorityNormProperty: authorityNormProperty2, popularityNormProperty: popularityNormProperty2, filterableProperties: filterableProperties2, ...rest2 } = index;
        (0, ensure_3.ensureNever)();
        return {
          contentCategorization: normalizeContentCategorization(contentCategorization, normalizedProperties),
          authorityNormProperty: authorityNormProperty2 ? normalizeSchemaPropertyIdentifier(authorityNormProperty2, normalizedProperties) : void 0,
          popularityNormProperty: popularityNormProperty2 ? normalizeSchemaPropertyIdentifier(popularityNormProperty2, normalizedProperties) : void 0,
          filterableProperties: filterableProperties2 === null || filterableProperties2 === void 0 ? void 0 : filterableProperties2.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties))
        };
      }
      const { properties, contextProperties, authorityNormProperty, popularityNormProperty, filterableProperties, ...rest } = index;
      (0, ensure_3.ensureNever)();
      return {
        properties: properties.map((prop) => normalizeIndexProperty(prop, normalizedProperties)),
        contextProperties: contextProperties ? contextProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties)) : void 0,
        authorityNormProperty: authorityNormProperty ? normalizeSchemaPropertyIdentifier(authorityNormProperty, normalizedProperties) : void 0,
        popularityNormProperty: popularityNormProperty ? normalizeSchemaPropertyIdentifier(popularityNormProperty, normalizedProperties) : void 0,
        filterableProperties: filterableProperties === null || filterableProperties === void 0 ? void 0 : filterableProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties))
      };
    }
    __name(normalizeIndexDefinition, "normalizeIndexDefinition");
    function normalizeParentDefinition(parent, normalizedProperties) {
      return {
        parentIdProperty: normalizeSchemaPropertyIdentifier(parent.parentIdProperty, normalizedProperties),
        permissions: parent.permissions,
        lifecycle: parent.lifecycle
      };
    }
    __name(normalizeParentDefinition, "normalizeParentDefinition");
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
        versionProperty,
        index,
        parent,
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
        versionProperty: versionProperty ? normalizeSchemaPropertyIdentifier(versionProperty, normalizedProperties) : void 0,
        index: index ? normalizeIndexDefinition(index, normalizedProperties) : void 0,
        parent: parent ? normalizeParentDefinition(parent, normalizedProperties) : void 0,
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

// node_modules/.pnpm/clone@2.1.2/node_modules/clone/clone.js
var require_clone = __commonJS({
  "node_modules/.pnpm/clone@2.1.2/node_modules/clone/clone.js"(exports2, module2) {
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
            if (parent2.lastIndex) child.lastIndex = parent2.lastIndex;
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
        if (re.global) flags += "g";
        if (re.ignoreCase) flags += "i";
        if (re.multiline) flags += "m";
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

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/type.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = TypeError;
  }
});

// node_modules/.pnpm/object-inspect@1.13.4/node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/.pnpm/object-inspect@1.13.4/node_modules/object-inspect/util.inspect.js"(exports2, module2) {
    init_crypto_shim();
    module2.exports = require("util").inspect;
  }
});

// node_modules/.pnpm/object-inspect@1.13.4/node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/.pnpm/object-inspect@1.13.4/node_modules/object-inspect/index.js"(exports2, module2) {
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
    function canTrustToString(obj) {
      return !toStringTag || !(typeof obj === "object" && (toStringTag in obj || typeof obj[toStringTag] !== "undefined"));
    }
    __name(canTrustToString, "canTrustToString");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && canTrustToString(obj);
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && canTrustToString(obj);
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && canTrustToString(obj);
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && canTrustToString(obj);
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && canTrustToString(obj);
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && canTrustToString(obj);
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && canTrustToString(obj);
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

// node_modules/.pnpm/side-channel-list@1.0.0/node_modules/side-channel-list/index.js
var require_side_channel_list = __commonJS({
  "node_modules/.pnpm/side-channel-list@1.0.0/node_modules/side-channel-list/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var listGetNode = /* @__PURE__ */ __name(function(list, key, isDelete) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) != null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          if (!isDelete) {
            curr.next = /** @type {NonNullable<typeof list.next>} */
            list.next;
            list.next = curr;
          }
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return void 0;
      }
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('./list.d.ts').ListNode<typeof value, typeof key>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return false;
      }
      return !!listGetNode(objects, key);
    }, "listHas");
    var listDelete = /* @__PURE__ */ __name(function(objects, key) {
      if (objects) {
        return listGetNode(objects, key, true);
      }
    }, "listDelete");
    module2.exports = /* @__PURE__ */ __name(function getSideChannelList() {
      var $o;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          var root = $o && $o.next;
          var deletedNode = listDelete($o, key);
          if (deletedNode && root && root === deletedNode) {
            $o = void 0;
          }
          return !!deletedNode;
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          return listGet($o, key);
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          return listHas($o, key);
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$o) {
            $o = {
              next: void 0
            };
          }
          listSet(
            /** @type {NonNullable<typeof $o>} */
            $o,
            key,
            value
          );
        }, "set")
      };
      return channel;
    }, "getSideChannelList");
  }
});

// node_modules/.pnpm/es-object-atoms@1.1.1/node_modules/es-object-atoms/index.js
var require_es_object_atoms = __commonJS({
  "node_modules/.pnpm/es-object-atoms@1.1.1/node_modules/es-object-atoms/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Error;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/eval.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = EvalError;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/range.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = RangeError;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/ref.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = ReferenceError;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/syntax.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = SyntaxError;
  }
});

// node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/uri.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = URIError;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/abs.js
var require_abs = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/abs.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.abs;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/floor.js
var require_floor = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/floor.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.floor;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/max.js
var require_max = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/max.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.max;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/min.js
var require_min = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/min.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.min;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/pow.js
var require_pow = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/pow.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.pow;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/round.js
var require_round = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/round.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.round;
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/isNaN.js
var require_isNaN = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/isNaN.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Number.isNaN || /* @__PURE__ */ __name(function isNaN2(a) {
      return a !== a;
    }, "isNaN");
  }
});

// node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/sign.js
var require_sign = __commonJS({
  "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/sign.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $isNaN = require_isNaN();
    module2.exports = /* @__PURE__ */ __name(function sign(number) {
      if ($isNaN(number) || number === 0) {
        return number;
      }
      return number < 0 ? -1 : 1;
    }, "sign");
  }
});

// node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/gOPD.js
var require_gOPD = __commonJS({
  "node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/gOPD.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object.getOwnPropertyDescriptor;
  }
});

// node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $gOPD = require_gOPD();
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

// node_modules/.pnpm/es-define-property@1.0.1/node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/.pnpm/es-define-property@1.0.1/node_modules/es-define-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = Object.defineProperty || false;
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

// node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/shams.js"(exports2, module2) {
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
      for (var _ in obj) {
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
        var descriptor = (
          /** @type {PropertyDescriptor} */
          Object.getOwnPropertyDescriptor(obj, sym)
        );
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/index.js"(exports2, module2) {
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

// node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Reflect.getPrototypeOf.js
var require_Reflect_getPrototypeOf = __commonJS({
  "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Reflect.getPrototypeOf.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null;
  }
});

// node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Object.getPrototypeOf.js
var require_Object_getPrototypeOf = __commonJS({
  "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Object.getPrototypeOf.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $Object = require_es_object_atoms();
    module2.exports = $Object.getPrototypeOf || null;
  }
});

// node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/implementation.js"(exports2, module2) {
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

// node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionCall.js
var require_functionCall = __commonJS({
  "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionCall.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.call;
  }
});

// node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionApply.js
var require_functionApply = __commonJS({
  "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.apply;
  }
});

// node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/reflectApply.js
var require_reflectApply = __commonJS({
  "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/reflectApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
  }
});

// node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/actualApply.js
var require_actualApply = __commonJS({
  "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/actualApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var $reflectApply = require_reflectApply();
    module2.exports = $reflectApply || bind.call($call, $apply);
  }
});

// node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/index.js
var require_call_bind_apply_helpers = __commonJS({
  "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $TypeError = require_type();
    var $call = require_functionCall();
    var $actualApply = require_actualApply();
    module2.exports = /* @__PURE__ */ __name(function callBindBasic(args) {
      if (args.length < 1 || typeof args[0] !== "function") {
        throw new $TypeError("a function is required");
      }
      return $actualApply(bind, $call, args);
    }, "callBindBasic");
  }
});

// node_modules/.pnpm/dunder-proto@1.0.1/node_modules/dunder-proto/get.js
var require_get = __commonJS({
  "node_modules/.pnpm/dunder-proto@1.0.1/node_modules/dunder-proto/get.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var callBind = require_call_bind_apply_helpers();
    var gOPD = require_gopd();
    var hasProtoAccessor;
    try {
      hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype;
    } catch (e) {
      if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
        throw e;
      }
    }
    var desc = !!hasProtoAccessor && gOPD && gOPD(
      Object.prototype,
      /** @type {keyof typeof Object.prototype} */
      "__proto__"
    );
    var $Object = Object;
    var $getPrototypeOf = $Object.getPrototypeOf;
    module2.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
      /** @type {import('./get')} */
      /* @__PURE__ */ __name(function getDunder(value) {
        return $getPrototypeOf(value == null ? value : $Object(value));
      }, "getDunder")
    ) : false;
  }
});

// node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/index.js
var require_get_proto = __commonJS({
  "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var reflectGetProto = require_Reflect_getPrototypeOf();
    var originalGetProto = require_Object_getPrototypeOf();
    var getDunderProto = require_get();
    module2.exports = reflectGetProto ? /* @__PURE__ */ __name(function getProto(O) {
      return reflectGetProto(O);
    }, "getProto") : originalGetProto ? /* @__PURE__ */ __name(function getProto(O) {
      if (!O || typeof O !== "object" && typeof O !== "function") {
        throw new TypeError("getProto: not an object");
      }
      return originalGetProto(O);
    }, "getProto") : getDunderProto ? /* @__PURE__ */ __name(function getProto(O) {
      return getDunderProto(O);
    }, "getProto") : null;
  }
});

// node_modules/.pnpm/hasown@2.0.2/node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/.pnpm/hasown@2.0.2/node_modules/hasown/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module2.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/.pnpm/get-intrinsic@1.3.0/node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/.pnpm/get-intrinsic@1.3.0/node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var undefined2;
    var $Object = require_es_object_atoms();
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var abs = require_abs();
    var floor = require_floor();
    var max = require_max();
    var min = require_min();
    var pow = require_pow();
    var round = require_round();
    var sign = require_sign();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = require_gopd();
    var $defineProperty = require_es_define_property();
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
    var getProto = require_get_proto();
    var $ObjectGPO = require_Object_getPrototypeOf();
    var $ReflectGPO = require_Reflect_getPrototypeOf();
    var $apply = require_functionApply();
    var $call = require_functionCall();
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
      "%Float16Array%": typeof Float16Array === "undefined" ? undefined2 : Float16Array,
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
      "%Object%": $Object,
      "%Object.getOwnPropertyDescriptor%": $gOPD,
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
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
      "%Function.prototype.call%": $call,
      "%Function.prototype.apply%": $apply,
      "%Object.defineProperty%": $defineProperty,
      "%Object.getPrototypeOf%": $ObjectGPO,
      "%Math.abs%": abs,
      "%Math.floor%": floor,
      "%Math.max%": max,
      "%Math.min%": min,
      "%Math.pow%": pow,
      "%Math.round%": round,
      "%Math.sign%": sign,
      "%Reflect.getPrototypeOf%": $ReflectGPO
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
    var $concat = bind.call($call, Array.prototype.concat);
    var $spliceApply = bind.call($apply, Array.prototype.splice);
    var $replace = bind.call($call, String.prototype.replace);
    var $strSlice = bind.call($call, String.prototype.slice);
    var $exec = bind.call($call, RegExp.prototype.exec);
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
            return void undefined2;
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

// node_modules/.pnpm/call-bound@1.0.4/node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/.pnpm/call-bound@1.0.4/node_modules/call-bound/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBindBasic = require_call_bind_apply_helpers();
    var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {(this: unknown, ...args: unknown[]) => unknown} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBindBasic(
          /** @type {const} */
          [intrinsic]
        );
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/.pnpm/side-channel-map@1.0.1/node_modules/side-channel-map/index.js
var require_side_channel_map = __commonJS({
  "node_modules/.pnpm/side-channel-map@1.0.1/node_modules/side-channel-map/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $Map = GetIntrinsic("%Map%", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var $mapDelete = callBound("Map.prototype.delete", true);
    var $mapSize = callBound("Map.prototype.size", true);
    module2.exports = !!$Map && /** @type {Exclude<import('.'), false>} */
    /* @__PURE__ */ __name(function getSideChannelMap() {
      var $m;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          if ($m) {
            var result = $mapDelete($m, key);
            if ($mapSize($m) === 0) {
              $m = void 0;
            }
            return result;
          }
          return false;
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          if ($m) {
            return $mapGet($m, key);
          }
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          if ($m) {
            return $mapHas($m, key);
          }
          return false;
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$m) {
            $m = new $Map();
          }
          $mapSet($m, key, value);
        }, "set")
      };
      return channel;
    }, "getSideChannelMap");
  }
});

// node_modules/.pnpm/side-channel-weakmap@1.0.2/node_modules/side-channel-weakmap/index.js
var require_side_channel_weakmap = __commonJS({
  "node_modules/.pnpm/side-channel-weakmap@1.0.2/node_modules/side-channel-weakmap/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var getSideChannelMap = require_side_channel_map();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $weakMapDelete = callBound("WeakMap.prototype.delete", true);
    module2.exports = $WeakMap ? (
      /** @type {Exclude<import('.'), false>} */
      /* @__PURE__ */ __name(function getSideChannelWeakMap() {
        var $wm;
        var $m;
        var channel = {
          assert: /* @__PURE__ */ __name(function(key) {
            if (!channel.has(key)) {
              throw new $TypeError("Side channel does not contain " + inspect(key));
            }
          }, "assert"),
          "delete": /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapDelete($wm, key);
              }
            } else if (getSideChannelMap) {
              if ($m) {
                return $m["delete"](key);
              }
            }
            return false;
          }, "delete"),
          get: /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapGet($wm, key);
              }
            }
            return $m && $m.get(key);
          }, "get"),
          has: /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapHas($wm, key);
              }
            }
            return !!$m && $m.has(key);
          }, "has"),
          set: /* @__PURE__ */ __name(function(key, value) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if (!$wm) {
                $wm = new $WeakMap();
              }
              $weakMapSet($wm, key, value);
            } else if (getSideChannelMap) {
              if (!$m) {
                $m = getSideChannelMap();
              }
              $m.set(key, value);
            }
          }, "set")
        };
        return channel;
      }, "getSideChannelWeakMap")
    ) : getSideChannelMap;
  }
});

// node_modules/.pnpm/side-channel@1.1.0/node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/.pnpm/side-channel@1.1.0/node_modules/side-channel/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $TypeError = require_type();
    var inspect = require_object_inspect();
    var getSideChannelList = require_side_channel_list();
    var getSideChannelMap = require_side_channel_map();
    var getSideChannelWeakMap = require_side_channel_weakmap();
    var makeChannel = getSideChannelWeakMap || getSideChannelMap || getSideChannelList;
    module2.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $channelData;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          return !!$channelData && $channelData["delete"](key);
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          return $channelData && $channelData.get(key);
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          return !!$channelData && $channelData.has(key);
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$channelData) {
            $channelData = makeChannel();
          }
          $channelData.set(key, value);
        }, "set")
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/formats.js"(exports2, module2) {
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
        RFC1738: /* @__PURE__ */ __name(function(value) {
          return replace.call(value, percentTwenties, "+");
        }, "RFC1738"),
        RFC3986: /* @__PURE__ */ __name(function(value) {
          return String(value);
        }, "RFC3986")
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/utils.js"(exports2, module2) {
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

// node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/stringify.js"(exports2, module2) {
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

// node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/parse.js"(exports2, module2) {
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

// node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/.pnpm/qs@6.11.2/node_modules/qs/lib/index.js"(exports2, module2) {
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

// node_modules/.pnpm/requires-port@1.0.0/node_modules/requires-port/index.js
var require_requires_port = __commonJS({
  "node_modules/.pnpm/requires-port@1.0.0/node_modules/requires-port/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function required(port, protocol) {
      protocol = protocol.split(":")[0];
      port = +port;
      if (!port) return false;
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

// node_modules/.pnpm/querystringify@2.2.0/node_modules/querystringify/index.js
var require_querystringify = __commonJS({
  "node_modules/.pnpm/querystringify@2.2.0/node_modules/querystringify/index.js"(exports2) {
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
        if (key === null || value === null || key in result) continue;
        result[key] = value;
      }
      return result;
    }
    __name(querystring, "querystring");
    function querystringify(obj, prefix) {
      prefix = prefix || "";
      var pairs = [], value, key;
      if ("string" !== typeof prefix) prefix = "?";
      for (key in obj) {
        if (has.call(obj, key)) {
          value = obj[key];
          if (!value && (value === null || value === undef || isNaN(value))) {
            value = "";
          }
          key = encode(key);
          value = encode(value);
          if (key === null || value === null) continue;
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

// node_modules/.pnpm/url-parse@1.5.10/node_modules/url-parse/index.js
var require_url_parse = __commonJS({
  "node_modules/.pnpm/url-parse@1.5.10/node_modules/url-parse/index.js"(exports2, module2) {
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
      if (typeof window !== "undefined") globalVar = window;
      else if (typeof global !== "undefined") globalVar = global;
      else if (typeof self !== "undefined") globalVar = self;
      else globalVar = {};
      var location = globalVar.location || {};
      loc = loc || location;
      var finaldestination = {}, type = typeof loc, key;
      if ("blob:" === loc.protocol) {
        finaldestination = new Url(unescape(loc.pathname), {});
      } else if ("string" === type) {
        finaldestination = new Url(loc, {});
        for (key in ignore) delete finaldestination[key];
      } else if ("object" === type) {
        for (key in loc) {
          if (key in ignore) continue;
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
      if (relative === "") return base;
      var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
      while (i--) {
        if (path[i] === ".") {
          path.splice(i, 1);
        } else if (path[i] === "..") {
          path.splice(i, 1);
          up++;
        } else if (up) {
          if (i === 0) unshift = true;
          path.splice(i, 1);
          up--;
        }
      }
      if (unshift) path.unshift("");
      if (last === "." || last === "..") path.push("");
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
      if (parser && "function" !== typeof parser) parser = qs.parse;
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
        if (instruction[4]) url[key] = url[key].toLowerCase();
      }
      if (parser) url.query = parser(url.query);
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
          if (url.port) value += ":" + url.port;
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
        if (ins[4]) url[ins[1]] = url[ins[1]].toLowerCase();
      }
      url.auth = url.password ? url.username + ":" + url.password : url.username;
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
      return url;
    }
    __name(set, "set");
    function toString(stringify) {
      if (!stringify || "function" !== typeof stringify) stringify = qs.stringify;
      var query, url = this, host = url.host, protocol = url.protocol;
      if (protocol && protocol.charAt(protocol.length - 1) !== ":") protocol += ":";
      var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
      if (url.username) {
        result += url.username;
        if (url.password) result += ":" + url.password;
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
      if (query) result += "?" !== query.charAt(0) ? "?" + query : query;
      if (url.hash) result += url.hash;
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/url.js
var require_url = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/url.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/handler_templates.js
var require_handler_templates = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/handler_templates.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/api.js
var require_api = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/api.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.maybeRewriteConnectionForFormula = exports2.maybeRewriteConnectionForNamedPropertyOptions = exports2.makeEmptyFormula = exports2.makeTranslateObjectFormula = exports2.makeDynamicSyncTable = exports2.makeSyncTableLegacy = exports2.makeSyncTable = exports2.makeObjectFormula = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.simpleAutocomplete = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.normalizePropertyOptionsResults = exports2.makeFormula = exports2.makeStringFormula = exports2.makeNumericFormula = exports2.UpdateOutcome = exports2.isSyncPackFormula = exports2.isStringPackFormula = exports2.isObjectPackFormula = exports2.check = exports2.makeUserVisibleError = exports2.makeFileArrayParameter = exports2.makeFileParameter = exports2.makeImageArrayParameter = exports2.makeImageParameter = exports2.makeHtmlArrayParameter = exports2.makeHtmlParameter = exports2.makeDateArrayParameter = exports2.makeDateParameter = exports2.makeBooleanArrayParameter = exports2.makeBooleanParameter = exports2.makeNumericArrayParameter = exports2.makeNumericParameter = exports2.makeStringArrayParameter = exports2.makeStringParameter = exports2.makeParameter = exports2.wrapGetSchema = exports2.wrapMetadataFunction = exports2.isDynamicSyncTable = exports2.isUserVisibleError = exports2.ResponseSizeTooLargeError = exports2.GoogleDwdError = exports2.MissingScopesError = exports2.StatusCodeError = exports2.UserVisibleError = void 0;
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
    var _GoogleDwdError = class _GoogleDwdError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Google DWD error");
        this.name = "GoogleDwdError";
      }
      static isGoogleDwdError(err) {
        return "name" in err && err.name === _GoogleDwdError.name;
      }
    };
    __name(_GoogleDwdError, "GoogleDwdError");
    var GoogleDwdError = _GoogleDwdError;
    exports2.GoogleDwdError = GoogleDwdError;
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
      const { type, autocomplete: autocompleteDefOrItems, crawlStrategy: crawlStrategyDef, allowManualInput: allowManualInputDef, ...rest } = paramDefinition;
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
      const allowManualInput = !(allowManualInputDef === false);
      return Object.freeze({
        ...rest,
        allowManualInput,
        autocomplete,
        type: actualType,
        crawlStrategy
      });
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
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.number,
        validateParameters: wrapMetadataFunction(definition.validateParameters)
      });
    }
    __name(makeNumericFormula, "makeNumericFormula");
    exports2.makeNumericFormula = makeNumericFormula;
    function makeStringFormula(definition) {
      const { response } = definition;
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.string,
        validateParameters: wrapMetadataFunction(definition.validateParameters),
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
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0,
            validateParameters: wrapMetadataFunction(fullDefinition.validateParameters)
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
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0,
            validateParameters: wrapMetadataFunction(fullDefinition.validateParameters)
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
            resultType: api_types_6.Type.boolean,
            validateParameters: wrapMetadataFunction(fullDefinition.validateParameters)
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
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)({ type: schema_2.ValueType.Array, items })),
            validateParameters: wrapMetadataFunction(fullDefinition.validateParameters)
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
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)(schema)),
            validateParameters: wrapMetadataFunction(fullDefinition.validateParameters)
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
        // TODO(gary): remove once we stop using makeObjectFormula above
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
        schema,
        validateParameters: wrapMetadataFunction(definition.validateParameters)
      });
    }
    __name(makeObjectFormula, "makeObjectFormula");
    exports2.makeObjectFormula = makeObjectFormula;
    function makeSyncTable({ name, displayName, description, identityName, schema: inputSchema, formula, connectionRequirement, dynamicOptions = {}, role }) {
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
        const { continuation, completion, deletedItemIds, deletedRowIds, permissionsContext } = syncResult;
        const returnValue = {
          result
        };
        if (continuation) {
          returnValue.continuation = continuation;
        }
        if (completion) {
          returnValue.completion = completion;
        }
        if (deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds) {
          returnValue.deletedRowIds = deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds;
          returnValue.deletedItemIds = returnValue.deletedRowIds;
        }
        if (permissionsContext) {
          returnValue.permissionsContext = permissionsContext;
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
        displayName,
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
          executeGetPermissions,
          validateParameters: wrapMetadataFunction(definition.validateParameters)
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
    function makeSyncTableLegacy(name, schema, formula, connectionRequirement, dynamicOptions = {}, displayName) {
      var _a;
      if (!((_a = schema.identity) === null || _a === void 0 ? void 0 : _a.name)) {
        throw new Error("Legacy sync tables must specify identity.name");
      }
      if (schema.__packId) {
        throw new Error("Do not use the __packId field, it is only for internal Coda use.");
      }
      return makeSyncTable({
        name,
        displayName,
        identityName: schema.identity.name,
        schema,
        formula,
        connectionRequirement,
        dynamicOptions
      });
    }
    __name(makeSyncTableLegacy, "makeSyncTableLegacy");
    exports2.makeSyncTableLegacy = makeSyncTableLegacy;
    function makeDynamicSyncTable({ name, displayName, description, getName: getNameDef, getSchema: getSchemaDef, identityName, getDisplayUrl: getDisplayUrlDef, formula, listDynamicUrls: listDynamicUrlsDef, searchDynamicUrls: searchDynamicUrlsDef, entityName, connectionRequirement, defaultAddDynamicColumns, placeholderSchema: placeholderSchemaInput, propertyOptions }) {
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
        displayName,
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
        schema: response.schema,
        validateParameters: wrapMetadataFunction(definition.validateParameters)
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
        resultType: api_types_6.Type.string,
        validateParameters: wrapMetadataFunction(definition.validateParameters)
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/builder.js
var require_builder = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/builder.js"(exports2) {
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
        const { formulas, formats, syncTables, skills, networkDomains, defaultAuthentication, systemConnectionAuthentication, version, formulaNamespace, skillEntrypoints } = definition || {};
        this.formulas = formulas || [];
        this.formats = formats || [];
        this.syncTables = syncTables || [];
        this.skills = skills || [];
        this.skillEntrypoints = skillEntrypoints;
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
      /**
       * Adds a skill definition to this pack.
       *
       * In the web editor, the `/Skill` shortcut will insert a snippet of a skeleton skill.
       *
       * @example
       * ```
       * pack.addSkill({
       *   name: 'MySkill',
       *   displayName: 'My Display Name',
       *   description: 'My description.',
       *   prompt: 'My prompt',
       *    tools: [{type: ToolType.Knowledge, source: {type: KnowledgeToolSourceType.Global}}]
       * });
       * ```
       * @hidden
       */
      addSkill(skill) {
        this.skills.push(skill);
        return this;
      }
      /**
       * Sets the entrypoints that the pack agent can be invoked from.
       *
       * @example
       * ```
       * pack.setSkillEntrypoints({
       *   benchInitialization: {skillName: 'MySkill'},
       *   defaultChat: {skillName: 'MySkill'},
       * });
       * ```
       * @hidden
       */
      setSkillEntrypoints(entrypoints) {
        this.skillEntrypoints = entrypoints;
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/schema.js
var require_schema2 = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/schema.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/svg.js
var require_svg = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/helpers/svg.js"(exports2) {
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

// node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/.pnpm/@codahq+packs-sdk@1.10.1/node_modules/@codahq/packs-sdk/dist/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.makeObjectSchema = exports2.makeAttributionNode = exports2.generateSchema = exports2.ValueType = exports2.ValueHintType = exports2.ScaleIconSet = exports2.PropertyLabelValueTemplate = exports2.LinkDisplayType = exports2.IndexingStrategy = exports2.ImageOutline = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.EmailDisplayType = exports2.DurationUnit = exports2.CurrencyFormat = exports2.AttributionNodeType = exports2.ensureUnreachable = exports2.ensureNonEmptyString = exports2.ensureExists = exports2.assertCondition = exports2.SvgConstants = exports2.getEffectivePropertyKeysFromSchema = exports2.withQueryParams = exports2.joinUrl = exports2.getQueryParams = exports2.simpleAutocomplete = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.makeParameter = exports2.makeTranslateObjectFormula = exports2.makeSyncTable = exports2.makeFormula = exports2.makeEmptyFormula = exports2.makeDynamicSyncTable = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.UserVisibleError = exports2.Type = exports2.MissingScopesError = exports2.StatusCodeError = exports2.PrecannedDateRange = exports2.ParameterType = exports2.NetworkConnection = exports2.UpdateOutcome = exports2.ConnectionRequirement = exports2.OptionsType = exports2.PackDefinitionBuilder = exports2.newPack = exports2.PostSetupType = exports2.AuthenticationType = void 0;
    exports2.ToolType = exports2.ScreenAnnotationType = exports2.KnowledgeToolSourceType = exports2.PermissionSyncMode = exports2.TokenExchangeCredentialsLocation = exports2.ValidFetchMethods = exports2.withIdentity = exports2.makeSchema = exports2.makeReferenceSchemaFromObjectSchema = void 0;
    var types_1 = require_types();
    Object.defineProperty(exports2, "AuthenticationType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_1.AuthenticationType;
    }, "get") });
    var types_2 = require_types();
    Object.defineProperty(exports2, "PostSetupType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_2.PostSetupType;
    }, "get") });
    var builder_1 = require_builder();
    Object.defineProperty(exports2, "newPack", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return builder_1.newPack;
    }, "get") });
    var builder_2 = require_builder();
    Object.defineProperty(exports2, "PackDefinitionBuilder", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return builder_2.PackDefinitionBuilder;
    }, "get") });
    var api_types_1 = require_api_types();
    Object.defineProperty(exports2, "OptionsType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_1.OptionsType;
    }, "get") });
    var api_types_2 = require_api_types();
    Object.defineProperty(exports2, "ConnectionRequirement", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_2.ConnectionRequirement;
    }, "get") });
    var api_1 = require_api();
    Object.defineProperty(exports2, "UpdateOutcome", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_1.UpdateOutcome;
    }, "get") });
    var api_types_3 = require_api_types();
    Object.defineProperty(exports2, "NetworkConnection", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_3.NetworkConnection;
    }, "get") });
    var api_types_4 = require_api_types();
    Object.defineProperty(exports2, "ParameterType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_4.ParameterType;
    }, "get") });
    var api_types_5 = require_api_types();
    Object.defineProperty(exports2, "PrecannedDateRange", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_5.PrecannedDateRange;
    }, "get") });
    var api_2 = require_api();
    Object.defineProperty(exports2, "StatusCodeError", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_2.StatusCodeError;
    }, "get") });
    var api_3 = require_api();
    Object.defineProperty(exports2, "MissingScopesError", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_3.MissingScopesError;
    }, "get") });
    var api_types_6 = require_api_types();
    Object.defineProperty(exports2, "Type", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_6.Type;
    }, "get") });
    var api_4 = require_api();
    Object.defineProperty(exports2, "UserVisibleError", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_4.UserVisibleError;
    }, "get") });
    var api_5 = require_api();
    Object.defineProperty(exports2, "makeMetadataFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_5.makeMetadataFormula;
    }, "get") });
    var api_6 = require_api();
    Object.defineProperty(exports2, "makePropertyOptionsFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_6.makePropertyOptionsFormula;
    }, "get") });
    var api_7 = require_api();
    Object.defineProperty(exports2, "makeDynamicSyncTable", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_7.makeDynamicSyncTable;
    }, "get") });
    var api_8 = require_api();
    Object.defineProperty(exports2, "makeEmptyFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_8.makeEmptyFormula;
    }, "get") });
    var api_9 = require_api();
    Object.defineProperty(exports2, "makeFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_9.makeFormula;
    }, "get") });
    var api_10 = require_api();
    Object.defineProperty(exports2, "makeSyncTable", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_10.makeSyncTable;
    }, "get") });
    var api_11 = require_api();
    Object.defineProperty(exports2, "makeTranslateObjectFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_11.makeTranslateObjectFormula;
    }, "get") });
    var api_12 = require_api();
    Object.defineProperty(exports2, "makeParameter", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_12.makeParameter;
    }, "get") });
    var api_13 = require_api();
    Object.defineProperty(exports2, "autocompleteSearchObjects", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_13.autocompleteSearchObjects;
    }, "get") });
    var api_14 = require_api();
    Object.defineProperty(exports2, "makeSimpleAutocompleteMetadataFormula", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_14.makeSimpleAutocompleteMetadataFormula;
    }, "get") });
    var api_15 = require_api();
    Object.defineProperty(exports2, "simpleAutocomplete", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_15.simpleAutocomplete;
    }, "get") });
    var url_1 = require_url();
    Object.defineProperty(exports2, "getQueryParams", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return url_1.getQueryParams;
    }, "get") });
    var url_2 = require_url();
    Object.defineProperty(exports2, "joinUrl", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return url_2.join;
    }, "get") });
    var url_3 = require_url();
    Object.defineProperty(exports2, "withQueryParams", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return url_3.withQueryParams;
    }, "get") });
    var schema_1 = require_schema2();
    Object.defineProperty(exports2, "getEffectivePropertyKeysFromSchema", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_1.getEffectivePropertyKeysFromSchema;
    }, "get") });
    var svg_1 = require_svg();
    Object.defineProperty(exports2, "SvgConstants", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return svg_1.SvgConstants;
    }, "get") });
    var ensure_1 = require_ensure();
    Object.defineProperty(exports2, "assertCondition", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return ensure_1.assertCondition;
    }, "get") });
    var ensure_2 = require_ensure();
    Object.defineProperty(exports2, "ensureExists", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return ensure_2.ensureExists;
    }, "get") });
    var ensure_3 = require_ensure();
    Object.defineProperty(exports2, "ensureNonEmptyString", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return ensure_3.ensureNonEmptyString;
    }, "get") });
    var ensure_4 = require_ensure();
    Object.defineProperty(exports2, "ensureUnreachable", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return ensure_4.ensureUnreachable;
    }, "get") });
    var schema_2 = require_schema();
    Object.defineProperty(exports2, "AttributionNodeType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_2.AttributionNodeType;
    }, "get") });
    var schema_3 = require_schema();
    Object.defineProperty(exports2, "CurrencyFormat", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_3.CurrencyFormat;
    }, "get") });
    var schema_4 = require_schema();
    Object.defineProperty(exports2, "DurationUnit", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_4.DurationUnit;
    }, "get") });
    var schema_5 = require_schema();
    Object.defineProperty(exports2, "EmailDisplayType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_5.EmailDisplayType;
    }, "get") });
    var schema_6 = require_schema();
    Object.defineProperty(exports2, "ImageCornerStyle", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_6.ImageCornerStyle;
    }, "get") });
    var schema_7 = require_schema();
    Object.defineProperty(exports2, "ImageShapeStyle", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_7.ImageShapeStyle;
    }, "get") });
    var schema_8 = require_schema();
    Object.defineProperty(exports2, "ImageOutline", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_8.ImageOutline;
    }, "get") });
    var schema_9 = require_schema();
    Object.defineProperty(exports2, "IndexingStrategy", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_9.IndexingStrategy;
    }, "get") });
    var schema_10 = require_schema();
    Object.defineProperty(exports2, "LinkDisplayType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_10.LinkDisplayType;
    }, "get") });
    var schema_11 = require_schema();
    Object.defineProperty(exports2, "PropertyLabelValueTemplate", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_11.PropertyLabelValueTemplate;
    }, "get") });
    var schema_12 = require_schema();
    Object.defineProperty(exports2, "ScaleIconSet", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_12.ScaleIconSet;
    }, "get") });
    var schema_13 = require_schema();
    Object.defineProperty(exports2, "ValueHintType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_13.ValueHintType;
    }, "get") });
    var schema_14 = require_schema();
    Object.defineProperty(exports2, "ValueType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_14.ValueType;
    }, "get") });
    var schema_15 = require_schema();
    Object.defineProperty(exports2, "generateSchema", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_15.generateSchema;
    }, "get") });
    var schema_16 = require_schema();
    Object.defineProperty(exports2, "makeAttributionNode", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_16.makeAttributionNode;
    }, "get") });
    var schema_17 = require_schema();
    Object.defineProperty(exports2, "makeObjectSchema", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_17.makeObjectSchema;
    }, "get") });
    var schema_18 = require_schema();
    Object.defineProperty(exports2, "makeReferenceSchemaFromObjectSchema", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_18.makeReferenceSchemaFromObjectSchema;
    }, "get") });
    var schema_19 = require_schema();
    Object.defineProperty(exports2, "makeSchema", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_19.makeSchema;
    }, "get") });
    var schema_20 = require_schema();
    Object.defineProperty(exports2, "withIdentity", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return schema_20.withIdentity;
    }, "get") });
    var api_types_7 = require_api_types();
    Object.defineProperty(exports2, "ValidFetchMethods", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_7.ValidFetchMethods;
    }, "get") });
    var types_3 = require_types();
    Object.defineProperty(exports2, "TokenExchangeCredentialsLocation", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_3.TokenExchangeCredentialsLocation;
    }, "get") });
    var api_types_8 = require_api_types();
    Object.defineProperty(exports2, "PermissionSyncMode", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return api_types_8.PermissionSyncMode;
    }, "get") });
    var types_4 = require_types();
    Object.defineProperty(exports2, "KnowledgeToolSourceType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_4.KnowledgeToolSourceType;
    }, "get") });
    var types_5 = require_types();
    Object.defineProperty(exports2, "ScreenAnnotationType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_5.ScreenAnnotationType;
    }, "get") });
    var types_6 = require_types();
    Object.defineProperty(exports2, "ToolType", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return types_6.ToolType;
    }, "get") });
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
  if (rate === 0) return -presentValue / periods;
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
  if (denominator === 0) throw new Error("Denominator cannot be zero");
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
  if (dates.length !== amounts.length) throw new Error("Dates and amounts must have the same length");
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
  if (firstMonthIndex === void 0) throw new Error("Invalid first month");
  let fiscalYear = date.getFullYear();
  if (date.getMonth() < firstMonthIndex) fiscalYear -= 1;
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, paymentTiming = "end"], context) {
    return calculatePayment(rate, periods, presentValue, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, payment, futureValue = 0, paymentTiming = "end"], context) {
    return calculatePresentValue(rate, periods, payment, futureValue, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, payment, presentValue = 0, paymentTiming = "end"], context) {
    return calculateFutureValue(rate, periods, payment, presentValue, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, payment, presentValue, futureValue = 0, paymentTiming = "end"], context) {
    return calculatePeriods(rate, payment, presentValue, futureValue, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([periods, payment, presentValue, futureValue = 0, paymentTiming = "end", guess = 0.1], context) {
    return calculateRate(periods, payment, presentValue, futureValue, paymentTiming, guess);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end"], context) {
    return cumulativeInterest(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, startPeriod, endPeriod, paymentTiming = "end"], context) {
    return cumulativePrincipal(rate, periods, presentValue, startPeriod, endPeriod, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return interestPayment(rate, periods, presentValue, period, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return principalPayment(rate, periods, presentValue, period, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, paymentTiming = "end"], context) {
    return totalInterest(rate, periods, presentValue, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, periods, presentValue, period, paymentTiming = "end"], context) {
    return principalBalance(rate, periods, presentValue, period, paymentTiming);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([rate, amounts], context) {
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    return npv(rate, amounts);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([amounts, guess], context) {
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    return irr(amounts, guess);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([dates, amounts, guess], context) {
    if (!dates || !Array.isArray(dates)) {
      throw new Error("Dates must be a defined array of strings.");
    }
    if (!Array.isArray(amounts)) {
      throw new Error("Amounts must be a defined array of numbers.");
    }
    const parsedDates = dates.map((d) => new Date(d));
    return xirr(parsedDates, amounts, guess);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([startDate, endDate], context) {
    return daysBetweenDates(new Date(startDate), new Date(endDate));
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([testDate, firstDate, secondDate], context) {
    return inDateRange(new Date(testDate), new Date(firstDate), new Date(secondDate));
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([date, firstMonth, type = "full"], context) {
    return toFiscal(new Date(date), firstMonth, type);
  }, "execute")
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
  execute: /* @__PURE__ */ __name(async function([date, firstMonth, fiscalPeriod = ""], context) {
    return inFiscal(new Date(date), firstMonth, fiscalPeriod);
  }, "execute")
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL21lcnNlbm5lLXR3aXN0ZXJAMS4xLjAvbm9kZV9tb2R1bGVzL21lcnNlbm5lLXR3aXN0ZXIvc3JjL21lcnNlbm5lLXR3aXN0ZXIuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL0Bjb2RhaHErcGFja3Mtc2RrQDEuMTAuMS9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC90ZXN0aW5nL2luamVjdGlvbnMvY3J5cHRvX3NoaW0uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL0Bjb2RhaHErcGFja3Mtc2RrQDEuMTAuMS9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC90eXBlcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vQGNvZGFocStwYWNrcy1zZGtAMS4xMC4xL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaV90eXBlcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vQGNvZGFocStwYWNrcy1zZGtAMS4xMC4xL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hlbHBlcnMvZW5zdXJlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9AY29kYWhxK3BhY2tzLXNka0AxLjEwLjEvbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGVscGVycy9vYmplY3RfdXRpbHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL0Bjb2RhaHErcGFja3Mtc2RrQDEuMTAuMS9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL21pZ3JhdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vcGFzY2FsY2FzZUAxLjAuMC9ub2RlX21vZHVsZXMvcGFzY2FsY2FzZS9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vQGNvZGFocStwYWNrcy1zZGtAMS4xMC4xL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L3NjaGVtYS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY2xvbmVAMi4xLjIvbm9kZV9tb2R1bGVzL2Nsb25lL2Nsb25lLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9lcy1lcnJvcnNAMS4zLjAvbm9kZV9tb2R1bGVzL2VzLWVycm9ycy90eXBlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9vYmplY3QtaW5zcGVjdEAxLjEzLjQvbm9kZV9tb2R1bGVzL29iamVjdC1pbnNwZWN0L3V0aWwuaW5zcGVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vb2JqZWN0LWluc3BlY3RAMS4xMy40L25vZGVfbW9kdWxlcy9vYmplY3QtaW5zcGVjdC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vc2lkZS1jaGFubmVsLWxpc3RAMS4wLjAvbm9kZV9tb2R1bGVzL3NpZGUtY2hhbm5lbC1saXN0L2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9lcy1vYmplY3QtYXRvbXNAMS4xLjEvbm9kZV9tb2R1bGVzL2VzLW9iamVjdC1hdG9tcy9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vZXMtZXJyb3JzQDEuMy4wL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2VzLWVycm9yc0AxLjMuMC9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL2V2YWwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2VzLWVycm9yc0AxLjMuMC9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL3JhbmdlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9lcy1lcnJvcnNAMS4zLjAvbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9yZWYuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2VzLWVycm9yc0AxLjMuMC9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL3N5bnRheC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vZXMtZXJyb3JzQDEuMy4wL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdXJpLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9tYXRoLWludHJpbnNpY3NAMS4xLjAvbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9hYnMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL21hdGgtaW50cmluc2ljc0AxLjEuMC9ub2RlX21vZHVsZXMvbWF0aC1pbnRyaW5zaWNzL2Zsb29yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9tYXRoLWludHJpbnNpY3NAMS4xLjAvbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9tYXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL21hdGgtaW50cmluc2ljc0AxLjEuMC9ub2RlX21vZHVsZXMvbWF0aC1pbnRyaW5zaWNzL21pbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vbWF0aC1pbnRyaW5zaWNzQDEuMS4wL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvcG93LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9tYXRoLWludHJpbnNpY3NAMS4xLjAvbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9yb3VuZC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vbWF0aC1pbnRyaW5zaWNzQDEuMS4wL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvaXNOYU4uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL21hdGgtaW50cmluc2ljc0AxLjEuMC9ub2RlX21vZHVsZXMvbWF0aC1pbnRyaW5zaWNzL3NpZ24uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2dvcGRAMS4yLjAvbm9kZV9tb2R1bGVzL2dvcGQvZ09QRC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vZ29wZEAxLjIuMC9ub2RlX21vZHVsZXMvZ29wZC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vZXMtZGVmaW5lLXByb3BlcnR5QDEuMC4xL25vZGVfbW9kdWxlcy9lcy1kZWZpbmUtcHJvcGVydHkvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2hhcy1zeW1ib2xzQDEuMS4wL25vZGVfbW9kdWxlcy9oYXMtc3ltYm9scy9zaGFtcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vaGFzLXN5bWJvbHNAMS4xLjAvbm9kZV9tb2R1bGVzL2hhcy1zeW1ib2xzL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9nZXQtcHJvdG9AMS4wLjEvbm9kZV9tb2R1bGVzL2dldC1wcm90by9SZWZsZWN0LmdldFByb3RvdHlwZU9mLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9nZXQtcHJvdG9AMS4wLjEvbm9kZV9tb2R1bGVzL2dldC1wcm90by9PYmplY3QuZ2V0UHJvdG90eXBlT2YuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2Z1bmN0aW9uLWJpbmRAMS4xLjIvbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW1wbGVtZW50YXRpb24uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2Z1bmN0aW9uLWJpbmRAMS4xLjIvbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NhbGwtYmluZC1hcHBseS1oZWxwZXJzQDEuMC4yL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQtYXBwbHktaGVscGVycy9mdW5jdGlvbkNhbGwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NhbGwtYmluZC1hcHBseS1oZWxwZXJzQDEuMC4yL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQtYXBwbHktaGVscGVycy9mdW5jdGlvbkFwcGx5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jYWxsLWJpbmQtYXBwbHktaGVscGVyc0AxLjAuMi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvcmVmbGVjdEFwcGx5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jYWxsLWJpbmQtYXBwbHktaGVscGVyc0AxLjAuMi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvYWN0dWFsQXBwbHkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NhbGwtYmluZC1hcHBseS1oZWxwZXJzQDEuMC4yL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQtYXBwbHktaGVscGVycy9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vZHVuZGVyLXByb3RvQDEuMC4xL25vZGVfbW9kdWxlcy9kdW5kZXItcHJvdG8vZ2V0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9nZXQtcHJvdG9AMS4wLjEvbm9kZV9tb2R1bGVzL2dldC1wcm90by9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vaGFzb3duQDIuMC4yL25vZGVfbW9kdWxlcy9oYXNvd24vaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2dldC1pbnRyaW5zaWNAMS4zLjAvbm9kZV9tb2R1bGVzL2dldC1pbnRyaW5zaWMvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NhbGwtYm91bmRAMS4wLjQvbm9kZV9tb2R1bGVzL2NhbGwtYm91bmQvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL3NpZGUtY2hhbm5lbC1tYXBAMS4wLjEvbm9kZV9tb2R1bGVzL3NpZGUtY2hhbm5lbC1tYXAvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL3NpZGUtY2hhbm5lbC13ZWFrbWFwQDEuMC4yL25vZGVfbW9kdWxlcy9zaWRlLWNoYW5uZWwtd2Vha21hcC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vc2lkZS1jaGFubmVsQDEuMS4wL25vZGVfbW9kdWxlcy9zaWRlLWNoYW5uZWwvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL3FzQDYuMTEuMi9ub2RlX21vZHVsZXMvcXMvbGliL2Zvcm1hdHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL3FzQDYuMTEuMi9ub2RlX21vZHVsZXMvcXMvbGliL3V0aWxzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9xc0A2LjExLjIvbm9kZV9tb2R1bGVzL3FzL2xpYi9zdHJpbmdpZnkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL3FzQDYuMTEuMi9ub2RlX21vZHVsZXMvcXMvbGliL3BhcnNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9xc0A2LjExLjIvbm9kZV9tb2R1bGVzL3FzL2xpYi9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vcmVxdWlyZXMtcG9ydEAxLjAuMC9ub2RlX21vZHVsZXMvcmVxdWlyZXMtcG9ydC9pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vcXVlcnlzdHJpbmdpZnlAMi4yLjAvbm9kZV9tb2R1bGVzL3F1ZXJ5c3RyaW5naWZ5L2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS91cmwtcGFyc2VAMS41LjEwL25vZGVfbW9kdWxlcy91cmwtcGFyc2UvaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL0Bjb2RhaHErcGFja3Mtc2RrQDEuMTAuMS9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3VybC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vQGNvZGFocStwYWNrcy1zZGtAMS4xMC4xL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hhbmRsZXJfdGVtcGxhdGVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9AY29kYWhxK3BhY2tzLXNka0AxLjEwLjEvbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvYXBpLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9AY29kYWhxK3BhY2tzLXNka0AxLjEwLjEvbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvYnVpbGRlci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vQGNvZGFocStwYWNrcy1zZGtAMS4xMC4xL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2hlbHBlcnMvc2NoZW1hLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9AY29kYWhxK3BhY2tzLXNka0AxLjEwLjEvbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGVscGVycy9zdmcuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL0Bjb2RhaHErcGFja3Mtc2RrQDEuMTAuMS9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9pbmRleC5qcyIsICIuLi8uLi8uLi9zcmMvcGFjay50cyIsICIuLi8uLi8uLi9zcmMvaGVscGVycy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLypcbiAgaHR0cHM6Ly9naXRodWIuY29tL2JhbmtzZWFuIHdyYXBwZWQgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSdzIGNvZGUgaW4gYSBuYW1lc3BhY2VcbiAgc28gaXQncyBiZXR0ZXIgZW5jYXBzdWxhdGVkLiBOb3cgeW91IGNhbiBoYXZlIG11bHRpcGxlIHJhbmRvbSBudW1iZXIgZ2VuZXJhdG9yc1xuICBhbmQgdGhleSB3b24ndCBzdG9tcCBhbGwgb3ZlciBlYWNob3RoZXIncyBzdGF0ZS5cblxuICBJZiB5b3Ugd2FudCB0byB1c2UgdGhpcyBhcyBhIHN1YnN0aXR1dGUgZm9yIE1hdGgucmFuZG9tKCksIHVzZSB0aGUgcmFuZG9tKClcbiAgbWV0aG9kIGxpa2Ugc286XG5cbiAgdmFyIG0gPSBuZXcgTWVyc2VubmVUd2lzdGVyKCk7XG4gIHZhciByYW5kb21OdW1iZXIgPSBtLnJhbmRvbSgpO1xuXG4gIFlvdSBjYW4gYWxzbyBjYWxsIHRoZSBvdGhlciBnZW5yYW5kX3tmb299KCkgbWV0aG9kcyBvbiB0aGUgaW5zdGFuY2UuXG5cbiAgSWYgeW91IHdhbnQgdG8gdXNlIGEgc3BlY2lmaWMgc2VlZCBpbiBvcmRlciB0byBnZXQgYSByZXBlYXRhYmxlIHJhbmRvbVxuICBzZXF1ZW5jZSwgcGFzcyBhbiBpbnRlZ2VyIGludG8gdGhlIGNvbnN0cnVjdG9yOlxuXG4gIHZhciBtID0gbmV3IE1lcnNlbm5lVHdpc3RlcigxMjMpO1xuXG4gIGFuZCB0aGF0IHdpbGwgYWx3YXlzIHByb2R1Y2UgdGhlIHNhbWUgcmFuZG9tIHNlcXVlbmNlLlxuXG4gIFNlYW4gTWNDdWxsb3VnaCAoYmFua3NlYW5AZ21haWwuY29tKVxuKi9cblxuLypcbiAgIEEgQy1wcm9ncmFtIGZvciBNVDE5OTM3LCB3aXRoIGluaXRpYWxpemF0aW9uIGltcHJvdmVkIDIwMDIvMS8yNi5cbiAgIENvZGVkIGJ5IFRha3VqaSBOaXNoaW11cmEgYW5kIE1ha290byBNYXRzdW1vdG8uXG5cbiAgIEJlZm9yZSB1c2luZywgaW5pdGlhbGl6ZSB0aGUgc3RhdGUgYnkgdXNpbmcgaW5pdF9zZWVkKHNlZWQpXG4gICBvciBpbml0X2J5X2FycmF5KGluaXRfa2V5LCBrZXlfbGVuZ3RoKS5cblxuICAgQ29weXJpZ2h0IChDKSAxOTk3IC0gMjAwMiwgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSxcbiAgIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG5cbiAgIFJlZGlzdHJpYnV0aW9uIGFuZCB1c2UgaW4gc291cmNlIGFuZCBiaW5hcnkgZm9ybXMsIHdpdGggb3Igd2l0aG91dFxuICAgbW9kaWZpY2F0aW9uLCBhcmUgcGVybWl0dGVkIHByb3ZpZGVkIHRoYXQgdGhlIGZvbGxvd2luZyBjb25kaXRpb25zXG4gICBhcmUgbWV0OlxuXG4gICAgIDEuIFJlZGlzdHJpYnV0aW9ucyBvZiBzb3VyY2UgY29kZSBtdXN0IHJldGFpbiB0aGUgYWJvdmUgY29weXJpZ2h0XG4gICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lci5cblxuICAgICAyLiBSZWRpc3RyaWJ1dGlvbnMgaW4gYmluYXJ5IGZvcm0gbXVzdCByZXByb2R1Y2UgdGhlIGFib3ZlIGNvcHlyaWdodFxuICAgICAgICBub3RpY2UsIHRoaXMgbGlzdCBvZiBjb25kaXRpb25zIGFuZCB0aGUgZm9sbG93aW5nIGRpc2NsYWltZXIgaW4gdGhlXG4gICAgICAgIGRvY3VtZW50YXRpb24gYW5kL29yIG90aGVyIG1hdGVyaWFscyBwcm92aWRlZCB3aXRoIHRoZSBkaXN0cmlidXRpb24uXG5cbiAgICAgMy4gVGhlIG5hbWVzIG9mIGl0cyBjb250cmlidXRvcnMgbWF5IG5vdCBiZSB1c2VkIHRvIGVuZG9yc2Ugb3IgcHJvbW90ZVxuICAgICAgICBwcm9kdWN0cyBkZXJpdmVkIGZyb20gdGhpcyBzb2Z0d2FyZSB3aXRob3V0IHNwZWNpZmljIHByaW9yIHdyaXR0ZW5cbiAgICAgICAgcGVybWlzc2lvbi5cblxuICAgVEhJUyBTT0ZUV0FSRSBJUyBQUk9WSURFRCBCWSBUSEUgQ09QWVJJR0hUIEhPTERFUlMgQU5EIENPTlRSSUJVVE9SU1xuICAgXCJBUyBJU1wiIEFORCBBTlkgRVhQUkVTUyBPUiBJTVBMSUVEIFdBUlJBTlRJRVMsIElOQ0xVRElORywgQlVUIE5PVFxuICAgTElNSVRFRCBUTywgVEhFIElNUExJRUQgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFkgQU5EIEZJVE5FU1MgRk9SXG4gICBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkUgRElTQ0xBSU1FRC4gIElOIE5PIEVWRU5UIFNIQUxMIFRIRSBDT1BZUklHSFQgT1dORVIgT1JcbiAgIENPTlRSSUJVVE9SUyBCRSBMSUFCTEUgRk9SIEFOWSBESVJFQ1QsIElORElSRUNULCBJTkNJREVOVEFMLCBTUEVDSUFMLFxuICAgRVhFTVBMQVJZLCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgKElOQ0xVRElORywgQlVUIE5PVCBMSU1JVEVEIFRPLFxuICAgUFJPQ1VSRU1FTlQgT0YgU1VCU1RJVFVURSBHT09EUyBPUiBTRVJWSUNFUzsgTE9TUyBPRiBVU0UsIERBVEEsIE9SXG4gICBQUk9GSVRTOyBPUiBCVVNJTkVTUyBJTlRFUlJVUFRJT04pIEhPV0VWRVIgQ0FVU0VEIEFORCBPTiBBTlkgVEhFT1JZIE9GXG4gICBMSUFCSUxJVFksIFdIRVRIRVIgSU4gQ09OVFJBQ1QsIFNUUklDVCBMSUFCSUxJVFksIE9SIFRPUlQgKElOQ0xVRElOR1xuICAgTkVHTElHRU5DRSBPUiBPVEhFUldJU0UpIEFSSVNJTkcgSU4gQU5ZIFdBWSBPVVQgT0YgVEhFIFVTRSBPRiBUSElTXG4gICBTT0ZUV0FSRSwgRVZFTiBJRiBBRFZJU0VEIE9GIFRIRSBQT1NTSUJJTElUWSBPRiBTVUNIIERBTUFHRS5cblxuXG4gICBBbnkgZmVlZGJhY2sgaXMgdmVyeSB3ZWxjb21lLlxuICAgaHR0cDovL3d3dy5tYXRoLnNjaS5oaXJvc2hpbWEtdS5hYy5qcC9+bS1tYXQvTVQvZW10Lmh0bWxcbiAgIGVtYWlsOiBtLW1hdCBAIG1hdGguc2NpLmhpcm9zaGltYS11LmFjLmpwIChyZW1vdmUgc3BhY2UpXG4qL1xuXG52YXIgTWVyc2VubmVUd2lzdGVyID0gZnVuY3Rpb24oc2VlZCkge1xuXHRpZiAoc2VlZCA9PSB1bmRlZmluZWQpIHtcblx0XHRzZWVkID0gbmV3IERhdGUoKS5nZXRUaW1lKCk7XG5cdH1cblxuXHQvKiBQZXJpb2QgcGFyYW1ldGVycyAqL1xuXHR0aGlzLk4gPSA2MjQ7XG5cdHRoaXMuTSA9IDM5Nztcblx0dGhpcy5NQVRSSVhfQSA9IDB4OTkwOGIwZGY7ICAgLyogY29uc3RhbnQgdmVjdG9yIGEgKi9cblx0dGhpcy5VUFBFUl9NQVNLID0gMHg4MDAwMDAwMDsgLyogbW9zdCBzaWduaWZpY2FudCB3LXIgYml0cyAqL1xuXHR0aGlzLkxPV0VSX01BU0sgPSAweDdmZmZmZmZmOyAvKiBsZWFzdCBzaWduaWZpY2FudCByIGJpdHMgKi9cblxuXHR0aGlzLm10ID0gbmV3IEFycmF5KHRoaXMuTik7IC8qIHRoZSBhcnJheSBmb3IgdGhlIHN0YXRlIHZlY3RvciAqL1xuXHR0aGlzLm10aT10aGlzLk4rMTsgLyogbXRpPT1OKzEgbWVhbnMgbXRbTl0gaXMgbm90IGluaXRpYWxpemVkICovXG5cblx0aWYgKHNlZWQuY29uc3RydWN0b3IgPT0gQXJyYXkpIHtcblx0XHR0aGlzLmluaXRfYnlfYXJyYXkoc2VlZCwgc2VlZC5sZW5ndGgpO1xuXHR9XG5cdGVsc2Uge1xuXHRcdHRoaXMuaW5pdF9zZWVkKHNlZWQpO1xuXHR9XG59XG5cbi8qIGluaXRpYWxpemVzIG10W05dIHdpdGggYSBzZWVkICovXG4vKiBvcmlnaW4gbmFtZSBpbml0X2dlbnJhbmQgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUuaW5pdF9zZWVkID0gZnVuY3Rpb24ocykge1xuXHR0aGlzLm10WzBdID0gcyA+Pj4gMDtcblx0Zm9yICh0aGlzLm10aT0xOyB0aGlzLm10aTx0aGlzLk47IHRoaXMubXRpKyspIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbdGhpcy5tdGktMV0gXiAodGhpcy5tdFt0aGlzLm10aS0xXSA+Pj4gMzApO1xuXHRcdHRoaXMubXRbdGhpcy5tdGldID0gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE4MTI0MzMyNTMpIDw8IDE2KSArIChzICYgMHgwMDAwZmZmZikgKiAxODEyNDMzMjUzKVxuXHRcdCsgdGhpcy5tdGk7XG5cdFx0LyogU2VlIEtudXRoIFRBT0NQIFZvbDIuIDNyZCBFZC4gUC4xMDYgZm9yIG11bHRpcGxpZXIuICovXG5cdFx0LyogSW4gdGhlIHByZXZpb3VzIHZlcnNpb25zLCBNU0JzIG9mIHRoZSBzZWVkIGFmZmVjdCAgICovXG5cdFx0Lyogb25seSBNU0JzIG9mIHRoZSBhcnJheSBtdFtdLiAgICAgICAgICAgICAgICAgICAgICAgICovXG5cdFx0LyogMjAwMi8wMS8wOSBtb2RpZmllZCBieSBNYWtvdG8gTWF0c3Vtb3RvICAgICAgICAgICAgICovXG5cdFx0dGhpcy5tdFt0aGlzLm10aV0gPj4+PSAwO1xuXHRcdC8qIGZvciA+MzIgYml0IG1hY2hpbmVzICovXG5cdH1cbn1cblxuLyogaW5pdGlhbGl6ZSBieSBhbiBhcnJheSB3aXRoIGFycmF5LWxlbmd0aCAqL1xuLyogaW5pdF9rZXkgaXMgdGhlIGFycmF5IGZvciBpbml0aWFsaXppbmcga2V5cyAqL1xuLyoga2V5X2xlbmd0aCBpcyBpdHMgbGVuZ3RoICovXG4vKiBzbGlnaHQgY2hhbmdlIGZvciBDKyssIDIwMDQvMi8yNiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5pbml0X2J5X2FycmF5ID0gZnVuY3Rpb24oaW5pdF9rZXksIGtleV9sZW5ndGgpIHtcblx0dmFyIGksIGosIGs7XG5cdHRoaXMuaW5pdF9zZWVkKDE5NjUwMjE4KTtcblx0aT0xOyBqPTA7XG5cdGsgPSAodGhpcy5OPmtleV9sZW5ndGggPyB0aGlzLk4gOiBrZXlfbGVuZ3RoKTtcblx0Zm9yICg7IGs7IGstLSkge1xuXHRcdHZhciBzID0gdGhpcy5tdFtpLTFdIF4gKHRoaXMubXRbaS0xXSA+Pj4gMzApXG5cdFx0dGhpcy5tdFtpXSA9ICh0aGlzLm10W2ldIF4gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE2NjQ1MjUpIDw8IDE2KSArICgocyAmIDB4MDAwMGZmZmYpICogMTY2NDUyNSkpKVxuXHRcdCsgaW5pdF9rZXlbal0gKyBqOyAvKiBub24gbGluZWFyICovXG5cdFx0dGhpcy5tdFtpXSA+Pj49IDA7IC8qIGZvciBXT1JEU0laRSA+IDMyIG1hY2hpbmVzICovXG5cdFx0aSsrOyBqKys7XG5cdFx0aWYgKGk+PXRoaXMuTikgeyB0aGlzLm10WzBdID0gdGhpcy5tdFt0aGlzLk4tMV07IGk9MTsgfVxuXHRcdGlmIChqPj1rZXlfbGVuZ3RoKSBqPTA7XG5cdH1cblx0Zm9yIChrPXRoaXMuTi0xOyBrOyBrLS0pIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbaS0xXSBeICh0aGlzLm10W2ktMV0gPj4+IDMwKTtcblx0XHR0aGlzLm10W2ldID0gKHRoaXMubXRbaV0gXiAoKCgoKHMgJiAweGZmZmYwMDAwKSA+Pj4gMTYpICogMTU2NjA4Mzk0MSkgPDwgMTYpICsgKHMgJiAweDAwMDBmZmZmKSAqIDE1NjYwODM5NDEpKVxuXHRcdC0gaTsgLyogbm9uIGxpbmVhciAqL1xuXHRcdHRoaXMubXRbaV0gPj4+PSAwOyAvKiBmb3IgV09SRFNJWkUgPiAzMiBtYWNoaW5lcyAqL1xuXHRcdGkrKztcblx0XHRpZiAoaT49dGhpcy5OKSB7IHRoaXMubXRbMF0gPSB0aGlzLm10W3RoaXMuTi0xXTsgaT0xOyB9XG5cdH1cblxuXHR0aGlzLm10WzBdID0gMHg4MDAwMDAwMDsgLyogTVNCIGlzIDE7IGFzc3VyaW5nIG5vbi16ZXJvIGluaXRpYWwgYXJyYXkgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweGZmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50ID0gZnVuY3Rpb24oKSB7XG5cdHZhciB5O1xuXHR2YXIgbWFnMDEgPSBuZXcgQXJyYXkoMHgwLCB0aGlzLk1BVFJJWF9BKTtcblx0LyogbWFnMDFbeF0gPSB4ICogTUFUUklYX0EgIGZvciB4PTAsMSAqL1xuXG5cdGlmICh0aGlzLm10aSA+PSB0aGlzLk4pIHsgLyogZ2VuZXJhdGUgTiB3b3JkcyBhdCBvbmUgdGltZSAqL1xuXHRcdHZhciBraztcblxuXHRcdGlmICh0aGlzLm10aSA9PSB0aGlzLk4rMSkgIC8qIGlmIGluaXRfc2VlZCgpIGhhcyBub3QgYmVlbiBjYWxsZWQsICovXG5cdFx0XHR0aGlzLmluaXRfc2VlZCg1NDg5KTsgIC8qIGEgZGVmYXVsdCBpbml0aWFsIHNlZWQgaXMgdXNlZCAqL1xuXG5cdFx0Zm9yIChraz0wO2trPHRoaXMuTi10aGlzLk07a2srKykge1xuXHRcdFx0eSA9ICh0aGlzLm10W2trXSZ0aGlzLlVQUEVSX01BU0spfCh0aGlzLm10W2trKzFdJnRoaXMuTE9XRVJfTUFTSyk7XG5cdFx0XHR0aGlzLm10W2trXSA9IHRoaXMubXRba2srdGhpcy5NXSBeICh5ID4+PiAxKSBeIG1hZzAxW3kgJiAweDFdO1xuXHRcdH1cblx0XHRmb3IgKDtrazx0aGlzLk4tMTtraysrKSB7XG5cdFx0XHR5ID0gKHRoaXMubXRba2tdJnRoaXMuVVBQRVJfTUFTSyl8KHRoaXMubXRba2srMV0mdGhpcy5MT1dFUl9NQVNLKTtcblx0XHRcdHRoaXMubXRba2tdID0gdGhpcy5tdFtraysodGhpcy5NLXRoaXMuTildIF4gKHkgPj4+IDEpIF4gbWFnMDFbeSAmIDB4MV07XG5cdFx0fVxuXHRcdHkgPSAodGhpcy5tdFt0aGlzLk4tMV0mdGhpcy5VUFBFUl9NQVNLKXwodGhpcy5tdFswXSZ0aGlzLkxPV0VSX01BU0spO1xuXHRcdHRoaXMubXRbdGhpcy5OLTFdID0gdGhpcy5tdFt0aGlzLk0tMV0gXiAoeSA+Pj4gMSkgXiBtYWcwMVt5ICYgMHgxXTtcblxuXHRcdHRoaXMubXRpID0gMDtcblx0fVxuXG5cdHkgPSB0aGlzLm10W3RoaXMubXRpKytdO1xuXG5cdC8qIFRlbXBlcmluZyAqL1xuXHR5IF49ICh5ID4+PiAxMSk7XG5cdHkgXj0gKHkgPDwgNykgJiAweDlkMmM1NjgwO1xuXHR5IF49ICh5IDw8IDE1KSAmIDB4ZWZjNjAwMDA7XG5cdHkgXj0gKHkgPj4+IDE4KTtcblxuXHRyZXR1cm4geSA+Pj4gMDtcbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweDdmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMSAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50MzEgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuICh0aGlzLnJhbmRvbV9pbnQoKT4+PjEpO1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDFdLXJlYWwtaW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfcmVhbDEgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2luY2wgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuIHRoaXMucmFuZG9tX2ludCgpKigxLjAvNDI5NDk2NzI5NS4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyLTEgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwxKS1yZWFsLWludGVydmFsICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbSA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gdGhpcy5yYW5kb21faW50KCkqKDEuMC80Mjk0OTY3Mjk2LjApO1xuXHQvKiBkaXZpZGVkIGJ5IDJeMzIgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiAoMCwxKS1yZWFsLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlYWwzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9leGNsID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiAodGhpcy5yYW5kb21faW50KCkgKyAwLjUpKigxLjAvNDI5NDk2NzI5Ni4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMSkgd2l0aCA1My1iaXQgcmVzb2x1dGlvbiovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlczUzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9sb25nID0gZnVuY3Rpb24oKSB7XG5cdHZhciBhPXRoaXMucmFuZG9tX2ludCgpPj4+NSwgYj10aGlzLnJhbmRvbV9pbnQoKT4+PjY7XG5cdHJldHVybihhKjY3MTA4ODY0LjArYikqKDEuMC85MDA3MTk5MjU0NzQwOTkyLjApO1xufVxuXG4vKiBUaGVzZSByZWFsIHZlcnNpb25zIGFyZSBkdWUgdG8gSXNha3UgV2FkYSwgMjAwMi8wMS8wOSBhZGRlZCAqL1xuXG5tb2R1bGUuZXhwb3J0cyA9IE1lcnNlbm5lVHdpc3RlcjtcbiIsICIvLyBpdm0gZG9lbnMndCBoYXZlIGEgY3J5cHRvIGltcGxlbWVudGF0aW9uLiBzaW5jZSB3ZSBicm93c2VyaWZ5IG1vZHVsZXMgYWxyZWFkeSwgdGhpcyBzaGltIGltcGxlbWVudHMgdGhlIGJyb3dzZXIgY3J5cHRvIGludGVyZmFjZS5cbi8vIGluc3BpcmVkIGJ5IGh0dHBzOi8vZ2l0aHViLmNvbS9rdW1hdmlzL3BvbHlmaWxsLWNyeXB0by5nZXRyYW5kb212YWx1ZXMvYmxvYi9tYXN0ZXIvaW5kZXguanNcblxudmFyIE1lcnNlbm5lVHdpc3RlciA9IHJlcXVpcmUoJ21lcnNlbm5lLXR3aXN0ZXInKTtcblxudmFyIHR3aXN0ZXIgPSBuZXcgTWVyc2VubmVUd2lzdGVyKE1hdGgucmFuZG9tKCkgKiBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUik7XG5cbmZ1bmN0aW9uIGdldFJhbmRvbVZhbHVlcyhhYnYpIHtcbiAgdmFyIGwgPSBhYnYubGVuZ3RoO1xuICB3aGlsZSAobC0tKSB7XG4gICAgYWJ2W2xdID0gTWF0aC5mbG9vcihyYW5kb21GbG9hdCgpICogMjU2KTtcbiAgfVxuICByZXR1cm4gYWJ2O1xufVxuXG5mdW5jdGlvbiByYW5kb21GbG9hdCgpIHtcbiAgcmV0dXJuIHR3aXN0ZXIucmFuZG9tKCk7XG59XG5cbmV4cG9ydCBjb25zdCBjcnlwdG8gPSB7XG4gIGdldFJhbmRvbVZhbHVlcyxcbn07XG5cbi8vIGVzYnVpbGQgaXNuJ3QgaW5qZWN0aW5nIHRoZSBzaGltIGV4cG9ydHMgaW50byBnbG9iYWwuIGluIHRoaXMgcGFydGljdWxhciBjYXNlLCBjcnlwdG9cbi8vIGxpYnJhcnkgaXMgdXN1YWxseSB1c2VkIGFzIGdsb2JhbC5jcnlwdG8gd2hpY2ggcmV0dXJucyB1bmRlZmluZWQgb3RoZXJ3aXNlLlxuLy9cbi8vIGFsdGVybmF0aXZlbHkgYSBmZXcgb3RoZXIgYXBwcm9hY2hlcyBhcmUgdHJpZWQ6XG4vLyAtIHNoaW0gZ2xvYmFsOiB3aGljaCBkb2Vzbid0IHdvcmsgd2l0aCBWTSBzb21laG93IHNpbmNlIHRoZSBWTSBtYW5hZ2VzIGNvbnRleHQuZ2xvYmFsIHdoaWNoXG4vLyAgIHNlZW1zIGEgZGlmZmVyZW50IG9iamVjdCBmcm9tIHRoZSBnbG9iYWwgaGVyZS4gY2F1c2luZyBtYW5pZmVzdCB0byBiZSB1bmRlZmluZWQuXG4vLyAtIHVzZSBlc2J1aWxkIGRlZmluZSBnbG9iYWwuY3J5cHRvOiBjcnlwdG8uIGRpZG4ndCB3b3JrLlxuLy8gLSBodHRwczovL2dpdGh1Yi5jb20vZXZhbncvZXNidWlsZC9pc3N1ZXMvMjk2IERpZG4ndCB3b3JrIHNpbmNlIHdlIGJhbm5lZCBldmFsIGluIFZNLlxuLy9cbi8vIExhc3RseSwgd2UgY2FuIG1vdmUgdGhpcyBzaGltIHRvIHRodW5rIGJ1bmRsZSBhbmQgcmVnaXN0ZXIgaXQgaW50byBnbG9iYWwgZnJvbSB0aGUgdGh1bmsgYnVuZGxlLlxuLy8gSXQgaGFzIHRoZSBzYW1lIHNpZGUgZWZmZWN0IG9mIHRoZSBzaGltIHRob3VnaC5cbi8vXG4vLyBwbGVhc2Ugbm90ZSB0aGF0IHRoaXMgY2F1c2VzIGEgZ2xvYmFsIGxlYWsgYW5kIG5lZWRzIGJlIGlnbm9yZWQgaW4gc29tZSBjb25maWdzLlxuLy8gTm9kZSAxOSBoYXMgbmF0aXZlIHN1cHBvcnQgZm9yIHRoZSBjcnlwdG8gbW9kdWxlLlxuaWYgKCFnbG9iYWwuY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXMpIHtcbiAgZ2xvYmFsLmNyeXB0byA9IGNyeXB0bztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuSHR0cFN0YXR1c0NvZGUgPSBleHBvcnRzLlNjcmVlbkFubm90YXRpb25UeXBlID0gZXhwb3J0cy5Lbm93bGVkZ2VUb29sU291cmNlVHlwZSA9IGV4cG9ydHMuVG9vbFR5cGUgPSBleHBvcnRzLlN5bmNJbnRlcnZhbCA9IGV4cG9ydHMuUXVvdGFMaW1pdFR5cGUgPSBleHBvcnRzLkZlYXR1cmVTZXQgPSBleHBvcnRzLlJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyA9IGV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IGV4cG9ydHMuUGFja0NhdGVnb3J5ID0gdm9pZCAwO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgUGFja0NhdGVnb3J5O1xuKGZ1bmN0aW9uIChQYWNrQ2F0ZWdvcnkpIHtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJDUk1cIl0gPSBcIkNSTVwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNhbGVuZGFyXCJdID0gXCJDYWxlbmRhclwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNvbW11bmljYXRpb25cIl0gPSBcIkNvbW11bmljYXRpb25cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEYXRhU3RvcmFnZVwiXSA9IFwiRGF0YVN0b3JhZ2VcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEZXNpZ25cIl0gPSBcIkRlc2lnblwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkZpbmFuY2lhbFwiXSA9IFwiRmluYW5jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRnVuXCJdID0gXCJGdW5cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJHZW9cIl0gPSBcIkdlb1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIklUXCJdID0gXCJJVFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk1hdGhlbWF0aWNzXCJdID0gXCJNYXRoZW1hdGljc1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk9yZ2FuaXphdGlvblwiXSA9IFwiT3JnYW5pemF0aW9uXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiUmVjcnVpdGluZ1wiXSA9IFwiUmVjcnVpdGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNob3BwaW5nXCJdID0gXCJTaG9wcGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNvY2lhbFwiXSA9IFwiU29jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiU3BvcnRzXCJdID0gXCJTcG9ydHNcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJUcmF2ZWxcIl0gPSBcIlRyYXZlbFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIldlYXRoZXJcIl0gPSBcIldlYXRoZXJcIjtcbn0pKFBhY2tDYXRlZ29yeSB8fCAoZXhwb3J0cy5QYWNrQ2F0ZWdvcnkgPSBQYWNrQ2F0ZWdvcnkgPSB7fSkpO1xuLyoqXG4gKiBBdXRoZW50aWNhdGlvbiB0eXBlcyBzdXBwb3J0ZWQgYnkgQ29kYSBQYWNrcy5cbiAqXG4gKiBAc2VlIFtBdXRoZW50aWNhdGluZyB3aXRoIG90aGVyIHNlcnZpY2VzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvYXV0aGVudGljYXRpb24vKVxuICogQHNlZSBbQXV0aGVudGljYXRpb24gc2FtcGxlc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9zYW1wbGVzL3RvcGljL2F1dGhlbnRpY2F0aW9uLylcbiAqL1xudmFyIEF1dGhlbnRpY2F0aW9uVHlwZTtcbihmdW5jdGlvbiAoQXV0aGVudGljYXRpb25UeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoaXMgcGFjayBkb2VzIG5vdCB1c2UgYXV0aGVudGljYXRpb24uIFlvdSBtYXkgYWxzbyBvbWl0IGFuIGF1dGhlbnRpY2F0aW9uIGRlY2xhcmF0aW9uIGVudGlyZWx5LlxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk5vbmVcIl0gPSBcIk5vbmVcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYW4gSFRUUCBoZWFkZXIgb2YgdGhlIGZvcm0gYEF1dGhvcml6YXRpb246IEJlYXJlciA8dG9rZW4+YC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEhlYWRlckJlYXJlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiSGVhZGVyQmVhcmVyVG9rZW5cIl0gPSBcIkhlYWRlckJlYXJlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGFuIEhUVFAgaGVhZGVyIHdpdGggYSBjdXN0b20gbmFtZSBhbmQgdG9rZW4gcHJlZml4IHRoYXQgeW91IHNwZWNpZnkuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21IZWFkZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkN1c3RvbUhlYWRlclRva2VuXCJdID0gXCJDdXN0b21IZWFkZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSBIVFRQIGhlYWRlcnMgdGhhdCB5b3Ugc3BlY2lmeS5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIE11bHRpSGVhZGVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aUhlYWRlclRva2VuXCJdID0gXCJNdWx0aUhlYWRlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGEgdG9rZW4gdGhhdCBpcyBwYXNzZWQgYXMgYSBVUkwgcGFyYW1ldGVyIHdpdGggZWFjaCByZXF1ZXN0LCBlLmcuXG4gICAgICogYGh0dHBzOi8vZXhhbXBsZS5jb20vYXBpP3BhcmFtTmFtZT10b2tlbmAuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJRdWVyeVBhcmFtVG9rZW5cIl0gPSBcIlF1ZXJ5UGFyYW1Ub2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSB0b2tlbnMsIGVhY2ggcGFzc2VkIGFzIGEgZGlmZmVyZW50IFVSTCBwYXJhbWV0ZXIsIGUuZy5cbiAgICAgKiBgaHR0cHM6Ly9leGFtcGxlLmNvbS9hcGk/cGFyYW0xPXRva2VuMSZwYXJhbTI9dG9rZW4yYFxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgTXVsdGlRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aVF1ZXJ5UGFyYW1Ub2tlblwiXSA9IFwiTXVsdGlRdWVyeVBhcmFtVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyLiBUaGlzIGlzIHRoZSBtb3N0IGNvbW1vbiB0eXBlIG9mIE9BdXRoMiwgd2hpY2ggaW52b2x2ZXMgdGhlIHVzZXIgYXBwcm92aW5nIGFjY2VzcyB0b1xuICAgICAqIHRoZWlyIGFjY291bnQgYmVmb3JlIGJlaW5nIGdyYW50ZWQgYSB0b2tlbi5cbiAgICAgKiBUaGUgQVBJIG11c3QgdXNlIGEgKGxhcmdlbHkpIHN0YW5kYXJkcy1jb21wbGlhbnQgaW1wbGVtZW50YXRpb24gb2YgT0F1dGgyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyXCJdID0gXCJPQXV0aDJcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscy4gVGhpcyBpcyBhIGxlc3MgY29tbW9uIHR5cGUgb2YgT0F1dGgyLFxuICAgICAqIHdoaWNoIGludm9sdmVzIGV4Y2hhbmdpbmcgYSBjbGllbnQgSUQgYW5kIHNlY3JldCBmb3IgYSB0ZW1wb3JhcnkgYWNjZXNzIHRva2VuLlxuICAgICAqXG4gICAgICogQHNlZSBbT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscyBzcGVjXShodHRwczovL29hdXRoLm5ldC8yL2dyYW50LXR5cGVzL2NsaWVudC1jcmVkZW50aWFscy8pXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHN9XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHNcIl0gPSBcIk9BdXRoMkNsaWVudENyZWRlbnRpYWxzXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIEhUVFAgQmFzaWMgYXV0aG9yaXphdGlvbi4gVGhlIHVzZXIgcHJvdmlkZXMgYSB1c2VybmFtZSBhbmQgcGFzc3dvcmRcbiAgICAgKiAoc29tZXRpbWVzIG9wdGlvbmFsKSB3aGljaCBhcmUgaW5jbHVkZWQgYXMgYW4gSFRUUCBoZWFkZXIgYWNjb3JkaW5nIHRvIHRoZSBCYXNpYyBhdXRoIHN0YW5kYXJkLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgV2ViQmFzaWNBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJXZWJCYXNpY1wiXSA9IFwiV2ViQmFzaWNcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgaW4gYSBjdXN0b20gd2F5IGJ5IGhhdmluZyBvbmUgb3IgbW9yZSBhcmJpdHJhcnkgc2VjcmV0IHZhbHVlcyBpbnNlcnRlZCBpbnRvIHRoZSByZXF1ZXN0IFVSTCwgYm9keSxcbiAgICAgKiBoZWFkZXJzLCBvciB0aGUgZm9ybSBkYXRhIHVzaW5nIHRlbXBsYXRlIHJlcGxhY2VtZW50LiBBcHByb3ZhbCBmcm9tIENvZGEgaXMgcmVxdWlyZWQuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDdXN0b21cIl0gPSBcIkN1c3RvbVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB0byBBbWF6b24gV2ViIFNlcnZpY2VzIHVzaW5nIGFuIElBTSBhY2Nlc3Mga2V5IGlkICYgc2VjcmV0IGFjY2VzcyBrZXkgcGFpci5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEFXU0FjY2Vzc0tleUF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkFXU0FjY2Vzc0tleVwiXSA9IFwiQVdTQWNjZXNzS2V5XCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHRvIEFtYXpvbiBXZWIgU2VydmljZXMgYnkgYXNzdW1pbmcgYW4gSUFNIHJvbGUuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBBV1NBc3N1bWVSb2xlQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQVdTQXNzdW1lUm9sZVwiXSA9IFwiQVdTQXNzdW1lUm9sZVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBhIENvZGEgUkVTVCBBUEkgdG9rZW4sIHNlbnQgYXMgYW4gSFRUUCBoZWFkZXIuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDb2RhQXBpQmVhcmVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDb2RhQXBpSGVhZGVyQmVhcmVyVG9rZW5cIl0gPSBcIkNvZGFBcGlIZWFkZXJCZWFyZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgR29vZ2xlRG9tYWluV2lkZURlbGVnYXRpb25BdXRoZW50aWNhdGlvbn1cbiAgICAgKiBUT0RPKG5lYWwpOiBVbmhpZGUuXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkdvb2dsZURvbWFpbldpZGVEZWxlZ2F0aW9uXCJdID0gXCJHb29nbGVEb21haW5XaWRlRGVsZWdhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgR29vZ2xlU2VydmljZUFjY291bnRBdXRoZW50aWNhdGlvbn1cbiAgICAgKiBUT0RPKG5lYWwpOiBVbmhpZGUuXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkdvb2dsZVNlcnZpY2VBY2NvdW50XCJdID0gXCJHb29nbGVTZXJ2aWNlQWNjb3VudFwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgVmFyaW91c0F1dGhlbnRpY2F0aW9ufVxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJWYXJpb3VzXCJdID0gXCJWYXJpb3VzXCI7XG59KShBdXRoZW50aWNhdGlvblR5cGUgfHwgKGV4cG9ydHMuQXV0aGVudGljYXRpb25UeXBlID0gQXV0aGVudGljYXRpb25UeXBlID0ge30pKTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgcG9zdC1hY2NvdW50LXNldHVwIHN0ZXAgdHlwZXMuIFNlZSB7QGxpbmsgUG9zdFNldHVwfS5cbiAqL1xudmFyIFBvc3RTZXR1cFR5cGU7XG4oZnVuY3Rpb24gKFBvc3RTZXR1cFR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBTZWUge0BsaW5rIFNldEVuZHBvaW50fS5cbiAgICAgKi9cbiAgICBQb3N0U2V0dXBUeXBlW1wiU2V0RW5kcG9pbnRcIl0gPSBcIlNldEVuZFBvaW50XCI7XG59KShQb3N0U2V0dXBUeXBlIHx8IChleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBQb3N0U2V0dXBUeXBlID0ge30pKTtcbi8qKlxuICogV2hlcmUgdG8gcGFzcyB0aGUgY2xpZW50IGNyZWRlbnRpYWxzIChjbGllbnQgSUQgYW5kIGNsaWVudCBzZWNyZXQpIHdoZW4gbWFraW5nIHRoZSBPQXV0aDIgdG9rZW5cbiAqIGV4Y2hhbmdlIHJlcXVlc3QuIFVzZWQgaW4ge0BsaW5rIE9BdXRoMkF1dGhlbnRpY2F0aW9uLmNyZWRlbnRpYWxzTG9jYXRpb259LlxuICovXG52YXIgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb247XG4oZnVuY3Rpb24gKFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uKSB7XG4gICAgLyoqXG4gICAgICogQWxsb3cgQ29kYSB0byBkZXRlcm1pbmUgdGhpcyBhdXRvbWF0aWNhbGx5LiBDdXJyZW50bHkgdGhhdCBtZWFucyBDb2RhIHRyaWVzIHBhc3NpbmcgdGhlXG4gICAgICogY3JlZGVudGlhbHMgaW4gdGhlIGJvZHkgZmlyc3QsIGFuZCBpZiB0aGF0IGZhaWxzIHRoZW4gdHJpZXMgcGFzc2luZyB0aGVtIGluIHRoZSBBdXRob3JpemF0aW9uXG4gICAgICogaGVhZGVyLlxuICAgICAqL1xuICAgIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uW1wiQXV0b21hdGljXCJdID0gXCJBdXRvbWF0aWNcIjtcbiAgICAvKipcbiAgICAgKiBUaGUgY3JlZGVudGlhbHMgYXJlIHBhc3NlZCBpbiB0aGUgYm9keSBvZiB0aGUgcmVxdWVzdCwgZW5jb2RlZCBhc1xuICAgICAqIGBhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWRgIGFsb25nIHdpdGggdGhlIG90aGVyIHBhcmFtZXRlcnMuXG4gICAgICovXG4gICAgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25bXCJCb2R5XCJdID0gXCJCb2R5XCI7XG4gICAgLyoqXG4gICAgICogVGhlIGNyZWRlbnRpYWxzIGFyZSBwYXNzZWQgaW4gdGhlIEF1dGhvcml6YXRpb24gaGVhZGVyIHVzaW5nIHRoZSBgQmFzaWNgIHNjaGVtZS5cbiAgICAgKi9cbiAgICBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbltcIkF1dGhvcml6YXRpb25IZWFkZXJcIl0gPSBcIkF1dGhvcml6YXRpb25IZWFkZXJcIjtcbn0pKFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uIHx8IChleHBvcnRzLlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0gVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSB7fSkpO1xuLyoqXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXM7XG4oZnVuY3Rpb24gKFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcykge1xuICAgIC8qKlxuICAgICAqIFJlZmVyZW5jZXMgdGhlIGRlZmF1bHQgdXNlciBhdXRoZW50aWNhdGlvbiBvZiB0aGUgcGFjay5cbiAgICAgKi9cbiAgICBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXNbXCJEZWZhdWx0XCJdID0gXCJkZWZhdWx0VXNlckF1dGhlbnRpY2F0aW9uXCI7XG4gICAgLyoqXG4gICAgICogUmVmZXJlbmNlcyB0aGUgc3lzdGVtIGF1dGhlbnRpY2F0aW9uIG9mIHRoZSBwYWNrLlxuICAgICAqL1xuICAgIFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lc1tcIlN5c3RlbVwiXSA9IFwic3lzdGVtQXV0aGVudGljYXRpb25cIjtcbn0pKFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyB8fCAoZXhwb3J0cy5SZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgPSBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgPSB7fSkpO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICogQGlnbm9yZVxuICovXG52YXIgRmVhdHVyZVNldDtcbihmdW5jdGlvbiAoRmVhdHVyZVNldCkge1xuICAgIEZlYXR1cmVTZXRbXCJCYXNpY1wiXSA9IFwiQmFzaWNcIjtcbiAgICBGZWF0dXJlU2V0W1wiUHJvXCJdID0gXCJQcm9cIjtcbiAgICBGZWF0dXJlU2V0W1wiVGVhbVwiXSA9IFwiVGVhbVwiO1xuICAgIEZlYXR1cmVTZXRbXCJFbnRlcnByaXNlXCJdID0gXCJFbnRlcnByaXNlXCI7XG59KShGZWF0dXJlU2V0IHx8IChleHBvcnRzLkZlYXR1cmVTZXQgPSBGZWF0dXJlU2V0ID0ge30pKTtcbi8qKlxuICogQGlnbm9yZVxuICogQGRlcHJlY2F0ZWRcbiAqL1xudmFyIFF1b3RhTGltaXRUeXBlO1xuKGZ1bmN0aW9uIChRdW90YUxpbWl0VHlwZSkge1xuICAgIFF1b3RhTGltaXRUeXBlW1wiQWN0aW9uXCJdID0gXCJBY3Rpb25cIjtcbiAgICBRdW90YUxpbWl0VHlwZVtcIkdldHRlclwiXSA9IFwiR2V0dGVyXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJTeW5jXCJdID0gXCJTeW5jXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJNZXRhZGF0YVwiXSA9IFwiTWV0YWRhdGFcIjtcbn0pKFF1b3RhTGltaXRUeXBlIHx8IChleHBvcnRzLlF1b3RhTGltaXRUeXBlID0gUXVvdGFMaW1pdFR5cGUgPSB7fSkpO1xuLyoqXG4gKiBAaWdub3JlXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgU3luY0ludGVydmFsO1xuKGZ1bmN0aW9uIChTeW5jSW50ZXJ2YWwpIHtcbiAgICBTeW5jSW50ZXJ2YWxbXCJNYW51YWxcIl0gPSBcIk1hbnVhbFwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkRhaWx5XCJdID0gXCJEYWlseVwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkhvdXJseVwiXSA9IFwiSG91cmx5XCI7XG4gICAgU3luY0ludGVydmFsW1wiRXZlcnlUZW5NaW51dGVzXCJdID0gXCJFdmVyeVRlbk1pbnV0ZXNcIjtcbn0pKFN5bmNJbnRlcnZhbCB8fCAoZXhwb3J0cy5TeW5jSW50ZXJ2YWwgPSBTeW5jSW50ZXJ2YWwgPSB7fSkpO1xuLyoqXG4gKiAgRGVmYXVsdCB0b29sIHR5cGVzIHN1cHBvcnRlZCBieSBDb2RhIFBhY2tzIGZvciBza2lsbCBkZWZpbml0aW9ucy5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIFRvb2xUeXBlO1xuKGZ1bmN0aW9uIChUb29sVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEFsbG93cyBmb3JtdWxhcyB3aXRoaW4gYSBwYWNrIHRvIGJlIHVzZWQgYXMgdG9vbHMuXG4gICAgICovXG4gICAgVG9vbFR5cGVbXCJQYWNrXCJdID0gXCJQYWNrXCI7XG4gICAgLyoqXG4gICAgICogQWxsb3dzIGtub3dsZWRnZSB0byBiZSB1c2VkIGFzIGEgdG9vbC5cbiAgICAgKi9cbiAgICBUb29sVHlwZVtcIktub3dsZWRnZVwiXSA9IFwiS25vd2xlZGdlXCI7XG4gICAgLyoqXG4gICAgICogQWxsb3dzIHNjcmVlbiBhbm5vdGF0aW9ucyB0byBiZSB1c2VkIGFzIHRvb2xzLlxuICAgICAqL1xuICAgIFRvb2xUeXBlW1wiU2NyZWVuQW5ub3RhdGlvblwiXSA9IFwiU2NyZWVuQW5ub3RhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIEFsbG93cyBhc3Npc3RhbnQgbWVzc2FnZXMgdG8gYmUgdXNlZCBhcyB0b29scy5cbiAgICAgKiBUaGlzIHRvb2wgaXMgZm9yIGludGVybmFsIHVzYWdlIG9ubHkuXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIFRvb2xUeXBlW1wiQXNzaXN0YW50TWVzc2FnZVwiXSA9IFwiQXNzaXN0YW50TWVzc2FnZVwiO1xufSkoVG9vbFR5cGUgfHwgKGV4cG9ydHMuVG9vbFR5cGUgPSBUb29sVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIGtub3dsZWRnZSBzb3VyY2UgdG8gdXNlLlxuICogQGhpZGRlblxuICovXG52YXIgS25vd2xlZGdlVG9vbFNvdXJjZVR5cGU7XG4oZnVuY3Rpb24gKEtub3dsZWRnZVRvb2xTb3VyY2VUeXBlKSB7XG4gICAgLyoqXG4gICAgICogVXNlIGFsbCBrbm93bGVkZ2UgZnJvbSB0aGUgcGFjay5cbiAgICAgKi9cbiAgICBLbm93bGVkZ2VUb29sU291cmNlVHlwZVtcIkdsb2JhbFwiXSA9IFwiR2xvYmFsXCI7XG4gICAgLyoqXG4gICAgICogVXNlIGtub3dsZWRnZSBmcm9tIGEgc3BlY2lmaWMgcGFjay5cbiAgICAgKi9cbiAgICBLbm93bGVkZ2VUb29sU291cmNlVHlwZVtcIlBhY2tcIl0gPSBcIlBhY2tcIjtcbn0pKEtub3dsZWRnZVRvb2xTb3VyY2VUeXBlIHx8IChleHBvcnRzLktub3dsZWRnZVRvb2xTb3VyY2VUeXBlID0gS25vd2xlZGdlVG9vbFNvdXJjZVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBzY3JlZW4gYW5ub3RhdGlvbiBzb3VyY2UgdG8gdXNlLlxuICogQGhpZGRlblxuICovXG52YXIgU2NyZWVuQW5ub3RhdGlvblR5cGU7XG4oZnVuY3Rpb24gKFNjcmVlbkFubm90YXRpb25UeXBlKSB7XG4gICAgLyoqXG4gICAgICogVXNlIHNjcmVlbiBhbm5vdGF0aW9uIGZvciB0ZXh0IHJld3JpdGluZy5cbiAgICAgKi9cbiAgICBTY3JlZW5Bbm5vdGF0aW9uVHlwZVtcIlJld3JpdGVcIl0gPSBcIlJld3JpdGVcIjtcbiAgICAvKipcbiAgICAgKiBVc2Ugc2NyZWVuIGFubm90YXRpb24gZm9yIGd1aWRlLlxuICAgICAqL1xuICAgIFNjcmVlbkFubm90YXRpb25UeXBlW1wiR3VpZGVcIl0gPSBcIkd1aWRlXCI7XG59KShTY3JlZW5Bbm5vdGF0aW9uVHlwZSB8fCAoZXhwb3J0cy5TY3JlZW5Bbm5vdGF0aW9uVHlwZSA9IFNjcmVlbkFubm90YXRpb25UeXBlID0ge30pKTtcbnZhciBIdHRwU3RhdHVzQ29kZTtcbihmdW5jdGlvbiAoSHR0cFN0YXR1c0NvZGUpIHtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk9rXCJdID0gMjAwXSA9IFwiT2tcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkNyZWF0ZWRcIl0gPSAyMDFdID0gXCJDcmVhdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJBY2NlcHRlZFwiXSA9IDIwMl0gPSBcIkFjY2VwdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb0NvbnRlbnRcIl0gPSAyMDRdID0gXCJOb0NvbnRlbnRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk1vdmVkUGVybWFuZW50bHlcIl0gPSAzMDFdID0gXCJNb3ZlZFBlcm1hbmVudGx5XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJSZWRpcmVjdEZvdW5kXCJdID0gMzAyXSA9IFwiUmVkaXJlY3RGb3VuZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGVybWFuZW50UmVkaXJlY3RcIl0gPSAzMDhdID0gXCJQZXJtYW5lbnRSZWRpcmVjdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQmFkUmVxdWVzdFwiXSA9IDQwMF0gPSBcIkJhZFJlcXVlc3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlVuYXV0aG9yaXplZFwiXSA9IDQwMV0gPSBcIlVuYXV0aG9yaXplZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bWVudFJlcXVpcmVkXCJdID0gNDAyXSA9IFwiUGF5bWVudFJlcXVpcmVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJGb3JiaWRkZW5cIl0gPSA0MDNdID0gXCJGb3JiaWRkZW5cIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEZvdW5kXCJdID0gNDA0XSA9IFwiTm90Rm91bmRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEFjY2VwdGFibGVcIl0gPSA0MDZdID0gXCJOb3RBY2NlcHRhYmxlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDb25mbGljdFwiXSA9IDQwOV0gPSBcIkNvbmZsaWN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJHb25lXCJdID0gNDEwXSA9IFwiR29uZVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bG9hZFRvb0xhcmdlXCJdID0gNDEzXSA9IFwiUGF5bG9hZFRvb0xhcmdlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJVbnByb2Nlc3NhYmxlRW50aXR5XCJdID0gNDIyXSA9IFwiVW5wcm9jZXNzYWJsZUVudGl0eVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTG9ja2VkXCJdID0gNDIzXSA9IFwiTG9ja2VkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDbGllbnRDbG9zZWRSZXF1ZXN0XCJdID0gNDk5XSA9IFwiQ2xpZW50Q2xvc2VkUmVxdWVzdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm90SW1wbGVtZW50ZWRcIl0gPSA1MDFdID0gXCJOb3RJbXBsZW1lbnRlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiVG9vTWFueVJlcXVlc3RzXCJdID0gNDI5XSA9IFwiVG9vTWFueVJlcXVlc3RzXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJJbnRlcm5hbFNlcnZlclwiXSA9IDUwMF0gPSBcIkludGVybmFsU2VydmVyXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJCYWRHYXRld2F5XCJdID0gNTAyXSA9IFwiQmFkR2F0ZXdheVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiU2VydmljZVVuYXZhaWxhYmxlXCJdID0gNTAzXSA9IFwiU2VydmljZVVuYXZhaWxhYmxlXCI7XG59KShIdHRwU3RhdHVzQ29kZSB8fCAoZXhwb3J0cy5IdHRwU3RhdHVzQ29kZSA9IEh0dHBTdGF0dXNDb2RlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuVGFibGVSb2xlID0gZXhwb3J0cy5PcHRpb25zVHlwZSA9IGV4cG9ydHMuRnV0dXJlTGl2ZURhdGVzID0gZXhwb3J0cy5QYXN0TGl2ZURhdGVzID0gZXhwb3J0cy5BbGxQcmVjYW5uZWREYXRlcyA9IGV4cG9ydHMuUHJlY2FubmVkRGF0ZSA9IGV4cG9ydHMuRnJvbU5vd0RhdGVSYW5nZXMgPSBleHBvcnRzLlBhc3RMaXZlRGF0ZVJhbmdlcyA9IGV4cG9ydHMuVW50aWxOb3dEYXRlUmFuZ2VzID0gZXhwb3J0cy5QcmVjYW5uZWREYXRlUmFuZ2UgPSBleHBvcnRzLmlzU3luY0V4ZWN1dGlvbkNvbnRleHQgPSBleHBvcnRzLkludm9jYXRpb25Tb3VyY2UgPSBleHBvcnRzLkludm9jYXRpb25FcnJvclR5cGUgPSBleHBvcnRzLlBlcm1pc3Npb25TeW5jTW9kZSA9IGV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBleHBvcnRzLk5ldHdvcmtDb25uZWN0aW9uID0gZXhwb3J0cy5Db25uZWN0aW9uUmVxdWlyZW1lbnQgPSBleHBvcnRzLlBhcmFtZXRlclR5cGVJbnB1dE1hcCA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IGV4cG9ydHMuZmlsZUFycmF5ID0gZXhwb3J0cy5pbWFnZUFycmF5ID0gZXhwb3J0cy5odG1sQXJyYXkgPSBleHBvcnRzLmRhdGVBcnJheSA9IGV4cG9ydHMuYm9vbGVhbkFycmF5ID0gZXhwb3J0cy5udW1iZXJBcnJheSA9IGV4cG9ydHMuc3RyaW5nQXJyYXkgPSBleHBvcnRzLmlzQXJyYXlUeXBlID0gZXhwb3J0cy5UeXBlID0gdm9pZCAwO1xuLyoqXG4gKiBNYXJrZXJzIHVzZWQgaW50ZXJuYWxseSB0byByZXByZXNlbnQgZGF0YSB0eXBlcyBmb3IgcGFyYW1ldGVycyBhbmQgcmV0dXJuIHZhbHVlcy5cbiAqIEl0IHNob3VsZCBub3QgYmUgbmVjZXNzYXJ5IHRvIGV2ZXIgdXNlIHRoZXNlIHZhbHVlcyBkaXJlY3RseS5cbiAqXG4gKiBXaGVuIGRlZmluaW5nIGEgcGFyYW1ldGVyLCB1c2Uge0BsaW5rIFBhcmFtZXRlclR5cGV9LiBXaGVuIGRlZmluaW5nXG4gKiBhIGZvcm11bGEgcmV0dXJuIHZhbHVlLCBvciBwcm9wZXJ0aWVzIHdpdGhpbiBhbiBvYmplY3QgcmV0dXJuIHZhbHVlLFxuICogdXNlIHtAbGluayBWYWx1ZVR5cGV9LlxuICovXG52YXIgVHlwZTtcbihmdW5jdGlvbiAoVHlwZSkge1xuICAgIFR5cGVbVHlwZVtcInN0cmluZ1wiXSA9IDBdID0gXCJzdHJpbmdcIjtcbiAgICBUeXBlW1R5cGVbXCJudW1iZXJcIl0gPSAxXSA9IFwibnVtYmVyXCI7XG4gICAgVHlwZVtUeXBlW1wib2JqZWN0XCJdID0gMl0gPSBcIm9iamVjdFwiO1xuICAgIFR5cGVbVHlwZVtcImJvb2xlYW5cIl0gPSAzXSA9IFwiYm9vbGVhblwiO1xuICAgIFR5cGVbVHlwZVtcImRhdGVcIl0gPSA0XSA9IFwiZGF0ZVwiO1xuICAgIFR5cGVbVHlwZVtcImh0bWxcIl0gPSA1XSA9IFwiaHRtbFwiO1xuICAgIFR5cGVbVHlwZVtcImltYWdlXCJdID0gNl0gPSBcImltYWdlXCI7XG4gICAgVHlwZVtUeXBlW1wiZmlsZVwiXSA9IDddID0gXCJmaWxlXCI7XG4gICAgVHlwZVtUeXBlW1wibWFya2Rvd25cIl0gPSA4XSA9IFwibWFya2Rvd25cIjtcbiAgICBUeXBlW1R5cGVbXCJlbWFpbFwiXSA9IDldID0gXCJlbWFpbFwiO1xufSkoVHlwZSB8fCAoZXhwb3J0cy5UeXBlID0gVHlwZSA9IHt9KSk7XG5mdW5jdGlvbiBpc0FycmF5VHlwZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai50eXBlID09PSAnYXJyYXknICYmIHR5cGVvZiBvYmouaXRlbXMgPT09ICdudW1iZXInO1xufVxuZXhwb3J0cy5pc0FycmF5VHlwZSA9IGlzQXJyYXlUeXBlO1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLnN0cmluZ0FycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuc3RyaW5nLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5udW1iZXJBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLm51bWJlcixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuYm9vbGVhbkFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuYm9vbGVhbixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuZGF0ZUFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuZGF0ZSxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaHRtbEFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuaHRtbCxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaW1hZ2VBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmltYWdlLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5maWxlQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5maWxlLFxufTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgdHlwZXMgb2YgZm9ybXVsYSBwYXJhbWV0ZXJzLiBUaGVzZSBkZXNjcmliZSBDb2RhIHZhbHVlIHR5cGVzIChhcyBvcHBvc2VkIHRvIEphdmFTY3JpcHQgdmFsdWUgdHlwZXMpLlxuICovXG52YXIgUGFyYW1ldGVyVHlwZTtcbihmdW5jdGlvbiAoUGFyYW1ldGVyVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSB0ZXh0IHZhbHVlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTdHJpbmdcIl0gPSBcInN0cmluZ1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBudW1iZXIgdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk51bWJlclwiXSA9IFwibnVtYmVyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGJvb2xlYW4gdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgZGF0ZSB2YWx1ZSAod2hpY2ggaW5jbHVkZXMgdGltZSBhbmQgZGF0ZXRpbWUgdmFsdWVzKS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgaW1hZ2UuIFRoZSBwYWNrIGlzIHBhc3NlZCBhbiBpbWFnZSBVUkwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkltYWdlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBmaWxlLiBUaGUgcGFjayBpcyBwYXNzZWQgYSBmaWxlIFVSTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRmlsZVwiXSA9IFwiZmlsZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgZW1haWwgdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkVtYWlsXCJdID0gXCJlbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHRleHQgdmFsdWVzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTdHJpbmdBcnJheVwiXSA9IFwic3RyaW5nQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgU3RyaW5nQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlU3RyaW5nQXJyYXlcIl0gPSBcInNwYXJzZVN0cmluZ0FycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgbnVtYmVyIHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiTnVtYmVyQXJyYXlcIl0gPSBcIm51bWJlckFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIE51bWJlckFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZU51bWJlckFycmF5XCJdID0gXCJzcGFyc2VOdW1iZXJBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIGJvb2xlYW4gdmFsdWVzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJCb29sZWFuQXJyYXlcIl0gPSBcImJvb2xlYW5BcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBCb29sZWFuQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlQm9vbGVhbkFycmF5XCJdID0gXCJzcGFyc2VCb29sZWFuQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBlbWFpbCB2YWx1ZXMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkVtYWlsQXJyYXlcIl0gPSBcImVtYWlsQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgRW1haWxBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VFbWFpbEFycmF5XCJdID0gXCJzcGFyc2VFbWFpbEFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgZGF0ZSB2YWx1ZXMgKHdoaWNoIGluY2x1ZGVzIHRpbWUgYW5kIGRhdGV0aW1lIHZhbHVlcykuXG4gICAgICpcbiAgICAgKiBDdXJyZW50bHksIHdoZW4gc3VjaCBhIHBhcmFtZXRlciBpcyB1c2VkIHdpdGggYSBzeW5jIHRhYmxlIGZvcm11bGEgb3IgYW4gYWN0aW9uIGZvcm11bGFcbiAgICAgKiAoe0BsaW5rIEJhc2VGb3JtdWxhRGVmLmlzQWN0aW9ufSksIHdoaWNoIHdpbGwgZ2VuZXJhdGUgYSBidWlsZGVyIFVJIGZvciBzZWxlY3RpbmcgcGFyYW1ldGVycywgYSBkYXRlIGFycmF5XG4gICAgICogcGFyYW1ldGVyIHdpbGwgYWx3YXlzIHJlbmRlciBhcyBhIGRhdGUgcmFuZ2Ugc2VsZWN0b3IuIEEgZGF0ZSByYW5nZSB3aWxsIGFsd2F5cyBiZSBwYXNzZWQgdG8gYSBwYWNrIGZvcm11bGFcbiAgICAgKiBhcyBhIGxpc3Qgb2YgdHdvIGVsZW1lbnRzLCB0aGUgYmVnaW5uaW5nIG9mIHRoZSByYW5nZSBhbmQgdGhlIGVuZCBvZiB0aGUgcmFuZ2UuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkRhdGVBcnJheVwiXSA9IFwiZGF0ZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIERhdGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VEYXRlQXJyYXlcIl0gPSBcInNwYXJzZURhdGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxBcnJheVwiXSA9IFwiaHRtbEFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBIdG1sQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlSHRtbEFycmF5XCJdID0gXCJzcGFyc2VIdG1sQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBpbWFnZSB2YWx1ZXMuIFRoZSBwYWNrIGlzIHBhc3NlZCBhIGxpc3Qgb2YgaW1hZ2UgVVJMcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSW1hZ2VBcnJheVwiXSA9IFwiaW1hZ2VBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBJbWFnZUFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUltYWdlQXJyYXlcIl0gPSBcInNwYXJzZUltYWdlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBmaWxlIHZhbHVlcy4gVGhlIHBhY2sgaXMgcGFzc2VkIGEgbGlzdCBvZiBmaWxlIFVSTHMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkZpbGVBcnJheVwiXSA9IFwiZmlsZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEZpbGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VGaWxlQXJyYXlcIl0gPSBcInNwYXJzZUZpbGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93bkFycmF5XCJdID0gXCJtYXJrZG93bkFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBNYXJrZG93bkFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZU1hcmtkb3duQXJyYXlcIl0gPSBcInNwYXJzZU1hcmtkb3duQXJyYXlcIjtcbn0pKFBhcmFtZXRlclR5cGUgfHwgKGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IFBhcmFtZXRlclR5cGUgPSB7fSkpO1xuZXhwb3J0cy5QYXJhbWV0ZXJUeXBlSW5wdXRNYXAgPSB7XG4gICAgW1BhcmFtZXRlclR5cGUuU3RyaW5nXTogVHlwZS5zdHJpbmcsXG4gICAgW1BhcmFtZXRlclR5cGUuTnVtYmVyXTogVHlwZS5udW1iZXIsXG4gICAgW1BhcmFtZXRlclR5cGUuQm9vbGVhbl06IFR5cGUuYm9vbGVhbixcbiAgICBbUGFyYW1ldGVyVHlwZS5EYXRlXTogVHlwZS5kYXRlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkh0bWxdOiBUeXBlLmh0bWwsXG4gICAgW1BhcmFtZXRlclR5cGUuSW1hZ2VdOiBUeXBlLmltYWdlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkZpbGVdOiBUeXBlLmZpbGUsXG4gICAgW1BhcmFtZXRlclR5cGUuTWFya2Rvd25dOiBUeXBlLm1hcmtkb3duLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkVtYWlsXTogVHlwZS5lbWFpbCxcbiAgICBbUGFyYW1ldGVyVHlwZS5TdHJpbmdBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuc3RyaW5nIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuTnVtYmVyQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLm51bWJlciB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkJvb2xlYW5BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuYm9vbGVhbiB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkRhdGVBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuZGF0ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkh0bWxBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaHRtbCB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkltYWdlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmltYWdlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuRmlsZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5maWxlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuTWFya2Rvd25BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubWFya2Rvd24gfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5FbWFpbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5lbWFpbCB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZVN0cmluZ0FycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5zdHJpbmcsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VOdW1iZXJBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubnVtYmVyLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlQm9vbGVhbkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5ib29sZWFuLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlRGF0ZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5kYXRlLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSHRtbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5odG1sLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSW1hZ2VBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaW1hZ2UsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VGaWxlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmZpbGUsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VNYXJrZG93bkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5tYXJrZG93biwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZUVtYWlsQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmVtYWlsLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG59O1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiByZXF1aXJlbWVudCBzdGF0ZXMgZm9yIHdoZXRoZXIgYSBnaXZlbiBmb3JtdWxhIG9yIHN5bmMgdGFibGUgcmVxdWlyZXNcbiAqIGEgY29ubmVjdGlvbiAoYWNjb3VudCkgdG8gdXNlLlxuICovXG52YXIgQ29ubmVjdGlvblJlcXVpcmVtZW50O1xuKGZ1bmN0aW9uIChDb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhpcyBidWlsZGluZyBibG9jayBkb2VzIG5vdCBtYWtlIHVzZSBvZiBhbiBhY2NvdW50LlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIk5vbmVcIl0gPSBcIm5vbmVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhhdCB0aGlzIGJ1aWxkaW5nIGJsb2NrIGNhbiBiZSB1c2VkIHdpdGggb3Igd2l0aG91dCBhbiBhY2NvdW50LlxuICAgICAqXG4gICAgICogQW4gb3B0aW9uYWwgcGFyYW1ldGVyIHdpbGwgYmUgYWRkZWQgdG8gdGhlIGZvcm11bGEgKG9yIHN5bmMgZm9ybXVsYSkgZm9yIHRoZSBjYWxsaW5nIHVzZXJcbiAgICAgKiB0byBzcGVjaWZ5IGFuIGFjY291bnQgdG8gdXNlLlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIk9wdGlvbmFsXCJdID0gXCJvcHRpb25hbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGF0IHRoaXMgYnVpbGRpbmcgYmxvY2sgbXVzdCBiZSB1c2VkIHdpdGggYW4gYWNjb3VudC5cbiAgICAgKlxuICAgICAqIEEgcmVxdWlyZWQgcGFyYW1ldGVyIHdpbGwgYmUgYWRkZWQgdG8gdGhlIGZvcm11bGEgKG9yIHN5bmMgZm9ybXVsYSkgZm9yIHRoZSBjYWxsaW5nIHVzZXJcbiAgICAgKiB0byBzcGVjaWZ5IGFuIGFjY291bnQgdG8gdXNlLlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIlJlcXVpcmVkXCJdID0gXCJyZXF1aXJlZFwiO1xufSkoQ29ubmVjdGlvblJlcXVpcmVtZW50IHx8IChleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IENvbm5lY3Rpb25SZXF1aXJlbWVudCA9IHt9KSk7XG4vKiogQGRlcHJlY2F0ZWQgdXNlIGBDb25uZWN0aW9uUmVxdWlyZW1lbnRgIGluc3RlYWQgKi9cbnZhciBOZXR3b3JrQ29ubmVjdGlvbjtcbihmdW5jdGlvbiAoTmV0d29ya0Nvbm5lY3Rpb24pIHtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIk5vbmVcIl0gPSBcIm5vbmVcIjtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIk9wdGlvbmFsXCJdID0gXCJvcHRpb25hbFwiO1xuICAgIE5ldHdvcmtDb25uZWN0aW9uW1wiUmVxdWlyZWRcIl0gPSBcInJlcXVpcmVkXCI7XG59KShOZXR3b3JrQ29ubmVjdGlvbiB8fCAoZXhwb3J0cy5OZXR3b3JrQ29ubmVjdGlvbiA9IE5ldHdvcmtDb25uZWN0aW9uID0ge30pKTtcbi8qKiBUaGUgSFRUUCBtZXRob2RzICh2ZXJicykgc3VwcG9ydGVkIGJ5IHRoZSBmZXRjaGVyLiAqL1xuZXhwb3J0cy5WYWxpZEZldGNoTWV0aG9kcyA9IFsnR0VUJywgJ1BBVENIJywgJ1BPU1QnLCAnUFVUJywgJ0RFTEVURScsICdIRUFEJ107XG4vKipcbiAqIFRoZSBzeW5jIG1vZGUgb2YgdGhlIGN1cnJlbnQgc3luYy5cbiAqL1xudmFyIFBlcm1pc3Npb25TeW5jTW9kZTtcbihmdW5jdGlvbiAoUGVybWlzc2lvblN5bmNNb2RlKSB7XG4gICAgLyoqXG4gICAgICogSW4gZG9jIHN5bmNzIGFyZSBhbHdheXMgUGVyc29uYWwuXG4gICAgICogUGVyc29uYWwgYW5kIHNoYXJlZCBzeW5jcyBmb3IgQ29kYSBCcmFpbiBhcmUgUGVyc29uYWwuXG4gICAgICovXG4gICAgUGVybWlzc2lvblN5bmNNb2RlW1wiUGVyc29uYWxcIl0gPSBcIlBlcnNvbmFsXCI7XG4gICAgLyoqXG4gICAgICogSW4gQ29kYSBCcmFpbiwgaWYgdGhlIG9yZyBhZG1pbiBzZWxlY3RzIHRoYXQgYSBzeW5jIHNob3VsZCBtYXRjaFxuICAgICAqIHRoZSBwZXJtaXNzaW9ucyBvZiB0aGUgc291cmNlLCB0aGVuIHRoZSBzeW5jIHdpbGwgYmUgJ1Blcm1pc3Npb25Bd2FyZScuXG4gICAgICovXG4gICAgUGVybWlzc2lvblN5bmNNb2RlW1wiUGVybWlzc2lvbkF3YXJlXCJdID0gXCJQZXJtaXNzaW9uQXdhcmVcIjtcbn0pKFBlcm1pc3Npb25TeW5jTW9kZSB8fCAoZXhwb3J0cy5QZXJtaXNzaW9uU3luY01vZGUgPSBQZXJtaXNzaW9uU3luY01vZGUgPSB7fSkpO1xudmFyIEludm9jYXRpb25FcnJvclR5cGU7XG4oZnVuY3Rpb24gKEludm9jYXRpb25FcnJvclR5cGUpIHtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiVGltZW91dFwiXSA9IFwiVGltZW91dFwiO1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJSZXNwb25zZVRvb0xhcmdlXCJdID0gXCJSZXNwb25zZVRvb0xhcmdlXCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIkh0dHBTdGF0dXNFcnJvclwiXSA9IFwiSHR0cFN0YXR1c0Vycm9yXCI7XG4gICAgLyoqXG4gICAgICogQ291bGQgbWVhbiAzcmQgcGFydHkgQVBJIHJhdGUgbGltaXQgb3IgYSByYXRlIGxpbWl0IGltcG9zZWQgYnkgQ29kYS5cbiAgICAgKi9cbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiUmF0ZUxpbWl0RXhjZWVkZWRcIl0gPSBcIlJhdGVMaW1pdEV4Y2VlZGVkXCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlVua25vd25cIl0gPSBcIlVua25vd25cIjtcbn0pKEludm9jYXRpb25FcnJvclR5cGUgfHwgKGV4cG9ydHMuSW52b2NhdGlvbkVycm9yVHlwZSA9IEludm9jYXRpb25FcnJvclR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgSW52b2NhdGlvblNvdXJjZTtcbihmdW5jdGlvbiAoSW52b2NhdGlvblNvdXJjZSkge1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJCcmFpblwiXSA9IFwiQnJhaW5cIjtcbiAgICBJbnZvY2F0aW9uU291cmNlW1wiRG9jXCJdID0gXCJEb2NcIjtcbiAgICBJbnZvY2F0aW9uU291cmNlW1wiTmF0aXZlSW50ZWdyYXRpb25cIl0gPSBcIk5hdGl2ZUludGVncmF0aW9uXCI7XG59KShJbnZvY2F0aW9uU291cmNlIHx8IChleHBvcnRzLkludm9jYXRpb25Tb3VyY2UgPSBJbnZvY2F0aW9uU291cmNlID0ge30pKTtcbi8qKlxuICogQSBmdW5jdGlvbiB0byBjaGVjayBpZiBhIGdpdmVuIHtAbGluayBFeGVjdXRpb25Db250ZXh0fSBpcyBhIHtAbGluayBTeW5jRXhlY3V0aW9uQ29udGV4dH0uXG4gKi9cbmZ1bmN0aW9uIGlzU3luY0V4ZWN1dGlvbkNvbnRleHQoY29udGV4dCkge1xuICAgIHJldHVybiBjb250ZXh0Lmhhc093blByb3BlcnR5KCdzeW5jJykgJiYgY29udGV4dC5oYXNPd25Qcm9wZXJ0eSgnc3luY1N0YXRlU2VydmljZScpO1xufVxuZXhwb3J0cy5pc1N5bmNFeGVjdXRpb25Db250ZXh0ID0gaXNTeW5jRXhlY3V0aW9uQ29udGV4dDtcbi8vIEEgbWFwcGluZyBleGlzdHMgaW4gY29kYSB0aGF0IGFsbG93cyB0aGVzZSB0byBzaG93IHVwIGluIHRoZSBVSS5cbi8vIElmIGFkZGluZyBuZXcgdmFsdWVzIGhlcmUsIGFkZCB0aGVtIHRvIHRoYXQgbWFwcGluZyBhbmQgdmljZSB2ZXJzYS5cbi8qKlxuICogU3BlY2lhbCBcImxpdmVcIiBkYXRlIHJhbmdlIHZhbHVlcyB0aGF0IGNhbiBiZSB1c2VkIGFzIHRoZSB7QGxpbmsgUGFyYW1EZWYuc3VnZ2VzdGVkVmFsdWV9XG4gKiBmb3IgYSBkYXRlIGFycmF5IHBhcmFtZXRlci5cbiAqXG4gKiBEYXRlIGFycmF5IHBhcmFtZXRlcnMgYXJlIG1lYW50IHRvIHJlcHJlc2VudCBkYXRlIHJhbmdlcy4gQSBkYXRlIHJhbmdlIGNhblxuICogYmUgYSBmaXhlZCByYW5nZSwgZS5nLiBBcHJpbCAxLCAyMDIwIC0gTWF5IDE1LCAyMDIwLCBvciBpdCBjYW4gYmUgYSBcImxpdmVcIlxuICogcmFuZ2UsIGxpa2UgXCJsYXN0IDMwIGRheXNcIi5cbiAqXG4gKiBBdCBleGVjdXRpb24gdGltZSwgYSBkYXRlIHJhbmdlIHdpbGwgYWx3YXlzIGJlIHBhc3NlZCB0byBhIHBhY2sgYXMgYW5cbiAqIGFycmF5IG9mIHR3byBzcGVjaWZpYyBkYXRlcywgYnV0IGZvciBtYW55IHVzZSBjYXNlcywgaXQgaXMgbmVjZXNzYXJ5XG4gKiB0byBwcm92aWRlIGEgZGVmYXVsdCB2YWx1ZSB0aGF0IGlzIGEgXCJsaXZlXCIgcmFuZ2UgcmF0aGVyIHRoYW4gaGFyZGNvZGVkXG4gKiBvbmUuIEZvciBleGFtcGxlLCBpZiB5b3VyIHBhY2sgaGFzIGEgdGFibGUgdGhhdCBzeW5jcyByZWNlbnQgZW1haWxzLFxuICogeW91IG1pZ2h0IHdhbnQgdG8gaGF2ZSBhIGRhdGUgcmFuZ2UgcGFyYW1ldGVyIHRoYXQgZGVmYXVsdCB0b1xuICogXCJsYXN0IDcgZGF5c1wiLiBEZWZhdWx0aW5nIHRvIGEgaGFyZGNvZGVkIGRhdGUgcmFuZ2Ugd291bGQgbm90IGJlIHVzZWZ1bFxuICogYW5kIHJlcXVpcmluZyB0aGUgdXNlciB0byBhbHdheXMgc3BlY2lmeSBhIGRhdGUgcmFuZ2UgbWF5IGJlIGluY29udmVuaWVudC5cbiAqL1xudmFyIFByZWNhbm5lZERhdGVSYW5nZTtcbihmdW5jdGlvbiAoUHJlY2FubmVkRGF0ZVJhbmdlKSB7XG4gICAgLy8gUGFzdFxuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlllc3RlcmRheVwiXSA9IFwieWVzdGVyZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDdEYXlzXCJdID0gXCJsYXN0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzMERheXNcIl0gPSBcImxhc3RfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q5MERheXNcIl0gPSBcImxhc3RfOTBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QxODBEYXlzXCJdID0gXCJsYXN0XzE4MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDM2NURheXNcIl0gPSBcImxhc3RfMzY1X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0V2Vla1wiXSA9IFwibGFzdF93ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdE1vbnRoXCJdID0gXCJsYXN0X21vbnRoXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDNNb250aHNcIl0gPSBcImxhc3RfM19tb250aHNcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0Nk1vbnRoc1wiXSA9IFwibGFzdF82X21vbnRoc1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3RZZWFyXCJdID0gXCJsYXN0X3llYXJcIjtcbiAgICAvLyBQcmVzZW50XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVG9kYXlcIl0gPSBcInRvZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc1dlZWtcIl0gPSBcInRoaXNfd2Vla1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRoaXNNb250aFwiXSA9IFwidGhpc19tb250aFwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlllYXJUb0RhdGVcIl0gPSBcInllYXJfdG9fZGF0ZVwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRoaXNZZWFyXCJdID0gXCJ0aGlzX3llYXJcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0N0FuZE5leHQ3RGF5c1wiXSA9IFwibGFzdF83X2FuZF9uZXh0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzMEFuZE5leHQzMERheXNcIl0gPSBcImxhc3RfMzBfYW5kX25leHRfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q5MEFuZE5leHQ5MERheXNcIl0gPSBcImxhc3RfOTBfYW5kX25leHRfOTBfZGF5c1wiO1xuICAgIC8vIEZ1dHVyZVxuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRvbW9ycm93XCJdID0gXCJ0b21vcnJvd1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQ3RGF5c1wiXSA9IFwibmV4dF83X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0MzBEYXlzXCJdID0gXCJuZXh0XzMwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0OTBEYXlzXCJdID0gXCJuZXh0XzkwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0MTgwRGF5c1wiXSA9IFwibmV4dF8xODBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzNjVEYXlzXCJdID0gXCJuZXh0XzM2NV9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dFdlZWtcIl0gPSBcIm5leHRfd2Vla1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHRNb250aFwiXSA9IFwibmV4dF9tb250aFwiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzTW9udGhzXCJdID0gXCJuZXh0XzNfbW9udGhzXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDZNb250aHNcIl0gPSBcIm5leHRfNl9tb250aHNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0WWVhclwiXSA9IFwibmV4dF95ZWFyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgZGF0ZSByYW5nZSBiZWdpbm5pbmcgaW4gdGhlIHZlcnkgZGlzdGFudCBwYXN0IChlLmcuIDEvMS8xLCBha2EgMSBBLkQuKVxuICAgICAqIGFuZCBlbmRpbmcgaW4gdGhlIGRpc3RhbnQgZnV0dXJlIChlLmcuIDEyLzMxLzM5OTkpLiBFeGFjdCBkYXRlcyBhcmUgc3ViamVjdCB0byBjaGFuZ2UuXG4gICAgICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiRXZlcnl0aGluZ1wiXSA9IFwiZXZlcnl0aGluZ1wiO1xufSkoUHJlY2FubmVkRGF0ZVJhbmdlIHx8IChleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IFByZWNhbm5lZERhdGVSYW5nZSA9IHt9KSk7XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgd2hvc2UgZW5kIGRhdGVzIGFyZSB0b2RheS5cbiAqL1xuZXhwb3J0cy5VbnRpbE5vd0RhdGVSYW5nZXMgPSBbXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlRvZGF5LFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0N0RheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3QzMERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3Q5MERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3QxODBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0MzY1RGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuWWVhclRvRGF0ZSxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgdGhhdCBhcmUgdXNlZnVsIGZvciBmaWx0ZXJpbmcgZGF0YXNldHMgdGhhdCBkb24ndCBpbmNsdWRlXG4gKiBmdXR1cmUgZGF0ZXMuXG4gKi9cbmV4cG9ydHMuUGFzdExpdmVEYXRlUmFuZ2VzID0gW1xuICAgIC4uLmV4cG9ydHMuVW50aWxOb3dEYXRlUmFuZ2VzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5ZZXN0ZXJkYXksXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3RXZWVrLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0TW9udGgsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3RZZWFyLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5UaGlzV2VlayxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuVGhpc01vbnRoLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5UaGlzWWVhcixcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuRXZlcnl0aGluZyxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgd2hvc2Ugc3RhcnQgZGF0ZXMgYXJlIHRvZGF5LlxuICovXG5leHBvcnRzLkZyb21Ob3dEYXRlUmFuZ2VzID0gW1xuICAgIFByZWNhbm5lZERhdGVSYW5nZS5Ub2RheSxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTmV4dDdEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0MzBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0OTBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0MTgwRGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTmV4dDM2NURheXMsXG5dO1xuLyoqXG4gKiBTb21lIEFQSXMgcmVxdWlyZSByZWxhdGl2ZSBkYXRlcyBvbmx5LCBhc3N1bWluZyBcIm5vd1wiIGFzIGVpdGhlciB0aGUgc3RhcnQgb3IgZW5kIG9mIHRoZSBlZmZlY3RpdmUgcmFuZ2UuXG4gKiBCZWZvcmUgd2Ugc3VwcG9ydGVkIHtAbGluayBQYXJhbURlZi5hbGxvd2VkUHJlc2V0VmFsdWVzfSwgc29tZSBwYWNrcyBkZWNpZGVkIHRvIHVzZSBhIERhdGUgcGFyYW1ldGVyXG4gKiBmb3IgYW4gaW5wdXQgbGlrZSB0aGlzLCBiZWNhdXNlIG5vdCBhbGwge0BsaW5rIFByZWNhbm5lZERhdGVSYW5nZX0gdmFsdWVzIHdlcmUgdmFsaWQuXG4gKlxuICogV2Ugd2FudCBzdWNoIHBhY2tzIHRvIGJlIGFibGUgdG8gdXNlIHJlbGF0aXZlIGRhdGUgcmFuZ2VzIHdpdGhvdXQgbmVlZGluZyB0byBjaGFuZ2UgdGhlaXJcbiAqIHBhcmFtZXRlciB0eXBlLCB0byBtYWludGFpbiBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eS5cbiAqL1xudmFyIFByZWNhbm5lZERhdGU7XG4oZnVuY3Rpb24gKFByZWNhbm5lZERhdGUpIHtcbiAgICBQcmVjYW5uZWREYXRlW1wiVG9kYXlcIl0gPSBcInRvZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIlllc3RlcmRheVwiXSA9IFwieWVzdGVyZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIlRvbW9ycm93XCJdID0gXCJ0b21vcnJvd1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWdvN1wiXSA9IFwiN19kYXlzX2Fnb1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWdvMzBcIl0gPSBcIjMwX2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ285MFwiXSA9IFwiOTBfZGF5c19hZ29cIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FnbzE4MFwiXSA9IFwiMTgwX2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ28zNjVcIl0gPSBcIjM2NV9kYXlzX2Fnb1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQ3XCJdID0gXCI3X2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkMzBcIl0gPSBcIjMwX2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkOTBcIl0gPSBcIjkwX2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkMTgwXCJdID0gXCIxODBfZGF5c19haGVhZFwiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQzNjVcIl0gPSBcIjM2NV9kYXlzX2FoZWFkXCI7XG59KShQcmVjYW5uZWREYXRlIHx8IChleHBvcnRzLlByZWNhbm5lZERhdGUgPSBQcmVjYW5uZWREYXRlID0ge30pKTtcbmV4cG9ydHMuQWxsUHJlY2FubmVkRGF0ZXMgPSBPYmplY3QudmFsdWVzKFByZWNhbm5lZERhdGUpO1xuLyoqXG4gKiBUaGUgc2V0IG9mIGxpdmUvcHJlY2FubmVkIGRhdGVzIHRoYXQgYXJlIHRvZGF5IG9yIGVhcmxpZXIuXG4gKi9cbmV4cG9ydHMuUGFzdExpdmVEYXRlcyA9IFtcbiAgICBQcmVjYW5uZWREYXRlLlRvZGF5LFxuICAgIFByZWNhbm5lZERhdGUuWWVzdGVyZGF5LFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FnbzcsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvMzAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvOTAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvMTgwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FnbzM2NSxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgbGl2ZS9wcmVjYW5uZWQgZGF0ZXMgdGhhdCBhcmUgdG9kYXkgb3IgbGF0ZXIuXG4gKi9cbmV4cG9ydHMuRnV0dXJlTGl2ZURhdGVzID0gW1xuICAgIFByZWNhbm5lZERhdGUuVG9kYXksXG4gICAgUHJlY2FubmVkRGF0ZS5Ub21vcnJvdyxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBaGVhZDcsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWhlYWQzMCxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBaGVhZDkwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkMTgwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkMzY1LFxuXTtcbi8qKlxuICogQW4gZW51bSBkZWZpbmluZyBzcGVjaWFsIHR5cGVzIG9wdGlvbnMgaGFuZGxpbmcgZm9yIHByb3BlcnRpZXMuXG4gKi9cbnZhciBPcHRpb25zVHlwZTtcbihmdW5jdGlvbiAoT3B0aW9uc1R5cGUpIHtcbiAgICAvLyBUaGVzZSBhcmUgc3BlY2lhbCBzZW50aW5lbCB2YWx1ZXMgZm9yIHByb3BlcnR5IG9wdGlvbnMgZnVuY3Rpb25zIHRoYXQgYXJlbid0IG5hbWVkXG4gICAgLy8gYWZ0ZXIgdXNlci1kZWZpbmVkIHNjaGVtYSBwcm9wZXJ0aWVzLiBNYWtlIHN1cmUgdGhlIHZhbHVlcyBhcmVuJ3QgbGlrZWx5IHRvIGNvbGxpZGUgd2l0aFxuICAgIC8vIHVzZXItZGVmaW5lZCBwcm9wZXJ0aWVzLlxuICAgIC8qKlxuICAgICAqIFRoZSBwcm9wZXJ0eSdzIG9wdGlvbnMgc2hvdWxkIGJlIGdlbmVyYXRlZCBieSB0aGUgc3luYyB0YWJsZSdzXG4gICAgICoge0BsaW5rIER5bmFtaWNTeW5jVGFibGVPcHRpb25zLnByb3BlcnR5T3B0aW9uc30gZnVuY3Rpb24uXG4gICAgICovXG4gICAgT3B0aW9uc1R5cGVbXCJEeW5hbWljXCJdID0gXCJfX2NvZGFfZHluYW1pY19fXCI7XG59KShPcHRpb25zVHlwZSB8fCAoZXhwb3J0cy5PcHRpb25zVHlwZSA9IE9wdGlvbnNUeXBlID0ge30pKTtcbnZhciBUYWJsZVJvbGU7XG4oZnVuY3Rpb24gKFRhYmxlUm9sZSkge1xuICAgIFRhYmxlUm9sZVtcIlVzZXJzXCJdID0gXCJ1c2Vyc1wiO1xuICAgIFRhYmxlUm9sZVtcIkdyb3VwTWVtYmVyc1wiXSA9IFwiZ3JvdXBNZW1iZXJzXCI7XG59KShUYWJsZVJvbGUgfHwgKGV4cG9ydHMuVGFibGVSb2xlID0gVGFibGVSb2xlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZW5zdXJlTmV2ZXIgPSBleHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGV4cG9ydHMuZW5zdXJlVW5yZWFjaGFibGUgPSB2b2lkIDA7XG5jb25zdCBhcGlfMSA9IHJlcXVpcmUoXCIuLi9hcGlcIik7XG4vKipcbiAqIEhlbHBlciBmb3IgVHlwZVNjcmlwdCB0byBtYWtlIHN1cmUgdGhhdCBoYW5kbGluZyBvZiBjb2RlIGZvcmtzIGlzIGV4aGF1c3RpdmUsXG4gKiBtb3N0IGNvbW1vbmx5IHdpdGggYSBgc3dpdGNoYCBzdGF0ZW1lbnQuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZW51bSBNeUVudW0ge1xuICogICBGb28gPSAnRm9vJyxcbiAqICAgQmFyID0gJ0JhcicsXG4gKiB9XG4gKlxuICogZnVuY3Rpb24gaGFuZGxlRW51bSh2YWx1ZTogTXlFbnVtKSB7XG4gKiAgIHN3aXRjaCh2YWx1ZSkge1xuICogICAgIGNhc2UgTXlFbnVtLkZvbzpcbiAqICAgICAgIHJldHVybiAnZm9vJztcbiAqICAgICBjYXNlIE15RW51bS5CYXI6XG4gKiAgICAgICByZXR1cm4gJ2Jhcic7XG4gKiAgICAgZGVmYXVsdDpcbiAqICAgICAgIC8vIFRoaXMgY29kZSBpcyB1bnJlYWNoYWJsZSBzaW5jZSB0aGUgdHdvIGNhc2VzIGFib3ZlIGFyZSBleGhhdXN0aXZlLlxuICogICAgICAgLy8gSG93ZXZlciwgaWYgYSB0aGlyZCB2YWx1ZSB3ZXJlIGFkZGVkIHRvIE15RW51bSwgVHlwZVNjcmlwdCB3b3VsZCBmbGFnXG4gKiAgICAgICAvLyBhbiBlcnJvciBhdCB0aGlzIGxpbmUsIGluZm9ybWluZyB5b3UgdGhhdCB5b3UgbmVlZCB0byB1cGRhdGUgdGhpcyBwaWVjZSBvZiBjb2RlLlxuICogICAgICAgcmV0dXJuIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlKTtcbiAqICAgfVxuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlLCBtZXNzYWdlKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKG1lc3NhZ2UgfHwgYFVucmVhY2hhYmxlIGNvZGUgaGl0IHdpdGggdmFsdWUgJHtTdHJpbmcodmFsdWUpfWApO1xufVxuZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IGVuc3VyZVVucmVhY2hhYmxlO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGEgc3RyaW5nLCBhbmQgaXMgbm90IHRoZSBlbXB0eSBzdHJpbmcuXG4gKiBJZiB0aGUgdmFsdWUgaXMgbm90IGEgc3RyaW5nIG9yIGlzIGVtcHR5LCBhbiBlcnJvciB3aWxsIGJlIHJhaXNlZCBhdCBydW50aW1lLlxuICovXG5mdW5jdGlvbiBlbnN1cmVOb25FbXB0eVN0cmluZyh2YWx1ZSwgbWVzc2FnZSkge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdzdHJpbmcnIHx8IHZhbHVlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIG5vbi1lbXB0eSBzdHJpbmcgZm9yICR7U3RyaW5nKHZhbHVlKX1gKTtcbiAgICB9XG4gICAgcmV0dXJuIHZhbHVlO1xufVxuZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGVuc3VyZU5vbkVtcHR5U3RyaW5nO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGRlZmluZWQsIHRoYXQgaXMsIGlzIG5laXRoZXIgYHVuZGVmaW5lZGAgbm9yIGBudWxsYC5cbiAqIElmIHRoZSB2YWx1ZSBpcyBgdW5kZWZpbmVkYCBvciBgbnVsbGAsIGFuIGVycm9yIHdpbGwgYmUgcmFpc2VkIGF0IHJ1bnRpbWUuXG4gKlxuICogVGhpcyBpcyB0eXBpY2FsbHkgdXNlZCB0byBpbmZvcm0gVHlwZVNjcmlwdCB0aGF0IHlvdSBleHBlY3QgYSBnaXZlbiB2YWx1ZSB0byBhbHdheXMgZXhpc3QuXG4gKiBDYWxsaW5nIHRoaXMgZnVuY3Rpb24gcmVmaW5lcyBhIHR5cGUgdGhhdCBjYW4gb3RoZXJ3aXNlIGJlIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBlbnN1cmVFeGlzdHModmFsdWUsIG1lc3NhZ2UpIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAndW5kZWZpbmVkJyB8fCB2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIHZhbHVlIGZvciAke1N0cmluZyh2YWx1ZSl9YCk7XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZTtcbn1cbmV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZW5zdXJlRXhpc3RzO1xuZnVuY3Rpb24gZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgcmV0dXJuIG1lc3NhZ2UgPyBhcGlfMS5Vc2VyVmlzaWJsZUVycm9yIDogRXJyb3I7XG59XG4vKipcbiAqIEhlbHBlciB0byBhcHBseSBhIFR5cGVTY3JpcHQgYXNzZXJ0aW9uIHRvIHN1YnNlcXVlbnQgY29kZS4gVHlwZVNjcmlwdCBjYW4gaW5mZXJcbiAqIHR5cGUgaW5mb3JtYXRpb24gZnJvbSBtYW55IGV4cHJlc3Npb25zLCBhbmQgdGhpcyBoZWxwZXIgYXBwbGllcyB0aG9zZSBpbmZlcmVuY2VzXG4gKiB0byBhbGwgY29kZSB0aGF0IGZvbGxvd3MgY2FsbCB0byB0aGlzIGZ1bmN0aW9uLlxuICpcbiAqIFNlZSBodHRwczovL3d3dy50eXBlc2NyaXB0bGFuZy5vcmcvZG9jcy9oYW5kYm9vay9yZWxlYXNlLW5vdGVzL3R5cGVzY3JpcHQtMy03Lmh0bWwjYXNzZXJ0aW9uLWZ1bmN0aW9uc1xuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGZ1bmN0aW9uIGZvbyh2YWx1ZTogc3RyaW5nIHwgbnVtYmVyKSB7XG4gKiAgIGFzc2VydENvbmR0aW9uKHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycpO1xuICogICAvLyBUeXBlU2NyaXB0IHdvdWxkIG90aGVyd2lzZSBjb21wYWxpbiwgYmVjYXVzZSBgdmFsdWVgIGNvdWxkIGhhdmUgYmVlbiBudW1iZXIsXG4gKiAgIC8vIGJ1dCB0aGUgYWJvdmUgYXNzZXJ0aW9uIHJlZmluZXMgdGhlIHR5cGUgYmFzZWQgb24gdGhlIGB0eXBlb2ZgIGV4cHJlc3Npb24uXG4gKiAgIHJldHVybiB2YWx1ZS50b1VwcGVyQ2FzZSgpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGFzc2VydENvbmRpdGlvbihjb25kaXRpb24sIG1lc3NhZ2UpIHtcbiAgICBpZiAoIWNvbmRpdGlvbikge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgJ0Fzc2VydGlvbiBmYWlsZWQnKTtcbiAgICB9XG59XG5leHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGFzc2VydENvbmRpdGlvbjtcbi8qKlxuICogSGVscGVyIHRvIGNoZWNrIHRoYXQgYSBnaXZlbiB0eXBlIGlzIGVtcHR5L25ldmVyIGF0IGNvbXBpbGUgdGltZS5cbiAqIEluIHBhcnRpY3VsYXIsIHVzZWZ1bCB0byBjaGVjayB3aGV0aGVyIGEgZ2l2ZW4gYSBvYmplY3QgaXMgZW1wdHkgdmlhIGBlbnN1cmVOZXZlcjxrZXlvZiB0eXBlb2Ygb2JqPigpYC5cbiAqL1xuZnVuY3Rpb24gZW5zdXJlTmV2ZXIoXykgeyB9XG5leHBvcnRzLmVuc3VyZU5ldmVyID0gZW5zdXJlTmV2ZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmlzUHJvbWlzZSA9IGV4cG9ydHMuZGVlcENvcHkgPSBleHBvcnRzLmlzTmlsID0gZXhwb3J0cy5pc0RlZmluZWQgPSBleHBvcnRzLmRlZXBGcmVlemUgPSB2b2lkIDA7XG5mdW5jdGlvbiBkZWVwRnJlZXplKG9iaikge1xuICAgIE9iamVjdC5mcmVlemUob2JqKTtcbiAgICBmb3IgKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMob2JqKSkge1xuICAgICAgICBjb25zdCBrZXkgPSBrO1xuICAgICAgICBjb25zdCB2YWx1ZSA9IG9ialtrZXldO1xuICAgICAgICBpZiAodmFsdWUgIT09IG51bGwgJiYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nKSAmJiAhT2JqZWN0LmlzRnJvemVuKHZhbHVlKSkge1xuICAgICAgICAgICAgZGVlcEZyZWV6ZSh2YWx1ZSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG9iajtcbn1cbmV4cG9ydHMuZGVlcEZyZWV6ZSA9IGRlZXBGcmVlemU7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaXMgYWN0dWFsbHkgZGVmaW5lZCwgaS5lLiBpcyBhbnl0aGluZyBvdGhlciB0aGFuIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBpc0RlZmluZWQob2JqKSB7XG4gICAgcmV0dXJuICFpc05pbChvYmopO1xufVxuZXhwb3J0cy5pc0RlZmluZWQgPSBpc0RlZmluZWQ7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaGFzIG5vdCBiZWVuIGRlZmluZWQsIGkuZS4gaXMgbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGlzTmlsKG9iaikge1xuICAgIHJldHVybiB0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJyB8fCBvYmogPT09IG51bGw7XG59XG5leHBvcnRzLmlzTmlsID0gaXNOaWw7XG5mdW5jdGlvbiBkZWVwQ29weShvYmopIHtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShKU09OLnN0cmluZ2lmeShvYmopKTtcbn1cbmV4cG9ydHMuZGVlcENvcHkgPSBkZWVwQ29weTtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBpcyBhIFByb21pc2UuXG4gKi9cbmZ1bmN0aW9uIGlzUHJvbWlzZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmICd0aGVuJyBpbiBvYmo7XG59XG5leHBvcnRzLmlzUHJvbWlzZSA9IGlzUHJvbWlzZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMucG9zdFNldHVwTWV0YWRhdGFIZWxwZXIgPSBleHBvcnRzLnNldEVuZHBvaW50RGVmSGVscGVyID0gZXhwb3J0cy5zZXRFbmRwb2ludEhlbHBlciA9IGV4cG9ydHMucGFyYW1EZWZIZWxwZXIgPSBleHBvcnRzLm9iamVjdFNjaGVtYUhlbHBlciA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4uL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi4vaGVscGVycy9lbnN1cmVcIik7XG5mdW5jdGlvbiBvYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKSB7XG4gICAgcmV0dXJuIG5ldyBPYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKTtcbn1cbmV4cG9ydHMub2JqZWN0U2NoZW1hSGVscGVyID0gb2JqZWN0U2NoZW1hSGVscGVyO1xuY2xhc3MgT2JqZWN0U2NoZW1hSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzY2hlbWEpIHtcbiAgICAgICAgdGhpcy5fc2NoZW1hID0gc2NoZW1hO1xuICAgICAgICB0aGlzLl9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSk7XG4gICAgfVxuICAgIC8vIFRoaXMgbWV0aG9kIGRvZXNuJ3QgZG8gYW55dGhpbmcsIGJ1dCBpdCBnaXZlcyBkZXZlbG9wZXJzIGEgY2hhbmNlIHRvIGRvdWJsZS1jaGVjayBpZiB0aGV5J3ZlIGZvcmdvdHRlblxuICAgIC8vIHRvIHVwZGF0ZSBhIGNsaWVudCBvZiBPYmplY3RTY2hlbWFIZWxwZXIgd2hlbiB0aGV5IGFkZCBhIG5ldyBwcm9wZXJ0eSB0byBPYmplY3RTY2hlbWFEZWZpbml0aW9uLlxuICAgIC8vIEZvciBleGFtcGxlLCBjb2RhLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hKCkgZGVwZW5kcyBvbiBPYmplY3RTY2hlbWFIZWxwZXIgc28gaWYgeW91XG4gICAgLy8gYWRkIGEgbmV3IHNjaGVtYSBvcHRpb24gcmVsYXRlZCB0byBwcm9wZXJ0eSBvcHRpb25zIHlvdSB3b3VsZCBsaWtlbHkgbmVlZCB0byBhZGQgaXQgdG8gT2JqZWN0U2NoZW1hSGVscGVyXG4gICAgLy8gYW5kIHByb3BhZ2F0ZSBpdCB0aHJvdWdoIGNvZGEubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoKSBhbHNvLlxuICAgIF9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSkge1xuICAgICAgICBjb25zdCB7IFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5lZWRlZCBieSBPYmplY3RTY2hlbWFIZWxwZXIgY2xpZW50cy5cbiAgICAgICAgaWQsIGlkUHJvcGVydHksIHByaW1hcnksIGRpc3BsYXlQcm9wZXJ0eSwgZmVhdHVyZWRQcm9wZXJ0aWVzLCBmZWF0dXJlZCwgaWRlbnRpdHksIG9wdGlvbnMsIHByb3BlcnRpZXMsIHR5cGUsIGF0dHJpYnV0aW9uLCBjb2RhVHlwZSwgcmVxdWlyZUZvclVwZGF0ZXMsIFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5vdCBuZWVkZWQgYnkgT2JqZWN0U2NoZW1hSGVscGVyIGNsaWVudHMuXG4gICAgICAgIGluY2x1ZGVVbmtub3duUHJvcGVydGllcywgdGl0bGVQcm9wZXJ0eSwgbGlua1Byb3BlcnR5LCBzdWJ0aXRsZVByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgZGVzY3JpcHRpb24sIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIHZlcnNpb25Qcm9wZXJ0eSwgaW5kZXgsIHBhcmVudCwgLi4ucmVzdCB9ID0gc2NoZW1hO1xuICAgICAgICAoMCwgZW5zdXJlXzIuZW5zdXJlTmV2ZXIpKCk7XG4gICAgfVxuICAgIGdldCBpZCgpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fc2NoZW1hLmlkUHJvcGVydHkpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5pZDtcbiAgICB9XG4gICAgZ2V0IHByaW1hcnkoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5kaXNwbGF5UHJvcGVydHkpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5wcmltYXJ5O1xuICAgIH1cbiAgICBnZXQgZmVhdHVyZWQoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5mZWF0dXJlZFByb3BlcnRpZXMpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5mZWF0dXJlZDtcbiAgICB9XG4gICAgZ2V0IGlkZW50aXR5KCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fc2NoZW1hLmlkZW50aXR5O1xuICAgIH1cbiAgICBnZXQgb3B0aW9ucygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5vcHRpb25zO1xuICAgIH1cbiAgICBnZXQgcHJvcGVydGllcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5wcm9wZXJ0aWVzO1xuICAgIH1cbiAgICBnZXQgdHlwZSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS50eXBlO1xuICAgIH1cbiAgICBnZXQgYXR0cmlidXRpb24oKSB7XG4gICAgICAgIHZhciBfYSwgX2I7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuYXR0cmlidXRpb24pICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IChfYiA9IHRoaXMuX3NjaGVtYS5pZGVudGl0eSkgPT09IG51bGwgfHwgX2IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9iLmF0dHJpYnV0aW9uO1xuICAgIH1cbiAgICBnZXQgY29kYVR5cGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEuY29kYVR5cGU7XG4gICAgfVxuICAgIGdldCByZXF1aXJlRm9yVXBkYXRlcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5yZXF1aXJlRm9yVXBkYXRlcztcbiAgICB9XG4gICAgZ2V0IHRpdGxlUHJvcGVydHkoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS50aXRsZVByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuZGlzcGxheVByb3BlcnR5O1xuICAgIH1cbn1cbmZ1bmN0aW9uIHBhcmFtRGVmSGVscGVyKGRlZikge1xuICAgIHJldHVybiBuZXcgUGFyYW1EZWZIZWxwZXIoZGVmKTtcbn1cbmV4cG9ydHMucGFyYW1EZWZIZWxwZXIgPSBwYXJhbURlZkhlbHBlcjtcbmNsYXNzIFBhcmFtRGVmSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihkZWYpIHtcbiAgICAgICAgdGhpcy5fZGVmID0gZGVmO1xuICAgIH1cbiAgICBnZXQgZGVmYXVsdFZhbHVlKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9kZWYuc3VnZ2VzdGVkVmFsdWUpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX2RlZi5kZWZhdWx0VmFsdWU7XG4gICAgfVxufVxuZnVuY3Rpb24gc2V0RW5kcG9pbnRIZWxwZXIoc3RlcCkge1xuICAgIHJldHVybiBuZXcgU2V0RW5kcG9pbnRIZWxwZXIoc3RlcCk7XG59XG5leHBvcnRzLnNldEVuZHBvaW50SGVscGVyID0gc2V0RW5kcG9pbnRIZWxwZXI7XG5jbGFzcyBTZXRFbmRwb2ludEhlbHBlciB7XG4gICAgY29uc3RydWN0b3Ioc3RlcCkge1xuICAgICAgICB0aGlzLl9zdGVwID0gc3RlcDtcbiAgICB9XG4gICAgZ2V0IGdldE9wdGlvbnMoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKChfYSA9IHRoaXMuX3N0ZXAuZ2V0T3B0aW9ucykgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fc3RlcC5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgfVxufVxuZnVuY3Rpb24gc2V0RW5kcG9pbnREZWZIZWxwZXIoc3RlcCkge1xuICAgIHJldHVybiBuZXcgU2V0RW5kcG9pbnREZWZIZWxwZXIoc3RlcCk7XG59XG5leHBvcnRzLnNldEVuZHBvaW50RGVmSGVscGVyID0gc2V0RW5kcG9pbnREZWZIZWxwZXI7XG5jbGFzcyBTZXRFbmRwb2ludERlZkhlbHBlciB7XG4gICAgY29uc3RydWN0b3Ioc3RlcCkge1xuICAgICAgICB0aGlzLl9zdGVwID0gc3RlcDtcbiAgICB9XG4gICAgZ2V0IGdldE9wdGlvbnMoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKChfYSA9IHRoaXMuX3N0ZXAuZ2V0T3B0aW9ucykgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fc3RlcC5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgfVxufVxuZnVuY3Rpb24gcG9zdFNldHVwTWV0YWRhdGFIZWxwZXIobWV0YWRhdGEpIHtcbiAgICByZXR1cm4gbmV3IFBvc3RTZXR1cE1ldGFkYXRhSGVscGVyKG1ldGFkYXRhKTtcbn1cbmV4cG9ydHMucG9zdFNldHVwTWV0YWRhdGFIZWxwZXIgPSBwb3N0U2V0dXBNZXRhZGF0YUhlbHBlcjtcbmNsYXNzIFBvc3RTZXR1cE1ldGFkYXRhSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihtZXRhZGF0YSkge1xuICAgICAgICB0aGlzLl9tZXRhZGF0YSA9IG1ldGFkYXRhO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fbWV0YWRhdGEuZ2V0T3B0aW9ucykgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fbWV0YWRhdGEuZ2V0T3B0aW9uc0Zvcm11bGEpO1xuICAgIH1cbn1cbiIsICIvKiFcbiAqIHBhc2NhbGNhc2UgPGh0dHBzOi8vZ2l0aHViLmNvbS9qb25zY2hsaW5rZXJ0L3Bhc2NhbGNhc2U+XG4gKlxuICogQ29weXJpZ2h0IChjKSAyMDE1LXByZXNlbnQsIEpvbiAoXCJTY2hsaW5rXCIpIFNjaGxpbmtlcnQuXG4gKiBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIExpY2Vuc2UuXG4gKi9cblxuY29uc3QgdGl0bGVjYXNlID0gaW5wdXQgPT4gaW5wdXRbMF0udG9Mb2NhbGVVcHBlckNhc2UoKSArIGlucHV0LnNsaWNlKDEpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHZhbHVlID0+IHtcbiAgaWYgKHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB2b2lkIDApIHJldHVybiAnJztcbiAgaWYgKHR5cGVvZiB2YWx1ZS50b1N0cmluZyAhPT0gJ2Z1bmN0aW9uJykgcmV0dXJuICcnO1xuXG4gIGxldCBpbnB1dCA9IHZhbHVlLnRvU3RyaW5nKCkudHJpbSgpO1xuICBpZiAoaW5wdXQgPT09ICcnKSByZXR1cm4gJyc7XG4gIGlmIChpbnB1dC5sZW5ndGggPT09IDEpIHJldHVybiBpbnB1dC50b0xvY2FsZVVwcGVyQ2FzZSgpO1xuXG4gIGxldCBtYXRjaCA9IGlucHV0Lm1hdGNoKC9bYS16QS1aMC05XSsvZyk7XG4gIGlmIChtYXRjaCkge1xuICAgIHJldHVybiBtYXRjaC5tYXAobSA9PiB0aXRsZWNhc2UobSkpLmpvaW4oJycpO1xuICB9XG5cbiAgcmV0dXJuIGlucHV0O1xufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMudGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24gPSBleHBvcnRzLndpdGhJZGVudGl0eSA9IGV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSBleHBvcnRzLm5vcm1hbGl6ZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubm9ybWFsaXplU2NoZW1hID0gZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoID0gZXhwb3J0cy5pc0N1c3RvbUluZGV4RGVmaW5pdGlvbiA9IGV4cG9ydHMuaXNDYXRlZ29yaXphdGlvbkluZGV4RGVmaW5pdGlvbiA9IGV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5UGF0aCA9IGV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5ID0gZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5tYWtlU2NoZW1hID0gZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGV4cG9ydHMubWF5YmVVbndyYXBBcnJheVNjaGVtYSA9IGV4cG9ydHMubWF5YmVTY2hlbWFPcHRpb25zVmFsdWUgPSBleHBvcnRzLnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyA9IGV4cG9ydHMuaXNBcnJheSA9IGV4cG9ydHMuaXNPYmplY3QgPSBleHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBleHBvcnRzLkF0dHJpYnV0aW9uTm9kZVR5cGUgPSBleHBvcnRzLlBlcm1pc3Npb25UeXBlID0gZXhwb3J0cy5QcmluY2lwYWxUeXBlID0gZXhwb3J0cy5MaWZlY3ljbGVCZWhhdmlvciA9IGV4cG9ydHMuUGVybWlzc2lvbnNCZWhhdmlvciA9IGV4cG9ydHMuQ29udGVudENhdGVnb3JpemF0aW9uVHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLlNpbXBsZVN0cmluZ0hpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5MaW5rRGlzcGxheVR5cGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF1dG9jb21wbGV0ZUhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5PYmplY3RIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5OdW1iZXJIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlZhbHVlVHlwZSA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzUgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBwYXNjYWxjYXNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInBhc2NhbGNhc2VcIikpO1xuLy8gRGVmaW5lcyBhIHN1YnNldCBvZiB0aGUgSlNPTiBPYmplY3Qgc2NoZW1hIGZvciB1c2UgaW4gYW5ub3RhdGluZyBBUEkgcmVzdWx0cy5cbi8vIGh0dHA6Ly9qc29uLXNjaGVtYS5vcmcvbGF0ZXN0L2pzb24tc2NoZW1hLWNvcmUuaHRtbCNyZmMuc2VjdGlvbi44LjJcbi8qKlxuICogVGhlIHNldCBvZiBwcmltaXRpdmUgdmFsdWUgdHlwZXMgdGhhdCBjYW4gYmUgdXNlZCBhcyByZXR1cm4gdmFsdWVzIGZvciBmb3JtdWxhc1xuICogb3IgaW4gb2JqZWN0IHNjaGVtYXMuXG4gKi9cbnZhciBWYWx1ZVR5cGU7XG4oZnVuY3Rpb24gKFZhbHVlVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgYm9vbGVhbiAodHJ1ZS9mYWxzZSkgc2hvdWxkIGJlIHJldHVybmVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG51bWJlciBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiTnVtYmVyXCJdID0gXCJudW1iZXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IHN0cmluZyBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiU3RyaW5nXCJdID0gXCJzdHJpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IGFycmF5IHNob3VsZCBiZSByZXR1cm5lZC4gVGhlIHNjaGVtYSBvZiB0aGUgYXJyYXkgaXRlbXMgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJBcnJheVwiXSA9IFwiYXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG9iamVjdCBzaG91bGQgYmUgcmV0dXJuZWQuIFRoZSBzY2hlbWEgb2YgZWFjaCBvYmplY3QgcHJvcGVydHkgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJPYmplY3RcIl0gPSBcIm9iamVjdFwiO1xufSkoVmFsdWVUeXBlIHx8IChleHBvcnRzLlZhbHVlVHlwZSA9IFZhbHVlVHlwZSA9IHt9KSk7XG4vKipcbiAqIFN5bnRoZXRpYyB0eXBlcyB0aGF0IGluc3RydWN0IENvZGEgaG93IHRvIGNvZXJjZSB2YWx1ZXMgZnJvbSBwcmltaXRpdmVzIGF0IGluZ2VzdGlvbiB0aW1lLlxuICovXG52YXIgVmFsdWVIaW50VHlwZTtcbihmdW5jdGlvbiAoVmFsdWVIaW50VHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZGF0ZSAoZS5nLiBNYXJjaCAzLCAyMDIxKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgdGltZSAoZS5nLiA1OjI0cG0pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUaW1lXCJdID0gXCJ0aW1lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkYXRldGltZSAoZS5nLiBNYXJjaCAzLCAyMDIxIGF0IDU6MjRwbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkRhdGVUaW1lXCJdID0gXCJkYXRldGltZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZHVyYXRpb24gKGUuZy4gMyBob3VycykuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkR1cmF0aW9uXCJdID0gXCJkdXJhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGFuIGVtYWlsIGFkZHJlc3MgKGUuZy4gam9lQGZvby5jb20pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJFbWFpbFwiXSA9IFwiZW1haWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgQ29kYSBwZXJzb24gcmVmZXJlbmNlLiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlXG4gICAgICogYW4gb2JqZWN0IHdob3NlIGBpZGAgcHJvcGVydHkgaXMgYW4gZW1haWwgYWRkcmVzcywgd2hpY2ggQ29kYSB3aWxsIHRyeSB0byByZXNvbHZlIHRvIGEgdXNlclxuICAgICAqIGFuZCByZW5kZXIgYW4gQC1yZWZlcmVuY2UgdG8gdGhlIHVzZXIuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlBlcnNvbixcbiAgICAgKiAgIGlkOiAnZW1haWwnLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBlbWFpbDoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgICAgbmFtZToge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcnNvblwiXSA9IFwicGVyc29uXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIHBlcmNlbnRhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcmNlbnRcIl0gPSBcInBlcmNlbnRcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgY3VycmVuY3kgdmFsdWUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGhvdGxpbmsgdG8gdGhlIGltYWdlIHdoZW4gcmVuZGVyaW5nIGl0IGEgZG9jLlxuICAgICAqXG4gICAgICogVXNpbmcge0BsaW5rIEltYWdlQXR0YWNobWVudH0gaXMgcmVjb21tZW5kZWQgaW5zdGVhZCwgc28gdGhhdCB0aGUgaW1hZ2UgaXMgYWx3YXlzIGFjY2Vzc2libGVcbiAgICAgKiBhbmQgd29uJ3QgYXBwZWFyIGFzIGJyb2tlbiBpZiB0aGUgc291cmNlIGltYWdlIGlzIGxhdGVyIGRlbGV0ZWQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkltYWdlUmVmZXJlbmNlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGluZ2VzdCB0aGUgaW1hZ2UgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJJbWFnZUF0dGFjaG1lbnRcIl0gPSBcImltYWdlQXR0YWNobWVudFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBVUkwgbGluay5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBNYXJrZG93biwgd2hpY2ggd2lsbCBiZSBjb252ZXJ0ZWQgYW5kIHJlbmRlcmVkIGFzIENvZGEgcmljaCB0ZXh0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBIVE1MLCB3aGljaCB3aWxsIGJlIGNvbnZlcnRlZCBhbmQgcmVuZGVyZWQgYXMgQ29kYSByaWNoIHRleHQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhbiBlbWJlZC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCBwb2ludGluZ1xuICAgICAqIHRvIGFuIGVtYmVkZGFibGUgd2ViIHBhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBDb2RhIEAtcmVmZXJlbmNlIHRvIGEgdGFibGUgcm93LiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkXG4gICAgICogYmUgYW4gb2JqZWN0IHdob3NlIGBpZGAgdmFsdWUgbWF0Y2hlcyB0aGUgaWQgb2Ygc29tZSByb3cgaW4gYSBzeW5jIHRhYmxlLiBUaGUgc2NoZW1hIHdoZXJlIHRoaXMgaGludCB0eXBlIGlzXG4gICAgICogdXNlZCBtdXN0IHNwZWNpZnkgYW4gaWRlbnRpdHkgdGhhdCBzcGVjaWZpZXMgdGhlIGRlc2lyZWQgc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIE5vcm1hbGx5IGEgcmVmZXJlbmNlIHNjaGVtYSBpcyBjb25zdHJ1Y3RlZCBmcm9tIHRoZSBzY2hlbWEgb2JqZWN0IGJlaW5nIHJlZmVyZW5jZWQgdXNpbmcgdGhlIGhlbHBlclxuICAgICAqIHtAbGluayBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYX0uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSxcbiAgICAgKiAgIGlkZW50aXR5OiB7XG4gICAgICogICAgIG5hbWU6IFwiU29tZVN5bmNUYWJsZUlkZW50aXR5XCJcbiAgICAgKiAgIH0sXG4gICAgICogICBpZDogJ2lkZW50aWZpZXInLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBpZGVudGlmaWVyOiB7dHlwZTogVmFsdWVUeXBlLk51bWJlciwgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgICBuYW1lOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUmVmZXJlbmNlXCJdID0gXCJyZWZlcmVuY2VcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhIGZpbGUgYXR0YWNobWVudC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTFxuICAgICAqIHBvaW50aW5nIHRvIGEgZmlsZSBvZiBhIENvZGEtc3VwcG9ydGVkIHR5cGUuIENvZGEgd2lsbCBpbmdlc3QgdGhlIGZpbGUgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJBdHRhY2htZW50XCJdID0gXCJhdHRhY2htZW50XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIG51bWVyaWMgdmFsdWUgYXMgYSBzbGlkZXIgVUkgY29tcG9uZW50LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTbGlkZXJcIl0gPSBcInNsaWRlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBudW1lcmljIHZhbHVlIGFzIGEgc2NhbGUgVUkgY29tcG9uZW50IChlLmcuIGEgc3RhciByYXRpbmcpLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTY2FsZVwiXSA9IFwic2NhbGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gcmVuZGVyIGEgbnVtZXJpYyB2YWx1ZSBhcyBhIHByb2dyZXNzIGJhciBVSSBjb21wb25lbnQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlByb2dyZXNzQmFyXCJdID0gXCJwcm9ncmVzc0JhclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBib29sZWFuIHZhbHVlIGFzIGEgdG9nZ2xlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUb2dnbGVcIl0gPSBcInRvZ2dsZVwiO1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkNvZGFJbnRlcm5hbFJpY2hUZXh0XCJdID0gXCJjb2RhSW50ZXJuYWxSaWNoVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSB2YWx1ZSBhcyBhIHNlbGVjdCBsaXN0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTZWxlY3RMaXN0XCJdID0gXCJzZWxlY3RMaXN0XCI7XG59KShWYWx1ZUhpbnRUeXBlIHx8IChleHBvcnRzLlZhbHVlSGludFR5cGUgPSBWYWx1ZUhpbnRUeXBlID0ge30pKTtcbmV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuRGF0ZSxcbiAgICBWYWx1ZUhpbnRUeXBlLlRpbWUsXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkR1cmF0aW9uLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5FbWJlZCxcbiAgICBWYWx1ZUhpbnRUeXBlLkh0bWwsXG4gICAgVmFsdWVIaW50VHlwZS5JbWFnZVJlZmVyZW5jZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkltYWdlQXR0YWNobWVudCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuQ29kYUludGVybmFsUmljaFRleHQsXG4gICAgVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuXTtcbmV4cG9ydHMuTnVtYmVySGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIFZhbHVlSGludFR5cGUuVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRHVyYXRpb24sXG4gICAgVmFsdWVIaW50VHlwZS5QZXJjZW50LFxuICAgIFZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgVmFsdWVIaW50VHlwZS5TbGlkZXIsXG4gICAgVmFsdWVIaW50VHlwZS5Qcm9ncmVzc0JhcixcbiAgICBWYWx1ZUhpbnRUeXBlLlNjYWxlLFxuXTtcbmV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gW1ZhbHVlSGludFR5cGUuVG9nZ2xlXTtcbmV4cG9ydHMuT2JqZWN0SGludFZhbHVlVHlwZXMgPSBbVmFsdWVIaW50VHlwZS5QZXJzb24sIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLCBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3RdO1xuZXhwb3J0cy5BdXRvY29tcGxldGVIaW50VmFsdWVUeXBlcyA9IFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgZm9ybWF0cyBzdXBwb3J0ZWQgYnkgc2NoZW1hcyB0aGF0IHVzZSB7QGxpbmsgVmFsdWVIaW50VHlwZS5DdXJyZW5jeX0uXG4gKlxuICogVGhlc2UgYWZmZWN0IGhvdyBhIG51bWVyaWMgdmFsdWUgaXMgcmVuZGVyZWQgaW4gZG9jcy5cbiAqL1xudmFyIEN1cnJlbmN5Rm9ybWF0O1xuKGZ1bmN0aW9uIChDdXJyZW5jeUZvcm1hdCkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGUuZy4gYCQyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGJ1dCBwYWRkZWRcbiAgICAgKiB0byBhbGxvdyB0aGUgbnVtZXJpYyB2YWx1ZXMgdG8gbGluZSB1cCB2ZXJ0aWNhbGx5LCBlLmcuXG4gICAgICpcbiAgICAgKiBgYGBcbiAgICAgKiAkICAgICAgIDIuNTBcbiAgICAgKiAkICAgICAgMjkuOTlcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkFjY291bnRpbmdcIl0gPSBcImFjY291bnRpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhlIHZhbHVlIHNob3VsZCBiZSByZW5kZXJlZCBhcyBhIG51bWJlciB3aXRob3V0IGEgY3VycmVuY3kgc3ltYm9sLCBlLmcuIGAyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkZpbmFuY2lhbFwiXSA9IFwiZmluYW5jaWFsXCI7XG59KShDdXJyZW5jeUZvcm1hdCB8fCAoZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IEN1cnJlbmN5Rm9ybWF0ID0ge30pKTtcbi8qKlxuICogSWNvbnMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIFNjYWxlU2NoZW1hfS5cbiAqXG4gKiBGb3IgZXhhbXBsZSwgdG8gcmVuZGVyIGEgc3RhciByYXRpbmcsIHVzZSBhIHtAbGluayBTY2FsZVNjaGVtYX0gd2l0aCBgaWNvbjogY29kYS5TY2FsZUljb25TZXQuU3RhcmAuXG4gKi9cbnZhciBTY2FsZUljb25TZXQ7XG4oZnVuY3Rpb24gKFNjYWxlSWNvblNldCkge1xuICAgIFNjYWxlSWNvblNldFtcIlN0YXJcIl0gPSBcInN0YXJcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaXJjbGVcIl0gPSBcImNpcmNsZVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkZpcmVcIl0gPSBcImZpcmVcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCdWdcIl0gPSBcImJ1Z1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkRpYW1vbmRcIl0gPSBcImRpYW1vbmRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCZWxsXCJdID0gXCJiZWxsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiVGh1bWJzVXBcIl0gPSBcInRodW1ic3VwXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiSGVhcnRcIl0gPSBcImhlYXJ0XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2hpbGlcIl0gPSBcImNoaWxpXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU21pbGV5XCJdID0gXCJzbWlsZXlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJMaWdodG5pbmdcIl0gPSBcImxpZ2h0bmluZ1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNvZmZlZVwiXSA9IFwiY29mZmVlXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiUGVyc29uXCJdID0gXCJwZXJzb25cIjtcbiAgICBTY2FsZUljb25TZXRbXCJCYXR0ZXJ5XCJdID0gXCJiYXR0ZXJ5XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ29ja3RhaWxcIl0gPSBcImNvY2t0YWlsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2xvdWRcIl0gPSBcImNsb3VkXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU3VuXCJdID0gXCJzdW5cIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaGVja21hcmtcIl0gPSBcImNoZWNrbWFya1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkxpZ2h0QnVsYlwiXSA9IFwibGlnaHRidWxiXCI7XG59KShTY2FsZUljb25TZXQgfHwgKGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gU2NhbGVJY29uU2V0ID0ge30pKTtcbi8qKlxuICogRGlzcGxheSB0eXBlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYW4ge0BsaW5rIEVtYWlsU2NoZW1hfS5cbiAqL1xudmFyIEVtYWlsRGlzcGxheVR5cGU7XG4oZnVuY3Rpb24gKEVtYWlsRGlzcGxheVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGJvdGggaWNvbiBhbmQgZW1haWwgKGRlZmF1bHQpLlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uQW5kRW1haWxcIl0gPSBcImljb25BbmRFbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgaWNvbiBvbmx5LlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uT25seVwiXSA9IFwiaWNvbk9ubHlcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGVtYWlsIGFkZHJlc3Mgb25seS5cbiAgICAgKi9cbiAgICBFbWFpbERpc3BsYXlUeXBlW1wiRW1haWxPbmx5XCJdID0gXCJlbWFpbE9ubHlcIjtcbn0pKEVtYWlsRGlzcGxheVR5cGUgfHwgKGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IEVtYWlsRGlzcGxheVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBEaXNwbGF5IHR5cGVzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBMaW5rU2NoZW1hfS5cbiAqL1xudmFyIExpbmtEaXNwbGF5VHlwZTtcbihmdW5jdGlvbiAoTGlua0Rpc3BsYXlUeXBlKSB7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBpY29uIG9ubHkuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiSWNvbk9ubHlcIl0gPSBcImljb25Pbmx5XCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBVUkwuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHdlYiBwYWdlIHRpdGxlLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIlRpdGxlXCJdID0gXCJ0aXRsZVwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgdGhlIHJlZmVyZW5jZWQgd2ViIHBhZ2UgYXMgYSBjYXJkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkNhcmRcIl0gPSBcImNhcmRcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHRoZSByZWZlcmVuY2VkIHdlYiBwYWdlIGFzIGFuIGVtYmVkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xufSkoTGlua0Rpc3BsYXlUeXBlIHx8IChleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IExpbmtEaXNwbGF5VHlwZSA9IHt9KSk7XG4vKipcbiAqIFN0YXRlIG9mIG91dGxpbmUgb24gaW1hZ2VzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBJbWFnZVNjaGVtYX0uXG4gKi9cbnZhciBJbWFnZU91dGxpbmU7XG4oZnVuY3Rpb24gKEltYWdlT3V0bGluZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRob3V0IG91dGxpbmUuICovXG4gICAgSW1hZ2VPdXRsaW5lW1wiRGlzYWJsZWRcIl0gPSBcImRpc2FibGVkXCI7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggb3V0bGluZS4gKi9cbiAgICBJbWFnZU91dGxpbmVbXCJTb2xpZFwiXSA9IFwic29saWRcIjtcbn0pKEltYWdlT3V0bGluZSB8fCAoZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBJbWFnZU91dGxpbmUgPSB7fSkpO1xuLyoqXG4gKiBTdGF0ZSBvZiBjb3JuZXJzIG9uIGltYWdlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYSB7QGxpbmsgSW1hZ2VTY2hlbWF9LlxuICovXG52YXIgSW1hZ2VDb3JuZXJTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VDb3JuZXJTdHlsZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHJvdW5kZWQgY29ybmVycy4gKi9cbiAgICBJbWFnZUNvcm5lclN0eWxlW1wiUm91bmRlZFwiXSA9IFwicm91bmRlZFwiO1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHNxdWFyZSBjb3JuZXJzLiAqL1xuICAgIEltYWdlQ29ybmVyU3R5bGVbXCJTcXVhcmVcIl0gPSBcInNxdWFyZVwiO1xufSkoSW1hZ2VDb3JuZXJTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gSW1hZ2VDb3JuZXJTdHlsZSA9IHt9KSk7XG4vKipcbiAqIEltYWdlIHNoYXBlIHN0eWxlcyBzdXBwb3J0ZWQgYnkge0BsaW5rIEltYWdlU2NoZW1hfS5cbiAqL1xudmFyIEltYWdlU2hhcGVTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VTaGFwZVN0eWxlKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIG5vcm1hbGx5LiAqL1xuICAgIEltYWdlU2hhcGVTdHlsZVtcIkF1dG9cIl0gPSBcImF1dG9cIjtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgYXMgYSBjaXJjbGUuICovXG4gICAgSW1hZ2VTaGFwZVN0eWxlW1wiQ2lyY2xlXCJdID0gXCJjaXJjbGVcIjtcbn0pKEltYWdlU2hhcGVTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBJbWFnZVNoYXBlU3R5bGUgPSB7fSkpO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiB1bml0cyBzdXBwb3J0ZWQgYnkgZHVyYXRpb24gc2NoZW1hcy4gU2VlIHtAbGluayBEdXJhdGlvblNjaGVtYS5tYXhVbml0fS5cbiAqL1xudmFyIER1cmF0aW9uVW5pdDtcbihmdW5jdGlvbiAoRHVyYXRpb25Vbml0KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBkYXlzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkRheXNcIl0gPSBcImRheXNcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIGhvdXJzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkhvdXJzXCJdID0gXCJob3Vyc1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRpb25zIGEgZHVyYXRpb24gYXMgYSBudW1iZXIgb2YgbWludXRlcy5cbiAgICAgKi9cbiAgICBEdXJhdGlvblVuaXRbXCJNaW51dGVzXCJdID0gXCJtaW51dGVzXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBzZWNvbmRzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIlNlY29uZHNcIl0gPSBcInNlY29uZHNcIjtcbn0pKER1cmF0aW9uVW5pdCB8fCAoZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBEdXJhdGlvblVuaXQgPSB7fSkpO1xuLyoqXG4gKiBUaGUgc3Vic2V0IG9mIFN0cmluZ0hpbnRUeXBlcyB0aGF0IGRvbid0IGhhdmUgc3BlY2lmaWMgc2NoZW1hIGF0dHJpYnV0ZXMuXG4gKi9cbmV4cG9ydHMuU2ltcGxlU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuSHRtbCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5Db2RhSW50ZXJuYWxSaWNoVGV4dCxcbl07XG4vKipcbiAqIEFuIGlkZW50aWZpZXIgZm9yIHRoZSB2YWx1ZSBvZiBhIHByb3BlcnR5IGZvciB1c2UgaW4gdGhlIHtAbGluayBQcm9wZXJ0eUlkZW50aWZpZXJEZXRhaWxzLmxhYmVsfSBmaWVsZC5cbiAqIFdoZW4gdXNlZCwgdGhpcyB3aWxsIGJlIHN1YnN0aXR1dGVkIHdpdGggdGhlIHZhbHVlIG9mIHRoZSBwcm9wZXJ0eSBmb3IgdGhlIGZpbmFsIG91dHB1dCBvZiB0aGUgbGFiZWwuXG4gKlxuICogSWYgbm90IHByZXNlbnQsIHRoZSBsYWJlbCB3aWxsIGJlIHVzZWQgYXMtaXMgaW4gdGhlIGRlZmF1bHQgbGFiZWwgZm9ybWF0IG9mICdcXHtsYWJlbFxcfTogXFx7VkFMVUVcXH0nLlxuICovXG5leHBvcnRzLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlID0gJ3tWQUxVRX0nO1xuLyoqXG4gKiBTcGVjaWZpZXMgaG93IHRoaXMgcHJvcGVydHkgc2hvdWxkIGJlIGluZGV4ZWQuXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbmRleGluZ1N0cmF0ZWd5O1xuKGZ1bmN0aW9uIChJbmRleGluZ1N0cmF0ZWd5KSB7XG4gICAgSW5kZXhpbmdTdHJhdGVneVtcIlN0YW5kYXJkXCJdID0gXCJzdGFuZGFyZFwiO1xuICAgIEluZGV4aW5nU3RyYXRlZ3lbXCJSYXdcIl0gPSBcInJhd1wiO1xufSkoSW5kZXhpbmdTdHJhdGVneSB8fCAoZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gSW5kZXhpbmdTdHJhdGVneSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIGNvbnRlbnQgYmVpbmcgaW5kZXhlZCwgd2hpY2ggZGV0ZXJtaW5lcyBob3cgdGhlIHByb3BlcnR5IGlzIHByb2Nlc3NlZCBhbmQgcXVlcmllZC5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGU7XG4oZnVuY3Rpb24gKENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGUpIHtcbiAgICAvKiogTWVzc2FnaW5nOiBDaGF0IG9yIGluc3RhbnQgbWVzc2FnaW5nIGNvbnRlbnQgKi9cbiAgICBDb250ZW50Q2F0ZWdvcml6YXRpb25UeXBlW1wiTWVzc2FnaW5nXCJdID0gXCJNZXNzYWdpbmdcIjtcbiAgICAvKiogRG9jdW1lbnQ6IEdlbmVyYWwgZG9jdW1lbnQgY29udGVudCAqL1xuICAgIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGVbXCJEb2N1bWVudFwiXSA9IFwiRG9jdW1lbnRcIjtcbiAgICAvKiogRW1haWw6IEVtYWlsIG1lc3NhZ2UgY29udGVudCAqL1xuICAgIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGVbXCJFbWFpbFwiXSA9IFwiRW1haWxcIjtcbiAgICAvKiogQ29tbWVudDogVXNlciBjb21tZW50cyBvciBmZWVkYmFjayAqL1xuICAgIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGVbXCJDb21tZW50XCJdID0gXCJDb21tZW50XCI7XG59KShDb250ZW50Q2F0ZWdvcml6YXRpb25UeXBlIHx8IChleHBvcnRzLkNvbnRlbnRDYXRlZ29yaXphdGlvblR5cGUgPSBDb250ZW50Q2F0ZWdvcml6YXRpb25UeXBlID0ge30pKTtcbi8qKlxuICogRGV0ZXJtaW5lcyBob3cgcGVybWlzc2lvbnMgYXJlIGhhbmRsZWQgZm9yIHRoaXMgb2JqZWN0LlxuICovXG52YXIgUGVybWlzc2lvbnNCZWhhdmlvcjtcbihmdW5jdGlvbiAoUGVybWlzc2lvbnNCZWhhdmlvcikge1xuICAgIC8qKlxuICAgICAqIFRoZSBvYmplY3Qgd2lsbCBpbmhlcml0IHBlcm1pc3Npb25zIGZyb20gaXRzIHBhcmVudC5cbiAgICAgKi9cbiAgICBQZXJtaXNzaW9uc0JlaGF2aW9yW1wiSW5oZXJpdFwiXSA9IFwiSW5oZXJpdFwiO1xufSkoUGVybWlzc2lvbnNCZWhhdmlvciB8fCAoZXhwb3J0cy5QZXJtaXNzaW9uc0JlaGF2aW9yID0gUGVybWlzc2lvbnNCZWhhdmlvciA9IHt9KSk7XG4vKipcbiAqIERldGVybWluZXMgaG93IHRoZSBsaWZlY3ljbGUgb2YgdGhlIGNoaWxkIG9iamVjdHMgaXMgaGFuZGxlZC5cbiAqL1xudmFyIExpZmVjeWNsZUJlaGF2aW9yO1xuKGZ1bmN0aW9uIChMaWZlY3ljbGVCZWhhdmlvcikge1xuICAgIC8qKlxuICAgICAqIFRoZSBjaGlsZCBvYmplY3RzIHNob3VsZCBiZSBkZWxldGVkIHdoZW4gdGhlIHBhcmVudCBvYmplY3QgaXMgZGVsZXRlZC5cbiAgICAgKi9cbiAgICBMaWZlY3ljbGVCZWhhdmlvcltcIkluaGVyaXRcIl0gPSBcIkluaGVyaXRcIjtcbn0pKExpZmVjeWNsZUJlaGF2aW9yIHx8IChleHBvcnRzLkxpZmVjeWNsZUJlaGF2aW9yID0gTGlmZWN5Y2xlQmVoYXZpb3IgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBwcmluY2lwYWwgdGhhdCBjYW4gYmUgYXBwbGllZCB0byBhIHBlcm1pc3Npb24uXG4gKlxuICogVE9ETyhzYW0pOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUHJpbmNpcGFsVHlwZTtcbihmdW5jdGlvbiAoUHJpbmNpcGFsVHlwZSkge1xuICAgIFByaW5jaXBhbFR5cGVbXCJVc2VyXCJdID0gXCJ1c2VyXCI7XG4gICAgUHJpbmNpcGFsVHlwZVtcIkdyb3VwXCJdID0gXCJncm91cFwiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJBbnlvbmVcIl0gPSBcImFueW9uZVwiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJBbGxVc2Vyc1wiXSA9IFwiYWxsVXNlcnNcIjtcbiAgICBQcmluY2lwYWxUeXBlW1wiRG9tYWluXCJdID0gXCJkb21haW5cIjtcbn0pKFByaW5jaXBhbFR5cGUgfHwgKGV4cG9ydHMuUHJpbmNpcGFsVHlwZSA9IFByaW5jaXBhbFR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBwZXJtaXNzaW9uLlxuICogRGVsZWdhdGVkIHBlcm1pc3Npb25zIGFyZSBwZXJtaXNzaW9ucyB0aGF0IGFyZSBpbmhlcml0ZWQgZnJvbSBhbm90aGVyIG9iamVjdCB0aGF0IGFyZW4ndFxuICogd2l0aGluIHRoZSBzYW1lIHN5bmMgdGFibGUuXG4gKiBEaXJlY3QgcGVybWlzc2lvbnMgYXJlIHBlcm1pc3Npb25zIHRoYXQgYXJlIGRpcmVjdGx5IGFwcGxpZWQgdG8gdGhlIG9iamVjdC4gRS5nLiBhIHVzZXIgb3IgZ3JvdXAsIGV0Y1xuICogVE9ETyhkcmV3KTogVW5oaWRlIHRoaXNcbiAqIEBoaWRkZW5cbiAqL1xudmFyIFBlcm1pc3Npb25UeXBlO1xuKGZ1bmN0aW9uIChQZXJtaXNzaW9uVHlwZSkge1xuICAgIFBlcm1pc3Npb25UeXBlW1wiRGVsZWdhdGVkXCJdID0gXCJkZWxlZ2F0ZWRcIjtcbiAgICBQZXJtaXNzaW9uVHlwZVtcIkRpcmVjdFwiXSA9IFwiZGlyZWN0XCI7XG59KShQZXJtaXNzaW9uVHlwZSB8fCAoZXhwb3J0cy5QZXJtaXNzaW9uVHlwZSA9IFBlcm1pc3Npb25UeXBlID0ge30pKTtcbi8qKlxuICogVGhlIHR5cGUgb2YgY29udGVudCBpbiB0aGlzIGF0dHJpYnV0aW9uIG5vZGUuXG4gKlxuICogTXVsdGlwbGUgYXR0cmlidXRpb24gbm9kZXMgY2FuIGJlIHJlbmRlcmVkIGFsbCB0b2dldGhlciwgZm9yIGV4YW1wbGUgdG8gaGF2ZVxuICogYXR0cmlidXRpb24gdGhhdCBjb250YWlucyBib3RoIHRleHQgYW5kIGEgbG9nbyBpbWFnZS5cbiAqXG4gKiBAc2VlIFtTdHJ1Y3R1cmluZyBkYXRhIHdpdGggc2NoZW1hcyAtIERhdGEgYXR0cmlidXRpb25dKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2FkdmFuY2VkL3NjaGVtYXMvI2F0dHJpYnV0aW9uKVxuICovXG52YXIgQXR0cmlidXRpb25Ob2RlVHlwZTtcbihmdW5jdGlvbiAoQXR0cmlidXRpb25Ob2RlVHlwZSkge1xuICAgIC8qKlxuICAgICAqIFRleHQgYXR0cmlidXRpb24gY29udGVudC5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJUZXh0XCJdID0gMV0gPSBcIlRleHRcIjtcbiAgICAvKipcbiAgICAgKiBBIGh5cGVybGluayBwb2ludGluZyB0byB0aGUgZGF0YSBzb3VyY2UuXG4gICAgICovXG4gICAgQXR0cmlidXRpb25Ob2RlVHlwZVtBdHRyaWJ1dGlvbk5vZGVUeXBlW1wiTGlua1wiXSA9IDJdID0gXCJMaW5rXCI7XG4gICAgLyoqXG4gICAgICogQW4gaW1hZ2UsIG9mdGVuIGEgbG9nbyBvZiB0aGUgZGF0YSBzb3VyY2UuXG4gICAgICovXG4gICAgQXR0cmlidXRpb25Ob2RlVHlwZVtBdHRyaWJ1dGlvbk5vZGVUeXBlW1wiSW1hZ2VcIl0gPSAzXSA9IFwiSW1hZ2VcIjtcbn0pKEF0dHJpYnV0aW9uTm9kZVR5cGUgfHwgKGV4cG9ydHMuQXR0cmlidXRpb25Ob2RlVHlwZSA9IEF0dHJpYnV0aW9uTm9kZVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBBIGhlbHBlciBmb3IgY29uc3RydWN0aW5nIGF0dHJpYnV0aW9uIHRleHQsIGxpbmtzLCBvciBpbWFnZXMgdGhhdCByZW5kZXIgYWxvbmcgd2l0aCBhIFBhY2sgdmFsdWUuXG4gKlxuICogTWFueSBBUElzIGhhdmUgbGljZW5zaW5nIHJlcXVpcmVtZW50cyB0aGF0IGFzayBmb3Igc3BlY2lmaWMgYXR0cmlidXRpb24gdG8gYmUgaW5jbHVkZWRcbiAqIHdoZW4gdXNpbmcgdGhlaXIgZGF0YS4gRm9yIGV4YW1wbGUsIGEgc3RvY2sgcGhvdG8gQVBJIG1heSByZXF1aXJlIGF0dHJpYnV0aW9uIHRleHRcbiAqIGFuZCBhIGxvZ28uXG4gKlxuICogQW55IHtAbGluayBJZGVudGl0eURlZmluaXRpb259IGNhbiBpbmNsdWRlIG9uZSBvciBtb3JlIGF0dHJpYnV0aW9uIG5vZGVzIHRoYXQgd2lsbCBiZVxuICogcmVuZGVyZWQgYW55IHRpbWUgYSB2YWx1ZSB3aXRoIHRoYXQgaWRlbnRpdHkgaXMgcmVuZGVyZWQgaW4gYSBkb2MuXG4gKi9cbmZ1bmN0aW9uIG1ha2VBdHRyaWJ1dGlvbk5vZGUobm9kZSkge1xuICAgIHJldHVybiBub2RlO1xufVxuZXhwb3J0cy5tYWtlQXR0cmlidXRpb25Ob2RlID0gbWFrZUF0dHJpYnV0aW9uTm9kZTtcbmZ1bmN0aW9uIGlzT2JqZWN0KHZhbCkge1xuICAgIHJldHVybiBCb29sZWFuKHZhbCAmJiB2YWwudHlwZSA9PT0gVmFsdWVUeXBlLk9iamVjdCk7XG59XG5leHBvcnRzLmlzT2JqZWN0ID0gaXNPYmplY3Q7XG5mdW5jdGlvbiBpc0FycmF5KHZhbCkge1xuICAgIHJldHVybiBCb29sZWFuKHZhbCAmJiB2YWwudHlwZSA9PT0gVmFsdWVUeXBlLkFycmF5KTtcbn1cbmV4cG9ydHMuaXNBcnJheSA9IGlzQXJyYXk7XG5mdW5jdGlvbiB1bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMoc2NoZW1hKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4oc2NoZW1hID09PSBudWxsIHx8IHNjaGVtYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogc2NoZW1hLmNvZGFUeXBlKSAmJiBbVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LCBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZV0uaW5jbHVkZXMoc2NoZW1hLmNvZGFUeXBlKTtcbn1cbmV4cG9ydHMudW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zID0gdW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zO1xuZnVuY3Rpb24gbWF5YmVTY2hlbWFPcHRpb25zVmFsdWUoc2NoZW1hKSB7XG4gICAgY29uc3QgdW53cmFwcGVkU2NoZW1hID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYShzY2hlbWEpO1xuICAgIGlmICh1bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnModW53cmFwcGVkU2NoZW1hKSkge1xuICAgICAgICByZXR1cm4gdW53cmFwcGVkU2NoZW1hLm9wdGlvbnM7XG4gICAgfVxufVxuZXhwb3J0cy5tYXliZVNjaGVtYU9wdGlvbnNWYWx1ZSA9IG1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlO1xuLyoqXG4gKiBQdWxscyBvdXQgdGhlIGl0ZW0gdHlwZSBvZiBhbiBBcnJheSBzY2hlbWEsIHJldHVybmluZyB1bmRlZmluZWQgaWYgdGhlIEFycmF5IGNvbnRhaW5zIGFub3RoZXIgQXJyYXkuXG4gKi9cbmZ1bmN0aW9uIG1heWJlVW53cmFwQXJyYXlTY2hlbWEodmFsKSB7XG4gICAgaWYgKCFpc0FycmF5KHZhbCkpIHtcbiAgICAgICAgcmV0dXJuIHZhbDtcbiAgICB9XG4gICAgaWYgKCFpc0FycmF5KHZhbC5pdGVtcykpIHtcbiAgICAgICAgcmV0dXJuIHZhbC5pdGVtcztcbiAgICB9XG59XG5leHBvcnRzLm1heWJlVW53cmFwQXJyYXlTY2hlbWEgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hO1xuLyoqXG4gKiBVdGlsaXR5IHRoYXQgZXhhbWluZXMgYSBKYXZhU2NyaXB0IHZhbHVlIGFuZCBhdHRlbXB0cyB0byBpbmZlciBhIHNjaGVtYSBkZWZpbml0aW9uXG4gKiB0aGF0IGRlc2NyaWJlcyBpdC5cbiAqXG4gKiBJdCBpcyB2YXN0bHkgcHJlZmVyYWJsZSB0byBkZWZpbmUgYSBzY2hlbWEgbWFudWFsbHkuIEEgY2xlYXIgYW5kIGFjY3VyYXRlIHNjaGVtYSBpcyBvbmUgb2YgdGhlXG4gKiBmdW5kYW1lbnRhbHMgb2YgYSBnb29kIHBhY2suIEhvd2V2ZXIsIGZvciBkYXRhIHRoYXQgaXMgdHJ1bHkgZHluYW1pYyBmb3Igd2hpY2ggYSBzY2hlbWEgY2FuJ3RcbiAqIGJlIGtub3duIGluIGFkdmFuY2Ugbm9yIGNhbiBhIGZ1bmN0aW9uIGJlIHdyaXR0ZW4gdG8gZ2VuZXJhdGUgYSBkeW5hbWljIHNjaGVtYSBmcm9tIG90aGVyXG4gKiBpbnB1dHMsIGl0IG1heSBiZSB1c2VmdWwgdG8gdXMgdGhpcyBoZWxwZXIgdG8gc25pZmYgdGhlIHJldHVybiB2YWx1ZSBhbmQgZ2VuZXJhdGUgYSBiYXNpY1xuICogaW5mZXJyZWQgc2NoZW1hIGZyb20gaXQuXG4gKlxuICogVGhpcyB1dGlsaXR5IGRvZXMgTk9UIGF0dGVtcHQgdG8gZGV0ZXJtaW5lIHtAbGluayBPYmplY3RTY2hlbWFEZWZpbml0aW9uLmlkUHJvcGVydHl9IG9yXG4gKiB7QGxpbmsgT2JqZWN0U2NoZW1hRGVmaW5pdGlvbi5kaXNwbGF5UHJvcGVydHl9IGF0dHJpYnV0ZXMgZm9yXG4gKiBhbiBvYmplY3Qgc2NoZW1hLCB0aG9zZSBhcmUgbGVmdCB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGdlbmVyYXRlU2NoZW1hKG9iaikge1xuICAgIGlmIChBcnJheS5pc0FycmF5KG9iaikpIHtcbiAgICAgICAgaWYgKG9iai5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignTXVzdCBoYXZlIHJlcHJlc2VudGF0aXZlIHZhbHVlLicpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5BcnJheSwgaXRlbXM6IGdlbmVyYXRlU2NoZW1hKG9ialswXSkgfTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdvYmplY3QnKSB7XG4gICAgICAgIGNvbnN0IHByb3BlcnRpZXMgPSB7fTtcbiAgICAgICAgaWYgKG9iaiA9PT0gbnVsbCkge1xuICAgICAgICAgICAgLy8gRGVmYXVsdCBudWxscyB0byBzdHJpbmcgd2hpY2ggaXMgdGhlIGxlYXN0IGNvbW1vbiBkZW5vbWluYXRvci5cbiAgICAgICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5TdHJpbmcgfTtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmopIHtcbiAgICAgICAgICAgIGlmIChvYmouaGFzT3duUHJvcGVydHkoa2V5KSkge1xuICAgICAgICAgICAgICAgIHByb3BlcnRpZXNba2V5XSA9IGdlbmVyYXRlU2NoZW1hKG9ialtrZXldKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LCBwcm9wZXJ0aWVzIH07XG4gICAgfVxuICAgIGVsc2UgaWYgKHR5cGVvZiBvYmogPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5TdHJpbmcgfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5Cb29sZWFuIH07XG4gICAgfVxuICAgIGVsc2UgaWYgKHR5cGVvZiBvYmogPT09ICdudW1iZXInKSB7XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5OdW1iZXIgfTtcbiAgICB9XG4gICAgcmV0dXJuICgwLCBlbnN1cmVfNS5lbnN1cmVVbnJlYWNoYWJsZSkob2JqKTtcbn1cbmV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBnZW5lcmF0ZVNjaGVtYTtcbi8qKlxuICogQSB3cmFwcGVyIGZvciBjcmVhdGluZyBhbnkgc2NoZW1hIGRlZmluaXRpb24uXG4gKlxuICogSWYgeW91IGFyZSBjcmVhdGluZyBhIHNjaGVtYSBmb3IgYW4gb2JqZWN0IChhcyBvcHBvc2VkIHRvIGEgc2NhbGFyIG9yIGFycmF5KSxcbiAqIHVzZSB0aGUgbW9yZSBzcGVjaWZpYyB7QGxpbmsgbWFrZU9iamVjdFNjaGVtYX0uXG4gKlxuICogSXQgaXMgYWx3YXlzIHJlY29tbWVuZGVkIHRvIHVzZSB3cmFwcGVyIGZ1bmN0aW9ucyBmb3IgY3JlYXRpbmcgdG9wLWxldmVsIHNjaGVtYVxuICogb2JqZWN0cyByYXRoZXIgdGhhbiBzcGVjaWZ5aW5nIG9iamVjdCBsaXRlcmFscy4gV3JhcHBlcnMgdmFsaWRhdGUgeW91ciBzY2hlbWFzXG4gKiBhdCBjcmVhdGlvbiB0aW1lLCBwcm92aWRlIGJldHRlciBUeXBlU2NyaXB0IHR5cGUgaW5mZXJlbmNlLCBhbmQgY2FuIHJlZHVjZVxuICogYm9pbGVycGxhdGUuXG4gKlxuICogQXQgdGhpcyB0aW1lLCB0aGlzIHdyYXBwZXIgcHJvdmlkZXMgb25seSBiZXR0ZXIgVHlwZVNjcmlwdCB0eXBlIGluZmVyZW5jZSxcbiAqIGJ1dCBpdCBtYXkgZG8gdmFsaWRhdGlvbiBpbiBhIGZ1dHVyZSBTREsgdmVyc2lvbi5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VTY2hlbWEoe1xuICogICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAqICAgaXRlbXM6IHt0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmd9LFxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZVNjaGVtYShzY2hlbWEpIHtcbiAgICByZXR1cm4gc2NoZW1hO1xufVxuZXhwb3J0cy5tYWtlU2NoZW1hID0gbWFrZVNjaGVtYTtcbi8qKlxuICogQSB3cmFwcGVyIGZvciBjcmVhdGluZyBhIHNjaGVtYSBkZWZpbml0aW9uIGZvciBhbiBvYmplY3QgdmFsdWUuXG4gKlxuICogSXQgaXMgYWx3YXlzIHJlY29tbWVuZGVkIHRvIHVzZSB3cmFwcGVyIGZ1bmN0aW9ucyBmb3IgY3JlYXRpbmcgdG9wLWxldmVsIHNjaGVtYVxuICogb2JqZWN0cyByYXRoZXIgdGhhbiBzcGVjaWZ5aW5nIG9iamVjdCBsaXRlcmFscy4gV3JhcHBlcnMgdmFsaWRhdGUgeW91ciBzY2hlbWFzXG4gKiBhdCBjcmVhdGlvbiB0aW1lLCBwcm92aWRlIGJldHRlciBUeXBlU2NyaXB0IHR5cGUgaW5mZXJlbmNlLCBhbmQgY2FuIHJlZHVjZVxuICogYm9pbGVycGxhdGUuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAqICAgaWQ6IFwiZW1haWxcIixcbiAqICAgcHJpbWFyeTogXCJuYW1lXCIsXG4gKiAgIHByb3BlcnRpZXM6IHtcbiAqICAgICBlbWFpbDoge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICogICAgIG5hbWU6IHt0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAqICAgfSxcbiAqIH0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VPYmplY3RTY2hlbWEoc2NoZW1hRGVmKSB7XG4gICAgY29uc3Qgc2NoZW1hID0geyAuLi5zY2hlbWFEZWYsIHR5cGU6IFZhbHVlVHlwZS5PYmplY3QgfTtcbiAgICAvLyBJbiBjYXNlIGEgc2luZ2xlIHNjaGVtYSBvYmplY3Qgd2FzIHVzZWQgZm9yIG11bHRpcGxlIHByb3BlcnRpZXMsIG1ha2UgY29waWVzIGZvciBlYWNoIG9mIHRoZW0uXG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoc2NoZW1hLnByb3BlcnRpZXMpKSB7XG4gICAgICAgIC8vICd0eXBlJyB3YXMganVzdCBjcmVhdGVkIGZyb20gc2NyYXRjaCBhYm92ZVxuICAgICAgICBpZiAoa2V5ICE9PSAndHlwZScpIHtcbiAgICAgICAgICAgIC8vIFR5cGVzY3JpcHQgZG9lc24ndCBsaWtlIHRoZSByYXcgc2NoZW1hLnByb3BlcnRpZXNba2V5XSAob24gdGhlIGxlZnQgb25seSB0aG91Z2guLi4pXG4gICAgICAgICAgICBjb25zdCB0eXBlZEtleSA9IGtleTtcbiAgICAgICAgICAgIGNvbnN0IHNjaGVtYUZvck9wdGlvbnMgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hKHNjaGVtYS5wcm9wZXJ0aWVzW2tleV0pO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uc1ZhbHVlID0gc2NoZW1hRm9yT3B0aW9ucyA9PT0gbnVsbCB8fCBzY2hlbWFGb3JPcHRpb25zID09PSB2b2lkIDAgPyB2b2lkIDAgOiBzY2hlbWFGb3JPcHRpb25zLm9wdGlvbnM7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25zRnVuY3Rpb24gPSB0eXBlb2Ygb3B0aW9uc1ZhbHVlID09PSAnZnVuY3Rpb24nID8gb3B0aW9uc1ZhbHVlIDogdW5kZWZpbmVkO1xuICAgICAgICAgICAgc2NoZW1hLnByb3BlcnRpZXNbdHlwZWRLZXldID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShzY2hlbWEucHJvcGVydGllc1trZXldKTtcbiAgICAgICAgICAgIC8vIE9wdGlvbnMgZ2V0cyBtYW51YWxseSBjb3BpZWQgb3ZlciBiZWNhdXNlIGl0IG1heSBiZSBhIGZ1bmN0aW9uLCB3aGljaCBkZWVwQ29weSB3b3VsZG4ndFxuICAgICAgICAgICAgLy8gc3VwcG9ydC5cbiAgICAgICAgICAgIGlmIChvcHRpb25zRnVuY3Rpb24pIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzY2hlbWFDb3B5Rm9yT3B0aW9ucyA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWEoc2NoZW1hLnByb3BlcnRpZXNbdHlwZWRLZXldKTtcbiAgICAgICAgICAgICAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShzY2hlbWFDb3B5Rm9yT3B0aW9ucywgJ2RlZXBDb3B5KCkgYnJva2UgbWF5YmVVbndyYXBBcnJheVNjaGVtYT8uLi4nKTtcbiAgICAgICAgICAgICAgICBzY2hlbWFDb3B5Rm9yT3B0aW9ucy5vcHRpb25zID0gb3B0aW9uc0Z1bmN0aW9uO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHZhbGlkYXRlT2JqZWN0U2NoZW1hKHNjaGVtYSk7XG4gICAgcmV0dXJuIHNjaGVtYTtcbn1cbmV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IG1ha2VPYmplY3RTY2hlbWE7XG5mdW5jdGlvbiB2YWxpZGF0ZU9iamVjdFNjaGVtYShzY2hlbWEpIHtcbiAgICAvLyBUT0RPKGpvbmF0aGFuKTogVGhlc2Ugc2hvdWxkIGFsbCBtb3ZlIHRvIHVwbG9hZF92YWxpZGF0aW9uIGNoZWNrcywgc2luY2UgdGhlc2UgYXJlbid0IGdldHRpbmdcbiAgICAvLyBlbmZvcmNlZCBvbiB1cGxvYWQgYW5kIGEgaGFja2VkIENMSSBjb3VsZCBqdXN0IGJ5cGFzcyB0aGVzZS5cbiAgICAvLyBUaGVzZSBhcmVuJ3QgcGFydGljdWxhcmx5IGltcG9ydGFudCBjaGVja3MsIHRoZXkncmUgbW9yZSBqdXN0IGFpZHMgZm9yIHRoZSBtYWtlclxuICAgIC8vIHNvIHRoYXQgdGhlaXIgcmVmZXJlbmNlIGFuZCBwZW9wbGUgdmFsdWVzIHdvbid0IGJlIGJyb2tlbiBhdCBydW50aW1lLlxuICAgIGlmIChzY2hlbWEuY29kYVR5cGUgPT09IFZhbHVlSGludFR5cGUuUmVmZXJlbmNlKSB7XG4gICAgICAgIGNvbnN0IHsgaWQsIGlkZW50aXR5LCBwcmltYXJ5IH0gPSAoMCwgbWlncmF0aW9uXzEub2JqZWN0U2NoZW1hSGVscGVyKShzY2hlbWEpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShpZCwgJ2lkUHJvcGVydHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShpZGVudGl0eSwgJ2lkZW50aXR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEocHJpbWFyeSwgJ2Rpc3BsYXlQcm9wZXJ0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKCgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkKSwgc2NoZW1hLCAnaWRQcm9wZXJ0eScpO1xuICAgICAgICBjaGVja1NjaGVtYVByb3BlcnR5SXNSZXF1aXJlZCgoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShwcmltYXJ5KSwgc2NoZW1hLCAnZGlzcGxheVByb3BlcnR5Jyk7XG4gICAgfVxuICAgIGlmIChzY2hlbWEuY29kYVR5cGUgPT09IFZhbHVlSGludFR5cGUuUGVyc29uKSB7XG4gICAgICAgIGNvbnN0IHsgaWQgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkLCAnaWRQcm9wZXJ0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKCgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkKSwgc2NoZW1hLCAnaWRQcm9wZXJ0eScpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtfcHJvcGVydHlLZXksIHByb3BlcnR5U2NoZW1hXSBvZiBPYmplY3QuZW50cmllcyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgaWYgKHByb3BlcnR5U2NoZW1hLnR5cGUgPT09IFZhbHVlVHlwZS5PYmplY3QpIHtcbiAgICAgICAgICAgIHZhbGlkYXRlT2JqZWN0U2NoZW1hKHByb3BlcnR5U2NoZW1hKTtcbiAgICAgICAgfVxuICAgIH1cbn1cbmZ1bmN0aW9uIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGZpZWxkLCBmaWVsZE5hbWUsIGNvZGFUeXBlKSB7XG4gICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoZmllbGQsIGBPYmplY3RzIHdpdGggY29kYVR5cGUgXCIke2NvZGFUeXBlfVwiIHJlcXVpcmUgYSBcIiR7ZmllbGROYW1lfVwiIHByb3BlcnR5IGluIHRoZSBzY2hlbWEgZGVmaW5pdGlvbi5gKTtcbn1cbmZ1bmN0aW9uIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKGZpZWxkLCBzY2hlbWEsIHJlZmVyZW5jZWRCeVByb3BlcnR5TmFtZSkge1xuICAgIGNvbnN0IHsgcHJvcGVydGllcywgY29kYVR5cGUgfSA9IHNjaGVtYTtcbiAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKShwcm9wZXJ0aWVzW2ZpZWxkXSwgYCR7cmVmZXJlbmNlZEJ5UHJvcGVydHlOYW1lfSBzZXQgdG8gdW5kZWZpbmVkIGZpZWxkIFwiJHtmaWVsZH1cImApO1xuICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKHByb3BlcnRpZXNbZmllbGRdLnJlcXVpcmVkLCBgRmllbGQgXCIke2ZpZWxkfVwiIG11c3QgYmUgbWFya2VkIGFzIHJlcXVpcmVkIGluIHNjaGVtYSB3aXRoIGNvZGFUeXBlIFwiJHtjb2RhVHlwZX1cIi5gKTtcbn1cbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBrZXkgaW50byBQYXNjYWxDYXNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWFLZXkoa2V5KSB7XG4gICAgLy8gQ29sb25zIGNhdXNlIHByb2JsZW1zIGluIG91ciBmb3JtdWxhIGhhbmRsaW5nLlxuICAgIHJldHVybiAoMCwgcGFzY2FsY2FzZV8xLmRlZmF1bHQpKGtleSkucmVwbGFjZSgvOi9nLCAnXycpO1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWFLZXkgPSBub3JtYWxpemVTY2hlbWFLZXk7XG4vKipcbiAqIE5vcm1hbGl6ZXMgYSBzY2hlbWEgcHJvcGVydHkga2V5IHBhdGguIFRoaXMgaW50ZXJwcmV0cyBcIi5cInMgYXMgYWNjZXNzaW5nIG9iamVjdCBwcm9wZXJ0aWVzXG4gKiBhbmQgXCJbXVwiIGFzIGFjY2Vzc2luZyBhcnJheSBpdGVtcy4gVXNlcyBub3JtYWxpemVTY2hlbWFLZXkgdG8gbm9ybWFsaXplIGVhY2ggcGFydCBpbi1iZXR3ZWVuLlxuICpcbiAqIFRoaXMgaXMgdXNlZCBmb3Igb2JqZWN0IHNjaGVtYSBwcm9wZXJ0aWVzIHRoYXQgc3VwcG9ydCBwYXRoIHByb2plY3Rpb24uXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYUtleVBhdGgoa2V5LCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIC8vIFRyeSBhbiBleGFjdCBtYXRjaCBvbiB0aGUgcHJvcGVydGllcyBmaXJzdC5cbiAgICBpZiAobm9ybWFsaXplZFByb3BlcnRpZXMuaGFzT3duUHJvcGVydHkobm9ybWFsaXplU2NoZW1hS2V5KGtleSkpKSB7XG4gICAgICAgIHJldHVybiBub3JtYWxpemVTY2hlbWFLZXkoa2V5KTtcbiAgICB9XG4gICAgLy8gVHJ5IHNwbGl0dGluZyBieSAuIHRvIGhhbmRsZSBqc29uIHBhdGhzLlxuICAgIHJldHVybiBrZXlcbiAgICAgICAgLnNwbGl0KCcuJylcbiAgICAgICAgLm1hcCh2YWwgPT4ge1xuICAgICAgICBsZXQgcGFydFRvTm9ybWFsaXplID0gdmFsO1xuICAgICAgICBsZXQgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbiA9ICcnO1xuICAgICAgICAvLyBIYW5kbGVzIGFycmF5IHBhdGhpbmcuXG4gICAgICAgIGlmICh2YWwuaW5jbHVkZXMoJ1snKSkge1xuICAgICAgICAgICAgcGFydFRvTm9ybWFsaXplID0gdmFsLnN1YnN0cmluZygwLCB2YWwuaW5kZXhPZignWycpKTtcbiAgICAgICAgICAgIHBhcnRUb0lnbm9yZU5vcm1hbGl6YXRpb24gPSB2YWwuc3Vic3RyaW5nKHZhbC5pbmRleE9mKCdbJykpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBub3JtYWxpemVTY2hlbWFLZXkocGFydFRvTm9ybWFsaXplKSArIHBhcnRUb0lnbm9yZU5vcm1hbGl6YXRpb247XG4gICAgfSlcbiAgICAgICAgLmpvaW4oJy4nKTtcbn1cbmV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5UGF0aCA9IG5vcm1hbGl6ZVNjaGVtYUtleVBhdGg7XG4vKipcbiAqIE5vcm1hbGl6ZXMgYSBzY2hlbWEgUHJvcGVydHlJZGVudGlmaWVyIGJ5IGNvbnZlcnRpbmcgaXQgdG8gUGFzY2FsQ2FzZS5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGtleSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIHtcbiAgICBpZiAodHlwZW9mIGtleSA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleVBhdGgoa2V5LCBub3JtYWxpemVkUHJvcGVydGllcyk7XG4gICAgfVxuICAgIGNvbnN0IHsgbGFiZWwsIHByb3BlcnR5OiB2YWx1ZSwgcGxhY2Vob2xkZXIsIC4uLnJlc3QgfSA9IGtleTtcbiAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgcHJvcGVydHk6IG5vcm1hbGl6ZVNjaGVtYUtleVBhdGgodmFsdWUsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSxcbiAgICAgICAgbGFiZWwsXG4gICAgICAgIHBsYWNlaG9sZGVyLFxuICAgIH07XG59XG5mdW5jdGlvbiBub3JtYWxpemVJbmRleFByb3BlcnR5KHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmICdzdHJhdGVneScgaW4gdmFsdWUpIHtcbiAgICAgICAgY29uc3QgeyBwcm9wZXJ0eSwgc3RyYXRlZ3ksIC4uLnJlc3QgfSA9IHZhbHVlO1xuICAgICAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBwcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcyksXG4gICAgICAgICAgICBzdHJhdGVneSxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih2YWx1ZSwgbm9ybWFsaXplZFByb3BlcnRpZXMpO1xufVxuZnVuY3Rpb24gbm9ybWFsaXplQ29udGVudENhdGVnb3JpemF0aW9uKHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIHN3aXRjaCAodmFsdWUudHlwZSkge1xuICAgICAgICBjYXNlIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGUuTWVzc2FnaW5nOlxuICAgICAgICBjYXNlIENvbnRlbnRDYXRlZ29yaXphdGlvblR5cGUuRG9jdW1lbnQ6XG4gICAgICAgIGNhc2UgQ29udGVudENhdGVnb3JpemF0aW9uVHlwZS5Db21tZW50OiB7XG4gICAgICAgICAgICBjb25zdCB7IHR5cGUsIC4uLnJlc3QgfSA9IHZhbHVlO1xuICAgICAgICAgICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgICAgICAgICAgcmV0dXJuIHsgdHlwZSB9O1xuICAgICAgICB9XG4gICAgICAgIGNhc2UgQ29udGVudENhdGVnb3JpemF0aW9uVHlwZS5FbWFpbDoge1xuICAgICAgICAgICAgY29uc3QgeyB0eXBlLCB0b1Byb3BlcnR5LCBmcm9tUHJvcGVydHksIHN1YmplY3RQcm9wZXJ0eSwgaHRtbEJvZHlQcm9wZXJ0eSwgcGxhaW5UZXh0Qm9keVByb3BlcnR5LCAuLi5yZXN0IH0gPSB2YWx1ZTtcbiAgICAgICAgICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgdHlwZSxcbiAgICAgICAgICAgICAgICB0b1Byb3BlcnR5OiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodG9Qcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICAgICAgICAgIGZyb21Qcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGZyb21Qcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICAgICAgICAgIHN1YmplY3RQcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHN1YmplY3RQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICAgICAgICAgIGh0bWxCb2R5UHJvcGVydHk6IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihodG1sQm9keVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcyksXG4gICAgICAgICAgICAgICAgcGxhaW5UZXh0Qm9keVByb3BlcnR5OiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocGxhaW5UZXh0Qm9keVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcyksXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV81LmVuc3VyZVVucmVhY2hhYmxlKSh2YWx1ZSk7XG4gICAgfVxufVxuZnVuY3Rpb24gaXNDYXRlZ29yaXphdGlvbkluZGV4RGVmaW5pdGlvbihpbmRleCkge1xuICAgIHJldHVybiAnY29udGVudENhdGVnb3JpemF0aW9uJyBpbiBpbmRleDtcbn1cbmV4cG9ydHMuaXNDYXRlZ29yaXphdGlvbkluZGV4RGVmaW5pdGlvbiA9IGlzQ2F0ZWdvcml6YXRpb25JbmRleERlZmluaXRpb247XG5mdW5jdGlvbiBpc0N1c3RvbUluZGV4RGVmaW5pdGlvbihpbmRleCkge1xuICAgIHJldHVybiAncHJvcGVydGllcycgaW4gaW5kZXg7XG59XG5leHBvcnRzLmlzQ3VzdG9tSW5kZXhEZWZpbml0aW9uID0gaXNDdXN0b21JbmRleERlZmluaXRpb247XG5mdW5jdGlvbiBub3JtYWxpemVJbmRleERlZmluaXRpb24oaW5kZXgsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgLy8gSGFuZGxlIGNhdGVnb3JpemF0aW9uIGluZGV4IGRlZmluaXRpb25zLlxuICAgIGlmIChpc0NhdGVnb3JpemF0aW9uSW5kZXhEZWZpbml0aW9uKGluZGV4KSkge1xuICAgICAgICBjb25zdCB7IGNvbnRlbnRDYXRlZ29yaXphdGlvbiwgYXV0aG9yaXR5Tm9ybVByb3BlcnR5LCBwb3B1bGFyaXR5Tm9ybVByb3BlcnR5LCBmaWx0ZXJhYmxlUHJvcGVydGllcywgLi4ucmVzdCB9ID0gaW5kZXg7XG4gICAgICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGNvbnRlbnRDYXRlZ29yaXphdGlvbjogbm9ybWFsaXplQ29udGVudENhdGVnb3JpemF0aW9uKGNvbnRlbnRDYXRlZ29yaXphdGlvbiwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICAgICAgYXV0aG9yaXR5Tm9ybVByb3BlcnR5OiBhdXRob3JpdHlOb3JtUHJvcGVydHlcbiAgICAgICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihhdXRob3JpdHlOb3JtUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgcG9wdWxhcml0eU5vcm1Qcm9wZXJ0eTogcG9wdWxhcml0eU5vcm1Qcm9wZXJ0eVxuICAgICAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHBvcHVsYXJpdHlOb3JtUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgZmlsdGVyYWJsZVByb3BlcnRpZXM6IGZpbHRlcmFibGVQcm9wZXJ0aWVzID09PSBudWxsIHx8IGZpbHRlcmFibGVQcm9wZXJ0aWVzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBmaWx0ZXJhYmxlUHJvcGVydGllcy5tYXAocHJvcCA9PiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcCwgbm9ybWFsaXplZFByb3BlcnRpZXMpKSxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgLy8gSGFuZGxlIGN1c3RvbSBpbmRleCBkZWZpbml0aW9ucy5cbiAgICBjb25zdCB7IHByb3BlcnRpZXMsIGNvbnRleHRQcm9wZXJ0aWVzLCBhdXRob3JpdHlOb3JtUHJvcGVydHksIHBvcHVsYXJpdHlOb3JtUHJvcGVydHksIGZpbHRlcmFibGVQcm9wZXJ0aWVzLCAuLi5yZXN0IH0gPSBpbmRleDtcbiAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgcHJvcGVydGllczogcHJvcGVydGllcy5tYXAocHJvcCA9PiBub3JtYWxpemVJbmRleFByb3BlcnR5KHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSksXG4gICAgICAgIGNvbnRleHRQcm9wZXJ0aWVzOiBjb250ZXh0UHJvcGVydGllc1xuICAgICAgICAgICAgPyBjb250ZXh0UHJvcGVydGllcy5tYXAocHJvcCA9PiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcCwgbm9ybWFsaXplZFByb3BlcnRpZXMpKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGF1dGhvcml0eU5vcm1Qcm9wZXJ0eTogYXV0aG9yaXR5Tm9ybVByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihhdXRob3JpdHlOb3JtUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHBvcHVsYXJpdHlOb3JtUHJvcGVydHk6IHBvcHVsYXJpdHlOb3JtUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHBvcHVsYXJpdHlOb3JtUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGZpbHRlcmFibGVQcm9wZXJ0aWVzOiBmaWx0ZXJhYmxlUHJvcGVydGllcyA9PT0gbnVsbCB8fCBmaWx0ZXJhYmxlUHJvcGVydGllcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogZmlsdGVyYWJsZVByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSksXG4gICAgfTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZVBhcmVudERlZmluaXRpb24ocGFyZW50LCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIHJldHVybiB7XG4gICAgICAgIHBhcmVudElkUHJvcGVydHk6IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwYXJlbnQucGFyZW50SWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICBwZXJtaXNzaW9uczogcGFyZW50LnBlcm1pc3Npb25zLFxuICAgICAgICBsaWZlY3ljbGU6IHBhcmVudC5saWZlY3ljbGUsXG4gICAgfTtcbn1cbi8qKlxuICogQXR0ZW1wdHMgdG8gdHJhbnNmb3JtIGEgcHJvcGVydHkgdmFsdWUgKHdoaWNoIG1heSBiZSBhIGpzb24tcGF0aCBzdHJpbmcgb3IgYSBub3JtYWwgb2JqZWN0IHNjaGVtYSBwcm9wZXJ0eSkgaW50b1xuICogYSBwYXRoIHRvIGFjY2VzcyB0aGUgcmVsZXZhbnQgc2NoZW1hLiBTcGVjaWZpY2FsbHkgdGhpcyBoYW5kbGVzIHRoZSBjYXNlIG9mXG4gKiAgIDEpIG9iamVjdCBzY2hlbWFzIHdoaWNoIGhhdmUgYW4gaW50ZXJtZWRpYXRlIGBwcm9wZXJ0aWVzYCBvYmplY3QgYW5kXG4gKiAgIDIpIGFycmF5IHNjaGVtYXMgd2hpY2ggaGF2ZSBhbiBpbnRlcm1lZGlhdGUgYGl0ZW1zYCBvYmplY3QgdG8gdHJhdmVyc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGgocHJvcGVydHlWYWx1ZSkge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRWYWx1ZSA9IHByb3BlcnR5VmFsdWVcbiAgICAgICAgLnNwbGl0KCcuJylcbiAgICAgICAgLm1hcCh2YWwgPT4ge1xuICAgICAgICByZXR1cm4gdmFsLnJlcGxhY2UoL1xcWyguKj8pXFxdLywgJy5pdGVtcycpO1xuICAgIH0pXG4gICAgICAgIC5qb2luKCcucHJvcGVydGllcy4nKTtcbiAgICByZXR1cm4gbm9ybWFsaXplZFZhbHVlO1xufVxuZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoID0gbm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aDtcbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYShzY2hlbWEpIHtcbiAgICBpZiAoaXNBcnJheShzY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5zY2hlbWEsXG4gICAgICAgICAgICB0eXBlOiBWYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICBpdGVtczogbm9ybWFsaXplU2NoZW1hKHNjaGVtYS5pdGVtcyksXG4gICAgICAgIH07XG4gICAgfVxuICAgIGVsc2UgaWYgKGlzT2JqZWN0KHNjaGVtYSkpIHtcbiAgICAgICAgLy8gVGhlIGBhcyBUYCBoZXJlIHNlZW1zIGxpa2UgYSB0eXBlc2NyaXB0IGJ1Zy4uLiBzaG91bGRuJ3QgdGhlIGFib3ZlIHR5cGVndWFyZCBiZVxuICAgICAgICAvLyBzdWZmaWNpZW50IHRvIGRlZmluZSBUID09PSBHZW5lcmljT2JqZWN0U2NoZW1hP1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplT2JqZWN0U2NoZW1hKHNjaGVtYSk7XG4gICAgfVxuICAgIC8vIFdlIGFsd2F5cyBtYWtlIGEgY29weSBvZiB0aGUgaW5wdXQgc2NoZW1hIHNvIHdlIG5ldmVyIGFjY2lkZW50YWxseSBtdXRhdGUgaXQuXG4gICAgcmV0dXJuIHsgLi4uc2NoZW1hIH07XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYSA9IG5vcm1hbGl6ZVNjaGVtYTtcbmZ1bmN0aW9uIG5vcm1hbGl6ZU9iamVjdFNjaGVtYShzY2hlbWEpIHtcbiAgICBjb25zdCBub3JtYWxpemVkUHJvcGVydGllcyA9IHt9O1xuICAgIGNvbnN0IHsgYXR0cmlidXRpb24sIG9wdGlvbnMsIHJlcXVpcmVGb3JVcGRhdGVzLCBjb2RhVHlwZSwgZGVzY3JpcHRpb24sIGRpc3BsYXlQcm9wZXJ0eSwgZmVhdHVyZWQsIGZlYXR1cmVkUHJvcGVydGllcywgaWQsIGlkZW50aXR5LCBpZFByb3BlcnR5LCBpbWFnZVByb3BlcnR5LCBpbmNsdWRlVW5rbm93blByb3BlcnRpZXMsIGxpbmtQcm9wZXJ0eSwgcHJpbWFyeSwgcHJvcGVydGllcywgc25pcHBldFByb3BlcnR5LCBzdWJ0aXRsZVByb3BlcnRpZXMsIHRpdGxlUHJvcGVydHksIHR5cGUsIFxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbmFtaW5nLWNvbnZlbnRpb25cbiAgICBfX3BhY2tJZCwgY3JlYXRlZEF0UHJvcGVydHksIGNyZWF0ZWRCeVByb3BlcnR5LCBtb2RpZmllZEF0UHJvcGVydHksIG1vZGlmaWVkQnlQcm9wZXJ0eSwgdXNlckVtYWlsUHJvcGVydHksIHVzZXJJZFByb3BlcnR5LCBncm91cElkUHJvcGVydHksIG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgdmVyc2lvblByb3BlcnR5LCBpbmRleCwgcGFyZW50LCAuLi5yZXN0IH0gPSBzY2hlbWE7XG4gICAgLy8gSGF2ZSBUUyBlbnN1cmUgd2UgZG9uJ3QgZm9yZ2V0IGFib3V0IG5ldyBmaWVsZHMgaW4gdGhpcyBmdW5jdGlvbi5cbiAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMocHJvcGVydGllcykpIHtcbiAgICAgICAgY29uc3Qgbm9ybWFsaXplZEtleSA9IG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpO1xuICAgICAgICBjb25zdCBwcm9wZXJ0eSA9IHByb3BlcnRpZXNba2V5XTtcbiAgICAgICAgY29uc3QgeyBkaXNwbGF5TmFtZSwgZml4ZWRJZCwgZnJvbUtleSwgbXV0YWJsZSwgb3JpZ2luYWxLZXksIHJlcXVpcmVkIH0gPSBwcm9wZXJ0eTtcbiAgICAgICAgaWYgKG9yaWdpbmFsS2V5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ09yaWdpbmFsIGtleSBpcyBvbmx5IGZvciBpbnRlcm5hbCB1c2UuJyk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgbm9ybWFsaXplZFByb3BlcnR5QXR0cnMgPSB7XG4gICAgICAgICAgICBkaXNwbGF5TmFtZSxcbiAgICAgICAgICAgIGZpeGVkSWQsXG4gICAgICAgICAgICBmcm9tS2V5OiBmcm9tS2V5IHx8IChub3JtYWxpemVkS2V5ICE9PSBrZXkgPyBrZXkgOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgbXV0YWJsZSxcbiAgICAgICAgICAgIG9yaWdpbmFsS2V5OiBrZXksXG4gICAgICAgICAgICByZXF1aXJlZCxcbiAgICAgICAgfTtcbiAgICAgICAgbm9ybWFsaXplZFByb3BlcnRpZXNbbm9ybWFsaXplZEtleV0gPSBPYmplY3QuYXNzaWduKG5vcm1hbGl6ZVNjaGVtYShwcm9wZXJ0eSksIG5vcm1hbGl6ZWRQcm9wZXJ0eUF0dHJzKTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgYXR0cmlidXRpb24sXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIHJlcXVpcmVGb3JVcGRhdGVzLFxuICAgICAgICBjb2RhVHlwZSxcbiAgICAgICAgZGVzY3JpcHRpb24sXG4gICAgICAgIGRpc3BsYXlQcm9wZXJ0eTogZGlzcGxheVByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hS2V5KGRpc3BsYXlQcm9wZXJ0eSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGZlYXR1cmVkOiBmZWF0dXJlZCA/IGZlYXR1cmVkLm1hcChub3JtYWxpemVTY2hlbWFLZXkpIDogdW5kZWZpbmVkLFxuICAgICAgICBmZWF0dXJlZFByb3BlcnRpZXM6IGZlYXR1cmVkUHJvcGVydGllcyA/IGZlYXR1cmVkUHJvcGVydGllcy5tYXAobm9ybWFsaXplU2NoZW1hS2V5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaWQ6IGlkID8gbm9ybWFsaXplU2NoZW1hS2V5KGlkKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaWRlbnRpdHksXG4gICAgICAgIGlkUHJvcGVydHk6IGlkUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFLZXkoaWRQcm9wZXJ0eSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGltYWdlUHJvcGVydHk6IGltYWdlUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoaW1hZ2VQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBpbmNsdWRlVW5rbm93blByb3BlcnRpZXMsXG4gICAgICAgIGxpbmtQcm9wZXJ0eTogbGlua1Byb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGxpbmtQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBwcmltYXJ5OiBwcmltYXJ5ID8gbm9ybWFsaXplU2NoZW1hS2V5KHByaW1hcnkpIDogdW5kZWZpbmVkLFxuICAgICAgICBwcm9wZXJ0aWVzOiBub3JtYWxpemVkUHJvcGVydGllcyxcbiAgICAgICAgc25pcHBldFByb3BlcnR5OiBzbmlwcGV0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHNuaXBwZXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgc3VidGl0bGVQcm9wZXJ0aWVzOiBzdWJ0aXRsZVByb3BlcnRpZXNcbiAgICAgICAgICAgID8gc3VidGl0bGVQcm9wZXJ0aWVzLm1hcChzdWJQcm9wID0+IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihzdWJQcm9wLCBub3JtYWxpemVkUHJvcGVydGllcykpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdGl0bGVQcm9wZXJ0eTogdGl0bGVQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih0aXRsZVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIGNyZWF0ZWRBdFByb3BlcnR5OiBjcmVhdGVkQXRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoY3JlYXRlZEF0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGNyZWF0ZWRCeVByb3BlcnR5OiBjcmVhdGVkQnlQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoY3JlYXRlZEJ5UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1vZGlmaWVkQXRQcm9wZXJ0eTogbW9kaWZpZWRBdFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtb2RpZmllZEF0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1vZGlmaWVkQnlQcm9wZXJ0eTogbW9kaWZpZWRCeVByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtb2RpZmllZEJ5UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHVzZXJFbWFpbFByb3BlcnR5OiB1c2VyRW1haWxQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodXNlckVtYWlsUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHVzZXJJZFByb3BlcnR5OiB1c2VySWRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodXNlcklkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGdyb3VwSWRQcm9wZXJ0eTogZ3JvdXBJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihncm91cElkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1lbWJlckdyb3VwSWRQcm9wZXJ0eTogbWVtYmVyR3JvdXBJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtZW1iZXJHcm91cElkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHZlcnNpb25Qcm9wZXJ0eTogdmVyc2lvblByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih2ZXJzaW9uUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGluZGV4OiBpbmRleCA/IG5vcm1hbGl6ZUluZGV4RGVmaW5pdGlvbihpbmRleCwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBwYXJlbnQ6IHBhcmVudCA/IG5vcm1hbGl6ZVBhcmVudERlZmluaXRpb24ocGFyZW50LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsXG4gICAgfTtcbn1cbmV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gbm9ybWFsaXplT2JqZWN0U2NoZW1hO1xuLyoqXG4gKiBDb252ZW5pZW5jZSBmb3IgY3JlYXRpbmcgYSByZWZlcmVuY2Ugb2JqZWN0IHNjaGVtYSBmcm9tIGFuIGV4aXN0aW5nIHNjaGVtYSBmb3IgdGhlXG4gKiBvYmplY3QuIENvcGllcyBvdmVyIHRoZSBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgYW5kIGRpc3BsYXlQcm9wZXJ0eSBmcm9tIHRoZSBzY2hlbWEsXG4gKiBhbmQgdGhlIHN1YnNldCBvZiBwcm9wZXJ0aWVzIGluZGljYXRlZCBieSB0aGUgaWRQcm9wZXJ0eSBhbmQgZGlzcGxheVByb3BlcnR5LlxuICogQSByZWZlcmVuY2Ugc2NoZW1hIGNhbiBhbHdheXMgYmUgZGVmaW5lZCBkaXJlY3RseSwgYnV0IGlmIHlvdSBhbHJlYWR5IGhhdmUgYW4gb2JqZWN0XG4gKiBzY2hlbWEgaXQgcHJvdmlkZXMgYmV0dGVyIGNvZGUgcmV1c2UgdG8gZGVyaXZlIGEgcmVmZXJlbmNlIHNjaGVtYSBpbnN0ZWFkLlxuICovXG5mdW5jdGlvbiBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYShzY2hlbWEsIGlkZW50aXR5TmFtZSkge1xuICAgIGNvbnN0IHsgdHlwZSwgaWQsIHByaW1hcnksIGlkZW50aXR5LCBwcm9wZXJ0aWVzLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcyB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICBjb25zdCB7IG11dGFibGUgfSA9IHNjaGVtYTtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZGVudGl0eSB8fCBpZGVudGl0eU5hbWUsICdTb3VyY2Ugc2NoZW1hIG11c3QgaGF2ZSBhbiBpZGVudGl0eSBmaWVsZCwgb3IgeW91IG11c3QgcHJvdmlkZSBhbiBpZGVudGl0eSBuYW1lIGZvciB0aGUgcmVmZXJlbmNlLicpO1xuICAgIGNvbnN0IHZhbGlkSWQgPSAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZCk7XG4gICAgY29uc3QgcmVmZXJlbmNlUHJvcGVydGllcyA9IHsgW3ZhbGlkSWRdOiBwcm9wZXJ0aWVzW3ZhbGlkSWRdIH07XG4gICAgaWYgKHByaW1hcnkgJiYgcHJpbWFyeSAhPT0gaWQpIHtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1twcmltYXJ5XSwgYERpc3BsYXkgcHJvcGVydHkgXCIke3ByaW1hcnl9XCIgbXVzdCByZWZlciB0byBhIHZhbGlkIHByb3BlcnR5IHNjaGVtYS5gKTtcbiAgICAgICAgcmVmZXJlbmNlUHJvcGVydGllc1twcmltYXJ5XSA9IHByb3BlcnRpZXNbcHJpbWFyeV07XG4gICAgfVxuICAgIGNvbnN0IHJlZmVyZW5jZVNjaGVtYSA9IHtcbiAgICAgICAgY29kYVR5cGU6IFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLFxuICAgICAgICBkaXNwbGF5UHJvcGVydHk6IHByaW1hcnksXG4gICAgICAgIGlkZW50aXR5OiBpZGVudGl0eSB8fCB7IG5hbWU6ICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkZW50aXR5TmFtZSkgfSxcbiAgICAgICAgaWRQcm9wZXJ0eTogaWQsXG4gICAgICAgIG11dGFibGUsXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIHByb3BlcnRpZXM6IHJlZmVyZW5jZVByb3BlcnRpZXMsXG4gICAgICAgIHR5cGUsXG4gICAgICAgIHJlcXVpcmVGb3JVcGRhdGVzLFxuICAgIH07XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEocmVmZXJlbmNlU2NoZW1hKTtcbn1cbmV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYTtcbi8qKlxuICogQ29udmVuaWVuY2UgZm9yIGRlZmluaW5nIHRoZSByZXN1bHQgc2NoZW1hIGZvciBhbiBhY3Rpb24uIFRoZSBpZGVudGl0eSBlbmFibGVzIENvZGEgdG9cbiAqIHVwZGF0ZSB0aGUgY29ycmVzcG9uZGluZyBzeW5jIHRhYmxlIHJvdywgaWYgaXQgZXhpc3RzLlxuICogWW91IGNvdWxkIGFkZCB0aGUgaWRlbnRpdHkgZGlyZWN0bHksIGJ1dCB0aGF0IHdvdWxkIG1ha2UgdGhlIHNjaGVtYSBsZXNzIHJlLXVzYWJsZS5cbiAqL1xuZnVuY3Rpb24gd2l0aElkZW50aXR5KHNjaGVtYSwgaWRlbnRpdHlOYW1lKSB7XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAgICAuLi4oMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYSksXG4gICAgICAgIGlkZW50aXR5OiB7IG5hbWU6ICgwLCBlbnN1cmVfNC5lbnN1cmVOb25FbXB0eVN0cmluZykoaWRlbnRpdHlOYW1lKSB9LFxuICAgIH0pO1xufVxuZXhwb3J0cy53aXRoSWRlbnRpdHkgPSB3aXRoSWRlbnRpdHk7XG4vKipcbiAqIElmIHNvbWVvbmUgdHJpZXMgdG8gcHV0IGEganMgZnVuY3Rpb24gaW50byBhIGdldFNjaGVtYSByZXN1bHQgaW4gYSBkeW5hbWljIHNjaGVtYSwgaXQncyBub3QgZ29pbmcgdG8gd29yay5cbiAqIFRoaXMgbWV0aG9kIGlzIHRvIGRldGVjdCB0aGlzIHByb2FjdGl2ZWx5IGFuZCBnaXZlIGEgY2xlYXIsIHVzZXItdmlzaWJsZSBlcnJvciBtZXNzYWdlLiBPdGhlcndpc2UgdGhlIGVycm9yXG4gKiB0aGV5J2QgZ2V0IHdvdWxkIGJlIGFuIGludGVybmFsIGVycm9yLCBhbmQgdGhlIHBhY2sgbWFrZXIgdG9vbHMgbG9ncyB3b3VsZCBqdXN0IG1lbnRpb24gdGhhdCBzdHJ1Y3R1cmVkIGNsb25lXG4gKiBmYWlsZWQgdG8gY29weSBhIGZ1bmN0aW9uLlxuICovXG5mdW5jdGlvbiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihkeW5hbWljU2NoZW1hLCBwYXJlbnRLZXkpIHtcbiAgICBpZiAoIWR5bmFtaWNTY2hlbWEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoQXJyYXkuaXNBcnJheShkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICBkeW5hbWljU2NoZW1hLmZvckVhY2goaXRlbSA9PiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihpdGVtKSk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBkeW5hbWljU2NoZW1hID09PSAnb2JqZWN0Jykge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICAgICAgdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24oZHluYW1pY1NjaGVtYVtrZXldLCBrZXkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZHluYW1pY1NjaGVtYSA9PT0gJ2Z1bmN0aW9uJyAmJiBwYXJlbnRLZXkgPT09ICdvcHRpb25zJykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N5bmMgdGFibGVzIHdpdGggZHluYW1pYyBzY2hlbWFzIG11c3QgdXNlIFwib3B0aW9uczogT3B0aW9uc1R5cGUuRHluYW1pY1wiIGluc3RlYWQgb2YgXCJvcHRpb25zOiAoKSA9PiB7Li4ufScpO1xuICAgIH1cbn1cbmV4cG9ydHMudGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24gPSB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbjtcbiIsICJ2YXIgY2xvbmUgPSAoZnVuY3Rpb24oKSB7XG4ndXNlIHN0cmljdCc7XG5cbmZ1bmN0aW9uIF9pbnN0YW5jZW9mKG9iaiwgdHlwZSkge1xuICByZXR1cm4gdHlwZSAhPSBudWxsICYmIG9iaiBpbnN0YW5jZW9mIHR5cGU7XG59XG5cbnZhciBuYXRpdmVNYXA7XG50cnkge1xuICBuYXRpdmVNYXAgPSBNYXA7XG59IGNhdGNoKF8pIHtcbiAgLy8gbWF5YmUgYSByZWZlcmVuY2UgZXJyb3IgYmVjYXVzZSBubyBgTWFwYC4gR2l2ZSBpdCBhIGR1bW15IHZhbHVlIHRoYXQgbm9cbiAgLy8gdmFsdWUgd2lsbCBldmVyIGJlIGFuIGluc3RhbmNlb2YuXG4gIG5hdGl2ZU1hcCA9IGZ1bmN0aW9uKCkge307XG59XG5cbnZhciBuYXRpdmVTZXQ7XG50cnkge1xuICBuYXRpdmVTZXQgPSBTZXQ7XG59IGNhdGNoKF8pIHtcbiAgbmF0aXZlU2V0ID0gZnVuY3Rpb24oKSB7fTtcbn1cblxudmFyIG5hdGl2ZVByb21pc2U7XG50cnkge1xuICBuYXRpdmVQcm9taXNlID0gUHJvbWlzZTtcbn0gY2F0Y2goXykge1xuICBuYXRpdmVQcm9taXNlID0gZnVuY3Rpb24oKSB7fTtcbn1cblxuLyoqXG4gKiBDbG9uZXMgKGNvcGllcykgYW4gT2JqZWN0IHVzaW5nIGRlZXAgY29weWluZy5cbiAqXG4gKiBUaGlzIGZ1bmN0aW9uIHN1cHBvcnRzIGNpcmN1bGFyIHJlZmVyZW5jZXMgYnkgZGVmYXVsdCwgYnV0IGlmIHlvdSBhcmUgY2VydGFpblxuICogdGhlcmUgYXJlIG5vIGNpcmN1bGFyIHJlZmVyZW5jZXMgaW4geW91ciBvYmplY3QsIHlvdSBjYW4gc2F2ZSBzb21lIENQVSB0aW1lXG4gKiBieSBjYWxsaW5nIGNsb25lKG9iaiwgZmFsc2UpLlxuICpcbiAqIENhdXRpb246IGlmIGBjaXJjdWxhcmAgaXMgZmFsc2UgYW5kIGBwYXJlbnRgIGNvbnRhaW5zIGNpcmN1bGFyIHJlZmVyZW5jZXMsXG4gKiB5b3VyIHByb2dyYW0gbWF5IGVudGVyIGFuIGluZmluaXRlIGxvb3AgYW5kIGNyYXNoLlxuICpcbiAqIEBwYXJhbSBgcGFyZW50YCAtIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkXG4gKiBAcGFyYW0gYGNpcmN1bGFyYCAtIHNldCB0byB0cnVlIGlmIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkIG1heSBjb250YWluXG4gKiAgICBjaXJjdWxhciByZWZlcmVuY2VzLiAob3B0aW9uYWwgLSB0cnVlIGJ5IGRlZmF1bHQpXG4gKiBAcGFyYW0gYGRlcHRoYCAtIHNldCB0byBhIG51bWJlciBpZiB0aGUgb2JqZWN0IGlzIG9ubHkgdG8gYmUgY2xvbmVkIHRvXG4gKiAgICBhIHBhcnRpY3VsYXIgZGVwdGguIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIEluZmluaXR5KVxuICogQHBhcmFtIGBwcm90b3R5cGVgIC0gc2V0cyB0aGUgcHJvdG90eXBlIHRvIGJlIHVzZWQgd2hlbiBjbG9uaW5nIGFuIG9iamVjdC5cbiAqICAgIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIHBhcmVudCBwcm90b3R5cGUpLlxuICogQHBhcmFtIGBpbmNsdWRlTm9uRW51bWVyYWJsZWAgLSBzZXQgdG8gdHJ1ZSBpZiB0aGUgbm9uLWVudW1lcmFibGUgcHJvcGVydGllc1xuICogICAgc2hvdWxkIGJlIGNsb25lZCBhcyB3ZWxsLiBOb24tZW51bWVyYWJsZSBwcm9wZXJ0aWVzIG9uIHRoZSBwcm90b3R5cGVcbiAqICAgIGNoYWluIHdpbGwgYmUgaWdub3JlZC4gKG9wdGlvbmFsIC0gZmFsc2UgYnkgZGVmYXVsdClcbiovXG5mdW5jdGlvbiBjbG9uZShwYXJlbnQsIGNpcmN1bGFyLCBkZXB0aCwgcHJvdG90eXBlLCBpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICBpZiAodHlwZW9mIGNpcmN1bGFyID09PSAnb2JqZWN0Jykge1xuICAgIGRlcHRoID0gY2lyY3VsYXIuZGVwdGg7XG4gICAgcHJvdG90eXBlID0gY2lyY3VsYXIucHJvdG90eXBlO1xuICAgIGluY2x1ZGVOb25FbnVtZXJhYmxlID0gY2lyY3VsYXIuaW5jbHVkZU5vbkVudW1lcmFibGU7XG4gICAgY2lyY3VsYXIgPSBjaXJjdWxhci5jaXJjdWxhcjtcbiAgfVxuICAvLyBtYWludGFpbiB0d28gYXJyYXlzIGZvciBjaXJjdWxhciByZWZlcmVuY2VzLCB3aGVyZSBjb3JyZXNwb25kaW5nIHBhcmVudHNcbiAgLy8gYW5kIGNoaWxkcmVuIGhhdmUgdGhlIHNhbWUgaW5kZXhcbiAgdmFyIGFsbFBhcmVudHMgPSBbXTtcbiAgdmFyIGFsbENoaWxkcmVuID0gW107XG5cbiAgdmFyIHVzZUJ1ZmZlciA9IHR5cGVvZiBCdWZmZXIgIT0gJ3VuZGVmaW5lZCc7XG5cbiAgaWYgKHR5cGVvZiBjaXJjdWxhciA9PSAndW5kZWZpbmVkJylcbiAgICBjaXJjdWxhciA9IHRydWU7XG5cbiAgaWYgKHR5cGVvZiBkZXB0aCA9PSAndW5kZWZpbmVkJylcbiAgICBkZXB0aCA9IEluZmluaXR5O1xuXG4gIC8vIHJlY3Vyc2UgdGhpcyBmdW5jdGlvbiBzbyB3ZSBkb24ndCByZXNldCBhbGxQYXJlbnRzIGFuZCBhbGxDaGlsZHJlblxuICBmdW5jdGlvbiBfY2xvbmUocGFyZW50LCBkZXB0aCkge1xuICAgIC8vIGNsb25pbmcgbnVsbCBhbHdheXMgcmV0dXJucyBudWxsXG4gICAgaWYgKHBhcmVudCA9PT0gbnVsbClcbiAgICAgIHJldHVybiBudWxsO1xuXG4gICAgaWYgKGRlcHRoID09PSAwKVxuICAgICAgcmV0dXJuIHBhcmVudDtcblxuICAgIHZhciBjaGlsZDtcbiAgICB2YXIgcHJvdG87XG4gICAgaWYgKHR5cGVvZiBwYXJlbnQgIT0gJ29iamVjdCcpIHtcbiAgICAgIHJldHVybiBwYXJlbnQ7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlTWFwKCk7XG4gICAgfSBlbHNlIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZVNldCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IG5hdGl2ZVNldCgpO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVQcm9taXNlKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgIHBhcmVudC50aGVuKGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICAgICAgcmVzb2x2ZShfY2xvbmUodmFsdWUsIGRlcHRoIC0gMSkpO1xuICAgICAgICB9LCBmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgICByZWplY3QoX2Nsb25lKGVyciwgZGVwdGggLSAxKSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChjbG9uZS5fX2lzQXJyYXkocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBbXTtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNSZWdFeHAocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBuZXcgUmVnRXhwKHBhcmVudC5zb3VyY2UsIF9fZ2V0UmVnRXhwRmxhZ3MocGFyZW50KSk7XG4gICAgICBpZiAocGFyZW50Lmxhc3RJbmRleCkgY2hpbGQubGFzdEluZGV4ID0gcGFyZW50Lmxhc3RJbmRleDtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNEYXRlKHBhcmVudCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IERhdGUocGFyZW50LmdldFRpbWUoKSk7XG4gICAgfSBlbHNlIGlmICh1c2VCdWZmZXIgJiYgQnVmZmVyLmlzQnVmZmVyKHBhcmVudCkpIHtcbiAgICAgIGlmIChCdWZmZXIuYWxsb2NVbnNhZmUpIHtcbiAgICAgICAgLy8gTm9kZS5qcyA+PSA0LjUuMFxuICAgICAgICBjaGlsZCA9IEJ1ZmZlci5hbGxvY1Vuc2FmZShwYXJlbnQubGVuZ3RoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE9sZGVyIE5vZGUuanMgdmVyc2lvbnNcbiAgICAgICAgY2hpbGQgPSBuZXcgQnVmZmVyKHBhcmVudC5sZW5ndGgpO1xuICAgICAgfVxuICAgICAgcGFyZW50LmNvcHkoY2hpbGQpO1xuICAgICAgcmV0dXJuIGNoaWxkO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBFcnJvcikpIHtcbiAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwYXJlbnQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodHlwZW9mIHByb3RvdHlwZSA9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBwcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihwYXJlbnQpO1xuICAgICAgICBjaGlsZCA9IE9iamVjdC5jcmVhdGUocHJvdG8pO1xuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwcm90b3R5cGUpO1xuICAgICAgICBwcm90byA9IHByb3RvdHlwZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoY2lyY3VsYXIpIHtcbiAgICAgIHZhciBpbmRleCA9IGFsbFBhcmVudHMuaW5kZXhPZihwYXJlbnQpO1xuXG4gICAgICBpZiAoaW5kZXggIT0gLTEpIHtcbiAgICAgICAgcmV0dXJuIGFsbENoaWxkcmVuW2luZGV4XTtcbiAgICAgIH1cbiAgICAgIGFsbFBhcmVudHMucHVzaChwYXJlbnQpO1xuICAgICAgYWxsQ2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgcGFyZW50LmZvckVhY2goZnVuY3Rpb24odmFsdWUsIGtleSkge1xuICAgICAgICB2YXIga2V5Q2hpbGQgPSBfY2xvbmUoa2V5LCBkZXB0aCAtIDEpO1xuICAgICAgICB2YXIgdmFsdWVDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuc2V0KGtleUNoaWxkLCB2YWx1ZUNoaWxkKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVTZXQpKSB7XG4gICAgICBwYXJlbnQuZm9yRWFjaChmdW5jdGlvbih2YWx1ZSkge1xuICAgICAgICB2YXIgZW50cnlDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuYWRkKGVudHJ5Q2hpbGQpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZm9yICh2YXIgaSBpbiBwYXJlbnQpIHtcbiAgICAgIHZhciBhdHRycztcbiAgICAgIGlmIChwcm90bykge1xuICAgICAgICBhdHRycyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIGkpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYXR0cnMgJiYgYXR0cnMuc2V0ID09IG51bGwpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjaGlsZFtpXSA9IF9jbG9uZShwYXJlbnRbaV0sIGRlcHRoIC0gMSk7XG4gICAgfVxuXG4gICAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICAgIHZhciBzeW1ib2xzID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzeW1ib2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIERvbid0IG5lZWQgdG8gd29ycnkgYWJvdXQgY2xvbmluZyBhIHN5bWJvbCBiZWNhdXNlIGl0IGlzIGEgcHJpbWl0aXZlLFxuICAgICAgICAvLyBsaWtlIGEgbnVtYmVyIG9yIHN0cmluZy5cbiAgICAgICAgdmFyIHN5bWJvbCA9IHN5bWJvbHNbaV07XG4gICAgICAgIHZhciBkZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihwYXJlbnQsIHN5bWJvbCk7XG4gICAgICAgIGlmIChkZXNjcmlwdG9yICYmICFkZXNjcmlwdG9yLmVudW1lcmFibGUgJiYgIWluY2x1ZGVOb25FbnVtZXJhYmxlKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY2hpbGRbc3ltYm9sXSA9IF9jbG9uZShwYXJlbnRbc3ltYm9sXSwgZGVwdGggLSAxKTtcbiAgICAgICAgaWYgKCFkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHN5bWJvbCwge1xuICAgICAgICAgICAgZW51bWVyYWJsZTogZmFsc2VcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICAgICAgdmFyIGFsbFByb3BlcnR5TmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhbGxQcm9wZXJ0eU5hbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBwcm9wZXJ0eU5hbWUgPSBhbGxQcm9wZXJ0eU5hbWVzW2ldO1xuICAgICAgICB2YXIgZGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBwcm9wZXJ0eU5hbWUpO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciAmJiBkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjaGlsZFtwcm9wZXJ0eU5hbWVdID0gX2Nsb25lKHBhcmVudFtwcm9wZXJ0eU5hbWVdLCBkZXB0aCAtIDEpO1xuICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHByb3BlcnR5TmFtZSwge1xuICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBjaGlsZDtcbiAgfVxuXG4gIHJldHVybiBfY2xvbmUocGFyZW50LCBkZXB0aCk7XG59XG5cbi8qKlxuICogU2ltcGxlIGZsYXQgY2xvbmUgdXNpbmcgcHJvdG90eXBlLCBhY2NlcHRzIG9ubHkgb2JqZWN0cywgdXNlZnVsbCBmb3IgcHJvcGVydHlcbiAqIG92ZXJyaWRlIG9uIEZMQVQgY29uZmlndXJhdGlvbiBvYmplY3QgKG5vIG5lc3RlZCBwcm9wcykuXG4gKlxuICogVVNFIFdJVEggQ0FVVElPTiEgVGhpcyBtYXkgbm90IGJlaGF2ZSBhcyB5b3Ugd2lzaCBpZiB5b3UgZG8gbm90IGtub3cgaG93IHRoaXNcbiAqIHdvcmtzLlxuICovXG5jbG9uZS5jbG9uZVByb3RvdHlwZSA9IGZ1bmN0aW9uIGNsb25lUHJvdG90eXBlKHBhcmVudCkge1xuICBpZiAocGFyZW50ID09PSBudWxsKVxuICAgIHJldHVybiBudWxsO1xuXG4gIHZhciBjID0gZnVuY3Rpb24gKCkge307XG4gIGMucHJvdG90eXBlID0gcGFyZW50O1xuICByZXR1cm4gbmV3IGMoKTtcbn07XG5cbi8vIHByaXZhdGUgdXRpbGl0eSBmdW5jdGlvbnNcblxuZnVuY3Rpb24gX19vYmpUb1N0cihvKSB7XG4gIHJldHVybiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwobyk7XG59XG5jbG9uZS5fX29ialRvU3RyID0gX19vYmpUb1N0cjtcblxuZnVuY3Rpb24gX19pc0RhdGUobykge1xuICByZXR1cm4gdHlwZW9mIG8gPT09ICdvYmplY3QnICYmIF9fb2JqVG9TdHIobykgPT09ICdbb2JqZWN0IERhdGVdJztcbn1cbmNsb25lLl9faXNEYXRlID0gX19pc0RhdGU7XG5cbmZ1bmN0aW9uIF9faXNBcnJheShvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgQXJyYXldJztcbn1cbmNsb25lLl9faXNBcnJheSA9IF9faXNBcnJheTtcblxuZnVuY3Rpb24gX19pc1JlZ0V4cChvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgUmVnRXhwXSc7XG59XG5jbG9uZS5fX2lzUmVnRXhwID0gX19pc1JlZ0V4cDtcblxuZnVuY3Rpb24gX19nZXRSZWdFeHBGbGFncyhyZSkge1xuICB2YXIgZmxhZ3MgPSAnJztcbiAgaWYgKHJlLmdsb2JhbCkgZmxhZ3MgKz0gJ2cnO1xuICBpZiAocmUuaWdub3JlQ2FzZSkgZmxhZ3MgKz0gJ2knO1xuICBpZiAocmUubXVsdGlsaW5lKSBmbGFncyArPSAnbSc7XG4gIHJldHVybiBmbGFncztcbn1cbmNsb25lLl9fZ2V0UmVnRXhwRmxhZ3MgPSBfX2dldFJlZ0V4cEZsYWdzO1xuXG5yZXR1cm4gY2xvbmU7XG59KSgpO1xuXG5pZiAodHlwZW9mIG1vZHVsZSA9PT0gJ29iamVjdCcgJiYgbW9kdWxlLmV4cG9ydHMpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBjbG9uZTtcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3R5cGUnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gVHlwZUVycm9yO1xuIiwgIm1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgndXRpbCcpLmluc3BlY3Q7XG4iLCAidmFyIGhhc01hcCA9IHR5cGVvZiBNYXAgPT09ICdmdW5jdGlvbicgJiYgTWFwLnByb3RvdHlwZTtcbnZhciBtYXBTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzTWFwID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihNYXAucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBtYXBTaXplID0gaGFzTWFwICYmIG1hcFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBtYXBTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBtYXBTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIG1hcEZvckVhY2ggPSBoYXNNYXAgJiYgTWFwLnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1NldCA9IHR5cGVvZiBTZXQgPT09ICdmdW5jdGlvbicgJiYgU2V0LnByb3RvdHlwZTtcbnZhciBzZXRTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzU2V0ID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihTZXQucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBzZXRTaXplID0gaGFzU2V0ICYmIHNldFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBzZXRTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBzZXRTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIHNldEZvckVhY2ggPSBoYXNTZXQgJiYgU2V0LnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1dlYWtNYXAgPSB0eXBlb2YgV2Vha01hcCA9PT0gJ2Z1bmN0aW9uJyAmJiBXZWFrTWFwLnByb3RvdHlwZTtcbnZhciB3ZWFrTWFwSGFzID0gaGFzV2Vha01hcCA/IFdlYWtNYXAucHJvdG90eXBlLmhhcyA6IG51bGw7XG52YXIgaGFzV2Vha1NldCA9IHR5cGVvZiBXZWFrU2V0ID09PSAnZnVuY3Rpb24nICYmIFdlYWtTZXQucHJvdG90eXBlO1xudmFyIHdlYWtTZXRIYXMgPSBoYXNXZWFrU2V0ID8gV2Vha1NldC5wcm90b3R5cGUuaGFzIDogbnVsbDtcbnZhciBoYXNXZWFrUmVmID0gdHlwZW9mIFdlYWtSZWYgPT09ICdmdW5jdGlvbicgJiYgV2Vha1JlZi5wcm90b3R5cGU7XG52YXIgd2Vha1JlZkRlcmVmID0gaGFzV2Vha1JlZiA/IFdlYWtSZWYucHJvdG90eXBlLmRlcmVmIDogbnVsbDtcbnZhciBib29sZWFuVmFsdWVPZiA9IEJvb2xlYW4ucHJvdG90eXBlLnZhbHVlT2Y7XG52YXIgb2JqZWN0VG9TdHJpbmcgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIGZ1bmN0aW9uVG9TdHJpbmcgPSBGdW5jdGlvbi5wcm90b3R5cGUudG9TdHJpbmc7XG52YXIgJG1hdGNoID0gU3RyaW5nLnByb3RvdHlwZS5tYXRjaDtcbnZhciAkc2xpY2UgPSBTdHJpbmcucHJvdG90eXBlLnNsaWNlO1xudmFyICRyZXBsYWNlID0gU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlO1xudmFyICR0b1VwcGVyQ2FzZSA9IFN0cmluZy5wcm90b3R5cGUudG9VcHBlckNhc2U7XG52YXIgJHRvTG93ZXJDYXNlID0gU3RyaW5nLnByb3RvdHlwZS50b0xvd2VyQ2FzZTtcbnZhciAkdGVzdCA9IFJlZ0V4cC5wcm90b3R5cGUudGVzdDtcbnZhciAkY29uY2F0ID0gQXJyYXkucHJvdG90eXBlLmNvbmNhdDtcbnZhciAkam9pbiA9IEFycmF5LnByb3RvdHlwZS5qb2luO1xudmFyICRhcnJTbGljZSA9IEFycmF5LnByb3RvdHlwZS5zbGljZTtcbnZhciAkZmxvb3IgPSBNYXRoLmZsb29yO1xudmFyIGJpZ0ludFZhbHVlT2YgPSB0eXBlb2YgQmlnSW50ID09PSAnZnVuY3Rpb24nID8gQmlnSW50LnByb3RvdHlwZS52YWx1ZU9mIDogbnVsbDtcbnZhciBnT1BTID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scztcbnZhciBzeW1Ub1N0cmluZyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcgPyBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nIDogbnVsbDtcbnZhciBoYXNTaGFtbWVkU3ltYm9scyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ29iamVjdCc7XG4vLyBpZSwgYGhhcy10b3N0cmluZ3RhZy9zaGFtc1xudmFyIHRvU3RyaW5nVGFnID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcgJiYgKHR5cGVvZiBTeW1ib2wudG9TdHJpbmdUYWcgPT09IGhhc1NoYW1tZWRTeW1ib2xzID8gJ29iamVjdCcgOiAnc3ltYm9sJylcbiAgICA/IFN5bWJvbC50b1N0cmluZ1RhZ1xuICAgIDogbnVsbDtcbnZhciBpc0VudW1lcmFibGUgPSBPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlO1xuXG52YXIgZ1BPID0gKHR5cGVvZiBSZWZsZWN0ID09PSAnZnVuY3Rpb24nID8gUmVmbGVjdC5nZXRQcm90b3R5cGVPZiA6IE9iamVjdC5nZXRQcm90b3R5cGVPZikgfHwgKFxuICAgIFtdLl9fcHJvdG9fXyA9PT0gQXJyYXkucHJvdG90eXBlIC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcHJvdG9cbiAgICAgICAgPyBmdW5jdGlvbiAoTykge1xuICAgICAgICAgICAgcmV0dXJuIE8uX19wcm90b19fOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXByb3RvXG4gICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4pO1xuXG5mdW5jdGlvbiBhZGROdW1lcmljU2VwYXJhdG9yKG51bSwgc3RyKSB7XG4gICAgaWYgKFxuICAgICAgICBudW0gPT09IEluZmluaXR5XG4gICAgICAgIHx8IG51bSA9PT0gLUluZmluaXR5XG4gICAgICAgIHx8IG51bSAhPT0gbnVtXG4gICAgICAgIHx8IChudW0gJiYgbnVtID4gLTEwMDAgJiYgbnVtIDwgMTAwMClcbiAgICAgICAgfHwgJHRlc3QuY2FsbCgvZS8sIHN0cilcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG4gICAgdmFyIHNlcFJlZ2V4ID0gL1swLTldKD89KD86WzAtOV17M30pKyg/IVswLTldKSkvZztcbiAgICBpZiAodHlwZW9mIG51bSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIGludCA9IG51bSA8IDAgPyAtJGZsb29yKC1udW0pIDogJGZsb29yKG51bSk7IC8vIHRydW5jKG51bSlcbiAgICAgICAgaWYgKGludCAhPT0gbnVtKSB7XG4gICAgICAgICAgICB2YXIgaW50U3RyID0gU3RyaW5nKGludCk7XG4gICAgICAgICAgICB2YXIgZGVjID0gJHNsaWNlLmNhbGwoc3RyLCBpbnRTdHIubGVuZ3RoICsgMSk7XG4gICAgICAgICAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChpbnRTdHIsIHNlcFJlZ2V4LCAnJCZfJykgKyAnLicgKyAkcmVwbGFjZS5jYWxsKCRyZXBsYWNlLmNhbGwoZGVjLCAvKFswLTldezN9KS9nLCAnJCZfJyksIC9fJC8sICcnKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChzdHIsIHNlcFJlZ2V4LCAnJCZfJyk7XG59XG5cbnZhciB1dGlsSW5zcGVjdCA9IHJlcXVpcmUoJy4vdXRpbC5pbnNwZWN0Jyk7XG52YXIgaW5zcGVjdEN1c3RvbSA9IHV0aWxJbnNwZWN0LmN1c3RvbTtcbnZhciBpbnNwZWN0U3ltYm9sID0gaXNTeW1ib2woaW5zcGVjdEN1c3RvbSkgPyBpbnNwZWN0Q3VzdG9tIDogbnVsbDtcblxudmFyIHF1b3RlcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6ICdcIicsXG4gICAgc2luZ2xlOiBcIidcIlxufTtcbnZhciBxdW90ZVJFcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6IC8oW1wiXFxcXF0pL2csXG4gICAgc2luZ2xlOiAvKFsnXFxcXF0pL2dcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaW5zcGVjdF8ob2JqLCBvcHRpb25zLCBkZXB0aCwgc2Vlbikge1xuICAgIHZhciBvcHRzID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSAmJiAhaGFzKHF1b3Rlcywgb3B0cy5xdW90ZVN0eWxlKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJxdW90ZVN0eWxlXCIgbXVzdCBiZSBcInNpbmdsZVwiIG9yIFwiZG91YmxlXCInKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgICBoYXMob3B0cywgJ21heFN0cmluZ0xlbmd0aCcpICYmICh0eXBlb2Ygb3B0cy5tYXhTdHJpbmdMZW5ndGggPT09ICdudW1iZXInXG4gICAgICAgICAgICA/IG9wdHMubWF4U3RyaW5nTGVuZ3RoIDwgMCAmJiBvcHRzLm1heFN0cmluZ0xlbmd0aCAhPT0gSW5maW5pdHlcbiAgICAgICAgICAgIDogb3B0cy5tYXhTdHJpbmdMZW5ndGggIT09IG51bGxcbiAgICAgICAgKVxuICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJtYXhTdHJpbmdMZW5ndGhcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBwb3NpdGl2ZSBpbnRlZ2VyLCBJbmZpbml0eSwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIHZhciBjdXN0b21JbnNwZWN0ID0gaGFzKG9wdHMsICdjdXN0b21JbnNwZWN0JykgPyBvcHRzLmN1c3RvbUluc3BlY3QgOiB0cnVlO1xuICAgIGlmICh0eXBlb2YgY3VzdG9tSW5zcGVjdCAhPT0gJ2Jvb2xlYW4nICYmIGN1c3RvbUluc3BlY3QgIT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImN1c3RvbUluc3BlY3RcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYHRydWVgLCBgZmFsc2VgLCBvciBgXFwnc3ltYm9sXFwnYCcpO1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgICAgaGFzKG9wdHMsICdpbmRlbnQnKVxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gbnVsbFxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gJ1xcdCdcbiAgICAgICAgJiYgIShwYXJzZUludChvcHRzLmluZGVudCwgMTApID09PSBvcHRzLmluZGVudCAmJiBvcHRzLmluZGVudCA+IDApXG4gICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImluZGVudFwiIG11c3QgYmUgXCJcXFxcdFwiLCBhbiBpbnRlZ2VyID4gMCwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIGlmIChoYXMob3B0cywgJ251bWVyaWNTZXBhcmF0b3InKSAmJiB0eXBlb2Ygb3B0cy5udW1lcmljU2VwYXJhdG9yICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwibnVtZXJpY1NlcGFyYXRvclwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBgdHJ1ZWAgb3IgYGZhbHNlYCcpO1xuICAgIH1cbiAgICB2YXIgbnVtZXJpY1NlcGFyYXRvciA9IG9wdHMubnVtZXJpY1NlcGFyYXRvcjtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gJ3VuZGVmaW5lZCc7XG4gICAgfVxuICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICdudWxsJztcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdib29sZWFuJykge1xuICAgICAgICByZXR1cm4gb2JqID8gJ3RydWUnIDogJ2ZhbHNlJztcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcob2JqLCBvcHRzKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlmIChvYmogPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eSAvIG9iaiA+IDAgPyAnMCcgOiAnLTAnO1xuICAgICAgICB9XG4gICAgICAgIHZhciBzdHIgPSBTdHJpbmcob2JqKTtcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgc3RyKSA6IHN0cjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdiaWdpbnQnKSB7XG4gICAgICAgIHZhciBiaWdJbnRTdHIgPSBTdHJpbmcob2JqKSArICduJztcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgYmlnSW50U3RyKSA6IGJpZ0ludFN0cjtcbiAgICB9XG5cbiAgICB2YXIgbWF4RGVwdGggPSB0eXBlb2Ygb3B0cy5kZXB0aCA9PT0gJ3VuZGVmaW5lZCcgPyA1IDogb3B0cy5kZXB0aDtcbiAgICBpZiAodHlwZW9mIGRlcHRoID09PSAndW5kZWZpbmVkJykgeyBkZXB0aCA9IDA7IH1cbiAgICBpZiAoZGVwdGggPj0gbWF4RGVwdGggJiYgbWF4RGVwdGggPiAwICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBpc0FycmF5KG9iaikgPyAnW0FycmF5XScgOiAnW09iamVjdF0nO1xuICAgIH1cblxuICAgIHZhciBpbmRlbnQgPSBnZXRJbmRlbnQob3B0cywgZGVwdGgpO1xuXG4gICAgaWYgKHR5cGVvZiBzZWVuID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWVuID0gW107XG4gICAgfSBlbHNlIGlmIChpbmRleE9mKHNlZW4sIG9iaikgPj0gMCkge1xuICAgICAgICByZXR1cm4gJ1tDaXJjdWxhcl0nO1xuICAgIH1cblxuICAgIGZ1bmN0aW9uIGluc3BlY3QodmFsdWUsIGZyb20sIG5vSW5kZW50KSB7XG4gICAgICAgIGlmIChmcm9tKSB7XG4gICAgICAgICAgICBzZWVuID0gJGFyclNsaWNlLmNhbGwoc2Vlbik7XG4gICAgICAgICAgICBzZWVuLnB1c2goZnJvbSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vSW5kZW50KSB7XG4gICAgICAgICAgICB2YXIgbmV3T3B0cyA9IHtcbiAgICAgICAgICAgICAgICBkZXB0aDogb3B0cy5kZXB0aFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSkge1xuICAgICAgICAgICAgICAgIG5ld09wdHMucXVvdGVTdHlsZSA9IG9wdHMucXVvdGVTdHlsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBpbnNwZWN0Xyh2YWx1ZSwgbmV3T3B0cywgZGVwdGggKyAxLCBzZWVuKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gaW5zcGVjdF8odmFsdWUsIG9wdHMsIGRlcHRoICsgMSwgc2Vlbik7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdmdW5jdGlvbicgJiYgIWlzUmVnRXhwKG9iaikpIHsgLy8gaW4gb2xkZXIgZW5naW5lcywgcmVnZXhlcyBhcmUgY2FsbGFibGVcbiAgICAgICAgdmFyIG5hbWUgPSBuYW1lT2Yob2JqKTtcbiAgICAgICAgdmFyIGtleXMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIHJldHVybiAnW0Z1bmN0aW9uJyArIChuYW1lID8gJzogJyArIG5hbWUgOiAnIChhbm9ueW1vdXMpJykgKyAnXScgKyAoa2V5cy5sZW5ndGggPiAwID8gJyB7ICcgKyAkam9pbi5jYWxsKGtleXMsICcsICcpICsgJyB9JyA6ICcnKTtcbiAgICB9XG4gICAgaWYgKGlzU3ltYm9sKG9iaikpIHtcbiAgICAgICAgdmFyIHN5bVN0cmluZyA9IGhhc1NoYW1tZWRTeW1ib2xzID8gJHJlcGxhY2UuY2FsbChTdHJpbmcob2JqKSwgL14oU3ltYm9sXFwoLipcXCkpX1teKV0qJC8sICckMScpIDogc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgIWhhc1NoYW1tZWRTeW1ib2xzID8gbWFya0JveGVkKHN5bVN0cmluZykgOiBzeW1TdHJpbmc7XG4gICAgfVxuICAgIGlmIChpc0VsZW1lbnQob2JqKSkge1xuICAgICAgICB2YXIgcyA9ICc8JyArICR0b0xvd2VyQ2FzZS5jYWxsKFN0cmluZyhvYmoubm9kZU5hbWUpKTtcbiAgICAgICAgdmFyIGF0dHJzID0gb2JqLmF0dHJpYnV0ZXMgfHwgW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXR0cnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHMgKz0gJyAnICsgYXR0cnNbaV0ubmFtZSArICc9JyArIHdyYXBRdW90ZXMocXVvdGUoYXR0cnNbaV0udmFsdWUpLCAnZG91YmxlJywgb3B0cyk7XG4gICAgICAgIH1cbiAgICAgICAgcyArPSAnPic7XG4gICAgICAgIGlmIChvYmouY2hpbGROb2RlcyAmJiBvYmouY2hpbGROb2Rlcy5sZW5ndGgpIHsgcyArPSAnLi4uJzsgfVxuICAgICAgICBzICs9ICc8LycgKyAkdG9Mb3dlckNhc2UuY2FsbChTdHJpbmcob2JqLm5vZGVOYW1lKSkgKyAnPic7XG4gICAgICAgIHJldHVybiBzO1xuICAgIH1cbiAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgIGlmIChvYmoubGVuZ3RoID09PSAwKSB7IHJldHVybiAnW10nOyB9XG4gICAgICAgIHZhciB4cyA9IGFyck9iaktleXMob2JqLCBpbnNwZWN0KTtcbiAgICAgICAgaWYgKGluZGVudCAmJiAhc2luZ2xlTGluZVZhbHVlcyh4cykpIHtcbiAgICAgICAgICAgIHJldHVybiAnWycgKyBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkgKyAnXSc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICdbICcgKyAkam9pbi5jYWxsKHhzLCAnLCAnKSArICcgXSc7XG4gICAgfVxuICAgIGlmIChpc0Vycm9yKG9iaikpIHtcbiAgICAgICAgdmFyIHBhcnRzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICBpZiAoISgnY2F1c2UnIGluIEVycm9yLnByb3RvdHlwZSkgJiYgJ2NhdXNlJyBpbiBvYmogJiYgIWlzRW51bWVyYWJsZS5jYWxsKG9iaiwgJ2NhdXNlJykpIHtcbiAgICAgICAgICAgIHJldHVybiAneyBbJyArIFN0cmluZyhvYmopICsgJ10gJyArICRqb2luLmNhbGwoJGNvbmNhdC5jYWxsKCdbY2F1c2VdOiAnICsgaW5zcGVjdChvYmouY2F1c2UpLCBwYXJ0cyksICcsICcpICsgJyB9JztcbiAgICAgICAgfVxuICAgICAgICBpZiAocGFydHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnWycgKyBTdHJpbmcob2JqKSArICddJzsgfVxuICAgICAgICByZXR1cm4gJ3sgWycgKyBTdHJpbmcob2JqKSArICddICcgKyAkam9pbi5jYWxsKHBhcnRzLCAnLCAnKSArICcgfSc7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBjdXN0b21JbnNwZWN0KSB7XG4gICAgICAgIGlmIChpbnNwZWN0U3ltYm9sICYmIHR5cGVvZiBvYmpbaW5zcGVjdFN5bWJvbF0gPT09ICdmdW5jdGlvbicgJiYgdXRpbEluc3BlY3QpIHtcbiAgICAgICAgICAgIHJldHVybiB1dGlsSW5zcGVjdChvYmosIHsgZGVwdGg6IG1heERlcHRoIC0gZGVwdGggfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY3VzdG9tSW5zcGVjdCAhPT0gJ3N5bWJvbCcgJiYgdHlwZW9mIG9iai5pbnNwZWN0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICByZXR1cm4gb2JqLmluc3BlY3QoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAoaXNNYXAob2JqKSkge1xuICAgICAgICB2YXIgbWFwUGFydHMgPSBbXTtcbiAgICAgICAgaWYgKG1hcEZvckVhY2gpIHtcbiAgICAgICAgICAgIG1hcEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSwga2V5KSB7XG4gICAgICAgICAgICAgICAgbWFwUGFydHMucHVzaChpbnNwZWN0KGtleSwgb2JqLCB0cnVlKSArICcgPT4gJyArIGluc3BlY3QodmFsdWUsIG9iaikpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGNvbGxlY3Rpb25PZignTWFwJywgbWFwU2l6ZS5jYWxsKG9iaiksIG1hcFBhcnRzLCBpbmRlbnQpO1xuICAgIH1cbiAgICBpZiAoaXNTZXQob2JqKSkge1xuICAgICAgICB2YXIgc2V0UGFydHMgPSBbXTtcbiAgICAgICAgaWYgKHNldEZvckVhY2gpIHtcbiAgICAgICAgICAgIHNldEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgIHNldFBhcnRzLnB1c2goaW5zcGVjdCh2YWx1ZSwgb2JqKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY29sbGVjdGlvbk9mKCdTZXQnLCBzZXRTaXplLmNhbGwob2JqKSwgc2V0UGFydHMsIGluZGVudCk7XG4gICAgfVxuICAgIGlmIChpc1dlYWtNYXAob2JqKSkge1xuICAgICAgICByZXR1cm4gd2Vha0NvbGxlY3Rpb25PZignV2Vha01hcCcpO1xuICAgIH1cbiAgICBpZiAoaXNXZWFrU2V0KG9iaikpIHtcbiAgICAgICAgcmV0dXJuIHdlYWtDb2xsZWN0aW9uT2YoJ1dlYWtTZXQnKTtcbiAgICB9XG4gICAgaWYgKGlzV2Vha1JlZihvYmopKSB7XG4gICAgICAgIHJldHVybiB3ZWFrQ29sbGVjdGlvbk9mKCdXZWFrUmVmJyk7XG4gICAgfVxuICAgIGlmIChpc051bWJlcihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoaW5zcGVjdChOdW1iZXIob2JqKSkpO1xuICAgIH1cbiAgICBpZiAoaXNCaWdJbnQob2JqKSkge1xuICAgICAgICByZXR1cm4gbWFya0JveGVkKGluc3BlY3QoYmlnSW50VmFsdWVPZi5jYWxsKG9iaikpKTtcbiAgICB9XG4gICAgaWYgKGlzQm9vbGVhbihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoYm9vbGVhblZhbHVlT2YuY2FsbChvYmopKTtcbiAgICB9XG4gICAgaWYgKGlzU3RyaW5nKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChpbnNwZWN0KFN0cmluZyhvYmopKSk7XG4gICAgfVxuICAgIC8vIG5vdGU6IGluIElFIDgsIHNvbWV0aW1lcyBgZ2xvYmFsICE9PSB3aW5kb3dgIGJ1dCBib3RoIGFyZSB0aGUgcHJvdG90eXBlcyBvZiBlYWNoIG90aGVyXG4gICAgLyogZXNsaW50LWVudiBicm93c2VyICovXG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gd2luZG93KSB7XG4gICAgICAgIHJldHVybiAneyBbb2JqZWN0IFdpbmRvd10gfSc7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICAgKHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbFRoaXMpXG4gICAgICAgIHx8ICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbClcbiAgICApIHtcbiAgICAgICAgcmV0dXJuICd7IFtvYmplY3QgZ2xvYmFsVGhpc10gfSc7XG4gICAgfVxuICAgIGlmICghaXNEYXRlKG9iaikgJiYgIWlzUmVnRXhwKG9iaikpIHtcbiAgICAgICAgdmFyIHlzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICB2YXIgaXNQbGFpbk9iamVjdCA9IGdQTyA/IGdQTyhvYmopID09PSBPYmplY3QucHJvdG90eXBlIDogb2JqIGluc3RhbmNlb2YgT2JqZWN0IHx8IG9iai5jb25zdHJ1Y3RvciA9PT0gT2JqZWN0O1xuICAgICAgICB2YXIgcHJvdG9UYWcgPSBvYmogaW5zdGFuY2VvZiBPYmplY3QgPyAnJyA6ICdudWxsIHByb3RvdHlwZSc7XG4gICAgICAgIHZhciBzdHJpbmdUYWcgPSAhaXNQbGFpbk9iamVjdCAmJiB0b1N0cmluZ1RhZyAmJiBPYmplY3Qob2JqKSA9PT0gb2JqICYmIHRvU3RyaW5nVGFnIGluIG9iaiA/ICRzbGljZS5jYWxsKHRvU3RyKG9iaiksIDgsIC0xKSA6IHByb3RvVGFnID8gJ09iamVjdCcgOiAnJztcbiAgICAgICAgdmFyIGNvbnN0cnVjdG9yVGFnID0gaXNQbGFpbk9iamVjdCB8fCB0eXBlb2Ygb2JqLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nID8gJycgOiBvYmouY29uc3RydWN0b3IubmFtZSA/IG9iai5jb25zdHJ1Y3Rvci5uYW1lICsgJyAnIDogJyc7XG4gICAgICAgIHZhciB0YWcgPSBjb25zdHJ1Y3RvclRhZyArIChzdHJpbmdUYWcgfHwgcHJvdG9UYWcgPyAnWycgKyAkam9pbi5jYWxsKCRjb25jYXQuY2FsbChbXSwgc3RyaW5nVGFnIHx8IFtdLCBwcm90b1RhZyB8fCBbXSksICc6ICcpICsgJ10gJyA6ICcnKTtcbiAgICAgICAgaWYgKHlzLmxlbmd0aCA9PT0gMCkgeyByZXR1cm4gdGFnICsgJ3t9JzsgfVxuICAgICAgICBpZiAoaW5kZW50KSB7XG4gICAgICAgICAgICByZXR1cm4gdGFnICsgJ3snICsgaW5kZW50ZWRKb2luKHlzLCBpbmRlbnQpICsgJ30nO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0YWcgKyAneyAnICsgJGpvaW4uY2FsbCh5cywgJywgJykgKyAnIH0nO1xuICAgIH1cbiAgICByZXR1cm4gU3RyaW5nKG9iaik7XG59O1xuXG5mdW5jdGlvbiB3cmFwUXVvdGVzKHMsIGRlZmF1bHRTdHlsZSwgb3B0cykge1xuICAgIHZhciBzdHlsZSA9IG9wdHMucXVvdGVTdHlsZSB8fCBkZWZhdWx0U3R5bGU7XG4gICAgdmFyIHF1b3RlQ2hhciA9IHF1b3Rlc1tzdHlsZV07XG4gICAgcmV0dXJuIHF1b3RlQ2hhciArIHMgKyBxdW90ZUNoYXI7XG59XG5cbmZ1bmN0aW9uIHF1b3RlKHMpIHtcbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChTdHJpbmcocyksIC9cIi9nLCAnJnF1b3Q7Jyk7XG59XG5cbmZ1bmN0aW9uIGNhblRydXN0VG9TdHJpbmcob2JqKSB7XG4gICAgcmV0dXJuICF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmICh0b1N0cmluZ1RhZyBpbiBvYmogfHwgdHlwZW9mIG9ialt0b1N0cmluZ1RhZ10gIT09ICd1bmRlZmluZWQnKSk7XG59XG5mdW5jdGlvbiBpc0FycmF5KG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgQXJyYXldJyAmJiBjYW5UcnVzdFRvU3RyaW5nKG9iaik7IH1cbmZ1bmN0aW9uIGlzRGF0ZShvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IERhdGVdJyAmJiBjYW5UcnVzdFRvU3RyaW5nKG9iaik7IH1cbmZ1bmN0aW9uIGlzUmVnRXhwKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgUmVnRXhwXScgJiYgY2FuVHJ1c3RUb1N0cmluZyhvYmopOyB9XG5mdW5jdGlvbiBpc0Vycm9yKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgRXJyb3JdJyAmJiBjYW5UcnVzdFRvU3RyaW5nKG9iaik7IH1cbmZ1bmN0aW9uIGlzU3RyaW5nKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgU3RyaW5nXScgJiYgY2FuVHJ1c3RUb1N0cmluZyhvYmopOyB9XG5mdW5jdGlvbiBpc051bWJlcihvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IE51bWJlcl0nICYmIGNhblRydXN0VG9TdHJpbmcob2JqKTsgfVxuZnVuY3Rpb24gaXNCb29sZWFuKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgQm9vbGVhbl0nICYmIGNhblRydXN0VG9TdHJpbmcob2JqKTsgfVxuXG4vLyBTeW1ib2wgYW5kIEJpZ0ludCBkbyBoYXZlIFN5bWJvbC50b1N0cmluZ1RhZyBieSBzcGVjLCBzbyB0aGF0IGNhbid0IGJlIHVzZWQgdG8gZWxpbWluYXRlIGZhbHNlIHBvc2l0aXZlc1xuZnVuY3Rpb24gaXNTeW1ib2wob2JqKSB7XG4gICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzKSB7XG4gICAgICAgIHJldHVybiBvYmogJiYgdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgb2JqIGluc3RhbmNlb2YgU3ltYm9sO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8ICFzeW1Ub1N0cmluZykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHN5bVRvU3RyaW5nLmNhbGwob2JqKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzQmlnSW50KG9iaikge1xuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8ICFiaWdJbnRWYWx1ZU9mKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgYmlnSW50VmFsdWVPZi5jYWxsKG9iaik7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG52YXIgaGFzT3duID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eSB8fCBmdW5jdGlvbiAoa2V5KSB7IHJldHVybiBrZXkgaW4gdGhpczsgfTtcbmZ1bmN0aW9uIGhhcyhvYmosIGtleSkge1xuICAgIHJldHVybiBoYXNPd24uY2FsbChvYmosIGtleSk7XG59XG5cbmZ1bmN0aW9uIHRvU3RyKG9iaikge1xuICAgIHJldHVybiBvYmplY3RUb1N0cmluZy5jYWxsKG9iaik7XG59XG5cbmZ1bmN0aW9uIG5hbWVPZihmKSB7XG4gICAgaWYgKGYubmFtZSkgeyByZXR1cm4gZi5uYW1lOyB9XG4gICAgdmFyIG0gPSAkbWF0Y2guY2FsbChmdW5jdGlvblRvU3RyaW5nLmNhbGwoZiksIC9eZnVuY3Rpb25cXHMqKFtcXHckXSspLyk7XG4gICAgaWYgKG0pIHsgcmV0dXJuIG1bMV07IH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuZnVuY3Rpb24gaW5kZXhPZih4cywgeCkge1xuICAgIGlmICh4cy5pbmRleE9mKSB7IHJldHVybiB4cy5pbmRleE9mKHgpOyB9XG4gICAgZm9yICh2YXIgaSA9IDAsIGwgPSB4cy5sZW5ndGg7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgaWYgKHhzW2ldID09PSB4KSB7IHJldHVybiBpOyB9XG4gICAgfVxuICAgIHJldHVybiAtMTtcbn1cblxuZnVuY3Rpb24gaXNNYXAoeCkge1xuICAgIGlmICghbWFwU2l6ZSB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBtYXBTaXplLmNhbGwoeCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzZXRTaXplLmNhbGwoeCk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgTWFwOyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNXZWFrTWFwKHgpIHtcbiAgICBpZiAoIXdlYWtNYXBIYXMgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha01hcEhhcy5jYWxsKHgsIHdlYWtNYXBIYXMpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgd2Vha1NldEhhcy5jYWxsKHgsIHdlYWtTZXRIYXMpO1xuICAgICAgICB9IGNhdGNoIChzKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIFdlYWtNYXA7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtSZWYoeCkge1xuICAgIGlmICghd2Vha1JlZkRlcmVmIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHdlYWtSZWZEZXJlZi5jYWxsKHgpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNTZXQoeCkge1xuICAgIGlmICghc2V0U2l6ZSB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBzZXRTaXplLmNhbGwoeCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBtYXBTaXplLmNhbGwoeCk7XG4gICAgICAgIH0gY2F0Y2ggKG0pIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgU2V0OyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNXZWFrU2V0KHgpIHtcbiAgICBpZiAoIXdlYWtTZXRIYXMgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha1NldEhhcy5jYWxsKHgsIHdlYWtTZXRIYXMpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgd2Vha01hcEhhcy5jYWxsKHgsIHdlYWtNYXBIYXMpO1xuICAgICAgICB9IGNhdGNoIChzKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIFdlYWtTZXQ7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc0VsZW1lbnQoeCkge1xuICAgIGlmICgheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHsgcmV0dXJuIGZhbHNlOyB9XG4gICAgaWYgKHR5cGVvZiBIVE1MRWxlbWVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgeCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gdHlwZW9mIHgubm9kZU5hbWUgPT09ICdzdHJpbmcnICYmIHR5cGVvZiB4LmdldEF0dHJpYnV0ZSA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuZnVuY3Rpb24gaW5zcGVjdFN0cmluZyhzdHIsIG9wdHMpIHtcbiAgICBpZiAoc3RyLmxlbmd0aCA+IG9wdHMubWF4U3RyaW5nTGVuZ3RoKSB7XG4gICAgICAgIHZhciByZW1haW5pbmcgPSBzdHIubGVuZ3RoIC0gb3B0cy5tYXhTdHJpbmdMZW5ndGg7XG4gICAgICAgIHZhciB0cmFpbGVyID0gJy4uLiAnICsgcmVtYWluaW5nICsgJyBtb3JlIGNoYXJhY3RlcicgKyAocmVtYWluaW5nID4gMSA/ICdzJyA6ICcnKTtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcoJHNsaWNlLmNhbGwoc3RyLCAwLCBvcHRzLm1heFN0cmluZ0xlbmd0aCksIG9wdHMpICsgdHJhaWxlcjtcbiAgICB9XG4gICAgdmFyIHF1b3RlUkUgPSBxdW90ZVJFc1tvcHRzLnF1b3RlU3R5bGUgfHwgJ3NpbmdsZSddO1xuICAgIHF1b3RlUkUubGFzdEluZGV4ID0gMDtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tY29udHJvbC1yZWdleFxuICAgIHZhciBzID0gJHJlcGxhY2UuY2FsbCgkcmVwbGFjZS5jYWxsKHN0ciwgcXVvdGVSRSwgJ1xcXFwkMScpLCAvW1xceDAwLVxceDFmXS9nLCBsb3dieXRlKTtcbiAgICByZXR1cm4gd3JhcFF1b3RlcyhzLCAnc2luZ2xlJywgb3B0cyk7XG59XG5cbmZ1bmN0aW9uIGxvd2J5dGUoYykge1xuICAgIHZhciBuID0gYy5jaGFyQ29kZUF0KDApO1xuICAgIHZhciB4ID0ge1xuICAgICAgICA4OiAnYicsXG4gICAgICAgIDk6ICd0JyxcbiAgICAgICAgMTA6ICduJyxcbiAgICAgICAgMTI6ICdmJyxcbiAgICAgICAgMTM6ICdyJ1xuICAgIH1bbl07XG4gICAgaWYgKHgpIHsgcmV0dXJuICdcXFxcJyArIHg7IH1cbiAgICByZXR1cm4gJ1xcXFx4JyArIChuIDwgMHgxMCA/ICcwJyA6ICcnKSArICR0b1VwcGVyQ2FzZS5jYWxsKG4udG9TdHJpbmcoMTYpKTtcbn1cblxuZnVuY3Rpb24gbWFya0JveGVkKHN0cikge1xuICAgIHJldHVybiAnT2JqZWN0KCcgKyBzdHIgKyAnKSc7XG59XG5cbmZ1bmN0aW9uIHdlYWtDb2xsZWN0aW9uT2YodHlwZSkge1xuICAgIHJldHVybiB0eXBlICsgJyB7ID8gfSc7XG59XG5cbmZ1bmN0aW9uIGNvbGxlY3Rpb25PZih0eXBlLCBzaXplLCBlbnRyaWVzLCBpbmRlbnQpIHtcbiAgICB2YXIgam9pbmVkRW50cmllcyA9IGluZGVudCA/IGluZGVudGVkSm9pbihlbnRyaWVzLCBpbmRlbnQpIDogJGpvaW4uY2FsbChlbnRyaWVzLCAnLCAnKTtcbiAgICByZXR1cm4gdHlwZSArICcgKCcgKyBzaXplICsgJykgeycgKyBqb2luZWRFbnRyaWVzICsgJ30nO1xufVxuXG5mdW5jdGlvbiBzaW5nbGVMaW5lVmFsdWVzKHhzKSB7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCB4cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoaW5kZXhPZih4c1tpXSwgJ1xcbicpID49IDApIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbn1cblxuZnVuY3Rpb24gZ2V0SW5kZW50KG9wdHMsIGRlcHRoKSB7XG4gICAgdmFyIGJhc2VJbmRlbnQ7XG4gICAgaWYgKG9wdHMuaW5kZW50ID09PSAnXFx0Jykge1xuICAgICAgICBiYXNlSW5kZW50ID0gJ1xcdCc7XG4gICAgfSBlbHNlIGlmICh0eXBlb2Ygb3B0cy5pbmRlbnQgPT09ICdudW1iZXInICYmIG9wdHMuaW5kZW50ID4gMCkge1xuICAgICAgICBiYXNlSW5kZW50ID0gJGpvaW4uY2FsbChBcnJheShvcHRzLmluZGVudCArIDEpLCAnICcpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBiYXNlOiBiYXNlSW5kZW50LFxuICAgICAgICBwcmV2OiAkam9pbi5jYWxsKEFycmF5KGRlcHRoICsgMSksIGJhc2VJbmRlbnQpXG4gICAgfTtcbn1cblxuZnVuY3Rpb24gaW5kZW50ZWRKb2luKHhzLCBpbmRlbnQpIHtcbiAgICBpZiAoeHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnJzsgfVxuICAgIHZhciBsaW5lSm9pbmVyID0gJ1xcbicgKyBpbmRlbnQucHJldiArIGluZGVudC5iYXNlO1xuICAgIHJldHVybiBsaW5lSm9pbmVyICsgJGpvaW4uY2FsbCh4cywgJywnICsgbGluZUpvaW5lcikgKyAnXFxuJyArIGluZGVudC5wcmV2O1xufVxuXG5mdW5jdGlvbiBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCkge1xuICAgIHZhciBpc0FyciA9IGlzQXJyYXkob2JqKTtcbiAgICB2YXIgeHMgPSBbXTtcbiAgICBpZiAoaXNBcnIpIHtcbiAgICAgICAgeHMubGVuZ3RoID0gb2JqLmxlbmd0aDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBvYmoubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHhzW2ldID0gaGFzKG9iaiwgaSkgPyBpbnNwZWN0KG9ialtpXSwgb2JqKSA6ICcnO1xuICAgICAgICB9XG4gICAgfVxuICAgIHZhciBzeW1zID0gdHlwZW9mIGdPUFMgPT09ICdmdW5jdGlvbicgPyBnT1BTKG9iaikgOiBbXTtcbiAgICB2YXIgc3ltTWFwO1xuICAgIGlmIChoYXNTaGFtbWVkU3ltYm9scykge1xuICAgICAgICBzeW1NYXAgPSB7fTtcbiAgICAgICAgZm9yICh2YXIgayA9IDA7IGsgPCBzeW1zLmxlbmd0aDsgaysrKSB7XG4gICAgICAgICAgICBzeW1NYXBbJyQnICsgc3ltc1trXV0gPSBzeW1zW2tdO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZm9yICh2YXIga2V5IGluIG9iaikgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4XG4gICAgICAgIGlmICghaGFzKG9iaiwga2V5KSkgeyBjb250aW51ZTsgfSAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4LCBuby1jb250aW51ZVxuICAgICAgICBpZiAoaXNBcnIgJiYgU3RyaW5nKE51bWJlcihrZXkpKSA9PT0ga2V5ICYmIGtleSA8IG9iai5sZW5ndGgpIHsgY29udGludWU7IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tY29udGludWVcbiAgICAgICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzICYmIHN5bU1hcFsnJCcgKyBrZXldIGluc3RhbmNlb2YgU3ltYm9sKSB7XG4gICAgICAgICAgICAvLyB0aGlzIGlzIHRvIHByZXZlbnQgc2hhbW1lZCBTeW1ib2xzLCB3aGljaCBhcmUgc3RvcmVkIGFzIHN0cmluZ3MsIGZyb20gYmVpbmcgaW5jbHVkZWQgaW4gdGhlIHN0cmluZyBrZXkgc2VjdGlvblxuICAgICAgICAgICAgY29udGludWU7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLWNvbnRpbnVlXG4gICAgICAgIH0gZWxzZSBpZiAoJHRlc3QuY2FsbCgvW15cXHckXS8sIGtleSkpIHtcbiAgICAgICAgICAgIHhzLnB1c2goaW5zcGVjdChrZXksIG9iaikgKyAnOiAnICsgaW5zcGVjdChvYmpba2V5XSwgb2JqKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB4cy5wdXNoKGtleSArICc6ICcgKyBpbnNwZWN0KG9ialtrZXldLCBvYmopKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAodHlwZW9mIGdPUFMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBzeW1zLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICBpZiAoaXNFbnVtZXJhYmxlLmNhbGwob2JqLCBzeW1zW2pdKSkge1xuICAgICAgICAgICAgICAgIHhzLnB1c2goJ1snICsgaW5zcGVjdChzeW1zW2pdKSArICddOiAnICsgaW5zcGVjdChvYmpbc3ltc1tqXV0sIG9iaikpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiB4cztcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBpbnNwZWN0ID0gcmVxdWlyZSgnb2JqZWN0LWluc3BlY3QnKTtcblxudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xuXG4vKlxuKiBUaGlzIGZ1bmN0aW9uIHRyYXZlcnNlcyB0aGUgbGlzdCByZXR1cm5pbmcgdGhlIG5vZGUgY29ycmVzcG9uZGluZyB0byB0aGUgZ2l2ZW4ga2V5LlxuKlxuKiBUaGF0IG5vZGUgaXMgYWxzbyBtb3ZlZCB0byB0aGUgaGVhZCBvZiB0aGUgbGlzdCwgc28gdGhhdCBpZiBpdCdzIGFjY2Vzc2VkIGFnYWluIHdlIGRvbid0IG5lZWQgdG8gdHJhdmVyc2UgdGhlIHdob2xlIGxpc3QuXG4qIEJ5IGRvaW5nIHNvLCBhbGwgdGhlIHJlY2VudGx5IHVzZWQgbm9kZXMgY2FuIGJlIGFjY2Vzc2VkIHJlbGF0aXZlbHkgcXVpY2tseS5cbiovXG4vKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5saXN0R2V0Tm9kZX0gKi9cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBjb25zaXN0ZW50LXJldHVyblxudmFyIGxpc3RHZXROb2RlID0gZnVuY3Rpb24gKGxpc3QsIGtleSwgaXNEZWxldGUpIHtcblx0LyoqIEB0eXBlIHt0eXBlb2YgbGlzdCB8IE5vbk51bGxhYmxlPCh0eXBlb2YgbGlzdClbJ25leHQnXT59ICovXG5cdHZhciBwcmV2ID0gbGlzdDtcblx0LyoqIEB0eXBlIHsodHlwZW9mIGxpc3QpWyduZXh0J119ICovXG5cdHZhciBjdXJyO1xuXHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZXFlcWVxXG5cdGZvciAoOyAoY3VyciA9IHByZXYubmV4dCkgIT0gbnVsbDsgcHJldiA9IGN1cnIpIHtcblx0XHRpZiAoY3Vyci5rZXkgPT09IGtleSkge1xuXHRcdFx0cHJldi5uZXh0ID0gY3Vyci5uZXh0O1xuXHRcdFx0aWYgKCFpc0RlbGV0ZSkge1xuXHRcdFx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG5cdFx0XHRcdGN1cnIubmV4dCA9IC8qKiBAdHlwZSB7Tm9uTnVsbGFibGU8dHlwZW9mIGxpc3QubmV4dD59ICovIChsaXN0Lm5leHQpO1xuXHRcdFx0XHRsaXN0Lm5leHQgPSBjdXJyOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXBhcmFtLXJlYXNzaWduXG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gY3Vycjtcblx0XHR9XG5cdH1cbn07XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLmxpc3RHZXR9ICovXG52YXIgbGlzdEdldCA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXkpIHtcblx0aWYgKCFvYmplY3RzKSB7XG5cdFx0cmV0dXJuIHZvaWQgdW5kZWZpbmVkO1xuXHR9XG5cdHZhciBub2RlID0gbGlzdEdldE5vZGUob2JqZWN0cywga2V5KTtcblx0cmV0dXJuIG5vZGUgJiYgbm9kZS52YWx1ZTtcbn07XG4vKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5saXN0U2V0fSAqL1xudmFyIGxpc3RTZXQgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5LCB2YWx1ZSkge1xuXHR2YXIgbm9kZSA9IGxpc3RHZXROb2RlKG9iamVjdHMsIGtleSk7XG5cdGlmIChub2RlKSB7XG5cdFx0bm9kZS52YWx1ZSA9IHZhbHVlO1xuXHR9IGVsc2Uge1xuXHRcdC8vIFByZXBlbmQgdGhlIG5ldyBub2RlIHRvIHRoZSBiZWdpbm5pbmcgb2YgdGhlIGxpc3Rcblx0XHRvYmplY3RzLm5leHQgPSAvKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5MaXN0Tm9kZTx0eXBlb2YgdmFsdWUsIHR5cGVvZiBrZXk+fSAqLyAoeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXBhcmFtLXJlYXNzaWduLCBuby1leHRyYS1wYXJlbnNcblx0XHRcdGtleToga2V5LFxuXHRcdFx0bmV4dDogb2JqZWN0cy5uZXh0LFxuXHRcdFx0dmFsdWU6IHZhbHVlXG5cdFx0fSk7XG5cdH1cbn07XG4vKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5saXN0SGFzfSAqL1xudmFyIGxpc3RIYXMgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5KSB7XG5cdGlmICghb2JqZWN0cykge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxuXHRyZXR1cm4gISFsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xufTtcbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLmxpc3REZWxldGV9ICovXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgY29uc2lzdGVudC1yZXR1cm5cbnZhciBsaXN0RGVsZXRlID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSkge1xuXHRpZiAob2JqZWN0cykge1xuXHRcdHJldHVybiBsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXksIHRydWUpO1xuXHR9XG59O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBnZXRTaWRlQ2hhbm5lbExpc3QoKSB7XG5cdC8qKiBAdHlwZWRlZiB7UmV0dXJuVHlwZTx0eXBlb2YgZ2V0U2lkZUNoYW5uZWxMaXN0Pn0gQ2hhbm5lbCAqL1xuXHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnZ2V0J10+WzBdfSBLICovXG5cdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydzZXQnXT5bMV19IFYgKi9cblxuXHQvKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5Sb290Tm9kZTxWLCBLPiB8IHVuZGVmaW5lZH0gKi8gdmFyICRvO1xuXG5cdC8qKiBAdHlwZSB7Q2hhbm5lbH0gKi9cblx0dmFyIGNoYW5uZWwgPSB7XG5cdFx0YXNzZXJ0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRpZiAoIWNoYW5uZWwuaGFzKGtleSkpIHtcblx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1NpZGUgY2hhbm5lbCBkb2VzIG5vdCBjb250YWluICcgKyBpbnNwZWN0KGtleSkpO1xuXHRcdFx0fVxuXHRcdH0sXG5cdFx0J2RlbGV0ZSc6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdHZhciByb290ID0gJG8gJiYgJG8ubmV4dDtcblx0XHRcdHZhciBkZWxldGVkTm9kZSA9IGxpc3REZWxldGUoJG8sIGtleSk7XG5cdFx0XHRpZiAoZGVsZXRlZE5vZGUgJiYgcm9vdCAmJiByb290ID09PSBkZWxldGVkTm9kZSkge1xuXHRcdFx0XHQkbyA9IHZvaWQgdW5kZWZpbmVkO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuICEhZGVsZXRlZE5vZGU7XG5cdFx0fSxcblx0XHRnZXQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdHJldHVybiBsaXN0R2V0KCRvLCBrZXkpO1xuXHRcdH0sXG5cdFx0aGFzOiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRyZXR1cm4gbGlzdEhhcygkbywga2V5KTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdGlmICghJG8pIHtcblx0XHRcdFx0Ly8gSW5pdGlhbGl6ZSB0aGUgbGlua2VkIGxpc3QgYXMgYW4gZW1wdHkgbm9kZSwgc28gdGhhdCB3ZSBkb24ndCBoYXZlIHRvIHNwZWNpYWwtY2FzZSBoYW5kbGluZyBvZiB0aGUgZmlyc3Qgbm9kZTogd2UgY2FuIGFsd2F5cyByZWZlciB0byBpdCBhcyAocHJldmlvdXMgbm9kZSkubmV4dCwgaW5zdGVhZCBvZiBzb21ldGhpbmcgbGlrZSAobGlzdCkuaGVhZFxuXHRcdFx0XHQkbyA9IHtcblx0XHRcdFx0XHRuZXh0OiB2b2lkIHVuZGVmaW5lZFxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0bGlzdFNldCgvKiogQHR5cGUge05vbk51bGxhYmxlPHR5cGVvZiAkbz59ICovICgkbyksIGtleSwgdmFsdWUpO1xuXHRcdH1cblx0fTtcblx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSB0aGlzIGlzIGVycm9yaW5nXG5cdHJldHVybiBjaGFubmVsO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE9iamVjdDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZXZhbCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBFdmFsRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9yYW5nZScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBSYW5nZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmVmJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFJlZmVyZW5jZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vc3ludGF4Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFN5bnRheEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vdXJpJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFVSSUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vYWJzJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE1hdGguYWJzO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZmxvb3InKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5mbG9vcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL21heCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLm1heDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL21pbicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLm1pbjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3BvdycpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLnBvdztcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3JvdW5kJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE1hdGgucm91bmQ7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9pc05hTicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBOdW1iZXIuaXNOYU4gfHwgZnVuY3Rpb24gaXNOYU4oYSkge1xuXHRyZXR1cm4gYSAhPT0gYTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJGlzTmFOID0gcmVxdWlyZSgnLi9pc05hTicpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9zaWduJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIHNpZ24obnVtYmVyKSB7XG5cdGlmICgkaXNOYU4obnVtYmVyKSB8fCBudW1iZXIgPT09IDApIHtcblx0XHRyZXR1cm4gbnVtYmVyO1xuXHR9XG5cdHJldHVybiBudW1iZXIgPCAwID8gLTEgOiArMTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9nT1BEJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xudmFyICRnT1BEID0gcmVxdWlyZSgnLi9nT1BEJyk7XG5cbmlmICgkZ09QRCkge1xuXHR0cnkge1xuXHRcdCRnT1BEKFtdLCAnbGVuZ3RoJyk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBJRSA4IGhhcyBhIGJyb2tlbiBnT1BEXG5cdFx0JGdPUEQgPSBudWxsO1xuXHR9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gJGdPUEQ7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xudmFyICRkZWZpbmVQcm9wZXJ0eSA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB8fCBmYWxzZTtcbmlmICgkZGVmaW5lUHJvcGVydHkpIHtcblx0dHJ5IHtcblx0XHQkZGVmaW5lUHJvcGVydHkoe30sICdhJywgeyB2YWx1ZTogMSB9KTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIElFIDggaGFzIGEgYnJva2VuIGRlZmluZVByb3BlcnR5XG5cdFx0JGRlZmluZVByb3BlcnR5ID0gZmFsc2U7XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSAkZGVmaW5lUHJvcGVydHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9zaGFtcycpfSAqL1xuLyogZXNsaW50IGNvbXBsZXhpdHk6IFsyLCAxOF0sIG1heC1zdGF0ZW1lbnRzOiBbMiwgMzNdICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc1N5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2YgU3ltYm9sICE9PSAnZnVuY3Rpb24nIHx8IHR5cGVvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcpIHsgcmV0dXJuIHRydWU7IH1cblxuXHQvKiogQHR5cGUge3sgW2sgaW4gc3ltYm9sXT86IHVua25vd24gfX0gKi9cblx0dmFyIG9iaiA9IHt9O1xuXHR2YXIgc3ltID0gU3ltYm9sKCd0ZXN0Jyk7XG5cdHZhciBzeW1PYmogPSBPYmplY3Qoc3ltKTtcblx0aWYgKHR5cGVvZiBzeW0gPT09ICdzdHJpbmcnKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltKSAhPT0gJ1tvYmplY3QgU3ltYm9sXScpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltT2JqKSAhPT0gJ1tvYmplY3QgU3ltYm9sXScpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0Ly8gdGVtcCBkaXNhYmxlZCBwZXIgaHR0cHM6Ly9naXRodWIuY29tL2xqaGFyYi9vYmplY3QuYXNzaWduL2lzc3Vlcy8xN1xuXHQvLyBpZiAoc3ltIGluc3RhbmNlb2YgU3ltYm9sKSB7IHJldHVybiBmYWxzZTsgfVxuXHQvLyB0ZW1wIGRpc2FibGVkIHBlciBodHRwczovL2dpdGh1Yi5jb20vV2ViUmVmbGVjdGlvbi9nZXQtb3duLXByb3BlcnR5LXN5bWJvbHMvaXNzdWVzLzRcblx0Ly8gaWYgKCEoc3ltT2JqIGluc3RhbmNlb2YgU3ltYm9sKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHQvLyBpZiAodHlwZW9mIFN5bWJvbC5wcm90b3R5cGUudG9TdHJpbmcgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdC8vIGlmIChTdHJpbmcoc3ltKSAhPT0gU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN5bSkpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0dmFyIHN5bVZhbCA9IDQyO1xuXHRvYmpbc3ltXSA9IHN5bVZhbDtcblx0Zm9yICh2YXIgXyBpbiBvYmopIHsgcmV0dXJuIGZhbHNlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLXVucmVhY2hhYmxlLWxvb3Bcblx0aWYgKHR5cGVvZiBPYmplY3Qua2V5cyA9PT0gJ2Z1bmN0aW9uJyAmJiBPYmplY3Qua2V5cyhvYmopLmxlbmd0aCAhPT0gMCkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzID09PSAnZnVuY3Rpb24nICYmIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKG9iaikubGVuZ3RoICE9PSAwKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHZhciBzeW1zID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhvYmopO1xuXHRpZiAoc3ltcy5sZW5ndGggIT09IDEgfHwgc3ltc1swXSAhPT0gc3ltKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICghT2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eUlzRW51bWVyYWJsZS5jYWxsKG9iaiwgc3ltKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPT09ICdmdW5jdGlvbicpIHtcblx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG5cdFx0dmFyIGRlc2NyaXB0b3IgPSAvKiogQHR5cGUge1Byb3BlcnR5RGVzY3JpcHRvcn0gKi8gKE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBzeW0pKTtcblx0XHRpZiAoZGVzY3JpcHRvci52YWx1ZSAhPT0gc3ltVmFsIHx8IGRlc2NyaXB0b3IuZW51bWVyYWJsZSAhPT0gdHJ1ZSkgeyByZXR1cm4gZmFsc2U7IH1cblx0fVxuXG5cdHJldHVybiB0cnVlO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBvcmlnU3ltYm9sID0gdHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sO1xudmFyIGhhc1N5bWJvbFNoYW0gPSByZXF1aXJlKCcuL3NoYW1zJyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc05hdGl2ZVN5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKHR5cGVvZiBTeW1ib2wgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCgnZm9vJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbCgnYmFyJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHJldHVybiBoYXNTeW1ib2xTaGFtKCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vUmVmbGVjdC5nZXRQcm90b3R5cGVPZicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSAodHlwZW9mIFJlZmxlY3QgIT09ICd1bmRlZmluZWQnICYmIFJlZmxlY3QuZ2V0UHJvdG90eXBlT2YpIHx8IG51bGw7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJE9iamVjdCA9IHJlcXVpcmUoJ2VzLW9iamVjdC1hdG9tcycpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9PYmplY3QuZ2V0UHJvdG90eXBlT2YnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gJE9iamVjdC5nZXRQcm90b3R5cGVPZiB8fCBudWxsO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyogZXNsaW50IG5vLWludmFsaWQtdGhpczogMSAqL1xuXG52YXIgRVJST1JfTUVTU0FHRSA9ICdGdW5jdGlvbi5wcm90b3R5cGUuYmluZCBjYWxsZWQgb24gaW5jb21wYXRpYmxlICc7XG52YXIgdG9TdHIgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIG1heCA9IE1hdGgubWF4O1xudmFyIGZ1bmNUeXBlID0gJ1tvYmplY3QgRnVuY3Rpb25dJztcblxudmFyIGNvbmNhdHR5ID0gZnVuY3Rpb24gY29uY2F0dHkoYSwgYikge1xuICAgIHZhciBhcnIgPSBbXTtcblxuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYS5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBhcnJbaV0gPSBhW2ldO1xuICAgIH1cbiAgICBmb3IgKHZhciBqID0gMDsgaiA8IGIubGVuZ3RoOyBqICs9IDEpIHtcbiAgICAgICAgYXJyW2ogKyBhLmxlbmd0aF0gPSBiW2pdO1xuICAgIH1cblxuICAgIHJldHVybiBhcnI7XG59O1xuXG52YXIgc2xpY3kgPSBmdW5jdGlvbiBzbGljeShhcnJMaWtlLCBvZmZzZXQpIHtcbiAgICB2YXIgYXJyID0gW107XG4gICAgZm9yICh2YXIgaSA9IG9mZnNldCB8fCAwLCBqID0gMDsgaSA8IGFyckxpa2UubGVuZ3RoOyBpICs9IDEsIGogKz0gMSkge1xuICAgICAgICBhcnJbal0gPSBhcnJMaWtlW2ldO1xuICAgIH1cbiAgICByZXR1cm4gYXJyO1xufTtcblxudmFyIGpvaW55ID0gZnVuY3Rpb24gKGFyciwgam9pbmVyKSB7XG4gICAgdmFyIHN0ciA9ICcnO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXJyLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIHN0ciArPSBhcnJbaV07XG4gICAgICAgIGlmIChpICsgMSA8IGFyci5sZW5ndGgpIHtcbiAgICAgICAgICAgIHN0ciArPSBqb2luZXI7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHN0cjtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gYmluZCh0aGF0KSB7XG4gICAgdmFyIHRhcmdldCA9IHRoaXM7XG4gICAgaWYgKHR5cGVvZiB0YXJnZXQgIT09ICdmdW5jdGlvbicgfHwgdG9TdHIuYXBwbHkodGFyZ2V0KSAhPT0gZnVuY1R5cGUpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihFUlJPUl9NRVNTQUdFICsgdGFyZ2V0KTtcbiAgICB9XG4gICAgdmFyIGFyZ3MgPSBzbGljeShhcmd1bWVudHMsIDEpO1xuXG4gICAgdmFyIGJvdW5kO1xuICAgIHZhciBiaW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGlmICh0aGlzIGluc3RhbmNlb2YgYm91bmQpIHtcbiAgICAgICAgICAgIHZhciByZXN1bHQgPSB0YXJnZXQuYXBwbHkoXG4gICAgICAgICAgICAgICAgdGhpcyxcbiAgICAgICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKE9iamVjdChyZXN1bHQpID09PSByZXN1bHQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRhcmdldC5hcHBseShcbiAgICAgICAgICAgIHRoYXQsXG4gICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICk7XG5cbiAgICB9O1xuXG4gICAgdmFyIGJvdW5kTGVuZ3RoID0gbWF4KDAsIHRhcmdldC5sZW5ndGggLSBhcmdzLmxlbmd0aCk7XG4gICAgdmFyIGJvdW5kQXJncyA9IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYm91bmRMZW5ndGg7IGkrKykge1xuICAgICAgICBib3VuZEFyZ3NbaV0gPSAnJCcgKyBpO1xuICAgIH1cblxuICAgIGJvdW5kID0gRnVuY3Rpb24oJ2JpbmRlcicsICdyZXR1cm4gZnVuY3Rpb24gKCcgKyBqb2lueShib3VuZEFyZ3MsICcsJykgKyAnKXsgcmV0dXJuIGJpbmRlci5hcHBseSh0aGlzLGFyZ3VtZW50cyk7IH0nKShiaW5kZXIpO1xuXG4gICAgaWYgKHRhcmdldC5wcm90b3R5cGUpIHtcbiAgICAgICAgdmFyIEVtcHR5ID0gZnVuY3Rpb24gRW1wdHkoKSB7fTtcbiAgICAgICAgRW1wdHkucHJvdG90eXBlID0gdGFyZ2V0LnByb3RvdHlwZTtcbiAgICAgICAgYm91bmQucHJvdG90eXBlID0gbmV3IEVtcHR5KCk7XG4gICAgICAgIEVtcHR5LnByb3RvdHlwZSA9IG51bGw7XG4gICAgfVxuXG4gICAgcmV0dXJuIGJvdW5kO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBpbXBsZW1lbnRhdGlvbiA9IHJlcXVpcmUoJy4vaW1wbGVtZW50YXRpb24nKTtcblxubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuYmluZCB8fCBpbXBsZW1lbnRhdGlvbjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2Z1bmN0aW9uQ2FsbCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuY2FsbDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2Z1bmN0aW9uQXBwbHknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmVmbGVjdEFwcGx5Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IHR5cGVvZiBSZWZsZWN0ICE9PSAndW5kZWZpbmVkJyAmJiBSZWZsZWN0ICYmIFJlZmxlY3QuYXBwbHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcblxudmFyICRhcHBseSA9IHJlcXVpcmUoJy4vZnVuY3Rpb25BcHBseScpO1xudmFyICRjYWxsID0gcmVxdWlyZSgnLi9mdW5jdGlvbkNhbGwnKTtcbnZhciAkcmVmbGVjdEFwcGx5ID0gcmVxdWlyZSgnLi9yZWZsZWN0QXBwbHknKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vYWN0dWFsQXBwbHknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gJHJlZmxlY3RBcHBseSB8fCBiaW5kLmNhbGwoJGNhbGwsICRhcHBseSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcblxudmFyICRjYWxsID0gcmVxdWlyZSgnLi9mdW5jdGlvbkNhbGwnKTtcbnZhciAkYWN0dWFsQXBwbHkgPSByZXF1aXJlKCcuL2FjdHVhbEFwcGx5Jyk7XG5cbi8qKiBAdHlwZSB7KGFyZ3M6IFtGdW5jdGlvbiwgdGhpc0FyZz86IHVua25vd24sIC4uLmFyZ3M6IHVua25vd25bXV0pID0+IEZ1bmN0aW9ufSBUT0RPIEZJWE1FLCBmaW5kIGEgd2F5IHRvIHVzZSBpbXBvcnQoJy4nKSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBjYWxsQmluZEJhc2ljKGFyZ3MpIHtcblx0aWYgKGFyZ3MubGVuZ3RoIDwgMSB8fCB0eXBlb2YgYXJnc1swXSAhPT0gJ2Z1bmN0aW9uJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdhIGZ1bmN0aW9uIGlzIHJlcXVpcmVkJyk7XG5cdH1cblx0cmV0dXJuICRhY3R1YWxBcHBseShiaW5kLCAkY2FsbCwgYXJncyk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGNhbGxCaW5kID0gcmVxdWlyZSgnY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMnKTtcbnZhciBnT1BEID0gcmVxdWlyZSgnZ29wZCcpO1xuXG52YXIgaGFzUHJvdG9BY2Nlc3NvcjtcbnRyeSB7XG5cdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnMsIG5vLXByb3RvXG5cdGhhc1Byb3RvQWNjZXNzb3IgPSAvKiogQHR5cGUge3sgX19wcm90b19fPzogdHlwZW9mIEFycmF5LnByb3RvdHlwZSB9fSAqLyAoW10pLl9fcHJvdG9fXyA9PT0gQXJyYXkucHJvdG90eXBlO1xufSBjYXRjaCAoZSkge1xuXHRpZiAoIWUgfHwgdHlwZW9mIGUgIT09ICdvYmplY3QnIHx8ICEoJ2NvZGUnIGluIGUpIHx8IGUuY29kZSAhPT0gJ0VSUl9QUk9UT19BQ0NFU1MnKSB7XG5cdFx0dGhyb3cgZTtcblx0fVxufVxuXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG52YXIgZGVzYyA9ICEhaGFzUHJvdG9BY2Nlc3NvciAmJiBnT1BEICYmIGdPUEQoT2JqZWN0LnByb3RvdHlwZSwgLyoqIEB0eXBlIHtrZXlvZiB0eXBlb2YgT2JqZWN0LnByb3RvdHlwZX0gKi8gKCdfX3Byb3RvX18nKSk7XG5cbnZhciAkT2JqZWN0ID0gT2JqZWN0O1xudmFyICRnZXRQcm90b3R5cGVPZiA9ICRPYmplY3QuZ2V0UHJvdG90eXBlT2Y7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2dldCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBkZXNjICYmIHR5cGVvZiBkZXNjLmdldCA9PT0gJ2Z1bmN0aW9uJ1xuXHQ/IGNhbGxCaW5kKFtkZXNjLmdldF0pXG5cdDogdHlwZW9mICRnZXRQcm90b3R5cGVPZiA9PT0gJ2Z1bmN0aW9uJ1xuXHRcdD8gLyoqIEB0eXBlIHtpbXBvcnQoJy4vZ2V0Jyl9ICovIGZ1bmN0aW9uIGdldER1bmRlcih2YWx1ZSkge1xuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGVxZXFlcVxuXHRcdFx0cmV0dXJuICRnZXRQcm90b3R5cGVPZih2YWx1ZSA9PSBudWxsID8gdmFsdWUgOiAkT2JqZWN0KHZhbHVlKSk7XG5cdFx0fVxuXHRcdDogZmFsc2U7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgcmVmbGVjdEdldFByb3RvID0gcmVxdWlyZSgnLi9SZWZsZWN0LmdldFByb3RvdHlwZU9mJyk7XG52YXIgb3JpZ2luYWxHZXRQcm90byA9IHJlcXVpcmUoJy4vT2JqZWN0LmdldFByb3RvdHlwZU9mJyk7XG5cbnZhciBnZXREdW5kZXJQcm90byA9IHJlcXVpcmUoJ2R1bmRlci1wcm90by9nZXQnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gcmVmbGVjdEdldFByb3RvXG5cdD8gZnVuY3Rpb24gZ2V0UHJvdG8oTykge1xuXHRcdC8vIEB0cy1leHBlY3QtZXJyb3IgVFMgY2FuJ3QgbmFycm93IGluc2lkZSBhIGNsb3N1cmUsIGZvciBzb21lIHJlYXNvblxuXHRcdHJldHVybiByZWZsZWN0R2V0UHJvdG8oTyk7XG5cdH1cblx0OiBvcmlnaW5hbEdldFByb3RvXG5cdFx0PyBmdW5jdGlvbiBnZXRQcm90byhPKSB7XG5cdFx0XHRpZiAoIU8gfHwgKHR5cGVvZiBPICE9PSAnb2JqZWN0JyAmJiB0eXBlb2YgTyAhPT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0dGhyb3cgbmV3IFR5cGVFcnJvcignZ2V0UHJvdG86IG5vdCBhbiBvYmplY3QnKTtcblx0XHRcdH1cblx0XHRcdC8vIEB0cy1leHBlY3QtZXJyb3IgVFMgY2FuJ3QgbmFycm93IGluc2lkZSBhIGNsb3N1cmUsIGZvciBzb21lIHJlYXNvblxuXHRcdFx0cmV0dXJuIG9yaWdpbmFsR2V0UHJvdG8oTyk7XG5cdFx0fVxuXHRcdDogZ2V0RHVuZGVyUHJvdG9cblx0XHRcdD8gZnVuY3Rpb24gZ2V0UHJvdG8oTykge1xuXHRcdFx0XHQvLyBAdHMtZXhwZWN0LWVycm9yIFRTIGNhbid0IG5hcnJvdyBpbnNpZGUgYSBjbG9zdXJlLCBmb3Igc29tZSByZWFzb25cblx0XHRcdFx0cmV0dXJuIGdldER1bmRlclByb3RvKE8pO1xuXHRcdFx0fVxuXHRcdFx0OiBudWxsO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGNhbGwgPSBGdW5jdGlvbi5wcm90b3R5cGUuY2FsbDtcbnZhciAkaGFzT3duID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBiaW5kID0gcmVxdWlyZSgnZnVuY3Rpb24tYmluZCcpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBiaW5kLmNhbGwoY2FsbCwgJGhhc093bik7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgdW5kZWZpbmVkO1xuXG52YXIgJE9iamVjdCA9IHJlcXVpcmUoJ2VzLW9iamVjdC1hdG9tcycpO1xuXG52YXIgJEVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzJyk7XG52YXIgJEV2YWxFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9ldmFsJyk7XG52YXIgJFJhbmdlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvcmFuZ2UnKTtcbnZhciAkUmVmZXJlbmNlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvcmVmJyk7XG52YXIgJFN5bnRheEVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3N5bnRheCcpO1xudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xudmFyICRVUklFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy91cmknKTtcblxudmFyIGFicyA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9hYnMnKTtcbnZhciBmbG9vciA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9mbG9vcicpO1xudmFyIG1heCA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9tYXgnKTtcbnZhciBtaW4gPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvbWluJyk7XG52YXIgcG93ID0gcmVxdWlyZSgnbWF0aC1pbnRyaW5zaWNzL3BvdycpO1xudmFyIHJvdW5kID0gcmVxdWlyZSgnbWF0aC1pbnRyaW5zaWNzL3JvdW5kJyk7XG52YXIgc2lnbiA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9zaWduJyk7XG5cbnZhciAkRnVuY3Rpb24gPSBGdW5jdGlvbjtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG52YXIgZ2V0RXZhbGxlZENvbnN0cnVjdG9yID0gZnVuY3Rpb24gKGV4cHJlc3Npb25TeW50YXgpIHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gJEZ1bmN0aW9uKCdcInVzZSBzdHJpY3RcIjsgcmV0dXJuICgnICsgZXhwcmVzc2lvblN5bnRheCArICcpLmNvbnN0cnVjdG9yOycpKCk7XG5cdH0gY2F0Y2ggKGUpIHt9XG59O1xuXG52YXIgJGdPUEQgPSByZXF1aXJlKCdnb3BkJyk7XG52YXIgJGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnZXMtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciB0aHJvd1R5cGVFcnJvciA9IGZ1bmN0aW9uICgpIHtcblx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoKTtcbn07XG52YXIgVGhyb3dUeXBlRXJyb3IgPSAkZ09QRFxuXHQ/IChmdW5jdGlvbiAoKSB7XG5cdFx0dHJ5IHtcblx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnMsIG5vLWNhbGxlciwgbm8tcmVzdHJpY3RlZC1wcm9wZXJ0aWVzXG5cdFx0XHRhcmd1bWVudHMuY2FsbGVlOyAvLyBJRSA4IGRvZXMgbm90IHRocm93IGhlcmVcblx0XHRcdHJldHVybiB0aHJvd1R5cGVFcnJvcjtcblx0XHR9IGNhdGNoIChjYWxsZWVUaHJvd3MpIHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdC8vIElFIDggdGhyb3dzIG9uIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoYXJndW1lbnRzLCAnJylcblx0XHRcdFx0cmV0dXJuICRnT1BEKGFyZ3VtZW50cywgJ2NhbGxlZScpLmdldDtcblx0XHRcdH0gY2F0Y2ggKGdPUER0aHJvd3MpIHtcblx0XHRcdFx0cmV0dXJuIHRocm93VHlwZUVycm9yO1xuXHRcdFx0fVxuXHRcdH1cblx0fSgpKVxuXHQ6IHRocm93VHlwZUVycm9yO1xuXG52YXIgaGFzU3ltYm9scyA9IHJlcXVpcmUoJ2hhcy1zeW1ib2xzJykoKTtcblxudmFyIGdldFByb3RvID0gcmVxdWlyZSgnZ2V0LXByb3RvJyk7XG52YXIgJE9iamVjdEdQTyA9IHJlcXVpcmUoJ2dldC1wcm90by9PYmplY3QuZ2V0UHJvdG90eXBlT2YnKTtcbnZhciAkUmVmbGVjdEdQTyA9IHJlcXVpcmUoJ2dldC1wcm90by9SZWZsZWN0LmdldFByb3RvdHlwZU9mJyk7XG5cbnZhciAkYXBwbHkgPSByZXF1aXJlKCdjYWxsLWJpbmQtYXBwbHktaGVscGVycy9mdW5jdGlvbkFwcGx5Jyk7XG52YXIgJGNhbGwgPSByZXF1aXJlKCdjYWxsLWJpbmQtYXBwbHktaGVscGVycy9mdW5jdGlvbkNhbGwnKTtcblxudmFyIG5lZWRzRXZhbCA9IHt9O1xuXG52YXIgVHlwZWRBcnJheSA9IHR5cGVvZiBVaW50OEFycmF5ID09PSAndW5kZWZpbmVkJyB8fCAhZ2V0UHJvdG8gPyB1bmRlZmluZWQgOiBnZXRQcm90byhVaW50OEFycmF5KTtcblxudmFyIElOVFJJTlNJQ1MgPSB7XG5cdF9fcHJvdG9fXzogbnVsbCxcblx0JyVBZ2dyZWdhdGVFcnJvciUnOiB0eXBlb2YgQWdncmVnYXRlRXJyb3IgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQWdncmVnYXRlRXJyb3IsXG5cdCclQXJyYXklJzogQXJyYXksXG5cdCclQXJyYXlCdWZmZXIlJzogdHlwZW9mIEFycmF5QnVmZmVyID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEFycmF5QnVmZmVyLFxuXHQnJUFycmF5SXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKFtdW1N5bWJvbC5pdGVyYXRvcl0oKSkgOiB1bmRlZmluZWQsXG5cdCclQXN5bmNGcm9tU3luY0l0ZXJhdG9yUHJvdG90eXBlJSc6IHVuZGVmaW5lZCxcblx0JyVBc3luY0Z1bmN0aW9uJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0dlbmVyYXRvciUnOiBuZWVkc0V2YWwsXG5cdCclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnOiBuZWVkc0V2YWwsXG5cdCclQXN5bmNJdGVyYXRvclByb3RvdHlwZSUnOiBuZWVkc0V2YWwsXG5cdCclQXRvbWljcyUnOiB0eXBlb2YgQXRvbWljcyA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBBdG9taWNzLFxuXHQnJUJpZ0ludCUnOiB0eXBlb2YgQmlnSW50ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ0ludCxcblx0JyVCaWdJbnQ2NEFycmF5JSc6IHR5cGVvZiBCaWdJbnQ2NEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ0ludDY0QXJyYXksXG5cdCclQmlnVWludDY0QXJyYXklJzogdHlwZW9mIEJpZ1VpbnQ2NEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEJpZ1VpbnQ2NEFycmF5LFxuXHQnJUJvb2xlYW4lJzogQm9vbGVhbixcblx0JyVEYXRhVmlldyUnOiB0eXBlb2YgRGF0YVZpZXcgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRGF0YVZpZXcsXG5cdCclRGF0ZSUnOiBEYXRlLFxuXHQnJWRlY29kZVVSSSUnOiBkZWNvZGVVUkksXG5cdCclZGVjb2RlVVJJQ29tcG9uZW50JSc6IGRlY29kZVVSSUNvbXBvbmVudCxcblx0JyVlbmNvZGVVUkklJzogZW5jb2RlVVJJLFxuXHQnJWVuY29kZVVSSUNvbXBvbmVudCUnOiBlbmNvZGVVUklDb21wb25lbnQsXG5cdCclRXJyb3IlJzogJEVycm9yLFxuXHQnJWV2YWwlJzogZXZhbCwgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1ldmFsXG5cdCclRXZhbEVycm9yJSc6ICRFdmFsRXJyb3IsXG5cdCclRmxvYXQxNkFycmF5JSc6IHR5cGVvZiBGbG9hdDE2QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRmxvYXQxNkFycmF5LFxuXHQnJUZsb2F0MzJBcnJheSUnOiB0eXBlb2YgRmxvYXQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEZsb2F0MzJBcnJheSxcblx0JyVGbG9hdDY0QXJyYXklJzogdHlwZW9mIEZsb2F0NjRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGbG9hdDY0QXJyYXksXG5cdCclRmluYWxpemF0aW9uUmVnaXN0cnklJzogdHlwZW9mIEZpbmFsaXphdGlvblJlZ2lzdHJ5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEZpbmFsaXphdGlvblJlZ2lzdHJ5LFxuXHQnJUZ1bmN0aW9uJSc6ICRGdW5jdGlvbixcblx0JyVHZW5lcmF0b3JGdW5jdGlvbiUnOiBuZWVkc0V2YWwsXG5cdCclSW50OEFycmF5JSc6IHR5cGVvZiBJbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogSW50OEFycmF5LFxuXHQnJUludDE2QXJyYXklJzogdHlwZW9mIEludDE2QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogSW50MTZBcnJheSxcblx0JyVJbnQzMkFycmF5JSc6IHR5cGVvZiBJbnQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDMyQXJyYXksXG5cdCclaXNGaW5pdGUlJzogaXNGaW5pdGUsXG5cdCclaXNOYU4lJzogaXNOYU4sXG5cdCclSXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKGdldFByb3RvKFtdW1N5bWJvbC5pdGVyYXRvcl0oKSkpIDogdW5kZWZpbmVkLFxuXHQnJUpTT04lJzogdHlwZW9mIEpTT04gPT09ICdvYmplY3QnID8gSlNPTiA6IHVuZGVmaW5lZCxcblx0JyVNYXAlJzogdHlwZW9mIE1hcCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBNYXAsXG5cdCclTWFwSXRlcmF0b3JQcm90b3R5cGUlJzogdHlwZW9mIE1hcCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWhhc1N5bWJvbHMgfHwgIWdldFByb3RvID8gdW5kZWZpbmVkIDogZ2V0UHJvdG8obmV3IE1hcCgpW1N5bWJvbC5pdGVyYXRvcl0oKSksXG5cdCclTWF0aCUnOiBNYXRoLFxuXHQnJU51bWJlciUnOiBOdW1iZXIsXG5cdCclT2JqZWN0JSc6ICRPYmplY3QsXG5cdCclT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciUnOiAkZ09QRCxcblx0JyVwYXJzZUZsb2F0JSc6IHBhcnNlRmxvYXQsXG5cdCclcGFyc2VJbnQlJzogcGFyc2VJbnQsXG5cdCclUHJvbWlzZSUnOiB0eXBlb2YgUHJvbWlzZSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBQcm9taXNlLFxuXHQnJVByb3h5JSc6IHR5cGVvZiBQcm94eSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBQcm94eSxcblx0JyVSYW5nZUVycm9yJSc6ICRSYW5nZUVycm9yLFxuXHQnJVJlZmVyZW5jZUVycm9yJSc6ICRSZWZlcmVuY2VFcnJvcixcblx0JyVSZWZsZWN0JSc6IHR5cGVvZiBSZWZsZWN0ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFJlZmxlY3QsXG5cdCclUmVnRXhwJSc6IFJlZ0V4cCxcblx0JyVTZXQlJzogdHlwZW9mIFNldCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBTZXQsXG5cdCclU2V0SXRlcmF0b3JQcm90b3R5cGUlJzogdHlwZW9mIFNldCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWhhc1N5bWJvbHMgfHwgIWdldFByb3RvID8gdW5kZWZpbmVkIDogZ2V0UHJvdG8obmV3IFNldCgpW1N5bWJvbC5pdGVyYXRvcl0oKSksXG5cdCclU2hhcmVkQXJyYXlCdWZmZXIlJzogdHlwZW9mIFNoYXJlZEFycmF5QnVmZmVyID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFNoYXJlZEFycmF5QnVmZmVyLFxuXHQnJVN0cmluZyUnOiBTdHJpbmcsXG5cdCclU3RyaW5nSXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKCcnW1N5bWJvbC5pdGVyYXRvcl0oKSkgOiB1bmRlZmluZWQsXG5cdCclU3ltYm9sJSc6IGhhc1N5bWJvbHMgPyBTeW1ib2wgOiB1bmRlZmluZWQsXG5cdCclU3ludGF4RXJyb3IlJzogJFN5bnRheEVycm9yLFxuXHQnJVRocm93VHlwZUVycm9yJSc6IFRocm93VHlwZUVycm9yLFxuXHQnJVR5cGVkQXJyYXklJzogVHlwZWRBcnJheSxcblx0JyVUeXBlRXJyb3IlJzogJFR5cGVFcnJvcixcblx0JyVVaW50OEFycmF5JSc6IHR5cGVvZiBVaW50OEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQ4QXJyYXksXG5cdCclVWludDhDbGFtcGVkQXJyYXklJzogdHlwZW9mIFVpbnQ4Q2xhbXBlZEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQ4Q2xhbXBlZEFycmF5LFxuXHQnJVVpbnQxNkFycmF5JSc6IHR5cGVvZiBVaW50MTZBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50MTZBcnJheSxcblx0JyVVaW50MzJBcnJheSUnOiB0eXBlb2YgVWludDMyQXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDMyQXJyYXksXG5cdCclVVJJRXJyb3IlJzogJFVSSUVycm9yLFxuXHQnJVdlYWtNYXAlJzogdHlwZW9mIFdlYWtNYXAgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogV2Vha01hcCxcblx0JyVXZWFrUmVmJSc6IHR5cGVvZiBXZWFrUmVmID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFdlYWtSZWYsXG5cdCclV2Vha1NldCUnOiB0eXBlb2YgV2Vha1NldCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBXZWFrU2V0LFxuXG5cdCclRnVuY3Rpb24ucHJvdG90eXBlLmNhbGwlJzogJGNhbGwsXG5cdCclRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5JSc6ICRhcHBseSxcblx0JyVPYmplY3QuZGVmaW5lUHJvcGVydHklJzogJGRlZmluZVByb3BlcnR5LFxuXHQnJU9iamVjdC5nZXRQcm90b3R5cGVPZiUnOiAkT2JqZWN0R1BPLFxuXHQnJU1hdGguYWJzJSc6IGFicyxcblx0JyVNYXRoLmZsb29yJSc6IGZsb29yLFxuXHQnJU1hdGgubWF4JSc6IG1heCxcblx0JyVNYXRoLm1pbiUnOiBtaW4sXG5cdCclTWF0aC5wb3clJzogcG93LFxuXHQnJU1hdGgucm91bmQlJzogcm91bmQsXG5cdCclTWF0aC5zaWduJSc6IHNpZ24sXG5cdCclUmVmbGVjdC5nZXRQcm90b3R5cGVPZiUnOiAkUmVmbGVjdEdQT1xufTtcblxuaWYgKGdldFByb3RvKSB7XG5cdHRyeSB7XG5cdFx0bnVsbC5lcnJvcjsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnNcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIGh0dHBzOi8vZ2l0aHViLmNvbS90YzM5L3Byb3Bvc2FsLXNoYWRvd3JlYWxtL3B1bGwvMzg0I2lzc3VlY29tbWVudC0xMzY0MjY0MjI5XG5cdFx0dmFyIGVycm9yUHJvdG8gPSBnZXRQcm90byhnZXRQcm90byhlKSk7XG5cdFx0SU5UUklOU0lDU1snJUVycm9yLnByb3RvdHlwZSUnXSA9IGVycm9yUHJvdG87XG5cdH1cbn1cblxudmFyIGRvRXZhbCA9IGZ1bmN0aW9uIGRvRXZhbChuYW1lKSB7XG5cdHZhciB2YWx1ZTtcblx0aWYgKG5hbWUgPT09ICclQXN5bmNGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uICgpIHt9Jyk7XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2Z1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3IlJykge1xuXHRcdHZhciBmbiA9IGRvRXZhbCgnJUFzeW5jR2VuZXJhdG9yRnVuY3Rpb24lJyk7XG5cdFx0aWYgKGZuKSB7XG5cdFx0XHR2YWx1ZSA9IGZuLnByb3RvdHlwZTtcblx0XHR9XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVBc3luY0l0ZXJhdG9yUHJvdG90eXBlJScpIHtcblx0XHR2YXIgZ2VuID0gZG9FdmFsKCclQXN5bmNHZW5lcmF0b3IlJyk7XG5cdFx0aWYgKGdlbiAmJiBnZXRQcm90bykge1xuXHRcdFx0dmFsdWUgPSBnZXRQcm90byhnZW4ucHJvdG90eXBlKTtcblx0XHR9XG5cdH1cblxuXHRJTlRSSU5TSUNTW25hbWVdID0gdmFsdWU7XG5cblx0cmV0dXJuIHZhbHVlO1xufTtcblxudmFyIExFR0FDWV9BTElBU0VTID0ge1xuXHRfX3Byb3RvX186IG51bGwsXG5cdCclQXJyYXlCdWZmZXJQcm90b3R5cGUlJzogWydBcnJheUJ1ZmZlcicsICdwcm90b3R5cGUnXSxcblx0JyVBcnJheVByb3RvdHlwZSUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUFycmF5UHJvdG9fZW50cmllcyUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICdlbnRyaWVzJ10sXG5cdCclQXJyYXlQcm90b19mb3JFYWNoJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ2ZvckVhY2gnXSxcblx0JyVBcnJheVByb3RvX2tleXMlJzogWydBcnJheScsICdwcm90b3R5cGUnLCAna2V5cyddLFxuXHQnJUFycmF5UHJvdG9fdmFsdWVzJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ3ZhbHVlcyddLFxuXHQnJUFzeW5jRnVuY3Rpb25Qcm90b3R5cGUlJzogWydBc3luY0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUFzeW5jR2VuZXJhdG9yJSc6IFsnQXN5bmNHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVBc3luY0dlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0FzeW5jR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJywgJ3Byb3RvdHlwZSddLFxuXHQnJUJvb2xlYW5Qcm90b3R5cGUlJzogWydCb29sZWFuJywgJ3Byb3RvdHlwZSddLFxuXHQnJURhdGFWaWV3UHJvdG90eXBlJSc6IFsnRGF0YVZpZXcnLCAncHJvdG90eXBlJ10sXG5cdCclRGF0ZVByb3RvdHlwZSUnOiBbJ0RhdGUnLCAncHJvdG90eXBlJ10sXG5cdCclRXJyb3JQcm90b3R5cGUlJzogWydFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVFdmFsRXJyb3JQcm90b3R5cGUlJzogWydFdmFsRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclRmxvYXQzMkFycmF5UHJvdG90eXBlJSc6IFsnRmxvYXQzMkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUZsb2F0NjRBcnJheVByb3RvdHlwZSUnOiBbJ0Zsb2F0NjRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVGdW5jdGlvblByb3RvdHlwZSUnOiBbJ0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvciUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZScsICdwcm90b3R5cGUnXSxcblx0JyVJbnQ4QXJyYXlQcm90b3R5cGUlJzogWydJbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ0ludDE2QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MzJBcnJheVByb3RvdHlwZSUnOiBbJ0ludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSlNPTlBhcnNlJSc6IFsnSlNPTicsICdwYXJzZSddLFxuXHQnJUpTT05TdHJpbmdpZnklJzogWydKU09OJywgJ3N0cmluZ2lmeSddLFxuXHQnJU1hcFByb3RvdHlwZSUnOiBbJ01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVOdW1iZXJQcm90b3R5cGUlJzogWydOdW1iZXInLCAncHJvdG90eXBlJ10sXG5cdCclT2JqZWN0UHJvdG90eXBlJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZSddLFxuXHQnJU9ialByb3RvX3RvU3RyaW5nJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZScsICd0b1N0cmluZyddLFxuXHQnJU9ialByb3RvX3ZhbHVlT2YlJzogWydPYmplY3QnLCAncHJvdG90eXBlJywgJ3ZhbHVlT2YnXSxcblx0JyVQcm9taXNlUHJvdG90eXBlJSc6IFsnUHJvbWlzZScsICdwcm90b3R5cGUnXSxcblx0JyVQcm9taXNlUHJvdG9fdGhlbiUnOiBbJ1Byb21pc2UnLCAncHJvdG90eXBlJywgJ3RoZW4nXSxcblx0JyVQcm9taXNlX2FsbCUnOiBbJ1Byb21pc2UnLCAnYWxsJ10sXG5cdCclUHJvbWlzZV9yZWplY3QlJzogWydQcm9taXNlJywgJ3JlamVjdCddLFxuXHQnJVByb21pc2VfcmVzb2x2ZSUnOiBbJ1Byb21pc2UnLCAncmVzb2x2ZSddLFxuXHQnJVJhbmdlRXJyb3JQcm90b3R5cGUlJzogWydSYW5nZUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVJlZmVyZW5jZUVycm9yUHJvdG90eXBlJSc6IFsnUmVmZXJlbmNlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclUmVnRXhwUHJvdG90eXBlJSc6IFsnUmVnRXhwJywgJ3Byb3RvdHlwZSddLFxuXHQnJVNldFByb3RvdHlwZSUnOiBbJ1NldCcsICdwcm90b3R5cGUnXSxcblx0JyVTaGFyZWRBcnJheUJ1ZmZlclByb3RvdHlwZSUnOiBbJ1NoYXJlZEFycmF5QnVmZmVyJywgJ3Byb3RvdHlwZSddLFxuXHQnJVN0cmluZ1Byb3RvdHlwZSUnOiBbJ1N0cmluZycsICdwcm90b3R5cGUnXSxcblx0JyVTeW1ib2xQcm90b3R5cGUlJzogWydTeW1ib2wnLCAncHJvdG90eXBlJ10sXG5cdCclU3ludGF4RXJyb3JQcm90b3R5cGUlJzogWydTeW50YXhFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlZEFycmF5UHJvdG90eXBlJSc6IFsnVHlwZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlRXJyb3JQcm90b3R5cGUlJzogWydUeXBlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhDbGFtcGVkQXJyYXlQcm90b3R5cGUlJzogWydVaW50OENsYW1wZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVaW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQxNkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQzMkFycmF5UHJvdG90eXBlJSc6IFsnVWludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVVJJRXJyb3JQcm90b3R5cGUlJzogWydVUklFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrTWFwUHJvdG90eXBlJSc6IFsnV2Vha01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrU2V0UHJvdG90eXBlJSc6IFsnV2Vha1NldCcsICdwcm90b3R5cGUnXVxufTtcblxudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG52YXIgaGFzT3duID0gcmVxdWlyZSgnaGFzb3duJyk7XG52YXIgJGNvbmNhdCA9IGJpbmQuY2FsbCgkY2FsbCwgQXJyYXkucHJvdG90eXBlLmNvbmNhdCk7XG52YXIgJHNwbGljZUFwcGx5ID0gYmluZC5jYWxsKCRhcHBseSwgQXJyYXkucHJvdG90eXBlLnNwbGljZSk7XG52YXIgJHJlcGxhY2UgPSBiaW5kLmNhbGwoJGNhbGwsIFN0cmluZy5wcm90b3R5cGUucmVwbGFjZSk7XG52YXIgJHN0clNsaWNlID0gYmluZC5jYWxsKCRjYWxsLCBTdHJpbmcucHJvdG90eXBlLnNsaWNlKTtcbnZhciAkZXhlYyA9IGJpbmQuY2FsbCgkY2FsbCwgUmVnRXhwLnByb3RvdHlwZS5leGVjKTtcblxuLyogYWRhcHRlZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sb2Rhc2gvbG9kYXNoL2Jsb2IvNC4xNy4xNS9kaXN0L2xvZGFzaC5qcyNMNjczNS1MNjc0NCAqL1xudmFyIHJlUHJvcE5hbWUgPSAvW14lLltcXF1dK3xcXFsoPzooLT9cXGQrKD86XFwuXFxkKyk/KXwoW1wiJ10pKCg/Oig/IVxcMilbXlxcXFxdfFxcXFwuKSo/KVxcMilcXF18KD89KD86XFwufFxcW1xcXSkoPzpcXC58XFxbXFxdfCUkKSkvZztcbnZhciByZUVzY2FwZUNoYXIgPSAvXFxcXChcXFxcKT8vZzsgLyoqIFVzZWQgdG8gbWF0Y2ggYmFja3NsYXNoZXMgaW4gcHJvcGVydHkgcGF0aHMuICovXG52YXIgc3RyaW5nVG9QYXRoID0gZnVuY3Rpb24gc3RyaW5nVG9QYXRoKHN0cmluZykge1xuXHR2YXIgZmlyc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAwLCAxKTtcblx0dmFyIGxhc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAtMSk7XG5cdGlmIChmaXJzdCA9PT0gJyUnICYmIGxhc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgY2xvc2luZyBgJWAnKTtcblx0fSBlbHNlIGlmIChsYXN0ID09PSAnJScgJiYgZmlyc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgb3BlbmluZyBgJWAnKTtcblx0fVxuXHR2YXIgcmVzdWx0ID0gW107XG5cdCRyZXBsYWNlKHN0cmluZywgcmVQcm9wTmFtZSwgZnVuY3Rpb24gKG1hdGNoLCBudW1iZXIsIHF1b3RlLCBzdWJTdHJpbmcpIHtcblx0XHRyZXN1bHRbcmVzdWx0Lmxlbmd0aF0gPSBxdW90ZSA/ICRyZXBsYWNlKHN1YlN0cmluZywgcmVFc2NhcGVDaGFyLCAnJDEnKSA6IG51bWJlciB8fCBtYXRjaDtcblx0fSk7XG5cdHJldHVybiByZXN1bHQ7XG59O1xuLyogZW5kIGFkYXB0YXRpb24gKi9cblxudmFyIGdldEJhc2VJbnRyaW5zaWMgPSBmdW5jdGlvbiBnZXRCYXNlSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHR2YXIgaW50cmluc2ljTmFtZSA9IG5hbWU7XG5cdHZhciBhbGlhcztcblx0aWYgKGhhc093bihMRUdBQ1lfQUxJQVNFUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHRhbGlhcyA9IExFR0FDWV9BTElBU0VTW2ludHJpbnNpY05hbWVdO1xuXHRcdGludHJpbnNpY05hbWUgPSAnJScgKyBhbGlhc1swXSArICclJztcblx0fVxuXG5cdGlmIChoYXNPd24oSU5UUklOU0lDUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHR2YXIgdmFsdWUgPSBJTlRSSU5TSUNTW2ludHJpbnNpY05hbWVdO1xuXHRcdGlmICh2YWx1ZSA9PT0gbmVlZHNFdmFsKSB7XG5cdFx0XHR2YWx1ZSA9IGRvRXZhbChpbnRyaW5zaWNOYW1lKTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3VuZGVmaW5lZCcgJiYgIWFsbG93TWlzc2luZykge1xuXHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyAnICsgbmFtZSArICcgZXhpc3RzLCBidXQgaXMgbm90IGF2YWlsYWJsZS4gUGxlYXNlIGZpbGUgYW4gaXNzdWUhJyk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHtcblx0XHRcdGFsaWFzOiBhbGlhcyxcblx0XHRcdG5hbWU6IGludHJpbnNpY05hbWUsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9O1xuXHR9XG5cblx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW50cmluc2ljICcgKyBuYW1lICsgJyBkb2VzIG5vdCBleGlzdCEnKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gR2V0SW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHRpZiAodHlwZW9mIG5hbWUgIT09ICdzdHJpbmcnIHx8IG5hbWUubGVuZ3RoID09PSAwKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyBuYW1lIG11c3QgYmUgYSBub24tZW1wdHkgc3RyaW5nJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAxICYmIHR5cGVvZiBhbGxvd01pc3NpbmcgIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdcImFsbG93TWlzc2luZ1wiIGFyZ3VtZW50IG11c3QgYmUgYSBib29sZWFuJyk7XG5cdH1cblxuXHRpZiAoJGV4ZWMoL14lP1teJV0qJT8kLywgbmFtZSkgPT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdgJWAgbWF5IG5vdCBiZSBwcmVzZW50IGFueXdoZXJlIGJ1dCBhdCB0aGUgYmVnaW5uaW5nIGFuZCBlbmQgb2YgdGhlIGludHJpbnNpYyBuYW1lJyk7XG5cdH1cblx0dmFyIHBhcnRzID0gc3RyaW5nVG9QYXRoKG5hbWUpO1xuXHR2YXIgaW50cmluc2ljQmFzZU5hbWUgPSBwYXJ0cy5sZW5ndGggPiAwID8gcGFydHNbMF0gOiAnJztcblxuXHR2YXIgaW50cmluc2ljID0gZ2V0QmFzZUludHJpbnNpYygnJScgKyBpbnRyaW5zaWNCYXNlTmFtZSArICclJywgYWxsb3dNaXNzaW5nKTtcblx0dmFyIGludHJpbnNpY1JlYWxOYW1lID0gaW50cmluc2ljLm5hbWU7XG5cdHZhciB2YWx1ZSA9IGludHJpbnNpYy52YWx1ZTtcblx0dmFyIHNraXBGdXJ0aGVyQ2FjaGluZyA9IGZhbHNlO1xuXG5cdHZhciBhbGlhcyA9IGludHJpbnNpYy5hbGlhcztcblx0aWYgKGFsaWFzKSB7XG5cdFx0aW50cmluc2ljQmFzZU5hbWUgPSBhbGlhc1swXTtcblx0XHQkc3BsaWNlQXBwbHkocGFydHMsICRjb25jYXQoWzAsIDFdLCBhbGlhcykpO1xuXHR9XG5cblx0Zm9yICh2YXIgaSA9IDEsIGlzT3duID0gdHJ1ZTsgaSA8IHBhcnRzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0dmFyIHBhcnQgPSBwYXJ0c1tpXTtcblx0XHR2YXIgZmlyc3QgPSAkc3RyU2xpY2UocGFydCwgMCwgMSk7XG5cdFx0dmFyIGxhc3QgPSAkc3RyU2xpY2UocGFydCwgLTEpO1xuXHRcdGlmIChcblx0XHRcdChcblx0XHRcdFx0KGZpcnN0ID09PSAnXCInIHx8IGZpcnN0ID09PSBcIidcIiB8fCBmaXJzdCA9PT0gJ2AnKVxuXHRcdFx0XHR8fCAobGFzdCA9PT0gJ1wiJyB8fCBsYXN0ID09PSBcIidcIiB8fCBsYXN0ID09PSAnYCcpXG5cdFx0XHQpXG5cdFx0XHQmJiBmaXJzdCAhPT0gbGFzdFxuXHRcdCkge1xuXHRcdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcigncHJvcGVydHkgbmFtZXMgd2l0aCBxdW90ZXMgbXVzdCBoYXZlIG1hdGNoaW5nIHF1b3RlcycpO1xuXHRcdH1cblx0XHRpZiAocGFydCA9PT0gJ2NvbnN0cnVjdG9yJyB8fCAhaXNPd24pIHtcblx0XHRcdHNraXBGdXJ0aGVyQ2FjaGluZyA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aW50cmluc2ljQmFzZU5hbWUgKz0gJy4nICsgcGFydDtcblx0XHRpbnRyaW5zaWNSZWFsTmFtZSA9ICclJyArIGludHJpbnNpY0Jhc2VOYW1lICsgJyUnO1xuXG5cdFx0aWYgKGhhc093bihJTlRSSU5TSUNTLCBpbnRyaW5zaWNSZWFsTmFtZSkpIHtcblx0XHRcdHZhbHVlID0gSU5UUklOU0lDU1tpbnRyaW5zaWNSZWFsTmFtZV07XG5cdFx0fSBlbHNlIGlmICh2YWx1ZSAhPSBudWxsKSB7XG5cdFx0XHRpZiAoIShwYXJ0IGluIHZhbHVlKSkge1xuXHRcdFx0XHRpZiAoIWFsbG93TWlzc2luZykge1xuXHRcdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdiYXNlIGludHJpbnNpYyBmb3IgJyArIG5hbWUgKyAnIGV4aXN0cywgYnV0IHRoZSBwcm9wZXJ0eSBpcyBub3QgYXZhaWxhYmxlLicpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdH1cblx0XHRcdGlmICgkZ09QRCAmJiAoaSArIDEpID49IHBhcnRzLmxlbmd0aCkge1xuXHRcdFx0XHR2YXIgZGVzYyA9ICRnT1BEKHZhbHVlLCBwYXJ0KTtcblx0XHRcdFx0aXNPd24gPSAhIWRlc2M7XG5cblx0XHRcdFx0Ly8gQnkgY29udmVudGlvbiwgd2hlbiBhIGRhdGEgcHJvcGVydHkgaXMgY29udmVydGVkIHRvIGFuIGFjY2Vzc29yXG5cdFx0XHRcdC8vIHByb3BlcnR5IHRvIGVtdWxhdGUgYSBkYXRhIHByb3BlcnR5IHRoYXQgZG9lcyBub3Qgc3VmZmVyIGZyb21cblx0XHRcdFx0Ly8gdGhlIG92ZXJyaWRlIG1pc3Rha2UsIHRoYXQgYWNjZXNzb3IncyBnZXR0ZXIgaXMgbWFya2VkIHdpdGhcblx0XHRcdFx0Ly8gYW4gYG9yaWdpbmFsVmFsdWVgIHByb3BlcnR5LiBIZXJlLCB3aGVuIHdlIGRldGVjdCB0aGlzLCB3ZVxuXHRcdFx0XHQvLyB1cGhvbGQgdGhlIGlsbHVzaW9uIGJ5IHByZXRlbmRpbmcgdG8gc2VlIHRoYXQgb3JpZ2luYWwgZGF0YVxuXHRcdFx0XHQvLyBwcm9wZXJ0eSwgaS5lLiwgcmV0dXJuaW5nIHRoZSB2YWx1ZSByYXRoZXIgdGhhbiB0aGUgZ2V0dGVyXG5cdFx0XHRcdC8vIGl0c2VsZi5cblx0XHRcdFx0aWYgKGlzT3duICYmICdnZXQnIGluIGRlc2MgJiYgISgnb3JpZ2luYWxWYWx1ZScgaW4gZGVzYy5nZXQpKSB7XG5cdFx0XHRcdFx0dmFsdWUgPSBkZXNjLmdldDtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHZhbHVlW3BhcnRdO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpc093biA9IGhhc093bih2YWx1ZSwgcGFydCk7XG5cdFx0XHRcdHZhbHVlID0gdmFsdWVbcGFydF07XG5cdFx0XHR9XG5cblx0XHRcdGlmIChpc093biAmJiAhc2tpcEZ1cnRoZXJDYWNoaW5nKSB7XG5cdFx0XHRcdElOVFJJTlNJQ1NbaW50cmluc2ljUmVhbE5hbWVdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB2YWx1ZTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xuXG52YXIgY2FsbEJpbmRCYXNpYyA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzJyk7XG5cbi8qKiBAdHlwZSB7KHRoaXNBcmc6IHN0cmluZywgc2VhcmNoU3RyaW5nOiBzdHJpbmcsIHBvc2l0aW9uPzogbnVtYmVyKSA9PiBudW1iZXJ9ICovXG52YXIgJGluZGV4T2YgPSBjYWxsQmluZEJhc2ljKFtHZXRJbnRyaW5zaWMoJyVTdHJpbmcucHJvdG90eXBlLmluZGV4T2YlJyldKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gY2FsbEJvdW5kSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHQvKiBlc2xpbnQgbm8tZXh0cmEtcGFyZW5zOiAwICovXG5cblx0dmFyIGludHJpbnNpYyA9IC8qKiBAdHlwZSB7KHRoaXM6IHVua25vd24sIC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdW5rbm93bn0gKi8gKEdldEludHJpbnNpYyhuYW1lLCAhIWFsbG93TWlzc2luZykpO1xuXHRpZiAodHlwZW9mIGludHJpbnNpYyA9PT0gJ2Z1bmN0aW9uJyAmJiAkaW5kZXhPZihuYW1lLCAnLnByb3RvdHlwZS4nKSA+IC0xKSB7XG5cdFx0cmV0dXJuIGNhbGxCaW5kQmFzaWMoLyoqIEB0eXBlIHtjb25zdH0gKi8gKFtpbnRyaW5zaWNdKSk7XG5cdH1cblx0cmV0dXJuIGludHJpbnNpYztcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xudmFyIGNhbGxCb3VuZCA9IHJlcXVpcmUoJ2NhbGwtYm91bmQnKTtcbnZhciBpbnNwZWN0ID0gcmVxdWlyZSgnb2JqZWN0LWluc3BlY3QnKTtcblxudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xudmFyICRNYXAgPSBHZXRJbnRyaW5zaWMoJyVNYXAlJywgdHJ1ZSk7XG5cbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLKSA9PiBWfSAqL1xudmFyICRtYXBHZXQgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuZ2V0JywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLLCBWPih0aGlzQXJnOiBNYXA8SywgVj4sIGtleTogSywgdmFsdWU6IFYpID0+IHZvaWR9ICovXG52YXIgJG1hcFNldCA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5zZXQnLCB0cnVlKTtcbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLKSA9PiBib29sZWFufSAqL1xudmFyICRtYXBIYXMgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuaGFzJywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLLCBWPih0aGlzQXJnOiBNYXA8SywgVj4sIGtleTogSykgPT4gYm9vbGVhbn0gKi9cbnZhciAkbWFwRGVsZXRlID0gY2FsbEJvdW5kKCdNYXAucHJvdG90eXBlLmRlbGV0ZScsIHRydWUpO1xuLyoqIEB0eXBlIHs8SywgVj4odGhpc0FyZzogTWFwPEssIFY+KSA9PiBudW1iZXJ9ICovXG52YXIgJG1hcFNpemUgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuc2l6ZScsIHRydWUpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSAhISRNYXAgJiYgLyoqIEB0eXBlIHtFeGNsdWRlPGltcG9ydCgnLicpLCBmYWxzZT59ICovIGZ1bmN0aW9uIGdldFNpZGVDaGFubmVsTWFwKCkge1xuXHQvKiogQHR5cGVkZWYge1JldHVyblR5cGU8dHlwZW9mIGdldFNpZGVDaGFubmVsTWFwPn0gQ2hhbm5lbCAqL1xuXHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnZ2V0J10+WzBdfSBLICovXG5cdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydzZXQnXT5bMV19IFYgKi9cblxuXHQvKiogQHR5cGUge01hcDxLLCBWPiB8IHVuZGVmaW5lZH0gKi8gdmFyICRtO1xuXG5cdC8qKiBAdHlwZSB7Q2hhbm5lbH0gKi9cblx0dmFyIGNoYW5uZWwgPSB7XG5cdFx0YXNzZXJ0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRpZiAoIWNoYW5uZWwuaGFzKGtleSkpIHtcblx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1NpZGUgY2hhbm5lbCBkb2VzIG5vdCBjb250YWluICcgKyBpbnNwZWN0KGtleSkpO1xuXHRcdFx0fVxuXHRcdH0sXG5cdFx0J2RlbGV0ZSc6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHR2YXIgcmVzdWx0ID0gJG1hcERlbGV0ZSgkbSwga2V5KTtcblx0XHRcdFx0aWYgKCRtYXBTaXplKCRtKSA9PT0gMCkge1xuXHRcdFx0XHRcdCRtID0gdm9pZCB1bmRlZmluZWQ7XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG5cdFx0XHRpZiAoJG0pIHtcblx0XHRcdFx0cmV0dXJuICRtYXBHZXQoJG0sIGtleSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHRoYXM6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRyZXR1cm4gJG1hcEhhcygkbSwga2V5KTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdGlmICghJG0pIHtcblx0XHRcdFx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUUyBjYW4ndCBoYW5kbGUgbmFycm93aW5nIGEgdmFyaWFibGUgaW5zaWRlIGEgY2xvc3VyZVxuXHRcdFx0XHQkbSA9IG5ldyAkTWFwKCk7XG5cdFx0XHR9XG5cdFx0XHQkbWFwU2V0KCRtLCBrZXksIHZhbHVlKTtcblx0XHR9XG5cdH07XG5cblx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSBUUyBpcyBlcnJvcmluZyBoZXJlXG5cdHJldHVybiBjaGFubmVsO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG52YXIgY2FsbEJvdW5kID0gcmVxdWlyZSgnY2FsbC1ib3VuZCcpO1xudmFyIGluc3BlY3QgPSByZXF1aXJlKCdvYmplY3QtaW5zcGVjdCcpO1xudmFyIGdldFNpZGVDaGFubmVsTWFwID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsLW1hcCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJFdlYWtNYXAgPSBHZXRJbnRyaW5zaWMoJyVXZWFrTWFwJScsIHRydWUpO1xuXG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEspID0+IFZ9ICovXG52YXIgJHdlYWtNYXBHZXQgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmdldCcsIHRydWUpO1xuLyoqIEB0eXBlIHs8SyBleHRlbmRzIG9iamVjdCwgVj4odGhpc0FyZzogV2Vha01hcDxLLCBWPiwga2V5OiBLLCB2YWx1ZTogVikgPT4gdm9pZH0gKi9cbnZhciAkd2Vha01hcFNldCA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuc2V0JywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEspID0+IGJvb2xlYW59ICovXG52YXIgJHdlYWtNYXBIYXMgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmhhcycsIHRydWUpO1xuLyoqIEB0eXBlIHs8SyBleHRlbmRzIG9iamVjdCwgVj4odGhpc0FyZzogV2Vha01hcDxLLCBWPiwga2V5OiBLKSA9PiBib29sZWFufSAqL1xudmFyICR3ZWFrTWFwRGVsZXRlID0gY2FsbEJvdW5kKCdXZWFrTWFwLnByb3RvdHlwZS5kZWxldGUnLCB0cnVlKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gJFdlYWtNYXBcblx0PyAvKiogQHR5cGUge0V4Y2x1ZGU8aW1wb3J0KCcuJyksIGZhbHNlPn0gKi8gZnVuY3Rpb24gZ2V0U2lkZUNoYW5uZWxXZWFrTWFwKCkge1xuXHRcdC8qKiBAdHlwZWRlZiB7UmV0dXJuVHlwZTx0eXBlb2YgZ2V0U2lkZUNoYW5uZWxXZWFrTWFwPn0gQ2hhbm5lbCAqL1xuXHRcdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydnZXQnXT5bMF19IEsgKi9cblx0XHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnc2V0J10+WzFdfSBWICovXG5cblx0XHQvKiogQHR5cGUge1dlYWtNYXA8SyAmIG9iamVjdCwgVj4gfCB1bmRlZmluZWR9ICovIHZhciAkd207XG5cdFx0LyoqIEB0eXBlIHtDaGFubmVsIHwgdW5kZWZpbmVkfSAqLyB2YXIgJG07XG5cblx0XHQvKiogQHR5cGUge0NoYW5uZWx9ICovXG5cdFx0dmFyIGNoYW5uZWwgPSB7XG5cdFx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdFx0aWYgKCFjaGFubmVsLmhhcyhrZXkpKSB7XG5cdFx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1NpZGUgY2hhbm5lbCBkb2VzIG5vdCBjb250YWluICcgKyBpbnNwZWN0KGtleSkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0J2RlbGV0ZSc6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0XHRpZiAoJHdtKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJHdlYWtNYXBEZWxldGUoJHdtLCBrZXkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIGlmIChnZXRTaWRlQ2hhbm5lbE1hcCkge1xuXHRcdFx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICRtWydkZWxldGUnXShrZXkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9LFxuXHRcdFx0Z2V0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRcdGlmICgkV2Vha01hcCAmJiBrZXkgJiYgKHR5cGVvZiBrZXkgPT09ICdvYmplY3QnIHx8IHR5cGVvZiBrZXkgPT09ICdmdW5jdGlvbicpKSB7XG5cdFx0XHRcdFx0aWYgKCR3bSkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICR3ZWFrTWFwR2V0KCR3bSwga2V5KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICRtICYmICRtLmdldChrZXkpO1xuXHRcdFx0fSxcblx0XHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRcdGlmICgkd20pIHtcblx0XHRcdFx0XHRcdHJldHVybiAkd2Vha01hcEhhcygkd20sIGtleSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAhISRtICYmICRtLmhhcyhrZXkpO1xuXHRcdFx0fSxcblx0XHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0XHRpZiAoISR3bSkge1xuXHRcdFx0XHRcdFx0JHdtID0gbmV3ICRXZWFrTWFwKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdCR3ZWFrTWFwU2V0KCR3bSwga2V5LCB2YWx1ZSk7XG5cdFx0XHRcdH0gZWxzZSBpZiAoZ2V0U2lkZUNoYW5uZWxNYXApIHtcblx0XHRcdFx0XHRpZiAoISRtKSB7XG5cdFx0XHRcdFx0XHQkbSA9IGdldFNpZGVDaGFubmVsTWFwKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHRcdFx0XHQvKiogQHR5cGUge05vbk51bGxhYmxlPHR5cGVvZiAkbT59ICovICgkbSkuc2V0KGtleSwgdmFsdWUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fTtcblxuXHRcdC8vIEB0cy1leHBlY3QtZXJyb3IgVE9ETzogZmlndXJlIG91dCB3aHkgdGhpcyBpcyBlcnJvcmluZ1xuXHRcdHJldHVybiBjaGFubmVsO1xuXHR9XG5cdDogZ2V0U2lkZUNoYW5uZWxNYXA7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgaW5zcGVjdCA9IHJlcXVpcmUoJ29iamVjdC1pbnNwZWN0Jyk7XG52YXIgZ2V0U2lkZUNoYW5uZWxMaXN0ID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsLWxpc3QnKTtcbnZhciBnZXRTaWRlQ2hhbm5lbE1hcCA9IHJlcXVpcmUoJ3NpZGUtY2hhbm5lbC1tYXAnKTtcbnZhciBnZXRTaWRlQ2hhbm5lbFdlYWtNYXAgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwtd2Vha21hcCcpO1xuXG52YXIgbWFrZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbFdlYWtNYXAgfHwgZ2V0U2lkZUNoYW5uZWxNYXAgfHwgZ2V0U2lkZUNoYW5uZWxMaXN0O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBnZXRTaWRlQ2hhbm5lbCgpIHtcblx0LyoqIEB0eXBlZGVmIHtSZXR1cm5UeXBlPHR5cGVvZiBnZXRTaWRlQ2hhbm5lbD59IENoYW5uZWwgKi9cblxuXHQvKiogQHR5cGUge0NoYW5uZWwgfCB1bmRlZmluZWR9ICovIHZhciAkY2hhbm5lbERhdGE7XG5cblx0LyoqIEB0eXBlIHtDaGFubmVsfSAqL1xuXHR2YXIgY2hhbm5lbCA9IHtcblx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICghY2hhbm5lbC5oYXMoa2V5KSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHQnZGVsZXRlJzogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuICEhJGNoYW5uZWxEYXRhICYmICRjaGFubmVsRGF0YVsnZGVsZXRlJ10oa2V5KTtcblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuICRjaGFubmVsRGF0YSAmJiAkY2hhbm5lbERhdGEuZ2V0KGtleSk7XG5cdFx0fSxcblx0XHRoYXM6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdHJldHVybiAhISRjaGFubmVsRGF0YSAmJiAkY2hhbm5lbERhdGEuaGFzKGtleSk7XG5cdFx0fSxcblx0XHRzZXQ6IGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XG5cdFx0XHRpZiAoISRjaGFubmVsRGF0YSkge1xuXHRcdFx0XHQkY2hhbm5lbERhdGEgPSBtYWtlQ2hhbm5lbCgpO1xuXHRcdFx0fVxuXG5cdFx0XHQkY2hhbm5lbERhdGEuc2V0KGtleSwgdmFsdWUpO1xuXHRcdH1cblx0fTtcblx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSB0aGlzIGlzIGVycm9yaW5nXG5cdHJldHVybiBjaGFubmVsO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciByZXBsYWNlID0gU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlO1xudmFyIHBlcmNlbnRUd2VudGllcyA9IC8lMjAvZztcblxudmFyIEZvcm1hdCA9IHtcbiAgICBSRkMxNzM4OiAnUkZDMTczOCcsXG4gICAgUkZDMzk4NjogJ1JGQzM5ODYnXG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICAnZGVmYXVsdCc6IEZvcm1hdC5SRkMzOTg2LFxuICAgIGZvcm1hdHRlcnM6IHtcbiAgICAgICAgUkZDMTczODogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVwbGFjZS5jYWxsKHZhbHVlLCBwZXJjZW50VHdlbnRpZXMsICcrJyk7XG4gICAgICAgIH0sXG4gICAgICAgIFJGQzM5ODY6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgcmV0dXJuIFN0cmluZyh2YWx1ZSk7XG4gICAgICAgIH1cbiAgICB9LFxuICAgIFJGQzE3Mzg6IEZvcm1hdC5SRkMxNzM4LFxuICAgIFJGQzM5ODY6IEZvcm1hdC5SRkMzOTg2XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG5cbnZhciBoZXhUYWJsZSA9IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGFycmF5ID0gW107XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCAyNTY7ICsraSkge1xuICAgICAgICBhcnJheS5wdXNoKCclJyArICgoaSA8IDE2ID8gJzAnIDogJycpICsgaS50b1N0cmluZygxNikpLnRvVXBwZXJDYXNlKCkpO1xuICAgIH1cblxuICAgIHJldHVybiBhcnJheTtcbn0oKSk7XG5cbnZhciBjb21wYWN0UXVldWUgPSBmdW5jdGlvbiBjb21wYWN0UXVldWUocXVldWUpIHtcbiAgICB3aGlsZSAocXVldWUubGVuZ3RoID4gMSkge1xuICAgICAgICB2YXIgaXRlbSA9IHF1ZXVlLnBvcCgpO1xuICAgICAgICB2YXIgb2JqID0gaXRlbS5vYmpbaXRlbS5wcm9wXTtcblxuICAgICAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgICAgICB2YXIgY29tcGFjdGVkID0gW107XG5cbiAgICAgICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgb2JqLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBvYmpbal0gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbXBhY3RlZC5wdXNoKG9ialtqXSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpdGVtLm9ialtpdGVtLnByb3BdID0gY29tcGFjdGVkO1xuICAgICAgICB9XG4gICAgfVxufTtcblxudmFyIGFycmF5VG9PYmplY3QgPSBmdW5jdGlvbiBhcnJheVRvT2JqZWN0KHNvdXJjZSwgb3B0aW9ucykge1xuICAgIHZhciBvYmogPSBvcHRpb25zICYmIG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc291cmNlLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIGlmICh0eXBlb2Ygc291cmNlW2ldICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgb2JqW2ldID0gc291cmNlW2ldO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIG9iajtcbn07XG5cbnZhciBtZXJnZSA9IGZ1bmN0aW9uIG1lcmdlKHRhcmdldCwgc291cmNlLCBvcHRpb25zKSB7XG4gICAgLyogZXNsaW50IG5vLXBhcmFtLXJlYXNzaWduOiAwICovXG4gICAgaWYgKCFzb3VyY2UpIHtcbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIHNvdXJjZSAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgaWYgKGlzQXJyYXkodGFyZ2V0KSkge1xuICAgICAgICAgICAgdGFyZ2V0LnB1c2goc291cmNlKTtcbiAgICAgICAgfSBlbHNlIGlmICh0YXJnZXQgJiYgdHlwZW9mIHRhcmdldCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIGlmICgob3B0aW9ucyAmJiAob3B0aW9ucy5wbGFpbk9iamVjdHMgfHwgb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpKSB8fCAhaGFzLmNhbGwoT2JqZWN0LnByb3RvdHlwZSwgc291cmNlKSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFtzb3VyY2VdID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBbdGFyZ2V0LCBzb3VyY2VdO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICBpZiAoIXRhcmdldCB8fCB0eXBlb2YgdGFyZ2V0ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gW3RhcmdldF0uY29uY2F0KHNvdXJjZSk7XG4gICAgfVxuXG4gICAgdmFyIG1lcmdlVGFyZ2V0ID0gdGFyZ2V0O1xuICAgIGlmIChpc0FycmF5KHRhcmdldCkgJiYgIWlzQXJyYXkoc291cmNlKSkge1xuICAgICAgICBtZXJnZVRhcmdldCA9IGFycmF5VG9PYmplY3QodGFyZ2V0LCBvcHRpb25zKTtcbiAgICB9XG5cbiAgICBpZiAoaXNBcnJheSh0YXJnZXQpICYmIGlzQXJyYXkoc291cmNlKSkge1xuICAgICAgICBzb3VyY2UuZm9yRWFjaChmdW5jdGlvbiAoaXRlbSwgaSkge1xuICAgICAgICAgICAgaWYgKGhhcy5jYWxsKHRhcmdldCwgaSkpIHtcbiAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0SXRlbSA9IHRhcmdldFtpXTtcbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0SXRlbSAmJiB0eXBlb2YgdGFyZ2V0SXRlbSA9PT0gJ29iamVjdCcgJiYgaXRlbSAmJiB0eXBlb2YgaXRlbSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0W2ldID0gbWVyZ2UodGFyZ2V0SXRlbSwgaXRlbSwgb3B0aW9ucyk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0LnB1c2goaXRlbSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRbaV0gPSBpdGVtO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICByZXR1cm4gT2JqZWN0LmtleXMoc291cmNlKS5yZWR1Y2UoZnVuY3Rpb24gKGFjYywga2V5KSB7XG4gICAgICAgIHZhciB2YWx1ZSA9IHNvdXJjZVtrZXldO1xuXG4gICAgICAgIGlmIChoYXMuY2FsbChhY2MsIGtleSkpIHtcbiAgICAgICAgICAgIGFjY1trZXldID0gbWVyZ2UoYWNjW2tleV0sIHZhbHVlLCBvcHRpb25zKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFjY1trZXldID0gdmFsdWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCBtZXJnZVRhcmdldCk7XG59O1xuXG52YXIgYXNzaWduID0gZnVuY3Rpb24gYXNzaWduU2luZ2xlU291cmNlKHRhcmdldCwgc291cmNlKSB7XG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKHNvdXJjZSkucmVkdWNlKGZ1bmN0aW9uIChhY2MsIGtleSkge1xuICAgICAgICBhY2Nba2V5XSA9IHNvdXJjZVtrZXldO1xuICAgICAgICByZXR1cm4gYWNjO1xuICAgIH0sIHRhcmdldCk7XG59O1xuXG52YXIgZGVjb2RlID0gZnVuY3Rpb24gKHN0ciwgZGVjb2RlciwgY2hhcnNldCkge1xuICAgIHZhciBzdHJXaXRob3V0UGx1cyA9IHN0ci5yZXBsYWNlKC9cXCsvZywgJyAnKTtcbiAgICBpZiAoY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIC8vIHVuZXNjYXBlIG5ldmVyIHRocm93cywgbm8gdHJ5Li4uY2F0Y2ggbmVlZGVkOlxuICAgICAgICByZXR1cm4gc3RyV2l0aG91dFBsdXMucmVwbGFjZSgvJVswLTlhLWZdezJ9L2dpLCB1bmVzY2FwZSk7XG4gICAgfVxuICAgIC8vIHV0Zi04XG4gICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGRlY29kZVVSSUNvbXBvbmVudChzdHJXaXRob3V0UGx1cyk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICByZXR1cm4gc3RyV2l0aG91dFBsdXM7XG4gICAgfVxufTtcblxudmFyIGVuY29kZSA9IGZ1bmN0aW9uIGVuY29kZShzdHIsIGRlZmF1bHRFbmNvZGVyLCBjaGFyc2V0LCBraW5kLCBmb3JtYXQpIHtcbiAgICAvLyBUaGlzIGNvZGUgd2FzIG9yaWdpbmFsbHkgd3JpdHRlbiBieSBCcmlhbiBXaGl0ZSAobXNjZGV4KSBmb3IgdGhlIGlvLmpzIGNvcmUgcXVlcnlzdHJpbmcgbGlicmFyeS5cbiAgICAvLyBJdCBoYXMgYmVlbiBhZGFwdGVkIGhlcmUgZm9yIHN0cmljdGVyIGFkaGVyZW5jZSB0byBSRkMgMzk4NlxuICAgIGlmIChzdHIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHJldHVybiBzdHI7XG4gICAgfVxuXG4gICAgdmFyIHN0cmluZyA9IHN0cjtcbiAgICBpZiAodHlwZW9mIHN0ciA9PT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgc3RyaW5nID0gU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN0cik7XG4gICAgfSBlbHNlIGlmICh0eXBlb2Ygc3RyICE9PSAnc3RyaW5nJykge1xuICAgICAgICBzdHJpbmcgPSBTdHJpbmcoc3RyKTtcbiAgICB9XG5cbiAgICBpZiAoY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHJldHVybiBlc2NhcGUoc3RyaW5nKS5yZXBsYWNlKC8ldVswLTlhLWZdezR9L2dpLCBmdW5jdGlvbiAoJDApIHtcbiAgICAgICAgICAgIHJldHVybiAnJTI2JTIzJyArIHBhcnNlSW50KCQwLnNsaWNlKDIpLCAxNikgKyAnJTNCJztcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdmFyIG91dCA9ICcnO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc3RyaW5nLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBjID0gc3RyaW5nLmNoYXJDb2RlQXQoaSk7XG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgYyA9PT0gMHgyRCAvLyAtXG4gICAgICAgICAgICB8fCBjID09PSAweDJFIC8vIC5cbiAgICAgICAgICAgIHx8IGMgPT09IDB4NUYgLy8gX1xuICAgICAgICAgICAgfHwgYyA9PT0gMHg3RSAvLyB+XG4gICAgICAgICAgICB8fCAoYyA+PSAweDMwICYmIGMgPD0gMHgzOSkgLy8gMC05XG4gICAgICAgICAgICB8fCAoYyA+PSAweDQxICYmIGMgPD0gMHg1QSkgLy8gYS16XG4gICAgICAgICAgICB8fCAoYyA+PSAweDYxICYmIGMgPD0gMHg3QSkgLy8gQS1aXG4gICAgICAgICAgICB8fCAoZm9ybWF0ID09PSBmb3JtYXRzLlJGQzE3MzggJiYgKGMgPT09IDB4MjggfHwgYyA9PT0gMHgyOSkpIC8vICggKVxuICAgICAgICApIHtcbiAgICAgICAgICAgIG91dCArPSBzdHJpbmcuY2hhckF0KGkpO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYyA8IDB4ODApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIGhleFRhYmxlW2NdO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYyA8IDB4ODAwKSB7XG4gICAgICAgICAgICBvdXQgPSBvdXQgKyAoaGV4VGFibGVbMHhDMCB8IChjID4+IDYpXSArIGhleFRhYmxlWzB4ODAgfCAoYyAmIDB4M0YpXSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHhEODAwIHx8IGMgPj0gMHhFMDAwKSB7XG4gICAgICAgICAgICBvdXQgPSBvdXQgKyAoaGV4VGFibGVbMHhFMCB8IChjID4+IDEyKV0gKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDYpICYgMHgzRildICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildKTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaSArPSAxO1xuICAgICAgICBjID0gMHgxMDAwMCArICgoKGMgJiAweDNGRikgPDwgMTApIHwgKHN0cmluZy5jaGFyQ29kZUF0KGkpICYgMHgzRkYpKTtcbiAgICAgICAgLyogZXNsaW50IG9wZXJhdG9yLWxpbmVicmVhazogWzIsIFwiYmVmb3JlXCJdICovXG4gICAgICAgIG91dCArPSBoZXhUYWJsZVsweEYwIHwgKGMgPj4gMTgpXVxuICAgICAgICAgICAgKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDEyKSAmIDB4M0YpXVxuICAgICAgICAgICAgKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDYpICYgMHgzRildXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoYyAmIDB4M0YpXTtcbiAgICB9XG5cbiAgICByZXR1cm4gb3V0O1xufTtcblxudmFyIGNvbXBhY3QgPSBmdW5jdGlvbiBjb21wYWN0KHZhbHVlKSB7XG4gICAgdmFyIHF1ZXVlID0gW3sgb2JqOiB7IG86IHZhbHVlIH0sIHByb3A6ICdvJyB9XTtcbiAgICB2YXIgcmVmcyA9IFtdO1xuXG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBxdWV1ZS5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIgaXRlbSA9IHF1ZXVlW2ldO1xuICAgICAgICB2YXIgb2JqID0gaXRlbS5vYmpbaXRlbS5wcm9wXTtcblxuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwga2V5cy5sZW5ndGg7ICsraikge1xuICAgICAgICAgICAgdmFyIGtleSA9IGtleXNbal07XG4gICAgICAgICAgICB2YXIgdmFsID0gb2JqW2tleV07XG4gICAgICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ29iamVjdCcgJiYgdmFsICE9PSBudWxsICYmIHJlZnMuaW5kZXhPZih2YWwpID09PSAtMSkge1xuICAgICAgICAgICAgICAgIHF1ZXVlLnB1c2goeyBvYmo6IG9iaiwgcHJvcDoga2V5IH0pO1xuICAgICAgICAgICAgICAgIHJlZnMucHVzaCh2YWwpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgY29tcGFjdFF1ZXVlKHF1ZXVlKTtcblxuICAgIHJldHVybiB2YWx1ZTtcbn07XG5cbnZhciBpc1JlZ0V4cCA9IGZ1bmN0aW9uIGlzUmVnRXhwKG9iaikge1xuICAgIHJldHVybiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwob2JqKSA9PT0gJ1tvYmplY3QgUmVnRXhwXSc7XG59O1xuXG52YXIgaXNCdWZmZXIgPSBmdW5jdGlvbiBpc0J1ZmZlcihvYmopIHtcbiAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcmV0dXJuICEhKG9iai5jb25zdHJ1Y3RvciAmJiBvYmouY29uc3RydWN0b3IuaXNCdWZmZXIgJiYgb2JqLmNvbnN0cnVjdG9yLmlzQnVmZmVyKG9iaikpO1xufTtcblxudmFyIGNvbWJpbmUgPSBmdW5jdGlvbiBjb21iaW5lKGEsIGIpIHtcbiAgICByZXR1cm4gW10uY29uY2F0KGEsIGIpO1xufTtcblxudmFyIG1heWJlTWFwID0gZnVuY3Rpb24gbWF5YmVNYXAodmFsLCBmbikge1xuICAgIGlmIChpc0FycmF5KHZhbCkpIHtcbiAgICAgICAgdmFyIG1hcHBlZCA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHZhbC5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICAgICAgbWFwcGVkLnB1c2goZm4odmFsW2ldKSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG1hcHBlZDtcbiAgICB9XG4gICAgcmV0dXJuIGZuKHZhbCk7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICBhcnJheVRvT2JqZWN0OiBhcnJheVRvT2JqZWN0LFxuICAgIGFzc2lnbjogYXNzaWduLFxuICAgIGNvbWJpbmU6IGNvbWJpbmUsXG4gICAgY29tcGFjdDogY29tcGFjdCxcbiAgICBkZWNvZGU6IGRlY29kZSxcbiAgICBlbmNvZGU6IGVuY29kZSxcbiAgICBpc0J1ZmZlcjogaXNCdWZmZXIsXG4gICAgaXNSZWdFeHA6IGlzUmVnRXhwLFxuICAgIG1heWJlTWFwOiBtYXliZU1hcCxcbiAgICBtZXJnZTogbWVyZ2Vcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgZ2V0U2lkZUNoYW5uZWwgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwnKTtcbnZhciB1dGlscyA9IHJlcXVpcmUoJy4vdXRpbHMnKTtcbnZhciBmb3JtYXRzID0gcmVxdWlyZSgnLi9mb3JtYXRzJyk7XG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcblxudmFyIGFycmF5UHJlZml4R2VuZXJhdG9ycyA9IHtcbiAgICBicmFja2V0czogZnVuY3Rpb24gYnJhY2tldHMocHJlZml4KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXggKyAnW10nO1xuICAgIH0sXG4gICAgY29tbWE6ICdjb21tYScsXG4gICAgaW5kaWNlczogZnVuY3Rpb24gaW5kaWNlcyhwcmVmaXgsIGtleSkge1xuICAgICAgICByZXR1cm4gcHJlZml4ICsgJ1snICsga2V5ICsgJ10nO1xuICAgIH0sXG4gICAgcmVwZWF0OiBmdW5jdGlvbiByZXBlYXQocHJlZml4KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXg7XG4gICAgfVxufTtcblxudmFyIGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xudmFyIHB1c2ggPSBBcnJheS5wcm90b3R5cGUucHVzaDtcbnZhciBwdXNoVG9BcnJheSA9IGZ1bmN0aW9uIChhcnIsIHZhbHVlT3JBcnJheSkge1xuICAgIHB1c2guYXBwbHkoYXJyLCBpc0FycmF5KHZhbHVlT3JBcnJheSkgPyB2YWx1ZU9yQXJyYXkgOiBbdmFsdWVPckFycmF5XSk7XG59O1xuXG52YXIgdG9JU08gPSBEYXRlLnByb3RvdHlwZS50b0lTT1N0cmluZztcblxudmFyIGRlZmF1bHRGb3JtYXQgPSBmb3JtYXRzWydkZWZhdWx0J107XG52YXIgZGVmYXVsdHMgPSB7XG4gICAgYWRkUXVlcnlQcmVmaXg6IGZhbHNlLFxuICAgIGFsbG93RG90czogZmFsc2UsXG4gICAgY2hhcnNldDogJ3V0Zi04JyxcbiAgICBjaGFyc2V0U2VudGluZWw6IGZhbHNlLFxuICAgIGRlbGltaXRlcjogJyYnLFxuICAgIGVuY29kZTogdHJ1ZSxcbiAgICBlbmNvZGVyOiB1dGlscy5lbmNvZGUsXG4gICAgZW5jb2RlVmFsdWVzT25seTogZmFsc2UsXG4gICAgZm9ybWF0OiBkZWZhdWx0Rm9ybWF0LFxuICAgIGZvcm1hdHRlcjogZm9ybWF0cy5mb3JtYXR0ZXJzW2RlZmF1bHRGb3JtYXRdLFxuICAgIC8vIGRlcHJlY2F0ZWRcbiAgICBpbmRpY2VzOiBmYWxzZSxcbiAgICBzZXJpYWxpemVEYXRlOiBmdW5jdGlvbiBzZXJpYWxpemVEYXRlKGRhdGUpIHtcbiAgICAgICAgcmV0dXJuIHRvSVNPLmNhbGwoZGF0ZSk7XG4gICAgfSxcbiAgICBza2lwTnVsbHM6IGZhbHNlLFxuICAgIHN0cmljdE51bGxIYW5kbGluZzogZmFsc2Vcbn07XG5cbnZhciBpc05vbk51bGxpc2hQcmltaXRpdmUgPSBmdW5jdGlvbiBpc05vbk51bGxpc2hQcmltaXRpdmUodikge1xuICAgIHJldHVybiB0eXBlb2YgdiA9PT0gJ3N0cmluZydcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdudW1iZXInXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnYm9vbGVhbidcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdzeW1ib2wnXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnYmlnaW50Jztcbn07XG5cbnZhciBzZW50aW5lbCA9IHt9O1xuXG52YXIgc3RyaW5naWZ5ID0gZnVuY3Rpb24gc3RyaW5naWZ5KFxuICAgIG9iamVjdCxcbiAgICBwcmVmaXgsXG4gICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICBjb21tYVJvdW5kVHJpcCxcbiAgICBzdHJpY3ROdWxsSGFuZGxpbmcsXG4gICAgc2tpcE51bGxzLFxuICAgIGVuY29kZXIsXG4gICAgZmlsdGVyLFxuICAgIHNvcnQsXG4gICAgYWxsb3dEb3RzLFxuICAgIHNlcmlhbGl6ZURhdGUsXG4gICAgZm9ybWF0LFxuICAgIGZvcm1hdHRlcixcbiAgICBlbmNvZGVWYWx1ZXNPbmx5LFxuICAgIGNoYXJzZXQsXG4gICAgc2lkZUNoYW5uZWxcbikge1xuICAgIHZhciBvYmogPSBvYmplY3Q7XG5cbiAgICB2YXIgdG1wU2MgPSBzaWRlQ2hhbm5lbDtcbiAgICB2YXIgc3RlcCA9IDA7XG4gICAgdmFyIGZpbmRGbGFnID0gZmFsc2U7XG4gICAgd2hpbGUgKCh0bXBTYyA9IHRtcFNjLmdldChzZW50aW5lbCkpICE9PSB2b2lkIHVuZGVmaW5lZCAmJiAhZmluZEZsYWcpIHtcbiAgICAgICAgLy8gV2hlcmUgb2JqZWN0IGxhc3QgYXBwZWFyZWQgaW4gdGhlIHJlZiB0cmVlXG4gICAgICAgIHZhciBwb3MgPSB0bXBTYy5nZXQob2JqZWN0KTtcbiAgICAgICAgc3RlcCArPSAxO1xuICAgICAgICBpZiAodHlwZW9mIHBvcyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIGlmIChwb3MgPT09IHN0ZXApIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgUmFuZ2VFcnJvcignQ3ljbGljIG9iamVjdCB2YWx1ZScpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBmaW5kRmxhZyA9IHRydWU7IC8vIEJyZWFrIHdoaWxlXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHR5cGVvZiB0bXBTYy5nZXQoc2VudGluZWwpID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgc3RlcCA9IDA7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIGZpbHRlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBvYmogPSBmaWx0ZXIocHJlZml4LCBvYmopO1xuICAgIH0gZWxzZSBpZiAob2JqIGluc3RhbmNlb2YgRGF0ZSkge1xuICAgICAgICBvYmogPSBzZXJpYWxpemVEYXRlKG9iaik7XG4gICAgfSBlbHNlIGlmIChnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIGlzQXJyYXkob2JqKSkge1xuICAgICAgICBvYmogPSB1dGlscy5tYXliZU1hcChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgaWYgKHZhbHVlIGluc3RhbmNlb2YgRGF0ZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzZXJpYWxpemVEYXRlKHZhbHVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKG9iaiA9PT0gbnVsbCkge1xuICAgICAgICBpZiAoc3RyaWN0TnVsbEhhbmRsaW5nKSB7XG4gICAgICAgICAgICByZXR1cm4gZW5jb2RlciAmJiAhZW5jb2RlVmFsdWVzT25seSA/IGVuY29kZXIocHJlZml4LCBkZWZhdWx0cy5lbmNvZGVyLCBjaGFyc2V0LCAna2V5JywgZm9ybWF0KSA6IHByZWZpeDtcbiAgICAgICAgfVxuXG4gICAgICAgIG9iaiA9ICcnO1xuICAgIH1cblxuICAgIGlmIChpc05vbk51bGxpc2hQcmltaXRpdmUob2JqKSB8fCB1dGlscy5pc0J1ZmZlcihvYmopKSB7XG4gICAgICAgIGlmIChlbmNvZGVyKSB7XG4gICAgICAgICAgICB2YXIga2V5VmFsdWUgPSBlbmNvZGVWYWx1ZXNPbmx5ID8gcHJlZml4IDogZW5jb2RlcihwcmVmaXgsIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICdrZXknLCBmb3JtYXQpO1xuICAgICAgICAgICAgcmV0dXJuIFtmb3JtYXR0ZXIoa2V5VmFsdWUpICsgJz0nICsgZm9ybWF0dGVyKGVuY29kZXIob2JqLCBkZWZhdWx0cy5lbmNvZGVyLCBjaGFyc2V0LCAndmFsdWUnLCBmb3JtYXQpKV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIFtmb3JtYXR0ZXIocHJlZml4KSArICc9JyArIGZvcm1hdHRlcihTdHJpbmcob2JqKSldO1xuICAgIH1cblxuICAgIHZhciB2YWx1ZXMgPSBbXTtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gdmFsdWVzO1xuICAgIH1cblxuICAgIHZhciBvYmpLZXlzO1xuICAgIGlmIChnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIGlzQXJyYXkob2JqKSkge1xuICAgICAgICAvLyB3ZSBuZWVkIHRvIGpvaW4gZWxlbWVudHMgaW5cbiAgICAgICAgaWYgKGVuY29kZVZhbHVlc09ubHkgJiYgZW5jb2Rlcikge1xuICAgICAgICAgICAgb2JqID0gdXRpbHMubWF5YmVNYXAob2JqLCBlbmNvZGVyKTtcbiAgICAgICAgfVxuICAgICAgICBvYmpLZXlzID0gW3sgdmFsdWU6IG9iai5sZW5ndGggPiAwID8gb2JqLmpvaW4oJywnKSB8fCBudWxsIDogdm9pZCB1bmRlZmluZWQgfV07XG4gICAgfSBlbHNlIGlmIChpc0FycmF5KGZpbHRlcikpIHtcbiAgICAgICAgb2JqS2V5cyA9IGZpbHRlcjtcbiAgICB9IGVsc2Uge1xuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgICAgIG9iaktleXMgPSBzb3J0ID8ga2V5cy5zb3J0KHNvcnQpIDoga2V5cztcbiAgICB9XG5cbiAgICB2YXIgYWRqdXN0ZWRQcmVmaXggPSBjb21tYVJvdW5kVHJpcCAmJiBpc0FycmF5KG9iaikgJiYgb2JqLmxlbmd0aCA9PT0gMSA/IHByZWZpeCArICdbXScgOiBwcmVmaXg7XG5cbiAgICBmb3IgKHZhciBqID0gMDsgaiA8IG9iaktleXMubGVuZ3RoOyArK2opIHtcbiAgICAgICAgdmFyIGtleSA9IG9iaktleXNbal07XG4gICAgICAgIHZhciB2YWx1ZSA9IHR5cGVvZiBrZXkgPT09ICdvYmplY3QnICYmIHR5cGVvZiBrZXkudmFsdWUgIT09ICd1bmRlZmluZWQnID8ga2V5LnZhbHVlIDogb2JqW2tleV07XG5cbiAgICAgICAgaWYgKHNraXBOdWxscyAmJiB2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIga2V5UHJlZml4ID0gaXNBcnJheShvYmopXG4gICAgICAgICAgICA/IHR5cGVvZiBnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnZnVuY3Rpb24nID8gZ2VuZXJhdGVBcnJheVByZWZpeChhZGp1c3RlZFByZWZpeCwga2V5KSA6IGFkanVzdGVkUHJlZml4XG4gICAgICAgICAgICA6IGFkanVzdGVkUHJlZml4ICsgKGFsbG93RG90cyA/ICcuJyArIGtleSA6ICdbJyArIGtleSArICddJyk7XG5cbiAgICAgICAgc2lkZUNoYW5uZWwuc2V0KG9iamVjdCwgc3RlcCk7XG4gICAgICAgIHZhciB2YWx1ZVNpZGVDaGFubmVsID0gZ2V0U2lkZUNoYW5uZWwoKTtcbiAgICAgICAgdmFsdWVTaWRlQ2hhbm5lbC5zZXQoc2VudGluZWwsIHNpZGVDaGFubmVsKTtcbiAgICAgICAgcHVzaFRvQXJyYXkodmFsdWVzLCBzdHJpbmdpZnkoXG4gICAgICAgICAgICB2YWx1ZSxcbiAgICAgICAgICAgIGtleVByZWZpeCxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXgsXG4gICAgICAgICAgICBjb21tYVJvdW5kVHJpcCxcbiAgICAgICAgICAgIHN0cmljdE51bGxIYW5kbGluZyxcbiAgICAgICAgICAgIHNraXBOdWxscyxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgZW5jb2RlVmFsdWVzT25seSAmJiBpc0FycmF5KG9iaikgPyBudWxsIDogZW5jb2RlcixcbiAgICAgICAgICAgIGZpbHRlcixcbiAgICAgICAgICAgIHNvcnQsXG4gICAgICAgICAgICBhbGxvd0RvdHMsXG4gICAgICAgICAgICBzZXJpYWxpemVEYXRlLFxuICAgICAgICAgICAgZm9ybWF0LFxuICAgICAgICAgICAgZm9ybWF0dGVyLFxuICAgICAgICAgICAgZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgICAgIGNoYXJzZXQsXG4gICAgICAgICAgICB2YWx1ZVNpZGVDaGFubmVsXG4gICAgICAgICkpO1xuICAgIH1cblxuICAgIHJldHVybiB2YWx1ZXM7XG59O1xuXG52YXIgbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyA9IGZ1bmN0aW9uIG5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMob3B0cykge1xuICAgIGlmICghb3B0cykge1xuICAgICAgICByZXR1cm4gZGVmYXVsdHM7XG4gICAgfVxuXG4gICAgaWYgKG9wdHMuZW5jb2RlciAhPT0gbnVsbCAmJiB0eXBlb2Ygb3B0cy5lbmNvZGVyICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2Ygb3B0cy5lbmNvZGVyICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0VuY29kZXIgaGFzIHRvIGJlIGEgZnVuY3Rpb24uJyk7XG4gICAgfVxuXG4gICAgdmFyIGNoYXJzZXQgPSBvcHRzLmNoYXJzZXQgfHwgZGVmYXVsdHMuY2hhcnNldDtcbiAgICBpZiAodHlwZW9mIG9wdHMuY2hhcnNldCAhPT0gJ3VuZGVmaW5lZCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAndXRmLTgnICYmIG9wdHMuY2hhcnNldCAhPT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBjaGFyc2V0IG9wdGlvbiBtdXN0IGJlIGVpdGhlciB1dGYtOCwgaXNvLTg4NTktMSwgb3IgdW5kZWZpbmVkJyk7XG4gICAgfVxuXG4gICAgdmFyIGZvcm1hdCA9IGZvcm1hdHNbJ2RlZmF1bHQnXTtcbiAgICBpZiAodHlwZW9mIG9wdHMuZm9ybWF0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBpZiAoIWhhcy5jYWxsKGZvcm1hdHMuZm9ybWF0dGVycywgb3B0cy5mb3JtYXQpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdVbmtub3duIGZvcm1hdCBvcHRpb24gcHJvdmlkZWQuJyk7XG4gICAgICAgIH1cbiAgICAgICAgZm9ybWF0ID0gb3B0cy5mb3JtYXQ7XG4gICAgfVxuICAgIHZhciBmb3JtYXR0ZXIgPSBmb3JtYXRzLmZvcm1hdHRlcnNbZm9ybWF0XTtcblxuICAgIHZhciBmaWx0ZXIgPSBkZWZhdWx0cy5maWx0ZXI7XG4gICAgaWYgKHR5cGVvZiBvcHRzLmZpbHRlciA9PT0gJ2Z1bmN0aW9uJyB8fCBpc0FycmF5KG9wdHMuZmlsdGVyKSkge1xuICAgICAgICBmaWx0ZXIgPSBvcHRzLmZpbHRlcjtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBhZGRRdWVyeVByZWZpeDogdHlwZW9mIG9wdHMuYWRkUXVlcnlQcmVmaXggPT09ICdib29sZWFuJyA/IG9wdHMuYWRkUXVlcnlQcmVmaXggOiBkZWZhdWx0cy5hZGRRdWVyeVByZWZpeCxcbiAgICAgICAgYWxsb3dEb3RzOiB0eXBlb2Ygb3B0cy5hbGxvd0RvdHMgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuYWxsb3dEb3RzIDogISFvcHRzLmFsbG93RG90cyxcbiAgICAgICAgY2hhcnNldDogY2hhcnNldCxcbiAgICAgICAgY2hhcnNldFNlbnRpbmVsOiB0eXBlb2Ygb3B0cy5jaGFyc2V0U2VudGluZWwgPT09ICdib29sZWFuJyA/IG9wdHMuY2hhcnNldFNlbnRpbmVsIDogZGVmYXVsdHMuY2hhcnNldFNlbnRpbmVsLFxuICAgICAgICBkZWxpbWl0ZXI6IHR5cGVvZiBvcHRzLmRlbGltaXRlciA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5kZWxpbWl0ZXIgOiBvcHRzLmRlbGltaXRlcixcbiAgICAgICAgZW5jb2RlOiB0eXBlb2Ygb3B0cy5lbmNvZGUgPT09ICdib29sZWFuJyA/IG9wdHMuZW5jb2RlIDogZGVmYXVsdHMuZW5jb2RlLFxuICAgICAgICBlbmNvZGVyOiB0eXBlb2Ygb3B0cy5lbmNvZGVyID09PSAnZnVuY3Rpb24nID8gb3B0cy5lbmNvZGVyIDogZGVmYXVsdHMuZW5jb2RlcixcbiAgICAgICAgZW5jb2RlVmFsdWVzT25seTogdHlwZW9mIG9wdHMuZW5jb2RlVmFsdWVzT25seSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5lbmNvZGVWYWx1ZXNPbmx5IDogZGVmYXVsdHMuZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgZmlsdGVyOiBmaWx0ZXIsXG4gICAgICAgIGZvcm1hdDogZm9ybWF0LFxuICAgICAgICBmb3JtYXR0ZXI6IGZvcm1hdHRlcixcbiAgICAgICAgc2VyaWFsaXplRGF0ZTogdHlwZW9mIG9wdHMuc2VyaWFsaXplRGF0ZSA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuc2VyaWFsaXplRGF0ZSA6IGRlZmF1bHRzLnNlcmlhbGl6ZURhdGUsXG4gICAgICAgIHNraXBOdWxsczogdHlwZW9mIG9wdHMuc2tpcE51bGxzID09PSAnYm9vbGVhbicgPyBvcHRzLnNraXBOdWxscyA6IGRlZmF1bHRzLnNraXBOdWxscyxcbiAgICAgICAgc29ydDogdHlwZW9mIG9wdHMuc29ydCA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuc29ydCA6IG51bGwsXG4gICAgICAgIHN0cmljdE51bGxIYW5kbGluZzogdHlwZW9mIG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nID09PSAnYm9vbGVhbicgPyBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA6IGRlZmF1bHRzLnN0cmljdE51bGxIYW5kbGluZ1xuICAgIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChvYmplY3QsIG9wdHMpIHtcbiAgICB2YXIgb2JqID0gb2JqZWN0O1xuICAgIHZhciBvcHRpb25zID0gbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyhvcHRzKTtcblxuICAgIHZhciBvYmpLZXlzO1xuICAgIHZhciBmaWx0ZXI7XG5cbiAgICBpZiAodHlwZW9mIG9wdGlvbnMuZmlsdGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdGlvbnMuZmlsdGVyO1xuICAgICAgICBvYmogPSBmaWx0ZXIoJycsIG9iaik7XG4gICAgfSBlbHNlIGlmIChpc0FycmF5KG9wdGlvbnMuZmlsdGVyKSkge1xuICAgICAgICBmaWx0ZXIgPSBvcHRpb25zLmZpbHRlcjtcbiAgICAgICAgb2JqS2V5cyA9IGZpbHRlcjtcbiAgICB9XG5cbiAgICB2YXIga2V5cyA9IFtdO1xuXG4gICAgaWYgKHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8IG9iaiA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuXG4gICAgdmFyIGFycmF5Rm9ybWF0O1xuICAgIGlmIChvcHRzICYmIG9wdHMuYXJyYXlGb3JtYXQgaW4gYXJyYXlQcmVmaXhHZW5lcmF0b3JzKSB7XG4gICAgICAgIGFycmF5Rm9ybWF0ID0gb3B0cy5hcnJheUZvcm1hdDtcbiAgICB9IGVsc2UgaWYgKG9wdHMgJiYgJ2luZGljZXMnIGluIG9wdHMpIHtcbiAgICAgICAgYXJyYXlGb3JtYXQgPSBvcHRzLmluZGljZXMgPyAnaW5kaWNlcycgOiAncmVwZWF0JztcbiAgICB9IGVsc2Uge1xuICAgICAgICBhcnJheUZvcm1hdCA9ICdpbmRpY2VzJztcbiAgICB9XG5cbiAgICB2YXIgZ2VuZXJhdGVBcnJheVByZWZpeCA9IGFycmF5UHJlZml4R2VuZXJhdG9yc1thcnJheUZvcm1hdF07XG4gICAgaWYgKG9wdHMgJiYgJ2NvbW1hUm91bmRUcmlwJyBpbiBvcHRzICYmIHR5cGVvZiBvcHRzLmNvbW1hUm91bmRUcmlwICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignYGNvbW1hUm91bmRUcmlwYCBtdXN0IGJlIGEgYm9vbGVhbiwgb3IgYWJzZW50Jyk7XG4gICAgfVxuICAgIHZhciBjb21tYVJvdW5kVHJpcCA9IGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgb3B0cyAmJiBvcHRzLmNvbW1hUm91bmRUcmlwO1xuXG4gICAgaWYgKCFvYmpLZXlzKSB7XG4gICAgICAgIG9iaktleXMgPSBPYmplY3Qua2V5cyhvYmopO1xuICAgIH1cblxuICAgIGlmIChvcHRpb25zLnNvcnQpIHtcbiAgICAgICAgb2JqS2V5cy5zb3J0KG9wdGlvbnMuc29ydCk7XG4gICAgfVxuXG4gICAgdmFyIHNpZGVDaGFubmVsID0gZ2V0U2lkZUNoYW5uZWwoKTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IG9iaktleXMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGtleSA9IG9iaktleXNbaV07XG5cbiAgICAgICAgaWYgKG9wdGlvbnMuc2tpcE51bGxzICYmIG9ialtrZXldID09PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBwdXNoVG9BcnJheShrZXlzLCBzdHJpbmdpZnkoXG4gICAgICAgICAgICBvYmpba2V5XSxcbiAgICAgICAgICAgIGtleSxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXgsXG4gICAgICAgICAgICBjb21tYVJvdW5kVHJpcCxcbiAgICAgICAgICAgIG9wdGlvbnMuc3RyaWN0TnVsbEhhbmRsaW5nLFxuICAgICAgICAgICAgb3B0aW9ucy5za2lwTnVsbHMsXG4gICAgICAgICAgICBvcHRpb25zLmVuY29kZSA/IG9wdGlvbnMuZW5jb2RlciA6IG51bGwsXG4gICAgICAgICAgICBvcHRpb25zLmZpbHRlcixcbiAgICAgICAgICAgIG9wdGlvbnMuc29ydCxcbiAgICAgICAgICAgIG9wdGlvbnMuYWxsb3dEb3RzLFxuICAgICAgICAgICAgb3B0aW9ucy5zZXJpYWxpemVEYXRlLFxuICAgICAgICAgICAgb3B0aW9ucy5mb3JtYXQsXG4gICAgICAgICAgICBvcHRpb25zLmZvcm1hdHRlcixcbiAgICAgICAgICAgIG9wdGlvbnMuZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgICAgIG9wdGlvbnMuY2hhcnNldCxcbiAgICAgICAgICAgIHNpZGVDaGFubmVsXG4gICAgICAgICkpO1xuICAgIH1cblxuICAgIHZhciBqb2luZWQgPSBrZXlzLmpvaW4ob3B0aW9ucy5kZWxpbWl0ZXIpO1xuICAgIHZhciBwcmVmaXggPSBvcHRpb25zLmFkZFF1ZXJ5UHJlZml4ID09PSB0cnVlID8gJz8nIDogJyc7XG5cbiAgICBpZiAob3B0aW9ucy5jaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgaWYgKG9wdGlvbnMuY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgICAgICAvLyBlbmNvZGVVUklDb21wb25lbnQoJyYjMTAwMDM7JyksIHRoZSBcIm51bWVyaWMgZW50aXR5XCIgcmVwcmVzZW50YXRpb24gb2YgYSBjaGVja21hcmtcbiAgICAgICAgICAgIHByZWZpeCArPSAndXRmOD0lMjYlMjMxMDAwMyUzQiYnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCdcdTI3MTMnKVxuICAgICAgICAgICAgcHJlZml4ICs9ICd1dGY4PSVFMiU5QyU5MyYnO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGpvaW5lZC5sZW5ndGggPiAwID8gcHJlZml4ICsgam9pbmVkIDogJyc7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHV0aWxzID0gcmVxdWlyZSgnLi91dGlscycpO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBpc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcblxudmFyIGRlZmF1bHRzID0ge1xuICAgIGFsbG93RG90czogZmFsc2UsXG4gICAgYWxsb3dQcm90b3R5cGVzOiBmYWxzZSxcbiAgICBhbGxvd1NwYXJzZTogZmFsc2UsXG4gICAgYXJyYXlMaW1pdDogMjAsXG4gICAgY2hhcnNldDogJ3V0Zi04JyxcbiAgICBjaGFyc2V0U2VudGluZWw6IGZhbHNlLFxuICAgIGNvbW1hOiBmYWxzZSxcbiAgICBkZWNvZGVyOiB1dGlscy5kZWNvZGUsXG4gICAgZGVsaW1pdGVyOiAnJicsXG4gICAgZGVwdGg6IDUsXG4gICAgaWdub3JlUXVlcnlQcmVmaXg6IGZhbHNlLFxuICAgIGludGVycHJldE51bWVyaWNFbnRpdGllczogZmFsc2UsXG4gICAgcGFyYW1ldGVyTGltaXQ6IDEwMDAsXG4gICAgcGFyc2VBcnJheXM6IHRydWUsXG4gICAgcGxhaW5PYmplY3RzOiBmYWxzZSxcbiAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IGZhbHNlXG59O1xuXG52YXIgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzID0gZnVuY3Rpb24gKHN0cikge1xuICAgIHJldHVybiBzdHIucmVwbGFjZSgvJiMoXFxkKyk7L2csIGZ1bmN0aW9uICgkMCwgbnVtYmVyU3RyKSB7XG4gICAgICAgIHJldHVybiBTdHJpbmcuZnJvbUNoYXJDb2RlKHBhcnNlSW50KG51bWJlclN0ciwgMTApKTtcbiAgICB9KTtcbn07XG5cbnZhciBwYXJzZUFycmF5VmFsdWUgPSBmdW5jdGlvbiAodmFsLCBvcHRpb25zKSB7XG4gICAgaWYgKHZhbCAmJiB0eXBlb2YgdmFsID09PSAnc3RyaW5nJyAmJiBvcHRpb25zLmNvbW1hICYmIHZhbC5pbmRleE9mKCcsJykgPiAtMSkge1xuICAgICAgICByZXR1cm4gdmFsLnNwbGl0KCcsJyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHZhbDtcbn07XG5cbi8vIFRoaXMgaXMgd2hhdCBicm93c2VycyB3aWxsIHN1Ym1pdCB3aGVuIHRoZSBcdTI3MTMgY2hhcmFjdGVyIG9jY3VycyBpbiBhblxuLy8gYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkIGJvZHkgYW5kIHRoZSBlbmNvZGluZyBvZiB0aGUgcGFnZSBjb250YWluaW5nXG4vLyB0aGUgZm9ybSBpcyBpc28tODg1OS0xLCBvciB3aGVuIHRoZSBzdWJtaXR0ZWQgZm9ybSBoYXMgYW4gYWNjZXB0LWNoYXJzZXRcbi8vIGF0dHJpYnV0ZSBvZiBpc28tODg1OS0xLiBQcmVzdW1hYmx5IGFsc28gd2l0aCBvdGhlciBjaGFyc2V0cyB0aGF0IGRvIG5vdCBjb250YWluXG4vLyB0aGUgXHUyNzEzIGNoYXJhY3Rlciwgc3VjaCBhcyB1cy1hc2NpaS5cbnZhciBpc29TZW50aW5lbCA9ICd1dGY4PSUyNiUyMzEwMDAzJTNCJzsgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCcmIzEwMDAzOycpXG5cbi8vIFRoZXNlIGFyZSB0aGUgcGVyY2VudC1lbmNvZGVkIHV0Zi04IG9jdGV0cyByZXByZXNlbnRpbmcgYSBjaGVja21hcmssIGluZGljYXRpbmcgdGhhdCB0aGUgcmVxdWVzdCBhY3R1YWxseSBpcyB1dGYtOCBlbmNvZGVkLlxudmFyIGNoYXJzZXRTZW50aW5lbCA9ICd1dGY4PSVFMiU5QyU5Myc7IC8vIGVuY29kZVVSSUNvbXBvbmVudCgnXHUyNzEzJylcblxudmFyIHBhcnNlVmFsdWVzID0gZnVuY3Rpb24gcGFyc2VRdWVyeVN0cmluZ1ZhbHVlcyhzdHIsIG9wdGlvbnMpIHtcbiAgICB2YXIgb2JqID0geyBfX3Byb3RvX186IG51bGwgfTtcblxuICAgIHZhciBjbGVhblN0ciA9IG9wdGlvbnMuaWdub3JlUXVlcnlQcmVmaXggPyBzdHIucmVwbGFjZSgvXlxcPy8sICcnKSA6IHN0cjtcbiAgICB2YXIgbGltaXQgPSBvcHRpb25zLnBhcmFtZXRlckxpbWl0ID09PSBJbmZpbml0eSA/IHVuZGVmaW5lZCA6IG9wdGlvbnMucGFyYW1ldGVyTGltaXQ7XG4gICAgdmFyIHBhcnRzID0gY2xlYW5TdHIuc3BsaXQob3B0aW9ucy5kZWxpbWl0ZXIsIGxpbWl0KTtcbiAgICB2YXIgc2tpcEluZGV4ID0gLTE7IC8vIEtlZXAgdHJhY2sgb2Ygd2hlcmUgdGhlIHV0Zjggc2VudGluZWwgd2FzIGZvdW5kXG4gICAgdmFyIGk7XG5cbiAgICB2YXIgY2hhcnNldCA9IG9wdGlvbnMuY2hhcnNldDtcbiAgICBpZiAob3B0aW9ucy5jaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgZm9yIChpID0gMDsgaSA8IHBhcnRzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICBpZiAocGFydHNbaV0uaW5kZXhPZigndXRmOD0nKSA9PT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChwYXJ0c1tpXSA9PT0gY2hhcnNldFNlbnRpbmVsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNoYXJzZXQgPSAndXRmLTgnO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAocGFydHNbaV0gPT09IGlzb1NlbnRpbmVsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNoYXJzZXQgPSAnaXNvLTg4NTktMSc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHNraXBJbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgaSA9IHBhcnRzLmxlbmd0aDsgLy8gVGhlIGVzbGludCBzZXR0aW5ncyBkbyBub3QgYWxsb3cgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgaWYgKGkgPT09IHNraXBJbmRleCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHBhcnQgPSBwYXJ0c1tpXTtcblxuICAgICAgICB2YXIgYnJhY2tldEVxdWFsc1BvcyA9IHBhcnQuaW5kZXhPZignXT0nKTtcbiAgICAgICAgdmFyIHBvcyA9IGJyYWNrZXRFcXVhbHNQb3MgPT09IC0xID8gcGFydC5pbmRleE9mKCc9JykgOiBicmFja2V0RXF1YWxzUG9zICsgMTtcblxuICAgICAgICB2YXIga2V5LCB2YWw7XG4gICAgICAgIGlmIChwb3MgPT09IC0xKSB7XG4gICAgICAgICAgICBrZXkgPSBvcHRpb25zLmRlY29kZXIocGFydCwgZGVmYXVsdHMuZGVjb2RlciwgY2hhcnNldCwgJ2tleScpO1xuICAgICAgICAgICAgdmFsID0gb3B0aW9ucy5zdHJpY3ROdWxsSGFuZGxpbmcgPyBudWxsIDogJyc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBrZXkgPSBvcHRpb25zLmRlY29kZXIocGFydC5zbGljZSgwLCBwb3MpLCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAna2V5Jyk7XG4gICAgICAgICAgICB2YWwgPSB1dGlscy5tYXliZU1hcChcbiAgICAgICAgICAgICAgICBwYXJzZUFycmF5VmFsdWUocGFydC5zbGljZShwb3MgKyAxKSwgb3B0aW9ucyksXG4gICAgICAgICAgICAgICAgZnVuY3Rpb24gKGVuY29kZWRWYWwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9wdGlvbnMuZGVjb2RlcihlbmNvZGVkVmFsLCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAndmFsdWUnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHZhbCAmJiBvcHRpb25zLmludGVycHJldE51bWVyaWNFbnRpdGllcyAmJiBjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgICAgIHZhbCA9IGludGVycHJldE51bWVyaWNFbnRpdGllcyh2YWwpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHBhcnQuaW5kZXhPZignW109JykgPiAtMSkge1xuICAgICAgICAgICAgdmFsID0gaXNBcnJheSh2YWwpID8gW3ZhbF0gOiB2YWw7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaGFzLmNhbGwob2JqLCBrZXkpKSB7XG4gICAgICAgICAgICBvYmpba2V5XSA9IHV0aWxzLmNvbWJpbmUob2JqW2tleV0sIHZhbCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvYmpba2V5XSA9IHZhbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBvYmo7XG59O1xuXG52YXIgcGFyc2VPYmplY3QgPSBmdW5jdGlvbiAoY2hhaW4sIHZhbCwgb3B0aW9ucywgdmFsdWVzUGFyc2VkKSB7XG4gICAgdmFyIGxlYWYgPSB2YWx1ZXNQYXJzZWQgPyB2YWwgOiBwYXJzZUFycmF5VmFsdWUodmFsLCBvcHRpb25zKTtcblxuICAgIGZvciAodmFyIGkgPSBjaGFpbi5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgICB2YXIgb2JqO1xuICAgICAgICB2YXIgcm9vdCA9IGNoYWluW2ldO1xuXG4gICAgICAgIGlmIChyb290ID09PSAnW10nICYmIG9wdGlvbnMucGFyc2VBcnJheXMpIHtcbiAgICAgICAgICAgIG9iaiA9IFtdLmNvbmNhdChsZWFmKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG9iaiA9IG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgICAgICAgICAgdmFyIGNsZWFuUm9vdCA9IHJvb3QuY2hhckF0KDApID09PSAnWycgJiYgcm9vdC5jaGFyQXQocm9vdC5sZW5ndGggLSAxKSA9PT0gJ10nID8gcm9vdC5zbGljZSgxLCAtMSkgOiByb290O1xuICAgICAgICAgICAgdmFyIGluZGV4ID0gcGFyc2VJbnQoY2xlYW5Sb290LCAxMCk7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMucGFyc2VBcnJheXMgJiYgY2xlYW5Sb290ID09PSAnJykge1xuICAgICAgICAgICAgICAgIG9iaiA9IHsgMDogbGVhZiB9O1xuICAgICAgICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgICAgICAgICAhaXNOYU4oaW5kZXgpXG4gICAgICAgICAgICAgICAgJiYgcm9vdCAhPT0gY2xlYW5Sb290XG4gICAgICAgICAgICAgICAgJiYgU3RyaW5nKGluZGV4KSA9PT0gY2xlYW5Sb290XG4gICAgICAgICAgICAgICAgJiYgaW5kZXggPj0gMFxuICAgICAgICAgICAgICAgICYmIChvcHRpb25zLnBhcnNlQXJyYXlzICYmIGluZGV4IDw9IG9wdGlvbnMuYXJyYXlMaW1pdClcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIG9iaiA9IFtdO1xuICAgICAgICAgICAgICAgIG9ialtpbmRleF0gPSBsZWFmO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChjbGVhblJvb3QgIT09ICdfX3Byb3RvX18nKSB7XG4gICAgICAgICAgICAgICAgb2JqW2NsZWFuUm9vdF0gPSBsZWFmO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbGVhZiA9IG9iajtcbiAgICB9XG5cbiAgICByZXR1cm4gbGVhZjtcbn07XG5cbnZhciBwYXJzZUtleXMgPSBmdW5jdGlvbiBwYXJzZVF1ZXJ5U3RyaW5nS2V5cyhnaXZlbktleSwgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpIHtcbiAgICBpZiAoIWdpdmVuS2V5KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUcmFuc2Zvcm0gZG90IG5vdGF0aW9uIHRvIGJyYWNrZXQgbm90YXRpb25cbiAgICB2YXIga2V5ID0gb3B0aW9ucy5hbGxvd0RvdHMgPyBnaXZlbktleS5yZXBsYWNlKC9cXC4oW14uW10rKS9nLCAnWyQxXScpIDogZ2l2ZW5LZXk7XG5cbiAgICAvLyBUaGUgcmVnZXggY2h1bmtzXG5cbiAgICB2YXIgYnJhY2tldHMgPSAvKFxcW1teW1xcXV0qXSkvO1xuICAgIHZhciBjaGlsZCA9IC8oXFxbW15bXFxdXSpdKS9nO1xuXG4gICAgLy8gR2V0IHRoZSBwYXJlbnRcblxuICAgIHZhciBzZWdtZW50ID0gb3B0aW9ucy5kZXB0aCA+IDAgJiYgYnJhY2tldHMuZXhlYyhrZXkpO1xuICAgIHZhciBwYXJlbnQgPSBzZWdtZW50ID8ga2V5LnNsaWNlKDAsIHNlZ21lbnQuaW5kZXgpIDoga2V5O1xuXG4gICAgLy8gU3Rhc2ggdGhlIHBhcmVudCBpZiBpdCBleGlzdHNcblxuICAgIHZhciBrZXlzID0gW107XG4gICAgaWYgKHBhcmVudCkge1xuICAgICAgICAvLyBJZiB3ZSBhcmVuJ3QgdXNpbmcgcGxhaW4gb2JqZWN0cywgb3B0aW9uYWxseSBwcmVmaXgga2V5cyB0aGF0IHdvdWxkIG92ZXJ3cml0ZSBvYmplY3QgcHJvdG90eXBlIHByb3BlcnRpZXNcbiAgICAgICAgaWYgKCFvcHRpb25zLnBsYWluT2JqZWN0cyAmJiBoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBwYXJlbnQpKSB7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMuYWxsb3dQcm90b3R5cGVzKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAga2V5cy5wdXNoKHBhcmVudCk7XG4gICAgfVxuXG4gICAgLy8gTG9vcCB0aHJvdWdoIGNoaWxkcmVuIGFwcGVuZGluZyB0byB0aGUgYXJyYXkgdW50aWwgd2UgaGl0IGRlcHRoXG5cbiAgICB2YXIgaSA9IDA7XG4gICAgd2hpbGUgKG9wdGlvbnMuZGVwdGggPiAwICYmIChzZWdtZW50ID0gY2hpbGQuZXhlYyhrZXkpKSAhPT0gbnVsbCAmJiBpIDwgb3B0aW9ucy5kZXB0aCkge1xuICAgICAgICBpICs9IDE7XG4gICAgICAgIGlmICghb3B0aW9ucy5wbGFpbk9iamVjdHMgJiYgaGFzLmNhbGwoT2JqZWN0LnByb3RvdHlwZSwgc2VnbWVudFsxXS5zbGljZSgxLCAtMSkpKSB7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMuYWxsb3dQcm90b3R5cGVzKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGtleXMucHVzaChzZWdtZW50WzFdKTtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGVyZSdzIGEgcmVtYWluZGVyLCBqdXN0IGFkZCB3aGF0ZXZlciBpcyBsZWZ0XG5cbiAgICBpZiAoc2VnbWVudCkge1xuICAgICAgICBrZXlzLnB1c2goJ1snICsga2V5LnNsaWNlKHNlZ21lbnQuaW5kZXgpICsgJ10nKTtcbiAgICB9XG5cbiAgICByZXR1cm4gcGFyc2VPYmplY3Qoa2V5cywgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpO1xufTtcblxudmFyIG5vcm1hbGl6ZVBhcnNlT3B0aW9ucyA9IGZ1bmN0aW9uIG5vcm1hbGl6ZVBhcnNlT3B0aW9ucyhvcHRzKSB7XG4gICAgaWYgKCFvcHRzKSB7XG4gICAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBpZiAob3B0cy5kZWNvZGVyICE9PSBudWxsICYmIG9wdHMuZGVjb2RlciAhPT0gdW5kZWZpbmVkICYmIHR5cGVvZiBvcHRzLmRlY29kZXIgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRGVjb2RlciBoYXMgdG8gYmUgYSBmdW5jdGlvbi4nKTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9wdHMuY2hhcnNldCAhPT0gJ3VuZGVmaW5lZCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAndXRmLTgnICYmIG9wdHMuY2hhcnNldCAhPT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBjaGFyc2V0IG9wdGlvbiBtdXN0IGJlIGVpdGhlciB1dGYtOCwgaXNvLTg4NTktMSwgb3IgdW5kZWZpbmVkJyk7XG4gICAgfVxuICAgIHZhciBjaGFyc2V0ID0gdHlwZW9mIG9wdHMuY2hhcnNldCA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5jaGFyc2V0IDogb3B0cy5jaGFyc2V0O1xuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgYWxsb3dEb3RzOiB0eXBlb2Ygb3B0cy5hbGxvd0RvdHMgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuYWxsb3dEb3RzIDogISFvcHRzLmFsbG93RG90cyxcbiAgICAgICAgYWxsb3dQcm90b3R5cGVzOiB0eXBlb2Ygb3B0cy5hbGxvd1Byb3RvdHlwZXMgPT09ICdib29sZWFuJyA/IG9wdHMuYWxsb3dQcm90b3R5cGVzIDogZGVmYXVsdHMuYWxsb3dQcm90b3R5cGVzLFxuICAgICAgICBhbGxvd1NwYXJzZTogdHlwZW9mIG9wdHMuYWxsb3dTcGFyc2UgPT09ICdib29sZWFuJyA/IG9wdHMuYWxsb3dTcGFyc2UgOiBkZWZhdWx0cy5hbGxvd1NwYXJzZSxcbiAgICAgICAgYXJyYXlMaW1pdDogdHlwZW9mIG9wdHMuYXJyYXlMaW1pdCA9PT0gJ251bWJlcicgPyBvcHRzLmFycmF5TGltaXQgOiBkZWZhdWx0cy5hcnJheUxpbWl0LFxuICAgICAgICBjaGFyc2V0OiBjaGFyc2V0LFxuICAgICAgICBjaGFyc2V0U2VudGluZWw6IHR5cGVvZiBvcHRzLmNoYXJzZXRTZW50aW5lbCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jaGFyc2V0U2VudGluZWwgOiBkZWZhdWx0cy5jaGFyc2V0U2VudGluZWwsXG4gICAgICAgIGNvbW1hOiB0eXBlb2Ygb3B0cy5jb21tYSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jb21tYSA6IGRlZmF1bHRzLmNvbW1hLFxuICAgICAgICBkZWNvZGVyOiB0eXBlb2Ygb3B0cy5kZWNvZGVyID09PSAnZnVuY3Rpb24nID8gb3B0cy5kZWNvZGVyIDogZGVmYXVsdHMuZGVjb2RlcixcbiAgICAgICAgZGVsaW1pdGVyOiB0eXBlb2Ygb3B0cy5kZWxpbWl0ZXIgPT09ICdzdHJpbmcnIHx8IHV0aWxzLmlzUmVnRXhwKG9wdHMuZGVsaW1pdGVyKSA/IG9wdHMuZGVsaW1pdGVyIDogZGVmYXVsdHMuZGVsaW1pdGVyLFxuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8taW1wbGljaXQtY29lcmNpb24sIG5vLWV4dHJhLXBhcmVuc1xuICAgICAgICBkZXB0aDogKHR5cGVvZiBvcHRzLmRlcHRoID09PSAnbnVtYmVyJyB8fCBvcHRzLmRlcHRoID09PSBmYWxzZSkgPyArb3B0cy5kZXB0aCA6IGRlZmF1bHRzLmRlcHRoLFxuICAgICAgICBpZ25vcmVRdWVyeVByZWZpeDogb3B0cy5pZ25vcmVRdWVyeVByZWZpeCA9PT0gdHJ1ZSxcbiAgICAgICAgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzOiB0eXBlb2Ygb3B0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMgPT09ICdib29sZWFuJyA/IG9wdHMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzIDogZGVmYXVsdHMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzLFxuICAgICAgICBwYXJhbWV0ZXJMaW1pdDogdHlwZW9mIG9wdHMucGFyYW1ldGVyTGltaXQgPT09ICdudW1iZXInID8gb3B0cy5wYXJhbWV0ZXJMaW1pdCA6IGRlZmF1bHRzLnBhcmFtZXRlckxpbWl0LFxuICAgICAgICBwYXJzZUFycmF5czogb3B0cy5wYXJzZUFycmF5cyAhPT0gZmFsc2UsXG4gICAgICAgIHBsYWluT2JqZWN0czogdHlwZW9mIG9wdHMucGxhaW5PYmplY3RzID09PSAnYm9vbGVhbicgPyBvcHRzLnBsYWluT2JqZWN0cyA6IGRlZmF1bHRzLnBsYWluT2JqZWN0cyxcbiAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nOiB0eXBlb2Ygb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgPT09ICdib29sZWFuJyA/IG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nIDogZGVmYXVsdHMuc3RyaWN0TnVsbEhhbmRsaW5nXG4gICAgfTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKHN0ciwgb3B0cykge1xuICAgIHZhciBvcHRpb25zID0gbm9ybWFsaXplUGFyc2VPcHRpb25zKG9wdHMpO1xuXG4gICAgaWYgKHN0ciA9PT0gJycgfHwgc3RyID09PSBudWxsIHx8IHR5cGVvZiBzdHIgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHJldHVybiBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcbiAgICB9XG5cbiAgICB2YXIgdGVtcE9iaiA9IHR5cGVvZiBzdHIgPT09ICdzdHJpbmcnID8gcGFyc2VWYWx1ZXMoc3RyLCBvcHRpb25zKSA6IHN0cjtcbiAgICB2YXIgb2JqID0gb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG5cbiAgICAvLyBJdGVyYXRlIG92ZXIgdGhlIGtleXMgYW5kIHNldHVwIHRoZSBuZXcgb2JqZWN0XG5cbiAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKHRlbXBPYmopO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwga2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIga2V5ID0ga2V5c1tpXTtcbiAgICAgICAgdmFyIG5ld09iaiA9IHBhcnNlS2V5cyhrZXksIHRlbXBPYmpba2V5XSwgb3B0aW9ucywgdHlwZW9mIHN0ciA9PT0gJ3N0cmluZycpO1xuICAgICAgICBvYmogPSB1dGlscy5tZXJnZShvYmosIG5ld09iaiwgb3B0aW9ucyk7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYWxsb3dTcGFyc2UgPT09IHRydWUpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG5cbiAgICByZXR1cm4gdXRpbHMuY29tcGFjdChvYmopO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBzdHJpbmdpZnkgPSByZXF1aXJlKCcuL3N0cmluZ2lmeScpO1xudmFyIHBhcnNlID0gcmVxdWlyZSgnLi9wYXJzZScpO1xudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gICAgZm9ybWF0czogZm9ybWF0cyxcbiAgICBwYXJzZTogcGFyc2UsXG4gICAgc3RyaW5naWZ5OiBzdHJpbmdpZnlcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKipcbiAqIENoZWNrIGlmIHdlJ3JlIHJlcXVpcmVkIHRvIGFkZCBhIHBvcnQgbnVtYmVyLlxuICpcbiAqIEBzZWUgaHR0cHM6Ly91cmwuc3BlYy53aGF0d2cub3JnLyNkZWZhdWx0LXBvcnRcbiAqIEBwYXJhbSB7TnVtYmVyfFN0cmluZ30gcG9ydCBQb3J0IG51bWJlciB3ZSBuZWVkIHRvIGNoZWNrXG4gKiBAcGFyYW0ge1N0cmluZ30gcHJvdG9jb2wgUHJvdG9jb2wgd2UgbmVlZCB0byBjaGVjayBhZ2FpbnN0LlxuICogQHJldHVybnMge0Jvb2xlYW59IElzIGl0IGEgZGVmYXVsdCBwb3J0IGZvciB0aGUgZ2l2ZW4gcHJvdG9jb2xcbiAqIEBhcGkgcHJpdmF0ZVxuICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIHJlcXVpcmVkKHBvcnQsIHByb3RvY29sKSB7XG4gIHByb3RvY29sID0gcHJvdG9jb2wuc3BsaXQoJzonKVswXTtcbiAgcG9ydCA9ICtwb3J0O1xuXG4gIGlmICghcG9ydCkgcmV0dXJuIGZhbHNlO1xuXG4gIHN3aXRjaCAocHJvdG9jb2wpIHtcbiAgICBjYXNlICdodHRwJzpcbiAgICBjYXNlICd3cyc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDgwO1xuXG4gICAgY2FzZSAnaHR0cHMnOlxuICAgIGNhc2UgJ3dzcyc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDQ0MztcblxuICAgIGNhc2UgJ2Z0cCc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDIxO1xuXG4gICAgY2FzZSAnZ29waGVyJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gNzA7XG5cbiAgICBjYXNlICdmaWxlJzpcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICByZXR1cm4gcG9ydCAhPT0gMDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHVuZGVmO1xuXG4vKipcbiAqIERlY29kZSBhIFVSSSBlbmNvZGVkIHN0cmluZy5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gaW5wdXQgVGhlIFVSSSBlbmNvZGVkIHN0cmluZy5cbiAqIEByZXR1cm5zIHtTdHJpbmd8TnVsbH0gVGhlIGRlY29kZWQgc3RyaW5nLlxuICogQGFwaSBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGRlY29kZShpbnB1dCkge1xuICB0cnkge1xuICAgIHJldHVybiBkZWNvZGVVUklDb21wb25lbnQoaW5wdXQucmVwbGFjZSgvXFwrL2csICcgJykpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLyoqXG4gKiBBdHRlbXB0cyB0byBlbmNvZGUgYSBnaXZlbiBpbnB1dC5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gaW5wdXQgVGhlIHN0cmluZyB0aGF0IG5lZWRzIHRvIGJlIGVuY29kZWQuXG4gKiBAcmV0dXJucyB7U3RyaW5nfE51bGx9IFRoZSBlbmNvZGVkIHN0cmluZy5cbiAqIEBhcGkgcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBlbmNvZGUoaW5wdXQpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZW5jb2RlVVJJQ29tcG9uZW50KGlucHV0KTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8qKlxuICogU2ltcGxlIHF1ZXJ5IHN0cmluZyBwYXJzZXIuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IHF1ZXJ5IFRoZSBxdWVyeSBzdHJpbmcgdGhhdCBuZWVkcyB0byBiZSBwYXJzZWQuXG4gKiBAcmV0dXJucyB7T2JqZWN0fVxuICogQGFwaSBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gcXVlcnlzdHJpbmcocXVlcnkpIHtcbiAgdmFyIHBhcnNlciA9IC8oW149PyMmXSspPT8oW14mXSopL2dcbiAgICAsIHJlc3VsdCA9IHt9XG4gICAgLCBwYXJ0O1xuXG4gIHdoaWxlIChwYXJ0ID0gcGFyc2VyLmV4ZWMocXVlcnkpKSB7XG4gICAgdmFyIGtleSA9IGRlY29kZShwYXJ0WzFdKVxuICAgICAgLCB2YWx1ZSA9IGRlY29kZShwYXJ0WzJdKTtcblxuICAgIC8vXG4gICAgLy8gUHJldmVudCBvdmVycmlkaW5nIG9mIGV4aXN0aW5nIHByb3BlcnRpZXMuIFRoaXMgZW5zdXJlcyB0aGF0IGJ1aWxkLWluXG4gICAgLy8gbWV0aG9kcyBsaWtlIGB0b1N0cmluZ2Agb3IgX19wcm90b19fIGFyZSBub3Qgb3ZlcnJpZGVuIGJ5IG1hbGljaW91c1xuICAgIC8vIHF1ZXJ5c3RyaW5ncy5cbiAgICAvL1xuICAgIC8vIEluIHRoZSBjYXNlIGlmIGZhaWxlZCBkZWNvZGluZywgd2Ugd2FudCB0byBvbWl0IHRoZSBrZXkvdmFsdWUgcGFpcnNcbiAgICAvLyBmcm9tIHRoZSByZXN1bHQuXG4gICAgLy9cbiAgICBpZiAoa2V5ID09PSBudWxsIHx8IHZhbHVlID09PSBudWxsIHx8IGtleSBpbiByZXN1bHQpIGNvbnRpbnVlO1xuICAgIHJlc3VsdFtrZXldID0gdmFsdWU7XG4gIH1cblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG4vKipcbiAqIFRyYW5zZm9ybSBhIHF1ZXJ5IHN0cmluZyB0byBhbiBvYmplY3QuXG4gKlxuICogQHBhcmFtIHtPYmplY3R9IG9iaiBPYmplY3QgdGhhdCBzaG91bGQgYmUgdHJhbnNmb3JtZWQuXG4gKiBAcGFyYW0ge1N0cmluZ30gcHJlZml4IE9wdGlvbmFsIHByZWZpeC5cbiAqIEByZXR1cm5zIHtTdHJpbmd9XG4gKiBAYXBpIHB1YmxpY1xuICovXG5mdW5jdGlvbiBxdWVyeXN0cmluZ2lmeShvYmosIHByZWZpeCkge1xuICBwcmVmaXggPSBwcmVmaXggfHwgJyc7XG5cbiAgdmFyIHBhaXJzID0gW11cbiAgICAsIHZhbHVlXG4gICAgLCBrZXk7XG5cbiAgLy9cbiAgLy8gT3B0aW9uYWxseSBwcmVmaXggd2l0aCBhICc/JyBpZiBuZWVkZWRcbiAgLy9cbiAgaWYgKCdzdHJpbmcnICE9PSB0eXBlb2YgcHJlZml4KSBwcmVmaXggPSAnPyc7XG5cbiAgZm9yIChrZXkgaW4gb2JqKSB7XG4gICAgaWYgKGhhcy5jYWxsKG9iaiwga2V5KSkge1xuICAgICAgdmFsdWUgPSBvYmpba2V5XTtcblxuICAgICAgLy9cbiAgICAgIC8vIEVkZ2UgY2FzZXMgd2hlcmUgd2UgYWN0dWFsbHkgd2FudCB0byBlbmNvZGUgdGhlIHZhbHVlIHRvIGFuIGVtcHR5XG4gICAgICAvLyBzdHJpbmcgaW5zdGVhZCBvZiB0aGUgc3RyaW5naWZpZWQgdmFsdWUuXG4gICAgICAvL1xuICAgICAgaWYgKCF2YWx1ZSAmJiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmIHx8IGlzTmFOKHZhbHVlKSkpIHtcbiAgICAgICAgdmFsdWUgPSAnJztcbiAgICAgIH1cblxuICAgICAga2V5ID0gZW5jb2RlKGtleSk7XG4gICAgICB2YWx1ZSA9IGVuY29kZSh2YWx1ZSk7XG5cbiAgICAgIC8vXG4gICAgICAvLyBJZiB3ZSBmYWlsZWQgdG8gZW5jb2RlIHRoZSBzdHJpbmdzLCB3ZSBzaG91bGQgYmFpbCBvdXQgYXMgd2UgZG9uJ3RcbiAgICAgIC8vIHdhbnQgdG8gYWRkIGludmFsaWQgc3RyaW5ncyB0byB0aGUgcXVlcnkuXG4gICAgICAvL1xuICAgICAgaWYgKGtleSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gbnVsbCkgY29udGludWU7XG4gICAgICBwYWlycy5wdXNoKGtleSArJz0nKyB2YWx1ZSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHBhaXJzLmxlbmd0aCA/IHByZWZpeCArIHBhaXJzLmpvaW4oJyYnKSA6ICcnO1xufVxuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuZXhwb3J0cy5zdHJpbmdpZnkgPSBxdWVyeXN0cmluZ2lmeTtcbmV4cG9ydHMucGFyc2UgPSBxdWVyeXN0cmluZztcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciByZXF1aXJlZCA9IHJlcXVpcmUoJ3JlcXVpcmVzLXBvcnQnKVxuICAsIHFzID0gcmVxdWlyZSgncXVlcnlzdHJpbmdpZnknKVxuICAsIGNvbnRyb2xPcldoaXRlc3BhY2UgPSAvXltcXHgwMC1cXHgyMFxcdTAwYTBcXHUxNjgwXFx1MjAwMC1cXHUyMDBhXFx1MjAyOFxcdTIwMjlcXHUyMDJmXFx1MjA1ZlxcdTMwMDBcXHVmZWZmXSsvXG4gICwgQ1JIVExGID0gL1tcXG5cXHJcXHRdL2dcbiAgLCBzbGFzaGVzID0gL15bQS1aYS16XVtBLVphLXowLTkrLS5dKjpcXC9cXC8vXG4gICwgcG9ydCA9IC86XFxkKyQvXG4gICwgcHJvdG9jb2xyZSA9IC9eKFthLXpdW2EtejAtOS4rLV0qOik/KFxcL1xcLyk/KFtcXFxcL10rKT8oW1xcU1xcc10qKS9pXG4gICwgd2luZG93c0RyaXZlTGV0dGVyID0gL15bYS16QS1aXTovO1xuXG4vKipcbiAqIFJlbW92ZSBjb250cm9sIGNoYXJhY3RlcnMgYW5kIHdoaXRlc3BhY2UgZnJvbSB0aGUgYmVnaW5uaW5nIG9mIGEgc3RyaW5nLlxuICpcbiAqIEBwYXJhbSB7T2JqZWN0fFN0cmluZ30gc3RyIFN0cmluZyB0byB0cmltLlxuICogQHJldHVybnMge1N0cmluZ30gQSBuZXcgc3RyaW5nIHJlcHJlc2VudGluZyBgc3RyYCBzdHJpcHBlZCBvZiBjb250cm9sXG4gKiAgICAgY2hhcmFjdGVycyBhbmQgd2hpdGVzcGFjZSBmcm9tIGl0cyBiZWdpbm5pbmcuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIHRyaW1MZWZ0KHN0cikge1xuICByZXR1cm4gKHN0ciA/IHN0ciA6ICcnKS50b1N0cmluZygpLnJlcGxhY2UoY29udHJvbE9yV2hpdGVzcGFjZSwgJycpO1xufVxuXG4vKipcbiAqIFRoZXNlIGFyZSB0aGUgcGFyc2UgcnVsZXMgZm9yIHRoZSBVUkwgcGFyc2VyLCBpdCBpbmZvcm1zIHRoZSBwYXJzZXJcbiAqIGFib3V0OlxuICpcbiAqIDAuIFRoZSBjaGFyIGl0IE5lZWRzIHRvIHBhcnNlLCBpZiBpdCdzIGEgc3RyaW5nIGl0IHNob3VsZCBiZSBkb25lIHVzaW5nXG4gKiAgICBpbmRleE9mLCBSZWdFeHAgdXNpbmcgZXhlYyBhbmQgTmFOIG1lYW5zIHNldCBhcyBjdXJyZW50IHZhbHVlLlxuICogMS4gVGhlIHByb3BlcnR5IHdlIHNob3VsZCBzZXQgd2hlbiBwYXJzaW5nIHRoaXMgdmFsdWUuXG4gKiAyLiBJbmRpY2F0aW9uIGlmIGl0J3MgYmFja3dhcmRzIG9yIGZvcndhcmQgcGFyc2luZywgd2hlbiBzZXQgYXMgbnVtYmVyIGl0J3NcbiAqICAgIHRoZSB2YWx1ZSBvZiBleHRyYSBjaGFycyB0aGF0IHNob3VsZCBiZSBzcGxpdCBvZmYuXG4gKiAzLiBJbmhlcml0IGZyb20gbG9jYXRpb24gaWYgbm9uIGV4aXN0aW5nIGluIHRoZSBwYXJzZXIuXG4gKiA0LiBgdG9Mb3dlckNhc2VgIHRoZSByZXN1bHRpbmcgdmFsdWUuXG4gKi9cbnZhciBydWxlcyA9IFtcbiAgWycjJywgJ2hhc2gnXSwgICAgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIFsnPycsICdxdWVyeSddLCAgICAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBiYWNrLlxuICBmdW5jdGlvbiBzYW5pdGl6ZShhZGRyZXNzLCB1cmwpIHsgICAgIC8vIFNhbml0aXplIHdoYXQgaXMgbGVmdCBvZiB0aGUgYWRkcmVzc1xuICAgIHJldHVybiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSA/IGFkZHJlc3MucmVwbGFjZSgvXFxcXC9nLCAnLycpIDogYWRkcmVzcztcbiAgfSxcbiAgWycvJywgJ3BhdGhuYW1lJ10sICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIFsnQCcsICdhdXRoJywgMV0sICAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBmcm9udC5cbiAgW05hTiwgJ2hvc3QnLCB1bmRlZmluZWQsIDEsIDFdLCAgICAgICAvLyBTZXQgbGVmdCBvdmVyIHZhbHVlLlxuICBbLzooXFxkKikkLywgJ3BvcnQnLCB1bmRlZmluZWQsIDFdLCAgICAvLyBSZWdFeHAgdGhlIGJhY2suXG4gIFtOYU4sICdob3N0bmFtZScsIHVuZGVmaW5lZCwgMSwgMV0gICAgLy8gU2V0IGxlZnQgb3Zlci5cbl07XG5cbi8qKlxuICogVGhlc2UgcHJvcGVydGllcyBzaG91bGQgbm90IGJlIGNvcGllZCBvciBpbmhlcml0ZWQgZnJvbS4gVGhpcyBpcyBvbmx5IG5lZWRlZFxuICogZm9yIGFsbCBub24gYmxvYiBVUkwncyBhcyBhIGJsb2IgVVJMIGRvZXMgbm90IGluY2x1ZGUgYSBoYXNoLCBvbmx5IHRoZVxuICogb3JpZ2luLlxuICpcbiAqIEB0eXBlIHtPYmplY3R9XG4gKiBAcHJpdmF0ZVxuICovXG52YXIgaWdub3JlID0geyBoYXNoOiAxLCBxdWVyeTogMSB9O1xuXG4vKipcbiAqIFRoZSBsb2NhdGlvbiBvYmplY3QgZGlmZmVycyB3aGVuIHlvdXIgY29kZSBpcyBsb2FkZWQgdGhyb3VnaCBhIG5vcm1hbCBwYWdlLFxuICogV29ya2VyIG9yIHRocm91Z2ggYSB3b3JrZXIgdXNpbmcgYSBibG9iLiBBbmQgd2l0aCB0aGUgYmxvYmJsZSBiZWdpbnMgdGhlXG4gKiB0cm91YmxlIGFzIHRoZSBsb2NhdGlvbiBvYmplY3Qgd2lsbCBjb250YWluIHRoZSBVUkwgb2YgdGhlIGJsb2IsIG5vdCB0aGVcbiAqIGxvY2F0aW9uIG9mIHRoZSBwYWdlIHdoZXJlIG91ciBjb2RlIGlzIGxvYWRlZCBpbi4gVGhlIGFjdHVhbCBvcmlnaW4gaXNcbiAqIGVuY29kZWQgaW4gdGhlIGBwYXRobmFtZWAgc28gd2UgY2FuIHRoYW5rZnVsbHkgZ2VuZXJhdGUgYSBnb29kIFwiZGVmYXVsdFwiXG4gKiBsb2NhdGlvbiBmcm9tIGl0IHNvIHdlIGNhbiBnZW5lcmF0ZSBwcm9wZXIgcmVsYXRpdmUgVVJMJ3MgYWdhaW4uXG4gKlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBsb2MgT3B0aW9uYWwgZGVmYXVsdCBsb2NhdGlvbiBvYmplY3QuXG4gKiBAcmV0dXJucyB7T2JqZWN0fSBsb2xjYXRpb24gb2JqZWN0LlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBsb2xjYXRpb24obG9jKSB7XG4gIHZhciBnbG9iYWxWYXI7XG5cbiAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSB3aW5kb3c7XG4gIGVsc2UgaWYgKHR5cGVvZiBnbG9iYWwgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSBnbG9iYWw7XG4gIGVsc2UgaWYgKHR5cGVvZiBzZWxmICE9PSAndW5kZWZpbmVkJykgZ2xvYmFsVmFyID0gc2VsZjtcbiAgZWxzZSBnbG9iYWxWYXIgPSB7fTtcblxuICB2YXIgbG9jYXRpb24gPSBnbG9iYWxWYXIubG9jYXRpb24gfHwge307XG4gIGxvYyA9IGxvYyB8fCBsb2NhdGlvbjtcblxuICB2YXIgZmluYWxkZXN0aW5hdGlvbiA9IHt9XG4gICAgLCB0eXBlID0gdHlwZW9mIGxvY1xuICAgICwga2V5O1xuXG4gIGlmICgnYmxvYjonID09PSBsb2MucHJvdG9jb2wpIHtcbiAgICBmaW5hbGRlc3RpbmF0aW9uID0gbmV3IFVybCh1bmVzY2FwZShsb2MucGF0aG5hbWUpLCB7fSk7XG4gIH0gZWxzZSBpZiAoJ3N0cmluZycgPT09IHR5cGUpIHtcbiAgICBmaW5hbGRlc3RpbmF0aW9uID0gbmV3IFVybChsb2MsIHt9KTtcbiAgICBmb3IgKGtleSBpbiBpZ25vcmUpIGRlbGV0ZSBmaW5hbGRlc3RpbmF0aW9uW2tleV07XG4gIH0gZWxzZSBpZiAoJ29iamVjdCcgPT09IHR5cGUpIHtcbiAgICBmb3IgKGtleSBpbiBsb2MpIHtcbiAgICAgIGlmIChrZXkgaW4gaWdub3JlKSBjb250aW51ZTtcbiAgICAgIGZpbmFsZGVzdGluYXRpb25ba2V5XSA9IGxvY1trZXldO1xuICAgIH1cblxuICAgIGlmIChmaW5hbGRlc3RpbmF0aW9uLnNsYXNoZXMgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZmluYWxkZXN0aW5hdGlvbi5zbGFzaGVzID0gc2xhc2hlcy50ZXN0KGxvYy5ocmVmKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmluYWxkZXN0aW5hdGlvbjtcbn1cblxuLyoqXG4gKiBDaGVjayB3aGV0aGVyIGEgcHJvdG9jb2wgc2NoZW1lIGlzIHNwZWNpYWwuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IFRoZSBwcm90b2NvbCBzY2hlbWUgb2YgdGhlIFVSTFxuICogQHJldHVybiB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBwcm90b2NvbCBzY2hlbWUgaXMgc3BlY2lhbCwgZWxzZSBgZmFsc2VgXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBpc1NwZWNpYWwoc2NoZW1lKSB7XG4gIHJldHVybiAoXG4gICAgc2NoZW1lID09PSAnZmlsZTonIHx8XG4gICAgc2NoZW1lID09PSAnZnRwOicgfHxcbiAgICBzY2hlbWUgPT09ICdodHRwOicgfHxcbiAgICBzY2hlbWUgPT09ICdodHRwczonIHx8XG4gICAgc2NoZW1lID09PSAnd3M6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ3dzczonXG4gICk7XG59XG5cbi8qKlxuICogQHR5cGVkZWYgUHJvdG9jb2xFeHRyYWN0XG4gKiBAdHlwZSBPYmplY3RcbiAqIEBwcm9wZXJ0eSB7U3RyaW5nfSBwcm90b2NvbCBQcm90b2NvbCBtYXRjaGVkIGluIHRoZSBVUkwsIGluIGxvd2VyY2FzZS5cbiAqIEBwcm9wZXJ0eSB7Qm9vbGVhbn0gc2xhc2hlcyBgdHJ1ZWAgaWYgcHJvdG9jb2wgaXMgZm9sbG93ZWQgYnkgXCIvL1wiLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHJvcGVydHkge1N0cmluZ30gcmVzdCBSZXN0IG9mIHRoZSBVUkwgdGhhdCBpcyBub3QgcGFydCBvZiB0aGUgcHJvdG9jb2wuXG4gKi9cblxuLyoqXG4gKiBFeHRyYWN0IHByb3RvY29sIGluZm9ybWF0aW9uIGZyb20gYSBVUkwgd2l0aC93aXRob3V0IGRvdWJsZSBzbGFzaCAoXCIvL1wiKS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gYWRkcmVzcyBVUkwgd2Ugd2FudCB0byBleHRyYWN0IGZyb20uXG4gKiBAcGFyYW0ge09iamVjdH0gbG9jYXRpb25cbiAqIEByZXR1cm4ge1Byb3RvY29sRXh0cmFjdH0gRXh0cmFjdGVkIGluZm9ybWF0aW9uLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gZXh0cmFjdFByb3RvY29sKGFkZHJlc3MsIGxvY2F0aW9uKSB7XG4gIGFkZHJlc3MgPSB0cmltTGVmdChhZGRyZXNzKTtcbiAgYWRkcmVzcyA9IGFkZHJlc3MucmVwbGFjZShDUkhUTEYsICcnKTtcbiAgbG9jYXRpb24gPSBsb2NhdGlvbiB8fCB7fTtcblxuICB2YXIgbWF0Y2ggPSBwcm90b2NvbHJlLmV4ZWMoYWRkcmVzcyk7XG4gIHZhciBwcm90b2NvbCA9IG1hdGNoWzFdID8gbWF0Y2hbMV0udG9Mb3dlckNhc2UoKSA6ICcnO1xuICB2YXIgZm9yd2FyZFNsYXNoZXMgPSAhIW1hdGNoWzJdO1xuICB2YXIgb3RoZXJTbGFzaGVzID0gISFtYXRjaFszXTtcbiAgdmFyIHNsYXNoZXNDb3VudCA9IDA7XG4gIHZhciByZXN0O1xuXG4gIGlmIChmb3J3YXJkU2xhc2hlcykge1xuICAgIGlmIChvdGhlclNsYXNoZXMpIHtcbiAgICAgIHJlc3QgPSBtYXRjaFsyXSArIG1hdGNoWzNdICsgbWF0Y2hbNF07XG4gICAgICBzbGFzaGVzQ291bnQgPSBtYXRjaFsyXS5sZW5ndGggKyBtYXRjaFszXS5sZW5ndGg7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlc3QgPSBtYXRjaFsyXSArIG1hdGNoWzRdO1xuICAgICAgc2xhc2hlc0NvdW50ID0gbWF0Y2hbMl0ubGVuZ3RoO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBpZiAob3RoZXJTbGFzaGVzKSB7XG4gICAgICByZXN0ID0gbWF0Y2hbM10gKyBtYXRjaFs0XTtcbiAgICAgIHNsYXNoZXNDb3VudCA9IG1hdGNoWzNdLmxlbmd0aDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzdCA9IG1hdGNoWzRdXG4gICAgfVxuICB9XG5cbiAgaWYgKHByb3RvY29sID09PSAnZmlsZTonKSB7XG4gICAgaWYgKHNsYXNoZXNDb3VudCA+PSAyKSB7XG4gICAgICByZXN0ID0gcmVzdC5zbGljZSgyKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoaXNTcGVjaWFsKHByb3RvY29sKSkge1xuICAgIHJlc3QgPSBtYXRjaFs0XTtcbiAgfSBlbHNlIGlmIChwcm90b2NvbCkge1xuICAgIGlmIChmb3J3YXJkU2xhc2hlcykge1xuICAgICAgcmVzdCA9IHJlc3Quc2xpY2UoMik7XG4gICAgfVxuICB9IGVsc2UgaWYgKHNsYXNoZXNDb3VudCA+PSAyICYmIGlzU3BlY2lhbChsb2NhdGlvbi5wcm90b2NvbCkpIHtcbiAgICByZXN0ID0gbWF0Y2hbNF07XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHByb3RvY29sOiBwcm90b2NvbCxcbiAgICBzbGFzaGVzOiBmb3J3YXJkU2xhc2hlcyB8fCBpc1NwZWNpYWwocHJvdG9jb2wpLFxuICAgIHNsYXNoZXNDb3VudDogc2xhc2hlc0NvdW50LFxuICAgIHJlc3Q6IHJlc3RcbiAgfTtcbn1cblxuLyoqXG4gKiBSZXNvbHZlIGEgcmVsYXRpdmUgVVJMIHBhdGhuYW1lIGFnYWluc3QgYSBiYXNlIFVSTCBwYXRobmFtZS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcmVsYXRpdmUgUGF0aG5hbWUgb2YgdGhlIHJlbGF0aXZlIFVSTC5cbiAqIEBwYXJhbSB7U3RyaW5nfSBiYXNlIFBhdGhuYW1lIG9mIHRoZSBiYXNlIFVSTC5cbiAqIEByZXR1cm4ge1N0cmluZ30gUmVzb2x2ZWQgcGF0aG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiByZXNvbHZlKHJlbGF0aXZlLCBiYXNlKSB7XG4gIGlmIChyZWxhdGl2ZSA9PT0gJycpIHJldHVybiBiYXNlO1xuXG4gIHZhciBwYXRoID0gKGJhc2UgfHwgJy8nKS5zcGxpdCgnLycpLnNsaWNlKDAsIC0xKS5jb25jYXQocmVsYXRpdmUuc3BsaXQoJy8nKSlcbiAgICAsIGkgPSBwYXRoLmxlbmd0aFxuICAgICwgbGFzdCA9IHBhdGhbaSAtIDFdXG4gICAgLCB1bnNoaWZ0ID0gZmFsc2VcbiAgICAsIHVwID0gMDtcblxuICB3aGlsZSAoaS0tKSB7XG4gICAgaWYgKHBhdGhbaV0gPT09ICcuJykge1xuICAgICAgcGF0aC5zcGxpY2UoaSwgMSk7XG4gICAgfSBlbHNlIGlmIChwYXRoW2ldID09PSAnLi4nKSB7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICAgIHVwKys7XG4gICAgfSBlbHNlIGlmICh1cCkge1xuICAgICAgaWYgKGkgPT09IDApIHVuc2hpZnQgPSB0cnVlO1xuICAgICAgcGF0aC5zcGxpY2UoaSwgMSk7XG4gICAgICB1cC0tO1xuICAgIH1cbiAgfVxuXG4gIGlmICh1bnNoaWZ0KSBwYXRoLnVuc2hpZnQoJycpO1xuICBpZiAobGFzdCA9PT0gJy4nIHx8IGxhc3QgPT09ICcuLicpIHBhdGgucHVzaCgnJyk7XG5cbiAgcmV0dXJuIHBhdGguam9pbignLycpO1xufVxuXG4vKipcbiAqIFRoZSBhY3R1YWwgVVJMIGluc3RhbmNlLiBJbnN0ZWFkIG9mIHJldHVybmluZyBhbiBvYmplY3Qgd2UndmUgb3B0ZWQtaW4gdG9cbiAqIGNyZWF0ZSBhbiBhY3R1YWwgY29uc3RydWN0b3IgYXMgaXQncyBtdWNoIG1vcmUgbWVtb3J5IGVmZmljaWVudCBhbmRcbiAqIGZhc3RlciBhbmQgaXQgcGxlYXNlcyBteSBPQ0QuXG4gKlxuICogSXQgaXMgd29ydGggbm90aW5nIHRoYXQgd2Ugc2hvdWxkIG5vdCB1c2UgYFVSTGAgYXMgY2xhc3MgbmFtZSB0byBwcmV2ZW50XG4gKiBjbGFzaGVzIHdpdGggdGhlIGdsb2JhbCBVUkwgaW5zdGFuY2UgdGhhdCBnb3QgaW50cm9kdWNlZCBpbiBicm93c2Vycy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwYXJhbSB7U3RyaW5nfSBhZGRyZXNzIFVSTCB3ZSB3YW50IHRvIHBhcnNlLlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBbbG9jYXRpb25dIExvY2F0aW9uIGRlZmF1bHRzIGZvciByZWxhdGl2ZSBwYXRocy5cbiAqIEBwYXJhbSB7Qm9vbGVhbnxGdW5jdGlvbn0gW3BhcnNlcl0gUGFyc2VyIGZvciB0aGUgcXVlcnkgc3RyaW5nLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gVXJsKGFkZHJlc3MsIGxvY2F0aW9uLCBwYXJzZXIpIHtcbiAgYWRkcmVzcyA9IHRyaW1MZWZ0KGFkZHJlc3MpO1xuICBhZGRyZXNzID0gYWRkcmVzcy5yZXBsYWNlKENSSFRMRiwgJycpO1xuXG4gIGlmICghKHRoaXMgaW5zdGFuY2VvZiBVcmwpKSB7XG4gICAgcmV0dXJuIG5ldyBVcmwoYWRkcmVzcywgbG9jYXRpb24sIHBhcnNlcik7XG4gIH1cblxuICB2YXIgcmVsYXRpdmUsIGV4dHJhY3RlZCwgcGFyc2UsIGluc3RydWN0aW9uLCBpbmRleCwga2V5XG4gICAgLCBpbnN0cnVjdGlvbnMgPSBydWxlcy5zbGljZSgpXG4gICAgLCB0eXBlID0gdHlwZW9mIGxvY2F0aW9uXG4gICAgLCB1cmwgPSB0aGlzXG4gICAgLCBpID0gMDtcblxuICAvL1xuICAvLyBUaGUgZm9sbG93aW5nIGlmIHN0YXRlbWVudHMgYWxsb3dzIHRoaXMgbW9kdWxlIHR3byBoYXZlIGNvbXBhdGliaWxpdHkgd2l0aFxuICAvLyAyIGRpZmZlcmVudCBBUEk6XG4gIC8vXG4gIC8vIDEuIE5vZGUuanMncyBgdXJsLnBhcnNlYCBhcGkgd2hpY2ggYWNjZXB0cyBhIFVSTCwgYm9vbGVhbiBhcyBhcmd1bWVudHNcbiAgLy8gICAgd2hlcmUgdGhlIGJvb2xlYW4gaW5kaWNhdGVzIHRoYXQgdGhlIHF1ZXJ5IHN0cmluZyBzaG91bGQgYWxzbyBiZSBwYXJzZWQuXG4gIC8vXG4gIC8vIDIuIFRoZSBgVVJMYCBpbnRlcmZhY2Ugb2YgdGhlIGJyb3dzZXIgd2hpY2ggYWNjZXB0cyBhIFVSTCwgb2JqZWN0IGFzXG4gIC8vICAgIGFyZ3VtZW50cy4gVGhlIHN1cHBsaWVkIG9iamVjdCB3aWxsIGJlIHVzZWQgYXMgZGVmYXVsdCB2YWx1ZXMgLyBmYWxsLWJhY2tcbiAgLy8gICAgZm9yIHJlbGF0aXZlIHBhdGhzLlxuICAvL1xuICBpZiAoJ29iamVjdCcgIT09IHR5cGUgJiYgJ3N0cmluZycgIT09IHR5cGUpIHtcbiAgICBwYXJzZXIgPSBsb2NhdGlvbjtcbiAgICBsb2NhdGlvbiA9IG51bGw7XG4gIH1cblxuICBpZiAocGFyc2VyICYmICdmdW5jdGlvbicgIT09IHR5cGVvZiBwYXJzZXIpIHBhcnNlciA9IHFzLnBhcnNlO1xuXG4gIGxvY2F0aW9uID0gbG9sY2F0aW9uKGxvY2F0aW9uKTtcblxuICAvL1xuICAvLyBFeHRyYWN0IHByb3RvY29sIGluZm9ybWF0aW9uIGJlZm9yZSBydW5uaW5nIHRoZSBpbnN0cnVjdGlvbnMuXG4gIC8vXG4gIGV4dHJhY3RlZCA9IGV4dHJhY3RQcm90b2NvbChhZGRyZXNzIHx8ICcnLCBsb2NhdGlvbik7XG4gIHJlbGF0aXZlID0gIWV4dHJhY3RlZC5wcm90b2NvbCAmJiAhZXh0cmFjdGVkLnNsYXNoZXM7XG4gIHVybC5zbGFzaGVzID0gZXh0cmFjdGVkLnNsYXNoZXMgfHwgcmVsYXRpdmUgJiYgbG9jYXRpb24uc2xhc2hlcztcbiAgdXJsLnByb3RvY29sID0gZXh0cmFjdGVkLnByb3RvY29sIHx8IGxvY2F0aW9uLnByb3RvY29sIHx8ICcnO1xuICBhZGRyZXNzID0gZXh0cmFjdGVkLnJlc3Q7XG5cbiAgLy9cbiAgLy8gV2hlbiB0aGUgYXV0aG9yaXR5IGNvbXBvbmVudCBpcyBhYnNlbnQgdGhlIFVSTCBzdGFydHMgd2l0aCBhIHBhdGhcbiAgLy8gY29tcG9uZW50LlxuICAvL1xuICBpZiAoXG4gICAgZXh0cmFjdGVkLnByb3RvY29sID09PSAnZmlsZTonICYmIChcbiAgICAgIGV4dHJhY3RlZC5zbGFzaGVzQ291bnQgIT09IDIgfHwgd2luZG93c0RyaXZlTGV0dGVyLnRlc3QoYWRkcmVzcykpIHx8XG4gICAgKCFleHRyYWN0ZWQuc2xhc2hlcyAmJlxuICAgICAgKGV4dHJhY3RlZC5wcm90b2NvbCB8fFxuICAgICAgICBleHRyYWN0ZWQuc2xhc2hlc0NvdW50IDwgMiB8fFxuICAgICAgICAhaXNTcGVjaWFsKHVybC5wcm90b2NvbCkpKVxuICApIHtcbiAgICBpbnN0cnVjdGlvbnNbM10gPSBbLyguKikvLCAncGF0aG5hbWUnXTtcbiAgfVxuXG4gIGZvciAoOyBpIDwgaW5zdHJ1Y3Rpb25zLmxlbmd0aDsgaSsrKSB7XG4gICAgaW5zdHJ1Y3Rpb24gPSBpbnN0cnVjdGlvbnNbaV07XG5cbiAgICBpZiAodHlwZW9mIGluc3RydWN0aW9uID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBhZGRyZXNzID0gaW5zdHJ1Y3Rpb24oYWRkcmVzcywgdXJsKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIHBhcnNlID0gaW5zdHJ1Y3Rpb25bMF07XG4gICAga2V5ID0gaW5zdHJ1Y3Rpb25bMV07XG5cbiAgICBpZiAocGFyc2UgIT09IHBhcnNlKSB7XG4gICAgICB1cmxba2V5XSA9IGFkZHJlc3M7XG4gICAgfSBlbHNlIGlmICgnc3RyaW5nJyA9PT0gdHlwZW9mIHBhcnNlKSB7XG4gICAgICBpbmRleCA9IHBhcnNlID09PSAnQCdcbiAgICAgICAgPyBhZGRyZXNzLmxhc3RJbmRleE9mKHBhcnNlKVxuICAgICAgICA6IGFkZHJlc3MuaW5kZXhPZihwYXJzZSk7XG5cbiAgICAgIGlmICh+aW5kZXgpIHtcbiAgICAgICAgaWYgKCdudW1iZXInID09PSB0eXBlb2YgaW5zdHJ1Y3Rpb25bMl0pIHtcbiAgICAgICAgICB1cmxba2V5XSA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgICAgIGFkZHJlc3MgPSBhZGRyZXNzLnNsaWNlKGluZGV4ICsgaW5zdHJ1Y3Rpb25bMl0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHVybFtrZXldID0gYWRkcmVzcy5zbGljZShpbmRleCk7XG4gICAgICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICgoaW5kZXggPSBwYXJzZS5leGVjKGFkZHJlc3MpKSkge1xuICAgICAgdXJsW2tleV0gPSBpbmRleFsxXTtcbiAgICAgIGFkZHJlc3MgPSBhZGRyZXNzLnNsaWNlKDAsIGluZGV4LmluZGV4KTtcbiAgICB9XG5cbiAgICB1cmxba2V5XSA9IHVybFtrZXldIHx8IChcbiAgICAgIHJlbGF0aXZlICYmIGluc3RydWN0aW9uWzNdID8gbG9jYXRpb25ba2V5XSB8fCAnJyA6ICcnXG4gICAgKTtcblxuICAgIC8vXG4gICAgLy8gSG9zdG5hbWUsIGhvc3QgYW5kIHByb3RvY29sIHNob3VsZCBiZSBsb3dlcmNhc2VkIHNvIHRoZXkgY2FuIGJlIHVzZWQgdG9cbiAgICAvLyBjcmVhdGUgYSBwcm9wZXIgYG9yaWdpbmAuXG4gICAgLy9cbiAgICBpZiAoaW5zdHJ1Y3Rpb25bNF0pIHVybFtrZXldID0gdXJsW2tleV0udG9Mb3dlckNhc2UoKTtcbiAgfVxuXG4gIC8vXG4gIC8vIEFsc28gcGFyc2UgdGhlIHN1cHBsaWVkIHF1ZXJ5IHN0cmluZyBpbiB0byBhbiBvYmplY3QuIElmIHdlJ3JlIHN1cHBsaWVkXG4gIC8vIHdpdGggYSBjdXN0b20gcGFyc2VyIGFzIGZ1bmN0aW9uIHVzZSB0aGF0IGluc3RlYWQgb2YgdGhlIGRlZmF1bHQgYnVpbGQtaW5cbiAgLy8gcGFyc2VyLlxuICAvL1xuICBpZiAocGFyc2VyKSB1cmwucXVlcnkgPSBwYXJzZXIodXJsLnF1ZXJ5KTtcblxuICAvL1xuICAvLyBJZiB0aGUgVVJMIGlzIHJlbGF0aXZlLCByZXNvbHZlIHRoZSBwYXRobmFtZSBhZ2FpbnN0IHRoZSBiYXNlIFVSTC5cbiAgLy9cbiAgaWYgKFxuICAgICAgcmVsYXRpdmVcbiAgICAmJiBsb2NhdGlvbi5zbGFzaGVzXG4gICAgJiYgdXJsLnBhdGhuYW1lLmNoYXJBdCgwKSAhPT0gJy8nXG4gICAgJiYgKHVybC5wYXRobmFtZSAhPT0gJycgfHwgbG9jYXRpb24ucGF0aG5hbWUgIT09ICcnKVxuICApIHtcbiAgICB1cmwucGF0aG5hbWUgPSByZXNvbHZlKHVybC5wYXRobmFtZSwgbG9jYXRpb24ucGF0aG5hbWUpO1xuICB9XG5cbiAgLy9cbiAgLy8gRGVmYXVsdCB0byBhIC8gZm9yIHBhdGhuYW1lIGlmIG5vbmUgZXhpc3RzLiBUaGlzIG5vcm1hbGl6ZXMgdGhlIFVSTFxuICAvLyB0byBhbHdheXMgaGF2ZSBhIC9cbiAgLy9cbiAgaWYgKHVybC5wYXRobmFtZS5jaGFyQXQoMCkgIT09ICcvJyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSkge1xuICAgIHVybC5wYXRobmFtZSA9ICcvJyArIHVybC5wYXRobmFtZTtcbiAgfVxuXG4gIC8vXG4gIC8vIFdlIHNob3VsZCBub3QgYWRkIHBvcnQgbnVtYmVycyBpZiB0aGV5IGFyZSBhbHJlYWR5IHRoZSBkZWZhdWx0IHBvcnQgbnVtYmVyXG4gIC8vIGZvciBhIGdpdmVuIHByb3RvY29sLiBBcyB0aGUgaG9zdCBhbHNvIGNvbnRhaW5zIHRoZSBwb3J0IG51bWJlciB3ZSdyZSBnb2luZ1xuICAvLyBvdmVycmlkZSBpdCB3aXRoIHRoZSBob3N0bmFtZSB3aGljaCBjb250YWlucyBubyBwb3J0IG51bWJlci5cbiAgLy9cbiAgaWYgKCFyZXF1aXJlZCh1cmwucG9ydCwgdXJsLnByb3RvY29sKSkge1xuICAgIHVybC5ob3N0ID0gdXJsLmhvc3RuYW1lO1xuICAgIHVybC5wb3J0ID0gJyc7XG4gIH1cblxuICAvL1xuICAvLyBQYXJzZSBkb3duIHRoZSBgYXV0aGAgZm9yIHRoZSB1c2VybmFtZSBhbmQgcGFzc3dvcmQuXG4gIC8vXG4gIHVybC51c2VybmFtZSA9IHVybC5wYXNzd29yZCA9ICcnO1xuXG4gIGlmICh1cmwuYXV0aCkge1xuICAgIGluZGV4ID0gdXJsLmF1dGguaW5kZXhPZignOicpO1xuXG4gICAgaWYgKH5pbmRleCkge1xuICAgICAgdXJsLnVzZXJuYW1lID0gdXJsLmF1dGguc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwudXNlcm5hbWUpKTtcblxuICAgICAgdXJsLnBhc3N3b3JkID0gdXJsLmF1dGguc2xpY2UoaW5kZXggKyAxKTtcbiAgICAgIHVybC5wYXNzd29yZCA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnBhc3N3b3JkKSlcbiAgICB9IGVsc2Uge1xuICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwuYXV0aCkpO1xuICAgIH1cblxuICAgIHVybC5hdXRoID0gdXJsLnBhc3N3b3JkID8gdXJsLnVzZXJuYW1lICsnOicrIHVybC5wYXNzd29yZCA6IHVybC51c2VybmFtZTtcbiAgfVxuXG4gIHVybC5vcmlnaW4gPSB1cmwucHJvdG9jb2wgIT09ICdmaWxlOicgJiYgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgJiYgdXJsLmhvc3RcbiAgICA/IHVybC5wcm90b2NvbCArJy8vJysgdXJsLmhvc3RcbiAgICA6ICdudWxsJztcblxuICAvL1xuICAvLyBUaGUgaHJlZiBpcyBqdXN0IHRoZSBjb21waWxlZCByZXN1bHQuXG4gIC8vXG4gIHVybC5ocmVmID0gdXJsLnRvU3RyaW5nKCk7XG59XG5cbi8qKlxuICogVGhpcyBpcyBjb252ZW5pZW5jZSBtZXRob2QgZm9yIGNoYW5naW5nIHByb3BlcnRpZXMgaW4gdGhlIFVSTCBpbnN0YW5jZSB0b1xuICogaW5zdXJlIHRoYXQgdGhleSBhbGwgcHJvcGFnYXRlIGNvcnJlY3RseS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcGFydCAgICAgICAgICBQcm9wZXJ0eSB3ZSBuZWVkIHRvIGFkanVzdC5cbiAqIEBwYXJhbSB7TWl4ZWR9IHZhbHVlICAgICAgICAgIFRoZSBuZXdseSBhc3NpZ25lZCB2YWx1ZS5cbiAqIEBwYXJhbSB7Qm9vbGVhbnxGdW5jdGlvbn0gZm4gIFdoZW4gc2V0dGluZyB0aGUgcXVlcnksIGl0IHdpbGwgYmUgdGhlIGZ1bmN0aW9uXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VkIHRvIHBhcnNlIHRoZSBxdWVyeS5cbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFdoZW4gc2V0dGluZyB0aGUgcHJvdG9jb2wsIGRvdWJsZSBzbGFzaCB3aWxsIGJlXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZW1vdmVkIGZyb20gdGhlIGZpbmFsIHVybCBpZiBpdCBpcyB0cnVlLlxuICogQHJldHVybnMge1VSTH0gVVJMIGluc3RhbmNlIGZvciBjaGFpbmluZy5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gc2V0KHBhcnQsIHZhbHVlLCBmbikge1xuICB2YXIgdXJsID0gdGhpcztcblxuICBzd2l0Y2ggKHBhcnQpIHtcbiAgICBjYXNlICdxdWVyeSc6XG4gICAgICBpZiAoJ3N0cmluZycgPT09IHR5cGVvZiB2YWx1ZSAmJiB2YWx1ZS5sZW5ndGgpIHtcbiAgICAgICAgdmFsdWUgPSAoZm4gfHwgcXMucGFyc2UpKHZhbHVlKTtcbiAgICAgIH1cblxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3BvcnQnOlxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG5cbiAgICAgIGlmICghcmVxdWlyZWQodmFsdWUsIHVybC5wcm90b2NvbCkpIHtcbiAgICAgICAgdXJsLmhvc3QgPSB1cmwuaG9zdG5hbWU7XG4gICAgICAgIHVybFtwYXJ0XSA9ICcnO1xuICAgICAgfSBlbHNlIGlmICh2YWx1ZSkge1xuICAgICAgICB1cmwuaG9zdCA9IHVybC5ob3N0bmFtZSArJzonKyB2YWx1ZTtcbiAgICAgIH1cblxuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdob3N0bmFtZSc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKHVybC5wb3J0KSB2YWx1ZSArPSAnOicrIHVybC5wb3J0O1xuICAgICAgdXJsLmhvc3QgPSB2YWx1ZTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAnaG9zdCc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKHBvcnQudGVzdCh2YWx1ZSkpIHtcbiAgICAgICAgdmFsdWUgPSB2YWx1ZS5zcGxpdCgnOicpO1xuICAgICAgICB1cmwucG9ydCA9IHZhbHVlLnBvcCgpO1xuICAgICAgICB1cmwuaG9zdG5hbWUgPSB2YWx1ZS5qb2luKCc6Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmwuaG9zdG5hbWUgPSB2YWx1ZTtcbiAgICAgICAgdXJsLnBvcnQgPSAnJztcbiAgICAgIH1cblxuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdwcm90b2NvbCc6XG4gICAgICB1cmwucHJvdG9jb2wgPSB2YWx1ZS50b0xvd2VyQ2FzZSgpO1xuICAgICAgdXJsLnNsYXNoZXMgPSAhZm47XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3BhdGhuYW1lJzpcbiAgICBjYXNlICdoYXNoJzpcbiAgICAgIGlmICh2YWx1ZSkge1xuICAgICAgICB2YXIgY2hhciA9IHBhcnQgPT09ICdwYXRobmFtZScgPyAnLycgOiAnIyc7XG4gICAgICAgIHVybFtwYXJ0XSA9IHZhbHVlLmNoYXJBdCgwKSAhPT0gY2hhciA/IGNoYXIgKyB2YWx1ZSA6IHZhbHVlO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG4gICAgICB9XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3VzZXJuYW1lJzpcbiAgICBjYXNlICdwYXNzd29yZCc6XG4gICAgICB1cmxbcGFydF0gPSBlbmNvZGVVUklDb21wb25lbnQodmFsdWUpO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdhdXRoJzpcbiAgICAgIHZhciBpbmRleCA9IHZhbHVlLmluZGV4T2YoJzonKTtcblxuICAgICAgaWYgKH5pbmRleCkge1xuICAgICAgICB1cmwudXNlcm5hbWUgPSB2YWx1ZS5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnVzZXJuYW1lKSk7XG5cbiAgICAgICAgdXJsLnBhc3N3b3JkID0gdmFsdWUuc2xpY2UoaW5kZXggKyAxKTtcbiAgICAgICAgdXJsLnBhc3N3b3JkID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwucGFzc3dvcmQpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodmFsdWUpKTtcbiAgICAgIH1cbiAgfVxuXG4gIGZvciAodmFyIGkgPSAwOyBpIDwgcnVsZXMubGVuZ3RoOyBpKyspIHtcbiAgICB2YXIgaW5zID0gcnVsZXNbaV07XG5cbiAgICBpZiAoaW5zWzRdKSB1cmxbaW5zWzFdXSA9IHVybFtpbnNbMV1dLnRvTG93ZXJDYXNlKCk7XG4gIH1cblxuICB1cmwuYXV0aCA9IHVybC5wYXNzd29yZCA/IHVybC51c2VybmFtZSArJzonKyB1cmwucGFzc3dvcmQgOiB1cmwudXNlcm5hbWU7XG5cbiAgdXJsLm9yaWdpbiA9IHVybC5wcm90b2NvbCAhPT0gJ2ZpbGU6JyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJiB1cmwuaG9zdFxuICAgID8gdXJsLnByb3RvY29sICsnLy8nKyB1cmwuaG9zdFxuICAgIDogJ251bGwnO1xuXG4gIHVybC5ocmVmID0gdXJsLnRvU3RyaW5nKCk7XG5cbiAgcmV0dXJuIHVybDtcbn1cblxuLyoqXG4gKiBUcmFuc2Zvcm0gdGhlIHByb3BlcnRpZXMgYmFjayBpbiB0byBhIHZhbGlkIGFuZCBmdWxsIFVSTCBzdHJpbmcuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gc3RyaW5naWZ5IE9wdGlvbmFsIHF1ZXJ5IHN0cmluZ2lmeSBmdW5jdGlvbi5cbiAqIEByZXR1cm5zIHtTdHJpbmd9IENvbXBpbGVkIHZlcnNpb24gb2YgdGhlIFVSTC5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gdG9TdHJpbmcoc3RyaW5naWZ5KSB7XG4gIGlmICghc3RyaW5naWZ5IHx8ICdmdW5jdGlvbicgIT09IHR5cGVvZiBzdHJpbmdpZnkpIHN0cmluZ2lmeSA9IHFzLnN0cmluZ2lmeTtcblxuICB2YXIgcXVlcnlcbiAgICAsIHVybCA9IHRoaXNcbiAgICAsIGhvc3QgPSB1cmwuaG9zdFxuICAgICwgcHJvdG9jb2wgPSB1cmwucHJvdG9jb2w7XG5cbiAgaWYgKHByb3RvY29sICYmIHByb3RvY29sLmNoYXJBdChwcm90b2NvbC5sZW5ndGggLSAxKSAhPT0gJzonKSBwcm90b2NvbCArPSAnOic7XG5cbiAgdmFyIHJlc3VsdCA9XG4gICAgcHJvdG9jb2wgK1xuICAgICgodXJsLnByb3RvY29sICYmIHVybC5zbGFzaGVzKSB8fCBpc1NwZWNpYWwodXJsLnByb3RvY29sKSA/ICcvLycgOiAnJyk7XG5cbiAgaWYgKHVybC51c2VybmFtZSkge1xuICAgIHJlc3VsdCArPSB1cmwudXNlcm5hbWU7XG4gICAgaWYgKHVybC5wYXNzd29yZCkgcmVzdWx0ICs9ICc6JysgdXJsLnBhc3N3b3JkO1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH0gZWxzZSBpZiAodXJsLnBhc3N3b3JkKSB7XG4gICAgcmVzdWx0ICs9ICc6JysgdXJsLnBhc3N3b3JkO1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH0gZWxzZSBpZiAoXG4gICAgdXJsLnByb3RvY29sICE9PSAnZmlsZTonICYmXG4gICAgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgJiZcbiAgICAhaG9zdCAmJlxuICAgIHVybC5wYXRobmFtZSAhPT0gJy8nXG4gICkge1xuICAgIC8vXG4gICAgLy8gQWRkIGJhY2sgdGhlIGVtcHR5IHVzZXJpbmZvLCBvdGhlcndpc2UgdGhlIG9yaWdpbmFsIGludmFsaWQgVVJMXG4gICAgLy8gbWlnaHQgYmUgdHJhbnNmb3JtZWQgaW50byBhIHZhbGlkIG9uZSB3aXRoIGB1cmwucGF0aG5hbWVgIGFzIGhvc3QuXG4gICAgLy9cbiAgICByZXN1bHQgKz0gJ0AnO1xuICB9XG5cbiAgLy9cbiAgLy8gVHJhaWxpbmcgY29sb24gaXMgcmVtb3ZlZCBmcm9tIGB1cmwuaG9zdGAgd2hlbiBpdCBpcyBwYXJzZWQuIElmIGl0IHN0aWxsXG4gIC8vIGVuZHMgd2l0aCBhIGNvbG9uLCB0aGVuIGFkZCBiYWNrIHRoZSB0cmFpbGluZyBjb2xvbiB0aGF0IHdhcyByZW1vdmVkLiBUaGlzXG4gIC8vIHByZXZlbnRzIGFuIGludmFsaWQgVVJMIGZyb20gYmVpbmcgdHJhbnNmb3JtZWQgaW50byBhIHZhbGlkIG9uZS5cbiAgLy9cbiAgaWYgKGhvc3RbaG9zdC5sZW5ndGggLSAxXSA9PT0gJzonIHx8IChwb3J0LnRlc3QodXJsLmhvc3RuYW1lKSAmJiAhdXJsLnBvcnQpKSB7XG4gICAgaG9zdCArPSAnOic7XG4gIH1cblxuICByZXN1bHQgKz0gaG9zdCArIHVybC5wYXRobmFtZTtcblxuICBxdWVyeSA9ICdvYmplY3QnID09PSB0eXBlb2YgdXJsLnF1ZXJ5ID8gc3RyaW5naWZ5KHVybC5xdWVyeSkgOiB1cmwucXVlcnk7XG4gIGlmIChxdWVyeSkgcmVzdWx0ICs9ICc/JyAhPT0gcXVlcnkuY2hhckF0KDApID8gJz8nKyBxdWVyeSA6IHF1ZXJ5O1xuXG4gIGlmICh1cmwuaGFzaCkgcmVzdWx0ICs9IHVybC5oYXNoO1xuXG4gIHJldHVybiByZXN1bHQ7XG59XG5cblVybC5wcm90b3R5cGUgPSB7IHNldDogc2V0LCB0b1N0cmluZzogdG9TdHJpbmcgfTtcblxuLy9cbi8vIEV4cG9zZSB0aGUgVVJMIHBhcnNlciBhbmQgc29tZSBhZGRpdGlvbmFsIHByb3BlcnRpZXMgdGhhdCBtaWdodCBiZSB1c2VmdWwgZm9yXG4vLyBvdGhlcnMgb3IgdGVzdGluZy5cbi8vXG5VcmwuZXh0cmFjdFByb3RvY29sID0gZXh0cmFjdFByb3RvY29sO1xuVXJsLmxvY2F0aW9uID0gbG9sY2F0aW9uO1xuVXJsLnRyaW1MZWZ0ID0gdHJpbUxlZnQ7XG5VcmwucXMgPSBxcztcblxubW9kdWxlLmV4cG9ydHMgPSBVcmw7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmpvaW4gPSBleHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSB2b2lkIDA7XG5jb25zdCBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2Vuc3VyZVwiKTtcbmNvbnN0IHFzXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInFzXCIpKTtcbmNvbnN0IHVybF9wYXJzZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJ1cmwtcGFyc2VcIikpO1xuLyoqXG4gKiBIZWxwZXIgdG8gY3JlYXRlIGEgbmV3IFVSTCBieSBhcHBlbmRpbmcgcGFyYW1ldGVycyB0byBhIGJhc2UgVVJMLlxuICpcbiAqIFRoZSBpbnB1dCBVUkwgbWF5IG9yIG1heSBub3QgaGF2aW5nIGV4aXN0aW5nIHBhcmFtZXRlcnMuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogLy8gUmV0dXJucyBgXCIvc29tZUFwaS9zb21lRW5kcG9pbnQ/dG9rZW49YXNkZiZsaW1pdD01XCJgXG4gKiBsZXQgdXJsID0gd2l0aFF1ZXJ5UGFyYW1zKFwiL3NvbWVBcGkvc29tZUVuZHBvaW50XCIsIHt0b2tlbjogXCJhc2RmXCIsIGxpbWl0OiA1fSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gd2l0aFF1ZXJ5UGFyYW1zKHVybCwgcGFyYW1zKSB7XG4gICAgaWYgKCFwYXJhbXMpIHtcbiAgICAgICAgcmV0dXJuIHVybDtcbiAgICB9XG4gICAgY29uc3QgcGFyc2VkVXJsID0gKDAsIHVybF9wYXJzZV8xLmRlZmF1bHQpKHVybCk7XG4gICAgLy8gTWVyZ2UgdGhlIHBhcmFtcyB0b2dldGhlclxuICAgIGNvbnN0IHVwZGF0ZWRQYXJhbXMgPSBPYmplY3QuYXNzaWduKHt9LCBxc18xLmRlZmF1bHQucGFyc2UocGFyc2VkVXJsLnF1ZXJ5LCB7IGlnbm9yZVF1ZXJ5UHJlZml4OiB0cnVlIH0pLCBwYXJhbXMpO1xuICAgIHBhcnNlZFVybC5zZXQoJ3F1ZXJ5JywgcXNfMS5kZWZhdWx0LnN0cmluZ2lmeShKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KHVwZGF0ZWRQYXJhbXMpKSwgeyBhZGRRdWVyeVByZWZpeDogdHJ1ZSB9KSk7XG4gICAgcmV0dXJuIHBhcnNlZFVybC50b1N0cmluZygpO1xufVxuZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSB3aXRoUXVlcnlQYXJhbXM7XG4vKipcbiAqIEhlbHBlciB0byB0YWtlIGEgVVJMIHN0cmluZyBhbmQgcmV0dXJuIHRoZSBwYXJhbWV0ZXJzIChpZiBhbnkpIGFzIGEgSmF2YVNjcmlwdCBvYmplY3QuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogLy8gUmV0dXJucyBge3Rva2VuOiBcImFzZGZcIiwgbGltaXQ6IFwiNVwifWBcbiAqIGxldCBwYXJhbXMgPSBnZXRRdWVyeVBhcmFtcyhcIi9zb21lQXBpL3NvbWVFbmRwb2ludD90b2tlbj1hc2RmJmxpbWl0PTVcIik7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gZ2V0UXVlcnlQYXJhbXModXJsKSB7XG4gICAgY29uc3QgcGFyc2VkVXJsID0gKDAsIHVybF9wYXJzZV8xLmRlZmF1bHQpKHVybCk7XG4gICAgLy8gTWVyZ2UgdGhlIHBhcmFtcyB0b2dldGhlclxuICAgIHJldHVybiBxc18xLmRlZmF1bHQucGFyc2UocGFyc2VkVXJsLnF1ZXJ5LCB7IGlnbm9yZVF1ZXJ5UHJlZml4OiB0cnVlIH0pO1xufVxuZXhwb3J0cy5nZXRRdWVyeVBhcmFtcyA9IGdldFF1ZXJ5UGFyYW1zO1xuLyoqXG4gKiBKb2lucyBhbGwgdGhlIHRva2VucyBpbnRvIGEgc2luZ2xlIFVSTCBzdHJpbmcgc2VwYXJhdGVkIGJ5ICcvJy4gWmVybyBsZW5ndGggdG9rZW5zIGNhdXNlIGVycm9ycy5cbiAqIEBwYXJhbSB0b2tlbnMgWmVybyBvciBtb3JlIHRva2VucyB0byBiZSBjb21iaW5lZC4gSWYgdG9rZW4gZG9lc24ndCBlbmQgd2l0aCAnLycsIG9uZSB3aWxsIGJlIGFkZGVkIGFzIHRoZSBzZXBhcmF0b3JcbiAqL1xuZnVuY3Rpb24gam9pbiguLi50b2tlbnMpIHtcbiAgICBpZiAoIXRva2VucyB8fCAhdG9rZW5zLmxlbmd0aCkge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuICAgIGNvbnN0IGNvbWJpbmVkVG9rZW5zID0gW107XG4gICAgZm9yIChjb25zdCB0b2tlbiBvZiB0b2tlbnMpIHtcbiAgICAgICAgKDAsIGVuc3VyZV8xLmVuc3VyZU5vbkVtcHR5U3RyaW5nKSh0b2tlbik7XG4gICAgICAgIGlmIChjb21iaW5lZFRva2Vucy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2godG9rZW4pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgLy8gRW5zdXJlIHRva2VucyAob3RoZXIgdGhhbiB0aGUgZmlyc3QpIGRvbid0IGhhdmUgbGVhZGluZyBzbGFzaGVzXG4gICAgICAgICAgICBjb21iaW5lZFRva2Vucy5wdXNoKHRva2VuLnJlcGxhY2UoL15cXC8rLywgJycpKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRva2VuLmVuZHNXaXRoKCcvJykpIHtcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2goJy8nKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBjb21iaW5lZCA9IGNvbWJpbmVkVG9rZW5zLmpvaW4oJycpO1xuICAgIGlmICghdG9rZW5zW3Rva2Vucy5sZW5ndGggLSAxXS5lbmRzV2l0aCgnLycpKSB7XG4gICAgICAgIC8vIFVzZXIgZGlkbid0IHByb3ZpZGUgdG9rZW4gd2l0aCAvLCBzdHJpcCBvdXQgdGhlIGxhc3Qgb25lXG4gICAgICAgIHJldHVybiBjb21iaW5lZC5zbGljZSgwLCBjb21iaW5lZC5sZW5ndGggLSAxKTtcbiAgICB9XG4gICAgcmV0dXJuIGNvbWJpbmVkO1xufVxuZXhwb3J0cy5qb2luID0gam9pbjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIgPSBleHBvcnRzLnVudHJhbnNmb3JtS2V5cyA9IGV4cG9ydHMudW50cmFuc2Zvcm1Cb2R5ID0gZXhwb3J0cy50cmFuc2Zvcm1Cb2R5ID0gZXhwb3J0cy5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyID0gdm9pZCAwO1xuY29uc3QgY2xvbmVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiY2xvbmVcIikpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgdXJsXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbmZ1bmN0aW9uIGdlbmVyYXRlUGFyYW1NYXAoa2V5cywgbmFtZVRvVmFsdWVNYXAsIG9wdGlvbmFsTmFtZXMpIHtcbiAgICBjb25zdCBtYXAgPSB7fTtcbiAgICBrZXlzLmZvckVhY2goa2V5ID0+IHtcbiAgICAgICAgbGV0IHZhbCA9IG5hbWVUb1ZhbHVlTWFwW2tleV07XG4gICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgaWYgKG9wdGlvbmFsTmFtZXMgJiYgb3B0aW9uYWxOYW1lcy5oYXMoa2V5KSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIE5ldmVyIHBhc3MgdW5kZWZpbmVkO1xuICAgICAgICAgICAgdmFsID0gJyc7XG4gICAgICAgIH1cbiAgICAgICAgbWFwW2tleV0gPSB2YWw7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1hcDtcbn1cbmZ1bmN0aW9uIGdlbmVyYXRlUXVlcnlQYXJhbU1hcChrZXlzLCBuYW1lVG9WYWx1ZU1hcCwgb3B0aW9uYWxOYW1lcykge1xuICAgIGNvbnN0IG1hcCA9IHt9O1xuICAgIGtleXMuZm9yRWFjaChrZXkgPT4ge1xuICAgICAgICBsZXQgdmFsID0gbmFtZVRvVmFsdWVNYXBba2V5XTtcbiAgICAgICAgaWYgKHR5cGVvZiB2YWwgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBpZiAob3B0aW9uYWxOYW1lcyAmJiBvcHRpb25hbE5hbWVzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gTmV2ZXIgcGFzcyB1bmRlZmluZWQ7XG4gICAgICAgICAgICB2YWwgPSAnJztcbiAgICAgICAgfVxuICAgICAgICBtYXBba2V5XSA9IGVuY29kZVVSSUNvbXBvbmVudChTdHJpbmcodmFsKSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1hcDtcbn1cbi8vIEEgcXVpY2sgaW1wbGVtZW5hdGlvbiBvZiBzdHJpbmctdGVtcGxhdGUuIE5lZWQgdG8gcmVtb3ZlIHRoZSBwYWNrYWdlIGJlY2F1c2UgaXQgdXNlcyB0aGVcbi8vIGBuZXcgRnVuY3Rpb24oPGNvZGU+KWAgc3ludGF4LlxuZnVuY3Rpb24gZm9ybWF0U3RyaW5nKHRlbXBsYXRlLCBwYXJhbXMpIHtcbiAgICBsZXQgcmVzdWx0ID0gdGVtcGxhdGU7XG4gICAgZm9yIChjb25zdCBba2V5LCB2YWx1ZV0gb2YgT2JqZWN0LmVudHJpZXMocGFyYW1zKSkge1xuICAgICAgICByZXN1bHQgPSByZXN1bHQucmVwbGFjZShgeyR7a2V5fX1gLCB2YWx1ZSk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBnZW5lcmF0ZVJlcXVlc3RIYW5kbGVyKHJlcXVlc3QsIHBhcmFtZXRlcnMpIHtcbiAgICBjb25zdCB7IHVybCwgcXVlcnlQYXJhbXMsIG5hbWVNYXBwaW5nOiBwYXJhbU5hbWVNYXBwaW5nLCBib2R5VGVtcGxhdGUsIGJvZHlQYXJhbXMsIG1ldGhvZCwgaGVhZGVycywgdHJhbnNmb3JtcywgfSA9IHJlcXVlc3Q7XG4gICAgLy8gR2VuZXJhdGUgYSBtYXAgZnJvbSBpbmRleCB0byBuYW1lIHRoYXQgd2Ugd2lsbCB1c2UgdG8gYmluZCBhcmdzIHRvIHRoZSBhcHByb3ByaWF0ZSBzcG90cy5cbiAgICBjb25zdCBpbmRleFRvTmFtZU1hcCA9IG5ldyBNYXAoKTtcbiAgICBjb25zdCBuYW1lcyA9IG5ldyBTZXQoKTtcbiAgICBjb25zdCBvcHRpb25hbE5hbWVzID0gbmV3IFNldCgpO1xuICAgIC8vIFRPRE86IFJlbW92ZSB0aGlzIGNhc3Qgb25jZSBUUyB1bmRlcnN0YW5kcyBhbiBhcnJheSBvZiBzaXplIDAgaW4gdGhlIHR5cGVkZWYuXG4gICAgcGFyYW1ldGVycy5mb3JFYWNoKChhcmcsIGluZGV4KSA9PiB7XG4gICAgICAgIC8vIENvbnZlcnQgcGFyYW1ldGVyIG5hbWUgdG8gaW50ZXJuYWwgbmFtZSwgaWYgbmVjZXNzYXJ5LlxuICAgICAgICBjb25zdCBuYW1lID0gKHBhcmFtTmFtZU1hcHBpbmcgJiYgcGFyYW1OYW1lTWFwcGluZ1thcmcubmFtZV0pIHx8IGFyZy5uYW1lO1xuICAgICAgICBpZiAobmFtZXMuaGFzKG5hbWUpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYER1cGxpY2F0ZSBuYW1lICR7bmFtZX0gZGV0ZWN0ZWRgKTtcbiAgICAgICAgfVxuICAgICAgICBuYW1lcy5hZGQobmFtZSk7XG4gICAgICAgIGlmIChhcmcub3B0aW9uYWwpIHtcbiAgICAgICAgICAgIG9wdGlvbmFsTmFtZXMuYWRkKG5hbWUpO1xuICAgICAgICB9XG4gICAgICAgIGluZGV4VG9OYW1lTWFwLnNldChpbmRleCwgbmFtZSk7XG4gICAgfSk7XG4gICAgY29uc3QgaGFzUXVlcnlQYXJhbXMgPSBCb29sZWFuKHF1ZXJ5UGFyYW1zICYmIHF1ZXJ5UGFyYW1zLmxlbmd0aCk7XG4gICAgY29uc3QgaGFzQm9keVBhcmFtcyA9IEJvb2xlYW4oYm9keVBhcmFtcyAmJiBib2R5UGFyYW1zLmxlbmd0aCk7XG4gICAgcmV0dXJuIGZ1bmN0aW9uIHJlcXVlc3RIYW5kbGVyKHBhcmFtcykge1xuICAgICAgICBjb25zdCBuYW1lTWFwcGluZyA9IHt9O1xuICAgICAgICBwYXJhbXMuZm9yRWFjaCgocGFyYW0sIGluZGV4KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBwYXJhbU5hbWUgPSAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShpbmRleFRvTmFtZU1hcC5nZXQoaW5kZXgpKTtcbiAgICAgICAgICAgIGNvbnN0IHBhcmFtVHJhbnNmb3JtID0gdHJhbnNmb3JtcyA/IHRyYW5zZm9ybXNbcGFyYW1OYW1lXSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIGlmIChwYXJhbVRyYW5zZm9ybSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IHRyYW5zZm9ybVJlc3VsdCA9IHBhcmFtVHJhbnNmb3JtKHBhcmFtKTtcbiAgICAgICAgICAgICAgICBpZiAodHJhbnNmb3JtUmVzdWx0ICYmIHR5cGVvZiB0cmFuc2Zvcm1SZXN1bHQgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIE1lcmdlIHRoZXNlIHJlc3VsdHMgaW50byB0aGUgbmFtZSBtYXBwaW5nIHNpbmNlIHdlIGFyZSBzcGxheWluZyBvdXQgcmVzdWx0cy5cbiAgICAgICAgICAgICAgICAgICAgT2JqZWN0LmFzc2lnbihuYW1lTWFwcGluZywgdHJhbnNmb3JtUmVzdWx0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIG5hbWVNYXBwaW5nW3BhcmFtTmFtZV0gPSB0cmFuc2Zvcm1SZXN1bHQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgbmFtZU1hcHBpbmdbcGFyYW1OYW1lXSA9IHBhcmFtO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgLy8gV2UgZG9uJ3Qga25vdyBhIHByaW9yaSB3aGljaCBwYXJhbXMgYXJlIHVzZWQgd2l0aGluIHRoZSBVUkwsIHNvIGdlbmVyYXRlIGEgbWFwIGZvciBhbGwgb2YgdGhlbS5cbiAgICAgICAgY29uc3QgYmFzZVVybCA9IGZvcm1hdFN0cmluZyh1cmwsIGdlbmVyYXRlUXVlcnlQYXJhbU1hcChPYmplY3Qua2V5cyhuYW1lTWFwcGluZyksIG5hbWVNYXBwaW5nKSk7XG4gICAgICAgIGNvbnN0IGZ1bGxVcmwgPSBoYXNRdWVyeVBhcmFtc1xuICAgICAgICAgICAgPyAoMCwgdXJsXzEud2l0aFF1ZXJ5UGFyYW1zKShiYXNlVXJsLCBnZW5lcmF0ZVF1ZXJ5UGFyYW1NYXAoKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocXVlcnlQYXJhbXMpLCBuYW1lTWFwcGluZywgb3B0aW9uYWxOYW1lcykpXG4gICAgICAgICAgICA6IGJhc2VVcmw7XG4gICAgICAgIGxldCBib2R5O1xuICAgICAgICBpZiAoYm9keVRlbXBsYXRlKSB7XG4gICAgICAgICAgICBib2R5ID0gKDAsIGNsb25lXzEuZGVmYXVsdCkoYm9keVRlbXBsYXRlKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaGFzQm9keVBhcmFtcykge1xuICAgICAgICAgICAgY29uc3QgY3VycmVudEJvZHlQYXJhbXMgPSBnZW5lcmF0ZVBhcmFtTWFwKCgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKGJvZHlQYXJhbXMpLCBuYW1lTWFwcGluZywgb3B0aW9uYWxOYW1lcyk7XG4gICAgICAgICAgICAvLyBNZXJnZSB0aGUgcGFyYW0gaWYgbmVlZGVkLlxuICAgICAgICAgICAgYm9keSA9IGJvZHkgPyB7IC4uLmJvZHksIC4uLmN1cnJlbnRCb2R5UGFyYW1zIH0gOiBjdXJyZW50Qm9keVBhcmFtcztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdXJsOiBmdWxsVXJsLFxuICAgICAgICAgICAgbWV0aG9kLFxuICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgIEFjY2VwdDogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgLi4uaGVhZGVycyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBib2R5OiBib2R5ID8gSlNPTi5zdHJpbmdpZnkoYm9keSkgOiB1bmRlZmluZWQsXG4gICAgICAgIH07XG4gICAgfTtcbn1cbmV4cG9ydHMuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlciA9IGdlbmVyYXRlUmVxdWVzdEhhbmRsZXI7XG5mdW5jdGlvbiBtYXBLZXlzKG9iaiwgc2NoZW1hKSB7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzIH0gPSBzY2hlbWE7XG4gICAgLy8gTG9vayBhdCB0aGUgcHJvcGVydGllcyBvZiB0aGUgc2NoZW1hIGFuZCBpbnZlcnQgYW55IGtleXMgaWYgcHJlc2VudC5cbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBuZXcgTWFwKCk7XG4gICAgZm9yIChjb25zdCBrZXkgaW4gcHJvcGVydGllcykge1xuICAgICAgICBpZiAocHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShrZXkpICYmIHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KSB7XG4gICAgICAgICAgICBjb25zdCBmcm9tS2V5ID0gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1trZXldLmZyb21LZXkpO1xuICAgICAgICAgICAgcmVtYXBwZWRLZXlzLnNldChmcm9tS2V5LCBbLi4uKHJlbWFwcGVkS2V5cy5nZXQoZnJvbUtleSkgfHwgW10pLCBrZXldKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCByZW1hcHBlZE9iamVjdCA9IHt9O1xuICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICBpZiAoIW9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBtYXBwZWRLZXlzID0gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IFtrZXldO1xuICAgICAgICBmb3IgKGNvbnN0IG5ld0tleSBvZiBtYXBwZWRLZXlzKSB7XG4gICAgICAgICAgICBpZiAoIXNjaGVtYS5wcm9wZXJ0aWVzW25ld0tleV0gJiYgIXNjaGVtYS5pbmNsdWRlVW5rbm93blByb3BlcnRpZXMpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBtYXBwZWRLZXlzLmxlbmd0aCA+IDEgPyAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKG9ialtrZXldKSA6IG9ialtrZXldO1xuICAgICAgICAgICAgY29uc3Qga2V5U2NoZW1hID0gc2NoZW1hLnByb3BlcnRpZXNbbmV3S2V5XTtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IHJlbWFwcGVkT2JqZWN0W25ld0tleV07XG4gICAgICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShjdXJyZW50VmFsdWUpICYmICgwLCBzY2hlbWFfMS5pc0FycmF5KShrZXlTY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hLml0ZW1zKSkge1xuICAgICAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBjdXJyZW50VmFsdWUubWFwKHZhbCA9PiBtYXBLZXlzKHZhbCwga2V5U2NoZW1hLml0ZW1zKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmICh0eXBlb2YgY3VycmVudFZhbHVlID09PSAnb2JqZWN0JyAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKGtleVNjaGVtYSkpIHtcbiAgICAgICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gbWFwS2V5cyhjdXJyZW50VmFsdWUsIGtleVNjaGVtYSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlbWFwcGVkT2JqZWN0O1xufVxuZnVuY3Rpb24gdHJhbnNmb3JtQm9keShib2R5LCBzY2hlbWEpIHtcbiAgICBpZiAoKDAsIHNjaGVtYV8xLmlzQXJyYXkpKHNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgIGNvbnN0IG9iamVjdHMgPSBib2R5O1xuICAgICAgICBjb25zdCBtYXBwZWRPYmpzID0gb2JqZWN0cy5tYXAob2JqID0+IG1hcEtleXMob2JqLCBzY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgcmV0dXJuIG1hcHBlZE9ianM7XG4gICAgfVxuICAgIGlmICgoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpIHtcbiAgICAgICAgcmV0dXJuIG1hcEtleXMoYm9keSwgc2NoZW1hKTtcbiAgICB9XG4gICAgcmV0dXJuIGJvZHk7XG59XG5leHBvcnRzLnRyYW5zZm9ybUJvZHkgPSB0cmFuc2Zvcm1Cb2R5O1xuZnVuY3Rpb24gZ2V0VW5tYXBLZXlMb29rdXAoc2NoZW1hKSB7XG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gbmV3IE1hcCgpO1xuICAgIGlmICghKHNjaGVtYSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpKSB7XG4gICAgICAgIHJldHVybiByZW1hcHBlZEtleXM7XG4gICAgfVxuICAgIGNvbnN0IHsgcHJvcGVydGllcyB9ID0gc2NoZW1hO1xuICAgIGZvciAoY29uc3Qga2V5IGluIHByb3BlcnRpZXMpIHtcbiAgICAgICAgaWYgKHByb3BlcnRpZXMuaGFzT3duUHJvcGVydHkoa2V5KSAmJiBwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSkge1xuICAgICAgICAgICAgY29uc3QgZnJvbUtleSA9ICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KTtcbiAgICAgICAgICAgIHJlbWFwcGVkS2V5cy5zZXQoa2V5LCBmcm9tS2V5KTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRLZXlzO1xufVxuZnVuY3Rpb24gdW5tYXBLZXlzKG9iaiwgc2NoZW1hKSB7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG4gICAgLy8gTG9vayBhdCB0aGUgcHJvcGVydGllcyBvZiB0aGUgc2NoZW1hIGFuZCBpbnZlcnQgYW55IGtleXMgaWYgcHJlc2VudC5cbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWEpO1xuICAgIGNvbnN0IHJlbWFwcGVkT2JqZWN0ID0ge307XG4gICAgZm9yIChjb25zdCBrZXkgaW4gb2JqKSB7XG4gICAgICAgIGlmICghb2JqLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG5ld0tleSA9IHJlbWFwcGVkS2V5cy5nZXQoa2V5KSB8fCBrZXk7XG4gICAgICAgIGlmICghc2NoZW1hLnByb3BlcnRpZXNba2V5XSAmJiAhc2NoZW1hLmluY2x1ZGVVbmtub3duUHJvcGVydGllcykge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkob2JqW2tleV0pO1xuICAgICAgICBjb25zdCBrZXlTY2hlbWEgPSBzY2hlbWEucHJvcGVydGllc1trZXldO1xuICAgICAgICBjb25zdCBjdXJyZW50VmFsdWUgPSByZW1hcHBlZE9iamVjdFtuZXdLZXldO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShjdXJyZW50VmFsdWUpICYmICgwLCBzY2hlbWFfMS5pc0FycmF5KShrZXlTY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hLml0ZW1zKSkge1xuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IGN1cnJlbnRWYWx1ZS5tYXAodmFsID0+IHVubWFwS2V5cyh2YWwsIGtleVNjaGVtYS5pdGVtcykpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHR5cGVvZiBjdXJyZW50VmFsdWUgPT09ICdvYmplY3QnICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hKSkge1xuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IHVubWFwS2V5cyhjdXJyZW50VmFsdWUsIGtleVNjaGVtYSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlbWFwcGVkT2JqZWN0O1xufVxuZnVuY3Rpb24gdW50cmFuc2Zvcm1Cb2R5KGJvZHksIHNjaGVtYSkge1xuICAgIGlmICgoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgY29uc3Qgb2JqZWN0cyA9IGJvZHk7XG4gICAgICAgIGNvbnN0IG1hcHBlZE9ianMgPSBvYmplY3RzLm1hcChvYmogPT4gdW5tYXBLZXlzKG9iaiwgc2NoZW1hLml0ZW1zKSk7XG4gICAgICAgIHJldHVybiBtYXBwZWRPYmpzO1xuICAgIH1cbiAgICBpZiAoKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB1bm1hcEtleXMoYm9keSwgc2NoZW1hKTtcbiAgICB9XG4gICAgcmV0dXJuIGJvZHk7XG59XG5leHBvcnRzLnVudHJhbnNmb3JtQm9keSA9IHVudHJhbnNmb3JtQm9keTtcbi8qKlxuICogUmV2ZXJzZXMgdGhlIHRyYW5zZm9ybWF0aW9uIG9mIHNjaGVtYSBvYmplY3Qga2V5cyB0byB0aGUgdmFsdWVzIGV4cGVjdGVkIGJ5IHRoZSBwYWNrLlxuICogVXNlZnVsIHdoZW4gcGFzc2luZyBpbiBhIGxpc3Qgb2Yga2V5cyBmcm9tIENvZGEgLT4gUGFjaywgc3VjaCBhcyB3aGVuIHNlbmRpbmcgdGhlIGFnZ3JlZ2F0ZWRcbiAqIHN5bmMgdGFibGUgdXBkYXRlIHBheWxvYWQuXG4gKi9cbmZ1bmN0aW9uIHVudHJhbnNmb3JtS2V5cyhrZXlzLCBzY2hlbWEpIHtcbiAgICBjb25zdCBzY2hlbWFPYmplY3QgPSAoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykgPyBzY2hlbWEuaXRlbXMgOiBzY2hlbWE7XG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gZ2V0VW5tYXBLZXlMb29rdXAoc2NoZW1hT2JqZWN0KTtcbiAgICByZXR1cm4ga2V5cy5tYXAoa2V5ID0+IHJlbWFwcGVkS2V5cy5nZXQoa2V5KSB8fCBrZXkpO1xufVxuZXhwb3J0cy51bnRyYW5zZm9ybUtleXMgPSB1bnRyYW5zZm9ybUtleXM7XG5mdW5jdGlvbiBnZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcihyZXNwb25zZSkge1xuICAgIGNvbnN0IHsgcHJvamVjdEtleSB9ID0gcmVzcG9uc2U7XG4gICAgcmV0dXJuIGZ1bmN0aW9uIG9iamVjdFJlc3BvbnNlSGFuZGxlcihyZXNwKSB7XG4gICAgICAgIGNvbnN0IHsgYm9keSB9ID0gcmVzcDtcbiAgICAgICAgaWYgKHR5cGVvZiBib2R5ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgLy8gVGhpcyBpcyBhbiBlcnJvciwgd2UnbGwgZmxhZyBpdCBkdXJpbmcgdmFsaWRhdGlvbi5cbiAgICAgICAgICAgIHJldHVybiBib2R5O1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHByb2plY3RlZEJvZHkgPSBwcm9qZWN0S2V5ID8gYm9keVtwcm9qZWN0S2V5XSA6IGJvZHk7XG4gICAgICAgIHJldHVybiBwcm9qZWN0ZWRCb2R5O1xuICAgIH07XG59XG5leHBvcnRzLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyID0gZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhID0gZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBleHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBleHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gZXhwb3J0cy5tYWtlRHluYW1pY1N5bmNUYWJsZSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZUxlZ2FjeSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZSA9IGV4cG9ydHMubWFrZU9iamVjdEZvcm11bGEgPSBleHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMgPSBleHBvcnRzLnNpbXBsZUF1dG9jb21wbGV0ZSA9IGV4cG9ydHMubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEgPSBleHBvcnRzLm1ha2VNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHMgPSBleHBvcnRzLm1ha2VGb3JtdWxhID0gZXhwb3J0cy5tYWtlU3RyaW5nRm9ybXVsYSA9IGV4cG9ydHMubWFrZU51bWVyaWNGb3JtdWxhID0gZXhwb3J0cy5VcGRhdGVPdXRjb21lID0gZXhwb3J0cy5pc1N5bmNQYWNrRm9ybXVsYSA9IGV4cG9ydHMuaXNTdHJpbmdQYWNrRm9ybXVsYSA9IGV4cG9ydHMuaXNPYmplY3RQYWNrRm9ybXVsYSA9IGV4cG9ydHMuY2hlY2sgPSBleHBvcnRzLm1ha2VVc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5tYWtlRmlsZUFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlRmlsZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUltYWdlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VJbWFnZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUh0bWxBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUh0bWxQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VEYXRlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VEYXRlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlQm9vbGVhblBhcmFtZXRlciA9IGV4cG9ydHMubWFrZU51bWVyaWNBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZU51bWVyaWNQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VTdHJpbmdBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZVN0cmluZ1BhcmFtZXRlciA9IGV4cG9ydHMubWFrZVBhcmFtZXRlciA9IGV4cG9ydHMud3JhcEdldFNjaGVtYSA9IGV4cG9ydHMud3JhcE1ldGFkYXRhRnVuY3Rpb24gPSBleHBvcnRzLmlzRHluYW1pY1N5bmNUYWJsZSA9IGV4cG9ydHMuaXNVc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5SZXNwb25zZVNpemVUb29MYXJnZUVycm9yID0gZXhwb3J0cy5Hb29nbGVEd2RFcnJvciA9IGV4cG9ydHMuTWlzc2luZ1Njb3Blc0Vycm9yID0gZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBleHBvcnRzLlVzZXJWaXNpYmxlRXJyb3IgPSB2b2lkIDA7XG5jb25zdCBhcGlfdHlwZXNfMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18yID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfNCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc181ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzYgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGFwaV90eXBlc183ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzggPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGFwaV90eXBlc185ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgaGFuZGxlcl90ZW1wbGF0ZXNfMSA9IHJlcXVpcmUoXCIuL2hhbmRsZXJfdGVtcGxhdGVzXCIpO1xuY29uc3QgaGFuZGxlcl90ZW1wbGF0ZXNfMiA9IHJlcXVpcmUoXCIuL2hhbmRsZXJfdGVtcGxhdGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEwID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzExID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IHNjaGVtYV8zID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzQgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV82ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEyID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgbWlncmF0aW9uXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL21pZ3JhdGlvblwiKTtcbmNvbnN0IGFwaV90eXBlc18xMyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IHNjaGVtYV83ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuLyoqXG4gKiBBbiBlcnJvciB3aG9zZSBtZXNzYWdlIHdpbGwgYmUgc2hvd24gdG8gdGhlIGVuZCB1c2VyIGluIHRoZSBVSSB3aGVuIGl0IG9jY3Vycy5cbiAqIElmIGFuIGVycm9yIGlzIGVuY291bnRlcmVkIGluIGEgZm9ybXVsYSBhbmQgeW91IHdhbnQgdG8gZGVzY3JpYmUgdGhlIGVycm9yXG4gKiB0byB0aGUgZW5kIHVzZXIsIHRocm93IGEgVXNlclZpc2libGVFcnJvciB3aXRoIGEgdXNlci1mcmllbmRseSBtZXNzYWdlXG4gKiBhbmQgdGhlIENvZGEgVUkgd2lsbCBkaXNwbGF5IHRoZSBtZXNzYWdlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGlmICghdXJsLnN0YXJ0c1dpdGgoXCJodHRwczovL1wiKSkge1xuICogICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFwiUGxlYXNlIHByb3ZpZGUgYSB2YWxpZCB1cmwuXCIpO1xuICogfVxuICogYGBgXG4gKlxuICogQHNlZVxuICogLSBbSGFuZGxpbmcgZXJyb3JzIC0gVXNlci12aXNpYmxlIGVycm9yc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvZXJyb3JzLyN1c2VyLXZpc2libGUtZXJyb3JzKVxuICovXG5jbGFzcyBVc2VyVmlzaWJsZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKlxuICAgICAqIFVzZSB0byBjb25zdHJ1Y3QgYSB1c2VyLXZpc2libGUgZXJyb3IuXG4gICAgICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSwgaW50ZXJuYWxFcnJvcikge1xuICAgICAgICBzdXBlcihtZXNzYWdlKTtcbiAgICAgICAgLyoqIEBoaWRkZW4gKi9cbiAgICAgICAgdGhpcy5pc1VzZXJWaXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5pbnRlcm5hbEVycm9yID0gaW50ZXJuYWxFcnJvcjtcbiAgICB9XG59XG5leHBvcnRzLlVzZXJWaXNpYmxlRXJyb3IgPSBVc2VyVmlzaWJsZUVycm9yO1xuLy8gU3RhdHVzQ29kZUVycm9yIGlzIGEgc2ltcGxlIHZlcnNpb24gb2YgU3RhdHVzQ29kZUVycm9yIGluIHJlcXVlc3QtcHJvbWlzZSB0byBrZWVwIGJhY2t3YXJkcyBjb21wYXRpYmlsaXR5LlxuLy8gVGhpcyB0cmllcyB0byByZXBsaWNhdGUgaXRzIGV4YWN0IHN0cnVjdHVyZSwgbWFzc2FnaW5nIGFzIG5lY2Vzc2FyeSB0byBoYW5kbGUgdGhlIHZhcmlvdXMgdHJhbnNmb3Jtc1xuLy8gaW4gb3VyIHN0YWNrLlxuLy9cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9yZXF1ZXN0L3Byb21pc2UtY29yZS9ibG9iL21hc3Rlci9saWIvZXJyb3JzLmpzI0wyMlxuLyoqXG4gKiBBbiBlcnJvciB0aGF0IHdpbGwgYmUgdGhyb3duIGJ5IHtAbGluayBGZXRjaGVyLmZldGNofSB3aGVuIHRoZSBmZXRjaGVyIHJlc3BvbnNlIGhhcyBhblxuICogSFRUUCBzdGF0dXMgY29kZSBvZiA0MDAgb3IgZ3JlYXRlci5cbiAqXG4gKiBUaGlzIGNsYXNzIGxhcmdlbHkgbW9kZWxzIHRoZSBgU3RhdHVzQ29kZUVycm9yYCBmcm9tIHRoZSAobm93IGRlcHJlY2F0ZWQpIGByZXF1ZXN0LXByb21pc2VgIGxpYnJhcnksXG4gKiB3aGljaCBoYXMgYSBxdWlya3kgc3RydWN0dXJlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c1xuICogbGV0IHJlc3BvbnNlO1xuICogdHJ5IHtcbiAqICAgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICogICAgIG1ldGhvZDogXCJHRVRcIixcbiAqICAgICAvLyBPcGVuIHRoaXMgVVJMIGluIHlvdXIgYnJvd3NlciB0byBzZWUgd2hhdCB0aGUgZGF0YSBsb29rcyBsaWtlLlxuICogICAgIHVybDogXCJodHRwczovL2FwaS5hcnRpYy5lZHUvYXBpL3YxL2FydHdvcmtzLzEyM1wiLFxuICogICB9KTtcbiAqIH0gY2F0Y2ggKGVycm9yKSB7XG4gKiAgIC8vIElmIHRoZSByZXF1ZXN0IGZhaWxlZCBiZWNhdXNlIHRoZSBzZXJ2ZXIgcmV0dXJuZWQgYSAzMDArIHN0YXR1cyBjb2RlLlxuICogICBpZiAoY29kYS5TdGF0dXNDb2RlRXJyb3IuaXNTdGF0dXNDb2RlRXJyb3IoZXJyb3IpKSB7XG4gKiAgICAgLy8gQ2FzdCB0aGUgZXJyb3IgYXMgYSBTdGF0dXNDb2RlRXJyb3IsIGZvciBiZXR0ZXIgaW50ZWxsaXNlbnNlLlxuICogICAgIGxldCBzdGF0dXNFcnJvciA9IGVycm9yIGFzIGNvZGEuU3RhdHVzQ29kZUVycm9yO1xuICogICAgIC8vIElmIHRoZSBBUEkgcmV0dXJuZWQgYW4gZXJyb3IgbWVzc2FnZSBpbiB0aGUgYm9keSwgc2hvdyBpdCB0byB0aGUgdXNlci5cbiAqICAgICBsZXQgbWVzc2FnZSA9IHN0YXR1c0Vycm9yLmJvZHk/LmRldGFpbDtcbiAqICAgICBpZiAobWVzc2FnZSkge1xuICogICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihtZXNzYWdlKTtcbiAqICAgICB9XG4gKiAgIH1cbiAqICAgLy8gVGhlIHJlcXVlc3QgZmFpbGVkIGZvciBzb21lIG90aGVyIHJlYXNvbi4gUmUtdGhyb3cgdGhlIGVycm9yIHNvIHRoYXQgaXRcbiAqICAgLy8gYnViYmxlcyB1cC5cbiAqICAgdGhyb3cgZXJyb3I7XG4gKiB9XG4gKiBgYGBcbiAqXG4gKiBAc2VlIFtGZXRjaGluZyByZW1vdGUgZGF0YSAtIEVycm9yc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYmFzaWNzL2ZldGNoZXIvI2Vycm9ycylcbiAqL1xuY2xhc3MgU3RhdHVzQ29kZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3Ioc3RhdHVzQ29kZSwgYm9keSwgb3B0aW9ucywgcmVzcG9uc2UpIHtcbiAgICAgICAgc3VwZXIoYCR7c3RhdHVzQ29kZX0gLSAke0pTT04uc3RyaW5naWZ5KGJvZHkpfWApO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnU3RhdHVzQ29kZUVycm9yJztcbiAgICAgICAgdGhpcy5zdGF0dXNDb2RlID0gc3RhdHVzQ29kZTtcbiAgICAgICAgdGhpcy5ib2R5ID0gYm9keTtcbiAgICAgICAgdGhpcy5lcnJvciA9IGJvZHk7XG4gICAgICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gICAgICAgIGxldCByZXNwb25zZUJvZHkgPSByZXNwb25zZSA9PT0gbnVsbCB8fCByZXNwb25zZSA9PT0gdm9pZCAwID8gdm9pZCAwIDogcmVzcG9uc2UuYm9keTtcbiAgICAgICAgaWYgKHR5cGVvZiByZXNwb25zZUJvZHkgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAvLyBcInJlcXVlc3QtcHJvbWlzZVwiJ3MgZXJyb3IucmVzcG9uc2UuYm9keSBpcyBhbHdheXMgdGhlIG9yaWdpbmFsLCB1bnBhcnNlZCByZXNwb25zZSBib2R5LFxuICAgICAgICAgICAgLy8gd2hpbGUgb3VyIGZldGNoZXIgc2VydmljZSBtYXkgYXR0ZW1wdCBhIEpTT04ucGFyc2UgZm9yIGFueSByZXNwb25zZSBib2R5IGFuZCBhbHRlciB0aGUgYmVoYXZpb3IuXG4gICAgICAgICAgICAvLyBIZXJlIHdlIGF0dGVtcHQgdG8gcmVzdG9yZSB0aGUgb3JpZ2luYWwgcmVzcG9uc2UgYm9keSBmb3IgYSBmZXcgdjEgcGFja3MgY29tcGF0aWJpbGl0eS5cbiAgICAgICAgICAgIHJlc3BvbnNlQm9keSA9IEpTT04uc3RyaW5naWZ5KHJlc3BvbnNlQm9keSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZXNwb25zZSA9IHsgLi4ucmVzcG9uc2UsIGJvZHk6IHJlc3BvbnNlQm9keSB9O1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgU3RhdHVzQ29kZUVycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNTdGF0dXNDb2RlRXJyb3IoZXJyKSB7XG4gICAgICAgIHJldHVybiAnbmFtZScgaW4gZXJyICYmIGVyci5uYW1lID09PSBTdGF0dXNDb2RlRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLlN0YXR1c0NvZGVFcnJvciA9IFN0YXR1c0NvZGVFcnJvcjtcbi8qKlxuICogVGhyb3cgdGhpcyBlcnJvciBpZiB0aGUgdXNlciBuZWVkcyB0byByZS1hdXRoZW50aWNhdGUgdG8gZ2FpbiBPQXV0aCBzY29wZXMgdGhhdCBoYXZlIGJlZW4gYWRkZWRcbiAqIHRvIHRoZSBwYWNrIHNpbmNlIHRoZWlyIGNvbm5lY3Rpb24gd2FzIGNyZWF0ZWQsIG9yIHNjb3BlcyB0aGF0IGFyZSBzcGVjaWZpYyB0byBhIGNlcnRhaW4gZm9ybXVsYS5cbiAqIFRoaXMgaXMgdXNlZnVsIGJlY2F1c2UgQ29kYSB3aWxsIGFsd2F5cyBhdHRlbXB0IHRvIGV4ZWN1dGUgYSBmb3JtdWxhIGV2ZW4gaWYgYSB1c2VyIGhhcyBub3QgeWV0XG4gKiByZS1hdXRoZW50aWNhdGVkIHdpdGggYWxsIHJlbGV2YW50IHNjb3Blcy5cbiAqXG4gKiBZb3UgZG9uJ3QgKmFsd2F5cyogbmVlZCB0byB0aHJvdyB0aGlzIHNwZWNpZmljIGVycm9yLCBhcyBDb2RhIHdpbGwgaW50ZXJwcmV0IGEgNDAzIChGb3JiaWRkZW4pXG4gKiBzdGF0dXMgY29kZSBlcnJvciBhcyBhIE1pc3NpbmdTY29wZXNFcnJvciB3aGVuIHRoZSB1c2VyJ3MgY29ubmVjdGlvbiB3YXMgbWFkZSB3aXRob3V0IGFsbFxuICogY3VycmVudGx5IHJlbGV2YW50IHNjb3Blcy4gVGhpcyBlcnJvciBleGlzdHMgYmVjYXVzZSB0aGF0IGRlZmF1bHQgYmVoYXZpb3IgaXMgaW5zdWZmaWNpZW50IGlmXG4gKiB0aGUgT0F1dGggc2VydmljZSBkb2VzIG5vdCBzZXQgYSA0MDMgc3RhdHVzIGNvZGUgKHRoZSBPQXV0aCBzcGVjIGRvZXNuJ3Qgc3BlY2lmaWNhbGx5IHJlcXVpcmVcbiAqIHRoZW0gdG8sIGFmdGVyIGFsbCkuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYHRzXG4gKiB0cnkge1xuICogICBsZXQgcmVzcG9uc2UgPSBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICogICAgIC8vIC4uLlxuICogICB9KTtcbiAqIH0gY2F0Y2ggKGVycm9yKSB7XG4gKiAgIC8vIERldGVybWluZSBpZiB0aGUgZXJyb3IgaXMgZHVlIHRvIG1pc3Npbmcgc2NvcGVzLlxuICogICBpZiAoZXJyb3Iuc3RhdHVzQ29kZSA9PSA0MDAgJiYgZXJyb3IuYm9keT8ubWVzc2FnZS5pbmNsdWRlcyhcInBlcm1pc3Npb25cIikpIHtcbiAqICAgICB0aHJvdyBuZXcgY29kYS5NaXNzaW5nU2NvcGVzRXJyb3IoKTtcbiAqICAgfVxuICogICAvLyBFbHNlIGhhbmRsZSBvciB0aHJvdyB0aGUgZXJyb3IgYXMgbm9ybWFsLlxuICogfVxuICogYGBgXG4gKlxuICogQHNlZVxuICogLSBbR3VpZGU6IEF1dGhlbnRpY2F0aW5nIHVzaW5nIE9BdXRoXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvYXV0aGVudGljYXRpb24vb2F1dGgyLyN0cmlnZ2VyaW5nLWEtcHJvbXB0KVxuICovXG5jbGFzcyBNaXNzaW5nU2NvcGVzRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gICAgLyoqIEBoaWRkZW4gKi9cbiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgICAgIHN1cGVyKG1lc3NhZ2UgfHwgJ0FkZGl0aW9uYWwgcGVybWlzc2lvbnMgYXJlIHJlcXVpcmVkJyk7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiBUaGUgbmFtZSBvZiB0aGUgZXJyb3IsIGZvciBpZGVudGlmaWNhdGlvbiBwdXJwb3Nlcy5cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMubmFtZSA9ICdNaXNzaW5nU2NvcGVzRXJyb3InO1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgTWlzc2luZ1Njb3Blc0Vycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNNaXNzaW5nU2NvcGVzRXJyb3IoZXJyKSB7XG4gICAgICAgIHJldHVybiAnbmFtZScgaW4gZXJyICYmIGVyci5uYW1lID09PSBNaXNzaW5nU2NvcGVzRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLk1pc3NpbmdTY29wZXNFcnJvciA9IE1pc3NpbmdTY29wZXNFcnJvcjtcbi8qKlxuICogVGhpcyBlcnJvciB3aWxsIGJlIHRocm93biBieSB0aGUgZmV0Y2hlciBpZiBpdCBmYWlscyB0byBnZW5lcmF0ZSBhIHZhbGlkIERXRCBpbXBlcnNvbmF0aW9uIHRva2VuLlxuICovXG5jbGFzcyBHb29nbGVEd2RFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSB8fCAnR29vZ2xlIERXRCBlcnJvcicpO1xuICAgICAgICB0aGlzLm5hbWUgPSAnR29vZ2xlRHdkRXJyb3InO1xuICAgIH1cbiAgICBzdGF0aWMgaXNHb29nbGVEd2RFcnJvcihlcnIpIHtcbiAgICAgICAgcmV0dXJuICduYW1lJyBpbiBlcnIgJiYgZXJyLm5hbWUgPT09IEdvb2dsZUR3ZEVycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5Hb29nbGVEd2RFcnJvciA9IEdvb2dsZUR3ZEVycm9yO1xuLyoqXG4gKiBBbiBlcnJvciB0aGF0IHdpbGwgYmUgdGhyb3duIGJ5IHtAbGluayBGZXRjaGVyLmZldGNofSB3aGVuIHRoZSByZXNwb25zZSBib2R5IGZyb20gdGhlIGV4dGVybmFsIHN5c3RlbVxuICogZXhjZWVkcyBwYWNrcyBwbGF0Zm9ybSBsaW1pdHNcbiAqXG4gKiBUaGlzIGVycm9yIGNhbiBiZSBjYXVnaHQgYW5kIHJldHJpZWQgYnkgcmVxdWVzdGluZyBsZXNzIGRhdGEgZnJvbSB0aGUgZXh0ZXJuYWwgc3lzdGVtIHRocm91Z2hcbiAqIGEgc21hbGxlciBwYWdlIHNpemUgb3Igb21pdHRpbmcgbGFyZ2UgZmllbGRzLlxuICpcbiAqIEBoaWRkZW5cbiAqL1xuY2xhc3MgUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSB8fCAnUmVzcG9uc2Ugc2l6ZSB0b28gbGFyZ2UnKTtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIFRoZSBuYW1lIG9mIHRoZSBlcnJvciwgZm9yIGlkZW50aWZpY2F0aW9uIHB1cnBvc2VzLlxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5uYW1lID0gJ1Jlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3InO1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvcihlcnIpIHtcbiAgICAgICAgcmV0dXJuICduYW1lJyBpbiBlcnIgJiYgZXJyLm5hbWUgPT09IFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLlJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IgPSBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yO1xuLyoqXG4gKiBIZWxwZXIgdG8gZGV0ZXJtaW5lIGlmIGFuIGVycm9yIGlzIGNvbnNpZGVyZWQgdXNlci12aXNpYmxlIGFuZCBjYW4gYmUgc2hvd24gaW4gdGhlIFVJLlxuICogU2VlIHtAbGluayBVc2VyVmlzaWJsZUVycm9yfS5cbiAqIEBwYXJhbSBlcnJvciBBbnkgZXJyb3Igb2JqZWN0LlxuICovXG5mdW5jdGlvbiBpc1VzZXJWaXNpYmxlRXJyb3IoZXJyb3IpIHtcbiAgICByZXR1cm4gJ2lzVXNlclZpc2libGUnIGluIGVycm9yICYmIGVycm9yLmlzVXNlclZpc2libGU7XG59XG5leHBvcnRzLmlzVXNlclZpc2libGVFcnJvciA9IGlzVXNlclZpc2libGVFcnJvcjtcbmZ1bmN0aW9uIGlzRHluYW1pY1N5bmNUYWJsZShzeW5jVGFibGUpIHtcbiAgICByZXR1cm4gJ2lzRHluYW1pYycgaW4gc3luY1RhYmxlO1xufVxuZXhwb3J0cy5pc0R5bmFtaWNTeW5jVGFibGUgPSBpc0R5bmFtaWNTeW5jVGFibGU7XG5mdW5jdGlvbiB3cmFwTWV0YWRhdGFGdW5jdGlvbihmbk9yRm9ybXVsYSkge1xuICAgIHJldHVybiB0eXBlb2YgZm5PckZvcm11bGEgPT09ICdmdW5jdGlvbicgPyBtYWtlTWV0YWRhdGFGb3JtdWxhKGZuT3JGb3JtdWxhKSA6IGZuT3JGb3JtdWxhO1xufVxuZXhwb3J0cy53cmFwTWV0YWRhdGFGdW5jdGlvbiA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uO1xuZnVuY3Rpb24gdHJhbnNmb3JtVG9BcnJheVNjaGVtYShzY2hlbWEpIHtcbiAgICBpZiAoKHNjaGVtYSA9PT0gbnVsbCB8fCBzY2hlbWEgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYS50eXBlKSA9PT0gc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5KSB7XG4gICAgICAgIHJldHVybiBzY2hlbWE7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IHNjaGVtYSxcbiAgICAgICAgfTtcbiAgICB9XG59XG5mdW5jdGlvbiB3cmFwR2V0U2NoZW1hKGdldFNjaGVtYSkge1xuICAgIGlmICghZ2V0U2NoZW1hKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgLi4uZ2V0U2NoZW1hLFxuICAgICAgICBleGVjdXRlKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgY29uc3Qgc2NoZW1hID0gZ2V0U2NoZW1hLmV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIGlmICgoMCwgb2JqZWN0X3V0aWxzXzIuaXNQcm9taXNlKShzY2hlbWEpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHNjaGVtYS50aGVuKHZhbHVlID0+IHRyYW5zZm9ybVRvQXJyYXlTY2hlbWEodmFsdWUpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cmFuc2Zvcm1Ub0FycmF5U2NoZW1hKHNjaGVtYSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgfTtcbn1cbmV4cG9ydHMud3JhcEdldFNjaGVtYSA9IHdyYXBHZXRTY2hlbWE7XG4vKipcbiAqIENyZWF0ZSBhIGRlZmluaXRpb24gZm9yIGEgcGFyYW1ldGVyIGZvciBhIGZvcm11bGEgb3Igc3luYy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlUGFyYW1ldGVyKHt0eXBlOiBQYXJhbWV0ZXJUeXBlLlN0cmluZywgbmFtZTogJ215UGFyYW0nLCBkZXNjcmlwdGlvbjogJ015IGRlc2NyaXB0aW9uJ30pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZVBhcmFtZXRlcih7dHlwZTogUGFyYW1ldGVyVHlwZS5TdHJpbmdBcnJheSwgbmFtZTogJ215QXJyYXlQYXJhbScsIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24nfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZVBhcmFtZXRlcihwYXJhbURlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHR5cGUsIGF1dG9jb21wbGV0ZTogYXV0b2NvbXBsZXRlRGVmT3JJdGVtcywgY3Jhd2xTdHJhdGVneTogY3Jhd2xTdHJhdGVneURlZiwgYWxsb3dNYW51YWxJbnB1dDogYWxsb3dNYW51YWxJbnB1dERlZiwgLi4ucmVzdCB9ID0gcGFyYW1EZWZpbml0aW9uO1xuICAgIGNvbnN0IGFjdHVhbFR5cGUgPSBhcGlfdHlwZXNfNC5QYXJhbWV0ZXJUeXBlSW5wdXRNYXBbdHlwZV07XG4gICAgbGV0IGF1dG9jb21wbGV0ZTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShhdXRvY29tcGxldGVEZWZPckl0ZW1zKSkge1xuICAgICAgICBjb25zdCBhdXRvY29tcGxldGVEZWYgPSBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhKGF1dG9jb21wbGV0ZURlZk9ySXRlbXMpO1xuICAgICAgICBhdXRvY29tcGxldGUgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihhdXRvY29tcGxldGVEZWYpO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgYXV0b2NvbXBsZXRlID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oYXV0b2NvbXBsZXRlRGVmT3JJdGVtcyk7XG4gICAgfVxuICAgIGxldCBjcmF3bFN0cmF0ZWd5O1xuICAgIGlmIChjcmF3bFN0cmF0ZWd5RGVmKSB7XG4gICAgICAgIGlmIChjcmF3bFN0cmF0ZWd5RGVmLnBhcmVudFRhYmxlKSB7XG4gICAgICAgICAgICBjb25zdCB7IHRhYmxlTmFtZSwgcHJvcGVydHlLZXksIGluaGVyaXRQZXJtaXNzaW9ucyB9ID0gY3Jhd2xTdHJhdGVneURlZi5wYXJlbnRUYWJsZTtcbiAgICAgICAgICAgIGNyYXdsU3RyYXRlZ3kgPSB7XG4gICAgICAgICAgICAgICAgcGFyZW50VGFibGU6IHtcbiAgICAgICAgICAgICAgICAgICAgdGFibGVOYW1lLFxuICAgICAgICAgICAgICAgICAgICBwcm9wZXJ0eUtleTogKDAsIHNjaGVtYV82Lm5vcm1hbGl6ZVNjaGVtYUtleSkocHJvcGVydHlLZXkpLFxuICAgICAgICAgICAgICAgICAgICBpbmhlcml0UGVybWlzc2lvbnMsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBjcmF3bFN0cmF0ZWd5ID0gY3Jhd2xTdHJhdGVneURlZjtcbiAgICAgICAgfVxuICAgIH1cbiAgICAvLyBEZWZhdWx0IHRvIHRydWUgaWYgbm90IHNwZWNpZmllZC5cbiAgICBjb25zdCBhbGxvd01hbnVhbElucHV0ID0gIShhbGxvd01hbnVhbElucHV0RGVmID09PSBmYWxzZSk7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoe1xuICAgICAgICAuLi5yZXN0LFxuICAgICAgICBhbGxvd01hbnVhbElucHV0LFxuICAgICAgICBhdXRvY29tcGxldGUsXG4gICAgICAgIHR5cGU6IGFjdHVhbFR5cGUsXG4gICAgICAgIGNyYXdsU3RyYXRlZ3ksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBtYWtlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3RyaW5nUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyB9KTtcbn1cbmV4cG9ydHMubWFrZVN0cmluZ1BhcmFtZXRlciA9IG1ha2VTdHJpbmdQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEzLnN0cmluZ0FycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXIgPSBtYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VOdW1lcmljUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlciB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNQYXJhbWV0ZXIgPSBtYWtlTnVtZXJpY1BhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEyLm51bWJlckFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyID0gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5QYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuYm9vbGVhbiB9KTtcbn1cbmV4cG9ydHMubWFrZUJvb2xlYW5QYXJhbWV0ZXIgPSBtYWtlQm9vbGVhblBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzcuYm9vbGVhbkFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyID0gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuZGF0ZSB9KTtcbn1cbmV4cG9ydHMubWFrZURhdGVQYXJhbWV0ZXIgPSBtYWtlRGF0ZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzguZGF0ZUFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlRGF0ZUFycmF5UGFyYW1ldGVyID0gbWFrZURhdGVBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuaHRtbCB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxQYXJhbWV0ZXIgPSBtYWtlSHRtbFBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEwLmh0bWxBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxBcnJheVBhcmFtZXRlciA9IG1ha2VIdG1sQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VJbWFnZVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5pbWFnZSB9KTtcbn1cbmV4cG9ydHMubWFrZUltYWdlUGFyYW1ldGVyID0gbWFrZUltYWdlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSW1hZ2VBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzExLmltYWdlQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VJbWFnZUFycmF5UGFyYW1ldGVyID0gbWFrZUltYWdlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmZpbGUgfSk7XG59XG5leHBvcnRzLm1ha2VGaWxlUGFyYW1ldGVyID0gbWFrZUZpbGVQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc185LmZpbGVBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUZpbGVBcnJheVBhcmFtZXRlciA9IG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZykge1xuICAgIHJldHVybiBuZXcgVXNlclZpc2libGVFcnJvcihtc2cpO1xufVxuZXhwb3J0cy5tYWtlVXNlclZpc2libGVFcnJvciA9IG1ha2VVc2VyVmlzaWJsZUVycm9yO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBjaGVjayhjb25kaXRpb24sIG1zZykge1xuICAgIGlmICghY29uZGl0aW9uKSB7XG4gICAgICAgIHRocm93IG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZyk7XG4gICAgfVxufVxuZXhwb3J0cy5jaGVjayA9IGNoZWNrO1xuZnVuY3Rpb24gaXNPYmplY3RQYWNrRm9ybXVsYShmbikge1xuICAgIHJldHVybiBmbi5yZXN1bHRUeXBlID09PSBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdDtcbn1cbmV4cG9ydHMuaXNPYmplY3RQYWNrRm9ybXVsYSA9IGlzT2JqZWN0UGFja0Zvcm11bGE7XG5mdW5jdGlvbiBpc1N0cmluZ1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIGZuLnJlc3VsdFR5cGUgPT09IGFwaV90eXBlc182LlR5cGUuc3RyaW5nO1xufVxuZXhwb3J0cy5pc1N0cmluZ1BhY2tGb3JtdWxhID0gaXNTdHJpbmdQYWNrRm9ybXVsYTtcbmZ1bmN0aW9uIGlzU3luY1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4oZm4uaXNTeW5jRm9ybXVsYSk7XG59XG5leHBvcnRzLmlzU3luY1BhY2tGb3JtdWxhID0gaXNTeW5jUGFja0Zvcm11bGE7XG4vKipcbiAqIFBvc3NpYmxlIG91dGNvbWVzIGZvciBhIHNpbmdsZSBzeW5jIHVwZGF0ZS5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIFVwZGF0ZU91dGNvbWU7XG4oZnVuY3Rpb24gKFVwZGF0ZU91dGNvbWUpIHtcbiAgICBVcGRhdGVPdXRjb21lW1wiU3VjY2Vzc1wiXSA9IFwic3VjY2Vzc1wiO1xuICAgIFVwZGF0ZU91dGNvbWVbXCJFcnJvclwiXSA9IFwiZXJyb3JcIjtcbn0pKFVwZGF0ZU91dGNvbWUgfHwgKGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IFVwZGF0ZU91dGNvbWUgPSB7fSkpO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICpcbiAqIEhlbHBlciBmb3IgcmV0dXJuaW5nIHRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBudW1iZXIuIEFkZHMgcmVzdWx0IHR5cGUgaW5mb3JtYXRpb25cbiAqIHRvIGEgZ2VuZXJpYyBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogQHBhcmFtIGRlZmluaXRpb24gVGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIG51bWJlci5cbiAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwge1xuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlcixcbiAgICAgICAgdmFsaWRhdGVQYXJhbWV0ZXJzOiB3cmFwTWV0YWRhdGFGdW5jdGlvbihkZWZpbml0aW9uLnZhbGlkYXRlUGFyYW1ldGVycyksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VOdW1lcmljRm9ybXVsYSA9IG1ha2VOdW1lcmljRm9ybXVsYTtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqXG4gKiBIZWxwZXIgZm9yIHJldHVybmluZyB0aGUgZGVmaW5pdGlvbiBvZiBhIGZvcm11bGEgdGhhdCByZXR1cm5zIGEgc3RyaW5nLiBBZGRzIHJlc3VsdCB0eXBlIGluZm9ybWF0aW9uXG4gKiB0byBhIGdlbmVyaWMgZm9ybXVsYSBkZWZpbml0aW9uLlxuICpcbiAqIEBwYXJhbSBkZWZpbml0aW9uIFRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBzdHJpbmcuXG4gKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHJlc3BvbnNlIH0gPSBkZWZpbml0aW9uO1xuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCBkZWZpbml0aW9uLCB7XG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGRlZmluaXRpb24udmFsaWRhdGVQYXJhbWV0ZXJzKSxcbiAgICAgICAgLi4uKHJlc3BvbnNlICYmIHsgc2NoZW1hOiByZXNwb25zZS5zY2hlbWEgfSksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTdHJpbmdGb3JtdWxhID0gbWFrZVN0cmluZ0Zvcm11bGE7XG4vKipcbiAqIENyZWF0ZXMgYSBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogWW91IG11c3QgaW5kaWNhdGUgdGhlIGtpbmQgb2YgdmFsdWUgdGhhdCB0aGlzIGZvcm11bGEgcmV0dXJucyAoc3RyaW5nLCBudW1iZXIsIGJvb2xlYW4sIGFycmF5LCBvciBvYmplY3QpXG4gKiB1c2luZyB0aGUgYHJlc3VsdFR5cGVgIGZpZWxkLlxuICpcbiAqIEZvcm11bGFzIGFsd2F5cyByZXR1cm4gYmFzaWMgdHlwZXMsIGJ1dCB5b3UgbWF5IG9wdGlvbmFsbHkgZ2l2ZSBhIHR5cGUgaGludCB1c2luZ1xuICogYGNvZGFUeXBlYCB0byB0ZWxsIENvZGEgaG93IHRvIGludGVycHJldCBhIGdpdmVuIHZhbHVlLiBGb3IgZXhhbXBsZSwgeW91IGNhbiByZXR1cm5cbiAqIGEgc3RyaW5nIHRoYXQgcmVwcmVzZW50cyBhIGRhdGUsIGJ1dCB1c2UgYGNvZGFUeXBlOiBWYWx1ZVR5cGUuRGF0ZWAgdG8gdGVsbCBDb2RhXG4gKiB0byBpbnRlcnByZXQgYXMgYSBkYXRlIGluIGEgZG9jdW1lbnQuXG4gKlxuICogSWYgeW91ciBmb3JtdWxhIHJldHVybnMgYW4gb2JqZWN0LCB5b3UgbXVzdCBwcm92aWRlIGEgYHNjaGVtYWAgcHJvcGVydHkgdGhhdCBkZXNjcmliZXNcbiAqIHRoZSBzdHJ1Y3R1cmUgb2YgdGhlIG9iamVjdC4gU2VlIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfSBmb3IgaG93IHRvIGNvbnN0cnVjdCBhbiBvYmplY3Qgc2NoZW1hLlxuICpcbiAqIElmIHlvdXIgZm9ybXVsYSByZXR1cm5zIGEgbGlzdCAoYXJyYXkpLCB5b3UgbXVzdCBwcm92aWRlIGFuIGBpdGVtc2AgcHJvcGVydHkgdGhhdCBkZXNjcmliZXNcbiAqIHdoYXQgdGhlIGVsZW1lbnRzIG9mIHRoZSBhcnJheSBhcmUuIFRoaXMgY291bGQgYmUgYSBzaW1wbGUgc2NoZW1hIGxpa2UgYHt0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nfWBcbiAqIGluZGljYXRpbmcgdGhhdCB0aGUgYXJyYXkgZWxlbWVudHMgYXJlIGFsbCBqdXN0IHN0cmluZ3MsIG9yIGl0IGNvdWxkIGJlIGFuIG9iamVjdCBzY2hlbWFcbiAqIGNyZWF0ZWQgdXNpbmcge0BsaW5rIG1ha2VPYmplY3RTY2hlbWF9IGlmIHRoZSBlbGVtZW50cyBhcmUgb2JqZWN0cy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgbmFtZTogJ0hlbGxvJywgLi4ufSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgY29kYVR5cGU6IFZhbHVlVHlwZS5IdG1sLCBuYW1lOiAnSGVsbG9IdG1sJywgLi4ufSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLkFycmF5LCBpdGVtczoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmd9LCBuYW1lOiAnSGVsbG9TdHJpbmdBcnJheScsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe1xuICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuT2JqZWN0LFxuICogICBzY2hlbWE6IG1ha2VPYmplY3RTY2hlbWEoe3R5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXM6IHsuLi59fSksXG4gKiAgIG5hbWU6ICdIZWxsb09iamVjdCcsXG4gKiAgIC4uLlxuICogfSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7XG4gKiAgIHJlc3VsdFR5cGU6IFZhbHVlVHlwZS5BcnJheSxcbiAqICAgaXRlbXM6IG1ha2VPYmplY3RTY2hlbWEoe3R5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXM6IHsuLi59fSksXG4gKiAgIG5hbWU6ICdIZWxsb09iamVjdEFycmF5JyxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRm9ybXVsYShmdWxsRGVmaW5pdGlvbikge1xuICAgIGxldCBmb3JtdWxhO1xuICAgIHN3aXRjaCAoZnVsbERlZmluaXRpb24ucmVzdWx0VHlwZSkge1xuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmc6IHtcbiAgICAgICAgICAgIC8vIHZlcnkgc3RyYW5nZSB0cyBrbm93cyB0aGF0IGZ1bGxEZWZpbml0aW9uLmNvZGFUeXBlIGlzIFN0cmluZ0hpbnRUeXBlcyBidXQgZG9lc24ndCBrbm93IGlmXG4gICAgICAgICAgICAvLyBmdWxsRGVmaW5pdGlvbiBpcyBTdHJpbmdGb3JtdWxhRGVmVjIuXG4gICAgICAgICAgICBjb25zdCBkZWYgPSB7XG4gICAgICAgICAgICAgICAgLi4uZnVsbERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgY29kYVR5cGU6ICdjb2RhVHlwZScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmb3JtdWxhU2NoZW1hOiAnc2NoZW1hJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLnNjaGVtYSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGZ1bGxEZWZpbml0aW9uLnZhbGlkYXRlUGFyYW1ldGVycyksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGNvZGFUeXBlLCBmb3JtdWxhU2NoZW1hLCAuLi5yZXN0IH0gPSBkZWY7XG4gICAgICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKShjb2RhVHlwZSAhPT0gc2NoZW1hXzEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LCAnVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0IGlzIG5vdCBzdXBwb3J0ZWQgZm9yIGZvcm11bGEgcmVzdWx0IHR5cGVzLicpO1xuICAgICAgICAgICAgY29uc3Qgc3RyaW5nRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSB8fCAoY29kYVR5cGUgPyB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmcsIGNvZGFUeXBlIH0gOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBzdHJpbmdGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuTnVtYmVyOiB7XG4gICAgICAgICAgICBjb25zdCBkZWYgPSB7XG4gICAgICAgICAgICAgICAgLi4uZnVsbERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgY29kYVR5cGU6ICdjb2RhVHlwZScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmb3JtdWxhU2NoZW1hOiAnc2NoZW1hJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLnNjaGVtYSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGZ1bGxEZWZpbml0aW9uLnZhbGlkYXRlUGFyYW1ldGVycyksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGNvZGFUeXBlLCBmb3JtdWxhU2NoZW1hLCAuLi5yZXN0IH0gPSBkZWY7XG4gICAgICAgICAgICBjb25zdCBudW1lcmljRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUubnVtYmVyLFxuICAgICAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSB8fCAoY29kYVR5cGUgPyB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5OdW1iZXIsIGNvZGFUeXBlIH0gOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBudW1lcmljRm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLkJvb2xlYW46IHtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCAuLi5yZXN0IH0gPSBmdWxsRGVmaW5pdGlvbjtcbiAgICAgICAgICAgIGNvbnN0IGJvb2xlYW5Gb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5ib29sZWFuLFxuICAgICAgICAgICAgICAgIHZhbGlkYXRlUGFyYW1ldGVyczogd3JhcE1ldGFkYXRhRnVuY3Rpb24oZnVsbERlZmluaXRpb24udmFsaWRhdGVQYXJhbWV0ZXJzKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gYm9vbGVhbkZvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheToge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGl0ZW1zLCAuLi5yZXN0IH0gPSBmdWxsRGVmaW5pdGlvbjtcbiAgICAgICAgICAgIGNvbnN0IGFycmF5Rm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIC8vIFR5cGVPZjxTY2hlbWFUeXBlPEFycmF5U2NoZW1hPFNjaGVtYVQ+Pj4gaXMgYWx3YXlzIFR5cGUub2JqZWN0IGJ1dCBUUyBjYW4ndCBpbmZlciB0aGlzLlxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgICAgIC8vIFRoZSBkZWVwQ29weSgpIGlzIGhlcmUgdG8gZHJvcCBwcm9wZXJ0eSBvcHRpb24gZnVuY3Rpb25zLCB3aGljaCBoYXZlIG5vIGVmZmVjdCBvbiBub24tc3luYyBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICBzY2hlbWE6ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksIGl0ZW1zIH0pKSxcbiAgICAgICAgICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGZ1bGxEZWZpbml0aW9uLnZhbGlkYXRlUGFyYW1ldGVycyksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IGFycmF5Rm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLk9iamVjdDoge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIHNjaGVtYSwgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICAvLyBuZWVkIGEgZm9yY2UgY2FzdCBzaW5jZSBleGVjdXRlIGhhcyBhIGRpZmZlcmVudCByZXR1cm4gdmFsdWUgZHVlIHRvIGtleSBub3JtYWxpemF0aW9uLlxuICAgICAgICAgICAgY29uc3Qgb2JqZWN0Rm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgICAgIC8vIFRoZSBkZWVwQ29weSgpIGlzIGhlcmUgdG8gZHJvcCBwcm9wZXJ0eSBvcHRpb24gZnVuY3Rpb25zLCB3aGljaCBoYXZlIG5vIGVmZmVjdCBvbiBub24tc3luYyBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICBzY2hlbWE6ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoc2NoZW1hKSksXG4gICAgICAgICAgICAgICAgdmFsaWRhdGVQYXJhbWV0ZXJzOiB3cmFwTWV0YWRhdGFGdW5jdGlvbihmdWxsRGVmaW5pdGlvbi52YWxpZGF0ZVBhcmFtZXRlcnMpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBvYmplY3RGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzIuZW5zdXJlVW5yZWFjaGFibGUpKGZ1bGxEZWZpbml0aW9uKTtcbiAgICB9XG4gICAgY29uc3Qgb25FcnJvciA9IGZ1bGxEZWZpbml0aW9uLm9uRXJyb3I7XG4gICAgaWYgKG9uRXJyb3IpIHtcbiAgICAgICAgY29uc3Qgd3JhcHBlZEV4ZWN1dGUgPSBmb3JtdWxhLmV4ZWN1dGU7XG4gICAgICAgIGZvcm11bGEuZXhlY3V0ZSA9IGFzeW5jIGZ1bmN0aW9uIChwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHdyYXBwZWRFeGVjdXRlKHBhcmFtcywgY29udGV4dCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGZvcm11bGEsIGZ1bGxEZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG59XG5leHBvcnRzLm1ha2VGb3JtdWxhID0gbWFrZUZvcm11bGE7XG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzQXJyYXkocmVzdWx0cykge1xuICAgIHJldHVybiByZXN1bHRzLm1hcChyID0+IHtcbiAgICAgICAgaWYgKHR5cGVvZiByID09PSAnb2JqZWN0JyAmJiBPYmplY3Qua2V5cyhyKS5sZW5ndGggPT09IDIgJiYgJ2Rpc3BsYXknIGluIHIgJiYgJ3ZhbHVlJyBpbiByKSB7XG4gICAgICAgICAgICByZXR1cm4geyBkaXNwbGF5OiByLmRpc3BsYXksIHZhbHVlOiByLnZhbHVlIH07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgZGlzcGxheTogdW5kZWZpbmVkLCB2YWx1ZTogciB9O1xuICAgIH0pO1xufVxuZnVuY3Rpb24gbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cyhyZXN1bHRzKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkocmVzdWx0cykpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlc3VsdHM6IG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzKSxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgY29uc3QgeyByZXN1bHQ6IHJlc3VsdHNBcnJheSwgLi4ub3RoZXJQcm9wcyB9ID0gcmVzdWx0cztcbiAgICByZXR1cm4ge1xuICAgICAgICByZXN1bHRzOiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzQXJyYXkocmVzdWx0c0FycmF5KSxcbiAgICAgICAgLi4ub3RoZXJQcm9wcyxcbiAgICB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzID0gbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cztcbi8qKlxuICogQSB3cmFwcGVyIHRoYXQgZ2VuZXJhdGVzIGEgZm9ybXVsYSBkZWZpbml0aW9uIGZyb20gdGhlIGZ1bmN0aW9uIHRoYXQgaW1wbGVtZW50cyBhIG1ldGFkYXRhIGZvcm11bGEuXG4gKiBJdCBpcyB1bmNvbW1vbiB0byBldmVyIG5lZWQgdG8gY2FsbCB0aGlzIGRpcmVjdGx5LCBub3JtYWxseSB5b3Ugd291bGQganVzdCBkZWZpbmUgdGhlIEphdmFTY3JpcHRcbiAqIGZ1bmN0aW9uIGltcGxlbWVudGF0aW9uLCBhbmQgQ29kYSB3aWxsIHdyYXAgaXQgd2l0aCB0aGlzIHRvIGdlbmVyYXRlIGEgZnVsbCBtZXRhZGF0YSBmb3JtdWxhXG4gKiBkZWZpbml0aW9uLlxuICpcbiAqIEFsbCBmdW5jdGlvbi1saWtlIGJlaGF2aW9yIGluIGEgcGFjayBpcyB1bHRpbWF0ZWx5IGltcGxlbWVudGVkIHVzaW5nIGZvcm11bGFzLCBsaWtlIHlvdSB3b3VsZFxuICogZGVmaW5lIHVzaW5nIHtAbGluayBtYWtlRm9ybXVsYX0uIFRoYXQgaXMsIGEgZm9ybXVsYSB3aXRoIGEgbmFtZSwgZGVzY3JpcHRpb24sIHBhcmFtZXRlciBsaXN0LFxuICogYW5kIGFuIGBleGVjdXRlYCBmdW5jdGlvbiBib2R5LiBUaGlzIGluY2x1ZGVzIHN1cHBvcnRpbmcgdXRpbGl0aWVzIGxpa2UgcGFyYW1ldGVyIGF1dG9jb21wbGV0ZSBmdW5jdGlvbnMuXG4gKiBUaGlzIHdyYXBwZXIgc2ltcGx5IGFkZHMgdGhlIHN1cnJvdW5kaW5nIGJvaWxlcnBsYXRlIGZvciBhIGdpdmVuIEphdmFTY3JpcHQgZnVuY3Rpb24gc28gdGhhdFxuICogaXQgaXMgc2hhcGVkIGxpa2UgYSBDb2RhIGZvcm11bGEgdG8gYmUgdXNlZCBhdCBydW50aW1lLlxuICovXG5mdW5jdGlvbiBtYWtlTWV0YWRhdGFGb3JtdWxhKGV4ZWN1dGUsIG9wdGlvbnMpIHtcbiAgICAvLyBOT1RFKGdhcnkpOiBtYWtlT2JqZWN0Rm9ybXVsYSBpcyBub3QgY29ycmVjdCBoZXJlLiBBIG1ldGFkYXRhIGZvcm11bGEgaXMgbm90IGd1YXJhbnRlZWQgdG8gcmV0dXJuIGFuIG9iamVjdC5cbiAgICAvLyBUaGlzIHByZXZpb3VzbHkgd29ya2VkIGJlY2F1c2Ugd2UgY2FzdCB0aGUgcmV0dXJuIHR5cGUgb2YgdGhlIGNhbGwgdG8gZXhlY3V0ZSB0byBhbnkuXG4gICAgLy8gTm93IHRoYXQgd2UgaGF2ZSBhIG1vcmUgcHJlY2lzZSByZXR1cm4gdHlwZSwgd2Ugc2hvdWxkIHdyaXRlIGEgZGlmZmVyZW50IHdyYXBwZXIgdG8gdXNlIGhlcmUuXG4gICAgLy8gRm9yIG5vdywgaGFja2lseSBjYXN0IHRoZSByZXR1cm4gdHlwZSwgYnV0IHdlIHNob3VsZCBhY3R1YWxseSBzd2l0Y2ggb3ZlciB0byBtYWtlRm9ybXVsYSwgYnV0XG4gICAgLy8gdGhhdCBjaGFuZ2Ugc2hvdWxkIGJlIGlzb2xhdGVkIGFuZCB2ZXJpZmllZC5cbiAgICByZXR1cm4gbWFrZU9iamVjdEZvcm11bGEoe1xuICAgICAgICBuYW1lOiAnZ2V0TWV0YWRhdGEnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0dldHMgbWV0YWRhdGEnLFxuICAgICAgICAvLyBGb3JtdWxhIGNvbnRleHQgaXMgc2VyaWFsaXplZCBoZXJlIGJlY2F1c2Ugd2UgZG8gbm90IHdhbnQgdG8gcGFzcyBvYmplY3RzIGludG9cbiAgICAgICAgLy8gcmVndWxhciBwYWNrIGZ1bmN0aW9ucyAod2hpY2ggdGhpcyBpcylcbiAgICAgICAgZXhlY3V0ZShbc2VhcmNoLCBzZXJpYWxpemVkRm9ybXVsYUNvbnRleHRdLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBsZXQgZm9ybXVsYUNvbnRleHQgPSB7fTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgZm9ybXVsYUNvbnRleHQgPSBKU09OLnBhcnNlKHNlcmlhbGl6ZWRGb3JtdWxhQ29udGV4dCB8fCAnJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgLy8gIElnbm9yZS5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIFRPRE8ob2xlZyk6IG9uY2UgTWV0YWRhdGFGdW5jdGlvbiB0eXBlcyBhcmUgZml4ZWQsIHJlbW92ZSBub24tbnVsbCBhc3NlcnRpb24uXG4gICAgICAgICAgICByZXR1cm4gZXhlY3V0ZShjb250ZXh0LCBzZWFyY2gsIGZvcm11bGFDb250ZXh0KTtcbiAgICAgICAgfSxcbiAgICAgICAgcGFyYW1ldGVyczogW1xuICAgICAgICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICAgICAgICAgICAgdHlwZTogYXBpX3R5cGVzXzMuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICAgICAgICAgICAgbmFtZTogJ3NlYXJjaCcsXG4gICAgICAgICAgICAgICAgZGVzY3JpcHRpb246ICdNZXRhZGF0YSB0byBzZWFyY2ggZm9yLicsXG4gICAgICAgICAgICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG1ha2VQYXJhbWV0ZXIoe1xuICAgICAgICAgICAgICAgIHR5cGU6IGFwaV90eXBlc18zLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgICAgICAgICAgIG5hbWU6ICdmb3JtdWxhQ29udGV4dCcsXG4gICAgICAgICAgICAgICAgZGVzY3JpcHRpb246ICdTZXJpYWxpemVkIEpTT04gZm9yIG1ldGFkYXRhLicsXG4gICAgICAgICAgICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgXSxcbiAgICAgICAgZXhhbXBsZXM6IFtdLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IChvcHRpb25zID09PSBudWxsIHx8IG9wdGlvbnMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9wdGlvbnMuY29ubmVjdGlvblJlcXVpcmVtZW50KSB8fCBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgICAgIC8vIFRPRE8oZ2FyeSk6IHJlbW92ZSBvbmNlIHdlIHN0b3AgdXNpbmcgbWFrZU9iamVjdEZvcm11bGEgYWJvdmVcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IG1ha2VNZXRhZGF0YUZvcm11bGE7XG4vKipcbiAqIEJ1aWxkcyBhIGZvcm11bGEgdG8gc3RvcmUgaW4ge0BsaW5rIFN5bmNUYWJsZVByb3BlcnR5T3B0aW9uc30uXG4gKiBAaGlkZGVuXG4gKi9cbmZ1bmN0aW9uIG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHsgZXhlY3V0ZSwgc2NoZW1hLCBuYW1lLCB9KSB7XG4gICAgaWYgKCEoZXhlY3V0ZSBpbnN0YW5jZW9mIEZ1bmN0aW9uKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFZhbHVlIGZvciBleGVjdXRlIG11c3QgYmUgYSBmdW5jdGlvbmApO1xuICAgIH1cbiAgICAvLyBUaGlzIGNhc3QgaXMgbmVjZXNzYXJ5IGZvciB0d28gcmVhc29uczpcbiAgICAvLyAxKSBUaGUgdHlwZSBTY2hlbWFUeXBlPEFycmF5U2NoZW1hPFQ+PiBpcyBlcXVpdmFsZW50IHRvIEFycmF5PFNjaGVtYVR5cGU8VD4+LCBidXQgdHlwZXNjcmlwdCBkb2Vzbid0IGtub3cgdGhhdC5cbiAgICAvLyAyKSBUaGlzIG1ldGFkYXRhIGZ1bmN0aW9uIGl0c2VsZiBoYXMgYSBmbGV4aWJsZSByZXR1cm4gdHlwZSBvZiBlaXRoZXIgQXJyYXk8UmVzdWx0VHlwZT4gb3JcbiAgICAvLyAgICB7cmVzdWx0czogQXJyYXk8UmVzdWx0VHlwZT4sIGNhY2hlVHRsU2VjczogbnVtYmVyfSwgd2hpY2ggaXMgbm90IHNvbWV0aGluZyBhIHBhY2sgc2NoZW1hIGNhbiBuYXRpdmVseSByZXByZXNlbnQuXG4gICAgY29uc3QgZXhlY3V0ZVJldHlwZWQgPSBleGVjdXRlO1xuICAgIC8vIEJlbmQgdGhlIHR5cGUgdG8gc2F0aXNmeSBQYWNrRm9ybXVsYURlZidzIGRlY2xhcmF0aW9uLlxuICAgIGNvbnN0IGlubmVyRXhlY3V0ZSA9IGFzeW5jIChbXSwgY29udGV4dCkgPT4gZXhlY3V0ZVJldHlwZWQoY29udGV4dCk7XG4gICAgY29uc3QgZm9ybXVsYURlZm4gPSB7XG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50Lk9wdGlvbmFsLFxuICAgICAgICBleGVjdXRlOiBpbm5lckV4ZWN1dGUsXG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiBgQSBwcm9wZXJ0eSBvcHRpb25zIGZ1bmN0aW9uIGZvciAke25hbWV9YCxcbiAgICAgICAgcGFyYW1ldGVyczogW10sXG4gICAgICAgIHJlc3VsdFR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgICAgaXRlbXM6IHNjaGVtYSxcbiAgICB9O1xuICAgIGNvbnN0IGZvcm11bGEgPSBtYWtlRm9ybXVsYShmb3JtdWxhRGVmbik7XG4gICAgcmV0dXJuIGZvcm11bGE7XG59XG5leHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGE7XG4vKipcbiAqIFV0aWxpdHkgdG8gc2VhcmNoIG92ZXIgYW4gYXJyYXkgb2YgYXV0b2NvbXBsZXRlIHJlc3VsdHMgYW5kIHJldHVybiBvbmx5IHRob3NlIHRoYXRcbiAqIG1hdGNoIHRoZSBnaXZlbiBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIFlvdSBjYW4gZG8gdGhpcyB5b3Vyc2VsZiBidXQgdGhpcyBmdW5jdGlvbiBoZWxwcyBzaW1wbGlmeSBtYW55IGNvbW1vbiBzY2VuYXJpb3MuXG4gKiBOb3RlIHRoYXQgaWYgeW91IGhhdmUgYSBoYXJkY29kZWQgbGlzdCBvZiBhdXRvY29tcGxldGUgb3B0aW9ucywgeW91IGNhbiBzaW1wbHkgc3BlY2lmeVxuICogdGhlbSBkaXJlY3RseSBhcyBhIGxpc3QsIHlvdSBuZWVkIG5vdCBhY3R1YWxseSBpbXBsZW1lbnQgYW4gYXV0b2NvbXBsZXRlIGZ1bmN0aW9uLlxuICpcbiAqIFRoZSBwcmltYXJ5IHVzZSBjYXNlIGhlcmUgaXMgZmV0Y2hpbmcgYSBsaXN0IG9mIGFsbCBwb3NzaWJsZSByZXN1bHRzIGZyb20gYW4gQVBJXG4gKiBhbmQgdGhlbiByZWZpbmluZyB0aGVtIHVzaW5nIHRoZSB1c2VyJ3MgY3VycmVudCBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCwgc2VhcmNoKSB7XG4gKiAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogXCIvYXBpL2VudGl0aWVzXCJ9KTtcbiAqICAgY29uc3QgYWxsT3B0aW9ucyA9IHJlc3BvbnNlLmJvZHkuZW50aXRpZXMubWFwKGVudGl0eSA9PiBlbnRpdHkubmFtZSk7XG4gKiAgIHJldHVybiBjb2RhLnNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIGFsbE9wdGlvbnMpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpIHtcbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gKHNlYXJjaCB8fCAnJykudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCBmaWx0ZXJlZCA9IG9wdGlvbnMuZmlsdGVyKG9wdGlvbiA9PiB7XG4gICAgICAgIGNvbnN0IGRpc3BsYXkgPSB0eXBlb2Ygb3B0aW9uID09PSAnc3RyaW5nJyB8fCB0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJyA/IG9wdGlvbiA6IG9wdGlvbi5kaXNwbGF5O1xuICAgICAgICByZXR1cm4gZGlzcGxheS50b1N0cmluZygpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZFNlYXJjaCk7XG4gICAgfSk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvcHRpb24gb2YgZmlsdGVyZWQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBvcHRpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgdmFsdWU6IG9wdGlvbixcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBvcHRpb24sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIHZhbHVlOiBvcHRpb24sXG4gICAgICAgICAgICAgICAgZGlzcGxheTogb3B0aW9uLnRvU3RyaW5nKCksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKG9wdGlvbik7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShtZXRhZGF0YVJlc3VsdHMpO1xufVxuZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBzaW1wbGVBdXRvY29tcGxldGU7XG4vKipcbiAqIEEgaGVscGVyIHRvIHNlYXJjaCBvdmVyIGEgbGlzdCBvZiBvYmplY3RzIHJlcHJlc2VudGluZyBjYW5kaWRhdGUgc2VhcmNoIHJlc3VsdHMsXG4gKiBmaWx0ZXJpbmcgdG8gb25seSB0aG9zZSB0aGF0IG1hdGNoIGEgc2VhcmNoIHN0cmluZywgYW5kIGNvbnZlcnRpbmcgdGhlIG1hdGNoaW5nXG4gKiBvYmplY3RzIGludG8gdGhlIGZvcm1hdCBuZWVkZWQgZm9yIGF1dG9jb21wbGV0ZSByZXN1bHRzLlxuICpcbiAqIEEgY2FzZS1pbnNlbnNpdGl2ZSBzZWFyY2ggaXMgcGVyZm9ybWVkIG92ZXIgZWFjaCBvYmplY3QncyBgZGlzcGxheUtleWAgcHJvcGVydHkuXG4gKlxuICogQSBjb21tb24gcGF0dGVybiBmb3IgaW1wbGVtZW50aW5nIGF1dG9jb21wbGV0ZSBmb3IgYSBmb3JtdWxhIHBhdHRlcm4gaXMgdG9cbiAqIG1ha2UgYSByZXF1ZXN0IHRvIGFuIEFQSSBlbmRwb2ludCB0aGF0IHJldHVybnMgYSBsaXN0IG9mIGFsbCBlbnRpdGllcyxcbiAqIGFuZCB0aGVuIHRvIHRha2UgdGhlIHVzZXIncyBwYXJ0aWFsIGlucHV0IGFuZCBzZWFyY2ggb3ZlciB0aG9zZSBlbnRpdGllc1xuICogZm9yIG1hdGNoZXMuIFRoZSBoZWxwZXIgZ2VuZXJhbGl6ZXMgdGhpcyB1c2UgY2FzZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICogICB0eXBlOiBQYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAqICAgbmFtZTogXCJ1c2VySWRcIixcbiAqICAgZGVzY3JpcHRpb246IFwiVGhlIElEIG9mIGEgdXNlci5cIixcbiAqICAgYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbihjb250ZXh0LCBzZWFyY2gpIHtcbiAqICAgICAvLyBTdXBwb3NlIHRoaXMgZW5kcG9pbnQgcmV0dXJucyBhIGxpc3Qgb2YgdXNlcnMgdGhhdCBoYXZlIHRoZSBmb3JtXG4gKiAgICAgLy8gYHtuYW1lOiBcIkphbmUgRG9lXCIsIHVzZXJJZDogMTIzLCBlbWFpbDogXCJqYW5lQGRvZS5jb21cIn1gXG4gKiAgICAgY29uc3QgdXNlcnNSZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaChcIi9hcGkvdXNlcnNcIik7XG4gKiAgICAgLy8gVGhpcyB3aWxsIHNlYXJjaCBvdmVyIHRoZSBuYW1lIHByb3BlcnR5IG9mIGVhY2ggb2JqZWN0IGFuZCBmaWx0ZXIgdG8gb25seVxuICogICAgIC8vIHRob3NlIHRoYXQgbWF0Y2guIFRoZW4gaXQgd2lsbCB0cmFuc2Zvcm0gdGhlIG1hdGNoaW5nIG9iamVjdHMgaW50byB0aGUgZm9ybVxuICogICAgIC8vIGB7ZGlzcGxheTogXCJKYW5lIERvZVwiLCB2YWx1ZTogMTIzfWAgd2hpY2ggaXMgd2hhdCBpcyByZXF1aXJlZCB0byByZW5kZXJcbiAqICAgICAvLyBhdXRvY29tcGxldGUgcmVzcG9uc2VzLlxuICogICAgIHJldHVybiBjb2RhLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoc2VhcmNoLCB1c2Vyc1Jlc3BvbnNlLmJvZHksIFwibmFtZVwiLCBcInVzZXJJZFwiKTtcbiAqICAgfVxuICogfSk7XG4gKiBgYGBcbiAqL1xuYXN5bmMgZnVuY3Rpb24gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIG9ianMsIGRpc3BsYXlLZXksIHZhbHVlS2V5KSB7XG4gICAgaWYgKHR5cGVvZiBzZWFyY2ggIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGluZyBhIHN0cmluZyBmb3IgXCJzZWFyY2hcIiBwYXJhbWV0ZXIgYnV0IHJlY2VpdmVkICR7c2VhcmNofWApO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gc2VhcmNoLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvYmogb2Ygb2Jqcykge1xuICAgICAgICBjb25zdCBkaXNwbGF5ID0gb2JqW2Rpc3BsYXlLZXldO1xuICAgICAgICBpZiAoIWRpc3BsYXkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkU2VhcmNoKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgdmFsdWUgPSBvYmpbdmFsdWVLZXldO1xuICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7IGRpc3BsYXksIHZhbHVlIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbWV0YWRhdGFSZXN1bHRzO1xufVxuZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cztcbi8qKlxuICogQGRlcHJlY2F0ZWQgSWYgeW91IGhhdmUgYSBoYXJkY29kZWQgYXJyYXkgb2YgYXV0b2NvbXBsZXRlIG9wdGlvbnMsIHNpbXBseSBpbmNsdWRlIHRoYXQgYXJyYXlcbiAqIGFzIHRoZSB2YWx1ZSBvZiB0aGUgYGF1dG9jb21wbGV0ZWAgcHJvcGVydHkgaW4geW91ciBwYXJhbWV0ZXIgZGVmaW5pdGlvbi4gVGhlcmUgaXMgbm8gbG9uZ2VyXG4gKiBhbnkgbmVlZGVkIHRvIHdyYXAgYSB2YWx1ZSB3aXRoIHRoaXMgZm9ybXVsYS5cbiAqL1xuZnVuY3Rpb24gbWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYShvcHRpb25zKSB7XG4gICAgcmV0dXJuIG1ha2VNZXRhZGF0YUZvcm11bGEoKF9jb250ZXh0LCBzZWFyY2gpID0+IHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpLCB7XG4gICAgICAgIC8vIEEgY29ubmVjdGlvbiB3b24ndCBiZSB1c2VkIGhlcmUsIGJ1dCBpZiB0aGUgcGFyZW50IGZvcm11bGEgdXNlcyBhIGNvbm5lY3Rpb25cbiAgICAgICAgLy8gdGhlIGV4ZWN1dGlvbiBjb2RlIGlzIGdvaW5nIHRvIHRyeSB0byBwYXNzIGl0IGhlcmUuIFdlIHNob3VsZCBmaXggdGhhdC5cbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhO1xuZnVuY3Rpb24gaXNSZXNwb25zZUhhbmRsZXJUZW1wbGF0ZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai5zY2hlbWE7XG59XG5mdW5jdGlvbiBpc1Jlc3BvbnNlRXhhbXBsZVRlbXBsYXRlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgb2JqLmV4YW1wbGU7XG59XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VPYmplY3RGb3JtdWxhKHsgcmVzcG9uc2UsIC4uLmRlZmluaXRpb24gfSkge1xuICAgIGxldCBzY2hlbWE7XG4gICAgaWYgKHJlc3BvbnNlKSB7XG4gICAgICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSAmJiByZXNwb25zZS5zY2hlbWEpIHtcbiAgICAgICAgICAgIC8vIFNpbmNlIHRoZSBzY2hlbWEgbWF5IGJlIHJlLXVzZWQsIG1ha2UgYSBjb3B5LlxuICAgICAgICAgICAgY29uc3QgaW5wdXRTY2hlbWEgPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHJlc3BvbnNlLnNjaGVtYSk7XG4gICAgICAgICAgICByZXNwb25zZS5zY2hlbWEgPSAoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShpbnB1dFNjaGVtYSk7XG4gICAgICAgICAgICBzY2hlbWEgPSByZXNwb25zZS5zY2hlbWE7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAoaXNSZXNwb25zZUV4YW1wbGVUZW1wbGF0ZShyZXNwb25zZSkpIHtcbiAgICAgICAgICAgIC8vIFRPRE8oYWxleGQpOiBGaWd1cmUgb3V0IHdoYXQgdG8gZG8gd2l0aCBleGFtcGxlcy5cbiAgICAgICAgICAgIC8vIHNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hKHJlc3BvbnNlLmV4YW1wbGUpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGxldCBleGVjdXRlID0gZGVmaW5pdGlvbi5leGVjdXRlO1xuICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSkge1xuICAgICAgICBjb25zdCB7IG9uRXJyb3IgfSA9IHJlc3BvbnNlO1xuICAgICAgICBjb25zdCB3cmFwcGVkRXhlY3V0ZSA9IGV4ZWN1dGU7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKShyZXNwb25zZSk7XG4gICAgICAgIGV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiBleGVjKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgbGV0IHJlc3VsdDtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICBpZiAob25FcnJvcikge1xuICAgICAgICAgICAgICAgICAgICByZXN1bHQgPSBvbkVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHJlc3VsdCB8fCB7fSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0pO1xuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwge1xuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGRlZmluaXRpb24udmFsaWRhdGVQYXJhbWV0ZXJzKSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZU9iamVjdEZvcm11bGEgPSBtYWtlT2JqZWN0Rm9ybXVsYTtcbi8qKlxuICogV3JhcHBlciB0byBwcm9kdWNlIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uLiBBbGwgKG5vbi1keW5hbWljKSBzeW5jIHRhYmxlcyBzaG91bGQgYmUgY3JlYXRlZFxuICogdXNpbmcgdGhpcyB3cmFwcGVyIHJhdGhlciB0aGFuIGRlY2xhcmluZyBhIHN5bmMgdGFibGUgZGVmaW5pdGlvbiBvYmplY3QgZGlyZWN0bHkuXG4gKlxuICogVGhpcyB3cmFwcGVyIGRvZXMgYSB2YXJpZXR5IG9mIGhlbHBmdWwgdGhpbmdzLCBpbmNsdWRpbmdcbiAqICogRG9pbmcgYmFzaWMgdmFsaWRhdGlvbiBvZiB0aGUgcHJvdmlkZWQgZGVmaW5pdGlvbi5cbiAqICogTm9ybWFsaXppbmcgdGhlIHNjaGVtYSBkZWZpbml0aW9uIHRvIGNvbmZvcm0gdG8gQ29kYS1yZWNvbW1lbmRlZCBzeW50YXguXG4gKiAqIFdyYXBwaW5nIHRoZSBleGVjdXRlIGZvcm11bGEgdG8gbm9ybWFsaXplIHJldHVybiB2YWx1ZXMgdG8gbWF0Y2ggdGhlIG5vcm1hbGl6ZWQgc2NoZW1hLlxuICpcbiAqIFNlZSBbTm9ybWFsaXphdGlvbl0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvc2NoZW1hcy8jbm9ybWFsaXphdGlvbikgZm9yIG1vcmUgaW5mb3JtYXRpb24gYWJvdXQgc2NoZW1hIG5vcm1hbGl6YXRpb24uXG4gKi9cbmZ1bmN0aW9uIG1ha2VTeW5jVGFibGUoeyBuYW1lLCBkaXNwbGF5TmFtZSwgZGVzY3JpcHRpb24sIGlkZW50aXR5TmFtZSwgc2NoZW1hOiBpbnB1dFNjaGVtYSwgZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkeW5hbWljT3B0aW9ucyA9IHt9LCByb2xlLCB9KSB7XG4gICAgY29uc3QgeyBnZXRTY2hlbWE6IGdldFNjaGVtYURlZiwgZW50aXR5TmFtZSwgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zIH0gPSBkeW5hbWljT3B0aW9ucztcbiAgICBjb25zdCB7IGV4ZWN1dGU6IHdyYXBwZWRFeGVjdXRlLCBleGVjdXRlVXBkYXRlOiB3cmFwcGVkRXhlY3V0ZVVwZGF0ZSwgZXhlY3V0ZUdldFBlcm1pc3Npb25zLCBvbkVycm9yLCAuLi5kZWZpbml0aW9uIH0gPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgIC8vIFNpbmNlIHdlIG11dGF0ZSBzY2hlbWFEZWYsIHdlIG5lZWQgdG8gbWFrZSBhIGNvcHkgc28gdGhlIGlucHV0IHNjaGVtYSBjYW4gYmUgcmV1c2VkIGFjcm9zcyBzeW5jIHRhYmxlcy5cbiAgICBjb25zdCBzY2hlbWFEZWYgPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKGlucHV0U2NoZW1hKTtcbiAgICAvLyBIeWRyYXRlIHRoZSBzY2hlbWEncyBpZGVudGl0eS5cbiAgICBpZiAoIWlkZW50aXR5TmFtZSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyBtdXN0IHNldCBhbiBpZGVudGl0eU5hbWVgKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYURlZi5pZGVudGl0eSkge1xuICAgICAgICBpZiAoc2NoZW1hRGVmLmlkZW50aXR5Lm5hbWUgJiYgc2NoZW1hRGVmLmlkZW50aXR5Lm5hbWUgIT09IGlkZW50aXR5TmFtZSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBJZGVudGl0eSBuYW1lIG1pc21hdGNoIGZvciBzeW5jIHRhYmxlICR7bmFtZX0uIEVpdGhlciByZW1vdmUgdGhlIHNjaGVtYSdzIGlkZW50aXR5Lm5hbWUgKCR7c2NoZW1hRGVmLmlkZW50aXR5Lm5hbWV9KSBvciBlbnN1cmUgaXQgbWF0Y2hlcyB0aGUgdGFibGUncyBpZGVudGl0eU5hbWUgKCR7aWRlbnRpdHlOYW1lfSkuYCk7XG4gICAgICAgIH1cbiAgICAgICAgc2NoZW1hRGVmLmlkZW50aXR5ID0geyAuLi5zY2hlbWFEZWYuaWRlbnRpdHksIG5hbWU6IGlkZW50aXR5TmFtZSB9O1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgc2NoZW1hRGVmLmlkZW50aXR5ID0geyBuYW1lOiBpZGVudGl0eU5hbWUgfTtcbiAgICB9XG4gICAgaWYgKHJvbGUgPT09IGFwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vycykge1xuICAgICAgICBpZiAoIXNjaGVtYURlZi51c2VyRW1haWxQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLlVzZXJzfSBtdXN0IHNldCBhIHVzZXJFbWFpbFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlcklkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vyc30gbXVzdCBzZXQgYSB1c2VySWRQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmIChyb2xlID09PSBhcGlfdHlwZXNfNS5UYWJsZVJvbGUuR3JvdXBNZW1iZXJzKSB7XG4gICAgICAgIGlmICghc2NoZW1hRGVmLmdyb3VwSWRQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVyc30gbXVzdCBzZXQgYSBncm91cElkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXNjaGVtYURlZi51c2VySWRQcm9wZXJ0eSAmJiAhc2NoZW1hRGVmLm1lbWJlckdyb3VwSWRQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVyc30gbXVzdCBzZXQgYSB1c2VySWRQcm9wZXJ0eSBvciBtZW1iZXJHcm91cElkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBnZXRTY2hlbWEgPSB3cmFwR2V0U2NoZW1hKHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldFNjaGVtYURlZikpO1xuICAgIGNvbnN0IHNjaGVtYSA9ICgwLCBzY2hlbWFfMy5tYWtlT2JqZWN0U2NoZW1hKShzY2hlbWFEZWYpO1xuICAgIGxldCBuYW1lZFByb3BlcnR5T3B0aW9ucyA9IG1vdmVKc1Byb3BlcnR5T3B0aW9uc0Z1bmN0aW9uc1RvRm9ybXVsYXMoe1xuICAgICAgICBpbnB1dFNjaGVtYSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICBpZGVudGl0eU5hbWUsXG4gICAgfSk7XG4gICAgaWYgKGR5bmFtaWNPcHRpb25zLnByb3BlcnR5T3B0aW9ucykge1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9ucyAhPT0gbnVsbCAmJiBuYW1lZFByb3BlcnR5T3B0aW9ucyAhPT0gdm9pZCAwID8gbmFtZWRQcm9wZXJ0eU9wdGlvbnMgOiAobmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSB7fSk7XG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zW2FwaV90eXBlc18yLk9wdGlvbnNUeXBlLkR5bmFtaWNdID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEoe1xuICAgICAgICAgICAgZXhlY3V0ZTogZHluYW1pY09wdGlvbnMucHJvcGVydHlPcHRpb25zLFxuICAgICAgICAgICAgc2NoZW1hOiAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoe1xuICAgICAgICAgICAgICAgIC8vIEEgZHluYW1pYyBhdXRvY29tcGxldGUgZm9ybXVsYSBjYW4gcmV0dXJuIGRpZmZlcmVudCByZXN1bHQgdHlwZXMgZGVwZW5kaW5nXG4gICAgICAgICAgICAgICAgLy8gb24gd2hpY2ggcHJvcGVydHkgaXMgYmVpbmcgYXV0b2NvbXBsZXRlZCwgc28gdGhlcmUncyBubyBhY2N1cmF0ZSBzY2hlbWFcbiAgICAgICAgICAgICAgICAvLyB0eXBlIHRvIHNldCBvbiB0aGUgZm9ybXVsYS4gV2UganVzdCB1c2UgYW4gZW1wdHkgb2JqZWN0IHNjaGVtYSwgYnV0IGl0IGNvdWxkXG4gICAgICAgICAgICAgICAgLy8gYmUgYW55dGhpbmcuXG4gICAgICAgICAgICAgICAgcHJvcGVydGllczoge30sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG5hbWU6IGAke2lkZW50aXR5TmFtZX0uRHluYW1pY1Byb3BlcnR5T3B0aW9uc2AsXG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkU2NoZW1hID0gKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoc2NoZW1hKTtcbiAgICBjb25zdCBmb3JtdWxhU2NoZW1hID0gZ2V0U2NoZW1hXG4gICAgICAgID8gdW5kZWZpbmVkXG4gICAgICAgIDogeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksIGl0ZW1zOiBub3JtYWxpemVkU2NoZW1hIH07XG4gICAgY29uc3QgeyBpZGVudGl0eSwgaWQsIHByaW1hcnkgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgaWYgKCEocHJpbWFyeSAmJiBpZCkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgc2hvdWxkIGhhdmUgZGVmaW5lZCBwcm9wZXJ0aWVzIGZvciBpZFByb3BlcnR5IGFuZCBkaXNwbGF5UHJvcGVydHlgKTtcbiAgICB9XG4gICAgaWYgKCFpZGVudGl0eSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFVua25vd24gZXJyb3IgY3JlYXRpbmcgc3luYyB0YWJsZSBpZGVudGl0eWApO1xuICAgIH1cbiAgICBpZiAobmFtZS5pbmNsdWRlcygnICcpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignU3luYyB0YWJsZSBuYW1lIHNob3VsZCBub3QgaW5jbHVkZSBzcGFjZXMnKTtcbiAgICB9XG4gICAgY29uc3QgcmVzcG9uc2VIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzEuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIpKHsgc2NoZW1hOiBmb3JtdWxhU2NoZW1hIH0pO1xuICAgIGNvbnN0IGV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiBleGVjKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICBsZXQgc3luY1Jlc3VsdDtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHN5bmNSZXN1bHQgPSAoYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSkgfHwge307XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8gb25FcnJvciBzaG91bGQgdGhyb3csIGJ1dCBpZiBpdCBkb2Vzbid0IHdlJ2xsIGp1c3QgcmV0aHJvdyB0aGUgb3JpZ2luYWwgZXJyb3IuXG4gICAgICAgICAgICBvbkVycm9yID09PSBudWxsIHx8IG9uRXJyb3IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhcHBsaWVkU2NoZW1hID0gY29udGV4dC5zeW5jLnNjaGVtYTtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gcmVzcG9uc2VIYW5kbGVyKHsgYm9keTogc3luY1Jlc3VsdC5yZXN1bHQgfHwgW10sIHN0YXR1czogMjAwLCBoZWFkZXJzOiB7fSB9LCBhcHBsaWVkU2NoZW1hKTtcbiAgICAgICAgY29uc3QgeyBjb250aW51YXRpb24sIGNvbXBsZXRpb24sIGRlbGV0ZWRJdGVtSWRzLCBkZWxldGVkUm93SWRzLCBwZXJtaXNzaW9uc0NvbnRleHQgfSA9IHN5bmNSZXN1bHQ7XG4gICAgICAgIGNvbnN0IHJldHVyblZhbHVlID0ge1xuICAgICAgICAgICAgcmVzdWx0LFxuICAgICAgICB9O1xuICAgICAgICBpZiAoY29udGludWF0aW9uKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5jb250aW51YXRpb24gPSBjb250aW51YXRpb247XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNvbXBsZXRpb24pIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmNvbXBsZXRpb24gPSBjb21wbGV0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkZWxldGVkUm93SWRzICE9PSBudWxsICYmIGRlbGV0ZWRSb3dJZHMgIT09IHZvaWQgMCA/IGRlbGV0ZWRSb3dJZHMgOiBkZWxldGVkSXRlbUlkcykge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRlZFJvd0lkcyA9IGRlbGV0ZWRSb3dJZHMgIT09IG51bGwgJiYgZGVsZXRlZFJvd0lkcyAhPT0gdm9pZCAwID8gZGVsZXRlZFJvd0lkcyA6IGRlbGV0ZWRJdGVtSWRzO1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRlZEl0ZW1JZHMgPSByZXR1cm5WYWx1ZS5kZWxldGVkUm93SWRzO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwZXJtaXNzaW9uc0NvbnRleHQpIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLnBlcm1pc3Npb25zQ29udGV4dCA9IHBlcm1pc3Npb25zQ29udGV4dDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmV0dXJuVmFsdWU7XG4gICAgfTtcbiAgICBjb25zdCBleGVjdXRlVXBkYXRlID0gd3JhcHBlZEV4ZWN1dGVVcGRhdGVcbiAgICAgICAgPyBhc3luYyBmdW5jdGlvbiBleGVjVXBkYXRlKHBhcmFtcywgdXBkYXRlcywgY29udGV4dCkge1xuICAgICAgICAgICAgY29uc3QgeyByZXN1bHQgfSA9IChhd2FpdCB3cmFwcGVkRXhlY3V0ZVVwZGF0ZShwYXJhbXMsIHVwZGF0ZXMsIGNvbnRleHQpKSB8fCB7fTtcbiAgICAgICAgICAgIGNvbnN0IGFwcGxpZWRTY2hlbWEgPSBjb250ZXh0LnN5bmMuc2NoZW1hO1xuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICByZXN1bHQ6IHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHJlc3VsdCB8fCBbXSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0sIGFwcGxpZWRTY2hlbWEpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICA6IHVuZGVmaW5lZDtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lLFxuICAgICAgICBkaXNwbGF5TmFtZSxcbiAgICAgICAgZGVzY3JpcHRpb24sXG4gICAgICAgIHNjaGVtYTogbm9ybWFsaXplZFNjaGVtYSxcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgICAgICBnZXR0ZXI6IHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjYWNoZVR0bFNlY3M6IDAsXG4gICAgICAgICAgICBleGVjdXRlLFxuICAgICAgICAgICAgZXhlY3V0ZVVwZGF0ZSxcbiAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSxcbiAgICAgICAgICAgIGlzU3luY0Zvcm11bGE6IHRydWUsXG4gICAgICAgICAgICBzdXBwb3J0c1VwZGF0ZXM6IEJvb2xlYW4oZXhlY3V0ZVVwZGF0ZSksXG4gICAgICAgICAgICBzdXBwb3J0c0dldFBlcm1pc3Npb25zOiBCb29sZWFuKGV4ZWN1dGVHZXRQZXJtaXNzaW9ucyksXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgZXhlY3V0ZUdldFBlcm1pc3Npb25zOiBleGVjdXRlR2V0UGVybWlzc2lvbnMsXG4gICAgICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGRlZmluaXRpb24udmFsaWRhdGVQYXJhbWV0ZXJzKSxcbiAgICAgICAgfSxcbiAgICAgICAgZ2V0U2NoZW1hOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXRTY2hlbWEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGVudGl0eU5hbWUsXG4gICAgICAgIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucyxcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyhuYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgcm9sZSxcbiAgICB9O1xufVxuZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gbWFrZVN5bmNUYWJsZTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZVN5bmNUYWJsZUxlZ2FjeShuYW1lLCBzY2hlbWEsIGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCwgZHluYW1pY09wdGlvbnMgPSB7fSwgZGlzcGxheU5hbWUpIHtcbiAgICB2YXIgX2E7XG4gICAgaWYgKCEoKF9hID0gc2NoZW1hLmlkZW50aXR5KSA9PT0gbnVsbCB8fCBfYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2EubmFtZSkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdMZWdhY3kgc3luYyB0YWJsZXMgbXVzdCBzcGVjaWZ5IGlkZW50aXR5Lm5hbWUnKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYS5fX3BhY2tJZCkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0RvIG5vdCB1c2UgdGhlIF9fcGFja0lkIGZpZWxkLCBpdCBpcyBvbmx5IGZvciBpbnRlcm5hbCBDb2RhIHVzZS4nKTtcbiAgICB9XG4gICAgcmV0dXJuIG1ha2VTeW5jVGFibGUoe1xuICAgICAgICBuYW1lLFxuICAgICAgICBkaXNwbGF5TmFtZSxcbiAgICAgICAgaWRlbnRpdHlOYW1lOiBzY2hlbWEuaWRlbnRpdHkubmFtZSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICBmb3JtdWxhLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIGR5bmFtaWNPcHRpb25zLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU3luY1RhYmxlTGVnYWN5ID0gbWFrZVN5bmNUYWJsZUxlZ2FjeTtcbi8qKlxuICogQ3JlYXRlcyBhIGR5bmFtaWMgc3luYyB0YWJsZSBkZWZpbml0aW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZUR5bmFtaWNTeW5jVGFibGUoe1xuICogICBuYW1lOiBcIk15U3luY1RhYmxlXCIsXG4gKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQpID0+IHtcbiAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkubmFtZTtcbiAqICAgfSxcbiAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCkgPT4ge1xuICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5icm93c2VyTGluaztcbiAqICAgfSxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRHluYW1pY1N5bmNUYWJsZSh7IG5hbWUsIGRpc3BsYXlOYW1lLCBkZXNjcmlwdGlvbiwgZ2V0TmFtZTogZ2V0TmFtZURlZiwgZ2V0U2NoZW1hOiBnZXRTY2hlbWFEZWYsIGlkZW50aXR5TmFtZSwgZ2V0RGlzcGxheVVybDogZ2V0RGlzcGxheVVybERlZiwgZm9ybXVsYSwgbGlzdER5bmFtaWNVcmxzOiBsaXN0RHluYW1pY1VybHNEZWYsIHNlYXJjaER5bmFtaWNVcmxzOiBzZWFyY2hEeW5hbWljVXJsc0RlZiwgZW50aXR5TmFtZSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMsIHBsYWNlaG9sZGVyU2NoZW1hOiBwbGFjZWhvbGRlclNjaGVtYUlucHV0LCBwcm9wZXJ0eU9wdGlvbnMsIH0pIHtcbiAgICBjb25zdCBwbGFjZWhvbGRlclNjaGVtYSA9IHBsYWNlaG9sZGVyU2NoZW1hSW5wdXQgfHxcbiAgICAgICAgLy8gZGVmYXVsdCBwbGFjZWhvbGRlciBvbmx5IHNob3dzIGEgY29sdW1uIG9mIGlkLCB3aGljaCB3aWxsIGJlIHJlcGxhY2VkIGxhdGVyIGJ5IHRoZSBkeW5hbWljIHNjaGVtYS5cbiAgICAgICAgKDAsIHNjaGVtYV8zLm1ha2VPYmplY3RTY2hlbWEpKHtcbiAgICAgICAgICAgIHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICAgICAgICBpZFByb3BlcnR5OiAnaWQnLFxuICAgICAgICAgICAgZGlzcGxheVByb3BlcnR5OiAnaWQnLFxuICAgICAgICAgICAgaWRlbnRpdHk6IHsgbmFtZTogaWRlbnRpdHlOYW1lIH0sXG4gICAgICAgICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgICAgICAgICAgaWQ6IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgY29uc3QgZ2V0TmFtZSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldE5hbWVEZWYpO1xuICAgIGNvbnN0IGdldFNjaGVtYSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldFNjaGVtYURlZik7XG4gICAgY29uc3QgZ2V0RGlzcGxheVVybCA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldERpc3BsYXlVcmxEZWYpO1xuICAgIGNvbnN0IGxpc3REeW5hbWljVXJscyA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGxpc3REeW5hbWljVXJsc0RlZik7XG4gICAgY29uc3Qgc2VhcmNoRHluYW1pY1VybHMgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihzZWFyY2hEeW5hbWljVXJsc0RlZik7XG4gICAgY29uc3QgdGFibGUgPSBtYWtlU3luY1RhYmxlKHtcbiAgICAgICAgbmFtZSxcbiAgICAgICAgZGlzcGxheU5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICBpZGVudGl0eU5hbWUsXG4gICAgICAgIHNjaGVtYTogcGxhY2Vob2xkZXJTY2hlbWEsXG4gICAgICAgIGZvcm11bGEsXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgZHluYW1pY09wdGlvbnM6IHsgZ2V0U2NoZW1hLCBlbnRpdHlOYW1lLCBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMsIHByb3BlcnR5T3B0aW9ucyB9LFxuICAgIH0pO1xuICAgIHJldHVybiB7XG4gICAgICAgIC4uLnRhYmxlLFxuICAgICAgICBpc0R5bmFtaWM6IHRydWUsXG4gICAgICAgIGdldERpc3BsYXlVcmw6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldERpc3BsYXlVcmwsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGxpc3REeW5hbWljVXJsczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEobGlzdER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBzZWFyY2hEeW5hbWljVXJsczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoc2VhcmNoRHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGdldE5hbWU6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldE5hbWUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgfTtcbn1cbmV4cG9ydHMubWFrZUR5bmFtaWNTeW5jVGFibGUgPSBtYWtlRHluYW1pY1N5bmNUYWJsZTtcbi8qKlxuICogSGVscGVyIHRvIGdlbmVyYXRlIGEgZm9ybXVsYSB0aGF0IGZldGNoZXMgYSBsaXN0IG9mIGVudGl0aWVzIGZyb20gYSBnaXZlbiBVUkwgYW5kIHJldHVybnMgdGhlbS5cbiAqXG4gKiBPbmUgb2YgdGhlIHNpbXBsZXN0IGJ1dCBtb3N0IGNvbW1vbiB1c2UgY2FzZXMgZm9yIGEgcGFjayBmb3JtdWxhIGlzIHRvIG1ha2UgYSByZXF1ZXN0IHRvIGFuIEFQSVxuICogZW5kcG9pbnQgdGhhdCByZXR1cm5zIGEgbGlzdCBvZiBvYmplY3RzLCBhbmQgdGhlbiByZXR1cm4gdGhvc2Ugb2JqZWN0cyBlaXRoZXIgYXMtaXNcbiAqIG9yIHdpdGggc2xpZ2h0IHRyYW5zZm9ybWF0aW9ucy4gVGhlIGNhbiBiZSBhY2NvbXBsaXNoZWQgd2l0aCBhbiBgZXhlY3V0ZWAgZnVuY3Rpb24gdGhhdCBkb2VzXG4gKiBleGFjdGx5IHRoYXQsIGJ1dCBhbHRlcm5hdGl2ZWx5IHlvdSBjb3VsZCB1c2UgYG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhYCBhbmQgYW5cbiAqIGBleGVjdXRlYCBpbXBsZW1lbnRhdGlvbiB3aWxsIGJlIGdlbmVyYXRlZCBmb3IgeW91LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhKHtcbiAqICAgbmFtZTogXCJVc2Vyc1wiLFxuICogICBkZXNjcmlwdGlvbjogXCJSZXR1cm5zIGEgbGlzdCBvZiB1c2Vycy5cIlxuICogICAvLyBUaGlzIHdpbGwgZ2VuZXJhdGUgYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgbWFrZXMgYSBHRVQgcmVxdWVzdCB0byB0aGUgZ2l2ZW4gVVJMLlxuICogICByZXF1ZXN0OiB7XG4gKiAgICAgbWV0aG9kOiAnR0VUJyxcbiAqICAgICB1cmw6ICdodHRwczovL2FwaS5leGFtcGxlLmNvbS91c2VycycsXG4gKiAgIH0sXG4gKiAgIHJlc3BvbnNlOiB7XG4gKiAgICAgLy8gU3VwcG9zZSB0aGUgcmVzcG9uc2UgYm9keSBoYXMgdGhlIGZvcm0gYHt1c2VyczogW3sgLi4udXNlcjEgfSwgeyAuLi51c2VyMiB9XX1gLlxuICogICAgIC8vIFRoaXMgXCJwcm9qZWN0aW9uXCIga2V5IHRlbGxzIHRoZSBgZXhlY3V0ZWAgZnVuY3Rpb24gdGhhdCB0aGUgbGlzdCBvZiByZXN1bHRzIHRvIHJldHVyblxuICogICAgIC8vIGNhbiBiZSBmb3VuZCBpbiB0aGUgb2JqZWN0IHByb3BlcnR5IGB1c2Vyc2AuIElmIG9taXR0ZWQsIHRoZSByZXNwb25zZSBib2R5IGl0c2VsZlxuICogICAgIC8vIHNob3VsZCBiZSB0aGUgbGlzdCBvZiByZXN1bHRzLlxuICogICAgIHByb2plY3RLZXk6ICd1c2VycycsXG4gKiAgICAgc2NoZW1hOiBVc2VyU2NoZW1hLFxuICogICB9LFxuICogfSk7XG4gKi9cbmZ1bmN0aW9uIG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhKHsgcmVzcG9uc2UsIC4uLmRlZmluaXRpb24gfSkge1xuICAgIGNvbnN0IHsgcmVxdWVzdCwgLi4ucmVzdCB9ID0gZGVmaW5pdGlvbjtcbiAgICBjb25zdCB7IHBhcmFtZXRlcnMgfSA9IHJlc3Q7XG4gICAgcmVzcG9uc2Uuc2NoZW1hID0gcmVzcG9uc2Uuc2NoZW1hID8gKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkocmVzcG9uc2Uuc2NoZW1hKSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCB7IG9uRXJyb3IgfSA9IHJlc3BvbnNlO1xuICAgIGNvbnN0IHJlcXVlc3RIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzIuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcikocmVxdWVzdCwgcGFyYW1ldGVycyk7XG4gICAgY29uc3QgcmVzcG9uc2VIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzEuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIpKHJlc3BvbnNlKTtcbiAgICBmdW5jdGlvbiBleGVjdXRlKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICByZXR1cm4gY29udGV4dC5mZXRjaGVyXG4gICAgICAgICAgICAuZmV0Y2gocmVxdWVzdEhhbmRsZXIocGFyYW1zKSlcbiAgICAgICAgICAgIC5jYXRjaChlcnIgPT4ge1xuICAgICAgICAgICAgLy8gb25FcnJvciBzaG91bGQgdGhyb3csIGJ1dCBpZiBpdCBkb2Vzbid0IHdlJ2xsIGp1c3QgcmV0aHJvdyB0aGUgb3JpZ2luYWwgZXJyb3IuXG4gICAgICAgICAgICBvbkVycm9yID09PSBudWxsIHx8IG9uRXJyb3IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC50aGVuKHJlc3BvbnNlSGFuZGxlcik7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCByZXN0LCB7XG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICBzY2hlbWE6IHJlc3BvbnNlLnNjaGVtYSxcbiAgICAgICAgdmFsaWRhdGVQYXJhbWV0ZXJzOiB3cmFwTWV0YWRhdGFGdW5jdGlvbihkZWZpbml0aW9uLnZhbGlkYXRlUGFyYW1ldGVycyksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gbWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGE7XG4vLyBUT0RPKGpvbmF0aGFuL2Vrb2xlZGEpOiBGbGVzaCBvdXQgYSBndWlkZSBmb3IgZW1wdHkgZm9ybXVsYXMgaWYgdGhpcyBpcyBzb21ldGhpbmcgd2UgY2FyZSB0byBzdXBwb3J0LlxuLy8gV2UgcHJvYmFibHkgYWxzbyBuZWVkIHRoZSBidWlsZGVyJ3MgYWRkRm9ybXVsYSgpIG1ldGhvZCB0byBzdXBwb3J0IGVtcHR5IGZvcm11bGEgZGVmcyBpZiBpdCBkb2Vzbid0IGFscmVhZHkuXG4vKipcbiAqIENyZWF0ZXMgdGhlIGRlZmluaXRpb24gb2YgYW4gXCJlbXB0eVwiIGZvcm11bGEsIHRoYXQgaXMsIGEgZm9ybXVsYSB0aGF0IHVzZXMgYSB7QGxpbmsgUmVxdWVzdEhhbmRsZXJUZW1wbGF0ZX1cbiAqIHRvIGRlZmluZSBhbiBpbXBsZW1lbnRhdGlvbiBmb3IgdGhlIGZvcm11bGEgcmF0aGVyIHRoYW4gaW1wbGVtZW50aW5nIGFuIGFjdHVhbCBgZXhlY3V0ZWAgZnVuY3Rpb25cbiAqIGluIEphdmFTY3JpcHQuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlRW1wdHlGb3JtdWxhKHtcbiAgICBuYW1lOiBcIkdldFdpZGdldFwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIkdldHMgYSB3aWRnZXQuXCIsXG4gICAgcmVxdWVzdDoge1xuICAgICAgdXJsOiBcImh0dHBzOi8vZXhhbXBsZS5jb20vd2lkZ2V0cy97aWR9XCIsXG4gICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgfSxcbiAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe3R5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsIG5hbWU6IFwiaWRcIiwgZGVzY3JpcHRpb246IFwiVGhlIElEIG9mIHRoZSB3aWRnZXQgdG8gZ2V0LlwifSksXG4gICAgXSxcbiAgfSksXG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZUVtcHR5Rm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgY29uc3QgeyByZXF1ZXN0LCAuLi5yZXN0IH0gPSBkZWZpbml0aW9uO1xuICAgIGNvbnN0IHsgcGFyYW1ldGVycyB9ID0gcmVzdDtcbiAgICBjb25zdCByZXF1ZXN0SGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18yLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIpKHJlcXVlc3QsIHBhcmFtZXRlcnMpO1xuICAgIGZ1bmN0aW9uIGV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgIHJldHVybiBjb250ZXh0LmZldGNoZXIuZmV0Y2gocmVxdWVzdEhhbmRsZXIocGFyYW1zKSkudGhlbigoKSA9PiAnJyk7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCByZXN0LCB7XG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICB2YWxpZGF0ZVBhcmFtZXRlcnM6IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGRlZmluaXRpb24udmFsaWRhdGVQYXJhbWV0ZXJzKSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IG1ha2VFbXB0eUZvcm11bGE7XG5mdW5jdGlvbiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMobmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgIGlmICghbmFtZWRQcm9wZXJ0eU9wdGlvbnMpIHtcbiAgICAgICAgcmV0dXJuIG5hbWVkUHJvcGVydHlPcHRpb25zO1xuICAgIH1cbiAgICBjb25zdCByZXN1bHQgPSB7fTtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgT2JqZWN0LmtleXMobmFtZWRQcm9wZXJ0eU9wdGlvbnMpKSB7XG4gICAgICAgIHJlc3VsdFtuYW1lXSA9IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKG5hbWVkUHJvcGVydHlPcHRpb25zW25hbWVdLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnM7XG5mdW5jdGlvbiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICB2YXIgX2E7XG4gICAgaWYgKGZvcm11bGEgJiYgY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5mb3JtdWxhLFxuICAgICAgICAgICAgcGFyYW1ldGVyczogZm9ybXVsYS5wYXJhbWV0ZXJzLm1hcCgocGFyYW0pID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5wYXJhbSxcbiAgICAgICAgICAgICAgICAgICAgYXV0b2NvbXBsZXRlOiBwYXJhbS5hdXRvY29tcGxldGVcbiAgICAgICAgICAgICAgICAgICAgICAgID8gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEocGFyYW0uYXV0b2NvbXBsZXRlLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpXG4gICAgICAgICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB2YXJhcmdQYXJhbWV0ZXJzOiAoX2EgPSBmb3JtdWxhLnZhcmFyZ1BhcmFtZXRlcnMpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5tYXAoKHBhcmFtKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4ucGFyYW0sXG4gICAgICAgICAgICAgICAgICAgIGF1dG9jb21wbGV0ZTogcGFyYW0uYXV0b2NvbXBsZXRlXG4gICAgICAgICAgICAgICAgICAgICAgICA/IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHBhcmFtLmF1dG9jb21wbGV0ZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gZm9ybXVsYTtcbn1cbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEgPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYTtcbi8vIFRoaXMgaGVscGVyIG1ldGhvZCBmaW5kcyBhbnkgaW5saW5lIG9wdGlvbnMgZnVuY3Rpb25zIGluIGEgc3RhdGljIHN5bmMgdGFibGUgc2NoZW1hLlxuLy8gVGhlc2UgZnVuY3Rpb25zIHdpbGwgbmVlZCB0byBiZSBleHRyYWN0ZWQgaW50byB0aGUgXCJuYW1lZFByb3BlcnR5T3B0aW9uc1wiIHByb3BlcnR5IG9uIHRoZSBzeW5jXG4vLyB0YWJsZSBhbmQgcmVwbGFjZWQgd2l0aCBzdHJpbmdzLlxuLy9cbi8vIE5vdCB0aGF0IHdlIHdvbid0IGRldGVjdCBvcHRpb25zIGZ1bmN0aW9ucyB3aXRoaW4gbmVzdGVkIG9iamVjdCBzY2hlbWFzLCBidXQgdGhhdCdzIG5vdCBuZWNlc3Nhcnlcbi8vIGhlcmU6IHRoZSBvbmx5IHR5cGVzIHlvdSBjYW4gb3B0aW9ucyBpbiBhIDItd2F5IHNjaGVtYSBhcmUgdGhlIHRvcC1sZXZlbCBvbmVzLlxuZnVuY3Rpb24gbGlzdFByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyhzY2hlbWEpIHtcbiAgICBjb25zdCByZXN1bHQgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHByb3BlcnR5TmFtZSBvZiBPYmplY3Qua2V5cyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgY29uc3QgcHJvcGVydHlTY2hlbWEgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSk7XG4gICAgICAgIGlmICghcHJvcGVydHlTY2hlbWEgfHwgISgnb3B0aW9ucycgaW4gcHJvcGVydHlTY2hlbWEpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB7IG9wdGlvbnMgfSA9IHByb3BlcnR5U2NoZW1hO1xuICAgICAgICBpZiAoIW9wdGlvbnMpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2Ygb3B0aW9ucyAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmVzdWx0LnB1c2gocHJvcGVydHlOYW1lKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbi8vIFRPRE8oZHdlaXR6bWFuKTogVXNlIGZpeGVkSWQgZm9yIHRoZSBhdXRvY29tcGxldGUgbmFtZSB3aGVuIGF2YWlsYWJsZSB0byBzdXBwb3J0IHByb3BlcnR5IHJlbmFtZXMuXG4vLyBGaW5kcyBhbnkgaW5saW5lIG9wdGlvbnMgZnVuY3Rpb25zIHdpdGhpbiB0aGUgaW5wdXRTY2hlbWEgYW5kIHJlcGxhY2VzIHRoZW1cbi8vIHdpdGggc3RyaW5ncyByZWZlcmVuY2VzIGludG8gdGhlIHJldHVybmVkIG5hbWVkUHJvcGVydHlPcHRpb25zLlxuZnVuY3Rpb24gbW92ZUpzUHJvcGVydHlPcHRpb25zRnVuY3Rpb25zVG9Gb3JtdWxhcyh7IGlucHV0U2NoZW1hLCAvLyBETyBOT1QgTVVUQVRFIGlucHV0U2NoZW1hIVxuc2NoZW1hLCBpZGVudGl0eU5hbWUsIH0pIHtcbiAgICAvLyBDb252ZXJ0aW5nIEpTIGZ1bmN0aW9ucyB0byBzdHJpbmdzIGhhcHBlbnMgb24gaW5wdXRTY2hlbWEgaW5zdGVhZCBvZiB0aGUgZGVlcCBjb3BpZWQgdmVyc2lvbiBiZWNhdXNlIHRoZVxuICAgIC8vIGRlZXAgY29weSB3aWxsIGhhdmUgYWxyZWFkeSB0aHJvd24gYXdheSBhbnkgSlMgZnVuY3Rpb25zLlxuICAgIGNvbnN0IG5hbWVkUHJvcGVydHlPcHRpb25zID0ge307XG4gICAgY29uc3QgcHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zID0gbGlzdFByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyhpbnB1dFNjaGVtYSk7XG4gICAgaWYgKCFwcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMubGVuZ3RoKSB7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGZvciAoY29uc3QgcHJvcGVydHlOYW1lIG9mIHByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucykge1xuICAgICAgICBjb25zdCBpbnB1dFNjaGVtYVdpdGhvdXRBcnJheSA9ICgwLCBzY2hlbWFfNC5tYXliZVVud3JhcEFycmF5U2NoZW1hKShpbnB1dFNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICBjb25zdCBvdXRwdXRTY2hlbWEgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSk7XG4gICAgICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKCgwLCBzY2hlbWFfNy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMpKGlucHV0U2NoZW1hV2l0aG91dEFycmF5KSwgYFByb3BlcnR5IFwiJHtwcm9wZXJ0eU5hbWV9XCIgbXVzdCBoYXZlIGNvZGFUeXBlIG9mIFZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCBvciBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSB0byBjb25maWd1cmUgcHJvcGVydHkgb3B0aW9uc2ApO1xuICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKSgoMCwgc2NoZW1hXzcudW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKShvdXRwdXRTY2hlbWEpLCBgUHJvcGVydHkgXCIke3Byb3BlcnR5TmFtZX1cIiBsb3N0IGNvZGFUeXBlIG9uIGRlZXAgY29weT8uLi5gKTtcbiAgICAgICAgb3V0cHV0U2NoZW1hLm9wdGlvbnMgPSBwcm9wZXJ0eU5hbWU7XG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zW3Byb3BlcnR5TmFtZV0gPSBtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSh7XG4gICAgICAgICAgICBleGVjdXRlOiBpbnB1dFNjaGVtYVdpdGhvdXRBcnJheS5vcHRpb25zLFxuICAgICAgICAgICAgc2NoZW1hOiBzY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdLFxuICAgICAgICAgICAgbmFtZTogYCR7aWRlbnRpdHlOYW1lfS4ke3Byb3BlcnR5TmFtZX0uT3B0aW9uc2AsXG4gICAgICAgIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbmFtZWRQcm9wZXJ0eU9wdGlvbnM7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLlBhY2tEZWZpbml0aW9uQnVpbGRlciA9IGV4cG9ydHMubmV3UGFjayA9IHZvaWQgMDtcbmNvbnN0IHR5cGVzXzEgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpXzEgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfMiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV8zID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfNSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV82ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgbWlncmF0aW9uXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL21pZ3JhdGlvblwiKTtcbmNvbnN0IGFwaV83ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuLyoqXG4gKiBDcmVhdGVzIGEgbmV3IHNrZWxldG9uIHBhY2sgZGVmaW5pdGlvbiB0aGF0IGNhbiBiZSBhZGRlZCB0by5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBleHBvcnQgY29uc3QgcGFjayA9IG5ld1BhY2soKTtcbiAqIHBhY2suYWRkRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgbmFtZTogJ015Rm9ybXVsYScsIC4uLn0pO1xuICogcGFjay5hZGRTeW5jVGFibGUoJ015VGFibGUnLCAuLi4pO1xuICogcGFjay5zZXRVc2VyQXV0aGVudGljYXRpb24oe3R5cGU6IEF1dGhlbnRpY2F0aW9uVHlwZS5IZWFkZXJCZWFyZXJUb2tlbn0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG5ld1BhY2soZGVmaW5pdGlvbikge1xuICAgIHJldHVybiBuZXcgUGFja0RlZmluaXRpb25CdWlsZGVyKGRlZmluaXRpb24pO1xufVxuZXhwb3J0cy5uZXdQYWNrID0gbmV3UGFjaztcbi8qKlxuICogQSBjbGFzcyB0aGF0IGFzc2lzdHMgaW4gY29uc3RydWN0aW5nIGEgcGFjayBkZWZpbml0aW9uLiBVc2Uge0BsaW5rIG5ld1BhY2t9IHRvIGNyZWF0ZSBvbmUuXG4gKi9cbmNsYXNzIFBhY2tEZWZpbml0aW9uQnVpbGRlciB7XG4gICAgLyoqXG4gICAgICogQ29uc3RydWN0cyBhIHtAbGluayBQYWNrRGVmaW5pdGlvbkJ1aWxkZXJ9LiBIb3dldmVyLCBgY29kYS5uZXdQYWNrKClgIHNob3VsZCBiZSB1c2VkIGluc3RlYWRcbiAgICAgKiByYXRoZXIgdGhhbiBjb25zdHJ1Y3RpbmcgYSBidWlsZGVyIGRpcmVjdGx5LlxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgeyBmb3JtdWxhcywgZm9ybWF0cywgc3luY1RhYmxlcywgc2tpbGxzLCBuZXR3b3JrRG9tYWlucywgZGVmYXVsdEF1dGhlbnRpY2F0aW9uLCBzeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24sIHZlcnNpb24sIGZvcm11bGFOYW1lc3BhY2UsIHNraWxsRW50cnlwb2ludHMsIH0gPSBkZWZpbml0aW9uIHx8IHt9O1xuICAgICAgICB0aGlzLmZvcm11bGFzID0gZm9ybXVsYXMgfHwgW107XG4gICAgICAgIHRoaXMuZm9ybWF0cyA9IGZvcm1hdHMgfHwgW107XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcyA9IHN5bmNUYWJsZXMgfHwgW107XG4gICAgICAgIHRoaXMuc2tpbGxzID0gc2tpbGxzIHx8IFtdO1xuICAgICAgICB0aGlzLnNraWxsRW50cnlwb2ludHMgPSBza2lsbEVudHJ5cG9pbnRzO1xuICAgICAgICB0aGlzLm5ldHdvcmtEb21haW5zID0gbmV0d29ya0RvbWFpbnMgfHwgW107XG4gICAgICAgIHRoaXMuZGVmYXVsdEF1dGhlbnRpY2F0aW9uID0gZGVmYXVsdEF1dGhlbnRpY2F0aW9uO1xuICAgICAgICB0aGlzLnN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiA9IHN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbjtcbiAgICAgICAgdGhpcy52ZXJzaW9uID0gdmVyc2lvbjtcbiAgICAgICAgdGhpcy5mb3JtdWxhTmFtZXNwYWNlID0gZm9ybXVsYU5hbWVzcGFjZSB8fCAnRGVwcmVjYXRlZCc7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBmb3JtdWxhIGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL0Zvcm11bGFgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIGZvcm11bGEuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkRm9ybXVsYSh7XG4gICAgICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAqICAgIG5hbWU6ICdNeUZvcm11bGEnLFxuICAgICAqICAgIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24uJyxcbiAgICAgKiAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICogICAgICBtYWtlUGFyYW1ldGVyKHtcbiAgICAgKiAgICAgICAgdHlwZTogUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICogICAgICAgIG5hbWU6ICdteVBhcmFtJyxcbiAgICAgKiAgICAgICAgZGVzY3JpcHRpb246ICdNeSBwYXJhbSBkZXNjcmlwdGlvbi4nLFxuICAgICAqICAgICAgfSksXG4gICAgICogICAgXSxcbiAgICAgKiAgICBleGVjdXRlOiBhc3luYyAoW3BhcmFtXSkgPT4ge1xuICAgICAqICAgICAgcmV0dXJuIGBIZWxsbyAke3BhcmFtfWA7XG4gICAgICogICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgZm9ybXVsYSA9ICgwLCBhcGlfMy5tYWtlRm9ybXVsYSkoe1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZm9ybXVsYXMucHVzaChmb3JtdWxhKTsgLy8gV1RGXG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9TeW5jVGFibGVgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIHN5bmMgdGFibGUuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkU3luY1RhYmxlKHtcbiAgICAgKiAgIG5hbWU6ICdNeVN5bmNUYWJsZScsXG4gICAgICogICBpZGVudGl0eU5hbWU6ICdFbnRpdHlOYW1lJyxcbiAgICAgKiAgIHNjaGVtYTogY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgICAgKiAgICAgLi4uXG4gICAgICogICB9KSxcbiAgICAgKiAgIGZvcm11bGE6IHtcbiAgICAgKiAgICAgLi4uXG4gICAgICogICB9LFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZFN5bmNUYWJsZShkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IGNvbm5lY3Rpb25SZXF1aXJlbWVudFRvVXNlID0gZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudDtcbiAgICAgICAgY29uc3Qgc3luY1RhYmxlID0gKDAsIGFwaV80Lm1ha2VTeW5jVGFibGUpKHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGNvbm5lY3Rpb25SZXF1aXJlbWVudFRvVXNlLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzLnB1c2goc3luY1RhYmxlKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBkeW5hbWljIHN5bmMgdGFibGUgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvRHluYW1pY1N5bmNUYWJsZWAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b24gc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGREeW5hbWljU3luY1RhYmxlKHtcbiAgICAgKiAgIG5hbWU6IFwiTXlTeW5jVGFibGVcIixcbiAgICAgKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmNpdG9uIChjb250ZXh0KSA9PiB7XG4gICAgICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAgICAgKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkubmFtZTtcbiAgICAgKiAgIH0sXG4gICAgICogICBnZXROYW1lOiBhc3luYyBmdW5jdGlvbiAoY29udGV4dCkgPT4ge1xuICAgICAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gICAgICogICAgIHJldHVybiByZXNwb25zZS5ib2R5LmJyb3dzZXJMaW5rO1xuICAgICAqICAgfSxcbiAgICAgKiAgIC4uLlxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZER5bmFtaWNTeW5jVGFibGUoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCBkeW5hbWljU3luY1RhYmxlID0gKDAsIGFwaV8yLm1ha2VEeW5hbWljU3luY1RhYmxlKSh7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCB0aGlzLl9kZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzLnB1c2goZHluYW1pY1N5bmNUYWJsZSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgY29sdW1uIGZvcm1hdCBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9Db2x1bW5Gb3JtYXRgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIGZvcm1hdC5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGRDb2x1bW5Gb3JtYXQoe1xuICAgICAqICAgbmFtZTogJ015Q29sdW1uJyxcbiAgICAgKiAgIGZvcm11bGFOYW1lOiAnTXlGb3JtdWxhJyxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRDb2x1bW5Gb3JtYXQoZm9ybWF0KSB7XG4gICAgICAgIHRoaXMuZm9ybWF0cy5wdXNoKGZvcm1hdCk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgc2tpbGwgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvU2tpbGxgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIHNraWxsLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZFNraWxsKHtcbiAgICAgKiAgIG5hbWU6ICdNeVNraWxsJyxcbiAgICAgKiAgIGRpc3BsYXlOYW1lOiAnTXkgRGlzcGxheSBOYW1lJyxcbiAgICAgKiAgIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24uJyxcbiAgICAgKiAgIHByb21wdDogJ015IHByb21wdCcsXG4gICAgICogICAgdG9vbHM6IFt7dHlwZTogVG9vbFR5cGUuS25vd2xlZGdlLCBzb3VyY2U6IHt0eXBlOiBLbm93bGVkZ2VUb29sU291cmNlVHlwZS5HbG9iYWx9fV1cbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgYWRkU2tpbGwoc2tpbGwpIHtcbiAgICAgICAgdGhpcy5za2lsbHMucHVzaChza2lsbCk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoZSBlbnRyeXBvaW50cyB0aGF0IHRoZSBwYWNrIGFnZW50IGNhbiBiZSBpbnZva2VkIGZyb20uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0U2tpbGxFbnRyeXBvaW50cyh7XG4gICAgICogICBiZW5jaEluaXRpYWxpemF0aW9uOiB7c2tpbGxOYW1lOiAnTXlTa2lsbCd9LFxuICAgICAqICAgZGVmYXVsdENoYXQ6IHtza2lsbE5hbWU6ICdNeVNraWxsJ30sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIHNldFNraWxsRW50cnlwb2ludHMoZW50cnlwb2ludHMpIHtcbiAgICAgICAgdGhpcy5za2lsbEVudHJ5cG9pbnRzID0gZW50cnlwb2ludHM7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBfd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKGF1dGhlbnRpY2F0aW9uKSB7XG4gICAgICAgIGNvbnN0IHsgZ2V0Q29ubmVjdGlvbk5hbWU6IGdldENvbm5lY3Rpb25OYW1lRGVmLCBnZXRDb25uZWN0aW9uVXNlcklkOiBnZXRDb25uZWN0aW9uVXNlcklkRGVmLCBwb3N0U2V0dXA6IHBvc3RTZXR1cERlZiwgLi4ucmVzdCB9ID0gYXV0aGVudGljYXRpb247XG4gICAgICAgIGNvbnN0IGdldENvbm5lY3Rpb25OYW1lID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShnZXRDb25uZWN0aW9uTmFtZURlZik7XG4gICAgICAgIGNvbnN0IGdldENvbm5lY3Rpb25Vc2VySWQgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKGdldENvbm5lY3Rpb25Vc2VySWREZWYpO1xuICAgICAgICBjb25zdCBwb3N0U2V0dXAgPSBwb3N0U2V0dXBEZWYgPT09IG51bGwgfHwgcG9zdFNldHVwRGVmID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwb3N0U2V0dXBEZWYubWFwKHN0ZXAgPT4ge1xuICAgICAgICAgICAgY29uc3QgZ2V0T3B0aW9ucyA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoKDAsIG1pZ3JhdGlvbl8xLnNldEVuZHBvaW50RGVmSGVscGVyKShzdGVwKS5nZXRPcHRpb25zKTtcbiAgICAgICAgICAgIGNvbnN0IGdldE9wdGlvbnNGb3JtdWxhID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShzdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICAgICAgICAgIHJldHVybiB7IC4uLnN0ZXAsIGdldE9wdGlvbnMsIGdldE9wdGlvbnNGb3JtdWxhIH07XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4geyAuLi5yZXN0LCBnZXRDb25uZWN0aW9uTmFtZSwgZ2V0Q29ubmVjdGlvblVzZXJJZCwgcG9zdFNldHVwIH07XG4gICAgfVxuICAgIC8qKlxuICAgICAqIFNldHMgdGhpcyBwYWNrIHRvIHVzZSBhdXRoZW50aWNhdGlvbiBmb3IgaW5kaXZpZHVhbCB1c2VycywgdXNpbmcgdGhlXG4gICAgICogYXV0aGVudGljYXRpb24gbWV0aG9kIGlzIHRoZSBnaXZlbiBkZWZpbml0aW9uLlxuICAgICAqXG4gICAgICogRWFjaCB1c2VyIHdpbGwgbmVlZCB0byByZWdpc3RlciBhbiBhY2NvdW50IGluIG9yZGVyIHRvIHVzZSB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvVXNlckF1dGhlbnRpY2F0aW9uYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvblxuICAgICAqIGF1dGhlbnRpY2F0aW9uIGRlZmluaXRpb24uXG4gICAgICpcbiAgICAgKiBCeSBkZWZhdWx0LCB0aGlzIHdpbGwgc2V0IGEgZGVmYXVsdCBjb25uZWN0aW9uIChhY2NvdW50KSByZXF1aXJlbWVudCwgbWFraW5nIGEgdXNlciBhY2NvdW50XG4gICAgICogcmVxdWlyZWQgdG8gaW52b2tlIGFsbCBmb3JtdWxhcyBpbiB0aGlzIHBhY2sgdW5sZXNzIHlvdSBzcGVjaWZ5IGRpZmZlcmVudGx5IG9uIGEgcGFydGljdWxhclxuICAgICAqIGZvcm11bGEuIFRvIGNoYW5nZSB0aGUgZGVmYXVsdCwgeW91IGNhbiBwYXNzIGEgYGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnRgIG9wdGlvbiBpbnRvXG4gICAgICogdGhpcyBtZXRob2QuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0VXNlckF1dGhlbnRpY2F0aW9uKHtcbiAgICAgKiAgIHR5cGU6IEF1dGhlbnRpY2F0aW9uVHlwZS5IZWFkZXJCZWFyZXJUb2tlbixcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBzZXRVc2VyQXV0aGVudGljYXRpb24oYXV0aERlZikge1xuICAgICAgICBjb25zdCB7IGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuUmVxdWlyZWQsIC4uLmF1dGhlbnRpY2F0aW9uIH0gPSBhdXRoRGVmO1xuICAgICAgICBpZiAoYXV0aGVudGljYXRpb24udHlwZSA9PT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuTm9uZSB8fCBhdXRoZW50aWNhdGlvbi50eXBlID09PSB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZS5WYXJpb3VzKSB7XG4gICAgICAgICAgICB0aGlzLmRlZmF1bHRBdXRoZW50aWNhdGlvbiA9IGF1dGhlbnRpY2F0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5kZWZhdWx0QXV0aGVudGljYXRpb24gPSB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoYXV0aGVudGljYXRpb24pO1xuICAgICAgICB9XG4gICAgICAgIGlmIChhdXRoZW50aWNhdGlvbi50eXBlICE9PSB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZS5Ob25lKSB7XG4gICAgICAgICAgICB0aGlzLl9zZXREZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoaXMgcGFjayB0byB1c2UgYXV0aGVudGljYXRpb24gcHJvdmlkZWQgYnkgeW91IGFzIHRoZSBtYWtlciBvZiB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBZb3Ugd2lsbCBuZWVkIHRvIHJlZ2lzdGVyIGNyZWRlbnRpYWxzIHRvIHVzZSB3aXRoIHRoaXMgcGFjay4gV2hlbiB1c2VycyB1c2UgdGhlXG4gICAgICogcGFjaywgdGhlaXIgcmVxdWVzdHMgd2lsbCBiZSBhdXRoZW50aWNhdGVkIHdpdGggdGhvc2Ugc3lzdGVtIGNyZWRlbnRpYWxzLCB0aGV5IG5lZWRcbiAgICAgKiBub3QgcmVnaXN0ZXIgdGhlaXIgb3duIGFjY291bnQuXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvU3lzdGVtQXV0aGVudGljYXRpb25gIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uXG4gICAgICogYXV0aGVudGljYXRpb24gZGVmaW5pdGlvbi5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5zZXRTeXN0ZW1BdXRoZW50aWNhdGlvbih7XG4gICAgICogICB0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW4sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0U3lzdGVtQXV0aGVudGljYXRpb24oc3lzdGVtQXV0aGVudGljYXRpb24pIHtcbiAgICAgICAgLy8gVE9ETyhwYXRyaWNrKTogUmVtb3ZlIHRoaXMgY2FzdFxuICAgICAgICB0aGlzLnN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiA9IHRoaXMuX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhzeXN0ZW1BdXRoZW50aWNhdGlvbik7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBhZGRBZG1pbkF1dGhlbnRpY2F0aW9uKGFkbWluQXV0aCkge1xuICAgICAgICBpZiAoIXRoaXMuYWRtaW5BdXRoZW50aWNhdGlvbnMpIHtcbiAgICAgICAgICAgIHRoaXMuYWRtaW5BdXRoZW50aWNhdGlvbnMgPSBbXTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFkbWluQXV0aGVudGljYXRpb25zLnB1c2goe1xuICAgICAgICAgICAgLi4uYWRtaW5BdXRoLFxuICAgICAgICAgICAgYXV0aGVudGljYXRpb246IHRoaXMuX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhhZG1pbkF1dGguYXV0aGVudGljYXRpb24pLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgdGhlIGRvbWFpbiB0aGF0IHRoaXMgcGFjayBtYWtlcyBIVFRQIHJlcXVlc3RzIHRvLlxuICAgICAqIEZvciBleGFtcGxlLCBpZiB5b3VyIHBhY2sgbWFrZXMgSFRUUCByZXF1ZXN0cyB0byBcImFwaS5leGFtcGxlLmNvbVwiLFxuICAgICAqIHVzZSBcImV4YW1wbGUuY29tXCIgYXMgeW91ciBuZXR3b3JrIGRvbWFpbi5cbiAgICAgKlxuICAgICAqIElmIHlvdXIgcGFjayBtYWtlIEhUVFAgcmVxdWVzdHMsIGl0IG11c3QgZGVjbGFyZSBhIG5ldHdvcmsgZG9tYWluLFxuICAgICAqIGZvciBzZWN1cml0eSBwdXJwb3Nlcy4gQ29kYSBlbmZvcmNlcyB0aGF0IHlvdXIgcGFjayBjYW5ub3QgbWFrZSByZXF1ZXN0cyB0b1xuICAgICAqIGFueSB1bmRlY2xhcmVkIGRvbWFpbnMuXG4gICAgICpcbiAgICAgKiBZb3UgYXJlIGFsbG93ZWQgb25lIG5ldHdvcmsgZG9tYWluIHBlciBwYWNrIGJ5IGRlZmF1bHQuIElmIHlvdXIgcGFjayBuZWVkc1xuICAgICAqIHRvIGNvbm5lY3QgdG8gbXVsdGlwbGUgZG9tYWlucywgY29udGFjdCBDb2RhIFN1cHBvcnQgZm9yIGFwcHJvdmFsLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZE5ldHdvcmtEb21haW4oJ2V4YW1wbGUuY29tJyk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkTmV0d29ya0RvbWFpbiguLi5kb21haW4pIHtcbiAgICAgICAgdGhpcy5uZXR3b3JrRG9tYWlucy5wdXNoKC4uLmRvbWFpbik7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoZSBzZW1hbnRpYyB2ZXJzaW9uIG9mIHRoaXMgcGFjayB2ZXJzaW9uLCBlLmcuIGAnMS4yLjMnYC5cbiAgICAgKlxuICAgICAqIFRoaXMgaXMgb3B0aW9uYWwsIGFuZCB5b3Ugb25seSBuZWVkIHRvIHByb3ZpZGUgYSB2ZXJzaW9uIGlmIHlvdSBhcmUgbWFudWFsbHkgZG9pbmdcbiAgICAgKiBzZW1hbnRpYyB2ZXJzaW9uaW5nLCBvciB1c2luZyB0aGUgQ0xJLiBJZiB1c2luZyB0aGUgd2ViIGVkaXRvciwgeW91IGNhbiBvbWl0IHRoaXNcbiAgICAgKiBhbmQgdGhlIHdlYiBlZGl0b3Igd2lsbCBhdXRvbWF0aWNhbGx5IHByb3ZpZGUgYW4gYXBwcm9wcmlhdGUgc2VtYW50aWMgdmVyc2lvblxuICAgICAqIGVhY2ggdGltZSB5b3UgYnVpbGQgYSB2ZXJzaW9uLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLnNldFZlcnNpb24oJzEuMi4zJyk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0VmVyc2lvbih2ZXJzaW9uKSB7XG4gICAgICAgIHRoaXMudmVyc2lvbiA9IHZlcnNpb247XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBfc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudChjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAgICAgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGNvbm5lY3Rpb25SZXF1aXJlbWVudDtcbiAgICAgICAgLy8gUmV3cml0ZSBhbnkgZm9ybXVsYXMgb3Igc3luYyB0YWJsZXMgdGhhdCB3ZXJlIGFscmVhZHkgZGVmaW5lZCwgaW4gY2FzZSB0aGUgbWFrZXIgc2V0cyB0aGUgZGVmYXVsdFxuICAgICAgICAvLyBhZnRlciB0aGUgZmFjdC5cbiAgICAgICAgdGhpcy5mb3JtdWxhcyA9IHRoaXMuZm9ybXVsYXMubWFwKGZvcm11bGEgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIGZvcm11bGEuY29ubmVjdGlvblJlcXVpcmVtZW50ID8gZm9ybXVsYSA6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcyA9IHRoaXMuc3luY1RhYmxlcy5tYXAoc3luY1RhYmxlID0+IHtcbiAgICAgICAgICAgIGlmIChzeW5jVGFibGUuZ2V0dGVyLmNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzeW5jVGFibGU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmICgoMCwgYXBpXzEuaXNEeW5hbWljU3luY1RhYmxlKShzeW5jVGFibGUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3luY1RhYmxlLFxuICAgICAgICAgICAgICAgICAgICBnZXR0ZXI6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldHRlciwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgLy8gVGhlc2UgNCBhcmUgbWV0YWRhdGEgZm9ybXVsYXMsIHNvIHRoZXkgdXNlIENvbm5lY3Rpb25SZXF1aXJlbWVudC5SZXF1aXJlZFxuICAgICAgICAgICAgICAgICAgICAvLyBieSBkZWZhdWx0IGlmIHlvdSBkb24ndCBzcGVjaWZ5IGEgY29ubmVjdGlvbiByZXF1aXJlbWVudCAoYSBsZWdhY3kgYmVoYXZpb3JcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhhdCBpcyBjb25mdXNpbmcgYW5kIHBlcmhhcHMgdW5kZXNpcmFibGUgbm93IHRoYXQgd2UgaGF2ZSBiZXR0ZXIgYnVpbGRlcnMpLlxuICAgICAgICAgICAgICAgICAgICAvLyBXZSBkb24ndCBrbm93IGlmIHRoZSBtYWtlciBzZXQgUmVxdWlyZWQgZXhwbGljaXRseSBvciBpZiB3YXMganVzdCB0aGUgZGVmYXVsdCxcbiAgICAgICAgICAgICAgICAgICAgLy8gc28gd2UgZG9uJ3Qga25vdyBpZiB3ZSBzaG91bGQgb3ZlcndyaXRlIHRoZSBjb25uZWN0aW9uIHJlcXVpcmVtZW50LiBGb3IgbGFja1xuICAgICAgICAgICAgICAgICAgICAvLyBvZiBhIGJldHRlciBvcHRpb24sIHdlJ2xsIG92ZXJyaWRlIGl0IGhlcmUgcmVnYXJkbGVzcy4gVGhpcyBlbnN1cmUgdGhhdCB0aGVzZVxuICAgICAgICAgICAgICAgICAgICAvLyBkeW5hbWljIHN5bmMgdGFibGUgbWV0YWRhdGEgZm9ybXVsYXMgaGF2ZSB0aGUgc2FtZSBjb25uZXRpb24gcmVxdWlyZW1lbnQgYXMgdGhlXG4gICAgICAgICAgICAgICAgICAgIC8vIHN5bmMgdGFibGUgaXRzZWxmLCB3aGljaCBzZWVtcyBkZXNpcmFibGUgYmFzaWNhbGx5IDEwMCUgb2YgdGhlIHRpbWUgYW5kIHNob3VsZFxuICAgICAgICAgICAgICAgICAgICAvLyBhbHdheXMgd29yaywgYnV0IGl0IGRvZXMgZ2l2ZSByaXNlIHRvIGNvbmZ1c2luZyBiZWhhdmlvciB0aGF0IGNhbGxpbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCgpIGNhbiB3aXBlIGF3YXkgYW4gZXhwbGljaXQgY29ubmVjdGlvblxuICAgICAgICAgICAgICAgICAgICAvLyByZXF1aXJlbWVudCBvdmVycmlkZSBzZXQgb24gb25lIG9mIHRoZXNlIDQgbWV0YWRhdGEgZm9ybXVsYXMuXG4gICAgICAgICAgICAgICAgICAgIGdldE5hbWU6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldE5hbWUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGdldERpc3BsYXlVcmw6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldERpc3BsYXlVcmwsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGdldFNjaGVtYTogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0U2NoZW1hLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBsaXN0RHluYW1pY1VybHM6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmxpc3REeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgc2VhcmNoRHluYW1pY1VybHM6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLnNlYXJjaER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uczogKDAsIGFwaV82Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucykoc3luY1RhYmxlLm5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zeW5jVGFibGUsXG4gICAgICAgICAgICAgICAgICAgIGdldHRlcjogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0dGVyLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXRTY2hlbWE6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6ICgwLCBhcGlfNi5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMpKHN5bmNUYWJsZS5uYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxufVxuZXhwb3J0cy5QYWNrRGVmaW5pdGlvbkJ1aWxkZXIgPSBQYWNrRGVmaW5pdGlvbkJ1aWxkZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEgPSB2b2lkIDA7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuLi9zY2hlbWFcIik7XG4vKipcbiAqIEEgaGVscGVyIHRvIGV4dHJhY3QgcHJvcGVydGllcyBmcm9tS2V5cyBmcm9tIGEgc2NoZW1hIG9iamVjdC4gVGhpcyBpcyBtb3N0bHkgdXNlZnVsXG4gKiBpbiBwcm9jZXNzaW5nIHRoZSBjb250ZXh0LnN5bmMuc2NoZW1hIGluIGEgc3luYyBmb3JtdWxhLCB3aGVyZSB0aGUgc2NoZW1hIHdvdWxkIG9ubHlcbiAqIGluY2x1ZGUgYSBzdWJzZXQgb2YgcHJvcGVydGllcyB3aGljaCB3ZXJlIG1hbnVhbGx5IHNlbGVjdGVkIGJ5IHRoZSBQYWNrIHVzZXIuXG4gKi9cbmZ1bmN0aW9uIGdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEoc2NoZW1hKSB7XG4gICAgLy8gbWFrZSBpdCBlYXNpZXIgaWYgdGhlIGNhbGxlciBzaW1wbHkgcGFzc2VkIGluIHRoZSBmdWxsIHN5bmMgc2NoZW1hLlxuICAgIGlmIChzY2hlbWEudHlwZSA9PT0gc2NoZW1hXzEuVmFsdWVUeXBlLkFycmF5KSB7XG4gICAgICAgIHNjaGVtYSA9IHNjaGVtYS5pdGVtcztcbiAgICB9XG4gICAgaWYgKHNjaGVtYS50eXBlICE9PSBzY2hlbWFfMS5WYWx1ZVR5cGUuT2JqZWN0KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcmV0dXJuIFsuLi5uZXcgU2V0KE9iamVjdC5lbnRyaWVzKHNjaGVtYS5wcm9wZXJ0aWVzKS5tYXAoKFtrZXksIHByb3BlcnR5XSkgPT4gcHJvcGVydHkuZnJvbUtleSB8fCBrZXkpKV07XG59XG5leHBvcnRzLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEgPSBnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5TdmdDb25zdGFudHMgPSB2b2lkIDA7XG4vKiogQ29uc3RhbnRzIGZvciB3b3JraW5nIHdpdGggU1ZHIGltYWdlcy4gKi9cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tbmFtZXNwYWNlXG52YXIgU3ZnQ29uc3RhbnRzO1xuKGZ1bmN0aW9uIChTdmdDb25zdGFudHMpIHtcbiAgICAvKiogSUQgb2YgdGhlIG5vZGUgaW4gYSByZXR1cm5lZCBTVkcgZmlsZSB0aGF0IGlzIHRhcmdldGVkIHdoZW4gRGFyayBNb2RlIGlzIGVuYWJsZWQgaW4gQ29kYS4gKi9cbiAgICBTdmdDb25zdGFudHMuRGFya01vZGVGcmFnbWVudElkID0gJ0RhcmtNb2RlJztcbiAgICAvKiogUHJlZml4IHRvIHVzZSBmb3IgYmFzZS02NCBlbmNvZGVkIFNWR3MgcmV0dXJuZWQgYnkgZm9ybXVsYXMuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhdGFVcmxQcmVmaXggPSAnZGF0YTppbWFnZS9zdmcreG1sO2Jhc2U2NCwnO1xuICAgIC8qKiBQcmVmaXggdG8gdXNlIGZvciBiYXNlLTY0IGVuY29kZWQgU1ZHcyAodGhhdCBzdXBwb3J0IERhcmsgTW9kZSkgcmV0dXJuZWQgYnkgZm9ybXVsYXMuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhdGFVcmxQcmVmaXhXaXRoRGFya01vZGVTdXBwb3J0ID0gJ2RhdGE6aW1hZ2Uvc3ZnK3htbDtzdXBwb3J0c0RhcmtNb2RlPTE7YmFzZTY0LCc7XG59KShTdmdDb25zdGFudHMgfHwgKGV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gU3ZnQ29uc3RhbnRzID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbi8qKlxuICogVGhlIGNvcmUgY29tcG9uZW50cyBvZiB0aGUgUGFjayBTREsuIFRoZXNlIGZ1bmN0aW9ucyBhbmQgdHlwZXMgYXJlIHVzZWQgdG9cbiAqIGRlZmluZSB5b3VyIFBhY2ssIGl0J3MgYnVpbGRpbmcgYmxvY2tzLCBhbmQgdGhlaXIgbG9naWMuXG4gKlxuICogVGhpcyBtb2R1bGUgaXMgaW1wb3J0ZWQgdXNpbmcgdGhlIGZvbGxvd2luZyBjb2RlOlxuICpcbiAqIGBgYHRzXG4gKiBpbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuICogYGBgXG4gKlxuICogQG1vZHVsZSBjb3JlXG4gKi9cbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubWFrZUF0dHJpYnV0aW9uTm9kZSA9IGV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBleHBvcnRzLlZhbHVlVHlwZSA9IGV4cG9ydHMuVmFsdWVIaW50VHlwZSA9IGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gZXhwb3J0cy5Qcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZSA9IGV4cG9ydHMuTGlua0Rpc3BsYXlUeXBlID0gZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IGV4cG9ydHMuRHVyYXRpb25Vbml0ID0gZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IGV4cG9ydHMuQXR0cmlidXRpb25Ob2RlVHlwZSA9IGV4cG9ydHMuZW5zdXJlVW5yZWFjaGFibGUgPSBleHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBleHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSBleHBvcnRzLmpvaW5VcmwgPSBleHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBleHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMgPSBleHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlRm9ybXVsYSA9IGV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IGV4cG9ydHMubWFrZUR5bmFtaWNTeW5jVGFibGUgPSBleHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gZXhwb3J0cy5tYWtlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5UeXBlID0gZXhwb3J0cy5NaXNzaW5nU2NvcGVzRXJyb3IgPSBleHBvcnRzLlN0YXR1c0NvZGVFcnJvciA9IGV4cG9ydHMuUHJlY2FubmVkRGF0ZVJhbmdlID0gZXhwb3J0cy5QYXJhbWV0ZXJUeXBlID0gZXhwb3J0cy5OZXR3b3JrQ29ubmVjdGlvbiA9IGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IGV4cG9ydHMuQ29ubmVjdGlvblJlcXVpcmVtZW50ID0gZXhwb3J0cy5PcHRpb25zVHlwZSA9IGV4cG9ydHMuUGFja0RlZmluaXRpb25CdWlsZGVyID0gZXhwb3J0cy5uZXdQYWNrID0gZXhwb3J0cy5Qb3N0U2V0dXBUeXBlID0gZXhwb3J0cy5BdXRoZW50aWNhdGlvblR5cGUgPSB2b2lkIDA7XG5leHBvcnRzLlRvb2xUeXBlID0gZXhwb3J0cy5TY3JlZW5Bbm5vdGF0aW9uVHlwZSA9IGV4cG9ydHMuS25vd2xlZGdlVG9vbFNvdXJjZVR5cGUgPSBleHBvcnRzLlBlcm1pc3Npb25TeW5jTW9kZSA9IGV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBleHBvcnRzLlZhbGlkRmV0Y2hNZXRob2RzID0gZXhwb3J0cy53aXRoSWRlbnRpdHkgPSBleHBvcnRzLm1ha2VTY2hlbWEgPSBleHBvcnRzLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hID0gdm9pZCAwO1xudmFyIHR5cGVzXzEgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkF1dGhlbnRpY2F0aW9uVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGU7IH0gfSk7XG52YXIgdHlwZXNfMiA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUG9zdFNldHVwVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMi5Qb3N0U2V0dXBUeXBlOyB9IH0pO1xudmFyIGJ1aWxkZXJfMSA9IHJlcXVpcmUoXCIuL2J1aWxkZXJcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJuZXdQYWNrXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBidWlsZGVyXzEubmV3UGFjazsgfSB9KTtcbnZhciBidWlsZGVyXzIgPSByZXF1aXJlKFwiLi9idWlsZGVyXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUGFja0RlZmluaXRpb25CdWlsZGVyXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBidWlsZGVyXzIuUGFja0RlZmluaXRpb25CdWlsZGVyOyB9IH0pO1xudmFyIGFwaV90eXBlc18xID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiT3B0aW9uc1R5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18xLk9wdGlvbnNUeXBlOyB9IH0pO1xudmFyIGFwaV90eXBlc18yID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQ29ubmVjdGlvblJlcXVpcmVtZW50XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfMi5Db25uZWN0aW9uUmVxdWlyZW1lbnQ7IH0gfSk7XG52YXIgYXBpXzEgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJVcGRhdGVPdXRjb21lXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMS5VcGRhdGVPdXRjb21lOyB9IH0pO1xudmFyIGFwaV90eXBlc18zID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiTmV0d29ya0Nvbm5lY3Rpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18zLk5ldHdvcmtDb25uZWN0aW9uOyB9IH0pO1xudmFyIGFwaV90eXBlc180ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUGFyYW1ldGVyVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzQuUGFyYW1ldGVyVHlwZTsgfSB9KTtcbnZhciBhcGlfdHlwZXNfNSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlByZWNhbm5lZERhdGVSYW5nZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzUuUHJlY2FubmVkRGF0ZVJhbmdlOyB9IH0pO1xudmFyIGFwaV8yID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU3RhdHVzQ29kZUVycm9yXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMi5TdGF0dXNDb2RlRXJyb3I7IH0gfSk7XG52YXIgYXBpXzMgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJNaXNzaW5nU2NvcGVzRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8zLk1pc3NpbmdTY29wZXNFcnJvcjsgfSB9KTtcbnZhciBhcGlfdHlwZXNfNiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc182LlR5cGU7IH0gfSk7XG52YXIgYXBpXzQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJVc2VyVmlzaWJsZUVycm9yXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNC5Vc2VyVmlzaWJsZUVycm9yOyB9IH0pO1xuLy8gRm9ybXVsYSBkZWZpbml0aW9uIGhlbHBlcnNcbnZhciBhcGlfNSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VNZXRhZGF0YUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV81Lm1ha2VNZXRhZGF0YUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzYgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzYubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGE7IH0gfSk7XG52YXIgYXBpXzcgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRHluYW1pY1N5bmNUYWJsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzcubWFrZUR5bmFtaWNTeW5jVGFibGU7IH0gfSk7XG52YXIgYXBpXzggPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRW1wdHlGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfOC5tYWtlRW1wdHlGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV85ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV85Lm1ha2VGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV8xMCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VTeW5jVGFibGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMC5tYWtlU3luY1RhYmxlOyB9IH0pO1xudmFyIGFwaV8xMSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTEubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzEyID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVBhcmFtZXRlclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEyLm1ha2VQYXJhbWV0ZXI7IH0gfSk7XG52YXIgYXBpXzEzID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHM7IH0gfSk7XG52YXIgYXBpXzE0ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzE0Lm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzE1ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwic2ltcGxlQXV0b2NvbXBsZXRlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTUuc2ltcGxlQXV0b2NvbXBsZXRlOyB9IH0pO1xuLy8gVVJMIGhlbHBlcnMuXG52YXIgdXJsXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImdldFF1ZXJ5UGFyYW1zXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMS5nZXRRdWVyeVBhcmFtczsgfSB9KTtcbnZhciB1cmxfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiam9pblVybFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdXJsXzIuam9pbjsgfSB9KTtcbnZhciB1cmxfMyA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwid2l0aFF1ZXJ5UGFyYW1zXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMy53aXRoUXVlcnlQYXJhbXM7IH0gfSk7XG4vLyBTY2hlbWEgaGVscGVycy5cbnZhciBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYTsgfSB9KTtcbi8vIFNWRyBjb25zdGFudHMuXG52YXIgc3ZnXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3N2Z1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlN2Z0NvbnN0YW50c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc3ZnXzEuU3ZnQ29uc3RhbnRzOyB9IH0pO1xuLy8gR2VuZXJhbCBVdGlsaXRpZXNcbnZhciBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiYXNzZXJ0Q29uZGl0aW9uXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb247IH0gfSk7XG52YXIgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZUV4aXN0c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzIuZW5zdXJlRXhpc3RzOyB9IH0pO1xudmFyIGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJlbnN1cmVOb25FbXB0eVN0cmluZ1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzMuZW5zdXJlTm9uRW1wdHlTdHJpbmc7IH0gfSk7XG52YXIgZW5zdXJlXzQgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZVVucmVhY2hhYmxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfNC5lbnN1cmVVbnJlYWNoYWJsZTsgfSB9KTtcbnZhciBzY2hlbWFfMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkF0dHJpYnV0aW9uTm9kZVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8yLkF0dHJpYnV0aW9uTm9kZVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzMgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJDdXJyZW5jeUZvcm1hdFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzMuQ3VycmVuY3lGb3JtYXQ7IH0gfSk7XG52YXIgc2NoZW1hXzQgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJEdXJhdGlvblVuaXRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV80LkR1cmF0aW9uVW5pdDsgfSB9KTtcbnZhciBzY2hlbWFfNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkVtYWlsRGlzcGxheVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV81LkVtYWlsRGlzcGxheVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzYgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZUNvcm5lclN0eWxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNi5JbWFnZUNvcm5lclN0eWxlOyB9IH0pO1xudmFyIHNjaGVtYV83ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW1hZ2VTaGFwZVN0eWxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNy5JbWFnZVNoYXBlU3R5bGU7IH0gfSk7XG52YXIgc2NoZW1hXzggPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZU91dGxpbmVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV84LkltYWdlT3V0bGluZTsgfSB9KTtcbnZhciBzY2hlbWFfOSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkluZGV4aW5nU3RyYXRlZ3lcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV85LkluZGV4aW5nU3RyYXRlZ3k7IH0gfSk7XG52YXIgc2NoZW1hXzEwID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiTGlua0Rpc3BsYXlUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTAuTGlua0Rpc3BsYXlUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTEuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGU7IH0gfSk7XG52YXIgc2NoZW1hXzEyID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU2NhbGVJY29uU2V0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTIuU2NhbGVJY29uU2V0OyB9IH0pO1xudmFyIHNjaGVtYV8xMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbHVlSGludFR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMy5WYWx1ZUhpbnRUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xNCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbHVlVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE0LlZhbHVlVHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMTUgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJnZW5lcmF0ZVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE1LmdlbmVyYXRlU2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8xNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VBdHRyaWJ1dGlvbk5vZGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNi5tYWtlQXR0cmlidXRpb25Ob2RlOyB9IH0pO1xudmFyIHNjaGVtYV8xNyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VPYmplY3RTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNy5tYWtlT2JqZWN0U2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8xOCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTgubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE5ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE5Lm1ha2VTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzIwID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwid2l0aElkZW50aXR5XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMjAud2l0aElkZW50aXR5OyB9IH0pO1xuLy8gRXhwb3J0cyBmb3IgaW50ZXJtZWRpYXRlIGVudGl0aWVzIHdlIHdhbnQgaW5jbHVkZWQgaW4gdGhlIFR5cGVEb2MgZG9jdW1lbnRhdGlvblxuLy8gYnV0IG90aGVyd2lzZSB3b3VsZG4ndCBjYXJlIGFib3V0IGluY2x1ZGluZyBhcyB0b3AtbGV2ZWwgZXhwb3J0cyBvZiB0aGUgU0RLXG52YXIgYXBpX3R5cGVzXzcgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJWYWxpZEZldGNoTWV0aG9kc1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzcuVmFsaWRGZXRjaE1ldGhvZHM7IH0gfSk7XG52YXIgdHlwZXNfMyA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHR5cGVzXzMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb247IH0gfSk7XG52YXIgYXBpX3R5cGVzXzggPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQZXJtaXNzaW9uU3luY01vZGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc184LlBlcm1pc3Npb25TeW5jTW9kZTsgfSB9KTtcbnZhciB0eXBlc180ID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJLbm93bGVkZ2VUb29sU291cmNlVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfNC5Lbm93bGVkZ2VUb29sU291cmNlVHlwZTsgfSB9KTtcbnZhciB0eXBlc181ID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTY3JlZW5Bbm5vdGF0aW9uVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfNS5TY3JlZW5Bbm5vdGF0aW9uVHlwZTsgfSB9KTtcbnZhciB0eXBlc182ID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJUb29sVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfNi5Ub29sVHlwZTsgfSB9KTtcbiIsICIvLyBwYWNrLnRzXG5cbmltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5pbXBvcnQgeyBjYWxjdWxhdGVQYXltZW50LCBjYWxjdWxhdGVQcmVzZW50VmFsdWUsIGNhbGN1bGF0ZUZ1dHVyZVZhbHVlLCBjYWxjdWxhdGVQZXJpb2RzLCBjYWxjdWxhdGVSYXRlLCBjdW11bGF0aXZlSW50ZXJlc3QsIGN1bXVsYXRpdmVQcmluY2lwYWwsIGludGVyZXN0UGF5bWVudCwgcHJpbmNpcGFsUGF5bWVudCwgdG90YWxJbnRlcmVzdCwgcHJpbmNpcGFsQmFsYW5jZSwgbnB2LCBpcnIsIHhpcnIsIGRheXNCZXR3ZWVuRGF0ZXMsIGluRGF0ZVJhbmdlLCB0b0Zpc2NhbCwgaW5GaXNjYWwgfSBmcm9tIFwiLi9oZWxwZXJzXCI7XG5pbXBvcnQgeyBmb3JtdWxhSW5wdXRTY2hlbWEsIGZvcm11bGFPdXRwdXRTY2hlbWEgfSBmcm9tIFwiLi9zY2hlbWFcIjtcbmltcG9ydCB7IFN0YXRpc3RpY3NQYXJhbXMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vLyBJbml0aWFsaXplIHRoZSBDb2RhIFBhY2tcbmV4cG9ydCBjb25zdCBwYWNrID0gY29kYS5uZXdQYWNrKCk7XG5cbi8vIENvbmZpZ3VyZSBwYWNrIG1ldGFkYXRhXG5wYWNrLnNldFVzZXJBdXRoZW50aWNhdGlvbih7XG4gIHR5cGU6IGNvZGEuQXV0aGVudGljYXRpb25UeXBlLk5vbmUsXG59KTtcblxuLy8gRGVmaW5lIGZvcm11bGFzXG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUGF5bWVudFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBwZXJpb2RpYyBwYXltZW50IG9uIGEgbG9hbiBvciBhbm51aXR5LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgLy8gT3V0cHV0IHR5cGVcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUHJlc2VudFZhbHVlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIHByZXNlbnQgdmFsdWUgb2YgYW4gYW5udWl0eSBhbmQvb3IgYSBmdXR1cmUgYW1vdW50LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHBheW1lbnQsIGZ1dHVyZVZhbHVlID0gMCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNhbGN1bGF0ZVByZXNlbnRWYWx1ZShyYXRlLCBwZXJpb2RzLCBwYXltZW50LCBmdXR1cmVWYWx1ZSwgcGF5bWVudFRpbWluZyBhcyAnZW5kJyB8ICdiZWdpbm5pbmcnKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkZ1dHVyZVZhbHVlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIGZ1dHVyZSB2YWx1ZSBvZiBhbiBhbm51aXR5IGFuZC9vciBhIGN1cnJlbnQgYW1vdW50LlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBjdXJyZW50IGFtb3VudC5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwicGF5bWVudFRpbWluZ1wiLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgYXNzdW1lZCB0aW1pbmcgb2YgcGF5bWVudHMuIFwiZW5kXCIgb3IgXCJiZWdpbm5pbmdcIi4nLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgICAgc3VnZ2VzdGVkVmFsdWU6IFwiZW5kXCIsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtyYXRlLCBwZXJpb2RzLCBwYXltZW50LCBwcmVzZW50VmFsdWUgPSAwLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY2FsY3VsYXRlRnV0dXJlVmFsdWUocmF0ZSwgcGVyaW9kcywgcGF5bWVudCwgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUGVyaW9kc1wiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBudW1iZXIgb2YgcGVyaW9kcyBmb3IgYSBsb2FuIG9yIGFubnVpdHkuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC4gTWF5IGJlIHplcm8gaWYgYSBwYXltZW50IGlzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBheW1lbnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2RpYyBwYXltZW50LiBNYXkgYmUgemVybyBpZiBhIHJhdGUgaXMgcHJvdmlkZWQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGN1cnJlbnQgYW1vdW50LiBNYXkgYmUgemVybyBpZiBhIGZ1dHVyZVZhbHVlIGlzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBheW1lbnQsIHByZXNlbnRWYWx1ZSwgZnV0dXJlVmFsdWUgPSAwLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY2FsY3VsYXRlUGVyaW9kcyhyYXRlLCBwYXltZW50LCBwcmVzZW50VmFsdWUsIGZ1dHVyZVZhbHVlLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUmF0ZVwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBpbnRlcmVzdCByYXRlIG9uIGEgbG9hbiBvciB0aGUgcmF0ZSBvZiByZXR1cm4gb24gYW4gYW5udWl0eS5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGF5bWVudFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHBlcmlvZGljIHBheW1lbnQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGN1cnJlbnQgYW1vdW50LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImZ1dHVyZVZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGZ1dHVyZSBhbW91bnQgYWZ0ZXIgdGhlIGxhc3QgcGVyaW9kLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlJhdGUgZ3Vlc3MgdG8gaGVscCBjYWxjdWxhdGlvbi5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiAwLjEsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtwZXJpb2RzLCBwYXltZW50LCBwcmVzZW50VmFsdWUsIGZ1dHVyZVZhbHVlID0gMCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCIsIGd1ZXNzID0gMC4xXSwgY29udGV4dCkge1xuICAgIHJldHVybiBjYWxjdWxhdGVSYXRlKHBlcmlvZHMsIHBheW1lbnQsIHByZXNlbnRWYWx1ZSwgZnV0dXJlVmFsdWUsIHBheW1lbnRUaW1pbmcgYXMgJ2VuZCcgfCAnYmVnaW5uaW5nJywgZ3Vlc3MpO1xuICB9LFxufSk7XG5cbi8vIEFtb3J0aXphdGlvbiBGdW5jdGlvbnNcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJDdW11bGF0aXZlSW50ZXJlc3RcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgY3VtdWxhdGl2ZSBpbnRlcmVzdCBwYXltZW50cyBmb3IgYSBnaXZlbiByYW5nZSBvZiBwZXJpb2RzIG9mIGFuIGFtb3J0aXplZCBsb2FuLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJzdGFydFBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGZpcnN0IHBlcmlvZCBvZiB0aGUgcmFuZ2UuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZW5kUGVyaW9kXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbGFzdCBwZXJpb2Qgb2YgdGhlIHJhbmdlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBzdGFydFBlcmlvZCwgZW5kUGVyaW9kLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gY3VtdWxhdGl2ZUludGVyZXN0KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgc3RhcnRQZXJpb2QsIGVuZFBlcmlvZCwgcGF5bWVudFRpbWluZyBhcyAnZW5kJyB8ICdiZWdpbm5pbmcnKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkN1bXVsYXRpdmVQcmluY2lwYWxcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgY3VtdWxhdGl2ZSBwcmluY2lwYWwgcGF5bWVudHMgZm9yIGEgZ2l2ZW4gcmFuZ2Ugb2YgcGVyaW9kcyBvZiBhbiBhbW9ydGl6ZWQgbG9hbi5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJyYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcmF0ZSBwZXIgcGVyaW9kLCBleHByZXNzZWQgYXMgYSBkZWNpbWFsLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBlcmlvZHNcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBudW1iZXIgb2YgcGVyaW9kcy5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwcmVzZW50VmFsdWVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwcmluY2lwYWwgYW1vdW50IG9yIHByZXNlbnQgdmFsdWUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwic3RhcnRQZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXJzdCBwZXJpb2Qgb2YgdGhlIHJhbmdlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImVuZFBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGxhc3QgcGVyaW9kIG9mIHRoZSByYW5nZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgc3RhcnRQZXJpb2QsIGVuZFBlcmlvZCwgcGF5bWVudFRpbWluZyA9IFwiZW5kXCJdLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGN1bXVsYXRpdmVQcmluY2lwYWwocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBzdGFydFBlcmlvZCwgZW5kUGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiSW50ZXJlc3RQYXltZW50XCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIGludGVyZXN0IHBvcnRpb24gb2YgYW4gYW1vcnRpemVkIGxvYW4gcGF5bWVudCBmb3IgYSBnaXZlbiBwZXJpb2QuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcHJpbmNpcGFsIGFtb3VudCBvciBwcmVzZW50IHZhbHVlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInBlcmlvZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHBlcmlvZCBmb3Igd2hpY2ggdGhlIGludGVyZXN0IHBheW1lbnQgaXMgdG8gYmUgY2FsY3VsYXRlZC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXltZW50VGltaW5nXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBhc3N1bWVkIHRpbWluZyBvZiBwYXltZW50cy4gXCJlbmRcIiBvciBcImJlZ2lubmluZ1wiLicsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJlbmRcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gaW50ZXJlc3RQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiUHJpbmNpcGFsUGF5bWVudFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBwcmluY2lwYWwgcG9ydGlvbiBwYXltZW50IG9mIGFuIGFtb3J0aXplZCBsb2FuIHBheW1lbnQgZm9yIGEgZ2l2ZW4gcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2QgZm9yIHdoaWNoIHRoZSBwcmluY2lwYWwgcGF5bWVudCBpcyB0byBiZSBjYWxjdWxhdGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcgPSBcImVuZFwiXSwgY29udGV4dCkge1xuICAgIHJldHVybiBwcmluY2lwYWxQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiVG90YWxJbnRlcmVzdFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSB0b3RhbCBpbnRlcmVzdCB0aGF0IHdvdWxkIGJlIHBhaWQgb24gYW4gYW1vcnRpemVkIGxvYW4uXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgbnVtYmVyIG9mIHBlcmlvZHMuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicHJlc2VudFZhbHVlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgcHJpbmNpcGFsIGFtb3VudCBvciBwcmVzZW50IHZhbHVlLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nID0gXCJlbmRcIl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4gdG90YWxJbnRlcmVzdChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcgYXMgJ2VuZCcgfCAnYmVnaW5uaW5nJyk7XG4gIH0sXG59KTtcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJQcmluY2lwYWxCYWxhbmNlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIHByaW5jaXBhbCBiYWxhbmNlIG9mIGFuIGFtb3J0aXplZCBsb2FuIGFzIG9mIGEgZ2l2ZW4gcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSByYXRlIHBlciBwZXJpb2QsIGV4cHJlc3NlZCBhcyBhIGRlY2ltYWwuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicGVyaW9kc1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIG51bWJlciBvZiBwZXJpb2RzLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcInByZXNlbnRWYWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHByaW5jaXBhbCBhbW91bnQgb3IgcHJlc2VudCB2YWx1ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJwZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBwZXJpb2QgZm9yIHdoaWNoIHRoZSBwcmluY2lwYWwgYmFsYW5jZSBpcyB0byBiZSBjYWxjdWxhdGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInBheW1lbnRUaW1pbmdcIixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc3VtZWQgdGltaW5nIG9mIHBheW1lbnRzLiBcImVuZFwiIG9yIFwiYmVnaW5uaW5nXCIuJyxcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiBcImVuZFwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbcmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcgPSBcImVuZFwiXSwgY29udGV4dCkge1xuICAgIHJldHVybiBwcmluY2lwYWxCYWxhbmNlKHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGVyaW9kLCBwYXltZW50VGltaW5nIGFzICdlbmQnIHwgJ2JlZ2lubmluZycpO1xuICB9LFxufSk7XG5cbi8vIERpc2NvdW50ZWQgQ2FzaCBGbG93IEFuYWx5c2lzXG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiTlBWXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNhbGN1bGF0ZXMgdGhlIG5ldCBwcmVzZW50IHZhbHVlIG9mIGEgc2VyaWVzIG9mIGNhc2ggZmxvd3MuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwicmF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHJhdGUgcGVyIHBlcmlvZCwgZXhwcmVzc2VkIGFzIGEgZGVjaW1hbC5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgaXNBcnJheTogdHJ1ZSxcbiAgICAgIG5hbWU6IFwiYW1vdW50c1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBsaXN0IG9mIGNhc2ggZmxvd3Mgd2l0aCBvbmUgY2FzaCBmbG93IHBlciBwZXJpb2QuIFVzZSBuZWdhdGl2ZSB2YWx1ZXMgZm9yIG91dGZsb3dzIGFuZCBwb3NpdGl2ZSB2YWx1ZXMgZm9yIGluZmxvd3MuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3JhdGUsIGFtb3VudHNdLCBjb250ZXh0KSB7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFtb3VudHMpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0Ftb3VudHMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2YgbnVtYmVycy4nKTtcbiAgICB9XG4gICAgcmV0dXJuIG5wdihyYXRlLCBhbW91bnRzKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIklSUlwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBpbnRlcm5hbCByYXRlIG9mIHJldHVybiBmb3IgYSBzZXJpZXMgb2YgY2FzaCBmbG93cy5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgaXNBcnJheTogdHJ1ZSxcbiAgICAgIG5hbWU6IFwiYW1vdW50c1wiLFxuICAgICAgZGVzY3JpcHRpb246IFwiQSBsaXN0IG9mIGNhc2ggZmxvd3Mgd2l0aCBvbmUgY2FzaCBmbG93IHBlciBwZXJpb2QuIFVzZSBuZWdhdGl2ZSB2YWx1ZXMgZm9yIG91dGZsb3dzIGFuZCBwb3NpdGl2ZSB2YWx1ZXMgZm9yIGluZmxvd3MuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIklSUiBndWVzcyB0byBoZWxwIGNhbGN1bGF0aW9uLlwiLFxuICAgICAgcmVxdWlyZWQ6IGZhbHNlLFxuICAgICAgc3VnZ2VzdGVkVmFsdWU6IDAuMSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW2Ftb3VudHMsIGd1ZXNzXSwgY29udGV4dCkge1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhbW91bnRzKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdBbW91bnRzIG11c3QgYmUgYSBkZWZpbmVkIGFycmF5IG9mIG51bWJlcnMuJyk7XG4gICAgfVxuICAgIHJldHVybiBpcnIoYW1vdW50cyBhcyBudW1iZXJbXSwgZ3Vlc3MpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiWElSUlwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGVzIHRoZSBleHRlbmRlZCBpbnRlcm5hbCByYXRlIG9mIHJldHVybiBmb3IgYSBzZXJpZXMgb2YgZGF0ZXMgYW5kIGNhc2ggZmxvd3MuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIGlzQXJyYXk6IHRydWUsXG4gICAgICBuYW1lOiBcImRhdGVzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGxpc3Qgb2YgZGF0ZXMgdGhhdCBjb3JyZXNwb25kcyB0byB0aGUgbGlzdCBvZiBhbW91bnRzIHByb3ZpZGVkLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBpc0FycmF5OiB0cnVlLFxuICAgICAgbmFtZTogXCJhbW91bnRzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGxpc3Qgb2YgY2FzaCBmbG93IGFtb3VudHMgdGhhdCBjb3JyZXNwb25kcyB0byB0aGUgZGF0ZXMgcHJvdmlkZWQuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZ3Vlc3NcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlhJUlIgZ3Vlc3MgdG8gaGVscCBjYWxjdWxhdGlvbi5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiAwLjEsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlcywgYW1vdW50cywgZ3Vlc3NdLCBjb250ZXh0KSB7XG4gICAgaWYgKCFkYXRlcyB8fCAhQXJyYXkuaXNBcnJheShkYXRlcykpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignRGF0ZXMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2Ygc3RyaW5ncy4nKTtcbiAgICB9XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFtb3VudHMpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0Ftb3VudHMgbXVzdCBiZSBhIGRlZmluZWQgYXJyYXkgb2YgbnVtYmVycy4nKTtcbiAgICB9XG4gICAgY29uc3QgcGFyc2VkRGF0ZXMgPSAoZGF0ZXMgYXMgc3RyaW5nW10pLm1hcCgoZDogc3RyaW5nKSA9PiBuZXcgRGF0ZShkKSk7XG4gICAgcmV0dXJuIHhpcnIocGFyc2VkRGF0ZXMsIGFtb3VudHMgYXMgbnVtYmVyW10sIGd1ZXNzKTtcbiAgfSxcbn0pO1xuXG4vLyBEYXRlIEZ1bmN0aW9uc1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkRheXNCZXR3ZWVuRGF0ZXNcIixcbiAgZGVzY3JpcHRpb246IFwiQ2FsY3VsYXRlcyB0aGUgbnVtYmVyIG9mIGRheXMgYmV0d2VlbiB0d28gZGF0ZXMuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwic3RhcnREYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgZmlyc3QgZGF0ZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJlbmREYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgc2Vjb25kIGRhdGUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3N0YXJ0RGF0ZSwgZW5kRGF0ZV06IFtzdHJpbmcsIHN0cmluZ10sIGNvbnRleHQpOiBQcm9taXNlPG51bWJlcj4ge1xuICAgIHJldHVybiBkYXlzQmV0d2VlbkRhdGVzKG5ldyBEYXRlKHN0YXJ0RGF0ZSksIG5ldyBEYXRlKGVuZERhdGUpKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkluRGF0ZVJhbmdlXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkNoZWNrcyBpZiBhIGdpdmVuIGRhdGUgaXMgd2l0aGluIGEgcmFuZ2Ugb2YgZGF0ZXMuXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwidGVzdERhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBkYXRlIHRvIHRlc3QuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwiZmlyc3REYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgZmlyc3QgZGF0ZSBpbiB0aGUgcmFuZ2UuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwic2Vjb25kRGF0ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHNlY29uZCBkYXRlIGluIHRoZSByYW5nZS5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5Cb29sZWFuLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3Rlc3REYXRlLCBmaXJzdERhdGUsIHNlY29uZERhdGVdOiBbc3RyaW5nLCBzdHJpbmcsIHN0cmluZ10sIGNvbnRleHQpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICByZXR1cm4gaW5EYXRlUmFuZ2UobmV3IERhdGUodGVzdERhdGUpLCBuZXcgRGF0ZShmaXJzdERhdGUpLCBuZXcgRGF0ZShzZWNvbmREYXRlKSk7XG4gIH0sXG59KTtcblxucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJUb0Zpc2NhbFwiLFxuICBkZXNjcmlwdGlvbjogXCJSZXR1cm5zIGEgZmlzY2FsIGRhdGUgKGFzIHRleHQpIGdpdmVuIGEgY2FsZW5kYXIgZGF0ZS5cIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJkYXRlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBIGNhbGVuZGFyIGRhdGUuXCIsXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwiZmlyc3RNb250aFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIGZpcnN0IG1vbnRoIG9mIHRoZSBmaXNjYWwgeWVhciwgc3VjaCBhcyAnTWFyJywgJ01heScsIG9yICdPY3QnLlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInR5cGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB0eXBlIG9mIHBlcmlvZCB0byByZXR1cm4uXCIsXG4gICAgICByZXF1aXJlZDogZmFsc2UsXG4gICAgICBzdWdnZXN0ZWRWYWx1ZTogXCJmdWxsXCIsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIHsgdGV4dDogXCJGdWxsIERhdGVcIiwgdmFsdWU6IFwiZnVsbFwiIH0sXG4gICAgICAgIHsgdGV4dDogXCJZZWFyXCIsIHZhbHVlOiBcInllYXJcIiB9LFxuICAgICAgICB7IHRleHQ6IFwiUXVhcnRlclwiLCB2YWx1ZTogXCJxdWFydGVyXCIgfSxcbiAgICAgICAgeyB0ZXh0OiBcIk1vbnRoXCIsIHZhbHVlOiBcIm1vbnRoXCIgfSxcbiAgICAgIF0sXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlLCBmaXJzdE1vbnRoLCB0eXBlID0gXCJmdWxsXCJdOiBbc3RyaW5nLCBzdHJpbmcsICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCddLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIHRvRmlzY2FsKG5ldyBEYXRlKGRhdGUpLCBmaXJzdE1vbnRoLCB0eXBlIGFzICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCcpO1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiSW5GaXNjYWxcIixcbiAgZGVzY3JpcHRpb246IFwiQ2hlY2tzIGlmIGEgZ2l2ZW4gZGF0ZSBpcyB3aXRoaW4gYSBmaXNjYWwgcGVyaW9kLlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcImRhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkEgY2FsZW5kYXIgZGF0ZSB0byB0ZXN0LlwiLFxuICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcImZpcnN0TW9udGhcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXJzdCBtb250aCBvZiB0aGUgZmlzY2FsIHllYXIsIHN1Y2ggYXMgJ01hcicsICdNYXknLCBvciAnT2N0Jy5cIixcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJmaXNjYWxQZXJpb2RcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBmaXNjYWwgcGVyaW9kIHRvIHRlc3QgZGF0ZSBhZ2FpbnN0LCBlLmcuLCAnMTk4NCcgZm9yIHllYXIsICdRMiAxOTg0JyBmb3IgcXVhcnRlciwgb3IgJzA1IDE5ODQnIGZvciBtb250aC5cIixcbiAgICAgIHJlcXVpcmVkOiBmYWxzZSxcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuQm9vbGVhbixcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtkYXRlLCBmaXJzdE1vbnRoLCBmaXNjYWxQZXJpb2QgPSBcIlwiXTogW3N0cmluZywgc3RyaW5nLCBzdHJpbmddLCBjb250ZXh0KSB7XG4gICAgcmV0dXJuIGluRmlzY2FsKG5ldyBEYXRlKGRhdGUpLCBmaXJzdE1vbnRoLCBmaXNjYWxQZXJpb2QpO1xuICB9LFxufSk7XG4iLCAiLy8gaGVscGVycy50c1xuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUGF5bWVudChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGlmIChyYXRlID09PSAwKSByZXR1cm4gLXByZXNlbnRWYWx1ZSAvIHBlcmlvZHM7XG4gIGNvbnN0IGZhY3RvciA9IHBheW1lbnRUaW1pbmcgPT09ICdiZWdpbm5pbmcnID8gMSArIHJhdGUgOiAxO1xuICByZXR1cm4gLShyYXRlICogcHJlc2VudFZhbHVlICogZmFjdG9yKSAvICgxIC0gTWF0aC5wb3coMSArIHJhdGUsIC1wZXJpb2RzKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVQcmVzZW50VmFsdWUoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIGZ1dHVyZVZhbHVlOiBudW1iZXIgPSAwLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGNvbnN0IHB2UGF5bWVudHMgPSBwYXltZW50VGltaW5nID09PSAnYmVnaW5uaW5nJ1xuICAgID8gcGF5bWVudCAqICgxICsgcmF0ZSkgKiAoMSAtIE1hdGgucG93KDEgKyByYXRlLCAtcGVyaW9kcykpIC8gcmF0ZVxuICAgIDogcGF5bWVudCAqICgxIC0gTWF0aC5wb3coMSArIHJhdGUsIC1wZXJpb2RzKSkgLyByYXRlO1xuICBjb25zdCBwdkZ1dHVyZSA9IGZ1dHVyZVZhbHVlIC8gTWF0aC5wb3coMSArIHJhdGUsIHBlcmlvZHMpO1xuICByZXR1cm4gcHZQYXltZW50cyArIHB2RnV0dXJlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlRnV0dXJlVmFsdWUoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyID0gMCxcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBjb25zdCBmdlBheW1lbnRzID0gcGF5bWVudFRpbWluZyA9PT0gJ2JlZ2lubmluZydcbiAgICA/IHBheW1lbnQgKiAoTWF0aC5wb3coMSArIHJhdGUsIHBlcmlvZHMpIC0gMSkgLyByYXRlICogKDEgKyByYXRlKVxuICAgIDogcGF5bWVudCAqIChNYXRoLnBvdygxICsgcmF0ZSwgcGVyaW9kcykgLSAxKSAvIHJhdGU7XG4gIGNvbnN0IGZ2UHJlc2VudCA9IHByZXNlbnRWYWx1ZSAqIE1hdGgucG93KDEgKyByYXRlLCBwZXJpb2RzKTtcbiAgcmV0dXJuIGZ2UGF5bWVudHMgKyBmdlByZXNlbnQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVQZXJpb2RzKFxuICByYXRlOiBudW1iZXIsXG4gIHBheW1lbnQ6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIGZ1dHVyZVZhbHVlOiBudW1iZXIgPSAwLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGNvbnN0IGRlbm9taW5hdG9yID0gcGF5bWVudCArIHJhdGUgKiBwcmVzZW50VmFsdWUgKiAocGF5bWVudFRpbWluZyA9PT0gJ2JlZ2lubmluZycgPyAoMSArIHJhdGUpIDogMSk7XG4gIGlmIChkZW5vbWluYXRvciA9PT0gMCkgdGhyb3cgbmV3IEVycm9yKCdEZW5vbWluYXRvciBjYW5ub3QgYmUgemVybycpO1xuICByZXR1cm4gTWF0aC5sb2coKHBheW1lbnQgKyByYXRlICogZnV0dXJlVmFsdWUpIC8gZGVub21pbmF0b3IpIC8gTWF0aC5sb2coMSArIHJhdGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUmF0ZShcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwYXltZW50OiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBmdXR1cmVWYWx1ZTogbnVtYmVyID0gMCxcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnLFxuICBndWVzczogbnVtYmVyID0gMC4xXG4pOiBudW1iZXIge1xuICBjb25zdCBtYXhJdGVyYXRpb25zID0gMTAwMDtcbiAgY29uc3QgdG9sZXJhbmNlID0gMWUtNztcbiAgbGV0IHJhdGUgPSBndWVzcztcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IG1heEl0ZXJhdGlvbnM7IGkrKykge1xuICAgIGNvbnN0IGYgPSBjYWxjdWxhdGVQcmVzZW50VmFsdWUocmF0ZSwgcGVyaW9kcywgcGF5bWVudCwgZnV0dXJlVmFsdWUsIHBheW1lbnRUaW1pbmcpIC0gcHJlc2VudFZhbHVlO1xuICAgIGNvbnN0IGRlbHRhID0gMWUtODtcbiAgICBjb25zdCBmMSA9IGNhbGN1bGF0ZVByZXNlbnRWYWx1ZShyYXRlICsgZGVsdGEsIHBlcmlvZHMsIHBheW1lbnQsIGZ1dHVyZVZhbHVlLCBwYXltZW50VGltaW5nKSAtIHByZXNlbnRWYWx1ZTtcbiAgICBjb25zdCBkZXJpdmF0aXZlID0gKGYxIC0gZikgLyBkZWx0YTtcbiAgICBjb25zdCBuZXdSYXRlID0gcmF0ZSAtIGYgLyBkZXJpdmF0aXZlO1xuICAgIGlmIChNYXRoLmFicyhuZXdSYXRlIC0gcmF0ZSkgPCB0b2xlcmFuY2UpIHtcbiAgICAgIHJldHVybiBuZXdSYXRlO1xuICAgIH1cbiAgICByYXRlID0gbmV3UmF0ZTtcbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ1JhdGUgY2FsY3VsYXRpb24gZGlkIG5vdCBjb252ZXJnZScpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VtdWxhdGl2ZUludGVyZXN0KFxuICByYXRlOiBudW1iZXIsXG4gIHBlcmlvZHM6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIHN0YXJ0UGVyaW9kOiBudW1iZXIsXG4gIGVuZFBlcmlvZDogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGxldCB0b3RhbEludGVyZXN0ID0gMDtcbiAgbGV0IGJhbGFuY2UgPSBwcmVzZW50VmFsdWU7XG5cbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gZW5kUGVyaW9kOyBwKyspIHtcbiAgICBjb25zdCBpbnRlcmVzdCA9IGJhbGFuY2UgKiByYXRlO1xuICAgIGlmIChwID49IHN0YXJ0UGVyaW9kKSB7XG4gICAgICB0b3RhbEludGVyZXN0ICs9IGludGVyZXN0O1xuICAgIH1cbiAgICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICAgIGJhbGFuY2UgPSBiYWxhbmNlICsgaW50ZXJlc3QgKyBwYXltZW50O1xuICB9XG4gIHJldHVybiB0b3RhbEludGVyZXN0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VtdWxhdGl2ZVByaW5jaXBhbChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBzdGFydFBlcmlvZDogbnVtYmVyLFxuICBlbmRQZXJpb2Q6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgdG90YWxQcmluY2lwYWwgPSAwO1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcblxuICBmb3IgKGxldCBwID0gMTsgcCA8PSBlbmRQZXJpb2Q7IHArKykge1xuICAgIGNvbnN0IGludGVyZXN0ID0gYmFsYW5jZSAqIHJhdGU7XG4gICAgY29uc3QgcGF5bWVudCA9IGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nKTtcbiAgICBjb25zdCBwcmluY2lwYWwgPSAtcGF5bWVudCAtIGludGVyZXN0O1xuICAgIGlmIChwID49IHN0YXJ0UGVyaW9kKSB7XG4gICAgICB0b3RhbFByaW5jaXBhbCArPSBwcmluY2lwYWw7XG4gICAgfVxuICAgIGJhbGFuY2UgPSBiYWxhbmNlICsgaW50ZXJlc3QgKyBwYXltZW50O1xuICB9XG4gIHJldHVybiB0b3RhbFByaW5jaXBhbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGludGVyZXN0UGF5bWVudChcbiAgcmF0ZTogbnVtYmVyLFxuICBwZXJpb2RzOiBudW1iZXIsXG4gIHByZXNlbnRWYWx1ZTogbnVtYmVyLFxuICBwZXJpb2Q6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gcGVyaW9kOyBwKyspIHtcbiAgICBjb25zdCBpbnRlcmVzdCA9IGJhbGFuY2UgKiByYXRlO1xuICAgIGNvbnN0IHBheW1lbnQgPSBjYWxjdWxhdGVQYXltZW50KHJhdGUsIHBlcmlvZHMsIHByZXNlbnRWYWx1ZSwgcGF5bWVudFRpbWluZyk7XG4gICAgYmFsYW5jZSA9IGJhbGFuY2UgKyBpbnRlcmVzdCArIHBheW1lbnQ7XG4gICAgaWYgKHAgPT09IHBlcmlvZCkge1xuICAgICAgcmV0dXJuIGludGVyZXN0O1xuICAgIH1cbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ1BlcmlvZCBvdXQgb2YgcmFuZ2UnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHByaW5jaXBhbFBheW1lbnQoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwcmVzZW50VmFsdWU6IG51bWJlcixcbiAgcGVyaW9kOiBudW1iZXIsXG4gIHBheW1lbnRUaW1pbmc6ICdlbmQnIHwgJ2JlZ2lubmluZycgPSAnZW5kJ1xuKTogbnVtYmVyIHtcbiAgY29uc3QgaW50ZXJlc3QgPSBpbnRlcmVzdFBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwZXJpb2QsIHBheW1lbnRUaW1pbmcpO1xuICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICByZXR1cm4gLXBheW1lbnQgLSBpbnRlcmVzdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvdGFsSW50ZXJlc3QoXG4gIHJhdGU6IG51bWJlcixcbiAgcGVyaW9kczogbnVtYmVyLFxuICBwcmVzZW50VmFsdWU6IG51bWJlcixcbiAgcGF5bWVudFRpbWluZzogJ2VuZCcgfCAnYmVnaW5uaW5nJyA9ICdlbmQnXG4pOiBudW1iZXIge1xuICBsZXQgdG90YWwgPSAwO1xuICBsZXQgYmFsYW5jZSA9IHByZXNlbnRWYWx1ZTtcbiAgY29uc3QgcGF5bWVudCA9IGNhbGN1bGF0ZVBheW1lbnQocmF0ZSwgcGVyaW9kcywgcHJlc2VudFZhbHVlLCBwYXltZW50VGltaW5nKTtcbiAgZm9yIChsZXQgcCA9IDE7IHAgPD0gcGVyaW9kczsgcCsrKSB7XG4gICAgY29uc3QgaW50ZXJlc3QgPSBiYWxhbmNlICogcmF0ZTtcbiAgICB0b3RhbCArPSBpbnRlcmVzdDtcbiAgICBiYWxhbmNlID0gYmFsYW5jZSArIGludGVyZXN0ICsgcGF5bWVudDtcbiAgfVxuICByZXR1cm4gdG90YWw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcmluY2lwYWxCYWxhbmNlKFxuICByYXRlOiBudW1iZXIsXG4gIHBlcmlvZHM6IG51bWJlcixcbiAgcHJlc2VudFZhbHVlOiBudW1iZXIsXG4gIHBlcmlvZDogbnVtYmVyLFxuICBwYXltZW50VGltaW5nOiAnZW5kJyB8ICdiZWdpbm5pbmcnID0gJ2VuZCdcbik6IG51bWJlciB7XG4gIGxldCBiYWxhbmNlID0gcHJlc2VudFZhbHVlO1xuICBjb25zdCBwYXltZW50ID0gY2FsY3VsYXRlUGF5bWVudChyYXRlLCBwZXJpb2RzLCBwcmVzZW50VmFsdWUsIHBheW1lbnRUaW1pbmcpO1xuICBmb3IgKGxldCBwID0gMTsgcCA8PSBwZXJpb2Q7IHArKykge1xuICAgIGNvbnN0IGludGVyZXN0ID0gYmFsYW5jZSAqIHJhdGU7XG4gICAgYmFsYW5jZSA9IGJhbGFuY2UgKyBpbnRlcmVzdCArIHBheW1lbnQ7XG4gIH1cbiAgcmV0dXJuIGJhbGFuY2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBucHYocmF0ZTogbnVtYmVyLCBhbW91bnRzOiBudW1iZXJbXSk6IG51bWJlciB7XG4gIHJldHVybiBhbW91bnRzLnJlZHVjZSgoYWNjLCBjdXJyLCBpZHgpID0+IGFjYyArIGN1cnIgLyBNYXRoLnBvdygxICsgcmF0ZSwgaWR4ICsgMSksIDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXJyKGFtb3VudHM6IG51bWJlcltdLCBndWVzczogbnVtYmVyID0gMC4xKTogbnVtYmVyIHtcbiAgY29uc3QgbWF4SXRlcmF0aW9ucyA9IDEwMDA7XG4gIGNvbnN0IHRvbGVyYW5jZSA9IDFlLTc7XG4gIGxldCByYXRlID0gZ3Vlc3M7XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBtYXhJdGVyYXRpb25zOyBpKyspIHtcbiAgICBsZXQgbnB2VmFsdWUgPSAwO1xuICAgIGxldCBkZXJpdmF0aXZlID0gMDtcbiAgICBmb3IgKGxldCB0ID0gMDsgdCA8IGFtb3VudHMubGVuZ3RoOyB0KyspIHtcbiAgICAgIG5wdlZhbHVlICs9IGFtb3VudHNbdF0gLyBNYXRoLnBvdygxICsgcmF0ZSwgdCArIDEpO1xuICAgICAgZGVyaXZhdGl2ZSAtPSAodCArIDEpICogYW1vdW50c1t0XSAvIE1hdGgucG93KDEgKyByYXRlLCB0ICsgMik7XG4gICAgfVxuICAgIGNvbnN0IG5ld1JhdGUgPSByYXRlIC0gbnB2VmFsdWUgLyBkZXJpdmF0aXZlO1xuICAgIGlmIChNYXRoLmFicyhuZXdSYXRlIC0gcmF0ZSkgPCB0b2xlcmFuY2UpIHtcbiAgICAgIHJldHVybiBuZXdSYXRlO1xuICAgIH1cbiAgICByYXRlID0gbmV3UmF0ZTtcbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ0lSUiBjYWxjdWxhdGlvbiBkaWQgbm90IGNvbnZlcmdlJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB4aXJyKGRhdGVzOiBEYXRlW10sIGFtb3VudHM6IG51bWJlcltdLCBndWVzczogbnVtYmVyID0gMC4xKTogbnVtYmVyIHtcbiAgaWYgKGRhdGVzLmxlbmd0aCAhPT0gYW1vdW50cy5sZW5ndGgpIHRocm93IG5ldyBFcnJvcignRGF0ZXMgYW5kIGFtb3VudHMgbXVzdCBoYXZlIHRoZSBzYW1lIGxlbmd0aCcpO1xuICBjb25zdCBtYXhJdGVyYXRpb25zID0gMTAwMDtcbiAgY29uc3QgdG9sZXJhbmNlID0gMWUtNztcbiAgbGV0IHJhdGUgPSBndWVzcztcblxuICBjb25zdCBkYXlzQmV0d2VlbiA9IChzdGFydDogRGF0ZSwgZW5kOiBEYXRlKSA9PiAoZW5kLmdldFRpbWUoKSAtIHN0YXJ0LmdldFRpbWUoKSkgLyAoMTAwMCAqIDYwICogNjAgKiAyNCk7XG5cbiAgY29uc3QgbnB2RnVuYyA9IChyOiBudW1iZXIpID0+IHtcbiAgICByZXR1cm4gYW1vdW50cy5yZWR1Y2UoKGFjYywgY3VyciwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBkYXlzID0gZGF5c0JldHdlZW4oZGF0ZXNbMF0sIGRhdGVzW2lkeF0pO1xuICAgICAgcmV0dXJuIGFjYyArIGN1cnIgLyBNYXRoLnBvdygxICsgciwgZGF5cyAvIDM2NSk7XG4gICAgfSwgMCk7XG4gIH07XG5cbiAgY29uc3QgZGVyaXZhdGl2ZUZ1bmMgPSAocjogbnVtYmVyKSA9PiB7XG4gICAgcmV0dXJuIGFtb3VudHMucmVkdWNlKChhY2MsIGN1cnIsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgZGF5cyA9IGRheXNCZXR3ZWVuKGRhdGVzWzBdLCBkYXRlc1tpZHhdKTtcbiAgICAgIHJldHVybiBhY2MgLSAoZGF5cyAvIDM2NSkgKiBjdXJyIC8gTWF0aC5wb3coMSArIHIsIGRheXMgLyAzNjUgKyAxKTtcbiAgICB9LCAwKTtcbiAgfTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IG1heEl0ZXJhdGlvbnM7IGkrKykge1xuICAgIGNvbnN0IG5wdlZhbHVlID0gbnB2RnVuYyhyYXRlKTtcbiAgICBjb25zdCBkZXJpdmF0aXZlID0gZGVyaXZhdGl2ZUZ1bmMocmF0ZSk7XG4gICAgY29uc3QgbmV3UmF0ZSA9IHJhdGUgLSBucHZWYWx1ZSAvIGRlcml2YXRpdmU7XG4gICAgaWYgKE1hdGguYWJzKG5ld1JhdGUgLSByYXRlKSA8IHRvbGVyYW5jZSkge1xuICAgICAgcmV0dXJuIG5ld1JhdGU7XG4gICAgfVxuICAgIHJhdGUgPSBuZXdSYXRlO1xuICB9XG4gIHRocm93IG5ldyBFcnJvcignWElSUiBjYWxjdWxhdGlvbiBkaWQgbm90IGNvbnZlcmdlJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkYXlzQmV0d2VlbkRhdGVzKHN0YXJ0RGF0ZTogRGF0ZSwgZW5kRGF0ZTogRGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IG1zSW5EYXkgPSAxMDAwICogNjAgKiA2MCAqIDI0O1xuICByZXR1cm4gTWF0aC5mbG9vcigoZW5kRGF0ZS5nZXRUaW1lKCkgLSBzdGFydERhdGUuZ2V0VGltZSgpKSAvIG1zSW5EYXkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5EYXRlUmFuZ2UodGVzdERhdGU6IERhdGUsIGZpcnN0RGF0ZTogRGF0ZSwgc2Vjb25kRGF0ZTogRGF0ZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gdGVzdERhdGUgPj0gZmlyc3REYXRlICYmIHRlc3REYXRlIDw9IHNlY29uZERhdGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b0Zpc2NhbChkYXRlOiBEYXRlLCBmaXJzdE1vbnRoOiBzdHJpbmcsIHR5cGU6ICdmdWxsJyB8ICd5ZWFyJyB8ICdxdWFydGVyJyB8ICdtb250aCcgPSAnZnVsbCcpOiBzdHJpbmcge1xuICBjb25zdCBtb250aE1hcDogeyBba2V5OiBzdHJpbmddOiBudW1iZXIgfSA9IHtcbiAgICBKYW46IDAsIEZlYjogMSwgTWFyOiAyLCBBcHI6IDMsXG4gICAgTWF5OiA0LCBKdW46IDUsIEp1bDogNiwgQXVnOiA3LFxuICAgIFNlcDogOCwgT2N0OiA5LCBOb3Y6IDEwLCBEZWM6IDExLFxuICB9O1xuICBjb25zdCBmaXJzdE1vbnRoSW5kZXggPSBtb250aE1hcFtmaXJzdE1vbnRoXTtcbiAgaWYgKGZpcnN0TW9udGhJbmRleCA9PT0gdW5kZWZpbmVkKSB0aHJvdyBuZXcgRXJyb3IoJ0ludmFsaWQgZmlyc3QgbW9udGgnKTtcbiAgbGV0IGZpc2NhbFllYXIgPSBkYXRlLmdldEZ1bGxZZWFyKCk7XG4gIGlmIChkYXRlLmdldE1vbnRoKCkgPCBmaXJzdE1vbnRoSW5kZXgpIGZpc2NhbFllYXIgLT0gMTtcbiAgbGV0IGZpc2NhbFBlcmlvZCA9ICcnO1xuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlICd5ZWFyJzpcbiAgICAgIGZpc2NhbFBlcmlvZCA9IGAke2Zpc2NhbFllYXJ9YDtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3F1YXJ0ZXInOlxuICAgICAgY29uc3QgZmlzY2FsUXVhcnRlciA9IE1hdGguZmxvb3IoKGRhdGUuZ2V0TW9udGgoKSAtIGZpcnN0TW9udGhJbmRleCArIDEyKSAlIDEyIC8gMykgKyAxO1xuICAgICAgZmlzY2FsUGVyaW9kID0gYFEke2Zpc2NhbFF1YXJ0ZXJ9ICR7ZmlzY2FsWWVhcn1gO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnbW9udGgnOlxuICAgICAgY29uc3QgZmlzY2FsTW9udGggPSAoZGF0ZS5nZXRNb250aCgpIC0gZmlyc3RNb250aEluZGV4ICsgMTIpICUgMTIgKyAxO1xuICAgICAgZmlzY2FsUGVyaW9kID0gYCR7ZmlzY2FsTW9udGgudG9TdHJpbmcoKS5wYWRTdGFydCgyLCAnMCcpfSAke2Zpc2NhbFllYXJ9YDtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2Z1bGwnOlxuICAgIGRlZmF1bHQ6XG4gICAgICBmaXNjYWxQZXJpb2QgPSBgJHtkYXRlLnRvSVNPU3RyaW5nKCkuc3BsaXQoJ1QnKVswXX1gO1xuICB9XG4gIHJldHVybiBmaXNjYWxQZXJpb2Q7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbkZpc2NhbChkYXRlOiBEYXRlLCBmaXJzdE1vbnRoOiBzdHJpbmcsIGZpc2NhbFBlcmlvZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIC8vIFNpbXBsZSBleGFtcGxlIGFzc3VtaW5nIGZpc2NhbFBlcmlvZCBpcyB5ZWFyLCBxdWFydGVyLCBvciBtb250aFxuICBjb25zdCBmaXNjYWwgPSB0b0Zpc2NhbChkYXRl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QixNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixDQUFDO0FBQUEsSUFDSSxtQkFBYztBQUFBLE1BQ2pCLE1BQVcsbUJBQWM7QUFBQSxNQUN6QixNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixDQUFDO0FBQUEsSUFDSSxtQkFBYztBQUFBLE1BQ2pCLE1BQVcsbUJBQWM7QUFBQSxNQUN6QixNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsWUFBaUIsZUFBVTtBQUFBLEVBQzNCLFNBQVMsc0NBQWdCLENBQUMsTUFBTSxZQUFZLGVBQWUsRUFBRSxHQUE2QixTQUFTO0FBQ2pHLFdBQU8sU0FBUyxJQUFJLEtBQUssSUFBSSxHQUFHLFlBQVksWUFBWTtBQUFBLEVBQzFELEdBRlM7QUFHWCxDQUFDOyIsCiAgIm5hbWVzIjogWyJleHBvcnRzIiwgIm1vZHVsZSIsICJNZXJzZW5uZVR3aXN0ZXIiLCAiZXhwb3J0cyIsICJQYWNrQ2F0ZWdvcnkiLCAiQXV0aGVudGljYXRpb25UeXBlIiwgIlBvc3RTZXR1cFR5cGUiLCAiVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24iLCAiUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzIiwgIkZlYXR1cmVTZXQiLCAiUXVvdGFMaW1pdFR5cGUiLCAiU3luY0ludGVydmFsIiwgIlRvb2xUeXBlIiwgIktub3dsZWRnZVRvb2xTb3VyY2VUeXBlIiwgIlNjcmVlbkFubm90YXRpb25UeXBlIiwgIkh0dHBTdGF0dXNDb2RlIiwgImV4cG9ydHMiLCAiVHlwZSIsICJQYXJhbWV0ZXJUeXBlIiwgIkNvbm5lY3Rpb25SZXF1aXJlbWVudCIsICJOZXR3b3JrQ29ubmVjdGlvbiIsICJQZXJtaXNzaW9uU3luY01vZGUiLCAiSW52b2NhdGlvbkVycm9yVHlwZSIsICJJbnZvY2F0aW9uU291cmNlIiwgIlByZWNhbm5lZERhdGVSYW5nZSIsICJQcmVjYW5uZWREYXRlIiwgIk9wdGlvbnNUeXBlIiwgIlRhYmxlUm9sZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIlZhbHVlVHlwZSIsICJWYWx1ZUhpbnRUeXBlIiwgIkN1cnJlbmN5Rm9ybWF0IiwgIlNjYWxlSWNvblNldCIsICJFbWFpbERpc3BsYXlUeXBlIiwgIkxpbmtEaXNwbGF5VHlwZSIsICJJbWFnZU91dGxpbmUiLCAiSW1hZ2VDb3JuZXJTdHlsZSIsICJJbWFnZVNoYXBlU3R5bGUiLCAiRHVyYXRpb25Vbml0IiwgIkluZGV4aW5nU3RyYXRlZ3kiLCAiQ29udGVudENhdGVnb3JpemF0aW9uVHlwZSIsICJQZXJtaXNzaW9uc0JlaGF2aW9yIiwgIkxpZmVjeWNsZUJlaGF2aW9yIiwgIlByaW5jaXBhbFR5cGUiLCAiUGVybWlzc2lvblR5cGUiLCAiQXR0cmlidXRpb25Ob2RlVHlwZSIsICJhdXRob3JpdHlOb3JtUHJvcGVydHkiLCAicG9wdWxhcml0eU5vcm1Qcm9wZXJ0eSIsICJmaWx0ZXJhYmxlUHJvcGVydGllcyIsICJyZXN0IiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNsb25lIiwgInBhcmVudCIsICJkZXB0aCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJpc05hTiIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJjb25jYXR0eSIsICJzbGljeSIsICJFbXB0eSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJ1bmRlZmluZWQiLCAiZG9FdmFsIiwgInN0cmluZ1RvUGF0aCIsICJnZXRCYXNlSW50cmluc2ljIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNvbXBhY3RRdWV1ZSIsICJhcnJheVRvT2JqZWN0IiwgIm1lcmdlIiwgImVuY29kZSIsICJjb21wYWN0IiwgImlzUmVnRXhwIiwgImlzQnVmZmVyIiwgImNvbWJpbmUiLCAibWF5YmVNYXAiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiaXNOb25OdWxsaXNoUHJpbWl0aXZlIiwgInN0cmluZ2lmeSIsICJ2YWx1ZSIsICJub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIm5vcm1hbGl6ZVBhcnNlT3B0aW9ucyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1ha2VQYXJhbWV0ZXIiLCAiVXBkYXRlT3V0Y29tZSIsICJleHBvcnRzIiwgIm5ld1BhY2siLCAicmVxdWlyZV9zY2hlbWEiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIlN2Z0NvbnN0YW50cyIsICJleHBvcnRzIiwgInRvdGFsSW50ZXJlc3QiXQp9Cg==
