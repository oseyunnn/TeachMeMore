var Xf = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ee(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var by = { exports: {} }, At = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var EA;
function Yq() {
  if (EA) return At;
  EA = 1;
  var t = Symbol.for("react.transitional.element"), e = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), l = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), f = Symbol.for("react.context"), s = Symbol.for("react.forward_ref"), d = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), g = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function x(P) {
    return P === null || typeof P != "object" ? null : (P = S && P[S] || P["@@iterator"], typeof P == "function" ? P : null);
  }
  var O = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, _ = Object.assign, T = {};
  function E(P, rt, dt) {
    this.props = P, this.context = rt, this.refs = T, this.updater = dt || O;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(P, rt) {
    if (typeof P != "object" && typeof P != "function" && P != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, P, rt, "setState");
  }, E.prototype.forceUpdate = function(P) {
    this.updater.enqueueForceUpdate(this, P, "forceUpdate");
  };
  function C() {
  }
  C.prototype = E.prototype;
  function N(P, rt, dt) {
    this.props = P, this.context = rt, this.refs = T, this.updater = dt || O;
  }
  var A = N.prototype = new C();
  A.constructor = N, _(A, E.prototype), A.isPureReactComponent = !0;
  var w = Array.isArray;
  function j() {
  }
  var D = { H: null, A: null, T: null, S: null }, z = Object.prototype.hasOwnProperty;
  function K(P, rt, dt) {
    var mt = dt.ref;
    return {
      $$typeof: t,
      type: P,
      key: rt,
      ref: mt !== void 0 ? mt : null,
      props: dt
    };
  }
  function I(P, rt) {
    return K(P.type, rt, P.props);
  }
  function $(P) {
    return typeof P == "object" && P !== null && P.$$typeof === t;
  }
  function Z(P) {
    var rt = { "=": "=0", ":": "=2" };
    return "$" + P.replace(/[=:]/g, function(dt) {
      return rt[dt];
    });
  }
  var W = /\/+/g;
  function V(P, rt) {
    return typeof P == "object" && P !== null && P.key != null ? Z("" + P.key) : rt.toString(36);
  }
  function H(P) {
    switch (P.status) {
      case "fulfilled":
        return P.value;
      case "rejected":
        throw P.reason;
      default:
        switch (typeof P.status == "string" ? P.then(j, j) : (P.status = "pending", P.then(
          function(rt) {
            P.status === "pending" && (P.status = "fulfilled", P.value = rt);
          },
          function(rt) {
            P.status === "pending" && (P.status = "rejected", P.reason = rt);
          }
        )), P.status) {
          case "fulfilled":
            return P.value;
          case "rejected":
            throw P.reason;
        }
    }
    throw P;
  }
  function Q(P, rt, dt, mt, xt) {
    var at = typeof P;
    (at === "undefined" || at === "boolean") && (P = null);
    var ht = !1;
    if (P === null) ht = !0;
    else
      switch (at) {
        case "bigint":
        case "string":
        case "number":
          ht = !0;
          break;
        case "object":
          switch (P.$$typeof) {
            case t:
            case e:
              ht = !0;
              break;
            case m:
              return ht = P._init, Q(
                ht(P._payload),
                rt,
                dt,
                mt,
                xt
              );
          }
      }
    if (ht)
      return xt = xt(P), ht = mt === "" ? "." + V(P, 0) : mt, w(xt) ? (dt = "", ht != null && (dt = ht.replace(W, "$&/") + "/"), Q(xt, rt, dt, "", function(Ut) {
        return Ut;
      })) : xt != null && ($(xt) && (xt = I(
        xt,
        dt + (xt.key == null || P && P.key === xt.key ? "" : ("" + xt.key).replace(
          W,
          "$&/"
        ) + "/") + ht
      )), rt.push(xt)), 1;
    ht = 0;
    var it = mt === "" ? "." : mt + ":";
    if (w(P))
      for (var F = 0; F < P.length; F++)
        mt = P[F], at = it + V(mt, F), ht += Q(
          mt,
          rt,
          dt,
          at,
          xt
        );
    else if (F = x(P), typeof F == "function")
      for (P = F.call(P), F = 0; !(mt = P.next()).done; )
        mt = mt.value, at = it + V(mt, F++), ht += Q(
          mt,
          rt,
          dt,
          at,
          xt
        );
    else if (at === "object") {
      if (typeof P.then == "function")
        return Q(
          H(P),
          rt,
          dt,
          mt,
          xt
        );
      throw rt = String(P), Error(
        "Objects are not valid as a React child (found: " + (rt === "[object Object]" ? "object with keys {" + Object.keys(P).join(", ") + "}" : rt) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ht;
  }
  function J(P, rt, dt) {
    if (P == null) return P;
    var mt = [], xt = 0;
    return Q(P, mt, "", "", function(at) {
      return rt.call(dt, at, xt++);
    }), mt;
  }
  function ut(P) {
    if (P._status === -1) {
      var rt = P._result, dt = rt();
      dt.then(
        function(mt) {
          (P._status === 0 || P._status === -1) && (P._status = 1, P._result = mt, dt.status === void 0 && (dt.status = "fulfilled", dt.value = mt));
        },
        function(mt) {
          (P._status === 0 || P._status === -1) && (P._status = 2, P._result = mt, dt.status === void 0 && (dt.status = "rejected", dt.reason = mt));
        }
      ), P._status === -1 && (P._status = 0, P._result = dt);
    }
    if (P._status === 1) return P._result.default;
    throw P._result;
  }
  var lt = typeof reportError == "function" ? reportError : function(P) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var rt = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof P == "object" && P !== null && typeof P.message == "string" ? String(P.message) : String(P),
        error: P
      });
      if (!window.dispatchEvent(rt)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", P);
      return;
    }
    console.error(P);
  };
  function gt(P) {
    var rt = D.T, dt = {};
    dt.types = rt !== null ? rt.types : null, D.T = dt;
    try {
      var mt = P(), xt = D.S;
      xt !== null && xt(dt, mt), typeof mt == "object" && mt !== null && typeof mt.then == "function" && mt.then(j, lt);
    } catch (at) {
      lt(at);
    } finally {
      rt !== null && dt.types !== null && (rt.types = dt.types), D.T = rt;
    }
  }
  function st(P) {
    var rt = D.T;
    if (rt !== null) {
      var dt = rt.types;
      dt === null ? rt.types = [P] : dt.indexOf(P) === -1 && dt.push(P);
    } else gt(st.bind(null, P));
  }
  var _t = {
    map: J,
    forEach: function(P, rt, dt) {
      J(
        P,
        function() {
          rt.apply(this, arguments);
        },
        dt
      );
    },
    count: function(P) {
      var rt = 0;
      return J(P, function() {
        rt++;
      }), rt;
    },
    toArray: function(P) {
      return J(P, function(rt) {
        return rt;
      }) || [];
    },
    only: function(P) {
      if (!$(P))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return P;
    }
  };
  return At.Activity = p, At.Children = _t, At.Component = E, At.Fragment = r, At.Profiler = l, At.PureComponent = N, At.StrictMode = a, At.Suspense = d, At.ViewTransition = g, At.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, At.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(P) {
      return D.H.useMemoCache(P);
    }
  }, At.addTransitionType = st, At.cache = function(P) {
    return function() {
      return P.apply(null, arguments);
    };
  }, At.cacheSignal = function() {
    return null;
  }, At.cloneElement = function(P, rt, dt) {
    if (P == null)
      throw Error(
        "The argument must be a React element, but you passed " + P + "."
      );
    var mt = _({}, P.props), xt = P.key;
    if (rt != null)
      for (at in rt.key !== void 0 && (xt = "" + rt.key), rt)
        !z.call(rt, at) || at === "key" || at === "__self" || at === "__source" || at === "ref" && rt.ref === void 0 || (mt[at] = rt[at]);
    var at = arguments.length - 2;
    if (at === 1) mt.children = dt;
    else if (1 < at) {
      for (var ht = Array(at), it = 0; it < at; it++)
        ht[it] = arguments[it + 2];
      mt.children = ht;
    }
    return K(P.type, xt, mt);
  }, At.createContext = function(P) {
    return P = {
      $$typeof: f,
      _currentValue: P,
      _currentValue2: P,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, P.Provider = P, P.Consumer = {
      $$typeof: o,
      _context: P
    }, P;
  }, At.createElement = function(P, rt, dt) {
    var mt, xt = {}, at = null;
    if (rt != null)
      for (mt in rt.key !== void 0 && (at = "" + rt.key), rt)
        z.call(rt, mt) && mt !== "key" && mt !== "__self" && mt !== "__source" && (xt[mt] = rt[mt]);
    var ht = arguments.length - 2;
    if (ht === 1) xt.children = dt;
    else if (1 < ht) {
      for (var it = Array(ht), F = 0; F < ht; F++)
        it[F] = arguments[F + 2];
      xt.children = it;
    }
    if (P && P.defaultProps)
      for (mt in ht = P.defaultProps, ht)
        xt[mt] === void 0 && (xt[mt] = ht[mt]);
    return K(P, at, xt);
  }, At.createRef = function() {
    return { current: null };
  }, At.forwardRef = function(P) {
    return { $$typeof: s, render: P };
  }, At.isValidElement = $, At.lazy = function(P) {
    return {
      $$typeof: m,
      _payload: { _status: -1, _result: P },
      _init: ut
    };
  }, At.memo = function(P, rt) {
    return {
      $$typeof: y,
      type: P,
      compare: rt === void 0 ? null : rt
    };
  }, At.startTransition = gt, At.unstable_useCacheRefresh = function() {
    return D.H.useCacheRefresh();
  }, At.use = function(P) {
    return D.H.use(P);
  }, At.useActionState = function(P, rt, dt) {
    return D.H.useActionState(P, rt, dt);
  }, At.useCallback = function(P, rt) {
    return D.H.useCallback(P, rt);
  }, At.useContext = function(P) {
    return D.H.useContext(P);
  }, At.useDebugValue = function() {
  }, At.useDeferredValue = function(P, rt) {
    return D.H.useDeferredValue(P, rt);
  }, At.useEffect = function(P, rt) {
    return D.H.useEffect(P, rt);
  }, At.useEffectEvent = function(P) {
    return D.H.useEffectEvent(P);
  }, At.useId = function() {
    return D.H.useId();
  }, At.useImperativeHandle = function(P, rt, dt) {
    return D.H.useImperativeHandle(P, rt, dt);
  }, At.useInsertionEffect = function(P, rt) {
    return D.H.useInsertionEffect(P, rt);
  }, At.useLayoutEffect = function(P, rt) {
    return D.H.useLayoutEffect(P, rt);
  }, At.useMemo = function(P, rt) {
    return D.H.useMemo(P, rt);
  }, At.useOptimistic = function(P, rt) {
    return D.H.useOptimistic(P, rt);
  }, At.useReducer = function(P, rt, dt) {
    return D.H.useReducer(P, rt, dt);
  }, At.useRef = function(P) {
    return D.H.useRef(P);
  }, At.useState = function(P) {
    return D.H.useState(P);
  }, At.useSyncExternalStore = function(P, rt, dt) {
    return D.H.useSyncExternalStore(
      P,
      rt,
      dt
    );
  }, At.useTransition = function() {
    return D.H.useTransition();
  }, At.version = "19.3.1", At;
}
var MA;
function Xb() {
  return MA || (MA = 1, by.exports = Yq()), by.exports;
}
var ot = Xb();
const B = /* @__PURE__ */ ee(ot);
var _y = { exports: {} }, io = {}, Sy = { exports: {} }, Oy = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var CA;
function Xq() {
  return CA || (CA = 1, (function(t) {
    function e(H, Q) {
      var J = H.length;
      H.push(Q);
      t: for (; 0 < J; ) {
        var ut = J - 1 >>> 1, lt = H[ut];
        if (0 < l(lt, Q))
          H[ut] = Q, H[J] = lt, J = ut;
        else break t;
      }
    }
    function r(H) {
      return H.length === 0 ? null : H[0];
    }
    function a(H) {
      if (H.length === 0) return null;
      var Q = H[0], J = H.pop();
      if (J !== Q) {
        H[0] = J;
        t: for (var ut = 0, lt = H.length, gt = lt >>> 1; ut < gt; ) {
          var st = 2 * (ut + 1) - 1, _t = H[st], P = st + 1, rt = H[P];
          if (0 > l(_t, J))
            P < lt && 0 > l(rt, _t) ? (H[ut] = rt, H[P] = J, ut = P) : (H[ut] = _t, H[st] = J, ut = st);
          else if (P < lt && 0 > l(rt, J))
            H[ut] = rt, H[P] = J, ut = P;
          else break t;
        }
      }
      return Q;
    }
    function l(H, Q) {
      var J = H.sortIndex - Q.sortIndex;
      return J !== 0 ? J : H.id - Q.id;
    }
    if (t.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      t.unstable_now = function() {
        return o.now();
      };
    } else {
      var f = Date, s = f.now();
      t.unstable_now = function() {
        return f.now() - s;
      };
    }
    var d = [], y = [], m = 1, p = null, g = 3, S = !1, x = !1, O = !1, _ = !1, T = typeof setTimeout == "function" ? setTimeout : null, E = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null;
    function N(H) {
      for (var Q = r(y); Q !== null; ) {
        if (Q.callback === null) a(y);
        else if (Q.startTime <= H)
          a(y), Q.sortIndex = Q.expirationTime, e(d, Q);
        else break;
        Q = r(y);
      }
    }
    function A(H) {
      if (O = !1, N(H), !x)
        if (r(d) !== null)
          x = !0, w || (w = !0, $());
        else {
          var Q = r(y);
          Q !== null && V(A, Q.startTime - H);
        }
    }
    var w = !1, j = -1, D = 5, z = -1;
    function K() {
      return _ ? !0 : !(t.unstable_now() - z < D);
    }
    function I() {
      if (_ = !1, w) {
        var H = t.unstable_now();
        z = H;
        var Q = !0;
        try {
          t: {
            x = !1, O && (O = !1, E(j), j = -1), S = !0;
            var J = g;
            try {
              e: {
                for (N(H), p = r(d); p !== null && !(p.expirationTime > H && K()); ) {
                  var ut = p.callback;
                  if (typeof ut == "function") {
                    p.callback = null, g = p.priorityLevel;
                    var lt = ut(
                      p.expirationTime <= H
                    );
                    if (H = t.unstable_now(), typeof lt == "function") {
                      p.callback = lt, N(H), Q = !0;
                      break e;
                    }
                    p === r(d) && a(d), N(H);
                  } else a(d);
                  p = r(d);
                }
                if (p !== null) Q = !0;
                else {
                  var gt = r(y);
                  gt !== null && V(
                    A,
                    gt.startTime - H
                  ), Q = !1;
                }
              }
              break t;
            } finally {
              p = null, g = J, S = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? $() : w = !1;
        }
      }
    }
    var $;
    if (typeof C == "function")
      $ = function() {
        C(I);
      };
    else if (typeof MessageChannel < "u") {
      var Z = new MessageChannel(), W = Z.port2;
      Z.port1.onmessage = I, $ = function() {
        W.postMessage(null);
      };
    } else
      $ = function() {
        T(I, 0);
      };
    function V(H, Q) {
      j = T(function() {
        H(t.unstable_now());
      }, Q);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, t.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < H ? Math.floor(1e3 / H) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, t.unstable_next = function(H) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = g;
      }
      var J = g;
      g = Q;
      try {
        return H();
      } finally {
        g = J;
      }
    }, t.unstable_requestPaint = function() {
      _ = !0;
    }, t.unstable_runWithPriority = function(H, Q) {
      switch (H) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          H = 3;
      }
      var J = g;
      g = H;
      try {
        return Q();
      } finally {
        g = J;
      }
    }, t.unstable_scheduleCallback = function(H, Q, J) {
      var ut = t.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? ut + J : ut) : J = ut, H) {
        case 1:
          var lt = -1;
          break;
        case 2:
          lt = 250;
          break;
        case 5:
          lt = 1073741823;
          break;
        case 4:
          lt = 1e4;
          break;
        default:
          lt = 5e3;
      }
      return lt = J + lt, H = {
        id: m++,
        callback: Q,
        priorityLevel: H,
        startTime: J,
        expirationTime: lt,
        sortIndex: -1
      }, J > ut ? (H.sortIndex = J, e(y, H), r(d) === null && H === r(y) && (O ? (E(j), j = -1) : O = !0, V(A, J - ut))) : (H.sortIndex = lt, e(d, H), x || S || (x = !0, w || (w = !0, $()))), H;
    }, t.unstable_shouldYield = K, t.unstable_wrapCallback = function(H) {
      var Q = g;
      return function() {
        var J = g;
        g = Q;
        try {
          return H.apply(this, arguments);
        } finally {
          g = J;
        }
      };
    };
  })(Oy)), Oy;
}
var jA;
function Vq() {
  return jA || (jA = 1, Sy.exports = Xq()), Sy.exports;
}
var xy = { exports: {} }, Le = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var NA;
function Kq() {
  if (NA) return Le;
  NA = 1;
  var t = Xb();
  function e(m) {
    var p = "https://react.dev/errors/" + m;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++)
        p += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return "Minified React error #" + m + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var a = {
    d: {
      f: r,
      r: function() {
        throw Error(e(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, l = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), f = Symbol.for("react.optimistic_key");
  function s(m, p, g) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: l,
      key: S == null ? null : S === f ? f : "" + S,
      children: m,
      containerInfo: p,
      implementation: g
    };
  }
  var d = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(m, p) {
    if (m === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, Le.browser = function(m) {
    return { $$typeof: o, _reason: m };
  }, Le.createPortal = function(m, p) {
    var g = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(e(299));
    return s(m, p, null, g);
  }, Le.flushSync = function(m) {
    var p = d.T, g = a.p;
    try {
      if (d.T = null, a.p = 2, m) return m();
    } finally {
      d.T = p, a.p = g, a.d.f();
    }
  }, Le.preconnect = function(m, p) {
    typeof m == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, a.d.C(m, p));
  }, Le.prefetchDNS = function(m) {
    typeof m == "string" && a.d.D(m);
  }, Le.preinit = function(m, p) {
    if (typeof m == "string" && p && typeof p.as == "string") {
      var g = p.as, S = y(g, p.crossOrigin), x = typeof p.integrity == "string" ? p.integrity : void 0, O = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      g === "style" ? a.d.S(
        m,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: S,
          integrity: x,
          fetchPriority: O
        }
      ) : g === "script" && a.d.X(m, {
        crossOrigin: S,
        integrity: x,
        fetchPriority: O,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Le.preinitModule = function(m, p) {
    if (typeof m == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var g = y(
            p.as,
            p.crossOrigin
          );
          a.d.M(m, {
            crossOrigin: g,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && a.d.M(m);
  }, Le.preload = function(m, p) {
    if (typeof m == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var g = p.as, S = y(g, p.crossOrigin);
      a.d.L(m, g, {
        crossOrigin: S,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Le.preloadModule = function(m, p) {
    if (typeof m == "string")
      if (p) {
        var g = y(p.as, p.crossOrigin);
        a.d.m(m, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: g,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else a.d.m(m);
  }, Le.requestFormReset = function(m) {
    a.d.r(m);
  }, Le.unstable_batchedUpdates = function(m, p) {
    return m(p);
  }, Le.useFormState = function(m, p, g) {
    return d.H.useFormState(m, p, g);
  }, Le.useFormStatus = function() {
    return d.H.useHostTransitionStatus();
  }, Le.version = "19.3.1", Le;
}
var DA;
function Zq() {
  if (DA) return xy.exports;
  DA = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (e) {
        console.error(e);
      }
  }
  return t(), xy.exports = Kq(), xy.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var RA;
function Qq() {
  if (RA) return io;
  RA = 1;
  var t = Vq(), e = Xb(), r = Zq();
  function a(n) {
    var i = "https://react.dev/errors/" + n;
    if (1 < arguments.length) {
      i += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        i += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + n + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function o(n) {
    for (var i = n, u = i; u && !u.alternate; )
      i = u, (i.flags & 4098) !== 0 && (n = i.return), u = i.return;
    for (; i.return; ) i = i.return;
    return i.tag === 3 ? n : null;
  }
  function f(n) {
    if (n.tag === 13) {
      var i = n.memoizedState;
      if (i === null && (n = n.alternate, n !== null && (i = n.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function s(n) {
    if (n.tag === 31) {
      var i = n.memoizedState;
      if (i === null && (n = n.alternate, n !== null && (i = n.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function d(n) {
    if (o(n) !== n)
      throw Error(a(188));
  }
  function y(n) {
    var i = n.alternate;
    if (!i) {
      if (i = o(n), i === null) throw Error(a(188));
      return i !== n ? null : n;
    }
    for (var u = n, c = i; ; ) {
      var h = u.return;
      if (h === null) break;
      var v = h.alternate;
      if (v === null) {
        if (c = h.return, c !== null) {
          u = c;
          continue;
        }
        break;
      }
      if (h.child === v.child) {
        for (v = h.child; v; ) {
          if (v === u) return d(h), n;
          if (v === c) return d(h), i;
          v = v.sibling;
        }
        throw Error(a(188));
      }
      if (u.return !== c.return) u = h, c = v;
      else {
        for (var b = !1, M = h.child; M; ) {
          if (M === u) {
            b = !0, u = h, c = v;
            break;
          }
          if (M === c) {
            b = !0, c = h, u = v;
            break;
          }
          M = M.sibling;
        }
        if (!b) {
          for (M = v.child; M; ) {
            if (M === u) {
              b = !0, u = v, c = h;
              break;
            }
            if (M === c) {
              b = !0, c = v, u = h;
              break;
            }
            M = M.sibling;
          }
          if (!b) throw Error(a(189));
        }
      }
      if (u.alternate !== c) throw Error(a(190));
    }
    if (u.tag !== 3) throw Error(a(188));
    return u.stateNode.current === u ? n : i;
  }
  function m(n) {
    var i = n.tag;
    if (i === 5 || i === 26 || i === 27 || i === 6) return n;
    for (n = n.child; n !== null; ) {
      if (i = m(n), i !== null) return i;
      n = n.sibling;
    }
    return null;
  }
  function p(n, i, u, c, h, v) {
    for (; n !== null; ) {
      if ((n.tag === 5 || n.tag === 27 || n.tag === 6) && u(n, c, h, v) || (n.tag !== 22 || n.memoizedState === null) && (i || n.tag !== 5 && n.tag !== 27) && p(
        n.child,
        i,
        u,
        c,
        h,
        v
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function g(n) {
    for (n = n.return; n !== null; ) {
      if (n.tag === 3 || n.tag === 5 || n.tag === 27) return n;
      n = n.return;
    }
    return null;
  }
  function S(n) {
    var i = !1;
    for (n = n.return; n !== null && (n.tag === 4 && (i = !0), !(n.tag === 3 || n.tag === 5 || n.tag === 27)); )
      n = n.return;
    return i;
  }
  function x(n) {
    var i = [null, null], u = g(n);
    return u === null || O(
      i,
      n,
      u.child,
      { foundSelf: !1 }
    ), i;
  }
  function O(n, i, u, c) {
    for (; u !== null; ) {
      if (u === i) c.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (c.foundSelf) return n[1] = u, !0;
        n[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && O(
        n,
        i,
        u.child,
        c
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function _(n) {
    switch (n.tag) {
      case 5:
      case 27:
      case 6:
        return n.stateNode;
      case 3:
        return n.stateNode.containerInfo;
      default:
        throw Error(a(559));
    }
  }
  var T = null, E = null;
  function C(n, i, u) {
    return n === u ? !0 : n === i ? (T = n, !0) : !1;
  }
  function N(n, i, u) {
    return n === u ? (E = n, !1) : n === i ? (E !== null && (T = n), !0) : !1;
  }
  function A(n) {
    if (n === null) return null;
    do
      n = n === null ? null : n.return;
    while (n && n.tag !== 5 && n.tag !== 27 && n.tag !== 3);
    return n || null;
  }
  function w(n, i, u) {
    for (var c = 0, h = n; h; h = u(h)) c++;
    h = 0;
    for (var v = i; v; v = u(v)) h++;
    for (; 0 < c - h; ) n = u(n), c--;
    for (; 0 < h - c; ) i = u(i), h--;
    for (; c--; ) {
      if (n === i || i !== null && n === i.alternate)
        return n;
      n = u(n), i = u(i);
    }
    return null;
  }
  var j = Object.assign, D = Symbol.for("react.element"), z = Symbol.for("react.transitional.element"), K = Symbol.for("react.portal"), I = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), Z = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), V = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), ut = Symbol.for("react.memo"), lt = Symbol.for("react.lazy"), gt = Symbol.for("react.activity"), st = Symbol.for("react.legacy_hidden"), _t = Symbol.for("react.memo_cache_sentinel"), P = Symbol.for("react.view_transition"), rt = Symbol.for("react.recoverable"), dt = Symbol.iterator;
  function mt(n) {
    return n === null || typeof n != "object" ? null : (n = dt && n[dt] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var xt = Symbol.for("react.client.reference");
  function at(n) {
    if (n == null) return null;
    if (typeof n == "function")
      return n.$$typeof === xt ? null : n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case I:
        return "Fragment";
      case Z:
        return "Profiler";
      case $:
        return "StrictMode";
      case Q:
        return "Suspense";
      case J:
        return "SuspenseList";
      case gt:
        return "Activity";
      case P:
        return "ViewTransition";
    }
    if (typeof n == "object")
      switch (n.$$typeof) {
        case K:
          return "Portal";
        case V:
          return n.displayName || "Context";
        case W:
          return (n._context.displayName || "Context") + ".Consumer";
        case H:
          var i = n.render;
          return n = n.displayName, n || (n = i.displayName || i.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
        case ut:
          return i = n.displayName || null, i !== null ? i : at(n.type) || "Memo";
        case lt:
          i = n._payload, n = n._init;
          try {
            return at(n(i));
          } catch {
          }
      }
    return null;
  }
  var ht = Array.isArray, it = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ut = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ct = [], ne = -1;
  function kt(n) {
    return { current: n };
  }
  function Lt(n) {
    0 > ne || (n.current = Ct[ne], Ct[ne] = null, ne--);
  }
  function zt(n, i) {
    ne++, Ct[ne] = n.current, n.current = i;
  }
  var Re = kt(null), Jn = kt(null), Ge = kt(null), xn = kt(null);
  function Qr(n, i) {
    switch (zt(Ge, i), zt(Jn, n), zt(Re, null), i.nodeType) {
      case 9:
      case 11:
        n = (n = i.documentElement) && (n = n.namespaceURI) ? zx(n) : 0;
        break;
      default:
        if (n = i.tagName, i = i.namespaceURI)
          i = zx(i), n = Bx(i, n);
        else
          switch (n) {
            case "svg":
              n = 1;
              break;
            case "math":
              n = 2;
              break;
            default:
              n = 0;
          }
    }
    Lt(Re), zt(Re, n);
  }
  function br() {
    Lt(Re), Lt(Jn), Lt(Ge);
  }
  function ji(n) {
    var i = n.memoizedState;
    i !== null && (mu._currentValue = i.memoizedState, zt(xn, n)), i = Re.current;
    var u = Bx(i, n.type);
    i !== u && (zt(Jn, n), zt(Re, u));
  }
  function mc(n) {
    Jn.current === n && (Lt(Re), Lt(Jn)), xn.current === n && (Lt(xn), mu._currentValue = Ut);
  }
  var Lh, r_;
  function Fr(n) {
    if (Lh === void 0)
      try {
        throw Error();
      } catch (u) {
        var i = u.stack.trim().match(/\n( *(at )?)/);
        Lh = i && i[1] || "", r_ = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Lh + n + r_;
  }
  var Ih = !1;
  function Hh(n, i) {
    if (!n || Ih) return "";
    Ih = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var c = {
        DetermineComponentFrameRoot: function() {
          try {
            if (i) {
              var nt = function() {
                throw Error();
              };
              if (Object.defineProperty(nt.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(nt, []);
                } catch (ft) {
                  var U = ft;
                }
                Reflect.construct(n, [], nt);
              } else {
                try {
                  nt.call();
                } catch (ft) {
                  U = ft;
                }
                nt = !1;
                try {
                  var Y = Object.getOwnPropertyDescriptor(
                    n.prototype,
                    "props"
                  );
                  Object.defineProperty(n.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), nt = !0, new n();
                } finally {
                  nt && (Y !== void 0 ? Object.defineProperty(n.prototype, "props", Y) : delete n.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ft) {
                U = ft;
              }
              (nt = n()) && typeof nt.catch == "function" && nt.catch(function() {
              });
            }
          } catch (ft) {
            if (ft && U && typeof ft.stack == "string")
              return [ft.stack, U.stack];
          }
          return [null, null];
        }
      };
      c.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var h = Object.getOwnPropertyDescriptor(
        c.DetermineComponentFrameRoot,
        "name"
      );
      h && h.configurable && Object.defineProperty(
        c.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var v = c.DetermineComponentFrameRoot(), b = v[0], M = v[1];
      if (b && M) {
        var R = b.split(`
`), G = M.split(`
`);
        for (h = c = 0; c < R.length && !R[c].includes("DetermineComponentFrameRoot"); )
          c++;
        for (; h < G.length && !G[h].includes(
          "DetermineComponentFrameRoot"
        ); )
          h++;
        if (c === R.length || h === G.length)
          for (c = R.length - 1, h = G.length - 1; 1 <= c && 0 <= h && R[c] !== G[h]; )
            h--;
        for (; 1 <= c && 0 <= h; c--, h--)
          if (R[c] !== G[h]) {
            if (c !== 1 || h !== 1)
              do
                if (c--, h--, 0 > h || R[c] !== G[h]) {
                  var X = `
` + R[c].replace(" at new ", " at ");
                  return n.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", n.displayName)), X;
                }
              while (1 <= c && 0 <= h);
            break;
          }
      }
    } finally {
      Ih = !1, Error.prepareStackTrace = u;
    }
    return (u = n ? n.displayName || n.name : "") ? Fr(u) : "";
  }
  function ZR(n, i) {
    switch (n.tag) {
      case 26:
      case 27:
      case 5:
        return Fr(n.type);
      case 16:
        return Fr("Lazy");
      case 13:
        return n.child !== i && i !== null ? Fr("Suspense Fallback") : Fr("Suspense");
      case 19:
        return Fr("SuspenseList");
      case 0:
      case 15:
        return Hh(n.type, !1);
      case 11:
        return Hh(n.type.render, !1);
      case 1:
        return Hh(n.type, !0);
      case 31:
        return Fr("Activity");
      case 30:
        return Fr("ViewTransition");
      default:
        return "";
    }
  }
  function a_(n) {
    try {
      var i = "", u = null;
      do
        i += ZR(n, u), u = n, n = n.return;
      while (n);
      return i;
    } catch (c) {
      return `
Error generating stack: ` + c.message + `
` + c.stack;
    }
  }
  var Gh = Object.prototype.hasOwnProperty, kh = t.unstable_scheduleCallback, Yh = t.unstable_cancelCallback, QR = t.unstable_shouldYield, FR = t.unstable_requestPaint, on = t.unstable_now, WR = t.unstable_getCurrentPriorityLevel, i_ = t.unstable_ImmediatePriority, u_ = t.unstable_UserBlockingPriority, gc = t.unstable_NormalPriority, JR = t.unstable_LowPriority, l_ = t.unstable_IdlePriority, t3 = t.log, e3 = t.unstable_setDisableYieldValue, hl = null, cn = null;
  function Wr(n) {
    if (typeof t3 == "function" && e3(n), cn && typeof cn.setStrictMode == "function")
      try {
        cn.setStrictMode(hl, n);
      } catch {
      }
  }
  var fn = Math.clz32 ? Math.clz32 : a3, n3 = Math.log, r3 = Math.LN2;
  function a3(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (n3(n) / r3 | 0) | 0;
  }
  var bc = 256, _c = 262144, Sc = 4194304;
  function La(n) {
    var i = n & 42;
    if (i !== 0) return i;
    switch (n & -n) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return n & -n;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return n & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return n;
    }
  }
  function Oc(n, i, u) {
    var c = n.pendingLanes;
    if (c === 0) return 0;
    var h = 0, v = n.suspendedLanes, b = n.pingedLanes;
    n = n.warmLanes;
    var M = c & 134217727;
    return M !== 0 ? (c = M & ~v, c !== 0 ? h = La(c) : (b &= M, b !== 0 ? h = La(b) : u || (u = M & ~n, u !== 0 && (h = La(u))))) : (M = c & ~v, M !== 0 ? h = La(M) : b !== 0 ? h = La(b) : u || (u = c & ~n, u !== 0 && (h = La(u)))), h === 0 ? 0 : i !== 0 && i !== h && (i & v) === 0 && (v = h & -h, u = i & -i, v >= u || v === 32 && (u & 4194048) !== 0) ? i : h;
  }
  function dl(n, i) {
    return (n.pendingLanes & ~(n.suspendedLanes & ~n.pingedLanes) & i) === 0;
  }
  function o_(n, i) {
    (i & 8) !== 0 && (i |= i & 32);
    var u = n.entangledLanes;
    if (u !== 0)
      for (n = n.entanglements, u &= i; 0 < u; ) {
        var c = 31 - fn(u), h = 1 << c;
        i |= n[c], u &= ~h;
      }
    return i;
  }
  function i3(n, i) {
    switch (n) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return i + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return i + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function c_() {
    var n = Sc;
    return Sc <<= 1, (Sc & 62914560) === 0 && (Sc = 4194304), n;
  }
  function Xh(n) {
    for (var i = [], u = 0; 31 > u; u++) i.push(n);
    return i;
  }
  function vl(n, i) {
    n.pendingLanes |= i, i !== 268435456 && (n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0);
  }
  function u3(n, i, u, c, h, v) {
    var b = n.pendingLanes;
    n.pendingLanes = u, n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0, n.expiredLanes &= u, n.entangledLanes &= u, n.errorRecoveryDisabledLanes &= u, n.shellSuspendCounter = 0;
    var M = n.entanglements, R = n.expirationTimes, G = n.hiddenUpdates;
    for (u = b & ~u; 0 < u; ) {
      var X = 31 - fn(u), nt = 1 << X;
      M[X] = 0, R[X] = -1;
      var U = G[X];
      if (U !== null)
        for (G[X] = null, X = 0; X < U.length; X++) {
          var Y = U[X];
          Y !== null && (Y.lane &= -536870913);
        }
      u &= ~nt;
    }
    c !== 0 && f_(n, c, 0), v !== 0 && h === 0 && n.tag !== 0 && (n.suspendedLanes |= v & ~(b & ~i));
  }
  function f_(n, i, u) {
    n.pendingLanes |= i, n.suspendedLanes &= ~i;
    var c = 31 - fn(i);
    n.entangledLanes |= i, n.entanglements[c] = n.entanglements[c] | 1073741824 | u & 261930;
  }
  function s_(n, i) {
    var u = n.entangledLanes |= i;
    for (n = n.entanglements; u; ) {
      var c = 31 - fn(u), h = 1 << c;
      h & i | n[c] & i && (n[c] |= i), u &= ~h;
    }
  }
  function h_(n, i) {
    var u = i & -i;
    return u = (u & 42) !== 0 ? 1 : Vh(u), (u & (n.suspendedLanes | i)) !== 0 ? 0 : u;
  }
  function Vh(n) {
    switch (n) {
      case 2:
        n = 1;
        break;
      case 8:
        n = 4;
        break;
      case 32:
        n = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        n = 128;
        break;
      case 268435456:
        n = 134217728;
        break;
      default:
        n = 0;
    }
    return n;
  }
  function Kh(n) {
    return n &= -n, 2 < n ? 8 < n ? (n & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function d_() {
    var n = F.p;
    return n !== 0 ? n : (n = window.event, n === void 0 ? 32 : _A(n.type));
  }
  function v_(n, i) {
    var u = F.p;
    try {
      return F.p = n, i();
    } finally {
      F.p = u;
    }
  }
  var _r = Math.random().toString(36).slice(2), Pe = "__reactFiber$" + _r, tn = "__reactProps$" + _r, Ni = "__reactContainer$" + _r, y_ = "__reactEvents$" + _r, l3 = "__reactListeners$" + _r, o3 = "__reactHandles$" + _r, p_ = "__reactResources$" + _r, yl = "__reactMarker$" + _r, xc = "__reactLoad$" + _r;
  function Ac(n) {
    delete n[Pe], delete n[tn], delete n[l3], delete n[o3];
  }
  function Ia(n) {
    var i;
    if (i = n[Pe]) return i;
    for (var u = n.parentNode; u; ) {
      if (i = u[Ni] || u[Pe]) {
        if (u = i.alternate, i.child !== null || u !== null && u.child !== null)
          for (n = tA(n); n !== null; ) {
            if (u = n[Pe]) return u;
            n = tA(n);
          }
        return i;
      }
      n = u, u = n.parentNode;
    }
    return null;
  }
  function Di(n) {
    if (n = n[Pe] || n[Ni]) {
      var i = n.tag;
      if (i === 5 || i === 6 || i === 13 || i === 31 || i === 26 || i === 27 || i === 3)
        return n;
    }
    return null;
  }
  function pl(n) {
    var i = n.tag;
    if (i === 5 || i === 26 || i === 27 || i === 6) return n.stateNode;
    throw Error(a(33));
  }
  function Ri(n) {
    var i = n[p_];
    return i || (i = n[p_] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), i;
  }
  function Te(n) {
    n[yl] = !0;
  }
  function m_(n) {
    n[xc] = void 0;
  }
  var g_ = /* @__PURE__ */ new Set(), b_ = {};
  function Ha(n, i) {
    Pi(n, i), Pi(n + "Capture", i);
  }
  function Pi(n, i) {
    for (b_[n] = i, n = 0; n < i.length; n++)
      g_.add(i[n]);
  }
  var c3 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), __ = {}, S_ = {};
  function f3(n) {
    return Gh.call(S_, n) ? !0 : Gh.call(__, n) ? !1 : c3.test(n) ? S_[n] = !0 : (__[n] = !0, !1);
  }
  var It = !1;
  function O_() {
    var n = It;
    return It = !1, n;
  }
  function wc(n, i, u) {
    if (f3(i))
      if (u === null) n.removeAttribute(i);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            n.removeAttribute(i);
            return;
          case "boolean":
            var c = i.toLowerCase().slice(0, 5);
            if (c !== "data-" && c !== "aria-") {
              n.removeAttribute(i);
              return;
            }
        }
        n.setAttribute(i, u);
      }
  }
  function Tc(n, i, u) {
    if (u === null) n.removeAttribute(i);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(i);
          return;
      }
      n.setAttribute(i, u);
    }
  }
  function Sr(n, i, u, c) {
    if (c === null) n.removeAttribute(u);
    else {
      switch (typeof c) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(u);
          return;
      }
      n.setAttributeNS(i, u, c);
    }
  }
  function sn(n) {
    switch (typeof n) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function x_(n) {
    var i = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
  }
  function s3(n, i, u) {
    var c = Object.getOwnPropertyDescriptor(
      n.constructor.prototype,
      i
    );
    if (!n.hasOwnProperty(i) && typeof c < "u" && typeof c.get == "function" && typeof c.set == "function") {
      var h = c.get, v = c.set;
      return Object.defineProperty(n, i, {
        configurable: !0,
        get: function() {
          return h.call(this);
        },
        set: function(b) {
          u = "" + b, v.call(this, b);
        }
      }), Object.defineProperty(n, i, {
        enumerable: c.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(b) {
          u = "" + b;
        },
        stopTracking: function() {
          n._valueTracker = null, delete n[i];
        }
      };
    }
  }
  function Zh(n) {
    if (!n._valueTracker) {
      var i = x_(n) ? "checked" : "value";
      n._valueTracker = s3(
        n,
        i,
        "" + n[i]
      );
    }
  }
  function A_(n) {
    if (!n) return !1;
    var i = n._valueTracker;
    if (!i) return !0;
    var u = i.getValue(), c = "";
    return n && (c = x_(n) ? n.checked ? "true" : "false" : n.value), n = c, n !== u ? (i.setValue(n), !0) : !1;
  }
  var h3 = /[\n"\\]/g;
  function An(n) {
    return n.replace(
      h3,
      function(i) {
        return "\\" + i.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qh(n, i, u, c, h, v, b, M) {
    n.name = "", b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? n.type = b : n.removeAttribute("type"), i != null ? b === "number" ? (i === 0 && n.value === "" || n.value != i) && (n.value = "" + sn(i)) : n.value !== "" + sn(i) && (n.value = "" + sn(i)) : b !== "submit" && b !== "reset" || n.removeAttribute("value"), i != null ? b === "number" && n.value == i ? Fh(n, sn(n.value)) : Fh(n, sn(i)) : u != null ? Fh(n, sn(u)) : c != null && n.removeAttribute("value"), h == null && v != null && (n.defaultChecked = !!v), h != null && (n.checked = h && typeof h != "function" && typeof h != "symbol"), M != null && typeof M != "function" && typeof M != "symbol" && typeof M != "boolean" ? n.name = "" + sn(M) : n.removeAttribute("name");
  }
  function w_(n, i, u, c, h, v, b, M) {
    if (v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (n.type = v), i != null || u != null) {
      if (!(v !== "submit" && v !== "reset" || i != null)) {
        Zh(n);
        return;
      }
      u = u != null ? "" + sn(u) : "", i = i != null ? "" + sn(i) : u, M || i === n.value || (n.value = i), n.defaultValue = i;
    }
    c = c ?? h, c = typeof c != "function" && typeof c != "symbol" && !!c, n.checked = M ? n.checked : !!c, n.defaultChecked = !!c, b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" && (n.name = b), Zh(n);
  }
  function Fh(n, i) {
    n.defaultValue !== "" + i && (n.defaultValue = "" + i);
  }
  function qi(n, i, u, c) {
    if (n = n.options, i) {
      i = {};
      for (var h = 0; h < u.length; h++)
        i["$" + u[h]] = !0;
      for (u = 0; u < n.length; u++)
        h = i.hasOwnProperty("$" + n[u].value), n[u].selected !== h && (n[u].selected = h), h && c && (n[u].defaultSelected = !0);
    } else {
      for (u = "" + sn(u), i = null, h = 0; h < n.length; h++) {
        if (n[h].value === u) {
          n[h].selected = !0, c && (n[h].defaultSelected = !0);
          return;
        }
        i !== null || n[h].disabled || (i = n[h]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function T_(n, i, u) {
    if (i != null && (i = "" + sn(i), i !== n.value && (n.value = i), u == null)) {
      n.defaultValue !== i && (n.defaultValue = i);
      return;
    }
    n.defaultValue = u != null ? "" + sn(u) : "";
  }
  function E_(n, i, u, c) {
    if (i == null) {
      if (c != null) {
        if (u != null) throw Error(a(92));
        if (ht(c)) {
          if (1 < c.length) throw Error(a(93));
          c = c[0];
        }
        u = c;
      }
      u == null && (u = ""), i = u;
    }
    u = sn(i), n.defaultValue = u, c = n.textContent, c === u && c !== "" && c !== null && (n.value = c), Zh(n);
  }
  function zi(n, i) {
    if (i) {
      var u = n.firstChild;
      if (u && u === n.lastChild && u.nodeType === 3) {
        u.nodeValue = i;
        return;
      }
    }
    n.textContent = i;
  }
  var d3 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function M_(n, i, u) {
    var c = i.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? c ? n.setProperty(i, "") : i === "float" ? n.cssFloat = "" : n[i] = "" : c ? n.setProperty(i, u) : typeof u != "number" || u === 0 || d3.has(i) ? i === "float" ? n.cssFloat = u : n[i] = ("" + u).trim() : n[i] = u + "px";
  }
  function C_(n, i, u) {
    if (i != null && typeof i != "object")
      throw Error(a(62));
    if (n = n.style, u != null) {
      for (var c in u)
        !u.hasOwnProperty(c) || i != null && i.hasOwnProperty(c) || (c.indexOf("--") === 0 ? n.setProperty(c, "") : c === "float" ? n.cssFloat = "" : n[c] = "", It = !0);
      for (var h in i)
        c = i[h], i.hasOwnProperty(h) && u[h] !== c && (M_(n, h, c), It = !0);
    } else
      for (var v in i)
        i.hasOwnProperty(v) && M_(n, v, i[v]);
  }
  function Wh(n) {
    if (n.indexOf("-") === -1) return !1;
    switch (n) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var v3 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), y3 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ec(n) {
    return y3.test("" + n) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : n;
  }
  function tr() {
  }
  var Jh = null;
  function td(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var Bi = null, $i = null;
  function j_(n) {
    var i = Di(n);
    if (i && (n = i.stateNode)) {
      var u = n[tn] || null;
      t: switch (n = i.stateNode, i.type) {
        case "input":
          if (Qh(
            n,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), i = u.name, u.type === "radio" && i != null) {
            for (u = n; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + An(
                "" + i
              ) + '"][type="radio"]'
            ), i = 0; i < u.length; i++) {
              var c = u[i];
              if (c !== n && c.form === n.form) {
                var h = c[tn] || null;
                if (!h) throw Error(a(90));
                Qh(
                  c,
                  h.value,
                  h.defaultValue,
                  h.defaultValue,
                  h.checked,
                  h.defaultChecked,
                  h.type,
                  h.name
                );
              }
            }
            for (i = 0; i < u.length; i++)
              c = u[i], c.form === n.form && A_(c);
          }
          break t;
        case "textarea":
          T_(n, u.value, u.defaultValue);
          break t;
        case "select":
          i = u.value, i != null && qi(n, !!u.multiple, i, !1);
      }
    }
  }
  var ed = !1;
  function N_(n, i, u) {
    if (ed) return n(i, u);
    ed = !0;
    try {
      var c = n(i);
      return c;
    } finally {
      if (ed = !1, (Bi !== null || $i !== null) && (Mf(), Bi && (i = Bi, n = $i, $i = Bi = null, j_(i), n)))
        for (i = 0; i < n.length; i++) j_(n[i]);
    }
  }
  function ml(n, i) {
    var u = n.stateNode;
    if (u === null) return null;
    var c = u[tn] || null;
    if (c === null) return null;
    u = c[i];
    t: switch (i) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (n = n.type, c = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !c;
        break t;
      default:
        n = !1;
    }
    if (n) return null;
    if (u && typeof u != "function")
      throw Error(
        a(231, i, typeof u)
      );
    return u;
  }
  var Or = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nd = !1;
  if (Or)
    try {
      var gl = {};
      Object.defineProperty(gl, "passive", {
        get: function() {
          nd = !0;
        }
      }), window.addEventListener("test", gl, gl), window.removeEventListener("test", gl, gl);
    } catch {
      nd = !1;
    }
  var Jr = null, rd = null, Mc = null;
  function D_() {
    if (Mc) return Mc;
    var n, i = rd, u = i.length, c, h = "value" in Jr ? Jr.value : Jr.textContent, v = h.length;
    for (n = 0; n < u && i[n] === h[n]; n++) ;
    var b = u - n;
    for (c = 1; c <= b && i[u - c] === h[v - c]; c++) ;
    return Mc = h.slice(n, 1 < c ? 1 - c : void 0);
  }
  function Cc(n) {
    var i = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && i === 13 && (n = 13)) : n = i, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function jc() {
    return !0;
  }
  function R_() {
    return !1;
  }
  function Ze(n) {
    function i(u, c, h, v, b) {
      this._reactName = u, this._targetInst = h, this.type = c, this.nativeEvent = v, this.target = b, this.currentTarget = null;
      for (var M in n)
        n.hasOwnProperty(M) && (u = n[M], this[M] = u ? u(v) : v[M]);
      return this.isDefaultPrevented = (v.defaultPrevented != null ? v.defaultPrevented : v.returnValue === !1) ? jc : R_, this.isPropagationStopped = R_, this;
    }
    return j(i.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = jc);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = jc);
      },
      persist: function() {
      },
      isPersistent: jc
    }), i;
  }
  var ta = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(n) {
      return n.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nc = Ze(ta), bl = j({}, ta, { view: 0, detail: 0 }), p3 = Ze(bl), ad, id, _l, Dc = j({}, bl, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ld,
    button: 0,
    buttons: 0,
    relatedTarget: function(n) {
      return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
    },
    movementX: function(n) {
      return "movementX" in n ? n.movementX : (n !== _l && (_l && n.type === "mousemove" ? (ad = n.screenX - _l.screenX, id = n.screenY - _l.screenY) : id = ad = 0, _l = n), ad);
    },
    movementY: function(n) {
      return "movementY" in n ? n.movementY : id;
    }
  }), P_ = Ze(Dc), m3 = j({}, Dc, { dataTransfer: 0 }), g3 = Ze(m3), b3 = j({}, bl, { relatedTarget: 0 }), ud = Ze(b3), _3 = j({}, ta, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), S3 = Ze(_3), O3 = j({}, ta, {
    clipboardData: function(n) {
      return "clipboardData" in n ? n.clipboardData : window.clipboardData;
    }
  }), x3 = Ze(O3), A3 = j({}, ta, { data: 0 }), q_ = Ze(A3), w3 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, T3 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, E3 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function M3(n) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(n) : (n = E3[n]) ? !!i[n] : !1;
  }
  function ld() {
    return M3;
  }
  var C3 = j({}, bl, {
    key: function(n) {
      if (n.key) {
        var i = w3[n.key] || n.key;
        if (i !== "Unidentified") return i;
      }
      return n.type === "keypress" ? (n = Cc(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? T3[n.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ld,
    charCode: function(n) {
      return n.type === "keypress" ? Cc(n) : 0;
    },
    keyCode: function(n) {
      return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
    },
    which: function(n) {
      return n.type === "keypress" ? Cc(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
    }
  }), j3 = Ze(C3), N3 = j({}, Dc, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), z_ = Ze(N3), D3 = j({}, ta, { submitter: 0 }), R3 = Ze(D3), P3 = j({}, bl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ld
  }), q3 = Ze(P3), z3 = j({}, ta, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B3 = Ze(z3), $3 = j({}, Dc, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), U3 = Ze($3), L3 = j({}, ta, {
    newState: 0,
    oldState: 0,
    source: 0
  }), I3 = Ze(L3), H3 = [9, 13, 27, 32], od = Or && "CompositionEvent" in window, Sl = null;
  Or && "documentMode" in document && (Sl = document.documentMode);
  var G3 = Or && "TextEvent" in window && !Sl, B_ = Or && (!od || Sl && 8 < Sl && 11 >= Sl), $_ = " ", U_ = !1;
  function L_(n, i) {
    switch (n) {
      case "keyup":
        return H3.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function I_(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Ui = !1;
  function k3(n, i) {
    switch (n) {
      case "compositionend":
        return I_(i);
      case "keypress":
        return i.which !== 32 ? null : (U_ = !0, $_);
      case "textInput":
        return n = i.data, n === $_ && U_ ? null : n;
      default:
        return null;
    }
  }
  function Y3(n, i) {
    if (Ui)
      return n === "compositionend" || !od && L_(n, i) ? (n = D_(), Mc = rd = Jr = null, Ui = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || i.ctrlKey && i.altKey) {
          if (i.char && 1 < i.char.length)
            return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return B_ && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var X3 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function H_(n) {
    var i = n && n.nodeName && n.nodeName.toLowerCase();
    return i === "input" ? !!X3[n.type] : i === "textarea";
  }
  function G_(n, i, u, c) {
    Bi ? $i ? $i.push(c) : $i = [c] : Bi = c, i = Pf(i, "onChange"), 0 < i.length && (u = new Nc(
      "onChange",
      "change",
      null,
      u,
      c
    ), n.push({ event: u, listeners: i }));
  }
  var Ol = null, xl = null;
  function V3(n) {
    jx(n, 0);
  }
  function Rc(n) {
    var i = pl(n);
    if (A_(i)) return n;
  }
  function k_(n, i) {
    if (n === "change") return i;
  }
  var Y_ = !1;
  if (Or) {
    var cd;
    if (Or) {
      var fd = "oninput" in document;
      if (!fd) {
        var X_ = document.createElement("div");
        X_.setAttribute("oninput", "return;"), fd = typeof X_.oninput == "function";
      }
      cd = fd;
    } else cd = !1;
    Y_ = cd && (!document.documentMode || 9 < document.documentMode);
  }
  function V_() {
    Ol && (Ol.detachEvent("onpropertychange", K_), xl = Ol = null);
  }
  function K_(n) {
    if (n.propertyName === "value" && Rc(xl)) {
      var i = [];
      G_(
        i,
        xl,
        n,
        td(n)
      ), N_(V3, i);
    }
  }
  function K3(n, i, u) {
    n === "focusin" ? (V_(), Ol = i, xl = u, Ol.attachEvent("onpropertychange", K_)) : n === "focusout" && V_();
  }
  function Z3(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown")
      return Rc(xl);
  }
  function Q3(n, i) {
    if (n === "click") return Rc(i);
  }
  function F3(n, i) {
    if (n === "input" || n === "change")
      return Rc(i);
  }
  function W3(n, i) {
    return n === i && (n !== 0 || 1 / n === 1 / i) || n !== n && i !== i;
  }
  var hn = typeof Object.is == "function" ? Object.is : W3;
  function Al(n, i) {
    if (hn(n, i)) return !0;
    if (typeof n != "object" || n === null || typeof i != "object" || i === null)
      return !1;
    var u = Object.keys(n), c = Object.keys(i);
    if (u.length !== c.length) return !1;
    for (c = 0; c < u.length; c++) {
      var h = u[c];
      if (!Gh.call(i, h) || !hn(n[h], i[h]))
        return !1;
    }
    return !0;
  }
  function sd(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function Z_(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Q_(n, i) {
    var u = Z_(n);
    n = 0;
    for (var c; u; ) {
      if (u.nodeType === 3) {
        if (c = n + u.textContent.length, n <= i && c >= i)
          return { node: u, offset: i - n };
        n = c;
      }
      t: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break t;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = Z_(u);
    }
  }
  function F_(n, i) {
    return n && i ? n === i ? !0 : n && n.nodeType === 3 ? !1 : i && i.nodeType === 3 ? F_(n, i.parentNode) : "contains" in n ? n.contains(i) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function W_(n) {
    n = n != null && n.ownerDocument != null && n.ownerDocument.defaultView != null ? n.ownerDocument.defaultView : window;
    for (var i = sd(n.document); i instanceof n.HTMLIFrameElement; ) {
      try {
        var u = typeof i.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) n = i.contentWindow;
      else break;
      i = sd(n.document);
    }
    return i;
  }
  function hd(n) {
    var i = n && n.nodeName && n.nodeName.toLowerCase();
    return i && (i === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || i === "textarea" || n.contentEditable === "true");
  }
  var J3 = Or && "documentMode" in document && 11 >= document.documentMode, Li = null, dd = null, wl = null, vd = !1;
  function J_(n, i, u) {
    var c = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    vd || Li == null || Li !== sd(c) || (c = Li, "selectionStart" in c && hd(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = {
      anchorNode: c.anchorNode,
      anchorOffset: c.anchorOffset,
      focusNode: c.focusNode,
      focusOffset: c.focusOffset
    }), wl && Al(wl, c) || (wl = c, c = Pf(dd, "onSelect"), 0 < c.length && (i = new Nc(
      "onSelect",
      "select",
      null,
      i,
      u
    ), n.push({ event: i, listeners: c }), i.target = Li)));
  }
  function Ga(n, i) {
    var u = {};
    return u[n.toLowerCase()] = i.toLowerCase(), u["Webkit" + n] = "webkit" + i, u["Moz" + n] = "moz" + i, u;
  }
  var Ii = {
    animationend: Ga("Animation", "AnimationEnd"),
    animationiteration: Ga("Animation", "AnimationIteration"),
    animationstart: Ga("Animation", "AnimationStart"),
    transitionrun: Ga("Transition", "TransitionRun"),
    transitionstart: Ga("Transition", "TransitionStart"),
    transitioncancel: Ga("Transition", "TransitionCancel"),
    transitionend: Ga("Transition", "TransitionEnd")
  }, yd = {}, tS = {};
  Or && (tS = document.createElement("div").style, "AnimationEvent" in window || (delete Ii.animationend.animation, delete Ii.animationiteration.animation, delete Ii.animationstart.animation), "TransitionEvent" in window || delete Ii.transitionend.transition);
  function ka(n) {
    if (yd[n]) return yd[n];
    if (!Ii[n]) return n;
    var i = Ii[n], u;
    for (u in i)
      if (i.hasOwnProperty(u) && u in tS)
        return yd[n] = i[u];
    return n;
  }
  var eS = ka("animationend"), nS = ka("animationiteration"), rS = ka("animationstart"), tP = ka("transitionrun"), eP = ka("transitionstart"), nP = ka("transitioncancel"), aS = ka("transitionend"), iS = /* @__PURE__ */ new Map(), pd = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  pd.push("scrollEnd");
  function In(n, i) {
    iS.set(n, i), Ha(i, [n]);
  }
  var rP = 0;
  function xr(n, i) {
    if (n.name != null && n.name !== "auto") return n.name;
    if (i.autoName !== null) return i.autoName;
    n = Yn.identifierPrefix;
    var u = rP++;
    return n = "_" + n + "t_" + u.toString(32) + "_", i.autoName = n;
  }
  function uS(n) {
    if (n == null || typeof n == "string")
      return n;
    var i = null, u = lu;
    if (u !== null)
      for (var c = 0; c < u.length; c++) {
        var h = n[u[c]];
        if (h != null) {
          if (h === "none") return "none";
          i = i == null ? h : i + (" " + h);
        }
      }
    return i ?? n.default;
  }
  function Ar(n, i) {
    return n = uS(n), i = uS(i), i == null ? n === "auto" ? null : n : i === "auto" ? null : i;
  }
  var Pc = typeof reportError == "function" ? reportError : function(n) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var i = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof n == "object" && n !== null && typeof n.message == "string" ? String(n.message) : String(n),
        error: n
      });
      if (!window.dispatchEvent(i)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", n);
      return;
    }
    console.error(n);
  }, wn = [], Hi = 0, md = 0;
  function qc() {
    for (var n = Hi, i = md = Hi = 0; i < n; ) {
      var u = wn[i];
      wn[i++] = null;
      var c = wn[i];
      wn[i++] = null;
      var h = wn[i];
      wn[i++] = null;
      var v = wn[i];
      if (wn[i++] = null, c !== null && h !== null) {
        var b = c.pending;
        b === null ? h.next = h : (h.next = b.next, b.next = h), c.pending = h;
      }
      v !== 0 && lS(u, h, v);
    }
  }
  function zc(n, i, u, c) {
    wn[Hi++] = n, wn[Hi++] = i, wn[Hi++] = u, wn[Hi++] = c, md |= c, n.lanes |= c, n = n.alternate, n !== null && (n.lanes |= c);
  }
  function gd(n, i, u, c) {
    return zc(n, i, u, c), Bc(n);
  }
  function Ya(n, i) {
    return zc(n, null, null, i), Bc(n);
  }
  function lS(n, i, u) {
    n.lanes |= u;
    var c = n.alternate;
    c !== null && (c.lanes |= u);
    for (var h = !1, v = n.return; v !== null; )
      v.childLanes |= u, c = v.alternate, c !== null && (c.childLanes |= u), v.tag === 22 && (n = v.stateNode, n === null || n._visibility & 1 || (h = !0)), n = v, v = v.return;
    return n.tag === 3 ? (v = n.stateNode, h && i !== null && (h = 31 - fn(u), n = v.hiddenUpdates, c = n[h], c === null ? n[h] = [i] : c.push(i), i.lane = u | 536870912), v) : null;
  }
  function Bc(n) {
    if (50 < Vl)
      throw Vl = 0, Ef = null, Error(a(185));
    for (var i = n.return; i !== null; )
      n = i, i = n.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Gi = {};
  function aP(n, i, u, c) {
    this.tag = n, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function en(n, i, u, c) {
    return new aP(n, i, u, c);
  }
  function bd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function wr(n, i) {
    var u = n.alternate;
    return u === null ? (u = en(
      n.tag,
      i,
      n.key,
      n.mode
    ), u.elementType = n.elementType, u.type = n.type, u.stateNode = n.stateNode, u.alternate = n, n.alternate = u) : (u.pendingProps = i, u.type = n.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = n.flags & 1206910976, u.childLanes = n.childLanes, u.lanes = n.lanes, u.child = n.child, u.memoizedProps = n.memoizedProps, u.memoizedState = n.memoizedState, u.updateQueue = n.updateQueue, i = n.dependencies, u.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, u.sibling = n.sibling, u.index = n.index, u.ref = n.ref, u.refCleanup = n.refCleanup, u;
  }
  function oS(n, i) {
    n.flags &= 1206910978;
    var u = n.alternate;
    return u === null ? (n.childLanes = 0, n.lanes = i, n.child = null, n.subtreeFlags = 0, n.memoizedProps = null, n.memoizedState = null, n.updateQueue = null, n.dependencies = null, n.stateNode = null) : (n.childLanes = u.childLanes, n.lanes = u.lanes, n.child = u.child, n.subtreeFlags = 0, n.deletions = null, n.memoizedProps = u.memoizedProps, n.memoizedState = u.memoizedState, n.updateQueue = u.updateQueue, n.type = u.type, i = u.dependencies, n.dependencies = i === null ? null : {
      lanes: i.lanes,
      firstContext: i.firstContext
    }), n;
  }
  function $c(n, i, u, c, h, v) {
    var b = 0;
    if (c = n, typeof c == "function") bd(c) && (b = 1);
    else if (typeof c == "string")
      b = Dq(
        n,
        u,
        Re.current
      ) ? 26 : n === "html" || n === "head" || n === "body" ? 27 : 5;
    else
      t: switch (c) {
        case gt:
          return n = en(31, u, i, h), n.elementType = gt, n.lanes = v, n;
        case I:
          return Xa(u.children, h, v, i);
        case $:
          b = 8, h |= 24;
          break;
        case Z:
          return n = en(12, u, i, h | 2), n.elementType = Z, n.lanes = v, n;
        case Q:
          return n = en(13, u, i, h), n.elementType = Q, n.lanes = v, n;
        case J:
          return n = en(19, u, i, h), n.elementType = J, n.lanes = v, n;
        case st:
        case P:
          return n = h | 32, n = en(30, u, i, n), n.elementType = P, n.lanes = v, n.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, n;
        default:
          if (typeof c == "object" && c !== null)
            switch (c.$$typeof) {
              case V:
                b = 10;
                break t;
              case W:
                b = 9;
                break t;
              case H:
                b = 11;
                break t;
              case ut:
                b = 14;
                break t;
              case lt:
                b = 16, c = null;
                break t;
            }
          b = 29, u = Error(
            a(130, n === null ? "null" : typeof n, "")
          ), c = null;
      }
    return i = en(b, u, i, h), i.elementType = n, i.type = c, i.lanes = v, i;
  }
  function Xa(n, i, u, c) {
    return n = en(7, n, c, i), n.lanes = u, n;
  }
  function _d(n, i, u) {
    return n = en(6, n, null, i), n.lanes = u, n;
  }
  function cS(n) {
    var i = en(18, null, null, 0);
    return i.stateNode = n, i;
  }
  function Sd(n, i, u) {
    return i = en(
      4,
      n.children !== null ? n.children : [],
      n.key,
      i
    ), i.lanes = u, i.stateNode = {
      containerInfo: n.containerInfo,
      pendingChildren: null,
      implementation: n.implementation
    }, i;
  }
  var fS = /* @__PURE__ */ new WeakMap();
  function Tn(n, i) {
    if (typeof n == "object" && n !== null) {
      var u = fS.get(n);
      return u !== void 0 ? u : (i = {
        value: n,
        source: i,
        stack: a_(i)
      }, fS.set(n, i), i);
    }
    return {
      value: n,
      source: i,
      stack: a_(i)
    };
  }
  var ki = [], Yi = 0, Uc = null, Tl = 0, En = [], Mn = 0, ea = null, er = 1, nr = "";
  function Tr(n, i) {
    ki[Yi++] = Tl, ki[Yi++] = Uc, Uc = n, Tl = i;
  }
  function sS(n, i, u) {
    En[Mn++] = er, En[Mn++] = nr, En[Mn++] = ea, ea = n;
    var c = er;
    n = nr;
    var h = 32 - fn(c) - 1;
    c &= ~(1 << h), u += 1;
    var v = 32 - fn(i) + h;
    if (30 < v) {
      var b = h - h % 5;
      v = (c & (1 << b) - 1).toString(32), c >>= b, h -= b, er = 1 << 32 - fn(i) + h | u << h | c, nr = v + n;
    } else
      er = 1 << v | u << h | c, nr = n;
  }
  function Lc(n) {
    n.return !== null && (Tr(n, 1), sS(n, 1, 0));
  }
  function Od(n) {
    for (; n === Uc; )
      Uc = ki[--Yi], ki[Yi] = null, Tl = ki[--Yi], ki[Yi] = null;
    for (; n === ea; )
      ea = En[--Mn], En[Mn] = null, nr = En[--Mn], En[Mn] = null, er = En[--Mn], En[Mn] = null;
  }
  function hS(n, i) {
    En[Mn++] = er, En[Mn++] = nr, En[Mn++] = ea, er = i.id, nr = i.overflow, ea = n;
  }
  var Ee = null, re = null, Mt = !1, na = null, Cn = !1, xd = Error(a(519));
  function ra(n) {
    var i = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw El(Tn(i, n)), xd;
  }
  function dS(n) {
    var i = n.stateNode, u = n.type, c = n.memoizedProps;
    switch (i[Pe] = n, i[tn] = c, u) {
      case "dialog":
        Nt("cancel", i), Nt("close", i);
        break;
      case "iframe":
      case "object":
      case "embed":
        Nt("load", i);
        break;
      case "video":
      case "audio":
        for (u = 0; u < Zl.length; u++)
          Nt(Zl[u], i);
        break;
      case "source":
        Nt("error", i);
        break;
      case "img":
      case "image":
      case "link":
        Nt("error", i), Nt("load", i);
        break;
      case "details":
        Nt("toggle", i);
        break;
      case "input":
        Nt("invalid", i), w_(
          i,
          c.value,
          c.defaultValue,
          c.checked,
          c.defaultChecked,
          c.type,
          c.name,
          !0
        );
        break;
      case "select":
        Nt("invalid", i);
        break;
      case "textarea":
        Nt("invalid", i), E_(i, c.value, c.defaultValue, c.children);
    }
    u = c.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || i.textContent === "" + u || c.suppressHydrationWarning === !0 || Px(i.textContent, u) ? (c.popover != null && (Nt("beforetoggle", i), Nt("toggle", i)), c.onScroll != null && Nt("scroll", i), c.onScrollEnd != null && Nt("scrollend", i), c.onClick != null && (i.onclick = tr), i = !0) : i = !1, i || ra(n, !0);
  }
  function Ic(n) {
    for (Ee = n.return; Ee; )
      switch (Ee.tag) {
        case 5:
        case 31:
        case 13:
          Cn = !1;
          return;
        case 27:
        case 3:
          Cn = !0;
          return;
        default:
          Ee = Ee.return;
      }
  }
  function Xi(n) {
    if (n !== Ee) return !1;
    if (!Mt) return Ic(n), Mt = !0, !1;
    var i = n.tag, u;
    if ((u = i !== 3 && i !== 27) && ((u = i === 5) && (u = n.type, u = !(u !== "form" && u !== "button") || Jv(n.type, n.memoizedProps)), u = !u), u && re && ra(n), Ic(n), i === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(a(317));
      re = Jx(n);
    } else if (i === 31) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(a(317));
      re = Jx(n);
    } else
      i === 27 ? (i = re, ba(n.type) ? (n = oy, oy = null, re = n) : re = i) : re = Ee ? Nn(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Va() {
    re = Ee = null, Mt = !1;
  }
  function Ad() {
    var n = na;
    return n !== null && (an === null ? an = n : an.push.apply(
      an,
      n
    ), na = null), n;
  }
  function El(n) {
    na === null ? na = [n] : na.push(n);
  }
  var wd = kt(null), Ka = null, Er = null;
  function aa(n, i, u) {
    zt(wd, i._currentValue), i._currentValue = u;
  }
  function Mr(n) {
    n._currentValue = wd.current, Lt(wd);
  }
  function Hc(n, i, u) {
    for (; n !== null; ) {
      var c = n.alternate;
      if ((n.childLanes & i) !== i ? (n.childLanes |= i, c !== null && (c.childLanes |= i)) : c !== null && (c.childLanes & i) !== i && (c.childLanes |= i), n === u) break;
      n = n.return;
    }
  }
  function Td(n, i, u, c) {
    var h = n.child;
    for (h !== null && (h.return = n); h !== null; ) {
      var v = h.dependencies;
      if (v !== null) {
        var b = h.child;
        v = v.firstContext;
        t: for (; v !== null; ) {
          var M = v;
          v = h;
          for (var R = 0; R < i.length; R++)
            if (M.context === i[R]) {
              v.lanes |= u, M = v.alternate, M !== null && (M.lanes |= u), Hc(
                v.return,
                u,
                n
              ), c || (b = null);
              break t;
            }
          v = M.next;
        }
      } else if (h.tag === 18) {
        if (b = h.return, b === null) throw Error(a(341));
        b.lanes |= u, v = b.alternate, v !== null && (v.lanes |= u), Hc(b, u, n), b = null;
      } else
        h.tag === 13 && h.memoizedState !== null && h.memoizedState.dehydrated === null ? (h.lanes |= u, b = h.alternate, b !== null && (b.lanes |= u), Hc(
          h.return,
          u,
          n
        ), b = h.child, b = b !== null ? b.sibling : null) : b = h.child;
      if (b !== null) b.return = h;
      else
        for (b = h; b !== null; ) {
          if (b === n) {
            b = null;
            break;
          }
          if (h = b.sibling, h !== null) {
            h.return = b.return, b = h;
            break;
          }
          b = b.return;
        }
      h = b;
    }
  }
  function Za(n, i, u, c) {
    n = null;
    for (var h = i, v = !1; h !== null; ) {
      if (!v) {
        if ((h.flags & 524288) !== 0) v = !0;
        else if ((h.flags & 262144) !== 0) break;
      }
      if (h.tag === 10) {
        var b = h.alternate;
        if (b === null) throw Error(a(387));
        if (b = b.memoizedProps, b !== null) {
          var M = h.type;
          hn(h.pendingProps.value, b.value) || (n !== null ? n.push(M) : n = [M]);
        }
      } else if (h === xn.current) {
        if (b = h.alternate, b === null) throw Error(a(387));
        b.memoizedState.memoizedState !== h.memoizedState.memoizedState && (n !== null ? n.push(mu) : n = [mu]);
      }
      h = h.return;
    }
    return n !== null && Td(
      i,
      n,
      u,
      c
    ), i.flags |= 262144, n !== null;
  }
  function Gc(n) {
    for (n = n.firstContext; n !== null; ) {
      if (!hn(
        n.context._currentValue,
        n.memoizedValue
      ))
        return !0;
      n = n.next;
    }
    return !1;
  }
  function Qa(n) {
    Ka = n, Er = null, n = n.dependencies, n !== null && (n.firstContext = null);
  }
  function qe(n) {
    return vS(Ka, n);
  }
  function kc(n, i) {
    return Ka === null && Qa(n), vS(n, i);
  }
  function vS(n, i) {
    var u = i._currentValue;
    if (i = { context: i, memoizedValue: u, next: null }, Er === null) {
      if (n === null) throw Error(a(308));
      Er = i, n.dependencies = { lanes: 0, firstContext: i }, n.flags |= 524288;
    } else Er = Er.next = i;
    return u;
  }
  var iP = typeof AbortController < "u" ? AbortController : function() {
    var n = [], i = this.signal = {
      aborted: !1,
      addEventListener: function(u, c) {
        n.push(c);
      }
    };
    this.abort = function() {
      i.aborted = !0, n.forEach(function(u) {
        return u();
      });
    };
  }, uP = t.unstable_scheduleCallback, lP = t.unstable_NormalPriority, ye = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ed() {
    return {
      controller: new iP(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ml(n) {
    n.refCount--, n.refCount === 0 && uP(lP, function() {
      n.controller.abort();
    });
  }
  function yS(n, i) {
    if ((n.pendingLanes & 4194048) !== 0) {
      var u = n.transitionTypes;
      for (u === null && (u = n.transitionTypes = []), n = 0; n < i.length; n++) {
        var c = i[n];
        u.indexOf(c) === -1 && u.push(c);
      }
    }
  }
  var Cl = null;
  function oP(n) {
    var i = n.transitionTypes;
    return n.transitionTypes = null, i;
  }
  var jl = null, Md = 0, Fa = 0, Vi = null;
  function cP(n, i) {
    if (jl === null) {
      var u = jl = [];
      Md = 0, Fa = kv(), Vi = {
        status: "pending",
        value: void 0,
        then: function(c) {
          u.push(c);
        }
      };
    }
    return Md++, i.then(pS, pS), i;
  }
  function pS() {
    if (--Md === 0 && (Cl = null, jl !== null)) {
      Vi !== null && (Vi.status = "fulfilled");
      var n = jl;
      jl = null, Fa = 0, Vi = null;
      for (var i = 0; i < n.length; i++) (0, n[i])();
    }
  }
  function fP(n, i) {
    var u = [], c = {
      status: "pending",
      value: null,
      reason: null,
      then: function(h) {
        u.push(h);
      }
    };
    return n.then(
      function() {
        c.status = "fulfilled", c.value = i;
        for (var h = 0; h < u.length; h++) (0, u[h])(i);
      },
      function(h) {
        for (c.status = "rejected", c.reason = h, h = 0; h < u.length; h++)
          (0, u[h])(void 0);
      }
    ), c;
  }
  var mS = it.S;
  it.S = function(n, i) {
    if (cx = on(), typeof i == "object" && i !== null && typeof i.then == "function" && cP(n, i), Cl !== null)
      for (var u = su; u !== null; )
        yS(u, Cl), u = u.next;
    if (u = n.types, u !== null) {
      for (var c = su; c !== null; )
        yS(c, u), c = c.next;
      if (Fa !== 0) {
        c = Cl, c === null && (c = Cl = []);
        for (var h = 0; h < u.length; h++) {
          var v = u[h];
          c.indexOf(v) === -1 && c.push(v);
        }
      }
    }
    mS !== null && mS(n, i);
  };
  var Wa = kt(null);
  function Cd() {
    var n = Wa.current;
    return n !== null ? n : Jt.pooledCache;
  }
  function Yc(n, i) {
    i === null ? zt(Wa, Wa.current) : zt(Wa, i.pool);
  }
  function gS() {
    var n = Cd();
    return n === null ? null : { parent: ye._currentValue, pool: n };
  }
  var Ki = Error(a(460)), jd = Error(a(474)), Xc = Error(a(542)), Vc = { then: function() {
  } };
  function bS(n) {
    return n = n.status, n === "fulfilled" || n === "rejected";
  }
  function _S(n, i, u) {
    switch (u = n[u], u === void 0 ? n.push(i) : u !== i && (i.then(tr, tr), i = u), i.status) {
      case "fulfilled":
        return i.value;
      case "rejected":
        throw n = i.reason, OS(n), n === void 0 && !("reason" in i) ? Error(a(600)) : n;
      default:
        if (typeof i.status == "string") i.then(tr, tr);
        else {
          if (n = Jt, n !== null && 100 < n.shellSuspendCounter)
            throw Error(a(482));
          n = i, n.status = "pending", n.then(
            function(c) {
              if (i.status === "pending") {
                var h = i;
                h.status = "fulfilled", h.value = c;
              }
            },
            function(c) {
              if (i.status === "pending") {
                var h = i;
                h.status = "rejected", h.reason = c;
              }
            }
          );
        }
        switch (i.status) {
          case "fulfilled":
            return i.value;
          case "rejected":
            throw n = i.reason, OS(n), n;
        }
        throw ti = i, Ki;
    }
  }
  function Ja(n) {
    try {
      var i = n._init;
      return i(n._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ti = u, Ki) : u;
    }
  }
  var ti = null;
  function SS() {
    if (ti === null) throw Error(a(459));
    var n = ti;
    return ti = null, n;
  }
  function OS(n) {
    if (n === Ki || n === Xc)
      throw Error(a(483));
  }
  var Zi = null, Nl = 0;
  function Kc(n) {
    var i = Nl;
    return Nl += 1, Zi === null && (Zi = []), _S(Zi, n, i);
  }
  function ia(n, i) {
    i = i.props.ref, n.ref = i !== void 0 ? i : null;
  }
  function Zc(n, i) {
    throw i.$$typeof === D ? Error(a(525)) : (n = Object.prototype.toString.call(i), Error(
      a(
        31,
        n === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : n
      )
    ));
  }
  function xS(n) {
    function i(L, q) {
      if (n) {
        var k = L.deletions;
        k === null ? (L.deletions = [q], L.flags |= 16) : k.push(q);
      }
    }
    function u(L, q) {
      if (!n) return null;
      for (; q !== null; )
        i(L, q), q = q.sibling;
      return null;
    }
    function c(L) {
      for (var q = /* @__PURE__ */ new Map(); L !== null; )
        L.key === null ? q.set(L.index, L) : q.set(L.key, L), L = L.sibling;
      return q;
    }
    function h(L, q) {
      return L = wr(L, q), L.index = 0, L.sibling = null, L;
    }
    function v(L, q, k) {
      return L.index = k, n ? (k = L.alternate, k !== null ? (k = k.index, k < q ? (L.flags |= 2, q) : k) : (L.flags |= 134217730, q)) : (L.flags |= 1048576, q);
    }
    function b(L) {
      return n && L.alternate === null && (L.flags |= 134217730), L;
    }
    function M(L, q, k, et) {
      return q === null || q.tag !== 6 ? (q = _d(k, L.mode, et), q.return = L, q) : (q = h(q, k), q.return = L, q);
    }
    function R(L, q, k, et) {
      var vt = k.type;
      return vt === I ? (L = X(
        L,
        q,
        k.props.children,
        et,
        k.key
      ), ia(L, k), L) : q !== null && (q.elementType === vt || typeof vt == "object" && vt !== null && vt.$$typeof === lt && Ja(vt) === q.type) ? (q = h(q, k.props), ia(q, k), q.return = L, q) : (q = $c(
        k.type,
        k.key,
        k.props,
        null,
        L.mode,
        et
      ), ia(q, k), q.return = L, q);
    }
    function G(L, q, k, et) {
      return q === null || q.tag !== 4 || q.stateNode.containerInfo !== k.containerInfo || q.stateNode.implementation !== k.implementation ? (q = Sd(k, L.mode, et), q.return = L, q) : (q = h(q, k.children || []), q.return = L, q);
    }
    function X(L, q, k, et, vt) {
      return q === null || q.tag !== 7 ? (q = Xa(
        k,
        L.mode,
        et,
        vt
      ), q.return = L, q) : (q = h(q, k), q.return = L, q);
    }
    function nt(L, q, k) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return q = _d(
          "" + q,
          L.mode,
          k
        ), q.return = L, q;
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case z:
            return k = $c(
              q.type,
              q.key,
              q.props,
              null,
              L.mode,
              k
            ), ia(k, q), k.return = L, k;
          case K:
            return q = Sd(
              q,
              L.mode,
              k
            ), q.return = L, q;
          case lt:
            return q = Ja(q), nt(L, q, k);
        }
        if (ht(q) || mt(q))
          return q = Xa(
            q,
            L.mode,
            k,
            null
          ), q.return = L, q;
        if (typeof q.then == "function")
          return nt(L, Kc(q), k);
        if (q.$$typeof === V)
          return nt(
            L,
            kc(L, q),
            k
          );
        Zc(L, q);
      }
      return null;
    }
    function U(L, q, k, et) {
      var vt = q !== null ? q.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return vt !== null ? null : M(L, q, "" + k, et);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case z:
            return k.key === vt ? R(L, q, k, et) : null;
          case K:
            return k.key === vt ? G(L, q, k, et) : null;
          case lt:
            return k = Ja(k), U(L, q, k, et);
        }
        if (ht(k) || mt(k))
          return vt !== null ? null : X(L, q, k, et, null);
        if (typeof k.then == "function")
          return U(
            L,
            q,
            Kc(k),
            et
          );
        if (k.$$typeof === V)
          return U(
            L,
            q,
            kc(L, k),
            et
          );
        Zc(L, k);
      }
      return null;
    }
    function Y(L, q, k, et, vt) {
      if (typeof et == "string" && et !== "" || typeof et == "number" || typeof et == "bigint")
        return L = L.get(k) || null, M(q, L, "" + et, vt);
      if (typeof et == "object" && et !== null) {
        switch (et.$$typeof) {
          case z:
            return L = L.get(
              et.key === null ? k : et.key
            ) || null, R(q, L, et, vt);
          case K:
            return L = L.get(
              et.key === null ? k : et.key
            ) || null, G(q, L, et, vt);
          case lt:
            return et = Ja(et), Y(
              L,
              q,
              k,
              et,
              vt
            );
        }
        if (ht(et) || mt(et))
          return L = L.get(k) || null, X(q, L, et, vt, null);
        if (typeof et.then == "function")
          return Y(
            L,
            q,
            k,
            Kc(et),
            vt
          );
        if (et.$$typeof === V)
          return Y(
            L,
            q,
            k,
            kc(q, et),
            vt
          );
        Zc(q, et);
      }
      return null;
    }
    function ft(L, q, k, et) {
      for (var vt = null, Pt = null, bt = q, St = q = 0, ge = null; bt !== null && St < k.length; St++) {
        bt.index > St ? (ge = bt, bt = null) : ge = bt.sibling;
        var Bt = U(
          L,
          bt,
          k[St],
          et
        );
        if (Bt === null) {
          bt === null && (bt = ge);
          break;
        }
        n && bt && Bt.alternate === null && i(L, bt), q = v(Bt, q, St), Pt === null ? vt = Bt : Pt.sibling = Bt, Pt = Bt, bt = ge;
      }
      if (St === k.length)
        return u(L, bt), Mt && Tr(L, St), vt;
      if (bt === null) {
        for (; St < k.length; St++)
          bt = nt(L, k[St], et), bt !== null && (q = v(
            bt,
            q,
            St
          ), Pt === null ? vt = bt : Pt.sibling = bt, Pt = bt);
        return Mt && Tr(L, St), vt;
      }
      for (bt = c(bt); St < k.length; St++)
        ge = Y(
          bt,
          L,
          St,
          k[St],
          et
        ), ge !== null && (n && (Bt = ge.alternate, Bt !== null && bt.delete(Bt.key === null ? St : Bt.key)), q = v(
          ge,
          q,
          St
        ), Pt === null ? vt = ge : Pt.sibling = ge, Pt = ge);
      return n && bt.forEach(function(Aa) {
        return i(L, Aa);
      }), Mt && Tr(L, St), vt;
    }
    function pt(L, q, k, et) {
      if (k == null) throw Error(a(151));
      for (var vt = null, Pt = null, bt = q, St = q = 0, ge = null, Bt = k.next(); bt !== null && !Bt.done; St++, Bt = k.next()) {
        bt.index > St ? (ge = bt, bt = null) : ge = bt.sibling;
        var Aa = U(L, bt, Bt.value, et);
        if (Aa === null) {
          bt === null && (bt = ge);
          break;
        }
        n && bt && Aa.alternate === null && i(L, bt), q = v(Aa, q, St), Pt === null ? vt = Aa : Pt.sibling = Aa, Pt = Aa, bt = ge;
      }
      if (Bt.done)
        return u(L, bt), Mt && Tr(L, St), vt;
      if (bt === null) {
        for (; !Bt.done; St++, Bt = k.next())
          Bt = nt(L, Bt.value, et), Bt !== null && (q = v(Bt, q, St), Pt === null ? vt = Bt : Pt.sibling = Bt, Pt = Bt);
        return Mt && Tr(L, St), vt;
      }
      for (bt = c(bt); !Bt.done; St++, Bt = k.next())
        Bt = Y(bt, L, St, Bt.value, et), Bt !== null && (n && (ge = Bt.alternate, ge !== null && bt.delete(
          ge.key === null ? St : ge.key
        )), q = v(Bt, q, St), Pt === null ? vt = Bt : Pt.sibling = Bt, Pt = Bt);
      return n && bt.forEach(function(kq) {
        return i(L, kq);
      }), Mt && Tr(L, St), vt;
    }
    function Tt(L, q, k, et) {
      if (typeof k == "object" && k !== null && k.type === I && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case z:
            t: {
              for (var vt = k.key; q !== null; ) {
                if (q.key === vt) {
                  if (vt = k.type, vt === I) {
                    if (q.tag === 7) {
                      u(
                        L,
                        q.sibling
                      ), et = h(
                        q,
                        k.props.children
                      ), ia(et, k), et.return = L, L = et;
                      break t;
                    }
                  } else if (q.elementType === vt || typeof vt == "object" && vt !== null && vt.$$typeof === lt && Ja(vt) === q.type) {
                    u(
                      L,
                      q.sibling
                    ), et = h(q, k.props), ia(et, k), et.return = L, L = et;
                    break t;
                  }
                  u(L, q);
                  break;
                } else i(L, q);
                q = q.sibling;
              }
              k.type === I ? (et = Xa(
                k.props.children,
                L.mode,
                et,
                k.key
              ), ia(et, k), et.return = L, L = et) : (et = $c(
                k.type,
                k.key,
                k.props,
                null,
                L.mode,
                et
              ), ia(et, k), et.return = L, L = et);
            }
            return b(L);
          case K:
            t: {
              for (vt = k.key; q !== null; ) {
                if (q.key === vt)
                  if (q.tag === 4 && q.stateNode.containerInfo === k.containerInfo && q.stateNode.implementation === k.implementation) {
                    u(
                      L,
                      q.sibling
                    ), et = h(q, k.children || []), et.return = L, L = et;
                    break t;
                  } else {
                    u(L, q);
                    break;
                  }
                else i(L, q);
                q = q.sibling;
              }
              et = Sd(k, L.mode, et), et.return = L, L = et;
            }
            return b(L);
          case lt:
            return k = Ja(k), Tt(
              L,
              q,
              k,
              et
            );
        }
        if (ht(k))
          return ft(
            L,
            q,
            k,
            et
          );
        if (mt(k)) {
          if (vt = mt(k), typeof vt != "function") throw Error(a(150));
          return k = vt.call(k), pt(
            L,
            q,
            k,
            et
          );
        }
        if (typeof k.then == "function")
          return Tt(
            L,
            q,
            Kc(k),
            et
          );
        if (k.$$typeof === V)
          return Tt(
            L,
            q,
            kc(L, k),
            et
          );
        Zc(L, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, q !== null && q.tag === 6 ? (u(L, q.sibling), et = h(q, k), et.return = L, L = et) : (u(L, q), et = _d(k, L.mode, et), et.return = L, L = et), b(L)) : u(L, q);
    }
    return function(L, q, k, et) {
      try {
        Nl = 0;
        var vt = Tt(
          L,
          q,
          k,
          et
        );
        return Zi = null, vt;
      } catch (bt) {
        if (bt === Ki || bt === Xc) throw bt;
        var Pt = en(29, bt, null, L.mode);
        return Pt.lanes = et, Pt.return = L, Pt;
      } finally {
      }
    };
  }
  var ei = xS(!0), AS = xS(!1), ua = !1;
  function Nd(n) {
    n.updateQueue = {
      baseState: n.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Dd(n, i) {
    n = n.updateQueue, i.updateQueue === n && (i.updateQueue = {
      baseState: n.baseState,
      firstBaseUpdate: n.firstBaseUpdate,
      lastBaseUpdate: n.lastBaseUpdate,
      shared: n.shared,
      callbacks: null
    });
  }
  function la(n) {
    return { lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function oa(n, i, u) {
    var c = n.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Gt & 2) !== 0) {
      var h = c.pending;
      return h === null ? i.next = i : (i.next = h.next, h.next = i), c.pending = i, i = Bc(n), lS(n, null, u), i;
    }
    return zc(n, c, i, u), Bc(n);
  }
  function Dl(n, i, u) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (u & 4194048) !== 0)) {
      var c = i.lanes;
      c &= n.pendingLanes, u |= c, i.lanes = u, s_(n, u);
    }
  }
  function Rd(n, i) {
    var u = n.updateQueue, c = n.alternate;
    if (c !== null && (c = c.updateQueue, u === c)) {
      var h = null, v = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var b = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          v === null ? h = v = b : v = v.next = b, u = u.next;
        } while (u !== null);
        v === null ? h = v = i : v = v.next = i;
      } else h = v = i;
      u = {
        baseState: c.baseState,
        firstBaseUpdate: h,
        lastBaseUpdate: v,
        shared: c.shared,
        callbacks: c.callbacks
      }, n.updateQueue = u;
      return;
    }
    n = u.lastBaseUpdate, n === null ? u.firstBaseUpdate = i : n.next = i, u.lastBaseUpdate = i;
  }
  var Pd = !1;
  function Rl() {
    if (Pd) {
      var n = Vi;
      if (n !== null) throw n;
    }
  }
  function Pl(n, i, u, c) {
    Pd = !1;
    var h = n.updateQueue;
    ua = !1;
    var v = h.firstBaseUpdate, b = h.lastBaseUpdate, M = h.shared.pending;
    if (M !== null) {
      h.shared.pending = null;
      var R = M, G = R.next;
      R.next = null, b === null ? v = G : b.next = G, b = R;
      var X = n.alternate;
      X !== null && (X = X.updateQueue, M = X.lastBaseUpdate, M !== b && (M === null ? X.firstBaseUpdate = G : M.next = G, X.lastBaseUpdate = R));
    }
    if (v !== null) {
      var nt = h.baseState;
      b = 0, X = G = R = null, M = v;
      do {
        var U = M.lane & -536870913, Y = U !== M.lane;
        if (Y ? (Rt & U) === U : (c & U) === U) {
          U !== 0 && U === Fa && (Pd = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: M.tag,
            payload: M.payload,
            callback: null,
            next: null
          });
          t: {
            var ft = n, pt = M;
            U = i;
            var Tt = u;
            switch (pt.tag) {
              case 1:
                if (ft = pt.payload, typeof ft == "function") {
                  nt = ft.call(Tt, nt, U);
                  break t;
                }
                nt = ft;
                break t;
              case 3:
                ft.flags = ft.flags & -65537 | 128;
              case 0:
                if (ft = pt.payload, U = typeof ft == "function" ? ft.call(Tt, nt, U) : ft, U == null) break t;
                nt = j({}, nt, U);
                break t;
              case 2:
                ua = !0;
            }
          }
          U = M.callback, U !== null && (n.flags |= 64, Y && (n.flags |= 8192), Y = h.callbacks, Y === null ? h.callbacks = [U] : Y.push(U));
        } else
          Y = {
            lane: U,
            tag: M.tag,
            payload: M.payload,
            callback: M.callback,
            next: null
          }, X === null ? (G = X = Y, R = nt) : X = X.next = Y, b |= U;
        if (M = M.next, M === null) {
          if (M = h.shared.pending, M === null)
            break;
          Y = M, M = Y.next, Y.next = null, h.lastBaseUpdate = Y, h.shared.pending = null;
        }
      } while (!0);
      X === null && (R = nt), h.baseState = R, h.firstBaseUpdate = G, h.lastBaseUpdate = X, v === null && (h.shared.lanes = 0), ya |= b, n.lanes = b, n.memoizedState = nt;
    }
  }
  function wS(n, i) {
    if (typeof n != "function")
      throw Error(a(191, n));
    n.call(i);
  }
  function TS(n, i) {
    var u = n.callbacks;
    if (u !== null)
      for (n.callbacks = null, n = 0; n < u.length; n++)
        wS(u[n], i);
  }
  var ca = kt(null), Qc = kt(0);
  function ES(n, i) {
    n = Rr, zt(Qc, n), zt(ca, i), Rr = n | i.baseLanes;
  }
  function qd() {
    zt(Qc, Rr), zt(ca, ca.current);
  }
  function zd() {
    Rr = Qc.current, Lt(ca), Lt(Qc);
  }
  var ze = kt(null), ke = null;
  function fa(n) {
    var i = n.alternate;
    zt(Be, Be.current & 1), zt(ze, n), ke === null && (i === null || ca.current !== null || i.memoizedState !== null) && (ke = n);
  }
  function Bd(n) {
    zt(Be, Be.current), zt(ze, n), ke === null && (ke = n);
  }
  function MS(n) {
    n.tag === 22 ? (zt(Be, Be.current), zt(ze, n), ke === null && (ke = n)) : sa();
  }
  function sa() {
    zt(Be, Be.current), zt(ze, ze.current);
  }
  function dn(n) {
    Lt(ze), ke === n && (ke = null), Lt(Be);
  }
  var Be = kt(0);
  function ql(n, i) {
    zt(ze, ze.current), zt(Be, i);
  }
  function $d(n) {
    Lt(Be), Lt(ze), ke === n && (ke = null);
  }
  function Fc(n) {
    for (var i = n; i !== null; ) {
      if (i.tag === 13) {
        var u = i.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || uy(u) || ly(u)))
          return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== "independent") {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === n) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === n) return null;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
    return null;
  }
  var Cr = 0, wt = null, Ft = null, pe = null, Wc = !1, Qi = !1, ni = !1, Jc = 0, zl = 0, Fi = null, sP = 0;
  function se() {
    throw Error(a(321));
  }
  function Ud(n, i) {
    if (i === null) return !1;
    for (var u = 0; u < i.length && u < n.length; u++)
      if (!hn(n[u], i[u])) return !1;
    return !0;
  }
  function Ld(n, i, u, c, h, v) {
    return Cr = v, wt = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, it.H = n === null || n.memoizedState === null ? sO : hO, ni = !1, v = u(c, h), ni = !1, Qi && (v = jS(
      i,
      u,
      c,
      h
    )), CS(n), v;
  }
  function CS(n) {
    it.H = lf;
    var i = Ft !== null && Ft.next !== null;
    if (Cr = 0, pe = Ft = wt = null, Wc = !1, zl = 0, Fi = null, i) throw Error(a(300));
    n === null || me || (n = n.dependencies, n !== null && Gc(n) && (me = !0));
  }
  function jS(n, i, u, c) {
    wt = n;
    var h = 0;
    do {
      if (Qi && (Fi = null), zl = 0, Qi = !1, 25 <= h) throw Error(a(301));
      if (h += 1, pe = Ft = null, n.updateQueue != null) {
        var v = n.updateQueue;
        v.lastEffect = null, v.events = null, v.stores = null, v.memoCache != null && (v.memoCache.index = 0);
      }
      it.H = bP, v = i(u, c);
    } while (Qi);
    return v;
  }
  function hP() {
    var n = it.H, i = n.useState()[0];
    return i = typeof i.then == "function" ? Bl(i) : i, n = n.useState()[0], (Ft !== null ? Ft.memoizedState : null) !== n && (wt.flags |= 1024), i;
  }
  function Id() {
    var n = Jc !== 0;
    return Jc = 0, n;
  }
  function Hd(n, i, u) {
    i.updateQueue = n.updateQueue, i.flags &= -2053, n.lanes &= ~u;
  }
  function Gd(n) {
    if (Wc) {
      for (n = n.memoizedState; n !== null; ) {
        var i = n.queue;
        i !== null && (i.pending = null), n = n.next;
      }
      Wc = !1;
    }
    Cr = 0, pe = Ft = wt = null, Qi = !1, zl = Jc = 0, Fi = null;
  }
  function Qe() {
    var n = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return pe === null ? wt.memoizedState = pe = n : pe = pe.next = n, pe;
  }
  function ve() {
    if (Ft === null) {
      var n = wt.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Ft.next;
    var i = pe === null ? wt.memoizedState : pe.next;
    if (i !== null)
      pe = i, Ft = n;
    else {
      if (n === null)
        throw wt.alternate === null ? Error(a(467)) : Error(a(310));
      Ft = n, n = {
        memoizedState: Ft.memoizedState,
        baseState: Ft.baseState,
        baseQueue: Ft.baseQueue,
        queue: Ft.queue,
        next: null
      }, pe === null ? wt.memoizedState = pe = n : pe = pe.next = n;
    }
    return pe;
  }
  function tf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bl(n) {
    var i = zl;
    return zl += 1, Fi === null && (Fi = []), n = _S(Fi, n, i), i = wt, (pe === null ? i.memoizedState : pe.next) === null && (i = i.alternate, it.H = i === null || i.memoizedState === null ? sO : hO), n;
  }
  function ef(n) {
    if (n !== null && typeof n == "object") {
      if (typeof n.then == "function") return Bl(n);
      if (n.$$typeof === rt) return;
      if (n.$$typeof === V) return qe(n);
    }
    throw Error(a(438, String(n)));
  }
  function kd(n) {
    var i = null, u = wt.updateQueue;
    if (u !== null && (i = u.memoCache), i == null) {
      var c = wt.alternate;
      c !== null && (c = c.updateQueue, c !== null && (c = c.memoCache, c != null && (i = {
        data: c.data.map(function(h) {
          return h.slice();
        }),
        index: 0
      })));
    }
    if (i == null && (i = { data: [], index: 0 }), u === null && (u = tf(), wt.updateQueue = u), u.memoCache = i, u = i.data[i.index], u === void 0)
      for (u = i.data[i.index] = Array(n), c = 0; c < n; c++)
        u[c] = _t;
    return i.index++, u;
  }
  function jr(n, i) {
    return typeof i == "function" ? i(n) : i;
  }
  function nf(n) {
    var i = ve();
    return Yd(i, Ft, n);
  }
  function Yd(n, i, u) {
    var c = n.queue;
    if (c === null) throw Error(a(311));
    c.lastRenderedReducer = u;
    var h = n.baseQueue, v = c.pending;
    if (v !== null) {
      if (h !== null) {
        var b = h.next;
        h.next = v.next, v.next = b;
      }
      i.baseQueue = h = v, c.pending = null;
    }
    if (v = n.baseState, h === null) n.memoizedState = v;
    else {
      i = h.next;
      var M = b = null, R = null, G = i, X = !1;
      do {
        var nt = G.lane & -536870913;
        if (nt !== G.lane ? (Rt & nt) === nt : (Cr & nt) === nt) {
          var U = G.revertLane;
          if (U === 0)
            R !== null && (R = R.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: G.action,
              hasEagerState: G.hasEagerState,
              eagerState: G.eagerState,
              next: null
            }), nt === Fa && (X = !0);
          else if ((Cr & U) === U) {
            G = G.next, U === Fa && (X = !0);
            continue;
          } else
            nt = {
              lane: 0,
              revertLane: G.revertLane,
              gesture: null,
              action: G.action,
              hasEagerState: G.hasEagerState,
              eagerState: G.eagerState,
              next: null
            }, R === null ? (M = R = nt, b = v) : R = R.next = nt, wt.lanes |= U, ya |= U;
          nt = G.action, ni && u(v, nt), v = G.hasEagerState ? G.eagerState : u(v, nt);
        } else
          U = {
            lane: nt,
            revertLane: G.revertLane,
            gesture: G.gesture,
            action: G.action,
            hasEagerState: G.hasEagerState,
            eagerState: G.eagerState,
            next: null
          }, R === null ? (M = R = U, b = v) : R = R.next = U, wt.lanes |= nt, ya |= nt;
        G = G.next;
      } while (G !== null && G !== i);
      if (R === null ? b = v : R.next = M, !hn(v, n.memoizedState) && (me = !0, X && (u = Vi, u !== null)))
        throw u;
      n.memoizedState = v, n.baseState = b, n.baseQueue = R, c.lastRenderedState = v;
    }
    return h === null && (c.lanes = 0), [n.memoizedState, c.dispatch];
  }
  function Xd(n) {
    var i = ve(), u = i.queue;
    if (u === null) throw Error(a(311));
    u.lastRenderedReducer = n;
    var c = u.dispatch, h = u.pending, v = i.memoizedState;
    if (h !== null) {
      u.pending = null;
      var b = h = h.next;
      do
        v = n(v, b.action), b = b.next;
      while (b !== h);
      hn(v, i.memoizedState) || (me = !0), i.memoizedState = v, i.baseQueue === null && (i.baseState = v), u.lastRenderedState = v;
    }
    return [v, c];
  }
  function NS(n, i, u) {
    var c = wt, h = ve(), v = Mt;
    if (v) {
      if (u === void 0) throw Error(a(407));
      u = u();
    } else u = i();
    var b = !hn(
      (Ft || h).memoizedState,
      u
    );
    if (b && (h.memoizedState = u, me = !0), h = h.queue, Zd(PS.bind(null, c, h, n), [
      n
    ]), n = h.getSnapshot !== i || b || pe !== null && (pe.memoizedState.tag & 1) !== 0, Wi(
      n ? 9 : 8,
      { destroy: void 0 },
      RS.bind(null, c, h, u, i),
      null
    ), n) {
      if (c.flags |= 2048, Jt === null) throw Error(a(349));
      v || (Cr & 127) !== 0 || DS(c, i, u);
    }
    return u;
  }
  function DS(n, i, u) {
    n.flags |= 16384, n = { getSnapshot: i, value: u }, i = wt.updateQueue, i === null ? (i = tf(), wt.updateQueue = i, i.stores = [n]) : (u = i.stores, u === null ? i.stores = [n] : u.push(n));
  }
  function RS(n, i, u, c) {
    i.value = u, i.getSnapshot = c, qS(i) && zS(n);
  }
  function PS(n, i, u) {
    return u(function() {
      qS(i) && zS(n);
    });
  }
  function qS(n) {
    var i = n.getSnapshot;
    n = n.value;
    try {
      var u = i();
      return !hn(n, u);
    } catch {
      return !0;
    }
  }
  function zS(n) {
    var i = Ya(n, 2);
    i !== null && un(i, n, 2);
  }
  function Vd(n) {
    var i = Qe();
    if (typeof n == "function") {
      var u = n;
      if (n = u(), ni) {
        Wr(!0);
        try {
          u();
        } finally {
          Wr(!1);
        }
      }
    }
    return i.memoizedState = i.baseState = n, i.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jr,
      lastRenderedState: n
    }, i;
  }
  function BS(n, i, u, c) {
    return n.baseState = u, Yd(
      n,
      Ft,
      typeof c == "function" ? c : jr
    );
  }
  function dP(n, i, u, c, h) {
    if (uf(n)) throw Error(a(485));
    if (n = i.action, n !== null) {
      var v = {
        payload: h,
        action: n,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(b) {
          v.listeners.push(b);
        }
      };
      it.T !== null ? u(!0) : v.isTransition = !1, c(v), u = i.pending, u === null ? (v.next = i.pending = v, $S(i, v)) : (v.next = u.next, i.pending = u.next = v);
    }
  }
  function $S(n, i) {
    var u = i.action, c = i.payload, h = n.state;
    if (i.isTransition) {
      var v = it.T, b = {};
      b.types = v !== null ? v.types : null, it.T = b;
      try {
        var M = u(h, c), R = it.S;
        R !== null && R(b, M), US(n, i, M);
      } catch (G) {
        Kd(n, i, G);
      } finally {
        v !== null && b.types !== null && (v.types = b.types), it.T = v;
      }
    } else
      try {
        v = u(h, c), US(n, i, v);
      } catch (G) {
        Kd(n, i, G);
      }
  }
  function US(n, i, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(c) {
        LS(n, i, c);
      },
      function(c) {
        return Kd(n, i, c);
      }
    ) : LS(n, i, u);
  }
  function LS(n, i, u) {
    i.status = "fulfilled", i.value = u, IS(i), n.state = u, i = n.pending, i !== null && (u = i.next, u === i ? n.pending = null : (u = u.next, i.next = u, $S(n, u)));
  }
  function Kd(n, i, u) {
    var c = n.pending;
    if (n.pending = null, c !== null) {
      c = c.next;
      do
        i.status = "rejected", i.reason = u, IS(i), i = i.next;
      while (i !== c);
    }
    n.action = null;
  }
  function IS(n) {
    n = n.listeners;
    for (var i = 0; i < n.length; i++) (0, n[i])();
  }
  function HS(n, i) {
    return i;
  }
  function GS(n, i) {
    if (Mt) {
      var u = Jt.formState;
      if (u !== null) {
        t: {
          var c = wt;
          if (Mt) {
            if (re) {
              e: {
                for (var h = re, v = Cn; h.nodeType !== 8; ) {
                  if (!v) {
                    h = null;
                    break e;
                  }
                  if (h = Nn(
                    h.nextSibling
                  ), h === null) {
                    h = null;
                    break e;
                  }
                }
                v = h.data, h = v === "F!" || v === "F" ? h : null;
              }
              if (h) {
                re = Nn(
                  h.nextSibling
                ), c = h.data === "F!";
                break t;
              }
            }
            ra(c);
          }
          c = !1;
        }
        c && (i = u[0]);
      }
    }
    return u = Qe(), u.memoizedState = u.baseState = i, c = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: HS,
      lastRenderedState: i
    }, u.queue = c, u = oO.bind(
      null,
      wt,
      c
    ), c.dispatch = u, c = Vd(!1), v = tv.bind(
      null,
      wt,
      !1,
      c.queue
    ), c = Qe(), h = {
      state: i,
      dispatch: null,
      action: n,
      pending: null
    }, c.queue = h, u = dP.bind(
      null,
      wt,
      h,
      v,
      u
    ), h.dispatch = u, c.memoizedState = n, [i, u, !1];
  }
  function kS(n) {
    var i = ve();
    return YS(i, Ft, n);
  }
  function YS(n, i, u) {
    if (i = Yd(
      n,
      i,
      HS
    )[0], n = nf(jr)[0], typeof i == "object" && i !== null && typeof i.then == "function")
      try {
        var c = Bl(i);
      } catch (b) {
        throw b === Ki ? Xc : b;
      }
    else c = i;
    i = ve();
    var h = i.queue, v = h.dispatch;
    return u !== i.memoizedState && (wt.flags |= 2048, Wi(
      9,
      { destroy: void 0 },
      vP.bind(null, h, u),
      null
    )), [c, v, n];
  }
  function vP(n, i) {
    n.action = i;
  }
  function XS(n) {
    var i = ve(), u = Ft;
    if (u !== null)
      return YS(i, u, n);
    ve(), i = i.memoizedState, u = ve();
    var c = u.queue.dispatch;
    return u.memoizedState = n, [i, c, !1];
  }
  function Wi(n, i, u, c) {
    return n = { tag: n, create: u, deps: c, inst: i, next: null }, i = wt.updateQueue, i === null && (i = tf(), wt.updateQueue = i), u = i.lastEffect, u === null ? i.lastEffect = n.next = n : (c = u.next, u.next = n, n.next = c, i.lastEffect = n), n;
  }
  function VS() {
    return ve().memoizedState;
  }
  function rf(n, i, u, c) {
    var h = Qe();
    wt.flags |= n, h.memoizedState = Wi(
      1 | i,
      { destroy: void 0 },
      u,
      c === void 0 ? null : c
    );
  }
  function af(n, i, u, c) {
    var h = ve();
    c = c === void 0 ? null : c;
    var v = h.memoizedState.inst;
    Ft !== null && c !== null && Ud(c, Ft.memoizedState.deps) ? h.memoizedState = Wi(i, v, u, c) : (wt.flags |= n, h.memoizedState = Wi(
      1 | i,
      v,
      u,
      c
    ));
  }
  function KS(n, i) {
    rf(8390656, 8, n, i);
  }
  function Zd(n, i) {
    af(2048, 8, n, i);
  }
  function yP(n) {
    wt.flags |= 4;
    var i = wt.updateQueue;
    if (i === null)
      i = tf(), wt.updateQueue = i, i.events = [n];
    else {
      var u = i.events;
      u === null ? i.events = [n] : u.push(n);
    }
  }
  function ZS(n) {
    var i = ve().memoizedState;
    return yP({ ref: i, nextImpl: n }), function() {
      if ((Gt & 2) !== 0) throw Error(a(440));
      return i.impl.apply(void 0, arguments);
    };
  }
  function QS(n, i) {
    return af(4, 2, n, i);
  }
  function FS(n, i) {
    return af(4, 4, n, i);
  }
  function WS(n, i) {
    if (typeof i == "function") {
      n = n();
      var u = i(n);
      return function() {
        typeof u == "function" ? u() : i(null);
      };
    }
    if (i != null)
      return n = n(), i.current = n, function() {
        i.current = null;
      };
  }
  function JS(n, i, u) {
    u = u != null ? u.concat([n]) : null, af(4, 4, WS.bind(null, i, n), u);
  }
  function Qd() {
  }
  function tO(n, i) {
    var u = ve();
    i = i === void 0 ? null : i;
    var c = u.memoizedState;
    return i !== null && Ud(i, c[1]) ? c[0] : (u.memoizedState = [n, i], n);
  }
  function eO(n, i) {
    var u = ve();
    i = i === void 0 ? null : i;
    var c = u.memoizedState;
    if (i !== null && Ud(i, c[1]))
      return c[0];
    if (c = n(), ni) {
      Wr(!0);
      try {
        n();
      } finally {
        Wr(!1);
      }
    }
    return u.memoizedState = [c, i], c;
  }
  function Fd(n, i, u) {
    return u === void 0 || (Cr & 1073741824) !== 0 && (Rt & 261930) === 0 ? n.memoizedState = i : (n.memoizedState = u, n = sx(), wt.lanes |= n, ya |= n, u);
  }
  function nO(n, i, u, c) {
    return hn(u, i) ? u : ca.current !== null ? (n = Fd(n, u, c), hn(n, i) || (me = !0), n) : (Cr & 106) === 0 || (Cr & 1073741824) !== 0 && (Rt & 261930) === 0 ? (me = !0, n.memoizedState = u) : (n = sx(), wt.lanes |= n, ya |= n, i);
  }
  function rO(n, i, u, c, h) {
    var v = F.p;
    F.p = v !== 0 && 8 > v ? v : 8;
    var b = it.T, M = {};
    M.types = b !== null ? b.types : null, it.T = M, tv(n, !1, i, u);
    try {
      var R = h(), G = it.S;
      if (G !== null && G(M, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var X = fP(
          R,
          c
        );
        $l(
          n,
          i,
          X,
          mn(n)
        );
      } else
        $l(
          n,
          i,
          c,
          mn(n)
        );
    } catch (nt) {
      $l(
        n,
        i,
        { then: function() {
        }, status: "rejected", reason: nt },
        mn()
      );
    } finally {
      F.p = v, b !== null && M.types !== null && (b.types = M.types), it.T = b;
    }
  }
  function pP() {
  }
  function Wd(n, i, u, c) {
    if (n.tag !== 5) throw Error(a(476));
    var h = aO(n).queue;
    rO(
      n,
      h,
      i,
      Ut,
      u === null ? pP : function() {
        return iO(n), u(c);
      }
    );
  }
  function aO(n) {
    var i = n.memoizedState;
    if (i !== null) return i;
    i = {
      memoizedState: Ut,
      baseState: Ut,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jr,
        lastRenderedState: Ut
      },
      next: null
    };
    var u = {};
    return i.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jr,
        lastRenderedState: u
      },
      next: null
    }, n.memoizedState = i, n = n.alternate, n !== null && (n.memoizedState = i), i;
  }
  function iO(n) {
    var i = aO(n);
    i.next === null && (i = n.alternate.memoizedState), $l(
      n,
      i.next.queue,
      {},
      mn()
    );
  }
  function Jd() {
    return qe(mu);
  }
  function uO() {
    return ve().memoizedState;
  }
  function lO() {
    return ve().memoizedState;
  }
  function mP(n) {
    for (var i = n.return; i !== null; ) {
      switch (i.tag) {
        case 24:
        case 3:
          var u = mn();
          n = la(u);
          var c = oa(i, n, u);
          c !== null && (un(c, i, u), Dl(c, i, u)), i = { cache: Ed() }, n.payload = i;
          return;
      }
      i = i.return;
    }
  }
  function gP(n, i, u) {
    var c = mn();
    u = {
      lane: c,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uf(n) ? cO(i, u) : (u = gd(n, i, u, c), u !== null && (un(u, n, c), fO(u, i, c)));
  }
  function oO(n, i, u) {
    var c = mn();
    $l(n, i, u, c);
  }
  function $l(n, i, u, c) {
    var h = {
      lane: c,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (uf(n)) cO(i, h);
    else {
      var v = n.alternate;
      if (n.lanes === 0 && (v === null || v.lanes === 0) && (v = i.lastRenderedReducer, v !== null))
        try {
          var b = i.lastRenderedState, M = v(b, u);
          if (h.hasEagerState = !0, h.eagerState = M, hn(M, b))
            return zc(n, i, h, 0), Jt === null && qc(), !1;
        } catch {
        } finally {
        }
      if (u = gd(n, i, h, c), u !== null)
        return un(u, n, c), fO(u, i, c), !0;
    }
    return !1;
  }
  function tv(n, i, u, c) {
    if (c = {
      lane: 2,
      revertLane: kv(),
      gesture: null,
      action: c,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uf(n)) {
      if (i) throw Error(a(479));
    } else
      i = gd(
        n,
        u,
        c,
        2
      ), i !== null && un(i, n, 2);
  }
  function uf(n) {
    var i = n.alternate;
    return n === wt || i !== null && i === wt;
  }
  function cO(n, i) {
    Qi = Wc = !0;
    var u = n.pending;
    u === null ? i.next = i : (i.next = u.next, u.next = i), n.pending = i;
  }
  function fO(n, i, u) {
    if ((u & 4194048) !== 0) {
      var c = i.lanes;
      c &= n.pendingLanes, u |= c, i.lanes = u, s_(n, u);
    }
  }
  var lf = {
    readContext: qe,
    use: ef,
    useCallback: se,
    useContext: se,
    useEffect: se,
    useImperativeHandle: se,
    useLayoutEffect: se,
    useInsertionEffect: se,
    useMemo: se,
    useReducer: se,
    useRef: se,
    useState: se,
    useDebugValue: se,
    useDeferredValue: se,
    useTransition: se,
    useSyncExternalStore: se,
    useId: se,
    useHostTransitionStatus: se,
    useFormState: se,
    useActionState: se,
    useOptimistic: se,
    useMemoCache: se,
    useCacheRefresh: se,
    useEffectEvent: se
  }, sO = {
    readContext: qe,
    use: ef,
    useCallback: function(n, i) {
      return Qe().memoizedState = [
        n,
        i === void 0 ? null : i
      ], n;
    },
    useContext: qe,
    useEffect: KS,
    useImperativeHandle: function(n, i, u) {
      u = u != null ? u.concat([n]) : null, rf(
        4194308,
        4,
        WS.bind(null, i, n),
        u
      );
    },
    useLayoutEffect: function(n, i) {
      return rf(4194308, 4, n, i);
    },
    useInsertionEffect: function(n, i) {
      rf(4, 2, n, i);
    },
    useMemo: function(n, i) {
      var u = Qe();
      i = i === void 0 ? null : i;
      var c = n();
      if (ni) {
        Wr(!0);
        try {
          n();
        } finally {
          Wr(!1);
        }
      }
      return u.memoizedState = [c, i], c;
    },
    useReducer: function(n, i, u) {
      var c = Qe();
      if (u !== void 0) {
        var h = u(i);
        if (ni) {
          Wr(!0);
          try {
            u(i);
          } finally {
            Wr(!1);
          }
        }
      } else h = i;
      return c.memoizedState = c.baseState = h, n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: n,
        lastRenderedState: h
      }, c.queue = n, n = n.dispatch = gP.bind(
        null,
        wt,
        n
      ), [c.memoizedState, n];
    },
    useRef: function(n) {
      var i = Qe();
      return n = { current: n }, i.memoizedState = n;
    },
    useState: function(n) {
      n = Vd(n);
      var i = n.queue, u = oO.bind(null, wt, i);
      return i.dispatch = u, [n.memoizedState, u];
    },
    useDebugValue: Qd,
    useDeferredValue: function(n, i) {
      var u = Qe();
      return Fd(u, n, i);
    },
    useTransition: function() {
      var n = Vd(!1);
      return n = rO.bind(
        null,
        wt,
        n.queue,
        !0,
        !1
      ), Qe().memoizedState = n, [!1, n];
    },
    useSyncExternalStore: function(n, i, u) {
      var c = wt, h = Qe();
      if (Mt) {
        if (u === void 0)
          throw Error(a(407));
        u = u();
      } else {
        if (u = i(), Jt === null)
          throw Error(a(349));
        (Rt & 127) !== 0 || DS(c, i, u);
      }
      h.memoizedState = u;
      var v = { value: u, getSnapshot: i };
      return h.queue = v, KS(PS.bind(null, c, v, n), [
        n
      ]), c.flags |= 2048, Wi(
        9,
        { destroy: void 0 },
        RS.bind(
          null,
          c,
          v,
          u,
          i
        ),
        null
      ), u;
    },
    useId: function() {
      var n = Qe(), i = Jt.identifierPrefix;
      if (Mt) {
        var u = nr, c = er;
        u = (c & ~(1 << 32 - fn(c) - 1)).toString(32) + u, i = "_" + i + "R_" + u, u = Jc++, 0 < u && (i += "H" + u.toString(32)), i += "_";
      } else
        u = sP++, i = "_" + i + "r_" + u.toString(32) + "_";
      return n.memoizedState = i;
    },
    useHostTransitionStatus: Jd,
    useFormState: GS,
    useActionState: GS,
    useOptimistic: function(n) {
      var i = Qe();
      i.memoizedState = i.baseState = n;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return i.queue = u, i = tv.bind(
        null,
        wt,
        !0,
        u
      ), u.dispatch = i, [n, i];
    },
    useMemoCache: kd,
    useCacheRefresh: function() {
      return Qe().memoizedState = mP.bind(
        null,
        wt
      );
    },
    useEffectEvent: function(n) {
      var i = Qe(), u = { impl: n };
      return i.memoizedState = u, function() {
        if ((Gt & 2) !== 0)
          throw Error(a(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, hO = {
    readContext: qe,
    use: ef,
    useCallback: tO,
    useContext: qe,
    useEffect: Zd,
    useImperativeHandle: JS,
    useInsertionEffect: QS,
    useLayoutEffect: FS,
    useMemo: eO,
    useReducer: nf,
    useRef: VS,
    useState: function() {
      return nf(jr);
    },
    useDebugValue: Qd,
    useDeferredValue: function(n, i) {
      var u = ve();
      return nO(
        u,
        Ft.memoizedState,
        n,
        i
      );
    },
    useTransition: function() {
      var n = nf(jr)[0], i = ve().memoizedState;
      return [
        typeof n == "boolean" ? n : Bl(n),
        i
      ];
    },
    useSyncExternalStore: NS,
    useId: uO,
    useHostTransitionStatus: Jd,
    useFormState: kS,
    useActionState: kS,
    useOptimistic: function(n, i) {
      var u = ve();
      return BS(u, Ft, n, i);
    },
    useMemoCache: kd,
    useCacheRefresh: lO,
    useEffectEvent: ZS
  }, bP = {
    readContext: qe,
    use: ef,
    useCallback: tO,
    useContext: qe,
    useEffect: Zd,
    useImperativeHandle: JS,
    useInsertionEffect: QS,
    useLayoutEffect: FS,
    useMemo: eO,
    useReducer: Xd,
    useRef: VS,
    useState: function() {
      return Xd(jr);
    },
    useDebugValue: Qd,
    useDeferredValue: function(n, i) {
      var u = ve();
      return Ft === null ? Fd(u, n, i) : nO(
        u,
        Ft.memoizedState,
        n,
        i
      );
    },
    useTransition: function() {
      var n = Xd(jr)[0], i = ve().memoizedState;
      return [
        typeof n == "boolean" ? n : Bl(n),
        i
      ];
    },
    useSyncExternalStore: NS,
    useId: uO,
    useHostTransitionStatus: Jd,
    useFormState: XS,
    useActionState: XS,
    useOptimistic: function(n, i) {
      var u = ve();
      return Ft !== null ? BS(u, Ft, n, i) : (u.baseState = n, [n, u.queue.dispatch]);
    },
    useMemoCache: kd,
    useCacheRefresh: lO,
    useEffectEvent: ZS
  };
  function ev(n, i, u, c) {
    i = n.memoizedState, u = u(c, i), u = u == null ? i : j({}, i, u), n.memoizedState = u, n.lanes === 0 && (n.updateQueue.baseState = u);
  }
  var nv = {
    enqueueSetState: function(n, i, u) {
      n = n._reactInternals;
      var c = mn(), h = la(c);
      h.payload = i, u != null && (h.callback = u), i = oa(n, h, c), i !== null && (un(i, n, c), Dl(i, n, c));
    },
    enqueueReplaceState: function(n, i, u) {
      n = n._reactInternals;
      var c = mn(), h = la(c);
      h.tag = 1, h.payload = i, u != null && (h.callback = u), i = oa(n, h, c), i !== null && (un(i, n, c), Dl(i, n, c));
    },
    enqueueForceUpdate: function(n, i) {
      n = n._reactInternals;
      var u = mn(), c = la(u);
      c.tag = 2, i != null && (c.callback = i), i = oa(n, c, u), i !== null && (un(i, n, u), Dl(i, n, u));
    }
  };
  function dO(n, i, u, c, h, v, b) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(c, v, b) : i.prototype && i.prototype.isPureReactComponent ? !Al(u, c) || !Al(h, v) : !0;
  }
  function vO(n, i, u, c) {
    n = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(u, c), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(u, c), i.state !== n && nv.enqueueReplaceState(i, i.state, null);
  }
  function ri(n, i) {
    var u = i;
    if ("ref" in i) {
      u = {};
      for (var c in i)
        c !== "ref" && (u[c] = i[c]);
    }
    if (n = n.defaultProps) {
      u === i && (u = j({}, u));
      for (var h in n)
        u[h] === void 0 && (u[h] = n[h]);
    }
    return u;
  }
  function yO(n) {
    Pc(n);
  }
  function pO(n) {
    console.error(n);
  }
  function mO(n) {
    Pc(n);
  }
  function of(n, i) {
    try {
      var u = n.onUncaughtError;
      u(i.value, { componentStack: i.stack });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function gO(n, i, u) {
    try {
      var c = n.onCaughtError;
      c(u.value, {
        componentStack: u.stack,
        errorBoundary: i.tag === 1 ? i.stateNode : null
      });
    } catch (h) {
      setTimeout(function() {
        throw h;
      });
    }
  }
  function rv(n, i, u) {
    return u = la(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      of(n, i);
    }, u;
  }
  function bO(n) {
    return n = la(n), n.tag = 3, n;
  }
  function _O(n, i, u, c) {
    var h = u.type.getDerivedStateFromError;
    if (typeof h == "function") {
      var v = c.value;
      n.payload = function() {
        return h(v);
      }, n.callback = function() {
        gO(i, u, c);
      };
    }
    var b = u.stateNode;
    b !== null && typeof b.componentDidCatch == "function" && (n.callback = function() {
      gO(i, u, c), typeof h != "function" && (pa === null ? pa = /* @__PURE__ */ new Set([this]) : pa.add(this));
      var M = c.stack;
      this.componentDidCatch(c.value, {
        componentStack: M !== null ? M : ""
      });
    });
  }
  function _P(n, i, u, c, h) {
    if (u.flags |= 32768, c !== null && typeof c == "object" && typeof c.then == "function") {
      if (i = u.alternate, i !== null && Za(
        i,
        u,
        h,
        !0
      ), u = ze.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return ke === null ? Cf() : u.alternate === null && he === 0 && (he = 3), u.flags &= -257, u.flags |= 65536, u.lanes = h, c === Vc ? u.flags |= 16384 : (i = u.updateQueue, i === null ? u.updateQueue = /* @__PURE__ */ new Set([c]) : i.add(c), Iv(n, c, h)), !1;
          case 22:
            return u.flags |= 65536, c === Vc ? u.flags |= 16384 : (i = u.updateQueue, i === null ? (i = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([c])
            }, u.updateQueue = i) : (u = i.retryQueue, u === null ? i.retryQueue = /* @__PURE__ */ new Set([c]) : u.add(c)), Iv(n, c, h)), !1;
        }
        throw Error(a(435, u.tag));
      }
      return Iv(n, c, h), Cf(), !1;
    }
    if (Mt)
      return i = ze.current, i !== null ? ((i.flags & 65536) === 0 && (i.flags |= 256), i.flags |= 65536, i.lanes = h, c !== xd && (n = Error(a(422), { cause: c }), El(Tn(n, u)))) : (c !== xd && (i = Error(a(423), {
        cause: c
      }), El(
        Tn(i, u)
      )), n = n.current.alternate, n.flags |= 65536, h &= -h, n.lanes |= h, c = Tn(c, u), h = rv(
        n.stateNode,
        c,
        h
      ), Rd(n, h), he !== 4 && (he = 2)), !1;
    var v = Error(a(520), { cause: c });
    if (v = Tn(v, u), Xl === null ? Xl = [v] : Xl.push(v), he !== 4 && (he = 2), i === null) return !0;
    c = Tn(c, u), u = i;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, n = h & -h, u.lanes |= n, n = rv(u.stateNode, c, n), Rd(u, n), !1;
        case 1:
          if (i = u.type, v = u.stateNode, (u.flags & 128) === 0 && (typeof i.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (pa === null || !pa.has(v))))
            return u.flags |= 65536, h &= -h, u.lanes |= h, h = bO(h), _O(
              h,
              n,
              u,
              c
            ), Rd(u, h), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var av = Error(a(461)), me = !1;
  function Se(n, i, u, c) {
    i.child = n === null ? AS(i, null, u, c) : ei(
      i,
      n.child,
      u,
      c
    );
  }
  function SO(n, i, u, c, h) {
    u = u.render;
    var v = i.ref;
    if ("ref" in c) {
      var b = {};
      for (var M in c)
        M !== "ref" && (b[M] = c[M]);
    } else b = c;
    return Qa(i), c = Ld(
      n,
      i,
      u,
      b,
      v,
      h
    ), M = Id(), n !== null && !me ? (Hd(n, i, h), Nr(n, i, h)) : (Mt && M && Lc(i), i.flags |= 1, Se(n, i, c, h), i.child);
  }
  function OO(n, i, u, c, h) {
    if (n === null) {
      var v = u.type;
      return typeof v == "function" && !bd(v) && v.defaultProps === void 0 && u.compare === null ? (i.tag = 15, i.type = v, xO(
        n,
        i,
        v,
        c,
        h
      )) : (n = $c(
        u.type,
        null,
        c,
        i,
        i.mode,
        h
      ), n.ref = i.ref, n.return = i, i.child = n);
    }
    if (v = n.child, !hv(n, h)) {
      var b = v.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Al, u(b, c) && n.ref === i.ref)
        return Nr(n, i, h);
    }
    return i.flags |= 1, n = wr(v, c), n.ref = i.ref, n.return = i, i.child = n;
  }
  function xO(n, i, u, c, h) {
    if (n !== null) {
      var v = n.memoizedProps;
      if (Al(v, c) && n.ref === i.ref)
        if (me = !1, i.pendingProps = c = v, hv(n, h))
          (n.flags & 131072) !== 0 && (me = !0);
        else
          return i.lanes = n.lanes, Nr(n, i, h);
    }
    return iv(
      n,
      i,
      u,
      c,
      h
    );
  }
  function AO(n, i, u, c) {
    var h = c.children, v = n !== null ? n.memoizedState : null;
    if (n === null && i.stateNode === null && (i.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), c.mode === "hidden") {
      if ((i.flags & 128) !== 0) {
        if (v = v !== null ? v.baseLanes | u : u, n !== null) {
          for (c = i.child = n.child, h = 0; c !== null; )
            h = h | c.lanes | c.childLanes, c = c.sibling;
          c = h & ~v;
        } else c = 0, i.child = null;
        return wO(
          n,
          i,
          v,
          u,
          c
        );
      }
      if ((u & 536870912) !== 0)
        i.memoizedState = { baseLanes: 0, cachePool: null }, n !== null && Yc(
          i,
          v !== null ? v.cachePool : null
        ), v !== null ? ES(i, v) : qd(), MS(i);
      else
        return c = i.lanes = 536870912, wO(
          n,
          i,
          v !== null ? v.baseLanes | u : u,
          u,
          c
        );
    } else
      v !== null ? (Yc(i, v.cachePool), ES(i, v), sa(), i.memoizedState = null) : (n !== null && Yc(i, null), qd(), sa());
    return Se(n, i, h, u), i.child;
  }
  function Ul(n, i) {
    return n !== null && n.tag === 22 || i.stateNode !== null || (i.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.sibling;
  }
  function wO(n, i, u, c, h) {
    var v = Cd();
    return v = v === null ? null : { parent: ye._currentValue, pool: v }, i.memoizedState = {
      baseLanes: u,
      cachePool: v
    }, n !== null && Yc(i, null), qd(), MS(i), n !== null && Za(n, i, c, !0), i.childLanes = h, null;
  }
  function cf(n, i) {
    return i = ff(
      { mode: i.mode, children: i.children },
      n.mode
    ), i.ref = n.ref, n.child = i, i.return = n, i;
  }
  function TO(n, i, u) {
    return ei(i, n.child, null, u), n = cf(i, i.pendingProps), n.flags |= 2, dn(i), i.memoizedState = null, n;
  }
  function SP(n, i, u) {
    var c = i.pendingProps, h = (i.flags & 128) !== 0;
    if (i.flags &= -129, n === null) {
      if (Mt) {
        if (c.mode === "hidden")
          return n = cf(i, c), i.lanes = 536870912, n.memoizedState = { baseLanes: 0, cachePool: null }, Ul(null, n);
        if (Bd(i), (n = re) ? (n = Wx(
          n,
          Cn
        ), n = n !== null && n.data === "&" ? n : null, n !== null && (i.memoizedState = {
          dehydrated: n,
          treeContext: ea !== null ? { id: er, overflow: nr } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = cS(n), u.return = i, i.child = u, Ee = i, re = null)) : n = null, n === null) throw ra(i);
        return i.lanes = 536870912, null;
      }
      return cf(i, c);
    }
    var v = n.memoizedState;
    if (v !== null) {
      var b = v.dehydrated;
      if (Bd(i), h)
        if (i.flags & 256)
          i.flags &= -257, i = TO(
            n,
            i,
            u
          );
        else if (i.memoizedState !== null)
          i.child = n.child, i.flags |= 128, i = null;
        else throw Error(a(558));
      else if (me || Za(n, i, u, !1), h = (u & n.childLanes) !== 0, me || h) {
        if (ca.current === null) {
          if (c = Jt, c !== null && (b = h_(c, u), b !== 0 && b !== v.retryLane))
            throw v.retryLane = b, Ya(n, b), un(c, n, b), av;
          Cf();
        }
        i = TO(
          n,
          i,
          u
        );
      } else
        n = v.treeContext, re = Nn(b.nextSibling), Ee = i, Mt = !0, na = null, Cn = !1, n !== null && hS(i, n), i = cf(i, c), i.flags |= 134221824;
      return i;
    }
    return n = wr(n.child, {
      mode: c.mode,
      children: c.children
    }), n.ref = i.ref, i.child = n, n.return = i, n;
  }
  function Ji(n, i) {
    var u = i.ref;
    if (u === null)
      n !== null && n.ref !== null && (i.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(a(284));
      (n === null || n.ref !== u) && (i.flags |= 4194816);
    }
  }
  function iv(n, i, u, c, h) {
    return Qa(i), u = Ld(
      n,
      i,
      u,
      c,
      void 0,
      h
    ), c = Id(), n !== null && !me ? (Hd(n, i, h), Nr(n, i, h)) : (Mt && c && Lc(i), i.flags |= 1, Se(n, i, u, h), i.child);
  }
  function EO(n, i, u, c, h, v) {
    return Qa(i), i.updateQueue = null, u = jS(
      i,
      c,
      u,
      h
    ), CS(n), c = Id(), n !== null && !me ? (Hd(n, i, v), Nr(n, i, v)) : (Mt && c && Lc(i), i.flags |= 1, Se(n, i, u, v), i.child);
  }
  function MO(n, i, u, c, h) {
    if (Qa(i), i.stateNode === null) {
      var v = Gi, b = u.contextType;
      typeof b == "object" && b !== null && (v = qe(b)), v = new u(c, v), i.memoizedState = v.state !== null && v.state !== void 0 ? v.state : null, v.updater = nv, i.stateNode = v, v._reactInternals = i, v = i.stateNode, v.props = c, v.state = i.memoizedState, v.refs = {}, Nd(i), b = u.contextType, v.context = typeof b == "object" && b !== null ? qe(b) : Gi, v.state = i.memoizedState, b = u.getDerivedStateFromProps, typeof b == "function" && (ev(
        i,
        u,
        b,
        c
      ), v.state = i.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof v.getSnapshotBeforeUpdate == "function" || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (b = v.state, typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount(), b !== v.state && nv.enqueueReplaceState(v, v.state, null), Pl(i, c, v, h), Rl(), v.state = i.memoizedState), typeof v.componentDidMount == "function" && (i.flags |= 4194308), c = !0;
    } else if (n === null) {
      v = i.stateNode;
      var M = i.memoizedProps, R = ri(u, M);
      v.props = R;
      var G = v.context, X = u.contextType;
      b = Gi, typeof X == "object" && X !== null && (b = qe(X));
      var nt = u.getDerivedStateFromProps;
      X = typeof nt == "function" || typeof v.getSnapshotBeforeUpdate == "function", M = i.pendingProps !== M, X || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (M || G !== b) && vO(
        i,
        v,
        c,
        b
      ), ua = !1;
      var U = i.memoizedState;
      v.state = U, Pl(i, c, v, h), Rl(), G = i.memoizedState, M || U !== G || ua ? (typeof nt == "function" && (ev(
        i,
        u,
        nt,
        c
      ), G = i.memoizedState), (R = ua || dO(
        i,
        u,
        R,
        c,
        U,
        G,
        b
      )) ? (X || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()), typeof v.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = c, i.memoizedState = G), v.props = c, v.state = G, v.context = b, c = R) : (typeof v.componentDidMount == "function" && (i.flags |= 4194308), c = !1);
    } else {
      v = i.stateNode, Dd(n, i), b = i.memoizedProps, X = ri(u, b), v.props = X, nt = i.pendingProps, U = v.context, G = u.contextType, R = Gi, typeof G == "object" && G !== null && (R = qe(G)), M = u.getDerivedStateFromProps, (G = typeof M == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (b !== nt || U !== R) && vO(
        i,
        v,
        c,
        R
      ), ua = !1, U = i.memoizedState, v.state = U, Pl(i, c, v, h), Rl();
      var Y = i.memoizedState;
      b !== nt || U !== Y || ua || n !== null && n.dependencies !== null && Gc(n.dependencies) ? (typeof M == "function" && (ev(
        i,
        u,
        M,
        c
      ), Y = i.memoizedState), (X = ua || dO(
        i,
        u,
        X,
        c,
        U,
        Y,
        R
      ) || n !== null && n.dependencies !== null && Gc(n.dependencies)) ? (G || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(c, Y, R), typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(
        c,
        Y,
        R
      )), typeof v.componentDidUpdate == "function" && (i.flags |= 4), typeof v.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || b === n.memoizedProps && U === n.memoizedState || (i.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || b === n.memoizedProps && U === n.memoizedState || (i.flags |= 1024), i.memoizedProps = c, i.memoizedState = Y), v.props = c, v.state = Y, v.context = R, c = X) : (typeof v.componentDidUpdate != "function" || b === n.memoizedProps && U === n.memoizedState || (i.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || b === n.memoizedProps && U === n.memoizedState || (i.flags |= 1024), c = !1);
    }
    return v = c, Ji(n, i), c = (i.flags & 128) !== 0, v || c ? (v = i.stateNode, u = c && typeof u.getDerivedStateFromError != "function" ? null : v.render(), i.flags |= 1, n !== null && c ? (i.child = ei(
      i,
      n.child,
      null,
      h
    ), i.child = ei(
      i,
      null,
      u,
      h
    )) : Se(n, i, u, h), i.memoizedState = v.state, n = i.child) : n = Nr(
      n,
      i,
      h
    ), n;
  }
  function CO(n, i, u, c) {
    return Va(), i.flags |= 256, Se(n, i, u, c), i.child;
  }
  var uv = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function lv(n) {
    return { baseLanes: n, cachePool: gS() };
  }
  function ov(n, i, u) {
    return n = n !== null ? n.childLanes & ~u : 0, i && (n |= pn), n;
  }
  function jO(n, i, u) {
    var c = i.pendingProps, h = !1, v = (i.flags & 128) !== 0, b;
    if ((b = v) || (b = n !== null && n.memoizedState === null ? !1 : (Be.current & 2) !== 0), b && (h = !0, i.flags &= -129), b = (i.flags & 32) !== 0, i.flags &= -33, n === null) {
      if (Mt) {
        if (h ? fa(i) : sa(), (n = re) ? (n = Wx(
          n,
          Cn
        ), n = n !== null && n.data !== "&" ? n : null, n !== null && (i.memoizedState = {
          dehydrated: n,
          treeContext: ea !== null ? { id: er, overflow: nr } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = cS(n), u.return = i, i.child = u, Ee = i, re = null)) : n = null, n === null) throw ra(i);
        return ly(n) ? i.lanes = 32 : i.lanes = 536870912, null;
      }
      return v = c.children, c = c.fallback, h ? (sa(), h = i.mode, v = ff(
        { mode: "hidden", children: v },
        h
      ), c = Xa(
        c,
        h,
        u,
        null
      ), v.return = i, c.return = i, v.sibling = c, i.child = v, c = i.child, c.memoizedState = lv(u), c.childLanes = ov(
        n,
        b,
        u
      ), i.memoizedState = uv, Ul(null, c)) : (fa(i), cv(i, v));
    }
    var M = n.memoizedState;
    if (M !== null) {
      var R = M.dehydrated;
      if (R !== null)
        return OP(
          n,
          i,
          v,
          b,
          c,
          R,
          M,
          u
        );
    }
    return h ? (sa(), h = c.fallback, v = i.mode, M = n.child, R = M.sibling, c = wr(M, {
      mode: "hidden",
      children: c.children
    }), c.subtreeFlags = M.subtreeFlags & 1206910976, R !== null ? h = wr(R, h) : (h = Xa(
      h,
      v,
      u,
      null
    ), h.flags |= 2), h.return = i, c.return = i, c.sibling = h, i.child = c, Ul(null, c), c = i.child, h = n.child.memoizedState, h === null ? h = lv(u) : (v = h.cachePool, v !== null ? (M = ye._currentValue, v = v.parent !== M ? { parent: M, pool: M } : v) : v = gS(), h = {
      baseLanes: h.baseLanes | u,
      cachePool: v
    }), c.memoizedState = h, c.childLanes = ov(
      n,
      b,
      u
    ), i.memoizedState = uv, Ul(n.child, c)) : (fa(i), u = n.child, n = u.sibling, u = wr(u, {
      mode: "visible",
      children: c.children
    }), u.return = i, u.sibling = null, n !== null && (b = i.deletions, b === null ? (i.deletions = [n], i.flags |= 16) : b.push(n)), i.child = u, i.memoizedState = null, u);
  }
  function cv(n, i) {
    return i = ff(
      { mode: "visible", children: i },
      n.mode
    ), i.return = n, n.child = i;
  }
  function ff(n, i) {
    return n = en(22, n, null, i), n.lanes = 0, n;
  }
  function sf(n, i, u) {
    return ei(i, n.child, null, u), n = cv(
      i,
      i.pendingProps.children
    ), n.flags |= 2, i.memoizedState = null, n;
  }
  function OP(n, i, u, c, h, v, b, M) {
    if (u)
      return i.flags & 256 ? (fa(i), i.flags &= -257, sf(
        n,
        i,
        M
      )) : i.memoizedState !== null ? (sa(), i.child = n.child, i.flags |= 128, null) : (sa(), v = h.fallback, b = i.mode, h = ff(
        { mode: "visible", children: h.children },
        b
      ), v = Xa(
        v,
        b,
        M,
        null
      ), v.flags |= 2, h.return = i, v.return = i, h.sibling = v, i.child = h, ei(i, n.child, null, M), h = i.child, h.memoizedState = lv(M), h.childLanes = ov(
        n,
        c,
        M
      ), i.memoizedState = uv, Ul(null, h));
    if (fa(i), ly(v)) {
      if (c = v.nextSibling && v.nextSibling.dataset, c) var R = c.dgst;
      return c = R, c !== "" && (h = Error(a(419)), h.stack = "", h.digest = c, El({ value: h, source: null, stack: null })), sf(
        n,
        i,
        M
      );
    }
    if (me || Za(n, i, M, !1), c = (M & n.childLanes) !== 0, me || c) {
      if (ca.current !== null)
        return sf(
          n,
          i,
          M
        );
      if (c = Jt, c !== null && (h = h_(
        c,
        M
      ), h !== 0 && h !== b.retryLane))
        throw b.retryLane = h, Ya(n, h), un(c, n, h), av;
      return uy(v) || Cf(), sf(
        n,
        i,
        M
      );
    }
    return uy(v) ? (i.flags |= 192, i.child = n.child, null) : (n = b.treeContext, re = Nn(v.nextSibling), Ee = i, Mt = !0, na = null, Cn = !1, n !== null && hS(i, n), i = cv(
      i,
      h.children
    ), i.flags |= 134221824, i);
  }
  function NO(n, i, u) {
    n.lanes |= i;
    var c = n.alternate;
    c !== null && (c.lanes |= i), Hc(n.return, i, u);
  }
  function DO(n) {
    for (var i = null; n !== null; ) {
      var u = n.alternate;
      u !== null && Fc(u) === null && (i = n), n = n.sibling;
    }
    return i;
  }
  function hf(n, i, u, c, h, v) {
    var b = n.memoizedState;
    b === null ? n.memoizedState = {
      isBackwards: i,
      rendering: null,
      renderingStartTime: 0,
      last: c,
      tail: u,
      tailMode: h,
      treeForkCount: v
    } : (b.isBackwards = i, b.rendering = null, b.renderingStartTime = 0, b.last = c, b.tail = u, b.tailMode = h, b.treeForkCount = v);
  }
  function fv(n) {
    var i = n.child;
    for (n.child = null; i !== null; ) {
      var u = i.sibling;
      i.sibling = n.child, n.child = i, i = u;
    }
  }
  function sv(n, i, u) {
    var c = i.pendingProps, h = c.revealOrder, v = c.tail;
    c = c.children;
    var b = Be.current;
    if (i.flags & 128)
      return ql(i, b), null;
    var M = (b & 2) !== 0;
    if (M ? (b = b & 1 | 2, i.flags |= 128) : b &= 1, ql(i, b), h === "backwards" && n !== null ? (fv(n), Se(n, i, c, u), fv(n)) : Se(n, i, c, u), c = Mt ? Tl : 0, !M && n !== null && (n.flags & 128) !== 0)
      t: for (n = i.child; n !== null; ) {
        if (n.tag === 13)
          n.memoizedState !== null && NO(n, u, i);
        else if (n.tag === 19)
          NO(n, u, i);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === i) break t;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === i)
            break t;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    switch (h) {
      case "backwards":
        u = DO(i.child), u === null ? (h = i.child, i.child = null) : (h = u.sibling, u.sibling = null, fv(i)), hf(
          i,
          !0,
          h,
          null,
          v,
          c
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, h = i.child, i.child = null; h !== null; ) {
          if (n = h.alternate, n !== null && Fc(n) === null) {
            i.child = h;
            break;
          }
          n = h.sibling, h.sibling = u, u = h, h = n;
        }
        hf(
          i,
          !0,
          u,
          null,
          v,
          c
        );
        break;
      case "together":
        hf(
          i,
          !1,
          null,
          null,
          void 0,
          c
        );
        break;
      case "independent":
        i.memoizedState = null;
        break;
      default:
        u = DO(i.child), u === null ? (h = i.child, i.child = null) : (h = u.sibling, u.sibling = null), hf(
          i,
          !1,
          h,
          u,
          v,
          c
        );
    }
    return i.child;
  }
  function RO(n, i, u) {
    var c = i.pendingProps;
    return aa(i, i.type, c.value), Se(n, i, c.children, u), i.child;
  }
  function Nr(n, i, u) {
    if (n !== null && (i.dependencies = n.dependencies), ya |= i.lanes, (u & i.childLanes) === 0)
      if (n !== null) {
        if (Za(
          n,
          i,
          u,
          !1
        ), (u & i.childLanes) === 0)
          return null;
      } else return null;
    if (n !== null && i.child !== n.child)
      throw Error(a(153));
    if (i.child !== null) {
      for (n = i.child, u = wr(n, n.pendingProps), i.child = u, u.return = i; n.sibling !== null; )
        n = n.sibling, u = u.sibling = wr(n, n.pendingProps), u.return = i;
      u.sibling = null;
    }
    return i.child;
  }
  function hv(n, i) {
    return (n.lanes & i) !== 0 ? !0 : (n = n.dependencies, !!(n !== null && Gc(n)));
  }
  function xP(n, i, u) {
    switch (i.tag) {
      case 3:
        Qr(i, i.stateNode.containerInfo), aa(i, ye, n.memoizedState.cache), Va();
        break;
      case 27:
      case 5:
        ji(i);
        break;
      case 4:
        Qr(i, i.stateNode.containerInfo);
        break;
      case 10:
        aa(
          i,
          i.type,
          i.memoizedProps.value
        );
        break;
      case 31:
        if (i.memoizedState !== null)
          return i.flags |= 128, Bd(i), null;
        break;
      case 13:
        var c = i.memoizedState;
        if (c !== null) {
          if (c.dehydrated !== null)
            return fa(i), i.flags |= 128, null;
          c = Za(
            n,
            i,
            u,
            !1
          );
          var h = i.child.childLanes;
          return c || (u & h) !== 0 ? jO(n, i, u) : (fa(i), n = Nr(
            n,
            i,
            u
          ), n !== null ? n.sibling : null);
        }
        fa(i);
        break;
      case 19:
        if (i.flags & 128)
          return sv(
            n,
            i,
            u
          );
        if (h = (n.flags & 128) !== 0, c = (u & i.childLanes) !== 0, c || (Za(
          n,
          i,
          u,
          !1
        ), c = (u & i.childLanes) !== 0), h) {
          if (c)
            return sv(
              n,
              i,
              u
            );
          i.flags |= 128;
        }
        if (h = i.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), ql(i, Be.current), c) break;
        return null;
      case 22:
        return i.lanes = 0, AO(
          n,
          i,
          u,
          i.pendingProps
        );
      case 24:
        aa(i, ye, n.memoizedState.cache);
    }
    return Nr(n, i, u);
  }
  function PO(n, i, u) {
    if (n !== null)
      if (n.memoizedProps !== i.pendingProps)
        me = !0;
      else {
        if (!hv(n, u) && (i.flags & 128) === 0)
          return me = !1, xP(
            n,
            i,
            u
          );
        me = (n.flags & 131072) !== 0;
      }
    else
      me = !1, Mt && (i.flags & 1048576) !== 0 && sS(i, Tl, i.index);
    switch (i.lanes = 0, i.tag) {
      case 16:
        t: {
          var c = i.pendingProps;
          if (n = Ja(i.elementType), i.type = n, typeof n == "function")
            bd(n) ? (c = ri(n, c), i.tag = 1, i = MO(
              null,
              i,
              n,
              c,
              u
            )) : (i.tag = 0, i = iv(
              null,
              i,
              n,
              c,
              u
            ));
          else {
            if (n != null) {
              var h = n.$$typeof;
              if (h === H) {
                i.tag = 11, i = SO(
                  null,
                  i,
                  n,
                  c,
                  u
                );
                break t;
              } else if (h === ut) {
                i.tag = 14, i = OO(
                  null,
                  i,
                  n,
                  c,
                  u
                );
                break t;
              } else if (h === V) {
                i.tag = 10, i.type = n, i = RO(
                  null,
                  i,
                  u
                );
                break t;
              }
            }
            throw i = at(n) || n, Error(a(306, i, ""));
          }
        }
        return i;
      case 0:
        return iv(
          n,
          i,
          i.type,
          i.pendingProps,
          u
        );
      case 1:
        return c = i.type, h = ri(
          c,
          i.pendingProps
        ), MO(
          n,
          i,
          c,
          h,
          u
        );
      case 3:
        t: {
          if (Qr(
            i,
            i.stateNode.containerInfo
          ), n === null) throw Error(a(387));
          c = i.pendingProps;
          var v = i.memoizedState;
          h = v.element, Dd(n, i), Pl(i, c, null, u);
          var b = i.memoizedState;
          if (c = b.cache, aa(i, ye, c), c !== v.cache && Td(
            i,
            [ye],
            u,
            !0
          ), Rl(), c = b.element, v.isDehydrated)
            if (v = {
              element: c,
              isDehydrated: !1,
              cache: b.cache
            }, i.updateQueue.baseState = v, i.memoizedState = v, i.flags & 256) {
              i = CO(
                n,
                i,
                c,
                u
              );
              break t;
            } else if (c !== h) {
              h = Tn(
                Error(a(424)),
                i
              ), El(h), i = CO(
                n,
                i,
                c,
                u
              );
              break t;
            } else {
              switch (n = i.stateNode.containerInfo, n.nodeType) {
                case 9:
                  n = n.body;
                  break;
                default:
                  n = n.nodeName === "HTML" ? n.ownerDocument.body : n;
              }
              for (re = Nn(n.firstChild), Ee = i, Mt = !0, na = null, Cn = !0, u = AS(
                i,
                null,
                c,
                u
              ), i.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
            }
          else {
            if (Va(), c === h) {
              i = Nr(
                n,
                i,
                u
              );
              break t;
            }
            Se(n, i, c, u);
          }
          i = i.child;
        }
        return i;
      case 26:
        return Ji(n, i), n === null ? (u = iA(
          i.type,
          null,
          i.pendingProps,
          null
        )) ? i.memoizedState = u : Mt || (i.stateNode = $x(
          i.type,
          i.pendingProps,
          Ge.current,
          i
        )) : i.memoizedState = iA(
          i.type,
          n.memoizedProps,
          i.pendingProps,
          n.memoizedState
        ), null;
      case 27:
        return ji(i), n === null && Mt && (c = i.stateNode = eA(
          i.type,
          i.pendingProps,
          Ge.current
        ), Ee = i, Cn = !0, h = re, ba(i.type) ? (oy = h, re = Nn(c.firstChild)) : re = h), Se(
          n,
          i,
          i.pendingProps.children,
          u
        ), Ji(n, i), n === null && (i.flags |= 4194304), i.child;
      case 5:
        return n === null && Mt && ((h = c = re) && (c = mq(
          c,
          i.type,
          i.pendingProps,
          Cn
        ), c !== null ? (i.stateNode = c, Ee = i, re = Nn(c.firstChild), Cn = !1, h = !0) : h = !1), h || ra(i)), ji(i), h = i.type, v = i.pendingProps, b = n !== null ? n.memoizedProps : null, c = v.children, Jv(h, v) ? c = null : b !== null && Jv(h, b) && (i.flags |= 32), i.memoizedState !== null && (h = Ld(
          n,
          i,
          hP,
          null,
          null,
          u
        ), mu._currentValue = h), Ji(n, i), Se(n, i, c, u), i.child;
      case 6:
        return n === null && Mt && ((n = u = re) && (u = gq(
          u,
          i.pendingProps,
          Cn
        ), u !== null ? (i.stateNode = u, Ee = i, re = null, n = !0) : n = !1), n || ra(i)), null;
      case 13:
        return jO(n, i, u);
      case 4:
        return Qr(
          i,
          i.stateNode.containerInfo
        ), c = i.pendingProps, n === null ? i.child = ei(
          i,
          null,
          c,
          u
        ) : Se(n, i, c, u), i.child;
      case 11:
        return SO(
          n,
          i,
          i.type,
          i.pendingProps,
          u
        );
      case 7:
        return c = i.pendingProps, Ji(n, i), Se(n, i, c, u), i.child;
      case 8:
        return Se(
          n,
          i,
          i.pendingProps.children,
          u
        ), i.child;
      case 12:
        return Se(
          n,
          i,
          i.pendingProps.children,
          u
        ), i.child;
      case 10:
        return RO(n, i, u);
      case 9:
        return h = i.type._context, c = i.pendingProps.children, Qa(i), h = qe(h), c = c(h), i.flags |= 1, Se(n, i, c, u), i.child;
      case 14:
        return OO(
          n,
          i,
          i.type,
          i.pendingProps,
          u
        );
      case 15:
        return xO(
          n,
          i,
          i.type,
          i.pendingProps,
          u
        );
      case 19:
        return sv(n, i, u);
      case 31:
        return SP(n, i, u);
      case 22:
        return AO(
          n,
          i,
          u,
          i.pendingProps
        );
      case 24:
        return Qa(i), c = qe(ye), n === null ? (h = Cd(), h === null && (h = Jt, v = Ed(), h.pooledCache = v, v.refCount++, v !== null && (h.pooledCacheLanes |= u), h = v), i.memoizedState = { parent: c, cache: h }, Nd(i), aa(i, ye, h)) : ((n.lanes & u) !== 0 && (Dd(n, i), Pl(i, null, null, u), Rl()), h = n.memoizedState, v = i.memoizedState, h.parent !== c ? (h = { parent: c, cache: c }, i.memoizedState = h, i.lanes === 0 && (i.memoizedState = i.updateQueue.baseState = h), aa(i, ye, c)) : (c = v.cache, aa(i, ye, c), c !== h.cache && Td(
          i,
          [ye],
          u,
          !0
        ))), Se(
          n,
          i,
          i.pendingProps.children,
          u
        ), i.child;
      case 30:
        return i.stateNode === null && (i.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), c = i.pendingProps, c.name != null && c.name !== "auto" ? i.flags |= n === null ? 18882560 : 18874368 : Mt && Lc(i), n !== null && n.memoizedProps.name !== c.name ? i.flags |= 4194816 : Ji(n, i), Se(n, i, c.children, u), i.child;
      case 29:
        throw i.pendingProps;
    }
    throw Error(a(156, i.tag));
  }
  function Dr(n) {
    n.flags |= 4;
  }
  function dv(n, i, u, c, h) {
    var v;
    if ((v = (n.mode & 32) !== 0) && (v = u === null ? cA(i, c) : cA(i, c) && (c.src !== u.src || c.srcSet !== u.srcSet)), v) {
      if (n.flags |= 16777216, (h & 335544128) === h)
        if (n.stateNode.complete) n.flags |= 8192;
        else if (yx()) n.flags |= 8192;
        else
          throw ti = Vc, jd;
    } else n.flags &= -16777217;
  }
  function qO(n, i) {
    if (i.type !== "stylesheet" || (i.state.loading & 4) !== 0)
      n.flags &= -16777217;
    else if (n.flags |= 16777216, !fA(i))
      if (yx()) n.flags |= 8192;
      else
        throw ti = Vc, jd;
  }
  function df(n, i) {
    i !== null && (n.flags |= 4), n.flags & 16384 && (i = n.tag !== 22 ? c_() : 536870912, n.lanes |= i, au |= i);
  }
  function Ll(n, i) {
    if (!Mt)
      switch (n.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = n.tail, c = null; u !== null; )
            u.alternate !== null && (c = u), u = u.sibling;
          c === null ? i || n.tail === null ? n.tail = null : n.tail.sibling = null : c.sibling = null;
          break;
        default:
          for (i = n.tail, u = null; i !== null; )
            i.alternate !== null && (u = i), i = i.sibling;
          u === null ? n.tail = null : u.sibling = null;
      }
  }
  function ae(n) {
    var i = n.alternate !== null && n.alternate.child === n.child, u = 0, c = 0;
    if (i)
      for (var h = n.child; h !== null; )
        u |= h.lanes | h.childLanes, c |= h.subtreeFlags & 1206910976, c |= h.flags & 1206910976, h.return = n, h = h.sibling;
    else
      for (h = n.child; h !== null; )
        u |= h.lanes | h.childLanes, c |= h.subtreeFlags, c |= h.flags, h.return = n, h = h.sibling;
    return n.subtreeFlags |= c, n.childLanes = u, i;
  }
  function AP(n, i, u) {
    var c = i.pendingProps;
    switch (Od(i), i.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ae(i), null;
      case 1:
        return ae(i), null;
      case 3:
        return u = i.stateNode, c = null, n !== null && (c = n.memoizedState.cache), i.memoizedState.cache !== c && (i.flags |= 2048), Mr(ye), br(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (n === null || n.child === null) && (Xi(i) ? Dr(i) : n === null || n.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, Ad())), ae(i), null;
      case 26:
        var h = i.type, v = i.memoizedState;
        return n === null ? (Dr(i), v !== null ? (ae(i), qO(i, v)) : (ae(i), dv(
          i,
          h,
          null,
          c,
          u
        ))) : v ? v !== n.memoizedState ? (Dr(i), ae(i), qO(i, v)) : (ae(i), i.flags &= -16777217) : (n = n.memoizedProps, n !== c && Dr(i), ae(i), dv(
          i,
          h,
          n,
          c,
          u
        )), null;
      case 27:
        if (mc(i), u = Ge.current, h = i.type, n !== null && i.stateNode != null)
          n.memoizedProps !== c && Dr(i);
        else {
          if (!c) {
            if (i.stateNode === null)
              throw Error(a(166));
            return ae(i), i.subtreeFlags &= -33554433, null;
          }
          n = Re.current, Xi(i) ? dS(i) : (n = eA(h, c, u), i.stateNode = n, Dr(i));
        }
        return ae(i), i.subtreeFlags &= -33554433, null;
      case 5:
        if (mc(i), h = i.type, n !== null && i.stateNode != null)
          n.memoizedProps !== c && Dr(i);
        else {
          if (!c) {
            if (i.stateNode === null)
              throw Error(a(166));
            return ae(i), i.subtreeFlags &= -33554433, null;
          }
          if (v = Re.current, Xi(i))
            dS(i);
          else {
            var b = Fl(
              Ge.current
            );
            switch (v) {
              case 1:
                v = b.createElementNS(
                  "http://www.w3.org/2000/svg",
                  h
                );
                break;
              case 2:
                v = b.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  h
                );
                break;
              default:
                switch (h) {
                  case "svg":
                    v = b.createElementNS(
                      "http://www.w3.org/2000/svg",
                      h
                    );
                    break;
                  case "math":
                    v = b.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      h
                    );
                    break;
                  case "script":
                    v = b.createElement("div"), v.innerHTML = "<script><\/script>", v = v.removeChild(
                      v.firstChild
                    );
                    break;
                  case "select":
                    v = typeof c.is == "string" ? b.createElement("select", {
                      is: c.is
                    }) : b.createElement("select"), c.multiple ? v.multiple = !0 : c.size && (v.size = c.size);
                    break;
                  default:
                    v = typeof c.is == "string" ? b.createElement(h, { is: c.is }) : b.createElement(h);
                }
            }
            v[Pe] = i, v[tn] = c;
            t: for (b = i.child; b !== null; ) {
              if (b.tag === 5 || b.tag === 6)
                v.appendChild(b.stateNode);
              else if (b.tag !== 4 && b.tag !== 27 && b.child !== null) {
                b.child.return = b, b = b.child;
                continue;
              }
              if (b === i) break t;
              for (; b.sibling === null; ) {
                if (b.return === null || b.return === i)
                  break t;
                b = b.return;
              }
              b.sibling.return = b.return, b = b.sibling;
            }
            i.stateNode = v;
            t: switch (Ue(v, h, c), h) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                c = !!c.autoFocus;
                break t;
              case "img":
                c = !0;
                break t;
              default:
                c = !1;
            }
            c && Dr(i);
          }
        }
        return ae(i), i.subtreeFlags &= -33554433, dv(
          i,
          i.type,
          n === null ? null : n.memoizedProps,
          i.pendingProps,
          u
        ), null;
      case 6:
        if (n && i.stateNode != null)
          n.memoizedProps !== c && Dr(i);
        else {
          if (typeof c != "string" && i.stateNode === null)
            throw Error(a(166));
          if (n = Ge.current, Xi(i)) {
            if (n = i.stateNode, u = i.memoizedProps, c = null, h = Ee, h !== null)
              switch (h.tag) {
                case 27:
                case 5:
                  c = h.memoizedProps;
              }
            n[Pe] = i, n = !!(n.nodeValue === u || c !== null && c.suppressHydrationWarning === !0 || Px(n.nodeValue, u)), n || ra(i, !0);
          } else
            n = Fl(n).createTextNode(
              c
            ), n[Pe] = i, i.stateNode = n;
        }
        return ae(i), null;
      case 31:
        if (u = i.memoizedState, n === null || n.memoizedState !== null) {
          if (c = Xi(i), u !== null) {
            if (n === null) {
              if (!c) throw Error(a(318));
              if (n = i.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(a(557));
              n[Pe] = i;
            } else
              Va(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            ae(i), n = !1;
          } else
            u = Ad(), n !== null && n.memoizedState !== null && (n.memoizedState.hydrationErrors = u), n = !0;
          if (!n)
            return i.flags & 256 ? (dn(i), i) : (dn(i), null);
          if ((i.flags & 128) !== 0)
            throw Error(a(558));
        }
        return ae(i), null;
      case 13:
        if (c = i.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (h = Xi(i), c !== null && c.dehydrated !== null) {
            if (n === null) {
              if (!h) throw Error(a(318));
              if (h = i.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(a(317));
              h[Pe] = i;
            } else
              Va(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            ae(i), h = !1;
          } else
            h = Ad(), n !== null && n.memoizedState !== null && (n.memoizedState.hydrationErrors = h), h = !0;
          if (!h)
            return i.flags & 256 ? (dn(i), i) : (dn(i), null);
        }
        return dn(i), (i.flags & 128) !== 0 ? (i.lanes = u, i) : (u = c !== null, n = n !== null && n.memoizedState !== null, u && (c = i.child, h = null, c.alternate !== null && c.alternate.memoizedState !== null && c.alternate.memoizedState.cachePool !== null && (h = c.alternate.memoizedState.cachePool.pool), v = null, c.memoizedState !== null && c.memoizedState.cachePool !== null && (v = c.memoizedState.cachePool.pool), v !== h && (c.flags |= 2048)), u !== n && u && (i.child.flags |= 8192), df(i, i.updateQueue), ae(i), null);
      case 4:
        return br(), n === null && Kv(i.stateNode.containerInfo), i.flags |= 67108864, ae(i), null;
      case 10:
        return Mr(i.type), ae(i), null;
      case 19:
        if ($d(i), c = i.memoizedState, c === null) return ae(i), null;
        if (h = (i.flags & 128) !== 0, v = c.rendering, v === null)
          if (h) Ll(c, !1);
          else {
            if (he !== 0 || n !== null && (n.flags & 128) !== 0)
              for (n = i.child; n !== null; ) {
                if (v = Fc(n), v !== null) {
                  for (i.flags |= 128, Ll(c, !1), n = v.updateQueue, i.updateQueue = n, df(i, n), i.subtreeFlags = 0, n = u, u = i.child; u !== null; )
                    oS(u, n), u = u.sibling;
                  return ql(
                    i,
                    Be.current & 1 | 2
                  ), Mt && Tr(i, c.treeForkCount), i.child;
                }
                n = n.sibling;
              }
            c.tail !== null && on() > wf && (i.flags |= 128, h = !0, Ll(c, !1), i.lanes = 4194304);
          }
        else {
          if (!h)
            if (n = Fc(v), n !== null) {
              if (i.flags |= 128, h = !0, n = n.updateQueue, i.updateQueue = n, df(i, n), Ll(c, !0), c.tail === null && c.tailMode !== "collapsed" && c.tailMode !== "visible" && !v.alternate && !Mt)
                return ae(i), null;
            } else
              2 * on() - c.renderingStartTime > wf && u !== 536870912 && (i.flags |= 128, h = !0, Ll(c, !1), i.lanes = 4194304);
          c.isBackwards ? (v.sibling = i.child, i.child = v) : (n = c.last, n !== null ? n.sibling = v : i.child = v, c.last = v);
        }
        if (c.tail !== null) {
          n = c.tail;
          t: {
            for (u = n; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break t;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return c.rendering = n, c.tail = n.sibling, c.renderingStartTime = on(), n.sibling = null, v = Be.current, v = h ? v & 1 | 2 : v & 1, c.tailMode === "visible" || c.tailMode === "collapsed" || !u || Mt ? ql(i, v) : (u = v, zt(ze, i), zt(Be, u), ke === null && (ke = i)), Mt && Tr(i, c.treeForkCount), n;
        }
        return ae(i), null;
      case 22:
      case 23:
        return dn(i), zd(), c = i.memoizedState !== null, n !== null ? n.memoizedState !== null !== c && (i.flags |= 8192) : c && (i.flags |= 8192), c ? (u & 536870912) !== 0 && (i.flags & 128) === 0 && (ae(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : ae(i), u = i.updateQueue, u !== null && df(i, u.retryQueue), u = null, n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), c = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (c = i.memoizedState.cachePool.pool), c !== u && (i.flags |= 2048), n !== null && Lt(Wa), null;
      case 24:
        return u = null, n !== null && (u = n.memoizedState.cache), i.memoizedState.cache !== u && (i.flags |= 2048), Mr(ye), ae(i), null;
      case 25:
        return null;
      case 30:
        return i.flags |= 33554432, ae(i), null;
    }
    throw Error(a(156, i.tag));
  }
  function wP(n, i) {
    switch (Od(i), i.tag) {
      case 1:
        return n = i.flags, n & 65536 ? (i.flags = n & -65537 | 128, i) : null;
      case 3:
        return Mr(ye), br(), n = i.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (i.flags = n & -65537 | 128, i) : null;
      case 26:
      case 27:
      case 5:
        return mc(i), null;
      case 31:
        if (i.memoizedState !== null) {
          if (dn(i), i.alternate === null)
            throw Error(a(340));
          Va();
        }
        return n = i.flags, n & 65536 ? (i.flags = n & -65537 | 128, i) : null;
      case 13:
        if (dn(i), n = i.memoizedState, n !== null && n.dehydrated !== null) {
          if (i.alternate === null)
            throw Error(a(340));
          Va();
        }
        return n = i.flags, n & 65536 ? (i.flags = n & -65537 | 128, i) : null;
      case 19:
        return $d(i), n = i.flags, n & 65536 ? (i.flags = n & -65537 | 128, n = i.memoizedState, n !== null && (n.rendering = null, n.tail = null), i.flags |= 4, i) : null;
      case 4:
        return br(), null;
      case 10:
        return Mr(i.type), null;
      case 22:
      case 23:
        return dn(i), zd(), n !== null && Lt(Wa), n = i.flags, n & 65536 ? (i.flags = n & -65537 | 128, i) : null;
      case 24:
        return Mr(ye), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function zO(n, i) {
    switch (Od(i), i.tag) {
      case 3:
        Mr(ye), br();
        break;
      case 26:
      case 27:
      case 5:
        mc(i);
        break;
      case 4:
        br();
        break;
      case 31:
        i.memoizedState !== null && dn(i);
        break;
      case 13:
        dn(i);
        break;
      case 19:
        $d(i);
        break;
      case 10:
        Mr(i.type);
        break;
      case 22:
      case 23:
        dn(i), zd(), n !== null && Lt(Wa);
        break;
      case 24:
        Mr(ye);
    }
  }
  function Il(n, i) {
    try {
      var u = i.updateQueue, c = u !== null ? u.lastEffect : null;
      if (c !== null) {
        var h = c.next;
        u = h;
        do {
          if ((u.tag & n) === n) {
            c = void 0;
            var v = u.create, b = u.inst;
            c = v(), b.destroy = c;
          }
          u = u.next;
        } while (u !== h);
      }
    } catch (M) {
      Zt(i, i.return, M);
    }
  }
  function ha(n, i, u) {
    try {
      var c = i.updateQueue, h = c !== null ? c.lastEffect : null;
      if (h !== null) {
        var v = h.next;
        c = v;
        do {
          if ((c.tag & n) === n) {
            var b = c.inst, M = b.destroy;
            if (M !== void 0) {
              b.destroy = void 0, h = i;
              var R = u, G = M;
              try {
                G();
              } catch (X) {
                Zt(
                  h,
                  R,
                  X
                );
              }
            }
          }
          c = c.next;
        } while (c !== v);
      }
    } catch (X) {
      Zt(i, i.return, X);
    }
  }
  function BO(n) {
    var i = n.updateQueue;
    if (i !== null) {
      var u = n.stateNode;
      try {
        TS(i, u);
      } catch (c) {
        Zt(n, n.return, c);
      }
    }
  }
  function $O(n, i, u) {
    u.props = ri(
      n.type,
      n.memoizedProps
    ), u.state = n.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (c) {
      Zt(n, i, c);
    }
  }
  function rr(n, i) {
    try {
      var u = n.ref;
      if (u !== null) {
        switch (n.tag) {
          case 26:
          case 27:
          case 5:
            var c = n.stateNode;
            break;
          case 30:
            var h = n.stateNode, v = xr(n.memoizedProps, h);
            (h.ref === null || h.ref.name !== v) && (h.ref = Yx(v)), c = h.ref;
            break;
          case 7:
            if (n.stateNode === null) {
              var b = new gn(n);
              p(
                n.child,
                !1,
                yq,
                b,
                void 0,
                void 0
              ), n.stateNode = b;
            }
            c = n.stateNode;
            break;
          default:
            c = n.stateNode;
        }
        typeof u == "function" ? n.refCleanup = u(c) : u.current = c;
      }
    } catch (M) {
      Zt(n, i, M);
    }
  }
  function $e(n, i) {
    var u = n.ref, c = n.refCleanup;
    if (u !== null)
      if (typeof c == "function")
        try {
          c();
        } catch (h) {
          Zt(n, i, h);
        } finally {
          n.refCleanup = null, n = n.alternate, n != null && (n.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (h) {
          Zt(n, i, h);
        }
      else u.current = null;
  }
  function vf(n, i) {
    if ((n.tag === 5 || n.tag === 27 || n.tag === 6) && n.alternate === null && i !== null)
      for (var u = 0; u < i.length; u++)
        Fx(
          n.stateNode,
          i[u]
        );
  }
  function UO(n) {
    for (var i = n.return; i !== null && (yv(i) && Fx(n.stateNode, i.stateNode), !vv(i)); )
      i = i.return;
  }
  function Hl(n) {
    for (var i = n.return; i !== null && (yv(i) && pq(n.stateNode, i.stateNode), !vv(i)); )
      i = i.return;
  }
  function vv(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 27;
  }
  function yv(n) {
    return n && n.tag === 7 && n.stateNode !== null;
  }
  function pv(n) {
    var i = n.type, u = n.memoizedProps, c = n.stateNode;
    try {
      t: switch (i) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && c.focus();
          break t;
        case "img":
          u.src ? c.src = u.src : u.srcSet && (c.srcset = u.srcSet);
      }
    } catch (h) {
      Zt(n, n.return, h);
    }
  }
  function mv(n, i, u) {
    try {
      var c = n.stateNode;
      FP(c, n.type, u, i), c[tn] = i;
    } catch (h) {
      Zt(n, n.return, h);
    }
  }
  function LO(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 26 || n.tag === 27 && ba(n.type) || n.tag === 4;
  }
  function gv(n) {
    t: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || LO(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.tag === 27 && ba(n.type) || n.flags & 2 || n.child === null || n.tag === 4) continue t;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function bv(n, i, u, c) {
    var h = n.tag;
    if (h === 5 || h === 6)
      h = n.stateNode, i ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(h, i) : (i = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, i.appendChild(h), u = u._reactRootContainer, u != null || i.onclick !== null || (i.onclick = tr)), vf(n, c), It = !0;
    else if (h !== 4 && (h === 27 && (vf(n, c), c = null, ba(n.type) && (u = n.stateNode, i = null)), n = n.child, n !== null))
      for (bv(
        n,
        i,
        u,
        c
      ), n = n.sibling; n !== null; )
        bv(
          n,
          i,
          u,
          c
        ), n = n.sibling;
  }
  function yf(n, i, u, c) {
    var h = n.tag;
    if (h === 5 || h === 6)
      h = n.stateNode, i ? u.insertBefore(h, i) : u.appendChild(h), vf(n, c), It = !0;
    else if (h !== 4 && (h === 27 && (vf(n, c), c = null, ba(n.type) && (u = n.stateNode)), n = n.child, n !== null))
      for (yf(
        n,
        i,
        u,
        c
      ), n = n.sibling; n !== null; )
        yf(
          n,
          i,
          u,
          c
        ), n = n.sibling;
  }
  function IO(n) {
    var i = n.stateNode, u = n.memoizedProps;
    try {
      for (var c = n.type, h = i.attributes; h.length; )
        i.removeAttributeNode(h[0]);
      Ue(i, c, u), i[Pe] = n, i[tn] = u;
    } catch (v) {
      Zt(n, n.return, v);
    }
  }
  var pf = !1, vn = null;
  function HO(n) {
    (n.tag === 30 || (n.subtreeFlags & 33554432) !== 0) && (pf = !0);
  }
  var ar = null;
  function GO() {
    var n = ar;
    return ar = null, n;
  }
  var nn = 0;
  function tu(n, i, u, c, h) {
    return nn = 0, kO(
      n.child,
      i,
      u,
      c,
      h
    );
  }
  function kO(n, i, u, c, h) {
    for (var v = !1; n !== null; ) {
      if (n.tag === 5) {
        var b = n.stateNode;
        if (c !== null) {
          var M = ny(b);
          c.push(M), M.view && (v = !0);
        } else
          v || ny(b).view && (v = !0);
        pf = !0, Gx(
          b,
          nn === 0 ? i : i + "_" + nn,
          u
        ), nn++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && h || kO(
        n.child,
        i,
        u,
        c,
        h
      ) && (v = !0));
      n = n.sibling;
    }
    return v;
  }
  function ir(n, i) {
    for (; n !== null; )
      n.tag === 5 ? kx(n.stateNode, n.memoizedProps) : (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && i || ir(
        n.child,
        i
      )), n = n.sibling;
  }
  function mf(n) {
    if ((n.subtreeFlags & 18874368) !== 0)
      for (n = n.child; n !== null; ) {
        if ((n.tag !== 22 || n.memoizedState === null) && (mf(n), n.tag === 30 && (n.flags & 18874368) !== 0 && n.stateNode.paired)) {
          var i = n.memoizedProps;
          if (i.name == null || i.name === "auto")
            throw Error(a(544));
          var u = i.name;
          i = Ar(i.default, i.share), i !== "none" && (tu(
            n,
            u,
            i,
            null,
            !1
          ) || ir(n.child, !1));
        }
        n = n.sibling;
      }
  }
  function _v(n, i) {
    if (n.tag === 30) {
      var u = n.stateNode, c = n.memoizedProps, h = xr(c, u), v = Ar(
        c.default,
        u.paired ? c.share : c.enter
      );
      v !== "none" ? tu(n, h, v, null, !1) ? (mf(n), u.paired || i || ou(n, c.onEnter)) : ir(n.child, !1) : mf(n);
    } else if ((n.subtreeFlags & 33554432) !== 0)
      for (n = n.child; n !== null; )
        _v(n, i), n = n.sibling;
    else mf(n);
  }
  function Sv(n) {
    if (vn !== null && vn.size !== 0) {
      var i = vn;
      if ((n.subtreeFlags & 18874368) !== 0)
        for (n = n.child; n !== null; ) {
          if (n.tag !== 22 || n.memoizedState === null) {
            if (n.tag === 30 && (n.flags & 18874368) !== 0) {
              var u = n.memoizedProps, c = u.name;
              if (c != null && c !== "auto") {
                var h = i.get(c);
                if (h !== void 0) {
                  var v = Ar(
                    u.default,
                    u.share
                  );
                  if (v !== "none" && (tu(
                    n,
                    c,
                    v,
                    null,
                    !1
                  ) ? (v = n.stateNode, h.paired = v, v.paired = h, ou(n, u.onShare)) : ir(n.child, !1)), i.delete(c), i.size === 0) break;
                }
              }
            }
            Sv(n);
          }
          n = n.sibling;
        }
    }
  }
  function Ov(n) {
    if (n.tag === 30) {
      var i = n.memoizedProps, u = xr(i, n.stateNode), c = vn !== null ? vn.get(u) : void 0, h = Ar(
        i.default,
        c !== void 0 ? i.share : i.exit
      );
      h !== "none" && (tu(n, u, h, null, !1) ? c !== void 0 ? (h = n.stateNode, c.paired = h, h.paired = c, vn.delete(u), ou(n, i.onShare)) : ou(n, i.onExit) : ir(n.child, !1)), vn !== null && Sv(n);
    } else if ((n.subtreeFlags & 33554432) !== 0)
      for (n = n.child; n !== null; )
        Ov(n), n = n.sibling;
    else
      vn !== null && Sv(n);
  }
  function YO(n) {
    for (n = n.child; n !== null; ) {
      if (n.tag === 30) {
        var i = n.memoizedProps, u = xr(i, n.stateNode);
        i = Ar(i.default, i.update), n.flags &= -5, i !== "none" && tu(
          n,
          u,
          i,
          n.memoizedState = [],
          !1
        );
      } else
        (n.subtreeFlags & 33554432) !== 0 && YO(n);
      n = n.sibling;
    }
  }
  function xv(n) {
    if ((n.subtreeFlags & 18874368) !== 0)
      for (n = n.child; n !== null; ) {
        if (n.tag !== 22 || n.memoizedState === null) {
          if (n.tag === 30 && (n.flags & 18874368) !== 0) {
            var i = n.stateNode;
            i.paired !== null && (i.paired = null, ir(n.child, !1));
          }
          xv(n);
        }
        n = n.sibling;
      }
  }
  function gf(n) {
    if (n.tag === 30)
      n.stateNode.paired = null, ir(n.child, !1), xv(n);
    else if ((n.subtreeFlags & 33554432) !== 0)
      for (n = n.child; n !== null; )
        gf(n), n = n.sibling;
    else xv(n);
  }
  function XO(n) {
    for (n = n.child; n !== null; )
      n.tag === 30 ? ir(n.child, !1) : (n.subtreeFlags & 33554432) !== 0 && XO(n), n = n.sibling;
  }
  function Av(n, i, u, c, h, v, b) {
    for (var M = !1; i !== null; ) {
      if (i.tag === 5) {
        var R = i.stateNode;
        if (v !== null && nn < v.length) {
          var G = v[nn], X = ny(R);
          (G.view || X.view) && (M = !0);
          var nt;
          if (nt = (n.flags & 4) === 0)
            if (X.clip) nt = !0;
            else {
              nt = G.rect;
              var U = X.rect;
              nt = nt.y !== U.y || nt.x !== U.x || nt.height !== U.height || nt.width !== U.width;
            }
          nt && (n.flags |= 4), X.abs ? X = !G.abs : (G = G.rect, X = X.rect, X = G.height !== X.height || G.width !== X.width), X && (n.flags |= 32);
        } else n.flags |= 32;
        (n.flags & 4) !== 0 && Gx(
          R,
          nn === 0 ? u : u + "_" + nn,
          h
        ), M && (n.flags & 4) !== 0 || (ar === null && (ar = []), ar.push(
          R,
          nn === 0 ? c : c + "_" + nn,
          i.memoizedProps
        )), nn++;
      } else (i.tag !== 22 || i.memoizedState === null) && (i.tag === 30 && b ? n.flags |= i.flags & 32 : Av(
        n,
        i.child,
        u,
        c,
        h,
        v,
        b
      ) && (M = !0));
      i = i.sibling;
    }
    return M;
  }
  function VO(n, i) {
    for (n = n.child; n !== null; ) {
      if (n.tag === 30) {
        var u = n.memoizedProps, c = n.stateNode, h = xr(u, c), v = Ar(u.default, u.update), b;
        b = n.memoizedState, n.memoizedState = null, c = n;
        var M = n.child;
        nn = 0, h = Av(
          c,
          M,
          h,
          h,
          v,
          b,
          !1
        ), (n.flags & 4) !== 0 && h && ou(n, u.onUpdate);
      } else
        (n.subtreeFlags & 33554432) !== 0 && VO(n);
      n = n.sibling;
    }
  }
  var Me = !1, Yt = !1, ur = !1, wv = !1, KO = typeof WeakSet == "function" ? WeakSet : Set, Ce = null, lr = !1, Gl = !1, bf = !1, Tv = !1;
  function TP(n, i, u) {
    if (n = n.containerInfo, Fv = gu, n = W_(n), hd(n)) {
      if ("selectionStart" in n)
        var c = {
          start: n.selectionStart,
          end: n.selectionEnd
        };
      else
        t: {
          c = (c = n.ownerDocument) && c.defaultView || window;
          var h = c.getSelection && c.getSelection();
          if (h && h.rangeCount !== 0) {
            c = h.anchorNode;
            var v = h.anchorOffset, b = h.focusNode;
            h = h.focusOffset;
            try {
              c.nodeType, b.nodeType;
            } catch {
              c = null;
              break t;
            }
            var M = 0, R = -1, G = -1, X = 0, nt = 0, U = n, Y = null;
            e: for (; ; ) {
              for (var ft; U !== c || v !== 0 && U.nodeType !== 3 || (R = M + v), U !== b || h !== 0 && U.nodeType !== 3 || (G = M + h), U.nodeType === 3 && (M += U.nodeValue.length), (ft = U.firstChild) !== null; )
                Y = U, U = ft;
              for (; ; ) {
                if (U === n) break e;
                if (Y === c && ++X === v && (R = M), Y === b && ++nt === h && (G = M), (ft = U.nextSibling) !== null) break;
                U = Y, Y = U.parentNode;
              }
              U = ft;
            }
            c = R === -1 || G === -1 ? null : { start: R, end: G };
          } else c = null;
        }
      c = c || { start: 0, end: 0 };
    } else c = null;
    for (Wv = { focusedElem: n, selectionRange: c }, gu = !1, u = (u & 335544064) === u, Ce = i, i = u ? 9270 : 1024; Ce !== null; ) {
      if (n = Ce, u && (c = n.deletions, c !== null))
        for (v = 0; v < c.length; v++)
          u && Ov(c[v]);
      if (n.alternate === null && (n.flags & 2) !== 0)
        u && HO(n), _f(u);
      else {
        if (n.tag === 22) {
          if (c = n.alternate, n.memoizedState !== null) {
            c !== null && c.memoizedState === null && u && Ov(c), _f(u);
            continue;
          } else if (c !== null && c.memoizedState !== null) {
            u && HO(n), _f(u);
            continue;
          }
        }
        c = n.child, (n.subtreeFlags & i) !== 0 && c !== null ? (c.return = n, Ce = c) : (u && YO(n), _f(u));
      }
    }
    vn = null;
  }
  function _f(n) {
    for (; Ce !== null; ) {
      var i = Ce, u = n, c = i.alternate, h = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((h & 1024) !== 0 && c !== null) {
            u = void 0, h = c.memoizedProps, c = c.memoizedState;
            var v = i.stateNode;
            try {
              var b = ri(
                i.type,
                h
              );
              u = v.getSnapshotBeforeUpdate(
                b,
                c
              ), v.__reactInternalSnapshotBeforeUpdate = u;
            } catch (M) {
              Zt(i, i.return, M);
            }
          }
          break;
        case 3:
          if ((h & 1024) !== 0) {
            if (c = i.stateNode.containerInfo, u = c.nodeType, u === 9)
              iy(c);
            else if (u === 1)
              switch (c.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  iy(c);
                  break;
                default:
                  c.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          u && c !== null && (u = xr(
            c.memoizedProps,
            c.stateNode
          ), h = i.memoizedProps, h = Ar(h.default, h.update), h !== "none" && tu(
            c,
            u,
            h,
            c.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((h & 1024) !== 0) throw Error(a(163));
      }
      if (c = i.sibling, c !== null) {
        c.return = i.return, Ce = c;
        break;
      }
      Ce = i.return;
    }
  }
  function ZO(n, i, u) {
    var c = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        or(n, u), c & 4 && Il(5, u);
        break;
      case 1:
        if (or(n, u), c & 4)
          if (n = u.stateNode, i === null)
            try {
              n.componentDidMount();
            } catch (b) {
              Zt(u, u.return, b);
            }
          else {
            var h = ri(
              u.type,
              i.memoizedProps
            );
            i = i.memoizedState;
            try {
              n.componentDidUpdate(
                h,
                i,
                n.__reactInternalSnapshotBeforeUpdate
              );
            } catch (b) {
              Zt(
                u,
                u.return,
                b
              );
            }
          }
        c & 64 && BO(u), c & 512 && rr(u, u.return);
        break;
      case 3:
        if (or(n, u), c & 64 && (n = u.updateQueue, n !== null)) {
          if (i = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                i = u.child.stateNode;
                break;
              case 1:
                i = u.child.stateNode;
            }
          try {
            TS(n, i);
          } catch (b) {
            Zt(u, u.return, b);
          }
        }
        break;
      case 27:
        i === null && c & 4 && IO(u);
      case 26:
      case 5:
        or(n, u), i === null && c & 4 && pv(u), c & 512 && rr(u, u.return);
        break;
      case 12:
        or(n, u);
        break;
      case 31:
        or(n, u), c & 4 && JO(n, u);
        break;
      case 13:
        or(n, u), c & 4 && tx(n, u), c & 64 && (n = u.memoizedState, n !== null && (n = n.dehydrated, n !== null && (u = $P.bind(
          null,
          u
        ), bq(n, u))));
        break;
      case 22:
        if (c = u.memoizedState !== null || Me, !c) {
          var v = i !== null && i.memoizedState !== null || Yt;
          i = Me, h = Yt, Me = c, (Yt = v) && !h ? (c = 2, (u.subtreeFlags & 8772) !== 0 && (c |= 1), kn(
            n,
            u,
            c
          )) : or(n, u), Me = i, Yt = h;
        }
        break;
      case 30:
        or(n, u), c & 512 && rr(u, u.return);
        break;
      case 7:
        c & 512 && rr(u, u.return);
      default:
        or(n, u);
    }
  }
  function Ev(n, i) {
    for (n = n.child; n !== null; )
      QO(n, i), n = n.sibling;
  }
  function QO(n, i) {
    switch (n.tag) {
      case 5:
      case 26:
        try {
          var u = n.stateNode;
          if (i) {
            var c = u.style;
            typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none";
          } else {
            var h = n.stateNode, v = n.memoizedProps.style, b = v != null && v.hasOwnProperty("display") ? v.display : null;
            h.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim();
          }
        } catch (R) {
          Zt(n, n.return, R);
        }
        Mv(n, i);
        break;
      case 6:
        try {
          n.stateNode.nodeValue = i ? "" : n.memoizedProps, It = !0;
        } catch (R) {
          Zt(n, n.return, R);
        }
        break;
      case 18:
        try {
          var M = n.stateNode;
          i ? Hx(M, !0) : Hx(n.stateNode, !1);
        } catch (R) {
          Zt(n, n.return, R);
        }
        break;
      case 22:
      case 23:
        n.memoizedState === null && Ev(n, i);
        break;
      default:
        Ev(n, i);
    }
  }
  function Mv(n, i) {
    if (n.subtreeFlags & 67108864)
      for (n = n.child; n !== null; ) {
        t: {
          var u = n, c = i;
          switch (u.tag) {
            case 4:
              QO(u, c);
              break t;
            case 22:
              u.memoizedState === null && Mv(u, c);
              break t;
            default:
              Mv(u, c);
          }
        }
        n = n.sibling;
      }
  }
  function FO(n) {
    var i = n.alternate;
    i !== null && (n.alternate = null, FO(i)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (i = n.stateNode, i !== null && Ac(i)), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  var le = null, rn = !1;
  function Hn(n, i, u) {
    for (u = u.child; u !== null; )
      WO(n, i, u), u = u.sibling;
  }
  function WO(n, i, u) {
    if (cn && typeof cn.onCommitFiberUnmount == "function")
      try {
        cn.onCommitFiberUnmount(hl, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        Yt || $e(u, i), Hn(
          n,
          i,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !Yt && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        Yt || $e(u, i), Hl(u);
        var c = le, h = rn;
        ba(u.type) && (le = u.stateNode, rn = !1), Hn(
          n,
          i,
          u
        ), nA(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), le = c, rn = h;
        break;
      case 5:
        Yt || $e(u, i), Hl(u);
      case 6:
        if (u.tag === 6 && Hl(u), c = le, h = rn, le = null, Hn(
          n,
          i,
          u
        ), le = c, rn = h, le !== null)
          if (rn)
            try {
              (le.nodeType === 9 ? le.body : le.nodeName === "HTML" ? le.ownerDocument.body : le).removeChild(u.stateNode), It = !0;
            } catch (v) {
              Zt(
                u,
                i,
                v
              );
            }
          else
            try {
              le.removeChild(u.stateNode), It = !0;
            } catch (v) {
              Zt(
                u,
                i,
                v
              );
            }
        break;
      case 18:
        le !== null && (rn ? (n = le, Ix(
          n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
          u.stateNode
        ), bu(n)) : Ix(le, u.stateNode));
        break;
      case 4:
        c = le, h = rn, le = u.stateNode.containerInfo, rn = !0, Hn(
          n,
          i,
          u
        ), le = c, rn = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ha(2, u, i), Yt || ha(4, u, i), Hn(
          n,
          i,
          u
        );
        break;
      case 1:
        Yt || ($e(u, i), c = u.stateNode, typeof c.componentWillUnmount == "function" && $O(
          u,
          i,
          c
        )), Hn(
          n,
          i,
          u
        );
        break;
      case 21:
        Hn(
          n,
          i,
          u
        );
        break;
      case 22:
        Yt = (c = Yt) || u.memoizedState !== null, Hn(
          n,
          i,
          u
        ), Yt = c;
        break;
      case 30:
        $e(u, i), Hn(
          n,
          i,
          u
        );
        break;
      case 7:
        Yt || $e(u, i), Hn(
          n,
          i,
          u
        );
        break;
      default:
        Hn(
          n,
          i,
          u
        );
    }
  }
  function JO(n, i) {
    if (i.memoizedState === null && (n = i.alternate, n !== null && (n = n.memoizedState, n !== null))) {
      n = n.dehydrated;
      try {
        bu(n);
      } catch (u) {
        Zt(i, i.return, u);
      }
    }
  }
  function tx(n, i) {
    if (i.memoizedState === null && (n = i.alternate, n !== null && (n = n.memoizedState, n !== null && (n = n.dehydrated, n !== null))))
      try {
        bu(n);
      } catch (u) {
        Zt(i, i.return, u);
      }
  }
  function EP(n) {
    switch (n.tag) {
      case 31:
      case 13:
      case 19:
        var i = n.stateNode;
        return i === null && (i = n.stateNode = new KO()), i;
      case 22:
        return n = n.stateNode, i = n._retryCache, i === null && (i = n._retryCache = new KO()), i;
      default:
        throw Error(a(435, n.tag));
    }
  }
  function Sf(n, i) {
    var u = EP(n);
    i.forEach(function(c) {
      if (!u.has(c)) {
        u.add(c);
        var h = UP.bind(null, n, c);
        c.then(h, h);
      }
    });
  }
  function Fe(n, i, u) {
    var c = i.deletions;
    if (c !== null)
      for (var h = 0; h < c.length; h++) {
        var v = c[h], b = n, M = i, R = M;
        t: for (; R !== null; ) {
          switch (R.tag) {
            case 27:
              if (ba(R.type)) {
                le = R.stateNode, rn = !1;
                break t;
              }
              break;
            case 5:
              le = R.stateNode, rn = !1;
              break t;
            case 3:
            case 4:
              le = R.stateNode.containerInfo, rn = !0;
              break t;
          }
          R = R.return;
        }
        if (le === null) throw Error(a(160));
        WO(b, M, v), le = null, rn = !1, b = v.alternate, b !== null && (b.return = null), v.return = null;
      }
    if (i.subtreeFlags & 13886)
      for (i = i.child; i !== null; )
        ex(i, n, u), i = i.sibling;
  }
  var Gn = null;
  function ex(n, i, u) {
    var c = n.alternate, h = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (h & 4 && (c = n.updateQueue, c = c !== null ? c.events : null, c !== null))
          for (var v = 0; v < c.length; v++) {
            var b = c[v];
            b.ref.impl = b.nextImpl;
          }
        Fe(i, n, u), We(n), h & 4 && (ha(3, n, n.return), Il(3, n), ha(5, n, n.return));
        break;
      case 1:
        Fe(i, n, u), We(n), h & 512 && (Yt || c === null || $e(c, c.return)), h & 64 && Me && (n = n.updateQueue, n !== null && (i = n.callbacks, i !== null && (u = n.shared.hiddenCallbacks, n.shared.hiddenCallbacks = u === null ? i : u.concat(i))));
        break;
      case 26:
        if (v = Gn, Fe(i, n, u), We(n), h & 512 && (Yt || c === null || $e(c, c.return)), h & 4)
          if (h = c !== null ? c.memoizedState : null, u = n.memoizedState, c === null)
            if (u === null)
              if (n.stateNode === null)
                if (Me)
                  n.stateNode = $x(
                    n.type,
                    n.memoizedProps,
                    i.containerInfo,
                    n
                  );
                else {
                  t: {
                    i = n.type, u = n.memoizedProps, h = v.ownerDocument || v;
                    e: switch (i) {
                      case "title":
                        c = h.getElementsByTagName("title")[0], (!c || c[yl] || c[Pe] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = h.createElement(i), h.head.insertBefore(
                          c,
                          h.querySelector("head > title")
                        )), Ue(c, i, u), c[Pe] = n, Te(c), i = c;
                        break t;
                      case "link":
                        if (v = oA(
                          "link",
                          "href",
                          h
                        ).get(i + (u.href || ""))) {
                          for (b = 0; b < v.length; b++)
                            if (c = v[b], c.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && c.getAttribute("rel") === (u.rel == null ? null : u.rel) && c.getAttribute("title") === (u.title == null ? null : u.title) && c.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              v.splice(b, 1);
                              break e;
                            }
                        }
                        c = h.createElement(i), Ue(c, i, u), h.head.appendChild(c);
                        break;
                      case "meta":
                        if (v = oA(
                          "meta",
                          "content",
                          h
                        ).get(i + (u.content || ""))) {
                          for (b = 0; b < v.length; b++)
                            if (c = v[b], c.getAttribute("content") === (u.content == null ? null : "" + u.content) && c.getAttribute("name") === (u.name == null ? null : u.name) && c.getAttribute("property") === (u.property == null ? null : u.property) && c.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && c.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              v.splice(b, 1);
                              break e;
                            }
                        }
                        c = h.createElement(i), Ue(c, i, u), h.head.appendChild(c);
                        break;
                      default:
                        throw Error(a(468, i));
                    }
                    c[Pe] = n, Te(c), i = c;
                  }
                  n.stateNode = i;
                }
              else
                Me || hy(v, n.type, n.stateNode);
            else
              n.stateNode = lA(
                v,
                u,
                n.memoizedProps
              );
          else
            h !== u ? (h === null ? (i = c.stateNode, i === null || Yt || i.parentNode.removeChild(i)) : h.count--, u === null ? Me || hy(v, n.type, n.stateNode) : lA(v, u, n.memoizedProps)) : u === null && n.stateNode !== null && mv(
              n,
              n.memoizedProps,
              c.memoizedProps
            );
        break;
      case 27:
        Fe(i, n, u), We(n), h & 512 && (Yt || c === null || $e(c, c.return)), c !== null && h & 4 && mv(
          n,
          n.memoizedProps,
          c.memoizedProps
        );
        break;
      case 5:
        if (v = ur, ur = !1, Fe(i, n, u), ur = v, We(n), h & 512 && (Yt || c === null || $e(c, c.return)), n.flags & 32) {
          i = n.stateNode;
          try {
            zi(i, ""), It = !0;
          } catch (X) {
            Zt(n, n.return, X);
          }
        }
        h & 4 && n.stateNode != null && (i = n.memoizedProps, mv(
          n,
          i,
          c !== null ? c.memoizedProps : i
        )), h & 1024 && (wv = !0);
        break;
      case 6:
        if (Fe(i, n, u), We(n), h & 4) {
          if (n.stateNode === null)
            throw Error(a(162));
          i = n.memoizedProps, u = n.stateNode;
          try {
            u.nodeValue = i, It = !0;
          } catch (X) {
            Zt(n, n.return, X);
          }
        }
        break;
      case 3:
        if (It = !1, zf = null, v = Gn, Gn = Wl(i.containerInfo), Fe(i, n, u), Gn = v, We(n), h & 4 && c !== null && c.memoizedState.isDehydrated)
          try {
            bu(i.containerInfo);
          } catch (X) {
            Zt(n, n.return, X);
          }
        wv && (wv = !1, nx(n)), It = !1;
        break;
      case 4:
        h = ur, ur = Me, c = O_(), v = Gn, Gn = Wl(
          n.stateNode.containerInfo
        ), Fe(i, n, u), We(n), Gn = v, It && Gl && (bf = !0), It = c, ur = h;
        break;
      case 12:
        Fe(i, n, u), We(n);
        break;
      case 31:
        Fe(i, n, u), We(n), h & 4 && (i = n.updateQueue, i !== null && (n.updateQueue = null, Sf(n, i)));
        break;
      case 13:
        Fe(i, n, u), We(n), n.child.flags & 8192 && n.memoizedState !== null != (c !== null && c.memoizedState !== null) && (Af = on()), h & 4 && (i = n.updateQueue, i !== null && (n.updateQueue = null, Sf(n, i)));
        break;
      case 22:
        v = n.memoizedState !== null, b = c !== null && c.memoizedState !== null;
        var M = Me, R = Yt, G = ur;
        Me = M || v, ur = G || v, Yt = R || b, Fe(i, n, u), Yt = R, ur = G, Me = M, We(n), h & 8192 && (i = n.stateNode, i._visibility = v ? i._visibility & -2 : i._visibility | 1, !v || c === null || b || Me || Yt || (i = b || Yt, u = Me, c = Yt, Me = v || Me, Yt = i, da(n, 2), Me = u, Yt = c), !v && ur || Ev(n, v)), h & 4 && (i = n.updateQueue, i !== null && (u = i.retryQueue, u !== null && (i.retryQueue = null, Sf(n, u))));
        break;
      case 19:
        Fe(i, n, u), We(n), h & 4 && (i = n.updateQueue, i !== null && (n.updateQueue = null, Sf(n, i)));
        break;
      case 30:
        h & 512 && (Yt || c === null || $e(c, c.return)), h = O_(), v = Gl, b = (u & 335544064) === u, M = n.memoizedProps, Gl = b && Ar(
          M.default,
          M.update
        ) !== "none", Fe(i, n, u), We(n), b && c !== null && It && (n.flags |= 4), Gl = v, It = h;
        break;
      case 21:
        break;
      case 7:
        h & 512 && (Yt || c === null || $e(c, c.return)), c && c.stateNode !== null && (c.stateNode._fragmentFiber = n);
      default:
        Fe(i, n, u), We(n);
    }
  }
  function We(n) {
    var i = n.flags;
    if (i & 2) {
      try {
        for (var u, c = n.return; c !== null; ) {
          if (LO(c)) {
            u = c;
            break;
          }
          c = c.return;
        }
        c = null;
        for (var h = n.return; h !== null; ) {
          if (yv(h)) {
            var v = h.stateNode;
            c === null ? c = [v] : c.push(v);
          }
          if (vv(h)) break;
          h = h.return;
        }
        var b = c;
        if (u == null) throw Error(a(160));
        switch (u.tag) {
          case 27:
            var M = u.stateNode, R = gv(n);
            yf(
              n,
              R,
              M,
              b
            );
            break;
          case 5:
            var G = u.stateNode;
            u.flags & 32 && (zi(G, ""), u.flags &= -33);
            var X = gv(n);
            yf(
              n,
              X,
              G,
              b
            );
            break;
          case 3:
          case 4:
            var nt = u.stateNode.containerInfo, U = gv(n);
            bv(
              n,
              U,
              nt,
              b
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (Y) {
        Zt(n, n.return, Y);
      }
      n.flags &= -3;
    }
    i & 4096 && (n.flags &= -4097);
  }
  function nx(n) {
    if (n.subtreeFlags & 1024)
      for (n = n.child; n !== null; ) {
        var i = n;
        nx(i), i.tag === 5 && i.flags & 1024 && (i = i.stateNode, gu = !0, i.reset(), gu = !1), n = n.sibling;
      }
  }
  function eu(n, i) {
    if (i.subtreeFlags & 9270)
      for (i = i.child; i !== null; )
        rx(i, n), i = i.sibling;
    else VO(i);
  }
  function rx(n, i) {
    var u = n.alternate;
    if (u === null) _v(n, !1);
    else
      switch (n.tag) {
        case 3:
          if (Tv = lr = !1, GO(), eu(i, n), !lr && !bf) {
            if (n = ar, n !== null)
              for (var c = 0; c < n.length; c += 3) {
                u = n[c];
                var h = n[c + 1];
                kx(u, n[c + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + h + ")"
                  }
                );
              }
            n = i.containerInfo, n = n.nodeType === 9 ? n.documentElement : n.ownerDocument.documentElement, n !== null && n.style.viewTransitionName === "" && (n.style.viewTransitionName = "none", n.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), n.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Tv = !0;
          }
          ar = null;
          break;
        case 5:
          eu(i, n);
          break;
        case 4:
          c = lr, lr = !1, eu(i, n), lr && (bf = !0), lr = c;
          break;
        case 22:
          n.memoizedState === null && (u.memoizedState !== null ? _v(n, !1) : eu(i, n));
          break;
        case 30:
          c = lr, h = GO(), lr = !1, eu(i, n), lr && (n.flags |= 4);
          var v = n.memoizedProps, b = n.stateNode;
          i = xr(v, b), b = xr(u.memoizedProps, b);
          var M = Ar(v.default, v.update);
          M === "none" ? i = !1 : (v = u.memoizedState, u.memoizedState = null, u = n.child, nn = 0, i = Av(
            n,
            u,
            i,
            b,
            M,
            v,
            !0
          ), nn !== (v === null ? 0 : v.length) && (n.flags |= 32)), (n.flags & 4) !== 0 && i ? (ou(
            n,
            n.memoizedProps.onUpdate
          ), ar = h) : h !== null && (h.push.apply(h, ar), ar = h), lr = (n.flags & 32) !== 0 ? !0 : c;
          break;
        default:
          eu(i, n);
      }
  }
  function or(n, i) {
    if (i.subtreeFlags & 8772)
      for (i = i.child; i !== null; )
        ZO(n, i.alternate, i), i = i.sibling;
  }
  function da(n, i) {
    for (n = n.child; n !== null; ) {
      var u = n, c = i;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ha(4, u, u.return), da(
            u,
            c
          );
          break;
        case 1:
          $e(u, u.return);
          var h = u.stateNode;
          typeof h.componentWillUnmount == "function" && $O(
            u,
            u.return,
            h
          ), da(
            u,
            c
          );
          break;
        case 27:
          (c & 2) !== 0 && nA(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          $e(u, u.return), u.tag !== 5 && u.tag !== 27 || Hl(u), da(
            u,
            c
          );
          break;
        case 6:
          Hl(u);
          break;
        case 26:
          $e(u, u.return), h = u.stateNode, u.memoizedState !== null || h === null || Yt || h.parentNode.removeChild(h), da(
            u,
            c
          );
          break;
        case 22:
          u.memoizedState === null && da(
            u,
            c
          );
          break;
        case 30:
          $e(u, u.return), da(
            u,
            c
          );
          break;
        case 7:
          $e(u, u.return);
        default:
          da(
            u,
            c
          );
      }
      n = n.sibling;
    }
  }
  function kn(n, i, u) {
    for (u = (i.subtreeFlags & 8772) !== 0 ? u : u & -2, i = i.child; i !== null; ) {
      var c = i.alternate, h = n, v = i, b = v.flags, M = (u & 1) !== 0;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            h,
            v,
            u
          ), Il(4, v);
          break;
        case 1:
          if (kn(
            h,
            v,
            u
          ), c = v, h = c.stateNode, typeof h.componentDidMount == "function")
            try {
              h.componentDidMount();
            } catch (X) {
              Zt(c, c.return, X);
            }
          if (c = v, h = c.updateQueue, h !== null) {
            var R = c.stateNode;
            try {
              var G = h.shared.hiddenCallbacks;
              if (G !== null)
                for (h.shared.hiddenCallbacks = null, h = 0; h < G.length; h++)
                  wS(G[h], R);
            } catch (X) {
              Zt(c, c.return, X);
            }
          }
          M && b & 64 && BO(v), rr(v, v.return);
          break;
        case 27:
          (u & 2) !== 0 && IO(v);
        case 5:
          v.tag !== 5 && v.tag !== 27 || UO(v), kn(
            h,
            v,
            u
          ), M && c === null && b & 4 && pv(v), rr(v, v.return);
          break;
        case 6:
          UO(v);
          break;
        case 26:
          R = v.stateNode, v.memoizedState !== null || R === null || Me || hy(
            Wl(R.ownerDocument),
            v.type,
            R
          ), kn(
            h,
            v,
            u
          ), M && c === null && b & 4 && pv(v), rr(v, v.return);
          break;
        case 12:
          kn(
            h,
            v,
            u
          );
          break;
        case 31:
          kn(
            h,
            v,
            u
          ), M && b & 4 && JO(h, v);
          break;
        case 13:
          kn(
            h,
            v,
            u
          ), M && b & 4 && tx(h, v);
          break;
        case 22:
          v.memoizedState === null && kn(
            h,
            v,
            u
          ), rr(v, v.return);
          break;
        case 30:
          kn(
            h,
            v,
            u
          ), rr(v, v.return);
          break;
        case 7:
          rr(v, v.return);
        default:
          kn(
            h,
            v,
            u
          );
      }
      i = i.sibling;
    }
  }
  function Cv(n, i) {
    var u = null;
    n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), n = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (n = i.memoizedState.cachePool.pool), n !== u && (n != null && n.refCount++, u != null && Ml(u));
  }
  function jv(n, i) {
    n = null, i.alternate !== null && (n = i.alternate.memoizedState.cache), i = i.memoizedState.cache, i !== n && (i.refCount++, n != null && Ml(n));
  }
  function jn(n, i, u, c) {
    var h = (u & 335544064) === u;
    if (i.subtreeFlags & (h ? 10262 : 10256))
      for (i = i.child; i !== null; )
        ax(
          n,
          i,
          u,
          c
        ), i = i.sibling;
    else h && XO(i);
  }
  function ax(n, i, u, c) {
    var h = (u & 335544064) === u;
    h && i.alternate === null && i.return !== null && i.return.alternate !== null && gf(i);
    var v = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        jn(
          n,
          i,
          u,
          c
        ), v & 2048 && Il(9, i);
        break;
      case 1:
        jn(
          n,
          i,
          u,
          c
        );
        break;
      case 3:
        jn(
          n,
          i,
          u,
          c
        ), h && Tv && (n = n.containerInfo, n = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, n.style.viewTransitionName === "root" && (n.style.viewTransitionName = ""), n = n.ownerDocument.documentElement, n !== null && n.style.viewTransitionName === "none" && (n.style.viewTransitionName = "")), v & 2048 && (v = null, i.alternate !== null && (v = i.alternate.memoizedState.cache), i = i.memoizedState.cache, i !== v && (i.refCount++, v != null && Ml(v)));
        break;
      case 12:
        if (v & 2048) {
          jn(
            n,
            i,
            u,
            c
          ), v = i.stateNode;
          try {
            var b = i.memoizedProps, M = b.id, R = b.onPostCommit;
            typeof R == "function" && R(
              M,
              i.alternate === null ? "mount" : "update",
              v.passiveEffectDuration,
              -0
            );
          } catch (G) {
            Zt(i, i.return, G);
          }
        } else
          jn(
            n,
            i,
            u,
            c
          );
        break;
      case 31:
        jn(
          n,
          i,
          u,
          c
        );
        break;
      case 13:
        jn(
          n,
          i,
          u,
          c
        );
        break;
      case 23:
        break;
      case 22:
        b = i.stateNode, M = i.alternate, i.memoizedState !== null ? (h && M !== null && M.memoizedState === null && gf(M), b._visibility & 2 ? jn(
          n,
          i,
          u,
          c
        ) : kl(
          n,
          i
        )) : (h && M !== null && M.memoizedState !== null && gf(i), b._visibility & 2 ? jn(
          n,
          i,
          u,
          c
        ) : (b._visibility |= 2, nu(
          n,
          i,
          u,
          c,
          (i.subtreeFlags & 10256) !== 0 || !1
        ))), v & 2048 && Cv(M, i);
        break;
      case 24:
        jn(
          n,
          i,
          u,
          c
        ), v & 2048 && jv(i.alternate, i);
        break;
      case 30:
        h && (v = i.alternate, v !== null && (ir(v.child, !0), ir(i.child, !0))), jn(
          n,
          i,
          u,
          c
        );
        break;
      default:
        jn(
          n,
          i,
          u,
          c
        );
    }
  }
  function nu(n, i, u, c, h) {
    for (h = h && ((i.subtreeFlags & 10256) !== 0 || !1), i = i.child; i !== null; ) {
      var v = n, b = i, M = u, R = c, G = b.flags;
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          nu(
            v,
            b,
            M,
            R,
            h
          ), Il(8, b);
          break;
        case 23:
          break;
        case 22:
          var X = b.stateNode;
          b.memoizedState !== null ? X._visibility & 2 ? nu(
            v,
            b,
            M,
            R,
            h
          ) : kl(
            v,
            b
          ) : (X._visibility |= 2, nu(
            v,
            b,
            M,
            R,
            h
          )), h && G & 2048 && Cv(
            b.alternate,
            b
          );
          break;
        case 24:
          nu(
            v,
            b,
            M,
            R,
            h
          ), h && G & 2048 && jv(b.alternate, b);
          break;
        default:
          nu(
            v,
            b,
            M,
            R,
            h
          );
      }
      i = i.sibling;
    }
  }
  function kl(n, i) {
    if (i.subtreeFlags & 10256)
      for (i = i.child; i !== null; ) {
        var u = n, c = i, h = c.flags;
        switch (c.tag) {
          case 22:
            kl(u, c), h & 2048 && Cv(
              c.alternate,
              c
            );
            break;
          case 24:
            kl(u, c), h & 2048 && jv(c.alternate, c);
            break;
          default:
            kl(u, c);
        }
        i = i.sibling;
      }
  }
  var ai = 8192;
  function ii(n, i, u) {
    if (n.subtreeFlags & ai)
      for (n = n.child; n !== null; )
        ix(
          n,
          i,
          u
        ), n = n.sibling;
  }
  function ix(n, i, u) {
    switch (n.tag) {
      case 26:
        ii(
          n,
          i,
          u
        ), n.flags & ai && (n.memoizedState !== null ? Rq(
          u,
          Gn,
          n.memoizedState,
          n.memoizedProps
        ) : (n = n.stateNode, (i & 335544128) === i && hA(u, n)));
        break;
      case 5:
        ii(
          n,
          i,
          u
        ), n.flags & ai && (n = n.stateNode, (i & 335544128) === i && hA(u, n));
        break;
      case 3:
      case 4:
        var c = Gn;
        Gn = Wl(n.stateNode.containerInfo), ii(
          n,
          i,
          u
        ), Gn = c;
        break;
      case 22:
        n.memoizedState === null && (c = n.alternate, c !== null && c.memoizedState !== null ? (c = ai, ai = 16777216, ii(
          n,
          i,
          u
        ), ai = c) : ii(
          n,
          i,
          u
        ));
        break;
      case 30:
        if ((n.flags & ai) !== 0 && (c = n.memoizedProps.name, c != null && c !== "auto")) {
          var h = n.stateNode;
          h.paired = null, vn === null && (vn = /* @__PURE__ */ new Map()), vn.set(c, h);
        }
        ii(
          n,
          i,
          u
        );
        break;
      default:
        ii(
          n,
          i,
          u
        );
    }
  }
  function ux(n) {
    var i = n.alternate;
    if (i !== null && (n = i.child, n !== null)) {
      i.child = null;
      do
        i = n.sibling, n.sibling = null, n = i;
      while (n !== null);
    }
  }
  function Yl(n) {
    var i = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (i !== null)
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          Ce = c, ox(
            c,
            n
          );
        }
      ux(n);
    }
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        lx(n), n = n.sibling;
  }
  function lx(n) {
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Yl(n), n.flags & 2048 && ha(9, n, n.return);
        break;
      case 3:
        Yl(n);
        break;
      case 12:
        Yl(n);
        break;
      case 22:
        var i = n.stateNode;
        n.memoizedState !== null && i._visibility & 2 && (n.return === null || n.return.tag !== 13) ? (i._visibility &= -3, Of(n)) : Yl(n);
        break;
      default:
        Yl(n);
    }
  }
  function Of(n) {
    var i = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (i !== null)
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          Ce = c, ox(
            c,
            n
          );
        }
      ux(n);
    }
    for (n = n.child; n !== null; ) {
      switch (i = n, i.tag) {
        case 0:
        case 11:
        case 15:
          ha(8, i, i.return), Of(i);
          break;
        case 22:
          u = i.stateNode, u._visibility & 2 && (u._visibility &= -3, Of(i));
          break;
        default:
          Of(i);
      }
      n = n.sibling;
    }
  }
  function ox(n, i) {
    for (; Ce !== null; ) {
      var u = Ce;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ha(8, u, i);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var c = u.memoizedState.cachePool.pool;
            c != null && c.refCount++;
          }
          break;
        case 24:
          Ml(u.memoizedState.cache);
      }
      if (c = u.child, c !== null) c.return = u, Ce = c;
      else
        t: for (u = n; Ce !== null; ) {
          c = Ce;
          var h = c.sibling, v = c.return;
          if (FO(c), c === u) {
            Ce = null;
            break t;
          }
          if (h !== null) {
            h.return = v, Ce = h;
            break t;
          }
          Ce = v;
        }
    }
  }
  var MP = {
    getCacheForType: function(n) {
      var i = qe(ye), u = i.data.get(n);
      return u === void 0 && (u = n(), i.data.set(n, u)), u;
    },
    cacheSignal: function() {
      return qe(ye).controller.signal;
    }
  }, CP = typeof WeakMap == "function" ? WeakMap : Map, Gt = 0, Jt = null, jt = null, Rt = 0, Kt = 0, yn = null, va = !1, ru = !1, Nv = !1, Rr = 0, he = 0, ya = 0, ui = 0, xf = 0, pn = 0, au = 0, Xl = null, an = null, Dv = !1, Af = 0, cx = 0, wf = 1 / 0, Tf = null, pa = null, ce = 0, Yn = null, li = null, cr = 0, Rv = 0, Pv = null, fx = null, iu = null, uu = null, lu = null, Vl = 0, Ef = null;
  function mn() {
    return (Gt & 2) !== 0 && Rt !== 0 ? Rt & -Rt : it.T !== null ? kv() : d_();
  }
  function sx() {
    if (pn === 0)
      if ((Rt & 536870912) === 0 || Mt) {
        var n = _c;
        _c <<= 1, (_c & 3932160) === 0 && (_c = 262144), pn = n;
      } else pn = 536870912;
    return n = ze.current, n !== null && (n.flags |= 32), pn;
  }
  function ou(n, i) {
    if (i != null) {
      var u = n.stateNode, c = u.ref;
      c === null && (c = u.ref = Yx(
        xr(n.memoizedProps, u)
      )), uu === null && (uu = []), uu.push(i.bind(null, c));
    }
  }
  function un(n, i, u) {
    (n === Jt && (Kt === 2 || Kt === 9) || n.cancelPendingCommit !== null) && (cu(n, 0), ma(
      n,
      Rt,
      pn,
      !1
    )), vl(n, u), ((Gt & 2) === 0 || n !== Jt) && (n === Jt && ((Gt & 2) === 0 && (ui |= u), he === 4 && ma(
      n,
      Rt,
      pn,
      !1
    )), fr(n));
  }
  function hx(n, i, u) {
    if ((Gt & 6) !== 0) throw Error(a(327));
    var c = !u && (i & 127) === 0 && (i & n.expiredLanes) === 0 || dl(n, i), h = c ? DP(n, i) : zv(n, i, !0), v = c;
    do {
      if (h === 0) {
        ru && !c && ma(n, i, 0, !1);
        break;
      } else {
        if (u = n.current.alternate, v && !jP(u)) {
          h = zv(n, i, !1), v = !1;
          continue;
        }
        if (h === 2) {
          if (v = i, n.errorRecoveryDisabledLanes & v)
            var b = 0;
          else
            b = n.pendingLanes & -536870913, b = b !== 0 ? b : b & 536870912 ? 536870912 : 0;
          if (b !== 0) {
            i = b;
            t: {
              var M = n;
              h = Xl;
              var R = M.current.memoizedState.isDehydrated;
              if (R && (cu(M, b).flags |= 256), b = zv(
                M,
                b,
                !1
              ), b !== 2 && b !== 6) {
                if (Nv && !R) {
                  M.errorRecoveryDisabledLanes |= v, ui |= v, h = 4;
                  break t;
                }
                v = an, an = h, v !== null && (an === null ? an = v : an.push.apply(
                  an,
                  v
                ));
              }
              h = b;
            }
            if (v = !1, h !== 2) continue;
          }
        }
        if (h === 1) {
          cu(n, 0), ma(n, i, 0, !0);
          break;
        }
        t: {
          switch (c = n, v = h, v) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((i & 4194048) !== i && (i & 62914560) !== i)
                break;
            case 6:
              ma(
                c,
                i,
                pn,
                !va
              );
              break t;
            case 2:
              an = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((i & 62914560) === i && (h = Af + 300 - on(), 10 < h)) {
            if (ma(
              c,
              i,
              pn,
              !va
            ), Oc(c, 0, !0) !== 0) break t;
            cr = i, c.timeoutHandle = ey(
              dx.bind(
                null,
                c,
                u,
                an,
                Tf,
                Dv,
                i,
                pn,
                ui,
                au,
                va,
                v,
                "Throttled",
                -0,
                0
              ),
              h
            );
            break t;
          }
          dx(
            c,
            u,
            an,
            Tf,
            Dv,
            i,
            pn,
            ui,
            au,
            va,
            v,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    fr(n);
  }
  function dx(n, i, u, c, h, v, b, M, R, G, X, nt, U, Y) {
    n.timeoutHandle = -1;
    var ft = i.subtreeFlags, pt = (v & 335544064) === v;
    if (nt = null, (pt || ft & 8192 || (ft & 16785408) === 16785408) && (nt = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tr
    }, vn = null, ix(
      i,
      v,
      nt
    ), pt && (ft = nt, pt = n.containerInfo, pt = (pt.nodeType === 9 ? pt : pt.ownerDocument).__reactViewTransition, pt != null && (ft.count++, ft.waitingForViewTransition = !0, ft = eo.bind(ft), pt.finished.then(ft, ft))), ft = (v & 62914560) === v ? Af - on() : (v & 4194048) === v ? cx - on() : 0, ft = Pq(
      nt,
      ft
    ), ft !== null)) {
      cr = v, n.cancelPendingCommit = ft(
        Sx.bind(
          null,
          n,
          i,
          v,
          u,
          c,
          h,
          b,
          M,
          R,
          G,
          X,
          nt,
          null,
          U,
          Y
        )
      ), ma(n, v, b, !G);
      return;
    }
    Sx(
      n,
      i,
      v,
      u,
      c,
      h,
      b,
      M,
      R,
      G,
      X,
      nt
    );
  }
  function jP(n) {
    for (var i = n; ; ) {
      var u = i.tag;
      if ((u === 0 || u === 11 || u === 15) && i.flags & 16384 && (u = i.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var c = 0; c < u.length; c++) {
          var h = u[c], v = h.getSnapshot;
          h = h.value;
          try {
            if (!hn(v(), h)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = i.child, i.subtreeFlags & 16384 && u !== null)
        u.return = i, i = u;
      else {
        if (i === n) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === n) return !0;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    return !0;
  }
  function ma(n, i, u, c) {
    i = o_(n, i), i &= ~xf, i &= ~ui, n.suspendedLanes |= i, n.pingedLanes &= ~i, c && (n.warmLanes |= i), c = n.expirationTimes;
    for (var h = i; 0 < h; ) {
      var v = 31 - fn(h), b = 1 << v;
      c[v] = -1, h &= ~b;
    }
    u !== 0 && f_(n, u, i);
  }
  function Mf() {
    return (Gt & 6) === 0 ? (Kl(0), !1) : !0;
  }
  function qv() {
    if (jt !== null) {
      if (Kt === 0)
        var n = jt.return;
      else
        n = jt, Er = Ka = null, Gd(n), Zi = null, Nl = 0, n = jt;
      for (; n !== null; )
        zO(n.alternate, n), n = n.return;
      jt = null;
    }
  }
  function cu(n, i) {
    var u = n.timeoutHandle;
    return u !== -1 && (n.timeoutHandle = -1, tq(u)), u = n.cancelPendingCommit, u !== null && (n.cancelPendingCommit = null, u()), cr = 0, qv(), Jt = n, jt = u = wr(n.current, null), Rt = i, Kt = 0, yn = null, va = !1, ru = dl(n, i), Nv = !1, au = pn = xf = ui = ya = he = 0, an = Xl = null, Dv = !1, Rr = o_(n, i), qc(), u;
  }
  function vx(n, i) {
    wt = null, it.H = lf, i === Ki || i === Xc ? (i = SS(), Kt = 3) : i === jd ? (i = SS(), Kt = 4) : Kt = i === av ? 8 : i !== null && typeof i == "object" && typeof i.then == "function" ? 6 : 1, yn = i, jt === null && (he = 1, of(
      n,
      Tn(i, n.current)
    ));
  }
  function yx() {
    var n = ze.current;
    return n === null ? !0 : (Rt & 4194048) === Rt ? ke === null : (Rt & 62914560) === Rt || (Rt & 536870912) !== 0 ? n === ke : !1;
  }
  function px() {
    var n = it.H;
    return it.H = lf, n === null ? lf : n;
  }
  function mx() {
    var n = it.A;
    return it.A = MP, n;
  }
  function Cf() {
    he = 4, va || (Rt & 4194048) !== Rt && ze.current !== null || (ru = !0), (ya & 134217727) === 0 && (ui & 134217727) === 0 || Jt === null || ma(
      Jt,
      Rt,
      pn,
      !1
    );
  }
  function zv(n, i, u) {
    var c = Gt;
    Gt |= 2;
    var h = px(), v = mx();
    (Jt !== n || Rt !== i) && (Tf = null, cu(n, i)), i = !1;
    var b = he;
    t: do
      try {
        if (Kt !== 0 && jt !== null) {
          var M = jt, R = yn;
          switch (Kt) {
            case 8:
              qv(), b = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ze.current === null && (i = !0);
              var G = Kt;
              if (Kt = 0, yn = null, fu(n, M, R, G), u && ru) {
                b = 0;
                break t;
              }
              break;
            default:
              G = Kt, Kt = 0, yn = null, fu(n, M, R, G);
          }
        }
        NP(), b = he;
        break;
      } catch (X) {
        vx(n, X);
      }
    while (!0);
    return i && n.shellSuspendCounter++, Er = Ka = null, Gt = c, it.H = h, it.A = v, jt === null && (Jt = null, Rt = 0, qc()), b;
  }
  function NP() {
    for (; jt !== null; ) gx(jt);
  }
  function DP(n, i) {
    var u = Gt;
    Gt |= 2;
    var c = px(), h = mx();
    Jt !== n || Rt !== i ? (Tf = null, wf = on() + 500, cu(n, i)) : ru = dl(
      n,
      i
    );
    t: do
      try {
        if (Kt !== 0 && jt !== null) {
          i = jt;
          var v = yn;
          e: switch (Kt) {
            case 1:
              Kt = 0, yn = null, fu(n, i, v, 1);
              break;
            case 2:
            case 9:
              if (bS(v)) {
                Kt = 0, yn = null, bx(i);
                break;
              }
              i = function() {
                Kt !== 2 && Kt !== 9 || Jt !== n || (Kt = 7), fr(n);
              }, v.then(i, i);
              break t;
            case 3:
              Kt = 7;
              break t;
            case 4:
              Kt = 5;
              break t;
            case 7:
              bS(v) ? (Kt = 0, yn = null, bx(i)) : (Kt = 0, yn = null, fu(n, i, v, 7));
              break;
            case 5:
              var b = null;
              switch (jt.tag) {
                case 26:
                  b = jt.memoizedState;
                case 5:
                case 27:
                  var M = jt;
                  if (b ? fA(b) : M.stateNode.complete) {
                    Kt = 0, yn = null;
                    var R = M.sibling;
                    if (R !== null) jt = R;
                    else {
                      var G = M.return;
                      G !== null ? (jt = G, jf(G)) : jt = null;
                    }
                    break e;
                  }
              }
              Kt = 0, yn = null, fu(n, i, v, 5);
              break;
            case 6:
              Kt = 0, yn = null, fu(n, i, v, 6);
              break;
            case 8:
              qv(), he = 6;
              break t;
            default:
              throw Error(a(462));
          }
        }
        RP();
        break;
      } catch (X) {
        vx(n, X);
      }
    while (!0);
    return Er = Ka = null, it.H = c, it.A = h, Gt = u, jt !== null ? 0 : (Jt = null, Rt = 0, qc(), he);
  }
  function RP() {
    for (; jt !== null && !QR(); )
      gx(jt);
  }
  function gx(n) {
    var i = PO(n.alternate, n, Rr);
    n.memoizedProps = n.pendingProps, i === null ? jf(n) : jt = i;
  }
  function bx(n) {
    var i = n, u = i.alternate;
    switch (i.tag) {
      case 15:
      case 0:
        i = EO(
          u,
          i,
          i.pendingProps,
          i.type,
          void 0,
          Rt
        );
        break;
      case 11:
        i = EO(
          u,
          i,
          i.pendingProps,
          i.type.render,
          i.ref,
          Rt
        );
        break;
      case 5:
        Gd(i);
        var c = i;
        c === Ee && (Mt ? (Ic(c), c.tag === 5 && c.stateNode != null && (re = c.stateNode)) : (Ic(c), Mt = !0));
      default:
        zO(u, i), i = jt = oS(i, Rr), i = PO(u, i, Rr);
    }
    n.memoizedProps = n.pendingProps, i === null ? jf(n) : jt = i;
  }
  function fu(n, i, u, c) {
    Er = Ka = null, Gd(i), Zi = null, Nl = 0;
    var h = i.return;
    try {
      if (_P(
        n,
        h,
        i,
        u,
        Rt
      )) {
        he = 1, of(
          n,
          Tn(u, n.current)
        ), jt = null;
        return;
      }
    } catch (v) {
      if (h !== null) throw jt = h, v;
      he = 1, of(
        n,
        Tn(u, n.current)
      ), jt = null;
      return;
    }
    i.flags & 32768 ? (Mt || c === 1 ? n = !0 : ru || (Rt & 536870912) !== 0 ? n = !1 : (va = n = !0, (c === 2 || c === 9 || c === 3 || c === 6) && (c = ze.current, c !== null && c.tag === 13 && (c.flags |= 16384))), _x(i, n)) : jf(i);
  }
  function jf(n) {
    var i = n;
    do {
      if ((i.flags & 32768) !== 0) {
        _x(
          i,
          va
        );
        return;
      }
      n = i.return;
      var u = AP(
        i.alternate,
        i,
        Rr
      );
      if (u !== null) {
        jt = u;
        return;
      }
      if (i = i.sibling, i !== null) {
        jt = i;
        return;
      }
      jt = i = n;
    } while (i !== null);
    he === 0 && (he = 5);
  }
  function _x(n, i) {
    do {
      var u = wP(n.alternate, n);
      if (u !== null) {
        u.flags &= 32767, jt = u;
        return;
      }
      if (u = n.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !i && (n = n.sibling, n !== null)) {
        jt = n;
        return;
      }
      jt = n = u;
    } while (n !== null);
    he = 6, jt = null;
  }
  function Sx(n, i, u, c, h, v, b, M, R, G, X, nt) {
    n.cancelPendingCommit = null;
    do
      Nf();
    while (ce !== 0);
    if ((Gt & 6) !== 0) throw Error(a(327));
    if (i !== null) {
      if (i === n.current) throw Error(a(177));
      n === Jt && (jt = Jt = null, Rt = 0), li = i, Yn = n, cr = u, Pv = h, fx = c, PP(
        n,
        i,
        u,
        b,
        M,
        R,
        nt
      );
    }
  }
  function PP(n, i, u, c, h, v, b) {
    var M = i.lanes | i.childLanes;
    if (Rv = M, M |= md, u3(
      n,
      u,
      M,
      c,
      h,
      v
    ), uu = null, (u & 335544064) === u ? (lu = oP(n), c = 10262) : (lu = null, c = 10256), (i.subtreeFlags & c) !== 0 || (i.flags & c) !== 0 ? (n.callbackNode = null, n.callbackPriority = 0, LP(gc, function() {
      return Lv(), null;
    })) : (n.callbackNode = null, n.callbackPriority = 0), pf = !1, c = (i.flags & 13878) !== 0, (i.subtreeFlags & 13878) !== 0 || c) {
      c = it.T, it.T = null, h = F.p, F.p = 2, v = Gt, Gt |= 4;
      try {
        TP(n, i, u);
      } finally {
        Gt = v, F.p = h, it.T = c;
      }
    }
    ce = 1, pf ? iu = uq(
      b,
      n.containerInfo,
      lu,
      Bv,
      $v,
      zP,
      Uv,
      Lv,
      qP
    ) : (Bv(), $v(), Uv());
  }
  function qP(n) {
    if (ce !== 0) {
      var i = Yn.onRecoverableError;
      i(n, { componentStack: null });
    }
  }
  function zP() {
    ce === 3 && (ce = 0, rx(li, Yn), ce = 4);
  }
  function Bv() {
    if (ce === 1) {
      ce = 0;
      var n = Yn, i = li, u = cr, c = (i.flags & 13878) !== 0;
      if ((i.subtreeFlags & 13878) !== 0 || c) {
        c = it.T, it.T = null;
        var h = F.p;
        F.p = 2;
        var v = Gt;
        Gt |= 4;
        try {
          Gl = bf = !1, ex(i, n, u), u = Wv;
          var b = W_(n.containerInfo), M = u.focusedElem, R = u.selectionRange;
          if (b !== M && M && M.ownerDocument && F_(
            M.ownerDocument.documentElement,
            M
          )) {
            if (R !== null && hd(M)) {
              var G = R.start, X = R.end;
              if (X === void 0 && (X = G), "selectionStart" in M)
                M.selectionStart = G, M.selectionEnd = Math.min(
                  X,
                  M.value.length
                );
              else {
                var nt = M.ownerDocument || document, U = nt && nt.defaultView || window;
                if (U.getSelection) {
                  var Y = U.getSelection(), ft = M.textContent.length, pt = Math.min(R.start, ft), Tt = R.end === void 0 ? pt : Math.min(R.end, ft);
                  !Y.extend && pt > Tt && (b = Tt, Tt = pt, pt = b);
                  var L = Q_(
                    M,
                    pt
                  ), q = Q_(
                    M,
                    Tt
                  );
                  if (L && q && (Y.rangeCount !== 1 || Y.anchorNode !== L.node || Y.anchorOffset !== L.offset || Y.focusNode !== q.node || Y.focusOffset !== q.offset)) {
                    var k = nt.createRange();
                    k.setStart(L.node, L.offset), Y.removeAllRanges(), pt > Tt ? (Y.addRange(k), Y.extend(q.node, q.offset)) : (k.setEnd(q.node, q.offset), Y.addRange(k));
                  }
                }
              }
            }
            for (nt = [], Y = M; Y = Y.parentNode; )
              Y.nodeType === 1 && nt.push({
                element: Y,
                left: Y.scrollLeft,
                top: Y.scrollTop
              });
            for (typeof M.focus == "function" && M.focus(), M = 0; M < nt.length; M++) {
              var et = nt[M];
              et.element.scrollLeft = et.left, et.element.scrollTop = et.top;
            }
          }
          gu = !!Fv, Wv = Fv = null;
        } finally {
          Gt = v, F.p = h, it.T = c;
        }
      }
      n.current = i, ce = 2;
    }
  }
  function $v() {
    if (ce === 2) {
      ce = 0;
      var n = Yn, i = li, u = (i.flags & 8772) !== 0;
      if ((i.subtreeFlags & 8772) !== 0 || u) {
        u = it.T, it.T = null;
        var c = F.p;
        F.p = 2;
        var h = Gt;
        Gt |= 4;
        try {
          ZO(n, i.alternate, i);
        } finally {
          Gt = h, F.p = c, it.T = u;
        }
      }
      ce = 3;
    }
  }
  function Uv() {
    if (ce === 4 || ce === 3) {
      ce = 0;
      var n = iu;
      iu = null, FR();
      var i = Yn, u = li, c = cr, h = fx, v = (c & 335544064) === c ? 10262 : 10256;
      if ((u.subtreeFlags & v) !== 0 || (u.flags & v) !== 0 ? ce = 5 : (ce = 0, li = Yn = null, Ox(i, i.pendingLanes)), v = i.pendingLanes, v === 0 && (pa = null), Kh(c), u = u.stateNode, cn && typeof cn.onCommitFiberRoot == "function")
        try {
          cn.onCommitFiberRoot(
            hl,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (h !== null) {
        u = it.T, v = F.p, F.p = 2, it.T = null;
        try {
          for (var b = i.onRecoverableError, M = 0; M < h.length; M++) {
            var R = h[M];
            b(R.value, {
              componentStack: R.stack
            });
          }
        } finally {
          it.T = u, F.p = v;
        }
      }
      if (h = uu, b = lu, lu = null, h !== null && (uu = null, b === null && (b = []), n !== null))
        for (R = 0; R < h.length; R++)
          u = (0, h[R])(
            b
          ), u !== void 0 && n.finished.finally(u);
      (cr & 3) !== 0 && Nf(), fr(i), v = i.pendingLanes, (c & 261930) !== 0 && (v & 42) !== 0 ? i === Ef ? Vl++ : (Vl = 0, Ef = i) : (Vl = 0, Ef = null), Kl(0);
    }
  }
  function Ox(n, i) {
    (n.pooledCacheLanes &= i) === 0 && (i = n.pooledCache, i != null && (n.pooledCache = null, Ml(i)));
  }
  function Nf() {
    return iu !== null && (iu.skipTransition(), iu = null), Bv(), $v(), Uv(), Lv();
  }
  function Lv() {
    if (ce !== 5) return !1;
    var n = Yn, i = Rv;
    Rv = 0;
    var u = Kh(cr), c = it.T, h = F.p;
    try {
      F.p = 32 > u ? 32 : u, it.T = null, u = Pv, Pv = null;
      var v = Yn, b = cr;
      if (ce = 0, li = Yn = null, cr = 0, (Gt & 6) !== 0) throw Error(a(331));
      var M = Gt;
      if (Gt |= 4, lx(v.current), ax(
        v,
        v.current,
        b,
        u
      ), Gt = M, Kl(0, !1), cn && typeof cn.onPostCommitFiberRoot == "function")
        try {
          cn.onPostCommitFiberRoot(hl, v);
        } catch {
        }
      return !0;
    } finally {
      F.p = h, it.T = c, Ox(n, i);
    }
  }
  function xx(n, i, u) {
    i = Tn(u, i), i = rv(n.stateNode, i, 2), n = oa(n, i, 2), n !== null && (vl(n, 2), fr(n));
  }
  function Zt(n, i, u) {
    if (n.tag === 3)
      xx(n, n, u);
    else
      for (; i !== null; ) {
        if (i.tag === 3) {
          xx(
            i,
            n,
            u
          );
          break;
        } else if (i.tag === 1) {
          var c = i.stateNode;
          if (typeof i.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (pa === null || !pa.has(c))) {
            n = Tn(u, n), u = bO(2), c = oa(i, u, 2), c !== null && (_O(
              u,
              c,
              i,
              n
            ), vl(c, 2), fr(c));
            break;
          }
        }
        i = i.return;
      }
  }
  function Iv(n, i, u) {
    var c = n.pingCache;
    if (c === null) {
      c = n.pingCache = new CP();
      var h = /* @__PURE__ */ new Set();
      c.set(i, h);
    } else
      h = c.get(i), h === void 0 && (h = /* @__PURE__ */ new Set(), c.set(i, h));
    h.has(u) || (Nv = !0, h.add(u), n = BP.bind(null, n, i, u), i.then(n, n));
  }
  function BP(n, i, u) {
    var c = n.pingCache;
    c !== null && c.delete(i), n.pingedLanes |= n.suspendedLanes & u, n.warmLanes &= ~u, Jt === n && (Rt & u) === u && ((he === 4 || he === 3 && (Rt & 62914560) === Rt && 300 > on() - Af) && (Gt & 2) === 0 ? cu(n, 0) : xf |= u, au === Rt && (au = 0)), fr(n);
  }
  function Ax(n, i) {
    i === 0 && (i = c_()), n = Ya(n, i), n !== null && (vl(n, i), fr(n));
  }
  function $P(n) {
    var i = n.memoizedState, u = 0;
    i !== null && (u = i.retryLane), Ax(n, u);
  }
  function UP(n, i) {
    var u = 0;
    switch (n.tag) {
      case 31:
      case 13:
        var c = n.stateNode, h = n.memoizedState;
        h !== null && (u = h.retryLane);
        break;
      case 19:
        c = n.stateNode;
        break;
      case 22:
        c = n.stateNode._retryCache;
        break;
      default:
        throw Error(a(314));
    }
    c !== null && c.delete(i), Ax(n, u);
  }
  function LP(n, i) {
    return kh(n, i);
  }
  var su = null, hu = null, Hv = !1, Df = !1, Gv = !1, ga = 0;
  function fr(n) {
    n !== hu && n.next === null && (hu === null ? su = hu = n : hu = hu.next = n), Df = !0, Hv || (Hv = !0, HP());
  }
  function Kl(n, i) {
    if (!Gv && Df) {
      Gv = !0;
      do
        for (var u = !1, c = su; c !== null; ) {
          if (n !== 0) {
            var h = c.pendingLanes;
            if (h === 0) var v = 0;
            else {
              var b = c.suspendedLanes, M = c.pingedLanes;
              v = (1 << 31 - fn(42 | n) + 1) - 1, v &= h & ~(b & ~M), v = v & 201326741 ? v & 201326741 | 1 : v ? v | 2 : 0;
            }
            v !== 0 && (u = !0, Mx(c, v));
          } else
            v = Rt, v = Oc(
              c,
              c === Jt ? v : 0,
              c.cancelPendingCommit !== null || c.timeoutHandle !== -1
            ), (v & 3) === 0 || dl(c, v) || (u = !0, Mx(c, v));
          c = c.next;
        }
      while (u);
      Gv = !1;
    }
  }
  function IP() {
    wx();
  }
  function wx() {
    Df = Hv = !1;
    var n = 0;
    ga !== 0 && JP() && (n = ga);
    for (var i = on(), u = null, c = su; c !== null; ) {
      var h = c.next, v = Tx(c, i);
      v === 0 ? (c.next = null, u === null ? su = h : u.next = h, h === null && (hu = u)) : (u = c, (n !== 0 || (v & 3) !== 0) && (Df = !0)), c = h;
    }
    ce !== 0 && ce !== 5 || Kl(n), ga !== 0 && (ga = 0);
  }
  function Tx(n, i) {
    for (var u = n.suspendedLanes, c = n.pingedLanes, h = n.expirationTimes, v = n.pendingLanes & -62914561; 0 < v; ) {
      var b = 31 - fn(v), M = 1 << b, R = h[b];
      R === -1 ? ((M & u) === 0 || (M & c) !== 0) && (h[b] = i3(M, i)) : R <= i && (n.expiredLanes |= M), v &= ~M;
    }
    if (i = Jt, u = Rt, u = Oc(
      n,
      n === i ? u : 0,
      n.cancelPendingCommit !== null || n.timeoutHandle !== -1
    ), c = n.callbackNode, u === 0 || n === i && (Kt === 2 || Kt === 9) || n.cancelPendingCommit !== null)
      return c !== null && c !== null && Yh(c), n.callbackNode = null, n.callbackPriority = 0;
    if ((u & 3) === 0 || dl(n, u)) {
      if (i = u & -u, i === n.callbackPriority) return i;
      switch (c !== null && Yh(c), Kh(u)) {
        case 2:
        case 8:
          u = u_;
          break;
        case 32:
          u = gc;
          break;
        case 268435456:
          u = l_;
          break;
        default:
          u = gc;
      }
      return c = Ex.bind(null, n), u = kh(u, c), n.callbackPriority = i, n.callbackNode = u, i;
    }
    return c !== null && c !== null && Yh(c), n.callbackPriority = 2, n.callbackNode = null, 2;
  }
  function Ex(n, i) {
    if (ce !== 0 && ce !== 5)
      return n.callbackNode = null, n.callbackPriority = 0, null;
    var u = n.callbackNode;
    if (Nf() && n.callbackNode !== u)
      return null;
    var c = Rt;
    return c = Oc(
      n,
      n === Jt ? c : 0,
      n.cancelPendingCommit !== null || n.timeoutHandle !== -1
    ), c === 0 ? null : (hx(n, c, i), Tx(n, on()), n.callbackNode != null && n.callbackNode === u ? Ex.bind(null, n) : null);
  }
  function Mx(n, i) {
    if (Nf()) return null;
    hx(n, i, !0);
  }
  function HP() {
    eq(function() {
      (Gt & 6) !== 0 ? kh(
        i_,
        IP
      ) : wx();
    });
  }
  function kv() {
    if (ga === 0) {
      var n = Fa;
      n === 0 && (n = bc, bc <<= 1, (bc & 261888) === 0 && (bc = 256)), ga = n;
    }
    return ga;
  }
  function Cx(n) {
    return n == null || typeof n == "symbol" || typeof n == "boolean" ? null : typeof n == "function" ? n : Ec(n);
  }
  function GP(n, i, u, c, h) {
    if (i === "submit" && u && u.stateNode === h) {
      var v = Cx(
        (h[tn] || null).action
      ), b = c.submitter;
      b && (i = (i = b[tn] || null) ? Cx(i.formAction) : b.getAttribute("formAction"), i !== null && (v = i, b = null));
      var M = new Nc(
        "action",
        "action",
        null,
        c,
        h
      );
      n.push({
        event: M,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (c.defaultPrevented) {
                if (ga !== 0) {
                  var R = new FormData(h, b);
                  Wd(
                    u,
                    {
                      pending: !0,
                      data: R,
                      method: h.method,
                      action: v
                    },
                    null,
                    R
                  );
                }
              } else
                typeof v == "function" && (M.preventDefault(), R = new FormData(h, b), Wd(
                  u,
                  {
                    pending: !0,
                    data: R,
                    method: h.method,
                    action: v
                  },
                  v,
                  R
                ));
            },
            currentTarget: h
          }
        ]
      });
    }
  }
  for (var Yv = 0; Yv < pd.length; Yv++) {
    var Xv = pd[Yv], kP = Xv.toLowerCase(), YP = Xv[0].toUpperCase() + Xv.slice(1);
    In(
      kP,
      "on" + YP
    );
  }
  In(eS, "onAnimationEnd"), In(nS, "onAnimationIteration"), In(rS, "onAnimationStart"), In("dblclick", "onDoubleClick"), In("focusin", "onFocus"), In("focusout", "onBlur"), In(tP, "onTransitionRun"), In(eP, "onTransitionStart"), In(nP, "onTransitionCancel"), In(aS, "onTransitionEnd"), Pi("onMouseEnter", ["mouseout", "mouseover"]), Pi("onMouseLeave", ["mouseout", "mouseover"]), Pi("onPointerEnter", ["pointerout", "pointerover"]), Pi("onPointerLeave", ["pointerout", "pointerover"]), Ha(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ha(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ha("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ha(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ha(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ha(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Zl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), XP = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zl)
  );
  function jx(n, i) {
    i = (i & 4) !== 0;
    for (var u = 0; u < n.length; u++) {
      var c = n[u], h = c.event;
      c = c.listeners;
      t: {
        var v = void 0;
        if (i)
          for (var b = c.length - 1; 0 <= b; b--) {
            var M = c[b], R = M.instance, G = M.currentTarget;
            if (M = M.listener, R !== v && h.isPropagationStopped())
              break t;
            v = M, h.currentTarget = G;
            try {
              v(h);
            } catch (X) {
              Pc(X);
            }
            h.currentTarget = null, v = R;
          }
        else
          for (b = 0; b < c.length; b++) {
            if (M = c[b], R = M.instance, G = M.currentTarget, M = M.listener, R !== v && h.isPropagationStopped())
              break t;
            v = M, h.currentTarget = G;
            try {
              v(h);
            } catch (X) {
              Pc(X);
            }
            h.currentTarget = null, v = R;
          }
      }
    }
  }
  function Nt(n, i) {
    var u = i[y_];
    u === void 0 && (u = i[y_] = /* @__PURE__ */ new Set());
    var c = n + "__bubble";
    u.has(c) || (Nx(i, n, 2, !1), u.add(c));
  }
  function Vv(n, i, u) {
    var c = 0;
    i && (c |= 4), Nx(
      u,
      n,
      c,
      i
    );
  }
  var Rf = "_reactListening" + Math.random().toString(36).slice(2);
  function Kv(n) {
    if (!n[Rf]) {
      n[Rf] = !0, g_.forEach(function(u) {
        u !== "selectionchange" && (XP.has(u) || Vv(u, !1, n), Vv(u, !0, n));
      });
      var i = n.nodeType === 9 ? n : n.ownerDocument;
      i === null || i[Rf] || (i[Rf] = !0, Vv("selectionchange", !1, i));
    }
  }
  function Nx(n, i, u, c) {
    switch (_A(i)) {
      case 2:
        var h = $q;
        break;
      case 8:
        h = Uq;
        break;
      default:
        h = vy;
    }
    u = h.bind(
      null,
      i,
      u,
      n
    ), h = void 0, !nd || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (h = !0), c ? h !== void 0 ? n.addEventListener(i, u, {
      capture: !0,
      passive: h
    }) : n.addEventListener(i, u, !0) : h !== void 0 ? n.addEventListener(i, u, {
      passive: h
    }) : n.addEventListener(i, u, !1);
  }
  function Zv(n, i, u, c, h) {
    var v = c;
    if ((i & 1) === 0 && (i & 2) === 0 && c !== null)
      t: for (; ; ) {
        if (c === null) return;
        var b = c.tag;
        if (b === 3 || b === 4) {
          var M = c.stateNode.containerInfo;
          if (M === h) break;
          if (b === 4)
            for (b = c.return; b !== null; ) {
              var R = b.tag;
              if ((R === 3 || R === 4) && b.stateNode.containerInfo === h)
                return;
              b = b.return;
            }
          for (; M !== null; ) {
            if (b = Ia(M), b === null) return;
            if (R = b.tag, R === 5 || R === 6 || R === 26 || R === 27) {
              c = v = b;
              continue t;
            }
            M = M.parentNode;
          }
        }
        c = c.return;
      }
    N_(function() {
      var G = v, X = td(u), nt = [];
      t: {
        var U = iS.get(n);
        if (U !== void 0) {
          var Y = Nc, ft = n;
          switch (n) {
            case "keypress":
              if (Cc(u) === 0) break t;
            case "keydown":
            case "keyup":
              Y = j3;
              break;
            case "focusin":
              ft = "focus", Y = ud;
              break;
            case "focusout":
              ft = "blur", Y = ud;
              break;
            case "beforeblur":
            case "afterblur":
              Y = ud;
              break;
            case "click":
              if (u.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = P_;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = g3;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = q3;
              break;
            case eS:
            case nS:
            case rS:
              Y = S3;
              break;
            case aS:
              Y = B3;
              break;
            case "scroll":
            case "scrollend":
              Y = p3;
              break;
            case "wheel":
              Y = U3;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = x3;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = z_;
              break;
            case "submit":
              Y = R3;
              break;
            case "toggle":
            case "beforetoggle":
              Y = I3;
          }
          var pt = (i & 4) !== 0, Tt = !pt && (n === "scroll" || n === "scrollend"), L = pt ? U !== null ? U + "Capture" : null : U;
          pt = [];
          for (var q = G, k; q !== null; ) {
            var et = q;
            if (k = et.stateNode, et = et.tag, et !== 5 && et !== 26 && et !== 27 || k === null || L === null || (et = ml(q, L), et != null && pt.push(
              Ql(q, et, k)
            )), Tt) break;
            q = q.return;
          }
          0 < pt.length && (U = new Y(
            U,
            ft,
            null,
            u,
            X
          ), nt.push({ event: U, listeners: pt }));
        }
      }
      if ((i & 7) === 0) {
        t: {
          if (Y = n === "mouseover" || n === "pointerover", U = n === "mouseout" || n === "pointerout", Y && u !== Jh && (ft = u.relatedTarget || u.fromElement) && (Ia(ft) || ft[Ni]))
            break t;
          (U || Y) && (ft = X.window === X ? X : (Y = X.ownerDocument) ? Y.defaultView || Y.parentWindow : window, U ? (Y = u.relatedTarget || u.toElement, U = G, Y = Y ? Ia(Y) : null, Y !== null && (Tt = o(Y), pt = Y.tag, Y !== Tt || pt !== 5 && pt !== 27 && pt !== 6) && (Y = null)) : (U = null, Y = G), U !== Y && (pt = P_, et = "onMouseLeave", L = "onMouseEnter", q = "mouse", (n === "pointerout" || n === "pointerover") && (pt = z_, et = "onPointerLeave", L = "onPointerEnter", q = "pointer"), Tt = U == null ? ft : pl(U), k = Y == null ? ft : pl(Y), ft = new pt(
            et,
            q + "leave",
            U,
            u,
            X
          ), ft.target = Tt, ft.relatedTarget = k, et = null, Ia(X) === G && (pt = new pt(
            L,
            q + "enter",
            Y,
            u,
            X
          ), pt.target = k, pt.relatedTarget = Tt, et = pt), Tt = et, pt = U && Y ? w(
            U,
            Y,
            VP
          ) : null, U !== null && Dx(
            nt,
            ft,
            U,
            pt,
            !1
          ), Y !== null && Tt !== null && Dx(
            nt,
            Tt,
            Y,
            pt,
            !0
          )));
        }
        t: {
          if (U = G ? pl(G) : window, Y = U.nodeName && U.nodeName.toLowerCase(), Y === "select" || Y === "input" && U.type === "file")
            var vt = k_;
          else if (H_(U))
            if (Y_)
              vt = F3;
            else {
              vt = Z3;
              var Pt = K3;
            }
          else
            Y = U.nodeName, !Y || Y.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? G && Wh(G.elementType) && (vt = k_) : vt = Q3;
          if (vt && (vt = vt(n, G))) {
            G_(
              nt,
              vt,
              u,
              X
            );
            break t;
          }
          Pt && Pt(n, U, G);
        }
        switch (Pt = G ? pl(G) : window, n) {
          case "focusin":
            (H_(Pt) || Pt.contentEditable === "true") && (Li = Pt, dd = G, wl = null);
            break;
          case "focusout":
            wl = dd = Li = null;
            break;
          case "mousedown":
            vd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vd = !1, J_(nt, u, X);
            break;
          case "selectionchange":
            if (J3) break;
          case "keydown":
          case "keyup":
            J_(nt, u, X);
        }
        var bt;
        if (od)
          t: {
            switch (n) {
              case "compositionstart":
                var St = "onCompositionStart";
                break t;
              case "compositionend":
                St = "onCompositionEnd";
                break t;
              case "compositionupdate":
                St = "onCompositionUpdate";
                break t;
            }
            St = void 0;
          }
        else
          Ui ? L_(n, u) && (St = "onCompositionEnd") : n === "keydown" && u.keyCode === 229 && (St = "onCompositionStart");
        St && (B_ && u.locale !== "ko" && (Ui || St !== "onCompositionStart" ? St === "onCompositionEnd" && Ui && (bt = D_()) : (Jr = X, rd = "value" in Jr ? Jr.value : Jr.textContent, Ui = !0)), Pt = Pf(G, St), 0 < Pt.length && (St = new q_(
          St,
          n,
          null,
          u,
          X
        ), nt.push({ event: St, listeners: Pt }), bt ? St.data = bt : (bt = I_(u), bt !== null && (St.data = bt)))), (bt = G3 ? k3(n, u) : Y3(n, u)) && (St = Pf(G, "onBeforeInput"), 0 < St.length && (Pt = new q_(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          X
        ), nt.push({
          event: Pt,
          listeners: St
        }), Pt.data = bt)), GP(
          nt,
          n,
          G,
          u,
          X
        );
      }
      jx(nt, i);
    });
  }
  function Ql(n, i, u) {
    return {
      instance: n,
      listener: i,
      currentTarget: u
    };
  }
  function Pf(n, i) {
    for (var u = i + "Capture", c = []; n !== null; ) {
      var h = n, v = h.stateNode;
      if (h = h.tag, h !== 5 && h !== 26 && h !== 27 || v === null || (h = ml(n, u), h != null && c.unshift(
        Ql(n, h, v)
      ), h = ml(n, i), h != null && c.push(
        Ql(n, h, v)
      )), n.tag === 3) return c;
      n = n.return;
    }
    return [];
  }
  function VP(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5 && n.tag !== 27);
    return n || null;
  }
  function Dx(n, i, u, c, h) {
    for (var v = i._reactName, b = []; u !== null && u !== c; ) {
      var M = u, R = M.alternate, G = M.stateNode;
      if (M = M.tag, R !== null && R === c) break;
      M !== 5 && M !== 26 && M !== 27 || G === null || (R = G, h ? (G = ml(u, v), G != null && b.unshift(
        Ql(u, G, R)
      )) : h || (G = ml(u, v), G != null && b.push(
        Ql(u, G, R)
      ))), u = u.return;
    }
    b.length !== 0 && n.push({ event: i, listeners: b });
  }
  var KP = /\r\n?/g, ZP = /\u0000|\uFFFD/g;
  function Rx(n) {
    return (typeof n == "string" ? n : "" + n).replace(KP, `
`).replace(ZP, "");
  }
  function Px(n, i) {
    return i = Rx(i), Rx(n) === i;
  }
  function Qt(n, i, u, c, h, v) {
    switch (u) {
      case "children":
        if (typeof c == "string")
          i === "body" || i === "textarea" && c === "" || zi(n, c);
        else if (typeof c == "number" || typeof c == "bigint")
          i !== "body" && zi(n, "" + c);
        else return;
        break;
      case "className":
        Tc(n, "class", c);
        break;
      case "tabIndex":
        Tc(n, "tabindex", c);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tc(n, u, c);
        break;
      case "style":
        C_(n, c, v);
        return;
      case "data":
        if (i !== "object") {
          Tc(n, "data", c);
          break;
        }
      case "src":
      case "href":
        if (c === "" && (i !== "a" || u !== "href")) {
          n.removeAttribute(u);
          break;
        }
        if (c == null || typeof c == "function" || typeof c == "symbol" || typeof c == "boolean") {
          n.removeAttribute(u);
          break;
        }
        c = Ec(c), n.setAttribute(u, c);
        break;
      case "action":
      case "formAction":
        if (typeof c == "function") {
          n.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof v == "function" && (u === "formAction" ? (i !== "input" && Qt(n, i, "name", h.name, h, null), Qt(
            n,
            i,
            "formEncType",
            h.formEncType,
            h,
            null
          ), Qt(
            n,
            i,
            "formMethod",
            h.formMethod,
            h,
            null
          ), Qt(
            n,
            i,
            "formTarget",
            h.formTarget,
            h,
            null
          )) : (Qt(n, i, "encType", h.encType, h, null), Qt(n, i, "method", h.method, h, null), Qt(n, i, "target", h.target, h, null)));
        if (c == null || typeof c == "symbol" || typeof c == "boolean") {
          n.removeAttribute(u);
          break;
        }
        c = Ec(c), n.setAttribute(u, c);
        break;
      case "onClick":
        c != null && (n.onclick = tr);
        return;
      case "onScroll":
        c != null && Nt("scroll", n);
        return;
      case "onScrollEnd":
        c != null && Nt("scrollend", n);
        return;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(a(61));
          if (u = c.__html, u != null) {
            if (h.children != null) throw Error(a(60));
            (v != null ? v.__html : void 0) !== u && (n.innerHTML = u);
          }
        }
        break;
      case "multiple":
        n.multiple = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "muted":
        n.muted = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (c == null || typeof c == "function" || typeof c == "boolean" || typeof c == "symbol") {
          n.removeAttribute("xlink:href");
          break;
        }
        u = Ec(c), n.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        c != null && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(u, c) : n.removeAttribute(u);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        c && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(u, "") : n.removeAttribute(u);
        break;
      case "capture":
      case "download":
        c === !0 ? n.setAttribute(u, "") : c !== !1 && c != null && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(u, c) : n.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        c != null && typeof c != "function" && typeof c != "symbol" && !isNaN(c) && 1 <= c ? n.setAttribute(u, c) : n.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        c == null || typeof c == "function" || typeof c == "symbol" || isNaN(c) ? n.removeAttribute(u) : n.setAttribute(u, c);
        break;
      case "popover":
        Nt("beforetoggle", n), Nt("toggle", n), wc(n, "popover", c);
        break;
      case "xlinkActuate":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          c
        );
        break;
      case "xlinkArcrole":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          c
        );
        break;
      case "xlinkRole":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          c
        );
        break;
      case "xlinkShow":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          c
        );
        break;
      case "xlinkTitle":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          c
        );
        break;
      case "xlinkType":
        Sr(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          c
        );
        break;
      case "xmlBase":
        Sr(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          c
        );
        break;
      case "xmlLang":
        Sr(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          c
        );
        break;
      case "xmlSpace":
        Sr(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          c
        );
        break;
      case "is":
        wc(n, "is", c);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = v3.get(u) || u, wc(n, u, c);
        else return;
    }
    It = !0;
  }
  function Qv(n, i, u, c, h, v) {
    switch (u) {
      case "style":
        C_(n, c, v);
        return;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(a(61));
          if (u = c.__html, u != null) {
            if (h.children != null) throw Error(a(60));
            (v != null ? v.__html : void 0) !== u && (n.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof c == "string") zi(n, c);
        else if (typeof c == "number" || typeof c == "bigint")
          zi(n, "" + c);
        else return;
        break;
      case "onScroll":
        c != null && Nt("scroll", n);
        return;
      case "onScrollEnd":
        c != null && Nt("scrollend", n);
        return;
      case "onClick":
        c != null && (n.onclick = tr);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!b_.hasOwnProperty(u))
          t: {
            if (u[0] === "o" && u[1] === "n" && (h = u.endsWith("Capture"), v = u.slice(2, h ? u.length - 7 : void 0), i = n[tn] || null, i = i != null ? i[u] : null, typeof i == "function" && n.removeEventListener(v, i, h), typeof c == "function")) {
              typeof i != "function" && i !== null && (u in n ? n[u] = null : n.hasAttribute(u) && n.removeAttribute(u)), n.addEventListener(v, c, h);
              break t;
            }
            It = !0, u in n ? n[u] = c : c === !0 ? n.setAttribute(u, "") : wc(n, u, c);
          }
        return;
    }
    It = !0;
  }
  function Ue(n, i, u) {
    switch (i) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Nt("error", n), Nt("load", n);
        var c = !1, h = !1, v;
        for (v in u)
          if (u.hasOwnProperty(v)) {
            var b = u[v];
            if (b != null)
              switch (v) {
                case "src":
                  c = !0;
                  break;
                case "srcSet":
                  h = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(a(137, i));
                default:
                  Qt(n, i, v, b, u, null);
              }
          }
        h && Qt(n, i, "srcSet", u.srcSet, u, null), c && Qt(n, i, "src", u.src, u, null);
        return;
      case "input":
        Nt("invalid", n);
        var M = v = b = h = null, R = null, G = null;
        for (c in u)
          if (u.hasOwnProperty(c)) {
            var X = u[c];
            if (X != null)
              switch (c) {
                case "name":
                  h = X;
                  break;
                case "type":
                  b = X;
                  break;
                case "checked":
                  R = X;
                  break;
                case "defaultChecked":
                  G = X;
                  break;
                case "value":
                  v = X;
                  break;
                case "defaultValue":
                  M = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(a(137, i));
                  break;
                default:
                  Qt(n, i, c, X, u, null);
              }
          }
        w_(
          n,
          v,
          M,
          R,
          G,
          b,
          h,
          !1
        );
        return;
      case "select":
        Nt("invalid", n), c = b = v = null;
        for (h in u)
          if (u.hasOwnProperty(h) && (M = u[h], M != null))
            switch (h) {
              case "value":
                v = M;
                break;
              case "defaultValue":
                b = M;
                break;
              case "multiple":
                c = M;
              default:
                Qt(n, i, h, M, u, null);
            }
        i = v, u = b, n.multiple = !!c, i != null ? qi(n, !!c, i, !1) : u != null && qi(n, !!c, u, !0);
        return;
      case "textarea":
        Nt("invalid", n), v = h = c = null;
        for (b in u)
          if (u.hasOwnProperty(b) && (M = u[b], M != null))
            switch (b) {
              case "value":
                c = M;
                break;
              case "defaultValue":
                h = M;
                break;
              case "children":
                v = M;
                break;
              case "dangerouslySetInnerHTML":
                if (M != null) throw Error(a(91));
                break;
              default:
                Qt(n, i, b, M, u, null);
            }
        E_(n, c, h, v);
        return;
      case "option":
        for (R in u)
          if (u.hasOwnProperty(R) && (c = u[R], c != null))
            switch (R) {
              case "selected":
                n.selected = c && typeof c != "function" && typeof c != "symbol";
                break;
              default:
                Qt(n, i, R, c, u, null);
            }
        return;
      case "dialog":
        Nt("beforetoggle", n), Nt("toggle", n), Nt("cancel", n), Nt("close", n);
        break;
      case "iframe":
      case "object":
        Nt("load", n);
        break;
      case "video":
      case "audio":
        for (c = 0; c < Zl.length; c++)
          Nt(Zl[c], n);
        break;
      case "image":
        Nt("error", n), Nt("load", n);
        break;
      case "details":
        Nt("toggle", n);
        break;
      case "embed":
      case "source":
      case "link":
        Nt("error", n), Nt("load", n);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (G in u)
          if (u.hasOwnProperty(G) && (c = u[G], c != null))
            switch (G) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, i));
              default:
                Qt(n, i, G, c, u, null);
            }
        return;
      default:
        if (Wh(i)) {
          for (X in u)
            u.hasOwnProperty(X) && (c = u[X], c !== void 0 && Qv(
              n,
              i,
              X,
              c,
              u,
              void 0
            ));
          return;
        }
    }
    for (M in u)
      u.hasOwnProperty(M) && (c = u[M], c != null && Qt(n, i, M, c, u, null));
  }
  var QP = {};
  function FP(n, i, u, c) {
    switch (i) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var h = null, v = null, b = null, M = null, R = null, G = null, X = null;
        for (Y in u) {
          var nt = u[Y];
          if (u.hasOwnProperty(Y) && nt != null)
            switch (Y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = nt;
              default:
                c.hasOwnProperty(Y) || Qt(n, i, Y, null, c, nt);
            }
        }
        for (var U in c) {
          var Y = c[U];
          if (nt = u[U], c.hasOwnProperty(U) && (Y != null || nt != null))
            switch (U) {
              case "type":
                Y !== nt && (It = !0), v = Y;
                break;
              case "name":
                Y !== nt && (It = !0), h = Y;
                break;
              case "checked":
                Y !== nt && (It = !0), G = Y;
                break;
              case "defaultChecked":
                Y !== nt && (It = !0), X = Y;
                break;
              case "value":
                Y !== nt && (It = !0), b = Y;
                break;
              case "defaultValue":
                Y !== nt && (It = !0), M = Y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null)
                  throw Error(a(137, i));
                break;
              default:
                Y !== nt && Qt(
                  n,
                  i,
                  U,
                  Y,
                  c,
                  nt
                );
            }
        }
        Qh(
          n,
          b,
          M,
          R,
          G,
          X,
          v,
          h
        );
        return;
      case "select":
        Y = b = M = U = null;
        for (v in u)
          if (R = u[v], u.hasOwnProperty(v) && R != null)
            switch (v) {
              case "value":
                break;
              case "multiple":
                Y = R;
              default:
                c.hasOwnProperty(v) || Qt(
                  n,
                  i,
                  v,
                  null,
                  c,
                  R
                );
            }
        for (h in c)
          if (v = c[h], R = u[h], c.hasOwnProperty(h) && (v != null || R != null))
            switch (h) {
              case "value":
                v !== R && (It = !0), U = v;
                break;
              case "defaultValue":
                v !== R && (It = !0), M = v;
                break;
              case "multiple":
                v !== R && (It = !0), b = v;
              default:
                v !== R && Qt(
                  n,
                  i,
                  h,
                  v,
                  c,
                  R
                );
            }
        i = M, u = b, c = Y, U != null ? qi(n, !!u, U, !1) : !!c != !!u && (i != null ? qi(n, !!u, i, !0) : qi(n, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        Y = U = null;
        for (M in u)
          if (h = u[M], u.hasOwnProperty(M) && h != null && !c.hasOwnProperty(M))
            switch (M) {
              case "value":
                break;
              case "children":
                break;
              default:
                Qt(n, i, M, null, c, h);
            }
        for (b in c)
          if (h = c[b], v = u[b], c.hasOwnProperty(b) && (h != null || v != null))
            switch (b) {
              case "value":
                h !== v && (It = !0), U = h;
                break;
              case "defaultValue":
                h !== v && (It = !0), Y = h;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(a(91));
                break;
              default:
                h !== v && Qt(n, i, b, h, c, v);
            }
        T_(n, U, Y);
        return;
      case "option":
        for (var ft in u)
          if (U = u[ft], u.hasOwnProperty(ft) && U != null && !c.hasOwnProperty(ft))
            switch (ft) {
              case "selected":
                n.selected = !1;
                break;
              default:
                Qt(
                  n,
                  i,
                  ft,
                  null,
                  c,
                  U
                );
            }
        for (R in c)
          if (U = c[R], Y = u[R], c.hasOwnProperty(R) && U !== Y && (U != null || Y != null))
            switch (R) {
              case "selected":
                U !== Y && (It = !0), n.selected = U && typeof U != "function" && typeof U != "symbol";
                break;
              default:
                Qt(
                  n,
                  i,
                  R,
                  U,
                  c,
                  Y
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var pt in u)
          U = u[pt], u.hasOwnProperty(pt) && U != null && !c.hasOwnProperty(pt) && Qt(n, i, pt, null, c, U);
        for (G in c)
          if (U = c[G], Y = u[G], c.hasOwnProperty(G) && U !== Y && (U != null || Y != null))
            switch (G) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(a(137, i));
                break;
              default:
                Qt(
                  n,
                  i,
                  G,
                  U,
                  c,
                  Y
                );
            }
        return;
      default:
        if (Wh(i)) {
          for (var Tt in u)
            U = u[Tt], u.hasOwnProperty(Tt) && U !== void 0 && !c.hasOwnProperty(Tt) && Qv(
              n,
              i,
              Tt,
              void 0,
              c,
              U
            );
          for (X in c)
            U = c[X], Y = u[X], !c.hasOwnProperty(X) || U === Y || U === void 0 && Y === void 0 || Qv(
              n,
              i,
              X,
              U,
              c,
              Y
            );
          return;
        }
    }
    for (var L in u)
      U = u[L], u.hasOwnProperty(L) && U != null && !c.hasOwnProperty(L) && Qt(n, i, L, null, c, U);
    for (nt in c)
      U = c[nt], Y = u[nt], !c.hasOwnProperty(nt) || U === Y || U == null && Y == null || Qt(n, i, nt, U, c, Y);
  }
  function qx(n) {
    switch (n) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function WP() {
    if (typeof performance.getEntriesByType == "function") {
      for (var n = 0, i = 0, u = performance.getEntriesByType("resource"), c = 0; c < u.length; c++) {
        var h = u[c], v = h.transferSize, b = h.initiatorType, M = h.duration;
        if (v && M && qx(b)) {
          for (b = 0, M = h.responseEnd, c += 1; c < u.length; c++) {
            var R = u[c], G = R.startTime;
            if (G > M) break;
            var X = R.transferSize, nt = R.initiatorType;
            X && qx(nt) && (R = R.responseEnd, b += X * (R < M ? 1 : (M - G) / (R - G)));
          }
          if (--c, i += 8 * (v + b) / (h.duration / 1e3), n++, 10 < n) break;
        }
      }
      if (0 < n) return i / n / 1e6;
    }
    return navigator.connection && (n = navigator.connection.downlink, typeof n == "number") ? n : 5;
  }
  var Fv = null, Wv = null;
  function Fl(n) {
    return n.nodeType === 9 ? n : n.ownerDocument;
  }
  function zx(n) {
    switch (n) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Bx(n, i) {
    if (n === 0)
      switch (i) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return n === 1 && i === "foreignObject" ? 0 : n;
  }
  function $x(n, i, u, c) {
    return u = Fl(
      u
    ).createElement(n), u[Pe] = c, u[tn] = i, Ue(u, n, i), Te(u), u;
  }
  function Jv(n, i) {
    return n === "textarea" || n === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.children == "bigint" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var ty = null;
  function JP() {
    var n = window.event;
    return n && n.type === "popstate" ? n === ty ? !1 : (ty = n, !0) : (ty = null, !1);
  }
  var ey = typeof setTimeout == "function" ? setTimeout : void 0, tq = typeof clearTimeout == "function" ? clearTimeout : void 0, Ux = typeof Promise == "function" ? Promise : void 0, Lx = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ey, eq = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ux < "u" ? function(n) {
    return Ux.resolve(null).then(n).catch(nq);
  } : ey;
  function nq(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function ba(n) {
    return n === "head";
  }
  function Ix(n, i) {
    var u = i, c = 0;
    do {
      var h = u.nextSibling;
      if (n.removeChild(u), h && h.nodeType === 8)
        if (u = h.data, u === "/$" || u === "/&") {
          if (c === 0) {
            n.removeChild(h), bu(i);
            return;
          }
          c--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          c++;
        else if (u === "html")
          cy(
            n.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = n.ownerDocument.head, cy(u);
          for (var v = u.firstChild; v; ) {
            var b = v.nextSibling, M = v.nodeName;
            v[yl] || M === "SCRIPT" || M === "STYLE" || M === "LINK" && v.rel.toLowerCase() === "stylesheet" || u.removeChild(v), v = b;
          }
        } else
          u === "body" && cy(n.ownerDocument.body);
      u = h;
    } while (u);
    bu(i);
  }
  function Hx(n, i) {
    var u = n;
    n = 0;
    do {
      var c = u.nextSibling;
      if (u.nodeType === 1 ? i ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (i ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), c && c.nodeType === 8)
        if (u = c.data, u === "/$") {
          if (n === 0) break;
          n--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || n++;
      u = c;
    } while (u);
  }
  function Gx(n, i, u) {
    if (i = CSS.escape(i) !== i ? "r-" + btoa(i).replace(/=/g, "") : i, n.style.viewTransitionName = i, u != null && (n.style.viewTransitionClass = u), u = getComputedStyle(n), u.display === "inline") {
      if (i = n.getClientRects(), i.length === 1) var c = 1;
      else
        for (var h = c = 0; h < i.length; h++) {
          var v = i[h];
          0 < v.width && 0 < v.height && c++;
        }
      c === 1 && (n = n.style, n.display = i.length === 1 ? "inline-block" : "block", n.marginTop = "-" + u.paddingTop, n.marginBottom = "-" + u.paddingBottom);
    }
  }
  function kx(n, i) {
    n = n.style, i = i.style;
    var u = i != null ? i.hasOwnProperty("viewTransitionName") ? i.viewTransitionName : i.hasOwnProperty("view-transition-name") ? i["view-transition-name"] : null : null;
    n.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = i != null ? i.hasOwnProperty("viewTransitionClass") ? i.viewTransitionClass : i.hasOwnProperty("view-transition-class") ? i["view-transition-class"] : null : null, n.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), n.display === "inline-block" && (i == null ? n.display = n.margin = "" : (u = i.display, n.display = u == null || typeof u == "boolean" ? "" : u, u = i.margin, u != null ? n.margin = u : (u = i.hasOwnProperty("marginTop") ? i.marginTop : i["margin-top"], n.marginTop = u == null || typeof u == "boolean" ? "" : u, i = i.hasOwnProperty("marginBottom") ? i.marginBottom : i["margin-bottom"], n.marginBottom = i == null || typeof i == "boolean" ? "" : i)));
  }
  function rq(n, i, u) {
    return u = u.ownerDocument.defaultView, {
      rect: n,
      abs: i.position === "absolute" || i.position === "fixed",
      clip: i.clipPath !== "none" || i.overflow !== "visible" || i.filter !== "none" || i.mask !== "none" || i.mask !== "none" || i.borderRadius !== "0px",
      view: 0 <= n.bottom && 0 <= n.right && n.top <= u.innerHeight && n.left <= u.innerWidth
    };
  }
  function ny(n) {
    var i = n.getBoundingClientRect(), u = getComputedStyle(n);
    return rq(i, u, n);
  }
  function aq(n) {
    return n.documentElement.clientHeight;
  }
  function iq(n) {
    this.addEventListener("load", n), this.addEventListener("error", n);
  }
  function uq(n, i, u, c, h, v, b, M, R) {
    var G = i.nodeType === 9 ? i : i.ownerDocument;
    try {
      var X = G.startViewTransition({
        update: function() {
          var U = G.defaultView, Y = U.navigation && U.navigation.transition, ft = G.fonts.status;
          c();
          var pt = [];
          if (ft === "loaded" && (aq(G), G.fonts.status === "loading" && pt.push(G.fonts.ready)), ft = pt.length, n !== null)
            for (var Tt = n.suspenseyImages, L = 0, q = 0; q < Tt.length; q++) {
              var k = Tt[q];
              if (!k.complete) {
                var et = k.getBoundingClientRect();
                if (0 < et.bottom && 0 < et.right && et.top < U.innerHeight && et.left < U.innerWidth) {
                  if (L += sA(k), L > Bf) {
                    pt.length = ft;
                    break;
                  }
                  k = new Promise(
                    iq.bind(k)
                  ), pt.push(k);
                }
              }
            }
          if (0 < pt.length)
            return U = Promise.race([
              Promise.all(pt),
              new Promise(function(vt) {
                return setTimeout(vt, 500);
              })
            ]).then(h, h), (Y ? Promise.allSettled([Y.finished, U]) : U).then(v, v);
          if (h(), Y)
            return Y.finished.then(
              v,
              v
            );
          v();
        },
        types: u
      });
      G.__reactViewTransition = X;
      var nt = [];
      return X.ready.then(
        function() {
          for (var U = G.documentElement.getAnimations({
            subtree: !0
          }), Y = 0; Y < U.length; Y++) {
            var ft = U[Y], pt = ft.effect, Tt = pt.pseudoElement;
            if (Tt != null && Tt.startsWith("::view-transition")) {
              nt.push(ft), ft = pt.getKeyframes();
              for (var L = Tt = void 0, q = !0, k = 0; k < ft.length; k++) {
                var et = ft[k], vt = et.width;
                if (Tt === void 0) Tt = vt;
                else if (Tt !== vt) {
                  q = !1;
                  break;
                }
                if (vt = et.height, L === void 0) L = vt;
                else if (L !== vt) {
                  q = !1;
                  break;
                }
                delete et.width, delete et.height, et.transform === "none" && delete et.transform;
              }
              q && Tt !== void 0 && L !== void 0 && (pt.setKeyframes(ft), q = getComputedStyle(
                pt.target,
                pt.pseudoElement
              ), q.width !== Tt || q.height !== L) && (q = ft[0], q.width = Tt, q.height = L, q = ft[ft.length - 1], q.width = Tt, q.height = L, pt.setKeyframes(ft));
            }
          }
          b();
        },
        function(U) {
          G.__reactViewTransition === X && (G.__reactViewTransition = null);
          try {
            if (typeof U == "object" && U !== null)
              switch (U.name) {
                case "InvalidStateError":
                  (U.message === "View transition was skipped because document visibility state is hidden." || U.message === "Skipping view transition because document visibility state has become hidden." || U.message === "Skipping view transition because viewport size changed." || U.message === "Transition was aborted because of invalid state") && (U = null);
              }
            U !== null && R(U);
          } finally {
            c(), h(), b();
          }
        }
      ), X.finished.finally(function() {
        for (var U = 0; U < nt.length; U++)
          nt[U].cancel();
        G.__reactViewTransition === X && (G.__reactViewTransition = null), M();
      }), X;
    } catch {
      return c(), h(), b(), null;
    }
  }
  function oi(n, i) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + n + "(" + i + ")";
  }
  oi.prototype.animate = function(n, i) {
    return i = typeof i == "number" ? { duration: i } : j({}, i), i.pseudoElement = this._selector, this._scope.animate(n, i);
  }, oi.prototype.getAnimations = function() {
    for (var n = this._scope, i = this._selector, u = n.getAnimations({ subtree: !0 }), c = [], h = 0; h < u.length; h++) {
      var v = u[h].effect;
      v !== null && v.target === n && v.pseudoElement === i && c.push(u[h]);
    }
    return c;
  }, oi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Yx(n) {
    return {
      name: n,
      group: new oi("group", n),
      imagePair: new oi("image-pair", n),
      old: new oi("old", n),
      new: new oi("new", n)
    };
  }
  function gn(n) {
    this._fragmentFiber = n, this._observers = this._eventListeners = null;
  }
  gn.prototype.addEventListener = function(n, i, u) {
    var c = null, h = null;
    if (!(u != null && typeof u != "boolean" && (c = u.signal || null, c !== null && c.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var v = this._eventListeners;
      if (Vx(v, n, i, u) === -1) {
        var b = this, M = i;
        u != null && typeof u != "boolean" && u.once === !0 && (M = function(R) {
          b.removeEventListener(
            n,
            i,
            u
          ), typeof i == "function" ? i.call(this, R) : i.handleEvent(R);
        }), c !== null && (h = b.removeEventListener.bind(
          b,
          n,
          i,
          u
        ), c.addEventListener("abort", h, { once: !0 }), h = c.removeEventListener.bind(c, "abort", h)), c = du(u), v.push({
          type: n,
          listener: i,
          optionsOrUseCapture: u,
          attachedListener: M,
          cleanup: h
        }), p(
          this._fragmentFiber.child,
          !1,
          lq,
          n,
          M,
          c
        );
      }
      this._eventListeners = v;
    }
  };
  function lq(n, i, u, c) {
    return _(n).addEventListener(
      i,
      u,
      c
    ), !1;
  }
  gn.prototype.removeEventListener = function(n, i, u) {
    var c = this._eventListeners;
    if (c !== null && (i = Vx(
      c,
      n,
      i,
      u
    ), i !== -1)) {
      var h = c[i];
      u = h.attachedListener;
      var v = h.cleanup;
      h = du(h.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        oq,
        n,
        u,
        h
      ), c.splice(i, 1), v !== null && v();
    }
  };
  function oq(n, i, u, c) {
    return _(n).removeEventListener(
      i,
      u,
      c
    ), !1;
  }
  function du(n) {
    return n != null && typeof n != "boolean" && (n.once === !0 || n.signal instanceof AbortSignal) ? { capture: n.capture, passive: n.passive } : n;
  }
  function Xx(n) {
    return n == null ? "c=0" : typeof n == "boolean" ? "c=" + (n ? "1" : "0") : "c=" + (n.capture ? "1" : "0");
  }
  function Vx(n, i, u, c) {
    if (n.length === 0) return -1;
    c = Xx(c);
    for (var h = 0; h < n.length; h++) {
      var v = n[h];
      if (v.type === i && v.listener === u && Xx(v.optionsOrUseCapture) === c)
        return h;
    }
    return -1;
  }
  gn.prototype.dispatchEvent = function(n) {
    var i = g(
      this._fragmentFiber
    );
    if (i === null) return !0;
    i = _(i);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !n.bubbles) {
      var c = i.nodeType === 9 ? i.createComment("") : document.createTextNode("");
      if (u)
        for (var h = 0; h < u.length; h++) {
          var v = u[h];
          c.addEventListener(
            v.type,
            v.attachedListener,
            du(v.optionsOrUseCapture)
          );
        }
      if (i.appendChild(c), n = c.dispatchEvent(n), u)
        for (h = 0; h < u.length; h++)
          v = u[h], c.removeEventListener(
            v.type,
            v.attachedListener,
            du(v.optionsOrUseCapture)
          );
      return i.removeChild(c), n;
    }
    return i.dispatchEvent(n);
  }, gn.prototype.focus = function(n) {
    p(
      this._fragmentFiber.child,
      !0,
      Kx,
      n,
      void 0,
      void 0
    );
  };
  function Kx(n, i) {
    return n.tag === 6 ? !1 : (n = _(n), _q(n, i));
  }
  gn.prototype.focusLast = function(n) {
    var i = [];
    p(
      this._fragmentFiber.child,
      !0,
      ry,
      i,
      void 0,
      void 0
    );
    for (var u = i.length - 1; 0 <= u && !Kx(i[u], n); u--) ;
  };
  function ry(n, i) {
    return i.push(n), !1;
  }
  gn.prototype.blur = function() {
    var n = g(
      this._fragmentFiber
    );
    n !== null && (n = _(n), n = Fl(n).activeElement, n !== null && p(
      this._fragmentFiber.child,
      !1,
      cq,
      n,
      void 0,
      void 0
    ));
  };
  function cq(n, i) {
    return n.tag === 6 ? !1 : (n = _(n), n === i || n.contains(i) ? (i.blur(), !0) : !1);
  }
  gn.prototype.observeUsing = function(n) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(n), p(
      this._fragmentFiber.child,
      !1,
      fq,
      n,
      void 0,
      void 0
    );
  };
  function fq(n, i) {
    return n.tag === 6 || (n = _(n), i.observe(n)), !1;
  }
  gn.prototype.unobserveUsing = function(n) {
    var i = this._observers;
    if (i !== null && i.has(n)) {
      i.delete(n), p(
        this._fragmentFiber.child,
        !1,
        sq,
        n,
        void 0,
        void 0
      );
      for (var u = i = 0; u < Xn.length; u++) {
        var c = Xn[u];
        c.fragmentInstance === this && c.observer === n ? n.unobserve(c.instance) : Xn[i++] = c;
      }
      Xn.length = i;
    }
  };
  function sq(n, i) {
    return n.tag === 6 || (n = _(n), i.unobserve(n)), !1;
  }
  var Xn = [], ay = !1;
  function hq(n, i, u) {
    Xn.push({
      fragmentInstance: n,
      observer: i,
      instance: u
    }), ay || (ay = !0, Sq(function() {
      ay = !1;
      var c = Xn;
      Xn = [];
      for (var h = 0; h < c.length; h++) {
        var v = c[h];
        v.observer.unobserve(v.instance);
      }
    }));
  }
  gn.prototype.getClientRects = function() {
    var n = [];
    return p(
      this._fragmentFiber.child,
      !1,
      dq,
      n,
      void 0,
      void 0
    ), n;
  };
  function dq(n, i) {
    if (n.tag === 6) {
      n = n.stateNode;
      var u = n.ownerDocument.createRange();
      u.selectNodeContents(n), i.push.apply(i, u.getClientRects());
    } else
      n = _(n), i.push.apply(i, n.getClientRects());
    return !1;
  }
  gn.prototype.getRootNode = function(n) {
    var i = g(
      this._fragmentFiber
    );
    return i === null ? this : _(i).getRootNode(n);
  }, gn.prototype.compareDocumentPosition = function(n) {
    var i = g(
      this._fragmentFiber
    );
    if (i === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    p(
      this._fragmentFiber.child,
      !1,
      ry,
      u,
      void 0,
      void 0
    );
    var c = _(i);
    if (u.length === 0) {
      if (u = c, S(this._fragmentFiber)) {
        t: {
          for (i = this._fragmentFiber.return; i !== null; ) {
            if (i.tag === 4) {
              i = i.stateNode.containerInfo;
              break t;
            }
            if (i.tag === 3 || i.tag === 5 || i.tag === 27)
              break;
            i = i.return;
          }
          i = null;
        }
        i != null && (u = i);
      }
      i = this._fragmentFiber;
      var h = c = u.compareDocumentPosition(n);
      return u === n ? h = Node.DOCUMENT_POSITION_CONTAINS : c & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = x(i)[1], u === null ? h = Node.DOCUMENT_POSITION_PRECEDING : (n = _(u).compareDocumentPosition(
        n
      ), h = n === 0 || n & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), h |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    i = _(u[0]), h = _(u[u.length - 1]);
    var v = S(this._fragmentFiber) ? i.parentElement : c;
    if (v == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    c = v.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY, v = v.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var b = i.compareDocumentPosition(n), M = h.compareDocumentPosition(n), R = b & Node.DOCUMENT_POSITION_CONTAINED_BY || M & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return M = c && v && b & Node.DOCUMENT_POSITION_FOLLOWING && M & Node.DOCUMENT_POSITION_PRECEDING, i = c && i === n || v && h === n || R || M ? Node.DOCUMENT_POSITION_CONTAINED_BY : !c && i === n || !v && h === n ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : b, i & Node.DOCUMENT_POSITION_DISCONNECTED || i & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || vq(
      i,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      n
    ) ? i : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function vq(n, i, u, c, h) {
    var v = Ia(h);
    if (n & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!v)
        t: {
          for (; v !== null; ) {
            if (v.tag === 7 && (v === i || v.alternate === i)) {
              u = !0;
              break t;
            }
            v = v.return;
          }
          u = !1;
        }
      return u;
    }
    if (n & Node.DOCUMENT_POSITION_CONTAINS) {
      if (v === null)
        return v = h.ownerDocument, h === v || h === v.documentElement || h === v.body;
      t: {
        for (v = i, i = g(i); v !== null; ) {
          if (!(v.tag !== 5 && v.tag !== 3 && v.tag !== 27 || v !== i && v.alternate !== i)) {
            v = !0;
            break t;
          }
          v = v.return;
        }
        v = !1;
      }
      return v;
    }
    return n & Node.DOCUMENT_POSITION_PRECEDING ? ((i = !!v) && !(i = v === u) && (i = w(
      u,
      v,
      A
    ), i === null ? i = !1 : (p(
      i,
      !0,
      C,
      v,
      u
    ), v = T, T = null, i = v !== null)), i) : n & Node.DOCUMENT_POSITION_FOLLOWING ? ((i = !!v) && !(i = v === c) && (i = w(
      c,
      v,
      A
    ), i === null ? i = !1 : (p(
      i,
      !0,
      N,
      v,
      c
    ), v = T, E = T = null, i = v !== null)), i) : !1;
  }
  function Zx(n, i) {
    var u = n.ownerDocument.createRange();
    u.selectNodeContents(n), n = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + n.left,
      i ? window.scrollY + n.top : window.scrollY + n.bottom - window.innerHeight
    );
  }
  gn.prototype.scrollIntoView = function(n) {
    if (typeof n == "object") throw Error(a(566));
    var i = [];
    p(
      this._fragmentFiber.child,
      !1,
      ry,
      i,
      void 0,
      void 0
    );
    var u = n !== !1;
    if (i.length === 0) {
      var c = x(
        this._fragmentFiber
      );
      if (c = u ? c[1] || c[0] || g(this._fragmentFiber) : c[0] || c[1], c === null) return;
      if (c.tag === 6) {
        n = _(c), Zx(n, u);
        return;
      }
      if (c = _(c), c.nodeType !== 9) {
        if (c.nodeType === 11) {
          u = "host" in c ? c.host : null, u !== null && u.scrollIntoView(n);
          return;
        }
        c.scrollIntoView(n);
      }
    }
    for (c = u ? i.length - 1 : 0; c !== (u ? -1 : i.length); ) {
      var h = i[c];
      h.tag === 6 ? (h = _(h), Zx(h, u)) : _(h).scrollIntoView(n), c += u ? -1 : 1;
    }
  };
  function yq(n, i) {
    return n = _(n), Qx(n, i), !1;
  }
  function Qx(n, i) {
    n.reactFragments == null && (n.reactFragments = /* @__PURE__ */ new Set()), n.reactFragments.add(i);
  }
  function Fx(n, i) {
    var u = i._eventListeners;
    if (u !== null)
      for (var c = 0; c < u.length; c++) {
        var h = u[c];
        n.addEventListener(
          h.type,
          h.attachedListener,
          du(h.optionsOrUseCapture)
        );
      }
    n.nodeType !== 3 && (u = i._observers, u !== null && u.forEach(function(v) {
      for (var b = 0, M = 0; M < Xn.length; M++) {
        var R = Xn[M];
        (R.fragmentInstance !== i || R.observer !== v || R.instance !== n) && (Xn[b++] = R);
      }
      Xn.length = b, v.observe(n);
    }), Qx(n, i));
  }
  function pq(n, i) {
    var u = i._eventListeners;
    if (u !== null)
      for (var c = 0; c < u.length; c++) {
        var h = u[c];
        n.removeEventListener(
          h.type,
          h.attachedListener,
          du(h.optionsOrUseCapture)
        );
      }
    n.nodeType !== 3 && (u = i._observers, u !== null && u.forEach(function(v) {
      typeof v.rootMargin == "string" ? hq(
        i,
        v,
        n
      ) : v.unobserve(n);
    }), n.reactFragments != null && n.reactFragments.delete(i));
  }
  function iy(n) {
    var i = n.firstChild;
    for (i && i.nodeType === 10 && (i = i.nextSibling); i; ) {
      var u = i;
      switch (i = i.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          iy(u), Ac(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      n.removeChild(u);
    }
  }
  function mq(n, i, u, c) {
    for (; n.nodeType === 1; ) {
      var h = u;
      if (n.nodeName.toLowerCase() !== i.toLowerCase()) {
        if (!c && (n.nodeName !== "INPUT" || n.type !== "hidden"))
          break;
      } else if (c) {
        if (!n[yl])
          switch (i) {
            case "meta":
              if (!n.hasAttribute("itemprop")) break;
              return n;
            case "link":
              if (v = n.getAttribute("rel"), v === "stylesheet" && n.hasAttribute("data-precedence"))
                break;
              if (v !== h.rel || n.getAttribute("href") !== (h.href == null || h.href === "" ? null : h.href) || n.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin) || n.getAttribute("title") !== (h.title == null ? null : h.title))
                break;
              return n;
            case "style":
              if (n.hasAttribute("data-precedence")) break;
              return n;
            case "script":
              if (v = n.getAttribute("src"), (v !== (h.src == null ? null : h.src) || n.getAttribute("type") !== (h.type == null ? null : h.type) || n.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin)) && v && n.hasAttribute("async") && !n.hasAttribute("itemprop"))
                break;
              return n;
            default:
              return n;
          }
      } else if (i === "input" && n.type === "hidden") {
        var v = h.name == null ? null : "" + h.name;
        if (h.type === "hidden" && n.getAttribute("name") === v)
          return n;
      } else return n;
      if (n = Nn(n.nextSibling), n === null) break;
    }
    return null;
  }
  function gq(n, i, u) {
    if (i === "") return null;
    for (; n.nodeType !== 3; )
      if ((n.nodeType !== 1 || n.nodeName !== "INPUT" || n.type !== "hidden") && !u || (n = Nn(n.nextSibling), n === null)) return null;
    return n;
  }
  function Wx(n, i) {
    for (; n.nodeType !== 8; )
      if ((n.nodeType !== 1 || n.nodeName !== "INPUT" || n.type !== "hidden") && !i || (n = Nn(n.nextSibling), n === null)) return null;
    return n;
  }
  function uy(n) {
    return n.data === "$?" || n.data === "$~";
  }
  function ly(n) {
    return n.data === "$!" || n.data === "$?" && n.ownerDocument.readyState !== "loading";
  }
  function bq(n, i) {
    var u = n.ownerDocument;
    if (n.data === "$~") n._reactRetry = i;
    else if (n.data !== "$?" || u.readyState !== "loading")
      i();
    else {
      var c = function() {
        i(), u.removeEventListener("DOMContentLoaded", c);
      };
      u.addEventListener("DOMContentLoaded", c), n._reactRetry = c;
    }
  }
  function Nn(n) {
    for (; n != null; n = n.nextSibling) {
      var i = n.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (i = n.data, i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&" || i === "F!" || i === "F")
          break;
        if (i === "/$" || i === "/&") return null;
      }
    }
    return n;
  }
  var oy = null;
  function Jx(n) {
    n = n.nextSibling;
    for (var i = 0; n; ) {
      if (n.nodeType === 8) {
        var u = n.data;
        if (u === "/$" || u === "/&") {
          if (i === 0)
            return Nn(n.nextSibling);
          i--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || i++;
      }
      n = n.nextSibling;
    }
    return null;
  }
  function tA(n) {
    n = n.previousSibling;
    for (var i = 0; n; ) {
      if (n.nodeType === 8) {
        var u = n.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (i === 0) return n;
          i--;
        } else u !== "/$" && u !== "/&" || i++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  function _q(n, i) {
    function u() {
      c = !0;
    }
    if (n.ownerDocument.activeElement === n) return !0;
    var c = !1;
    try {
      n.ownerDocument.addEventListener("focus", u, !0), (n.focus || HTMLElement.prototype.focus).call(n, i);
    } finally {
      n.ownerDocument.removeEventListener("focus", u, !0);
    }
    return c;
  }
  function Sq(n) {
    Lx(function() {
      Lx(function(i) {
        return n(i);
      });
    });
  }
  function eA(n, i, u) {
    switch (i = Fl(u), n) {
      case "html":
        if (n = i.documentElement, !n) throw Error(a(452));
        return n;
      case "head":
        if (n = i.head, !n) throw Error(a(453));
        return n;
      case "body":
        if (n = i.body, !n) throw Error(a(454));
        return n;
      default:
        throw Error(a(451));
    }
  }
  function nA(n, i, u) {
    for (var c in u) {
      var h = u[c];
      u.hasOwnProperty(c) && h != null && Qt(n, i, c, null, QP, h);
    }
    u.dangerouslySetInnerHTML != null && (n.textContent = ""), n.onclick === tr && (n.onclick = null), Ac(n);
  }
  function cy(n) {
    for (var i = n.attributes; i.length; )
      n.removeAttributeNode(i[0]);
    Ac(n);
  }
  var Dn = /* @__PURE__ */ new Map(), rA = /* @__PURE__ */ new Set();
  function Wl(n) {
    if (typeof n.getRootNode == "function") {
      var i = n.getRootNode();
      if (i.nodeType === 9 || i.nodeType === 11) return i;
    }
    return n.nodeType === 9 ? n : n.ownerDocument;
  }
  var Pr = F.d;
  F.d = {
    f: Oq,
    r: xq,
    D: Aq,
    C: wq,
    L: Tq,
    m: Eq,
    X: Cq,
    S: Mq,
    M: jq
  };
  function Oq() {
    var n = Pr.f(), i = Mf();
    return n || i;
  }
  function xq(n) {
    var i = Di(n);
    i !== null && i.tag === 5 && i.type === "form" ? iO(i) : Pr.r(n);
  }
  var vu = typeof document > "u" ? null : document;
  function aA(n, i, u) {
    var c = vu;
    if (c && typeof i == "string" && i) {
      var h = An(i);
      h = 'link[rel="' + n + '"][href="' + h + '"]', typeof u == "string" && (h += '[crossorigin="' + u + '"]'), rA.has(h) || (rA.add(h), n = { rel: n, crossOrigin: u, href: i }, c.querySelector(h) === null && (i = c.createElement("link"), Ue(i, "link", n), Te(i), c.head.appendChild(i)));
    }
  }
  function Aq(n) {
    Pr.D(n), aA("dns-prefetch", n, null);
  }
  function wq(n, i) {
    Pr.C(n, i), aA("preconnect", n, i);
  }
  function Tq(n, i, u) {
    Pr.L(n, i, u);
    var c = vu;
    if (c && n && i) {
      var h = 'link[rel="preload"][as="' + An(i) + '"]';
      i === "image" && u && u.imageSrcSet ? (h += '[imagesrcset="' + An(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (h += '[imagesizes="' + An(
        u.imageSizes
      ) + '"]')) : h += '[href="' + An(n) + '"]';
      var v = h;
      switch (i) {
        case "style":
          v = yu(n);
          break;
        case "script":
          v = pu(n);
      }
      if (!(Dn.has(v) || (n = j(
        {
          rel: "preload",
          href: i === "image" && u && u.imageSrcSet ? void 0 : n,
          as: i
        },
        u
      ), Dn.set(v, n), c.querySelector(h) !== null || i === "style" && c.querySelector(Jl(v)) || i === "script" && c.querySelector(to(v))))) {
        var b = c.createElement("link");
        Ue(b, "link", n), i === "style" && (b[xc] = !0, b.onload = b.onerror = function() {
          m_(b);
        }), Te(b), c.head.appendChild(b);
      }
    }
  }
  function Eq(n, i) {
    Pr.m(n, i);
    var u = vu;
    if (u && n) {
      var c = i && typeof i.as == "string" ? i.as : "script", h = 'link[rel="modulepreload"][as="' + An(c) + '"][href="' + An(n) + '"]', v = h;
      switch (c) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          v = pu(n);
      }
      if (!Dn.has(v) && (n = j({ rel: "modulepreload", href: n }, i), Dn.set(v, n), u.querySelector(h) === null)) {
        switch (c) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(to(v)))
              return;
        }
        c = u.createElement("link"), Ue(c, "link", n), Te(c), u.head.appendChild(c);
      }
    }
  }
  function Mq(n, i, u) {
    Pr.S(n, i, u);
    var c = vu;
    if (c && n) {
      var h = Ri(c).hoistableStyles, v = yu(n);
      i = i || "default";
      var b = h.get(v);
      if (!b) {
        var M = { loading: 0, preload: null };
        if (b = c.querySelector(
          Jl(v)
        ))
          M.loading = 5;
        else {
          n = j(
            { rel: "stylesheet", href: n, "data-precedence": i },
            u
          ), (u = Dn.get(v)) && fy(n, u);
          var R = b = c.createElement("link");
          Te(R), Ue(R, "link", n), R._p = new Promise(function(G, X) {
            R.onload = G, R.onerror = X;
          }), R.addEventListener("load", function() {
            M.loading |= 1;
          }), R.addEventListener("error", function() {
            M.loading |= 2;
          }), M.loading |= 4, qf(b, i, c);
        }
        b = {
          type: "stylesheet",
          instance: b,
          count: 1,
          state: M
        }, h.set(v, b);
      }
    }
  }
  function Cq(n, i) {
    Pr.X(n, i);
    var u = vu;
    if (u && n) {
      var c = Ri(u).hoistableScripts, h = pu(n), v = c.get(h);
      v || (v = u.querySelector(to(h)), v || (n = j({ src: n, async: !0 }, i), (i = Dn.get(h)) && sy(n, i), v = u.createElement("script"), Te(v), Ue(v, "link", n), u.head.appendChild(v)), v = {
        type: "script",
        instance: v,
        count: 1,
        state: null
      }, c.set(h, v));
    }
  }
  function jq(n, i) {
    Pr.M(n, i);
    var u = vu;
    if (u && n) {
      var c = Ri(u).hoistableScripts, h = pu(n), v = c.get(h);
      v || (v = u.querySelector(to(h)), v || (n = j({ src: n, async: !0, type: "module" }, i), (i = Dn.get(h)) && sy(n, i), v = u.createElement("script"), Te(v), Ue(v, "link", n), u.head.appendChild(v)), v = {
        type: "script",
        instance: v,
        count: 1,
        state: null
      }, c.set(h, v));
    }
  }
  function iA(n, i, u, c) {
    var h = (h = Ge.current) ? Wl(h) : null;
    if (!h) throw Error(a(446));
    switch (n) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = yu(u.href), i = Ri(
          h
        ).hoistableStyles, c = i.get(u), c || (c = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, i.set(u, c)), c) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          n = yu(u.href);
          var v = Ri(
            h
          ).hoistableStyles, b = v.get(n);
          if (b || (h = h.ownerDocument || h, b = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, v.set(n, b), (v = h.querySelector(
            Jl(n)
          )) ? v._p || (b.instance = v, b.state.loading = 5) : (v = Dn.get(n), v || (v = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Dn.set(n, v)), Nq(
            h,
            n,
            v,
            b.state
          ))), i && c === null)
            throw Error(a(528, ""));
          return b;
        }
        if (i && c !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return i = u.async, u = u.src, typeof u == "string" && i && typeof i != "function" && typeof i != "symbol" ? (u = pu(u), i = Ri(
          h
        ).hoistableScripts, c = i.get(u), c || (c = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, i.set(u, c)), c) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(a(444, n));
    }
  }
  function yu(n) {
    return 'href="' + An(n) + '"';
  }
  function Jl(n) {
    return 'link[rel="stylesheet"][' + n + "]";
  }
  function uA(n) {
    return j({}, n, {
      "data-precedence": n.precedence,
      precedence: null
    });
  }
  function Nq(n, i, u, c) {
    if (i = n.querySelector(
      'link[rel="preload"][as="style"][' + i + "]"
    )) {
      if (i[xc] !== !0) {
        c.loading = 1;
        return;
      }
    } else
      i = n.createElement("link"), i[xc] = !0, i.onload = i.onerror = m_.bind(null, i), Ue(i, "link", u), Te(i), n.head.appendChild(i);
    c.preload = i, i.addEventListener("load", function() {
      return c.loading |= 1;
    }), i.addEventListener("error", function() {
      return c.loading |= 2;
    });
  }
  function pu(n) {
    return '[src="' + An(n) + '"]';
  }
  function to(n) {
    return "script[async]" + n;
  }
  function lA(n, i, u) {
    if (i.count++, i.instance === null)
      switch (i.type) {
        case "style":
          var c = n.querySelector(
            'style[data-href~="' + An(u.href) + '"]'
          );
          if (c)
            return i.instance = c, Te(c), c;
          var h = j({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return c = (n.ownerDocument || n).createElement(
            "style"
          ), Te(c), Ue(c, "style", h), qf(c, u.precedence, n), i.instance = c;
        case "stylesheet":
          h = yu(u.href);
          var v = n.querySelector(
            Jl(h)
          );
          if (v)
            return i.state.loading |= 4, i.instance = v, Te(v), v;
          c = uA(u), (h = Dn.get(h)) && fy(c, h), v = (n.ownerDocument || n).createElement("link"), Te(v);
          var b = v;
          return b._p = new Promise(function(M, R) {
            b.onload = M, b.onerror = R;
          }), Ue(v, "link", c), i.state.loading |= 4, qf(v, u.precedence, n), i.instance = v;
        case "script":
          return v = pu(u.src), (h = n.querySelector(
            to(v)
          )) ? (i.instance = h, Te(h), h) : (c = u, (h = Dn.get(v)) && (c = j({}, u), sy(c, h)), n = n.ownerDocument || n, h = n.createElement("script"), Te(h), Ue(h, "link", c), n.head.appendChild(h), i.instance = h);
        case "void":
          return null;
        default:
          throw Error(a(443, i.type));
      }
    else
      i.type === "stylesheet" && (i.state.loading & 4) === 0 && (c = i.instance, i.state.loading |= 4, qf(c, u.precedence, n));
    return i.instance;
  }
  function qf(n, i, u) {
    for (var c = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), h = c.length ? c[c.length - 1] : null, v = h, b = 0; b < c.length; b++) {
      var M = c[b];
      if (M.dataset.precedence === i) v = M;
      else if (v !== h) break;
    }
    v ? v.parentNode.insertBefore(n, v.nextSibling) : (i = u.nodeType === 9 ? u.head : u, i.insertBefore(n, i.firstChild));
  }
  function fy(n, i) {
    n.crossOrigin == null && (n.crossOrigin = i.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = i.referrerPolicy), n.title == null && (n.title = i.title);
  }
  function sy(n, i) {
    n.crossOrigin == null && (n.crossOrigin = i.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = i.referrerPolicy), n.integrity == null && (n.integrity = i.integrity);
  }
  var zf = null;
  function oA(n, i, u) {
    if (zf === null) {
      var c = /* @__PURE__ */ new Map(), h = zf = /* @__PURE__ */ new Map();
      h.set(u, c);
    } else
      h = zf, c = h.get(u), c || (c = /* @__PURE__ */ new Map(), h.set(u, c));
    if (c.has(n)) return c;
    for (c.set(n, null), u = u.getElementsByTagName(n), h = 0; h < u.length; h++) {
      var v = u[h];
      if (!(v[yl] || v[Pe] || n === "link" && v.getAttribute("rel") === "stylesheet") && v.namespaceURI !== "http://www.w3.org/2000/svg") {
        var b = v.getAttribute(i) || "";
        b = n + b;
        var M = c.get(b);
        M ? M.push(v) : c.set(b, [v]);
      }
    }
    return c;
  }
  function hy(n, i, u) {
    n = n.ownerDocument || n, n.head.insertBefore(
      u,
      i === "title" ? n.querySelector("head > title") : null
    );
  }
  function Dq(n, i, u) {
    if (u === 1 || i.itemProp != null) return !1;
    switch (n) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof i.precedence != "string" || typeof i.href != "string" || i.href === "")
          break;
        return !0;
      case "link":
        if (typeof i.rel != "string" || typeof i.href != "string" || i.href === "" || i.onLoad || i.onError)
          break;
        switch (i.rel) {
          case "stylesheet":
            return n = i.disabled, typeof i.precedence == "string" && n == null;
          default:
            return !0;
        }
      case "script":
        if (i.async && typeof i.async != "function" && typeof i.async != "symbol" && !i.onLoad && !i.onError && i.src && typeof i.src == "string")
          return !0;
    }
    return !1;
  }
  function cA(n, i) {
    return n === "img" && i.src != null && i.src !== "" && i.onLoad == null && i.loading !== "lazy";
  }
  function fA(n) {
    return !(n.type === "stylesheet" && (n.state.loading & 3) === 0);
  }
  function sA(n) {
    return (n.width || 100) * (n.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function hA(n, i) {
    typeof i.decode == "function" && (n.imgCount++, i.complete || (n.imgBytes += sA(i), n.suspenseyImages.push(i)), n = qq.bind(n), i.decode().then(n, n));
  }
  function Rq(n, i, u, c) {
    if (u.type === "stylesheet" && (typeof c.media != "string" || matchMedia(c.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var h = yu(c.href), v = i.querySelector(
          Jl(h)
        );
        if (v) {
          i = v._p, i !== null && typeof i == "object" && typeof i.then == "function" && (n.count++, n = eo.bind(n), i.then(n, n)), u.state.loading |= 4, u.instance = v, Te(v);
          return;
        }
        v = i.ownerDocument || i, c = uA(c), (h = Dn.get(h)) && fy(c, h), v = v.createElement("link"), Te(v);
        var b = v;
        b._p = new Promise(function(M, R) {
          b.onload = M, b.onerror = R;
        }), Ue(v, "link", c), u.instance = v;
      }
      n.stylesheets === null && (n.stylesheets = /* @__PURE__ */ new Map()), n.stylesheets.set(u, i), (i = u.state.preload) && (u.state.loading & 3) === 0 && (n.count++, u = eo.bind(n), i.addEventListener("load", u), i.addEventListener("error", u));
    }
  }
  var Bf = 0;
  function Pq(n, i) {
    return n.stylesheets && n.count === 0 && Uf(n, n.stylesheets), 0 < n.count || 0 < n.imgCount ? function(u) {
      var c = setTimeout(function() {
        if (n.stylesheets && Uf(n, n.stylesheets), n.unsuspend) {
          var v = n.unsuspend;
          n.unsuspend = null, v();
        }
      }, 6e4 + i);
      0 < n.imgBytes && Bf === 0 && (Bf = 62500 * WP());
      var h = setTimeout(
        function() {
          if (n.waitingForImages = !1, n.count === 0 && (n.stylesheets && Uf(n, n.stylesheets), n.unsuspend)) {
            var v = n.unsuspend;
            n.unsuspend = null, v();
          }
        },
        (n.imgBytes > Bf ? 50 : 800) + i
      );
      return n.unsuspend = u, function() {
        n.unsuspend = null, clearTimeout(c), clearTimeout(h);
      };
    } : null;
  }
  function dA(n) {
    if (n.count === 0 && (n.imgCount === 0 || !n.waitingForImages)) {
      if (n.stylesheets) Uf(n, n.stylesheets);
      else if (n.unsuspend) {
        var i = n.unsuspend;
        n.unsuspend = null, i();
      }
    }
  }
  function eo() {
    this.count--, dA(this);
  }
  function qq() {
    this.imgCount--, dA(this);
  }
  var $f = null;
  function Uf(n, i) {
    n.stylesheets = null, n.unsuspend !== null && (n.count++, $f = /* @__PURE__ */ new Map(), i.forEach(zq, n), $f = null, eo.call(n));
  }
  function zq(n, i) {
    if (!(i.state.loading & 4)) {
      var u = $f.get(n);
      if (u) var c = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), $f.set(n, u);
        for (var h = n.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), v = 0; v < h.length; v++) {
          var b = h[v];
          (b.nodeName === "LINK" || b.getAttribute("media") !== "not all") && (u.set(b.dataset.precedence, b), c = b);
        }
        c && u.set(null, c);
      }
      h = i.instance, b = h.getAttribute("data-precedence"), v = u.get(b) || c, v === c && u.set(null, h), u.set(b, h), this.count++, c = eo.bind(this), h.addEventListener("load", c), h.addEventListener("error", c), v ? v.parentNode.insertBefore(h, v.nextSibling) : (n = n.nodeType === 9 ? n.head : n, n.insertBefore(h, n.firstChild)), i.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: Ut,
    _currentValue2: Ut,
    _threadCount: 0
  };
  function Bq(n, i, u, c, h, v, b, M, R) {
    this.tag = 1, this.containerInfo = n, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Xh(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xh(0), this.hiddenUpdates = Xh(null), this.identifierPrefix = c, this.onUncaughtError = h, this.onCaughtError = v, this.onRecoverableError = b, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = R, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function vA(n, i, u, c, h, v, b, M, R, G, X, nt) {
    return n = new Bq(
      n,
      i,
      u,
      b,
      R,
      G,
      X,
      nt,
      M
    ), i = 1, v === !0 && (i |= 24), v = en(3, null, null, i), n.current = v, v.stateNode = n, i = Ed(), i.refCount++, n.pooledCache = i, i.refCount++, v.memoizedState = {
      element: c,
      isDehydrated: u,
      cache: i
    }, Nd(v), n;
  }
  function yA(n) {
    return n ? (n = Gi, n) : Gi;
  }
  function pA(n, i, u, c, h, v) {
    h = yA(h), c.context === null ? c.context = h : c.pendingContext = h, c = la(i), c.payload = { element: u }, v = v === void 0 ? null : v, v !== null && (c.callback = v), u = oa(n, c, i), u !== null && (un(u, n, i), Dl(u, n, i));
  }
  function mA(n, i) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var u = n.retryLane;
      n.retryLane = u !== 0 && u < i ? u : i;
    }
  }
  function dy(n, i) {
    mA(n, i), (n = n.alternate) && mA(n, i);
  }
  function gA(n) {
    if (n.tag === 13 || n.tag === 31) {
      var i = Ya(n, 67108864);
      i !== null && un(i, n, 67108864), dy(n, 67108864);
    }
  }
  function bA(n) {
    if (n.tag === 13 || n.tag === 31) {
      var i = mn();
      i = Vh(i);
      var u = Ya(n, i);
      u !== null && un(u, n, i), dy(n, i);
    }
  }
  var gu = !0;
  function $q(n, i, u, c) {
    var h = it.T;
    it.T = null;
    var v = F.p;
    try {
      F.p = 2, vy(n, i, u, c);
    } finally {
      F.p = v, it.T = h;
    }
  }
  function Uq(n, i, u, c) {
    var h = it.T;
    it.T = null;
    var v = F.p;
    try {
      F.p = 8, vy(n, i, u, c);
    } finally {
      F.p = v, it.T = h;
    }
  }
  function vy(n, i, u, c) {
    if (gu) {
      var h = yy(c);
      if (h === null)
        Zv(
          n,
          i,
          c,
          Lf,
          u
        ), SA(n, c);
      else if (Iq(
        h,
        n,
        i,
        u,
        c
      ))
        c.stopPropagation();
      else if (SA(n, c), i & 4 && -1 < Lq.indexOf(n)) {
        for (; h !== null; ) {
          var v = Di(h);
          if (v !== null)
            switch (v.tag) {
              case 3:
                if (v = v.stateNode, v.current.memoizedState.isDehydrated) {
                  var b = La(v.pendingLanes);
                  if (b !== 0) {
                    var M = v;
                    for (M.pendingLanes |= 2, M.entangledLanes |= 2; b; ) {
                      var R = 1 << 31 - fn(b);
                      M.entanglements[1] |= R, b &= ~R;
                    }
                    fr(v), (Gt & 6) === 0 && (wf = on() + 500, Kl(0));
                  }
                }
                break;
              case 31:
              case 13:
                M = Ya(v, 2), M !== null && un(M, v, 2), Mf(), dy(v, 2);
            }
          if (v = yy(c), v === null && Zv(
            n,
            i,
            c,
            Lf,
            u
          ), v === h) break;
          h = v;
        }
        h !== null && c.stopPropagation();
      } else
        Zv(
          n,
          i,
          c,
          null,
          u
        );
    }
  }
  function yy(n) {
    return n = td(n), py(n);
  }
  var Lf = null;
  function py(n) {
    if (Lf = null, n = Ia(n), n !== null) {
      var i = o(n);
      if (i === null) n = null;
      else {
        var u = i.tag;
        if (u === 13) {
          if (n = f(i), n !== null) return n;
          n = null;
        } else if (u === 31) {
          if (n = s(i), n !== null) return n;
          n = null;
        } else if (u === 3) {
          if (i.stateNode.current.memoizedState.isDehydrated)
            return i.tag === 3 ? i.stateNode.containerInfo : null;
          n = null;
        } else i !== n && (n = null);
      }
    }
    return Lf = n, null;
  }
  function _A(n) {
    switch (n) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (WR()) {
          case i_:
            return 2;
          case u_:
            return 8;
          case gc:
          case JR:
            return 32;
          case l_:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var my = !1, _a = null, Sa = null, Oa = null, no = /* @__PURE__ */ new Map(), ro = /* @__PURE__ */ new Map(), xa = [], Lq = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function SA(n, i) {
    switch (n) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        Sa = null;
        break;
      case "mouseover":
      case "mouseout":
        Oa = null;
        break;
      case "pointerover":
      case "pointerout":
        no.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ro.delete(i.pointerId);
    }
  }
  function ao(n, i, u, c, h, v) {
    return n === null || n.nativeEvent !== v ? (n = {
      blockedOn: i,
      domEventName: u,
      eventSystemFlags: c,
      nativeEvent: v,
      targetContainers: [h]
    }, i !== null && (i = Di(i), i !== null && gA(i)), n) : (n.eventSystemFlags |= c, i = n.targetContainers, h !== null && i.indexOf(h) === -1 && i.push(h), n);
  }
  function Iq(n, i, u, c, h) {
    switch (i) {
      case "focusin":
        return _a = ao(
          _a,
          n,
          i,
          u,
          c,
          h
        ), !0;
      case "dragenter":
        return Sa = ao(
          Sa,
          n,
          i,
          u,
          c,
          h
        ), !0;
      case "mouseover":
        return Oa = ao(
          Oa,
          n,
          i,
          u,
          c,
          h
        ), !0;
      case "pointerover":
        var v = h.pointerId;
        return no.set(
          v,
          ao(
            no.get(v) || null,
            n,
            i,
            u,
            c,
            h
          )
        ), !0;
      case "gotpointercapture":
        return v = h.pointerId, ro.set(
          v,
          ao(
            ro.get(v) || null,
            n,
            i,
            u,
            c,
            h
          )
        ), !0;
    }
    return !1;
  }
  function OA(n) {
    var i = Ia(n.target);
    if (i !== null) {
      var u = o(i);
      if (u !== null) {
        if (i = u.tag, i === 13) {
          if (i = f(u), i !== null) {
            n.blockedOn = i, v_(n.priority, function() {
              bA(u);
            });
            return;
          }
        } else if (i === 31) {
          if (i = s(u), i !== null) {
            n.blockedOn = i, v_(n.priority, function() {
              bA(u);
            });
            return;
          }
        } else if (i === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function If(n) {
    if (n.blockedOn !== null) return !1;
    for (var i = n.targetContainers; 0 < i.length; ) {
      var u = yy(n.nativeEvent);
      if (u === null) {
        u = n.nativeEvent;
        var c = new u.constructor(
          u.type,
          u
        );
        Jh = c, u.target.dispatchEvent(c), Jh = null;
      } else
        return i = Di(u), i !== null && gA(i), n.blockedOn = u, !1;
      i.shift();
    }
    return !0;
  }
  function xA(n, i, u) {
    If(n) && u.delete(i);
  }
  function Hq() {
    my = !1, _a !== null && If(_a) && (_a = null), Sa !== null && If(Sa) && (Sa = null), Oa !== null && If(Oa) && (Oa = null), no.forEach(xA), ro.forEach(xA);
  }
  function Hf(n, i) {
    n.blockedOn === i && (n.blockedOn = null, my || (my = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      Hq
    )));
  }
  var Gf = null;
  function AA(n) {
    Gf !== n && (Gf = n, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        Gf === n && (Gf = null);
        for (var i = 0; i < n.length; i += 3) {
          var u = n[i], c = n[i + 1], h = n[i + 2];
          if (typeof c != "function") {
            if (py(c || u) === null)
              continue;
            break;
          }
          var v = Di(u);
          v !== null && (n.splice(i, 3), i -= 3, Wd(
            v,
            {
              pending: !0,
              data: h,
              method: u.method,
              action: c
            },
            c,
            h
          ));
        }
      }
    ));
  }
  function bu(n) {
    function i(R) {
      return Hf(R, n);
    }
    _a !== null && Hf(_a, n), Sa !== null && Hf(Sa, n), Oa !== null && Hf(Oa, n), no.forEach(i), ro.forEach(i);
    for (var u = 0; u < xa.length; u++) {
      var c = xa[u];
      c.blockedOn === n && (c.blockedOn = null);
    }
    for (; 0 < xa.length && (u = xa[0], u.blockedOn === null); )
      OA(u), u.blockedOn === null && xa.shift();
    if (u = (n.ownerDocument || n).$$reactFormReplay, u != null)
      for (c = 0; c < u.length; c += 3) {
        var h = u[c], v = u[c + 1], b = h[tn] || null;
        if (typeof v == "function")
          b || AA(u);
        else if (b) {
          var M = null;
          if (v && v.hasAttribute("formAction")) {
            if (h = v, b = v[tn] || null)
              M = b.formAction;
            else if (py(h) !== null) continue;
          } else M = b.action;
          typeof M == "function" ? u[c + 1] = M : (u.splice(c, 3), c -= 3), AA(u);
        }
      }
  }
  function wA() {
    function n(v) {
      v.canIntercept && v.info === "react-transition" && v.intercept({
        handler: function() {
          return new Promise(function(b) {
            return h = b;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function i() {
      h !== null && (h(), h = null), c || setTimeout(u, 20);
    }
    function u() {
      if (!c && !navigation.transition) {
        var v = navigation.currentEntry;
        v && v.url != null && navigation.navigate(v.url, {
          state: v.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var c = !1, h = null;
      return navigation.addEventListener("navigate", n), navigation.addEventListener("navigatesuccess", i), navigation.addEventListener("navigateerror", i), setTimeout(u, 100), function() {
        c = !0, navigation.removeEventListener("navigate", n), navigation.removeEventListener("navigatesuccess", i), navigation.removeEventListener("navigateerror", i), h !== null && (h(), h = null);
      };
    }
  }
  function gy(n) {
    this._internalRoot = n;
  }
  kf.prototype.render = gy.prototype.render = function(n) {
    var i = this._internalRoot;
    if (i === null) throw Error(a(409));
    var u = i.current, c = mn();
    pA(u, c, n, i, null, null);
  }, kf.prototype.unmount = gy.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var i = n.containerInfo;
      pA(n.current, 2, null, n, null, null), Mf(), i[Ni] = null;
    }
  };
  function kf(n) {
    this._internalRoot = n;
  }
  kf.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var i = d_();
      n = { blockedOn: null, target: n, priority: i };
      for (var u = 0; u < xa.length && i !== 0 && i < xa[u].priority; u++) ;
      xa.splice(u, 0, n), u === 0 && OA(n);
    }
  };
  var TA = e.version;
  if (TA !== "19.3.1")
    throw Error(
      a(
        527,
        TA,
        "19.3.1"
      )
    );
  F.findDOMNode = function(n) {
    var i = n._reactInternals;
    if (i === void 0)
      throw typeof n.render == "function" ? Error(a(188)) : (n = Object.keys(n).join(","), Error(a(268, n)));
    return n = y(i), n = n !== null ? m(n) : null, n = n === null ? null : n.stateNode, n;
  };
  var Gq = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: it,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yf.isDisabled && Yf.supportsFiber)
      try {
        hl = Yf.inject(
          Gq
        ), cn = Yf;
      } catch {
      }
  }
  return io.createRoot = function(n, i) {
    if (!l(n)) throw Error(a(299));
    var u = !1, c = "", h = yO, v = pO, b = mO;
    return i != null && (i.unstable_strictMode === !0 && (u = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onUncaughtError !== void 0 && (h = i.onUncaughtError), i.onCaughtError !== void 0 && (v = i.onCaughtError), i.onRecoverableError !== void 0 && (b = i.onRecoverableError)), i = vA(
      n,
      1,
      !1,
      null,
      null,
      u,
      c,
      null,
      h,
      v,
      b,
      wA
    ), n[Ni] = i.current, Kv(n), new gy(i);
  }, io.hydrateRoot = function(n, i, u) {
    if (!l(n)) throw Error(a(299));
    var c = !1, h = "", v = yO, b = pO, M = mO, R = null;
    return u != null && (u.unstable_strictMode === !0 && (c = !0), u.identifierPrefix !== void 0 && (h = u.identifierPrefix), u.onUncaughtError !== void 0 && (v = u.onUncaughtError), u.onCaughtError !== void 0 && (b = u.onCaughtError), u.onRecoverableError !== void 0 && (M = u.onRecoverableError), u.formState !== void 0 && (R = u.formState)), i = vA(
      n,
      1,
      !0,
      i,
      u ?? null,
      c,
      h,
      R,
      v,
      b,
      M,
      wA
    ), i.context = yA(null), u = i.current, c = mn(), c = Vh(c), h = la(c), h.callback = null, oa(u, h, c), u = c, i.current.lanes = u, vl(i, u), fr(i), n[Ni] = i.current, Kv(n), new kf(i);
  }, io.version = "19.3.1", io;
}
var PA;
function Fq() {
  if (PA) return _y.exports;
  PA = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (e) {
        console.error(e);
      }
  }
  return t(), _y.exports = Qq(), _y.exports;
}
var Wq = Fq(), Ay = { exports: {} }, uo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qA;
function Jq() {
  if (qA) return uo;
  qA = 1;
  var t = Symbol.for("react.transitional.element"), e = Symbol.for("react.fragment");
  function r(a, l, o) {
    var f = null;
    if (o !== void 0 && (f = "" + o), l.key !== void 0 && (f = "" + l.key), "key" in l) {
      o = {};
      for (var s in l)
        s !== "key" && (o[s] = l[s]);
    } else o = l;
    return l = o.ref, {
      $$typeof: t,
      type: a,
      key: f,
      ref: l !== void 0 ? l : null,
      props: o
    };
  }
  return uo.Fragment = e, uo.jsx = r, uo.jsxs = r, uo;
}
var zA;
function tz() {
  return zA || (zA = 1, Ay.exports = Jq()), Ay.exports;
}
var Ye = tz();
function xj(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var l = t.length;
    for (e = 0; e < l; e++) t[e] && (r = xj(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function $t() {
  for (var t, e, r = 0, a = "", l = arguments.length; r < l; r++) (t = arguments[r]) && (e = xj(t)) && (a && (a += " "), a += e);
  return a;
}
var wy, BA;
function ln() {
  if (BA) return wy;
  BA = 1;
  var t = Array.isArray;
  return wy = t, wy;
}
var Ty, $A;
function Aj() {
  if ($A) return Ty;
  $A = 1;
  var t = typeof Xf == "object" && Xf && Xf.Object === Object && Xf;
  return Ty = t, Ty;
}
var Ey, UA;
function gr() {
  if (UA) return Ey;
  UA = 1;
  var t = Aj(), e = typeof self == "object" && self && self.Object === Object && self, r = t || e || Function("return this")();
  return Ey = r, Ey;
}
var My, LA;
function cc() {
  if (LA) return My;
  LA = 1;
  var t = gr(), e = t.Symbol;
  return My = e, My;
}
var Cy, IA;
function ez() {
  if (IA) return Cy;
  IA = 1;
  var t = cc(), e = Object.prototype, r = e.hasOwnProperty, a = e.toString, l = t ? t.toStringTag : void 0;
  function o(f) {
    var s = r.call(f, l), d = f[l];
    try {
      f[l] = void 0;
      var y = !0;
    } catch {
    }
    var m = a.call(f);
    return y && (s ? f[l] = d : delete f[l]), m;
  }
  return Cy = o, Cy;
}
var jy, HA;
function nz() {
  if (HA) return jy;
  HA = 1;
  var t = Object.prototype, e = t.toString;
  function r(a) {
    return e.call(a);
  }
  return jy = r, jy;
}
var Ny, GA;
function Vr() {
  if (GA) return Ny;
  GA = 1;
  var t = cc(), e = ez(), r = nz(), a = "[object Null]", l = "[object Undefined]", o = t ? t.toStringTag : void 0;
  function f(s) {
    return s == null ? s === void 0 ? l : a : o && o in Object(s) ? e(s) : r(s);
  }
  return Ny = f, Ny;
}
var Dy, kA;
function Kr() {
  if (kA) return Dy;
  kA = 1;
  function t(e) {
    return e != null && typeof e == "object";
  }
  return Dy = t, Dy;
}
var Ry, YA;
function nl() {
  if (YA) return Ry;
  YA = 1;
  var t = Vr(), e = Kr(), r = "[object Symbol]";
  function a(l) {
    return typeof l == "symbol" || e(l) && t(l) == r;
  }
  return Ry = a, Ry;
}
var Py, XA;
function Vb() {
  if (XA) return Py;
  XA = 1;
  var t = ln(), e = nl(), r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, a = /^\w*$/;
  function l(o, f) {
    if (t(o))
      return !1;
    var s = typeof o;
    return s == "number" || s == "symbol" || s == "boolean" || o == null || e(o) ? !0 : a.test(o) || !r.test(o) || f != null && o in Object(f);
  }
  return Py = l, Py;
}
var qy, VA;
function Ra() {
  if (VA) return qy;
  VA = 1;
  function t(e) {
    var r = typeof e;
    return e != null && (r == "object" || r == "function");
  }
  return qy = t, qy;
}
var zy, KA;
function Kb() {
  if (KA) return zy;
  KA = 1;
  var t = Vr(), e = Ra(), r = "[object AsyncFunction]", a = "[object Function]", l = "[object GeneratorFunction]", o = "[object Proxy]";
  function f(s) {
    if (!e(s))
      return !1;
    var d = t(s);
    return d == a || d == l || d == r || d == o;
  }
  return zy = f, zy;
}
var By, ZA;
function rz() {
  if (ZA) return By;
  ZA = 1;
  var t = gr(), e = t["__core-js_shared__"];
  return By = e, By;
}
var $y, QA;
function az() {
  if (QA) return $y;
  QA = 1;
  var t = rz(), e = (function() {
    var a = /[^.]+$/.exec(t && t.keys && t.keys.IE_PROTO || "");
    return a ? "Symbol(src)_1." + a : "";
  })();
  function r(a) {
    return !!e && e in a;
  }
  return $y = r, $y;
}
var Uy, FA;
function wj() {
  if (FA) return Uy;
  FA = 1;
  var t = Function.prototype, e = t.toString;
  function r(a) {
    if (a != null) {
      try {
        return e.call(a);
      } catch {
      }
      try {
        return a + "";
      } catch {
      }
    }
    return "";
  }
  return Uy = r, Uy;
}
var Ly, WA;
function iz() {
  if (WA) return Ly;
  WA = 1;
  var t = Kb(), e = az(), r = Ra(), a = wj(), l = /[\\^$.*+?()[\]{}|]/g, o = /^\[object .+?Constructor\]$/, f = Function.prototype, s = Object.prototype, d = f.toString, y = s.hasOwnProperty, m = RegExp(
    "^" + d.call(y).replace(l, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function p(g) {
    if (!r(g) || e(g))
      return !1;
    var S = t(g) ? m : o;
    return S.test(a(g));
  }
  return Ly = p, Ly;
}
var Iy, JA;
function uz() {
  if (JA) return Iy;
  JA = 1;
  function t(e, r) {
    return e == null ? void 0 : e[r];
  }
  return Iy = t, Iy;
}
var Hy, tw;
function Ti() {
  if (tw) return Hy;
  tw = 1;
  var t = iz(), e = uz();
  function r(a, l) {
    var o = e(a, l);
    return t(o) ? o : void 0;
  }
  return Hy = r, Hy;
}
var Gy, ew;
function ih() {
  if (ew) return Gy;
  ew = 1;
  var t = Ti(), e = t(Object, "create");
  return Gy = e, Gy;
}
var ky, nw;
function lz() {
  if (nw) return ky;
  nw = 1;
  var t = ih();
  function e() {
    this.__data__ = t ? t(null) : {}, this.size = 0;
  }
  return ky = e, ky;
}
var Yy, rw;
function oz() {
  if (rw) return Yy;
  rw = 1;
  function t(e) {
    var r = this.has(e) && delete this.__data__[e];
    return this.size -= r ? 1 : 0, r;
  }
  return Yy = t, Yy;
}
var Xy, aw;
function cz() {
  if (aw) return Xy;
  aw = 1;
  var t = ih(), e = "__lodash_hash_undefined__", r = Object.prototype, a = r.hasOwnProperty;
  function l(o) {
    var f = this.__data__;
    if (t) {
      var s = f[o];
      return s === e ? void 0 : s;
    }
    return a.call(f, o) ? f[o] : void 0;
  }
  return Xy = l, Xy;
}
var Vy, iw;
function fz() {
  if (iw) return Vy;
  iw = 1;
  var t = ih(), e = Object.prototype, r = e.hasOwnProperty;
  function a(l) {
    var o = this.__data__;
    return t ? o[l] !== void 0 : r.call(o, l);
  }
  return Vy = a, Vy;
}
var Ky, uw;
function sz() {
  if (uw) return Ky;
  uw = 1;
  var t = ih(), e = "__lodash_hash_undefined__";
  function r(a, l) {
    var o = this.__data__;
    return this.size += this.has(a) ? 0 : 1, o[a] = t && l === void 0 ? e : l, this;
  }
  return Ky = r, Ky;
}
var Zy, lw;
function hz() {
  if (lw) return Zy;
  lw = 1;
  var t = lz(), e = oz(), r = cz(), a = fz(), l = sz();
  function o(f) {
    var s = -1, d = f == null ? 0 : f.length;
    for (this.clear(); ++s < d; ) {
      var y = f[s];
      this.set(y[0], y[1]);
    }
  }
  return o.prototype.clear = t, o.prototype.delete = e, o.prototype.get = r, o.prototype.has = a, o.prototype.set = l, Zy = o, Zy;
}
var Qy, ow;
function dz() {
  if (ow) return Qy;
  ow = 1;
  function t() {
    this.__data__ = [], this.size = 0;
  }
  return Qy = t, Qy;
}
var Fy, cw;
function Zb() {
  if (cw) return Fy;
  cw = 1;
  function t(e, r) {
    return e === r || e !== e && r !== r;
  }
  return Fy = t, Fy;
}
var Wy, fw;
function uh() {
  if (fw) return Wy;
  fw = 1;
  var t = Zb();
  function e(r, a) {
    for (var l = r.length; l--; )
      if (t(r[l][0], a))
        return l;
    return -1;
  }
  return Wy = e, Wy;
}
var Jy, sw;
function vz() {
  if (sw) return Jy;
  sw = 1;
  var t = uh(), e = Array.prototype, r = e.splice;
  function a(l) {
    var o = this.__data__, f = t(o, l);
    if (f < 0)
      return !1;
    var s = o.length - 1;
    return f == s ? o.pop() : r.call(o, f, 1), --this.size, !0;
  }
  return Jy = a, Jy;
}
var tp, hw;
function yz() {
  if (hw) return tp;
  hw = 1;
  var t = uh();
  function e(r) {
    var a = this.__data__, l = t(a, r);
    return l < 0 ? void 0 : a[l][1];
  }
  return tp = e, tp;
}
var ep, dw;
function pz() {
  if (dw) return ep;
  dw = 1;
  var t = uh();
  function e(r) {
    return t(this.__data__, r) > -1;
  }
  return ep = e, ep;
}
var np, vw;
function mz() {
  if (vw) return np;
  vw = 1;
  var t = uh();
  function e(r, a) {
    var l = this.__data__, o = t(l, r);
    return o < 0 ? (++this.size, l.push([r, a])) : l[o][1] = a, this;
  }
  return np = e, np;
}
var rp, yw;
function lh() {
  if (yw) return rp;
  yw = 1;
  var t = dz(), e = vz(), r = yz(), a = pz(), l = mz();
  function o(f) {
    var s = -1, d = f == null ? 0 : f.length;
    for (this.clear(); ++s < d; ) {
      var y = f[s];
      this.set(y[0], y[1]);
    }
  }
  return o.prototype.clear = t, o.prototype.delete = e, o.prototype.get = r, o.prototype.has = a, o.prototype.set = l, rp = o, rp;
}
var ap, pw;
function Qb() {
  if (pw) return ap;
  pw = 1;
  var t = Ti(), e = gr(), r = t(e, "Map");
  return ap = r, ap;
}
var ip, mw;
function gz() {
  if (mw) return ip;
  mw = 1;
  var t = hz(), e = lh(), r = Qb();
  function a() {
    this.size = 0, this.__data__ = {
      hash: new t(),
      map: new (r || e)(),
      string: new t()
    };
  }
  return ip = a, ip;
}
var up, gw;
function bz() {
  if (gw) return up;
  gw = 1;
  function t(e) {
    var r = typeof e;
    return r == "string" || r == "number" || r == "symbol" || r == "boolean" ? e !== "__proto__" : e === null;
  }
  return up = t, up;
}
var lp, bw;
function oh() {
  if (bw) return lp;
  bw = 1;
  var t = bz();
  function e(r, a) {
    var l = r.__data__;
    return t(a) ? l[typeof a == "string" ? "string" : "hash"] : l.map;
  }
  return lp = e, lp;
}
var op, _w;
function _z() {
  if (_w) return op;
  _w = 1;
  var t = oh();
  function e(r) {
    var a = t(this, r).delete(r);
    return this.size -= a ? 1 : 0, a;
  }
  return op = e, op;
}
var cp, Sw;
function Sz() {
  if (Sw) return cp;
  Sw = 1;
  var t = oh();
  function e(r) {
    return t(this, r).get(r);
  }
  return cp = e, cp;
}
var fp, Ow;
function Oz() {
  if (Ow) return fp;
  Ow = 1;
  var t = oh();
  function e(r) {
    return t(this, r).has(r);
  }
  return fp = e, fp;
}
var sp, xw;
function xz() {
  if (xw) return sp;
  xw = 1;
  var t = oh();
  function e(r, a) {
    var l = t(this, r), o = l.size;
    return l.set(r, a), this.size += l.size == o ? 0 : 1, this;
  }
  return sp = e, sp;
}
var hp, Aw;
function Fb() {
  if (Aw) return hp;
  Aw = 1;
  var t = gz(), e = _z(), r = Sz(), a = Oz(), l = xz();
  function o(f) {
    var s = -1, d = f == null ? 0 : f.length;
    for (this.clear(); ++s < d; ) {
      var y = f[s];
      this.set(y[0], y[1]);
    }
  }
  return o.prototype.clear = t, o.prototype.delete = e, o.prototype.get = r, o.prototype.has = a, o.prototype.set = l, hp = o, hp;
}
var dp, ww;
function Tj() {
  if (ww) return dp;
  ww = 1;
  var t = Fb(), e = "Expected a function";
  function r(a, l) {
    if (typeof a != "function" || l != null && typeof l != "function")
      throw new TypeError(e);
    var o = function() {
      var f = arguments, s = l ? l.apply(this, f) : f[0], d = o.cache;
      if (d.has(s))
        return d.get(s);
      var y = a.apply(this, f);
      return o.cache = d.set(s, y) || d, y;
    };
    return o.cache = new (r.Cache || t)(), o;
  }
  return r.Cache = t, dp = r, dp;
}
var vp, Tw;
function Az() {
  if (Tw) return vp;
  Tw = 1;
  var t = Tj(), e = 500;
  function r(a) {
    var l = t(a, function(f) {
      return o.size === e && o.clear(), f;
    }), o = l.cache;
    return l;
  }
  return vp = r, vp;
}
var yp, Ew;
function wz() {
  if (Ew) return yp;
  Ew = 1;
  var t = Az(), e = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, r = /\\(\\)?/g, a = t(function(l) {
    var o = [];
    return l.charCodeAt(0) === 46 && o.push(""), l.replace(e, function(f, s, d, y) {
      o.push(d ? y.replace(r, "$1") : s || f);
    }), o;
  });
  return yp = a, yp;
}
var pp, Mw;
function Wb() {
  if (Mw) return pp;
  Mw = 1;
  function t(e, r) {
    for (var a = -1, l = e == null ? 0 : e.length, o = Array(l); ++a < l; )
      o[a] = r(e[a], a, e);
    return o;
  }
  return pp = t, pp;
}
var mp, Cw;
function Tz() {
  if (Cw) return mp;
  Cw = 1;
  var t = cc(), e = Wb(), r = ln(), a = nl(), l = t ? t.prototype : void 0, o = l ? l.toString : void 0;
  function f(s) {
    if (typeof s == "string")
      return s;
    if (r(s))
      return e(s, f) + "";
    if (a(s))
      return o ? o.call(s) : "";
    var d = s + "";
    return d == "0" && 1 / s == -1 / 0 ? "-0" : d;
  }
  return mp = f, mp;
}
var gp, jw;
function Ej() {
  if (jw) return gp;
  jw = 1;
  var t = Tz();
  function e(r) {
    return r == null ? "" : t(r);
  }
  return gp = e, gp;
}
var bp, Nw;
function Mj() {
  if (Nw) return bp;
  Nw = 1;
  var t = ln(), e = Vb(), r = wz(), a = Ej();
  function l(o, f) {
    return t(o) ? o : e(o, f) ? [o] : r(a(o));
  }
  return bp = l, bp;
}
var _p, Dw;
function ch() {
  if (Dw) return _p;
  Dw = 1;
  var t = nl();
  function e(r) {
    if (typeof r == "string" || t(r))
      return r;
    var a = r + "";
    return a == "0" && 1 / r == -1 / 0 ? "-0" : a;
  }
  return _p = e, _p;
}
var Sp, Rw;
function Jb() {
  if (Rw) return Sp;
  Rw = 1;
  var t = Mj(), e = ch();
  function r(a, l) {
    l = t(l, a);
    for (var o = 0, f = l.length; a != null && o < f; )
      a = a[e(l[o++])];
    return o && o == f ? a : void 0;
  }
  return Sp = r, Sp;
}
var Op, Pw;
function Cj() {
  if (Pw) return Op;
  Pw = 1;
  var t = Jb();
  function e(r, a, l) {
    var o = r == null ? void 0 : t(r, a);
    return o === void 0 ? l : o;
  }
  return Op = e, Op;
}
var Ez = Cj();
const $n = /* @__PURE__ */ ee(Ez);
var xp, qw;
function Mz() {
  if (qw) return xp;
  qw = 1;
  function t(e) {
    return e == null;
  }
  return xp = t, xp;
}
var Cz = Mz();
const qt = /* @__PURE__ */ ee(Cz);
var Ap, zw;
function jz() {
  if (zw) return Ap;
  zw = 1;
  var t = Vr(), e = ln(), r = Kr(), a = "[object String]";
  function l(o) {
    return typeof o == "string" || !e(o) && r(o) && t(o) == a;
  }
  return Ap = l, Ap;
}
var Nz = jz();
const _i = /* @__PURE__ */ ee(Nz);
var Dz = Kb();
const Et = /* @__PURE__ */ ee(Dz);
var Rz = Ra();
const rl = /* @__PURE__ */ ee(Rz);
var wp = { exports: {} }, Xt = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bw;
function Pz() {
  if (Bw) return Xt;
  Bw = 1;
  var t = Symbol.for("react.element"), e = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), l = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), f = Symbol.for("react.context"), s = Symbol.for("react.server_context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), m = Symbol.for("react.suspense_list"), p = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), S = Symbol.for("react.offscreen"), x;
  x = Symbol.for("react.module.reference");
  function O(_) {
    if (typeof _ == "object" && _ !== null) {
      var T = _.$$typeof;
      switch (T) {
        case t:
          switch (_ = _.type, _) {
            case r:
            case l:
            case a:
            case y:
            case m:
              return _;
            default:
              switch (_ = _ && _.$$typeof, _) {
                case s:
                case f:
                case d:
                case g:
                case p:
                case o:
                  return _;
                default:
                  return T;
              }
          }
        case e:
          return T;
      }
    }
  }
  return Xt.ContextConsumer = f, Xt.ContextProvider = o, Xt.Element = t, Xt.ForwardRef = d, Xt.Fragment = r, Xt.Lazy = g, Xt.Memo = p, Xt.Portal = e, Xt.Profiler = l, Xt.StrictMode = a, Xt.Suspense = y, Xt.SuspenseList = m, Xt.isAsyncMode = function() {
    return !1;
  }, Xt.isConcurrentMode = function() {
    return !1;
  }, Xt.isContextConsumer = function(_) {
    return O(_) === f;
  }, Xt.isContextProvider = function(_) {
    return O(_) === o;
  }, Xt.isElement = function(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === t;
  }, Xt.isForwardRef = function(_) {
    return O(_) === d;
  }, Xt.isFragment = function(_) {
    return O(_) === r;
  }, Xt.isLazy = function(_) {
    return O(_) === g;
  }, Xt.isMemo = function(_) {
    return O(_) === p;
  }, Xt.isPortal = function(_) {
    return O(_) === e;
  }, Xt.isProfiler = function(_) {
    return O(_) === l;
  }, Xt.isStrictMode = function(_) {
    return O(_) === a;
  }, Xt.isSuspense = function(_) {
    return O(_) === y;
  }, Xt.isSuspenseList = function(_) {
    return O(_) === m;
  }, Xt.isValidElementType = function(_) {
    return typeof _ == "string" || typeof _ == "function" || _ === r || _ === l || _ === a || _ === y || _ === m || _ === S || typeof _ == "object" && _ !== null && (_.$$typeof === g || _.$$typeof === p || _.$$typeof === o || _.$$typeof === f || _.$$typeof === d || _.$$typeof === x || _.getModuleId !== void 0);
  }, Xt.typeOf = O, Xt;
}
var $w;
function qz() {
  return $w || ($w = 1, wp.exports = Pz()), wp.exports;
}
var zz = qz(), Tp, Uw;
function jj() {
  if (Uw) return Tp;
  Uw = 1;
  var t = Vr(), e = Kr(), r = "[object Number]";
  function a(l) {
    return typeof l == "number" || e(l) && t(l) == r;
  }
  return Tp = a, Tp;
}
var Ep, Lw;
function Bz() {
  if (Lw) return Ep;
  Lw = 1;
  var t = jj();
  function e(r) {
    return t(r) && r != +r;
  }
  return Ep = e, Ep;
}
var $z = Bz();
const al = /* @__PURE__ */ ee($z);
var Uz = jj();
const Lz = /* @__PURE__ */ ee(Uz);
var Qn = function(e) {
  return e === 0 ? 0 : e > 0 ? 1 : -1;
}, hi = function(e) {
  return _i(e) && e.indexOf("%") === e.length - 1;
}, ct = function(e) {
  return Lz(e) && !al(e);
}, Iz = function(e) {
  return qt(e);
}, Ae = function(e) {
  return ct(e) || _i(e);
}, Hz = 0, fc = function(e) {
  var r = ++Hz;
  return "".concat(e || "").concat(r);
}, Si = function(e, r) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!ct(e) && !_i(e))
    return a;
  var o;
  if (hi(e)) {
    var f = e.indexOf("%");
    o = r * parseFloat(e.slice(0, f)) / 100;
  } else
    o = +e;
  return al(o) && (o = a), l && o > r && (o = r), o;
}, Ea = function(e) {
  if (!e)
    return null;
  var r = Object.keys(e);
  return r && r.length ? e[r[0]] : null;
}, Gz = function(e) {
  if (!Array.isArray(e))
    return !1;
  for (var r = e.length, a = {}, l = 0; l < r; l++)
    if (!a[e[l]])
      a[e[l]] = !0;
    else
      return !0;
  return !1;
}, zn = function(e, r) {
  return ct(e) && ct(r) ? function(a) {
    return e + a * (r - e);
  } : function() {
    return r;
  };
};
function us(t, e, r) {
  return !t || !t.length ? null : t.find(function(a) {
    return a && (typeof e == "function" ? e(a) : $n(a, e)) === r;
  });
}
var kz = function(e, r) {
  return ct(e) && ct(r) ? e - r : _i(e) && _i(r) ? e.localeCompare(r) : e instanceof Date && r instanceof Date ? e.getTime() - r.getTime() : String(e).localeCompare(String(r));
};
function Eu(t, e) {
  for (var r in t)
    if ({}.hasOwnProperty.call(t, r) && (!{}.hasOwnProperty.call(e, r) || t[r] !== e[r]))
      return !1;
  for (var a in e)
    if ({}.hasOwnProperty.call(e, a) && !{}.hasOwnProperty.call(t, a))
      return !1;
  return !0;
}
function C0(t) {
  "@babel/helpers - typeof";
  return C0 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, C0(t);
}
var Yz = ["viewBox", "children"], Xz = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
], Iw = ["points", "pathLength"], Mp = {
  svg: Yz,
  polygon: Iw,
  polyline: Iw
}, t1 = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"], ls = function(e, r) {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var a = e;
  if (/* @__PURE__ */ ot.isValidElement(e) && (a = e.props), !rl(a))
    return null;
  var l = {};
  return Object.keys(a).forEach(function(o) {
    t1.includes(o) && (l[o] = r || function(f) {
      return a[o](a, f);
    });
  }), l;
}, Vz = function(e, r, a) {
  return function(l) {
    return e(r, a, l), null;
  };
}, os = function(e, r, a) {
  if (!rl(e) || C0(e) !== "object")
    return null;
  var l = null;
  return Object.keys(e).forEach(function(o) {
    var f = e[o];
    t1.includes(o) && typeof f == "function" && (l || (l = {}), l[o] = Vz(f, r, a));
  }), l;
}, Kz = ["children"], Zz = ["children"];
function Hw(t, e) {
  if (t == null) return {};
  var r = Qz(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function Qz(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function j0(t) {
  "@babel/helpers - typeof";
  return j0 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, j0(t);
}
var Gw = {
  click: "onClick",
  mousedown: "onMouseDown",
  mouseup: "onMouseUp",
  mouseover: "onMouseOver",
  mousemove: "onMouseMove",
  mouseout: "onMouseOut",
  mouseenter: "onMouseEnter",
  mouseleave: "onMouseLeave",
  touchcancel: "onTouchCancel",
  touchend: "onTouchEnd",
  touchmove: "onTouchMove",
  touchstart: "onTouchStart",
  contextmenu: "onContextMenu",
  dblclick: "onDoubleClick"
}, Lr = function(e) {
  return typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "";
}, kw = null, Cp = null, e1 = function t(e) {
  if (e === kw && Array.isArray(Cp))
    return Cp;
  var r = [];
  return ot.Children.forEach(e, function(a) {
    qt(a) || (zz.isFragment(a) ? r = r.concat(t(a.props.children)) : r.push(a));
  }), Cp = r, kw = e, r;
};
function Fn(t, e) {
  var r = [], a = [];
  return Array.isArray(e) ? a = e.map(function(l) {
    return Lr(l);
  }) : a = [Lr(e)], e1(t).forEach(function(l) {
    var o = $n(l, "type.displayName") || $n(l, "type.name");
    a.indexOf(o) !== -1 && r.push(l);
  }), r;
}
function _n(t, e) {
  var r = Fn(t, e);
  return r && r[0];
}
var Yw = function(e) {
  if (!e || !e.props)
    return !1;
  var r = e.props, a = r.width, l = r.height;
  return !(!ct(a) || a <= 0 || !ct(l) || l <= 0);
}, Fz = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"], Wz = function(e) {
  return e && e.type && _i(e.type) && Fz.indexOf(e.type) >= 0;
}, Jz = function(e) {
  return e && j0(e) === "object" && "clipDot" in e;
}, t4 = function(e, r, a, l) {
  var o, f = (o = Mp == null ? void 0 : Mp[l]) !== null && o !== void 0 ? o : [];
  return r.startsWith("data-") || !Et(e) && (l && f.includes(r) || Xz.includes(r)) || a && t1.includes(r);
}, Dt = function(e, r, a) {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var l = e;
  if (/* @__PURE__ */ ot.isValidElement(e) && (l = e.props), !rl(l))
    return null;
  var o = {};
  return Object.keys(l).forEach(function(f) {
    var s;
    t4((s = l) === null || s === void 0 ? void 0 : s[f], f, r, a) && (o[f] = l[f]);
  }), o;
}, N0 = function t(e, r) {
  if (e === r)
    return !0;
  var a = ot.Children.count(e);
  if (a !== ot.Children.count(r))
    return !1;
  if (a === 0)
    return !0;
  if (a === 1)
    return Xw(Array.isArray(e) ? e[0] : e, Array.isArray(r) ? r[0] : r);
  for (var l = 0; l < a; l++) {
    var o = e[l], f = r[l];
    if (Array.isArray(o) || Array.isArray(f)) {
      if (!t(o, f))
        return !1;
    } else if (!Xw(o, f))
      return !1;
  }
  return !0;
}, Xw = function(e, r) {
  if (qt(e) && qt(r))
    return !0;
  if (!qt(e) && !qt(r)) {
    var a = e.props || {}, l = a.children, o = Hw(a, Kz), f = r.props || {}, s = f.children, d = Hw(f, Zz);
    return l && s ? Eu(o, d) && N0(l, s) : !l && !s ? Eu(o, d) : !1;
  }
  return !1;
}, Vw = function(e, r) {
  var a = [], l = {};
  return e1(e).forEach(function(o, f) {
    if (Wz(o))
      a.push(o);
    else if (o) {
      var s = Lr(o.type), d = r[s] || {}, y = d.handler, m = d.once;
      if (y && (!m || !l[s])) {
        var p = y(o, s, f);
        a.push(p), l[s] = !0;
      }
    }
  }), a;
}, e4 = function(e) {
  var r = e && e.type;
  return r && Gw[r] ? Gw[r] : null;
}, n4 = function(e, r) {
  return e1(r).indexOf(e);
}, r4 = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function D0() {
  return D0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, D0.apply(this, arguments);
}
function a4(t, e) {
  if (t == null) return {};
  var r = i4(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function i4(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function R0(t) {
  var e = t.children, r = t.width, a = t.height, l = t.viewBox, o = t.className, f = t.style, s = t.title, d = t.desc, y = a4(t, r4), m = l || {
    width: r,
    height: a,
    x: 0,
    y: 0
  }, p = $t("recharts-surface", o);
  return /* @__PURE__ */ B.createElement("svg", D0({}, Dt(y, !0, "svg"), {
    className: p,
    width: r,
    height: a,
    style: f,
    viewBox: "".concat(m.x, " ").concat(m.y, " ").concat(m.width, " ").concat(m.height)
  }), /* @__PURE__ */ B.createElement("title", null, s), /* @__PURE__ */ B.createElement("desc", null, d), e);
}
var u4 = ["children", "className"];
function P0() {
  return P0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, P0.apply(this, arguments);
}
function l4(t, e) {
  if (t == null) return {};
  var r = o4(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function o4(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
var fe = /* @__PURE__ */ B.forwardRef(function(t, e) {
  var r = t.children, a = t.className, l = l4(t, u4), o = $t("recharts-layer", a);
  return /* @__PURE__ */ B.createElement("g", P0({
    className: o
  }, Dt(l, !0), {
    ref: e
  }), r);
}), Ir = function(e, r) {
  for (var a = arguments.length, l = new Array(a > 2 ? a - 2 : 0), o = 2; o < a; o++)
    l[o - 2] = arguments[o];
}, jp, Kw;
function c4() {
  if (Kw) return jp;
  Kw = 1;
  function t(e, r, a) {
    var l = -1, o = e.length;
    r < 0 && (r = -r > o ? 0 : o + r), a = a > o ? o : a, a < 0 && (a += o), o = r > a ? 0 : a - r >>> 0, r >>>= 0;
    for (var f = Array(o); ++l < o; )
      f[l] = e[l + r];
    return f;
  }
  return jp = t, jp;
}
var Np, Zw;
function f4() {
  if (Zw) return Np;
  Zw = 1;
  var t = c4();
  function e(r, a, l) {
    var o = r.length;
    return l = l === void 0 ? o : l, !a && l >= o ? r : t(r, a, l);
  }
  return Np = e, Np;
}
var Dp, Qw;
function Nj() {
  if (Qw) return Dp;
  Qw = 1;
  var t = "\\ud800-\\udfff", e = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", a = "\\u20d0-\\u20ff", l = e + r + a, o = "\\ufe0e\\ufe0f", f = "\\u200d", s = RegExp("[" + f + t + l + o + "]");
  function d(y) {
    return s.test(y);
  }
  return Dp = d, Dp;
}
var Rp, Fw;
function s4() {
  if (Fw) return Rp;
  Fw = 1;
  function t(e) {
    return e.split("");
  }
  return Rp = t, Rp;
}
var Pp, Ww;
function h4() {
  if (Ww) return Pp;
  Ww = 1;
  var t = "\\ud800-\\udfff", e = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", a = "\\u20d0-\\u20ff", l = e + r + a, o = "\\ufe0e\\ufe0f", f = "[" + t + "]", s = "[" + l + "]", d = "\\ud83c[\\udffb-\\udfff]", y = "(?:" + s + "|" + d + ")", m = "[^" + t + "]", p = "(?:\\ud83c[\\udde6-\\uddff]){2}", g = "[\\ud800-\\udbff][\\udc00-\\udfff]", S = "\\u200d", x = y + "?", O = "[" + o + "]?", _ = "(?:" + S + "(?:" + [m, p, g].join("|") + ")" + O + x + ")*", T = O + x + _, E = "(?:" + [m + s + "?", s, p, g, f].join("|") + ")", C = RegExp(d + "(?=" + d + ")|" + E + T, "g");
  function N(A) {
    return A.match(C) || [];
  }
  return Pp = N, Pp;
}
var qp, Jw;
function d4() {
  if (Jw) return qp;
  Jw = 1;
  var t = s4(), e = Nj(), r = h4();
  function a(l) {
    return e(l) ? r(l) : t(l);
  }
  return qp = a, qp;
}
var zp, tT;
function v4() {
  if (tT) return zp;
  tT = 1;
  var t = f4(), e = Nj(), r = d4(), a = Ej();
  function l(o) {
    return function(f) {
      f = a(f);
      var s = e(f) ? r(f) : void 0, d = s ? s[0] : f.charAt(0), y = s ? t(s, 1).join("") : f.slice(1);
      return d[o]() + y;
    };
  }
  return zp = l, zp;
}
var Bp, eT;
function y4() {
  if (eT) return Bp;
  eT = 1;
  var t = v4(), e = t("toUpperCase");
  return Bp = e, Bp;
}
var p4 = y4();
const fh = /* @__PURE__ */ ee(p4), mo = Math.PI, q0 = 2 * mo, fi = 1e-6, m4 = q0 - fi;
function Dj(t) {
  this._ += t[0];
  for (let e = 1, r = t.length; e < r; ++e)
    this._ += arguments[e] + t[e];
}
function g4(t) {
  let e = Math.floor(t);
  if (!(e >= 0)) throw new Error(`invalid digits: ${t}`);
  if (e > 15) return Dj;
  const r = 10 ** e;
  return function(a) {
    this._ += a[0];
    for (let l = 1, o = a.length; l < o; ++l)
      this._ += Math.round(arguments[l] * r) / r + a[l];
  };
}
function Rj(t, e, r, a) {
  return t === r && e === a;
}
function b4(t) {
  const e = Math.floor(t);
  if (!(e <= 15)) return Rj;
  const r = 10 ** e, a = function(l) {
    return Math.round(l * r);
  };
  return function(l, o, f, s) {
    return a(l) === a(f) && a(o) === a(s);
  };
}
class _4 {
  constructor(e) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = e == null ? Dj : g4(e), this._equal = e == null ? Rj : b4(e);
  }
  moveTo(e, r) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(e, r) {
    this._append`L${this._x1 = +e},${this._y1 = +r}`;
  }
  quadraticCurveTo(e, r, a, l) {
    this._append`Q${+e},${+r},${this._x1 = +a},${this._y1 = +l}`;
  }
  bezierCurveTo(e, r, a, l, o, f) {
    this._append`C${+e},${+r},${+a},${+l},${this._x1 = +o},${this._y1 = +f}`;
  }
  arcTo(e, r, a, l, o) {
    if (e = +e, r = +r, a = +a, l = +l, o = +o, o < 0) throw new Error(`negative radius: ${o}`);
    let f = this._x1, s = this._y1, d = a - e, y = l - r, m = f - e, p = s - r, g = m * m + p * p;
    if (this._x1 === null)
      this._append`M${this._x1 = e},${this._y1 = r}`;
    else if (g > fi) if (!(Math.abs(p * d - y * m) > fi) || !o)
      this._append`L${this._x1 = e},${this._y1 = r}`;
    else {
      let S = a - f, x = l - s, O = d * d + y * y, _ = S * S + x * x, T = Math.sqrt(O), E = Math.sqrt(g), C = o * Math.tan((mo - Math.acos((O + g - _) / (2 * T * E))) / 2), N = C / E, A = C / T;
      Math.abs(N - 1) > fi && this._append`L${e + N * m},${r + N * p}`, this._append`A${o},${o},0,0,${+(p * S > m * x)},${this._x1 = e + A * d},${this._y1 = r + A * y}`;
    }
  }
  arc(e, r, a, l, o, f) {
    if (e = +e, r = +r, a = +a, f = !!f, a < 0) throw new Error(`negative radius: ${a}`);
    let s = a * Math.cos(l), d = a * Math.sin(l), y = e + s, m = r + d, p = 1 ^ f, g = f ? l - o : o - l;
    if (this._x1 === null ? this._append`M${y},${m}` : (Math.abs(this._x1 - y) > fi || Math.abs(this._y1 - m) > fi) && this._append`L${y},${m}`, !!a) {
      if (g < 0 && (g = g % q0 + q0), g > m4)
        this._append`A${a},${a},0,1,${p},${e - s},${r - d}A${a},${a},0,1,${p},${this._x1 = y},${this._y1 = m}`;
      else if (g > fi) {
        const S = e + a * Math.cos(o), x = r + a * Math.sin(o);
        if (g >= mo && this._equal(y, m, S, x)) {
          g /= 2;
          let O = l + g;
          this._append`A${a},${a},0,${+(g >= mo)},${p},${e + a * Math.cos(O)},${r + a * Math.sin(O)}`;
        }
        this._append`A${a},${a},0,${+(g >= mo)},${p},${this._x1 = S},${this._y1 = x}`;
      }
    }
  }
  rect(e, r, a, l) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +r}h${a = +a}v${+l}h${-a}Z`;
  }
  toString() {
    return this._;
  }
}
function ie(t) {
  return function() {
    return t;
  };
}
const Pj = Math.cos, cs = Math.sin, Wn = Math.sqrt, nT = 1e-12, fs = Math.PI, sh = 2 * fs;
function n1(t) {
  let e = 3;
  return t.digits = function(r) {
    if (!arguments.length) return e;
    if (r == null)
      e = null;
    else {
      const a = Math.floor(r);
      if (!(a >= 0)) throw new RangeError(`invalid digits: ${r}`);
      e = a;
    }
    return t;
  }, () => new _4(e);
}
function r1(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function qj(t) {
  this._context = t;
}
qj.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(t, e);
        break;
    }
  }
};
function hh(t) {
  return new qj(t);
}
function zj(t) {
  return t[0];
}
function Bj(t) {
  return t[1];
}
function $j(t, e) {
  var r = ie(!0), a = null, l = hh, o = null, f = n1(s);
  t = typeof t == "function" ? t : t === void 0 ? zj : ie(t), e = typeof e == "function" ? e : e === void 0 ? Bj : ie(e);
  function s(d) {
    var y, m = (d = r1(d)).length, p, g = !1, S;
    for (a == null && (o = l(S = f())), y = 0; y <= m; ++y)
      !(y < m && r(p = d[y], y, d)) === g && ((g = !g) ? o.lineStart() : o.lineEnd()), g && o.point(+t(p, y, d), +e(p, y, d));
    if (S) return o = null, S + "" || null;
  }
  return s.x = function(d) {
    return arguments.length ? (t = typeof d == "function" ? d : ie(+d), s) : t;
  }, s.y = function(d) {
    return arguments.length ? (e = typeof d == "function" ? d : ie(+d), s) : e;
  }, s.defined = function(d) {
    return arguments.length ? (r = typeof d == "function" ? d : ie(!!d), s) : r;
  }, s.curve = function(d) {
    return arguments.length ? (l = d, a != null && (o = l(a)), s) : l;
  }, s.context = function(d) {
    return arguments.length ? (d == null ? a = o = null : o = l(a = d), s) : a;
  }, s;
}
function Vf(t, e, r) {
  var a = null, l = ie(!0), o = null, f = hh, s = null, d = n1(y);
  t = typeof t == "function" ? t : t === void 0 ? zj : ie(+t), e = typeof e == "function" ? e : ie(e === void 0 ? 0 : +e), r = typeof r == "function" ? r : r === void 0 ? Bj : ie(+r);
  function y(p) {
    var g, S, x, O = (p = r1(p)).length, _, T = !1, E, C = new Array(O), N = new Array(O);
    for (o == null && (s = f(E = d())), g = 0; g <= O; ++g) {
      if (!(g < O && l(_ = p[g], g, p)) === T)
        if (T = !T)
          S = g, s.areaStart(), s.lineStart();
        else {
          for (s.lineEnd(), s.lineStart(), x = g - 1; x >= S; --x)
            s.point(C[x], N[x]);
          s.lineEnd(), s.areaEnd();
        }
      T && (C[g] = +t(_, g, p), N[g] = +e(_, g, p), s.point(a ? +a(_, g, p) : C[g], r ? +r(_, g, p) : N[g]));
    }
    if (E) return s = null, E + "" || null;
  }
  function m() {
    return $j().defined(l).curve(f).context(o);
  }
  return y.x = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : ie(+p), a = null, y) : t;
  }, y.x0 = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : ie(+p), y) : t;
  }, y.x1 = function(p) {
    return arguments.length ? (a = p == null ? null : typeof p == "function" ? p : ie(+p), y) : a;
  }, y.y = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : ie(+p), r = null, y) : e;
  }, y.y0 = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : ie(+p), y) : e;
  }, y.y1 = function(p) {
    return arguments.length ? (r = p == null ? null : typeof p == "function" ? p : ie(+p), y) : r;
  }, y.lineX0 = y.lineY0 = function() {
    return m().x(t).y(e);
  }, y.lineY1 = function() {
    return m().x(t).y(r);
  }, y.lineX1 = function() {
    return m().x(a).y(e);
  }, y.defined = function(p) {
    return arguments.length ? (l = typeof p == "function" ? p : ie(!!p), y) : l;
  }, y.curve = function(p) {
    return arguments.length ? (f = p, o != null && (s = f(o)), y) : f;
  }, y.context = function(p) {
    return arguments.length ? (p == null ? o = s = null : s = f(o = p), y) : o;
  }, y;
}
class Uj {
  constructor(e, r) {
    this._context = e, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(e, r) {
    switch (e = +e, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(e, r) : this._context.moveTo(e, r);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, r, e, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, e, this._y0, e, r);
        break;
      }
    }
    this._x0 = e, this._y0 = r;
  }
}
function S4(t) {
  return new Uj(t, !0);
}
function O4(t) {
  return new Uj(t, !1);
}
var a1 = {
  draw(t, e) {
    const r = Wn(e / fs);
    t.moveTo(r, 0), t.arc(0, 0, r, 0, sh);
  }
}, x4 = {
  draw(t, e) {
    const r = Wn(e / 5) / 2;
    t.moveTo(-3 * r, -r), t.lineTo(-r, -r), t.lineTo(-r, -3 * r), t.lineTo(r, -3 * r), t.lineTo(r, -r), t.lineTo(3 * r, -r), t.lineTo(3 * r, r), t.lineTo(r, r), t.lineTo(r, 3 * r), t.lineTo(-r, 3 * r), t.lineTo(-r, r), t.lineTo(-3 * r, r), t.closePath();
  }
};
const Lj = Wn(1 / 3), A4 = Lj * 2;
var w4 = {
  draw(t, e) {
    const r = Wn(e / A4), a = r * Lj;
    t.moveTo(0, -r), t.lineTo(a, 0), t.lineTo(0, r), t.lineTo(-a, 0), t.closePath();
  }
}, T4 = {
  draw(t, e) {
    const r = Wn(e), a = -r / 2;
    t.rect(a, a, r, r);
  }
};
const E4 = 0.8908130915292852, Ij = cs(fs / 10) / cs(7 * fs / 10), M4 = cs(sh / 10) * Ij, C4 = -Pj(sh / 10) * Ij;
var j4 = {
  draw(t, e) {
    const r = Wn(e * E4), a = M4 * r, l = C4 * r;
    t.moveTo(0, -r), t.lineTo(a, l);
    for (let o = 1; o < 5; ++o) {
      const f = sh * o / 5, s = Pj(f), d = cs(f);
      t.lineTo(d * r, -s * r), t.lineTo(s * a - d * l, d * a + s * l);
    }
    t.closePath();
  }
};
const $p = Wn(3);
var N4 = {
  draw(t, e) {
    const r = -Wn(e / ($p * 3));
    t.moveTo(0, r * 2), t.lineTo(-$p * r, -r), t.lineTo($p * r, -r), t.closePath();
  }
};
const Rn = -0.5, Pn = Wn(3) / 2, z0 = 1 / Wn(12), D4 = (z0 / 2 + 1) * 3;
var R4 = {
  draw(t, e) {
    const r = Wn(e / D4), a = r / 2, l = r * z0, o = a, f = r * z0 + r, s = -o, d = f;
    t.moveTo(a, l), t.lineTo(o, f), t.lineTo(s, d), t.lineTo(Rn * a - Pn * l, Pn * a + Rn * l), t.lineTo(Rn * o - Pn * f, Pn * o + Rn * f), t.lineTo(Rn * s - Pn * d, Pn * s + Rn * d), t.lineTo(Rn * a + Pn * l, Rn * l - Pn * a), t.lineTo(Rn * o + Pn * f, Rn * f - Pn * o), t.lineTo(Rn * s + Pn * d, Rn * d - Pn * s), t.closePath();
  }
};
function P4(t, e) {
  let r = null, a = n1(l);
  t = typeof t == "function" ? t : ie(t || a1), e = typeof e == "function" ? e : ie(e === void 0 ? 64 : +e);
  function l() {
    let o;
    if (r || (r = o = a()), t.apply(this, arguments).draw(r, +e.apply(this, arguments)), o) return r = null, o + "" || null;
  }
  return l.type = function(o) {
    return arguments.length ? (t = typeof o == "function" ? o : ie(o), l) : t;
  }, l.size = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : ie(+o), l) : e;
  }, l.context = function(o) {
    return arguments.length ? (r = o ?? null, l) : r;
  }, l;
}
function Da() {
}
function ss(t, e, r) {
  t._context.bezierCurveTo(
    (2 * t._x0 + t._x1) / 3,
    (2 * t._y0 + t._y1) / 3,
    (t._x0 + 2 * t._x1) / 3,
    (t._y0 + 2 * t._y1) / 3,
    (t._x0 + 4 * t._x1 + e) / 6,
    (t._y0 + 4 * t._y1 + r) / 6
  );
}
function dh(t) {
  this._context = t;
}
dh.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        ss(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        ss(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e;
  }
};
function q4(t) {
  return new dh(t);
}
function Hj(t) {
  this._context = t;
}
Hj.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._x2 = t, this._y2 = e;
        break;
      case 1:
        this._point = 2, this._x3 = t, this._y3 = e;
        break;
      case 2:
        this._point = 3, this._x4 = t, this._y4 = e, this._context.moveTo((this._x0 + 4 * this._x1 + t) / 6, (this._y0 + 4 * this._y1 + e) / 6);
        break;
      default:
        ss(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e;
  }
};
function z4(t) {
  return new Hj(t);
}
function Gj(t) {
  this._context = t;
}
Gj.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + t) / 6, a = (this._y0 + 4 * this._y1 + e) / 6;
        this._line ? this._context.lineTo(r, a) : this._context.moveTo(r, a);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        ss(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e;
  }
};
function B4(t) {
  return new Gj(t);
}
function kj(t, e) {
  this._basis = new dh(t), this._beta = e;
}
kj.prototype = {
  lineStart: function() {
    this._x = [], this._y = [], this._basis.lineStart();
  },
  lineEnd: function() {
    var t = this._x, e = this._y, r = t.length - 1;
    if (r > 0)
      for (var a = t[0], l = e[0], o = t[r] - a, f = e[r] - l, s = -1, d; ++s <= r; )
        d = s / r, this._basis.point(
          this._beta * t[s] + (1 - this._beta) * (a + d * o),
          this._beta * e[s] + (1 - this._beta) * (l + d * f)
        );
    this._x = this._y = null, this._basis.lineEnd();
  },
  point: function(t, e) {
    this._x.push(+t), this._y.push(+e);
  }
};
(function t(e) {
  function r(a) {
    return e === 1 ? new dh(a) : new kj(a, e);
  }
  return r.beta = function(a) {
    return t(+a);
  }, r;
})(0.85);
function hs(t, e, r) {
  t._context.bezierCurveTo(
    t._x1 + t._k * (t._x2 - t._x0),
    t._y1 + t._k * (t._y2 - t._y0),
    t._x2 + t._k * (t._x1 - e),
    t._y2 + t._k * (t._y1 - r),
    t._x2,
    t._y2
  );
}
function i1(t, e) {
  this._context = t, this._k = (1 - e) / 6;
}
i1.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        hs(this, this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2, this._x1 = t, this._y1 = e;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        hs(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return new i1(a, e);
  }
  return r.tension = function(a) {
    return t(+a);
  }, r;
})(0);
function u1(t, e) {
  this._context = t, this._k = (1 - e) / 6;
}
u1.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._x3 = t, this._y3 = e;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = e);
        break;
      case 2:
        this._point = 3, this._x5 = t, this._y5 = e;
        break;
      default:
        hs(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return new u1(a, e);
  }
  return r.tension = function(a) {
    return t(+a);
  }, r;
})(0);
function l1(t, e) {
  this._context = t, this._k = (1 - e) / 6;
}
l1.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        hs(this, t, e);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return new l1(a, e);
  }
  return r.tension = function(a) {
    return t(+a);
  }, r;
})(0);
function o1(t, e, r) {
  var a = t._x1, l = t._y1, o = t._x2, f = t._y2;
  if (t._l01_a > nT) {
    var s = 2 * t._l01_2a + 3 * t._l01_a * t._l12_a + t._l12_2a, d = 3 * t._l01_a * (t._l01_a + t._l12_a);
    a = (a * s - t._x0 * t._l12_2a + t._x2 * t._l01_2a) / d, l = (l * s - t._y0 * t._l12_2a + t._y2 * t._l01_2a) / d;
  }
  if (t._l23_a > nT) {
    var y = 2 * t._l23_2a + 3 * t._l23_a * t._l12_a + t._l12_2a, m = 3 * t._l23_a * (t._l23_a + t._l12_a);
    o = (o * y + t._x1 * t._l23_2a - e * t._l12_2a) / m, f = (f * y + t._y1 * t._l23_2a - r * t._l12_2a) / m;
  }
  t._context.bezierCurveTo(a, l, o, f, t._x2, t._y2);
}
function Yj(t, e) {
  this._context = t, this._alpha = e;
}
Yj.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    if (t = +t, e = +e, this._point) {
      var r = this._x2 - t, a = this._y2 - e;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + a * a, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        o1(this, t, e);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return e ? new Yj(a, e) : new i1(a, 0);
  }
  return r.alpha = function(a) {
    return t(+a);
  }, r;
})(0.5);
function Xj(t, e) {
  this._context = t, this._alpha = e;
}
Xj.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(t, e) {
    if (t = +t, e = +e, this._point) {
      var r = this._x2 - t, a = this._y2 - e;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + a * a, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._x3 = t, this._y3 = e;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = e);
        break;
      case 2:
        this._point = 3, this._x5 = t, this._y5 = e;
        break;
      default:
        o1(this, t, e);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return e ? new Xj(a, e) : new u1(a, 0);
  }
  return r.alpha = function(a) {
    return t(+a);
  }, r;
})(0.5);
function Vj(t, e) {
  this._context = t, this._alpha = e;
}
Vj.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    if (t = +t, e = +e, this._point) {
      var r = this._x2 - t, a = this._y2 - e;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + a * a, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        o1(this, t, e);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e;
  }
};
(function t(e) {
  function r(a) {
    return e ? new Vj(a, e) : new l1(a, 0);
  }
  return r.alpha = function(a) {
    return t(+a);
  }, r;
})(0.5);
function Kj(t) {
  this._context = t;
}
Kj.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(t, e) {
    t = +t, e = +e, this._point ? this._context.lineTo(t, e) : (this._point = 1, this._context.moveTo(t, e));
  }
};
function $4(t) {
  return new Kj(t);
}
function rT(t) {
  return t < 0 ? -1 : 1;
}
function aT(t, e, r) {
  var a = t._x1 - t._x0, l = e - t._x1, o = (t._y1 - t._y0) / (a || l < 0 && -0), f = (r - t._y1) / (l || a < 0 && -0), s = (o * l + f * a) / (a + l);
  return (rT(o) + rT(f)) * Math.min(Math.abs(o), Math.abs(f), 0.5 * Math.abs(s)) || 0;
}
function iT(t, e) {
  var r = t._x1 - t._x0;
  return r ? (3 * (t._y1 - t._y0) / r - e) / 2 : e;
}
function Up(t, e, r) {
  var a = t._x0, l = t._y0, o = t._x1, f = t._y1, s = (o - a) / 3;
  t._context.bezierCurveTo(a + s, l + s * e, o - s, f - s * r, o, f);
}
function ds(t) {
  this._context = t;
}
ds.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Up(this, this._t0, iT(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(t, e) {
    var r = NaN;
    if (t = +t, e = +e, !(t === this._x1 && e === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Up(this, iT(this, r = aT(this, t, e)), r);
          break;
        default:
          Up(this, this._t0, r = aT(this, t, e));
          break;
      }
      this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e, this._t0 = r;
    }
  }
};
function Zj(t) {
  this._context = new Qj(t);
}
(Zj.prototype = Object.create(ds.prototype)).point = function(t, e) {
  ds.prototype.point.call(this, e, t);
};
function Qj(t) {
  this._context = t;
}
Qj.prototype = {
  moveTo: function(t, e) {
    this._context.moveTo(e, t);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(t, e) {
    this._context.lineTo(e, t);
  },
  bezierCurveTo: function(t, e, r, a, l, o) {
    this._context.bezierCurveTo(e, t, a, r, o, l);
  }
};
function U4(t) {
  return new ds(t);
}
function L4(t) {
  return new Zj(t);
}
function Fj(t) {
  this._context = t;
}
Fj.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var t = this._x, e = this._y, r = t.length;
    if (r)
      if (this._line ? this._context.lineTo(t[0], e[0]) : this._context.moveTo(t[0], e[0]), r === 2)
        this._context.lineTo(t[1], e[1]);
      else
        for (var a = uT(t), l = uT(e), o = 0, f = 1; f < r; ++o, ++f)
          this._context.bezierCurveTo(a[0][o], l[0][o], a[1][o], l[1][o], t[f], e[f]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(t, e) {
    this._x.push(+t), this._y.push(+e);
  }
};
function uT(t) {
  var e, r = t.length - 1, a, l = new Array(r), o = new Array(r), f = new Array(r);
  for (l[0] = 0, o[0] = 2, f[0] = t[0] + 2 * t[1], e = 1; e < r - 1; ++e) l[e] = 1, o[e] = 4, f[e] = 4 * t[e] + 2 * t[e + 1];
  for (l[r - 1] = 2, o[r - 1] = 7, f[r - 1] = 8 * t[r - 1] + t[r], e = 1; e < r; ++e) a = l[e] / o[e - 1], o[e] -= a, f[e] -= a * f[e - 1];
  for (l[r - 1] = f[r - 1] / o[r - 1], e = r - 2; e >= 0; --e) l[e] = (f[e] - l[e + 1]) / o[e];
  for (o[r - 1] = (t[r] + l[r - 1]) / 2, e = 0; e < r - 1; ++e) o[e] = 2 * t[e + 1] - l[e + 1];
  return [l, o];
}
function I4(t) {
  return new Fj(t);
}
function vh(t, e) {
  this._context = t, this._t = e;
}
vh.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(t, e) {
    switch (t = +t, e = +e, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, e), this._context.lineTo(t, e);
        else {
          var r = this._x * (1 - this._t) + t * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, e);
        }
        break;
      }
    }
    this._x = t, this._y = e;
  }
};
function H4(t) {
  return new vh(t, 0.5);
}
function G4(t) {
  return new vh(t, 0);
}
function k4(t) {
  return new vh(t, 1);
}
function Ru(t, e) {
  if ((f = t.length) > 1)
    for (var r = 1, a, l, o = t[e[0]], f, s = o.length; r < f; ++r)
      for (l = o, o = t[e[r]], a = 0; a < s; ++a)
        o[a][1] += o[a][0] = isNaN(l[a][1]) ? l[a][0] : l[a][1];
}
function B0(t) {
  for (var e = t.length, r = new Array(e); --e >= 0; ) r[e] = e;
  return r;
}
function Y4(t, e) {
  return t[e];
}
function X4(t) {
  const e = [];
  return e.key = t, e;
}
function V4() {
  var t = ie([]), e = B0, r = Ru, a = Y4;
  function l(o) {
    var f = Array.from(t.apply(this, arguments), X4), s, d = f.length, y = -1, m;
    for (const p of o)
      for (s = 0, ++y; s < d; ++s)
        (f[s][y] = [0, +a(p, f[s].key, y, o)]).data = p;
    for (s = 0, m = r1(e(f)); s < d; ++s)
      f[m[s]].index = s;
    return r(f, m), f;
  }
  return l.keys = function(o) {
    return arguments.length ? (t = typeof o == "function" ? o : ie(Array.from(o)), l) : t;
  }, l.value = function(o) {
    return arguments.length ? (a = typeof o == "function" ? o : ie(+o), l) : a;
  }, l.order = function(o) {
    return arguments.length ? (e = o == null ? B0 : typeof o == "function" ? o : ie(Array.from(o)), l) : e;
  }, l.offset = function(o) {
    return arguments.length ? (r = o ?? Ru, l) : r;
  }, l;
}
function K4(t, e) {
  if ((a = t.length) > 0) {
    for (var r, a, l = 0, o = t[0].length, f; l < o; ++l) {
      for (f = r = 0; r < a; ++r) f += t[r][l][1] || 0;
      if (f) for (r = 0; r < a; ++r) t[r][l][1] /= f;
    }
    Ru(t, e);
  }
}
function Z4(t, e) {
  if ((l = t.length) > 0) {
    for (var r = 0, a = t[e[0]], l, o = a.length; r < o; ++r) {
      for (var f = 0, s = 0; f < l; ++f) s += t[f][r][1] || 0;
      a[r][1] += a[r][0] = -s / 2;
    }
    Ru(t, e);
  }
}
function Q4(t, e) {
  if (!(!((f = t.length) > 0) || !((o = (l = t[e[0]]).length) > 0))) {
    for (var r = 0, a = 1, l, o, f; a < o; ++a) {
      for (var s = 0, d = 0, y = 0; s < f; ++s) {
        for (var m = t[e[s]], p = m[a][1] || 0, g = m[a - 1][1] || 0, S = (p - g) / 2, x = 0; x < s; ++x) {
          var O = t[e[x]], _ = O[a][1] || 0, T = O[a - 1][1] || 0;
          S += _ - T;
        }
        d += p, y += S * p;
      }
      l[a - 1][1] += l[a - 1][0] = r, d && (r -= y / d);
    }
    l[a - 1][1] += l[a - 1][0] = r, Ru(t, e);
  }
}
function To(t) {
  "@babel/helpers - typeof";
  return To = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, To(t);
}
var F4 = ["type", "size", "sizeType"];
function $0() {
  return $0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, $0.apply(this, arguments);
}
function lT(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function oT(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? lT(Object(r), !0).forEach(function(a) {
      W4(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : lT(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function W4(t, e, r) {
  return e = J4(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function J4(t) {
  var e = t5(t, "string");
  return To(e) == "symbol" ? e : e + "";
}
function t5(t, e) {
  if (To(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (To(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function e5(t, e) {
  if (t == null) return {};
  var r = n5(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function n5(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
var Wj = {
  symbolCircle: a1,
  symbolCross: x4,
  symbolDiamond: w4,
  symbolSquare: T4,
  symbolStar: j4,
  symbolTriangle: N4,
  symbolWye: R4
}, r5 = Math.PI / 180, a5 = function(e) {
  var r = "symbol".concat(fh(e));
  return Wj[r] || a1;
}, i5 = function(e, r, a) {
  if (r === "area")
    return e;
  switch (a) {
    case "cross":
      return 5 * e * e / 9;
    case "diamond":
      return 0.5 * e * e / Math.sqrt(3);
    case "square":
      return e * e;
    case "star": {
      var l = 18 * r5;
      return 1.25 * e * e * (Math.tan(l) - Math.tan(l * 2) * Math.pow(Math.tan(l), 2));
    }
    case "triangle":
      return Math.sqrt(3) * e * e / 4;
    case "wye":
      return (21 - 10 * Math.sqrt(3)) * e * e / 8;
    default:
      return Math.PI * e * e / 4;
  }
}, u5 = function(e, r) {
  Wj["symbol".concat(fh(e))] = r;
}, c1 = function(e) {
  var r = e.type, a = r === void 0 ? "circle" : r, l = e.size, o = l === void 0 ? 64 : l, f = e.sizeType, s = f === void 0 ? "area" : f, d = e5(e, F4), y = oT(oT({}, d), {}, {
    type: a,
    size: o,
    sizeType: s
  }), m = function() {
    var _ = a5(a), T = P4().type(_).size(i5(o, s, a));
    return T();
  }, p = y.className, g = y.cx, S = y.cy, x = Dt(y, !0);
  return g === +g && S === +S && o === +o ? /* @__PURE__ */ B.createElement("path", $0({}, x, {
    className: $t("recharts-symbols", p),
    transform: "translate(".concat(g, ", ").concat(S, ")"),
    d: m()
  })) : null;
};
c1.registerSymbol = u5;
function Pu(t) {
  "@babel/helpers - typeof";
  return Pu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Pu(t);
}
function U0() {
  return U0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, U0.apply(this, arguments);
}
function cT(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function l5(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? cT(Object(r), !0).forEach(function(a) {
      Eo(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : cT(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function o5(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function c5(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, tN(a.key), a);
  }
}
function f5(t, e, r) {
  return e && c5(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function s5(t, e, r) {
  return e = vs(e), h5(t, Jj() ? Reflect.construct(e, r || [], vs(t).constructor) : e.apply(t, r));
}
function h5(t, e) {
  if (e && (Pu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return d5(t);
}
function d5(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function Jj() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Jj = function() {
    return !!t;
  })();
}
function vs(t) {
  return vs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, vs(t);
}
function v5(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && L0(t, e);
}
function L0(t, e) {
  return L0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, L0(t, e);
}
function Eo(t, e, r) {
  return e = tN(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function tN(t) {
  var e = y5(t, "string");
  return Pu(e) == "symbol" ? e : e + "";
}
function y5(t, e) {
  if (Pu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Pu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var qn = 32, f1 = /* @__PURE__ */ (function(t) {
  function e() {
    return o5(this, e), s5(this, e, arguments);
  }
  return v5(e, t), f5(e, [{
    key: "renderIcon",
    value: (
      /**
       * Render the path of icon
       * @param {Object} data Data of each legend item
       * @return {String} Path element
       */
      function(a) {
        var l = this.props.inactiveColor, o = qn / 2, f = qn / 6, s = qn / 3, d = a.inactive ? l : a.color;
        if (a.type === "plainline")
          return /* @__PURE__ */ B.createElement("line", {
            strokeWidth: 4,
            fill: "none",
            stroke: d,
            strokeDasharray: a.payload.strokeDasharray,
            x1: 0,
            y1: o,
            x2: qn,
            y2: o,
            className: "recharts-legend-icon"
          });
        if (a.type === "line")
          return /* @__PURE__ */ B.createElement("path", {
            strokeWidth: 4,
            fill: "none",
            stroke: d,
            d: "M0,".concat(o, "h").concat(s, `
            A`).concat(f, ",").concat(f, ",0,1,1,").concat(2 * s, ",").concat(o, `
            H`).concat(qn, "M").concat(2 * s, ",").concat(o, `
            A`).concat(f, ",").concat(f, ",0,1,1,").concat(s, ",").concat(o),
            className: "recharts-legend-icon"
          });
        if (a.type === "rect")
          return /* @__PURE__ */ B.createElement("path", {
            stroke: "none",
            fill: d,
            d: "M0,".concat(qn / 8, "h").concat(qn, "v").concat(qn * 3 / 4, "h").concat(-qn, "z"),
            className: "recharts-legend-icon"
          });
        if (/* @__PURE__ */ B.isValidElement(a.legendIcon)) {
          var y = l5({}, a);
          return delete y.legendIcon, /* @__PURE__ */ B.cloneElement(a.legendIcon, y);
        }
        return /* @__PURE__ */ B.createElement(c1, {
          fill: d,
          cx: o,
          cy: o,
          size: qn,
          sizeType: "diameter",
          type: a.type
        });
      }
    )
    /**
     * Draw items of legend
     * @return {ReactElement} Items
     */
  }, {
    key: "renderItems",
    value: function() {
      var a = this, l = this.props, o = l.payload, f = l.iconSize, s = l.layout, d = l.formatter, y = l.inactiveColor, m = {
        x: 0,
        y: 0,
        width: qn,
        height: qn
      }, p = {
        display: s === "horizontal" ? "inline-block" : "block",
        marginRight: 10
      }, g = {
        display: "inline-block",
        verticalAlign: "middle",
        marginRight: 4
      };
      return o.map(function(S, x) {
        var O = S.formatter || d, _ = $t(Eo(Eo({
          "recharts-legend-item": !0
        }, "legend-item-".concat(x), !0), "inactive", S.inactive));
        if (S.type === "none")
          return null;
        var T = Et(S.value) ? null : S.value;
        Ir(
          !Et(S.value),
          `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`
          // eslint-disable-line max-len
        );
        var E = S.inactive ? y : S.color;
        return /* @__PURE__ */ B.createElement("li", U0({
          className: _,
          style: p,
          key: "legend-item-".concat(x)
        }, os(a.props, S, x)), /* @__PURE__ */ B.createElement(R0, {
          width: f,
          height: f,
          viewBox: m,
          style: g
        }, a.renderIcon(S)), /* @__PURE__ */ B.createElement("span", {
          className: "recharts-legend-item-text",
          style: {
            color: E
          }
        }, O ? O(T, S, x) : T));
      });
    }
  }, {
    key: "render",
    value: function() {
      var a = this.props, l = a.payload, o = a.layout, f = a.align;
      if (!l || !l.length)
        return null;
      var s = {
        padding: 0,
        margin: 0,
        textAlign: o === "horizontal" ? f : "left"
      };
      return /* @__PURE__ */ B.createElement("ul", {
        className: "recharts-default-legend",
        style: s
      }, this.renderItems());
    }
  }]);
})(ot.PureComponent);
Eo(f1, "displayName", "Legend");
Eo(f1, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "middle",
  inactiveColor: "#ccc"
});
var Lp, fT;
function p5() {
  if (fT) return Lp;
  fT = 1;
  var t = lh();
  function e() {
    this.__data__ = new t(), this.size = 0;
  }
  return Lp = e, Lp;
}
var Ip, sT;
function m5() {
  if (sT) return Ip;
  sT = 1;
  function t(e) {
    var r = this.__data__, a = r.delete(e);
    return this.size = r.size, a;
  }
  return Ip = t, Ip;
}
var Hp, hT;
function g5() {
  if (hT) return Hp;
  hT = 1;
  function t(e) {
    return this.__data__.get(e);
  }
  return Hp = t, Hp;
}
var Gp, dT;
function b5() {
  if (dT) return Gp;
  dT = 1;
  function t(e) {
    return this.__data__.has(e);
  }
  return Gp = t, Gp;
}
var kp, vT;
function _5() {
  if (vT) return kp;
  vT = 1;
  var t = lh(), e = Qb(), r = Fb(), a = 200;
  function l(o, f) {
    var s = this.__data__;
    if (s instanceof t) {
      var d = s.__data__;
      if (!e || d.length < a - 1)
        return d.push([o, f]), this.size = ++s.size, this;
      s = this.__data__ = new r(d);
    }
    return s.set(o, f), this.size = s.size, this;
  }
  return kp = l, kp;
}
var Yp, yT;
function eN() {
  if (yT) return Yp;
  yT = 1;
  var t = lh(), e = p5(), r = m5(), a = g5(), l = b5(), o = _5();
  function f(s) {
    var d = this.__data__ = new t(s);
    this.size = d.size;
  }
  return f.prototype.clear = e, f.prototype.delete = r, f.prototype.get = a, f.prototype.has = l, f.prototype.set = o, Yp = f, Yp;
}
var Xp, pT;
function S5() {
  if (pT) return Xp;
  pT = 1;
  var t = "__lodash_hash_undefined__";
  function e(r) {
    return this.__data__.set(r, t), this;
  }
  return Xp = e, Xp;
}
var Vp, mT;
function O5() {
  if (mT) return Vp;
  mT = 1;
  function t(e) {
    return this.__data__.has(e);
  }
  return Vp = t, Vp;
}
var Kp, gT;
function nN() {
  if (gT) return Kp;
  gT = 1;
  var t = Fb(), e = S5(), r = O5();
  function a(l) {
    var o = -1, f = l == null ? 0 : l.length;
    for (this.__data__ = new t(); ++o < f; )
      this.add(l[o]);
  }
  return a.prototype.add = a.prototype.push = e, a.prototype.has = r, Kp = a, Kp;
}
var Zp, bT;
function rN() {
  if (bT) return Zp;
  bT = 1;
  function t(e, r) {
    for (var a = -1, l = e == null ? 0 : e.length; ++a < l; )
      if (r(e[a], a, e))
        return !0;
    return !1;
  }
  return Zp = t, Zp;
}
var Qp, _T;
function aN() {
  if (_T) return Qp;
  _T = 1;
  function t(e, r) {
    return e.has(r);
  }
  return Qp = t, Qp;
}
var Fp, ST;
function iN() {
  if (ST) return Fp;
  ST = 1;
  var t = nN(), e = rN(), r = aN(), a = 1, l = 2;
  function o(f, s, d, y, m, p) {
    var g = d & a, S = f.length, x = s.length;
    if (S != x && !(g && x > S))
      return !1;
    var O = p.get(f), _ = p.get(s);
    if (O && _)
      return O == s && _ == f;
    var T = -1, E = !0, C = d & l ? new t() : void 0;
    for (p.set(f, s), p.set(s, f); ++T < S; ) {
      var N = f[T], A = s[T];
      if (y)
        var w = g ? y(A, N, T, s, f, p) : y(N, A, T, f, s, p);
      if (w !== void 0) {
        if (w)
          continue;
        E = !1;
        break;
      }
      if (C) {
        if (!e(s, function(j, D) {
          if (!r(C, D) && (N === j || m(N, j, d, y, p)))
            return C.push(D);
        })) {
          E = !1;
          break;
        }
      } else if (!(N === A || m(N, A, d, y, p))) {
        E = !1;
        break;
      }
    }
    return p.delete(f), p.delete(s), E;
  }
  return Fp = o, Fp;
}
var Wp, OT;
function x5() {
  if (OT) return Wp;
  OT = 1;
  var t = gr(), e = t.Uint8Array;
  return Wp = e, Wp;
}
var Jp, xT;
function A5() {
  if (xT) return Jp;
  xT = 1;
  function t(e) {
    var r = -1, a = Array(e.size);
    return e.forEach(function(l, o) {
      a[++r] = [o, l];
    }), a;
  }
  return Jp = t, Jp;
}
var tm, AT;
function s1() {
  if (AT) return tm;
  AT = 1;
  function t(e) {
    var r = -1, a = Array(e.size);
    return e.forEach(function(l) {
      a[++r] = l;
    }), a;
  }
  return tm = t, tm;
}
var em, wT;
function w5() {
  if (wT) return em;
  wT = 1;
  var t = cc(), e = x5(), r = Zb(), a = iN(), l = A5(), o = s1(), f = 1, s = 2, d = "[object Boolean]", y = "[object Date]", m = "[object Error]", p = "[object Map]", g = "[object Number]", S = "[object RegExp]", x = "[object Set]", O = "[object String]", _ = "[object Symbol]", T = "[object ArrayBuffer]", E = "[object DataView]", C = t ? t.prototype : void 0, N = C ? C.valueOf : void 0;
  function A(w, j, D, z, K, I, $) {
    switch (D) {
      case E:
        if (w.byteLength != j.byteLength || w.byteOffset != j.byteOffset)
          return !1;
        w = w.buffer, j = j.buffer;
      case T:
        return !(w.byteLength != j.byteLength || !I(new e(w), new e(j)));
      case d:
      case y:
      case g:
        return r(+w, +j);
      case m:
        return w.name == j.name && w.message == j.message;
      case S:
      case O:
        return w == j + "";
      case p:
        var Z = l;
      case x:
        var W = z & f;
        if (Z || (Z = o), w.size != j.size && !W)
          return !1;
        var V = $.get(w);
        if (V)
          return V == j;
        z |= s, $.set(w, j);
        var H = a(Z(w), Z(j), z, K, I, $);
        return $.delete(w), H;
      case _:
        if (N)
          return N.call(w) == N.call(j);
    }
    return !1;
  }
  return em = A, em;
}
var nm, TT;
function uN() {
  if (TT) return nm;
  TT = 1;
  function t(e, r) {
    for (var a = -1, l = r.length, o = e.length; ++a < l; )
      e[o + a] = r[a];
    return e;
  }
  return nm = t, nm;
}
var rm, ET;
function T5() {
  if (ET) return rm;
  ET = 1;
  var t = uN(), e = ln();
  function r(a, l, o) {
    var f = l(a);
    return e(a) ? f : t(f, o(a));
  }
  return rm = r, rm;
}
var am, MT;
function E5() {
  if (MT) return am;
  MT = 1;
  function t(e, r) {
    for (var a = -1, l = e == null ? 0 : e.length, o = 0, f = []; ++a < l; ) {
      var s = e[a];
      r(s, a, e) && (f[o++] = s);
    }
    return f;
  }
  return am = t, am;
}
var im, CT;
function M5() {
  if (CT) return im;
  CT = 1;
  function t() {
    return [];
  }
  return im = t, im;
}
var um, jT;
function C5() {
  if (jT) return um;
  jT = 1;
  var t = E5(), e = M5(), r = Object.prototype, a = r.propertyIsEnumerable, l = Object.getOwnPropertySymbols, o = l ? function(f) {
    return f == null ? [] : (f = Object(f), t(l(f), function(s) {
      return a.call(f, s);
    }));
  } : e;
  return um = o, um;
}
var lm, NT;
function j5() {
  if (NT) return lm;
  NT = 1;
  function t(e, r) {
    for (var a = -1, l = Array(e); ++a < e; )
      l[a] = r(a);
    return l;
  }
  return lm = t, lm;
}
var om, DT;
function N5() {
  if (DT) return om;
  DT = 1;
  var t = Vr(), e = Kr(), r = "[object Arguments]";
  function a(l) {
    return e(l) && t(l) == r;
  }
  return om = a, om;
}
var cm, RT;
function h1() {
  if (RT) return cm;
  RT = 1;
  var t = N5(), e = Kr(), r = Object.prototype, a = r.hasOwnProperty, l = r.propertyIsEnumerable, o = t(/* @__PURE__ */ (function() {
    return arguments;
  })()) ? t : function(f) {
    return e(f) && a.call(f, "callee") && !l.call(f, "callee");
  };
  return cm = o, cm;
}
var go = { exports: {} }, fm, PT;
function D5() {
  if (PT) return fm;
  PT = 1;
  function t() {
    return !1;
  }
  return fm = t, fm;
}
go.exports;
var qT;
function lN() {
  return qT || (qT = 1, (function(t, e) {
    var r = gr(), a = D5(), l = e && !e.nodeType && e, o = l && !0 && t && !t.nodeType && t, f = o && o.exports === l, s = f ? r.Buffer : void 0, d = s ? s.isBuffer : void 0, y = d || a;
    t.exports = y;
  })(go, go.exports)), go.exports;
}
var sm, zT;
function d1() {
  if (zT) return sm;
  zT = 1;
  var t = 9007199254740991, e = /^(?:0|[1-9]\d*)$/;
  function r(a, l) {
    var o = typeof a;
    return l = l ?? t, !!l && (o == "number" || o != "symbol" && e.test(a)) && a > -1 && a % 1 == 0 && a < l;
  }
  return sm = r, sm;
}
var hm, BT;
function v1() {
  if (BT) return hm;
  BT = 1;
  var t = 9007199254740991;
  function e(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= t;
  }
  return hm = e, hm;
}
var dm, $T;
function R5() {
  if ($T) return dm;
  $T = 1;
  var t = Vr(), e = v1(), r = Kr(), a = "[object Arguments]", l = "[object Array]", o = "[object Boolean]", f = "[object Date]", s = "[object Error]", d = "[object Function]", y = "[object Map]", m = "[object Number]", p = "[object Object]", g = "[object RegExp]", S = "[object Set]", x = "[object String]", O = "[object WeakMap]", _ = "[object ArrayBuffer]", T = "[object DataView]", E = "[object Float32Array]", C = "[object Float64Array]", N = "[object Int8Array]", A = "[object Int16Array]", w = "[object Int32Array]", j = "[object Uint8Array]", D = "[object Uint8ClampedArray]", z = "[object Uint16Array]", K = "[object Uint32Array]", I = {};
  I[E] = I[C] = I[N] = I[A] = I[w] = I[j] = I[D] = I[z] = I[K] = !0, I[a] = I[l] = I[_] = I[o] = I[T] = I[f] = I[s] = I[d] = I[y] = I[m] = I[p] = I[g] = I[S] = I[x] = I[O] = !1;
  function $(Z) {
    return r(Z) && e(Z.length) && !!I[t(Z)];
  }
  return dm = $, dm;
}
var vm, UT;
function oN() {
  if (UT) return vm;
  UT = 1;
  function t(e) {
    return function(r) {
      return e(r);
    };
  }
  return vm = t, vm;
}
var bo = { exports: {} };
bo.exports;
var LT;
function P5() {
  return LT || (LT = 1, (function(t, e) {
    var r = Aj(), a = e && !e.nodeType && e, l = a && !0 && t && !t.nodeType && t, o = l && l.exports === a, f = o && r.process, s = (function() {
      try {
        var d = l && l.require && l.require("util").types;
        return d || f && f.binding && f.binding("util");
      } catch {
      }
    })();
    t.exports = s;
  })(bo, bo.exports)), bo.exports;
}
var ym, IT;
function cN() {
  if (IT) return ym;
  IT = 1;
  var t = R5(), e = oN(), r = P5(), a = r && r.isTypedArray, l = a ? e(a) : t;
  return ym = l, ym;
}
var pm, HT;
function q5() {
  if (HT) return pm;
  HT = 1;
  var t = j5(), e = h1(), r = ln(), a = lN(), l = d1(), o = cN(), f = Object.prototype, s = f.hasOwnProperty;
  function d(y, m) {
    var p = r(y), g = !p && e(y), S = !p && !g && a(y), x = !p && !g && !S && o(y), O = p || g || S || x, _ = O ? t(y.length, String) : [], T = _.length;
    for (var E in y)
      (m || s.call(y, E)) && !(O && // Safari 9 has enumerable `arguments.length` in strict mode.
      (E == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      S && (E == "offset" || E == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      x && (E == "buffer" || E == "byteLength" || E == "byteOffset") || // Skip index properties.
      l(E, T))) && _.push(E);
    return _;
  }
  return pm = d, pm;
}
var mm, GT;
function z5() {
  if (GT) return mm;
  GT = 1;
  var t = Object.prototype;
  function e(r) {
    var a = r && r.constructor, l = typeof a == "function" && a.prototype || t;
    return r === l;
  }
  return mm = e, mm;
}
var gm, kT;
function fN() {
  if (kT) return gm;
  kT = 1;
  function t(e, r) {
    return function(a) {
      return e(r(a));
    };
  }
  return gm = t, gm;
}
var bm, YT;
function B5() {
  if (YT) return bm;
  YT = 1;
  var t = fN(), e = t(Object.keys, Object);
  return bm = e, bm;
}
var _m, XT;
function $5() {
  if (XT) return _m;
  XT = 1;
  var t = z5(), e = B5(), r = Object.prototype, a = r.hasOwnProperty;
  function l(o) {
    if (!t(o))
      return e(o);
    var f = [];
    for (var s in Object(o))
      a.call(o, s) && s != "constructor" && f.push(s);
    return f;
  }
  return _m = l, _m;
}
var Sm, VT;
function sc() {
  if (VT) return Sm;
  VT = 1;
  var t = Kb(), e = v1();
  function r(a) {
    return a != null && e(a.length) && !t(a);
  }
  return Sm = r, Sm;
}
var Om, KT;
function yh() {
  if (KT) return Om;
  KT = 1;
  var t = q5(), e = $5(), r = sc();
  function a(l) {
    return r(l) ? t(l) : e(l);
  }
  return Om = a, Om;
}
var xm, ZT;
function U5() {
  if (ZT) return xm;
  ZT = 1;
  var t = T5(), e = C5(), r = yh();
  function a(l) {
    return t(l, r, e);
  }
  return xm = a, xm;
}
var Am, QT;
function L5() {
  if (QT) return Am;
  QT = 1;
  var t = U5(), e = 1, r = Object.prototype, a = r.hasOwnProperty;
  function l(o, f, s, d, y, m) {
    var p = s & e, g = t(o), S = g.length, x = t(f), O = x.length;
    if (S != O && !p)
      return !1;
    for (var _ = S; _--; ) {
      var T = g[_];
      if (!(p ? T in f : a.call(f, T)))
        return !1;
    }
    var E = m.get(o), C = m.get(f);
    if (E && C)
      return E == f && C == o;
    var N = !0;
    m.set(o, f), m.set(f, o);
    for (var A = p; ++_ < S; ) {
      T = g[_];
      var w = o[T], j = f[T];
      if (d)
        var D = p ? d(j, w, T, f, o, m) : d(w, j, T, o, f, m);
      if (!(D === void 0 ? w === j || y(w, j, s, d, m) : D)) {
        N = !1;
        break;
      }
      A || (A = T == "constructor");
    }
    if (N && !A) {
      var z = o.constructor, K = f.constructor;
      z != K && "constructor" in o && "constructor" in f && !(typeof z == "function" && z instanceof z && typeof K == "function" && K instanceof K) && (N = !1);
    }
    return m.delete(o), m.delete(f), N;
  }
  return Am = l, Am;
}
var wm, FT;
function I5() {
  if (FT) return wm;
  FT = 1;
  var t = Ti(), e = gr(), r = t(e, "DataView");
  return wm = r, wm;
}
var Tm, WT;
function H5() {
  if (WT) return Tm;
  WT = 1;
  var t = Ti(), e = gr(), r = t(e, "Promise");
  return Tm = r, Tm;
}
var Em, JT;
function sN() {
  if (JT) return Em;
  JT = 1;
  var t = Ti(), e = gr(), r = t(e, "Set");
  return Em = r, Em;
}
var Mm, tE;
function G5() {
  if (tE) return Mm;
  tE = 1;
  var t = Ti(), e = gr(), r = t(e, "WeakMap");
  return Mm = r, Mm;
}
var Cm, eE;
function k5() {
  if (eE) return Cm;
  eE = 1;
  var t = I5(), e = Qb(), r = H5(), a = sN(), l = G5(), o = Vr(), f = wj(), s = "[object Map]", d = "[object Object]", y = "[object Promise]", m = "[object Set]", p = "[object WeakMap]", g = "[object DataView]", S = f(t), x = f(e), O = f(r), _ = f(a), T = f(l), E = o;
  return (t && E(new t(new ArrayBuffer(1))) != g || e && E(new e()) != s || r && E(r.resolve()) != y || a && E(new a()) != m || l && E(new l()) != p) && (E = function(C) {
    var N = o(C), A = N == d ? C.constructor : void 0, w = A ? f(A) : "";
    if (w)
      switch (w) {
        case S:
          return g;
        case x:
          return s;
        case O:
          return y;
        case _:
          return m;
        case T:
          return p;
      }
    return N;
  }), Cm = E, Cm;
}
var jm, nE;
function Y5() {
  if (nE) return jm;
  nE = 1;
  var t = eN(), e = iN(), r = w5(), a = L5(), l = k5(), o = ln(), f = lN(), s = cN(), d = 1, y = "[object Arguments]", m = "[object Array]", p = "[object Object]", g = Object.prototype, S = g.hasOwnProperty;
  function x(O, _, T, E, C, N) {
    var A = o(O), w = o(_), j = A ? m : l(O), D = w ? m : l(_);
    j = j == y ? p : j, D = D == y ? p : D;
    var z = j == p, K = D == p, I = j == D;
    if (I && f(O)) {
      if (!f(_))
        return !1;
      A = !0, z = !1;
    }
    if (I && !z)
      return N || (N = new t()), A || s(O) ? e(O, _, T, E, C, N) : r(O, _, j, T, E, C, N);
    if (!(T & d)) {
      var $ = z && S.call(O, "__wrapped__"), Z = K && S.call(_, "__wrapped__");
      if ($ || Z) {
        var W = $ ? O.value() : O, V = Z ? _.value() : _;
        return N || (N = new t()), C(W, V, T, E, N);
      }
    }
    return I ? (N || (N = new t()), a(O, _, T, E, C, N)) : !1;
  }
  return jm = x, jm;
}
var Nm, rE;
function y1() {
  if (rE) return Nm;
  rE = 1;
  var t = Y5(), e = Kr();
  function r(a, l, o, f, s) {
    return a === l ? !0 : a == null || l == null || !e(a) && !e(l) ? a !== a && l !== l : t(a, l, o, f, r, s);
  }
  return Nm = r, Nm;
}
var Dm, aE;
function X5() {
  if (aE) return Dm;
  aE = 1;
  var t = eN(), e = y1(), r = 1, a = 2;
  function l(o, f, s, d) {
    var y = s.length, m = y, p = !d;
    if (o == null)
      return !m;
    for (o = Object(o); y--; ) {
      var g = s[y];
      if (p && g[2] ? g[1] !== o[g[0]] : !(g[0] in o))
        return !1;
    }
    for (; ++y < m; ) {
      g = s[y];
      var S = g[0], x = o[S], O = g[1];
      if (p && g[2]) {
        if (x === void 0 && !(S in o))
          return !1;
      } else {
        var _ = new t();
        if (d)
          var T = d(x, O, S, o, f, _);
        if (!(T === void 0 ? e(O, x, r | a, d, _) : T))
          return !1;
      }
    }
    return !0;
  }
  return Dm = l, Dm;
}
var Rm, iE;
function hN() {
  if (iE) return Rm;
  iE = 1;
  var t = Ra();
  function e(r) {
    return r === r && !t(r);
  }
  return Rm = e, Rm;
}
var Pm, uE;
function V5() {
  if (uE) return Pm;
  uE = 1;
  var t = hN(), e = yh();
  function r(a) {
    for (var l = e(a), o = l.length; o--; ) {
      var f = l[o], s = a[f];
      l[o] = [f, s, t(s)];
    }
    return l;
  }
  return Pm = r, Pm;
}
var qm, lE;
function dN() {
  if (lE) return qm;
  lE = 1;
  function t(e, r) {
    return function(a) {
      return a == null ? !1 : a[e] === r && (r !== void 0 || e in Object(a));
    };
  }
  return qm = t, qm;
}
var zm, oE;
function K5() {
  if (oE) return zm;
  oE = 1;
  var t = X5(), e = V5(), r = dN();
  function a(l) {
    var o = e(l);
    return o.length == 1 && o[0][2] ? r(o[0][0], o[0][1]) : function(f) {
      return f === l || t(f, l, o);
    };
  }
  return zm = a, zm;
}
var Bm, cE;
function Z5() {
  if (cE) return Bm;
  cE = 1;
  function t(e, r) {
    return e != null && r in Object(e);
  }
  return Bm = t, Bm;
}
var $m, fE;
function Q5() {
  if (fE) return $m;
  fE = 1;
  var t = Mj(), e = h1(), r = ln(), a = d1(), l = v1(), o = ch();
  function f(s, d, y) {
    d = t(d, s);
    for (var m = -1, p = d.length, g = !1; ++m < p; ) {
      var S = o(d[m]);
      if (!(g = s != null && y(s, S)))
        break;
      s = s[S];
    }
    return g || ++m != p ? g : (p = s == null ? 0 : s.length, !!p && l(p) && a(S, p) && (r(s) || e(s)));
  }
  return $m = f, $m;
}
var Um, sE;
function F5() {
  if (sE) return Um;
  sE = 1;
  var t = Z5(), e = Q5();
  function r(a, l) {
    return a != null && e(a, l, t);
  }
  return Um = r, Um;
}
var Lm, hE;
function W5() {
  if (hE) return Lm;
  hE = 1;
  var t = y1(), e = Cj(), r = F5(), a = Vb(), l = hN(), o = dN(), f = ch(), s = 1, d = 2;
  function y(m, p) {
    return a(m) && l(p) ? o(f(m), p) : function(g) {
      var S = e(g, m);
      return S === void 0 && S === p ? r(g, m) : t(p, S, s | d);
    };
  }
  return Lm = y, Lm;
}
var Im, dE;
function il() {
  if (dE) return Im;
  dE = 1;
  function t(e) {
    return e;
  }
  return Im = t, Im;
}
var Hm, vE;
function J5() {
  if (vE) return Hm;
  vE = 1;
  function t(e) {
    return function(r) {
      return r == null ? void 0 : r[e];
    };
  }
  return Hm = t, Hm;
}
var Gm, yE;
function tB() {
  if (yE) return Gm;
  yE = 1;
  var t = Jb();
  function e(r) {
    return function(a) {
      return t(a, r);
    };
  }
  return Gm = e, Gm;
}
var km, pE;
function eB() {
  if (pE) return km;
  pE = 1;
  var t = J5(), e = tB(), r = Vb(), a = ch();
  function l(o) {
    return r(o) ? t(a(o)) : e(o);
  }
  return km = l, km;
}
var Ym, mE;
function Pa() {
  if (mE) return Ym;
  mE = 1;
  var t = K5(), e = W5(), r = il(), a = ln(), l = eB();
  function o(f) {
    return typeof f == "function" ? f : f == null ? r : typeof f == "object" ? a(f) ? e(f[0], f[1]) : t(f) : l(f);
  }
  return Ym = o, Ym;
}
var Xm, gE;
function vN() {
  if (gE) return Xm;
  gE = 1;
  function t(e, r, a, l) {
    for (var o = e.length, f = a + (l ? 1 : -1); l ? f-- : ++f < o; )
      if (r(e[f], f, e))
        return f;
    return -1;
  }
  return Xm = t, Xm;
}
var Vm, bE;
function nB() {
  if (bE) return Vm;
  bE = 1;
  function t(e) {
    return e !== e;
  }
  return Vm = t, Vm;
}
var Km, _E;
function rB() {
  if (_E) return Km;
  _E = 1;
  function t(e, r, a) {
    for (var l = a - 1, o = e.length; ++l < o; )
      if (e[l] === r)
        return l;
    return -1;
  }
  return Km = t, Km;
}
var Zm, SE;
function aB() {
  if (SE) return Zm;
  SE = 1;
  var t = vN(), e = nB(), r = rB();
  function a(l, o, f) {
    return o === o ? r(l, o, f) : t(l, e, f);
  }
  return Zm = a, Zm;
}
var Qm, OE;
function iB() {
  if (OE) return Qm;
  OE = 1;
  var t = aB();
  function e(r, a) {
    var l = r == null ? 0 : r.length;
    return !!l && t(r, a, 0) > -1;
  }
  return Qm = e, Qm;
}
var Fm, xE;
function uB() {
  if (xE) return Fm;
  xE = 1;
  function t(e, r, a) {
    for (var l = -1, o = e == null ? 0 : e.length; ++l < o; )
      if (a(r, e[l]))
        return !0;
    return !1;
  }
  return Fm = t, Fm;
}
var Wm, AE;
function lB() {
  if (AE) return Wm;
  AE = 1;
  function t() {
  }
  return Wm = t, Wm;
}
var Jm, wE;
function oB() {
  if (wE) return Jm;
  wE = 1;
  var t = sN(), e = lB(), r = s1(), a = 1 / 0, l = t && 1 / r(new t([, -0]))[1] == a ? function(o) {
    return new t(o);
  } : e;
  return Jm = l, Jm;
}
var tg, TE;
function cB() {
  if (TE) return tg;
  TE = 1;
  var t = nN(), e = iB(), r = uB(), a = aN(), l = oB(), o = s1(), f = 200;
  function s(d, y, m) {
    var p = -1, g = e, S = d.length, x = !0, O = [], _ = O;
    if (m)
      x = !1, g = r;
    else if (S >= f) {
      var T = y ? null : l(d);
      if (T)
        return o(T);
      x = !1, g = a, _ = new t();
    } else
      _ = y ? [] : O;
    t:
      for (; ++p < S; ) {
        var E = d[p], C = y ? y(E) : E;
        if (E = m || E !== 0 ? E : 0, x && C === C) {
          for (var N = _.length; N--; )
            if (_[N] === C)
              continue t;
          y && _.push(C), O.push(E);
        } else g(_, C, m) || (_ !== O && _.push(C), O.push(E));
      }
    return O;
  }
  return tg = s, tg;
}
var eg, EE;
function fB() {
  if (EE) return eg;
  EE = 1;
  var t = Pa(), e = cB();
  function r(a, l) {
    return a && a.length ? e(a, t(l, 2)) : [];
  }
  return eg = r, eg;
}
var sB = fB();
const ME = /* @__PURE__ */ ee(sB);
function yN(t, e, r) {
  return e === !0 ? ME(t, r) : Et(e) ? ME(t, e) : t;
}
function qu(t) {
  "@babel/helpers - typeof";
  return qu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, qu(t);
}
var hB = ["ref"];
function CE(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function qr(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? CE(Object(r), !0).forEach(function(a) {
      ph(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : CE(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function dB(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function jE(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, mN(a.key), a);
  }
}
function vB(t, e, r) {
  return e && jE(t.prototype, e), r && jE(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function yB(t, e, r) {
  return e = ys(e), pB(t, pN() ? Reflect.construct(e, r || [], ys(t).constructor) : e.apply(t, r));
}
function pB(t, e) {
  if (e && (qu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return mB(t);
}
function mB(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function pN() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (pN = function() {
    return !!t;
  })();
}
function ys(t) {
  return ys = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ys(t);
}
function gB(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && I0(t, e);
}
function I0(t, e) {
  return I0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, I0(t, e);
}
function ph(t, e, r) {
  return e = mN(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function mN(t) {
  var e = bB(t, "string");
  return qu(e) == "symbol" ? e : e + "";
}
function bB(t, e) {
  if (qu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (qu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function _B(t, e) {
  if (t == null) return {};
  var r = SB(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function SB(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function OB(t) {
  return t.value;
}
function xB(t, e) {
  if (/* @__PURE__ */ B.isValidElement(t))
    return /* @__PURE__ */ B.cloneElement(t, e);
  if (typeof t == "function")
    return /* @__PURE__ */ B.createElement(t, e);
  e.ref;
  var r = _B(e, hB);
  return /* @__PURE__ */ B.createElement(f1, r);
}
var NE = 1, Mu = /* @__PURE__ */ (function(t) {
  function e() {
    var r;
    dB(this, e);
    for (var a = arguments.length, l = new Array(a), o = 0; o < a; o++)
      l[o] = arguments[o];
    return r = yB(this, e, [].concat(l)), ph(r, "lastBoundingBox", {
      width: -1,
      height: -1
    }), r;
  }
  return gB(e, t), vB(e, [{
    key: "componentDidMount",
    value: function() {
      this.updateBBox();
    }
  }, {
    key: "componentDidUpdate",
    value: function() {
      this.updateBBox();
    }
  }, {
    key: "getBBox",
    value: function() {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var a = this.wrapperNode.getBoundingClientRect();
        return a.height = this.wrapperNode.offsetHeight, a.width = this.wrapperNode.offsetWidth, a;
      }
      return null;
    }
  }, {
    key: "updateBBox",
    value: function() {
      var a = this.props.onBBoxUpdate, l = this.getBBox();
      l ? (Math.abs(l.width - this.lastBoundingBox.width) > NE || Math.abs(l.height - this.lastBoundingBox.height) > NE) && (this.lastBoundingBox.width = l.width, this.lastBoundingBox.height = l.height, a && a(l)) : (this.lastBoundingBox.width !== -1 || this.lastBoundingBox.height !== -1) && (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, a && a(null));
    }
  }, {
    key: "getBBoxSnapshot",
    value: function() {
      return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? qr({}, this.lastBoundingBox) : {
        width: 0,
        height: 0
      };
    }
  }, {
    key: "getDefaultPosition",
    value: function(a) {
      var l = this.props, o = l.layout, f = l.align, s = l.verticalAlign, d = l.margin, y = l.chartWidth, m = l.chartHeight, p, g;
      if (!a || (a.left === void 0 || a.left === null) && (a.right === void 0 || a.right === null))
        if (f === "center" && o === "vertical") {
          var S = this.getBBoxSnapshot();
          p = {
            left: ((y || 0) - S.width) / 2
          };
        } else
          p = f === "right" ? {
            right: d && d.right || 0
          } : {
            left: d && d.left || 0
          };
      if (!a || (a.top === void 0 || a.top === null) && (a.bottom === void 0 || a.bottom === null))
        if (s === "middle") {
          var x = this.getBBoxSnapshot();
          g = {
            top: ((m || 0) - x.height) / 2
          };
        } else
          g = s === "bottom" ? {
            bottom: d && d.bottom || 0
          } : {
            top: d && d.top || 0
          };
      return qr(qr({}, p), g);
    }
  }, {
    key: "render",
    value: function() {
      var a = this, l = this.props, o = l.content, f = l.width, s = l.height, d = l.wrapperStyle, y = l.payloadUniqBy, m = l.payload, p = qr(qr({
        position: "absolute",
        width: f || "auto",
        height: s || "auto"
      }, this.getDefaultPosition(d)), d);
      return /* @__PURE__ */ B.createElement("div", {
        className: "recharts-legend-wrapper",
        style: p,
        ref: function(S) {
          a.wrapperNode = S;
        }
      }, xB(o, qr(qr({}, this.props), {}, {
        payload: yN(m, y, OB)
      })));
    }
  }], [{
    key: "getWithHeight",
    value: function(a, l) {
      var o = qr(qr({}, this.defaultProps), a.props), f = o.layout;
      return f === "vertical" && ct(a.props.height) ? {
        height: a.props.height
      } : f === "horizontal" ? {
        width: a.props.width || l
      } : null;
    }
  }]);
})(ot.PureComponent);
ph(Mu, "displayName", "Legend");
ph(Mu, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "bottom"
});
var ng, DE;
function AB() {
  if (DE) return ng;
  DE = 1;
  var t = cc(), e = h1(), r = ln(), a = t ? t.isConcatSpreadable : void 0;
  function l(o) {
    return r(o) || e(o) || !!(a && o && o[a]);
  }
  return ng = l, ng;
}
var rg, RE;
function gN() {
  if (RE) return rg;
  RE = 1;
  var t = uN(), e = AB();
  function r(a, l, o, f, s) {
    var d = -1, y = a.length;
    for (o || (o = e), s || (s = []); ++d < y; ) {
      var m = a[d];
      l > 0 && o(m) ? l > 1 ? r(m, l - 1, o, f, s) : t(s, m) : f || (s[s.length] = m);
    }
    return s;
  }
  return rg = r, rg;
}
var ag, PE;
function wB() {
  if (PE) return ag;
  PE = 1;
  function t(e) {
    return function(r, a, l) {
      for (var o = -1, f = Object(r), s = l(r), d = s.length; d--; ) {
        var y = s[e ? d : ++o];
        if (a(f[y], y, f) === !1)
          break;
      }
      return r;
    };
  }
  return ag = t, ag;
}
var ig, qE;
function TB() {
  if (qE) return ig;
  qE = 1;
  var t = wB(), e = t();
  return ig = e, ig;
}
var ug, zE;
function bN() {
  if (zE) return ug;
  zE = 1;
  var t = TB(), e = yh();
  function r(a, l) {
    return a && t(a, l, e);
  }
  return ug = r, ug;
}
var lg, BE;
function EB() {
  if (BE) return lg;
  BE = 1;
  var t = sc();
  function e(r, a) {
    return function(l, o) {
      if (l == null)
        return l;
      if (!t(l))
        return r(l, o);
      for (var f = l.length, s = a ? f : -1, d = Object(l); (a ? s-- : ++s < f) && o(d[s], s, d) !== !1; )
        ;
      return l;
    };
  }
  return lg = e, lg;
}
var og, $E;
function p1() {
  if ($E) return og;
  $E = 1;
  var t = bN(), e = EB(), r = e(t);
  return og = r, og;
}
var cg, UE;
function _N() {
  if (UE) return cg;
  UE = 1;
  var t = p1(), e = sc();
  function r(a, l) {
    var o = -1, f = e(a) ? Array(a.length) : [];
    return t(a, function(s, d, y) {
      f[++o] = l(s, d, y);
    }), f;
  }
  return cg = r, cg;
}
var fg, LE;
function MB() {
  if (LE) return fg;
  LE = 1;
  function t(e, r) {
    var a = e.length;
    for (e.sort(r); a--; )
      e[a] = e[a].value;
    return e;
  }
  return fg = t, fg;
}
var sg, IE;
function CB() {
  if (IE) return sg;
  IE = 1;
  var t = nl();
  function e(r, a) {
    if (r !== a) {
      var l = r !== void 0, o = r === null, f = r === r, s = t(r), d = a !== void 0, y = a === null, m = a === a, p = t(a);
      if (!y && !p && !s && r > a || s && d && m && !y && !p || o && d && m || !l && m || !f)
        return 1;
      if (!o && !s && !p && r < a || p && l && f && !o && !s || y && l && f || !d && f || !m)
        return -1;
    }
    return 0;
  }
  return sg = e, sg;
}
var hg, HE;
function jB() {
  if (HE) return hg;
  HE = 1;
  var t = CB();
  function e(r, a, l) {
    for (var o = -1, f = r.criteria, s = a.criteria, d = f.length, y = l.length; ++o < d; ) {
      var m = t(f[o], s[o]);
      if (m) {
        if (o >= y)
          return m;
        var p = l[o];
        return m * (p == "desc" ? -1 : 1);
      }
    }
    return r.index - a.index;
  }
  return hg = e, hg;
}
var dg, GE;
function NB() {
  if (GE) return dg;
  GE = 1;
  var t = Wb(), e = Jb(), r = Pa(), a = _N(), l = MB(), o = oN(), f = jB(), s = il(), d = ln();
  function y(m, p, g) {
    p.length ? p = t(p, function(O) {
      return d(O) ? function(_) {
        return e(_, O.length === 1 ? O[0] : O);
      } : O;
    }) : p = [s];
    var S = -1;
    p = t(p, o(r));
    var x = a(m, function(O, _, T) {
      var E = t(p, function(C) {
        return C(O);
      });
      return { criteria: E, index: ++S, value: O };
    });
    return l(x, function(O, _) {
      return f(O, _, g);
    });
  }
  return dg = y, dg;
}
var vg, kE;
function DB() {
  if (kE) return vg;
  kE = 1;
  function t(e, r, a) {
    switch (a.length) {
      case 0:
        return e.call(r);
      case 1:
        return e.call(r, a[0]);
      case 2:
        return e.call(r, a[0], a[1]);
      case 3:
        return e.call(r, a[0], a[1], a[2]);
    }
    return e.apply(r, a);
  }
  return vg = t, vg;
}
var yg, YE;
function RB() {
  if (YE) return yg;
  YE = 1;
  var t = DB(), e = Math.max;
  function r(a, l, o) {
    return l = e(l === void 0 ? a.length - 1 : l, 0), function() {
      for (var f = arguments, s = -1, d = e(f.length - l, 0), y = Array(d); ++s < d; )
        y[s] = f[l + s];
      s = -1;
      for (var m = Array(l + 1); ++s < l; )
        m[s] = f[s];
      return m[l] = o(y), t(a, this, m);
    };
  }
  return yg = r, yg;
}
var pg, XE;
function PB() {
  if (XE) return pg;
  XE = 1;
  function t(e) {
    return function() {
      return e;
    };
  }
  return pg = t, pg;
}
var mg, VE;
function SN() {
  if (VE) return mg;
  VE = 1;
  var t = Ti(), e = (function() {
    try {
      var r = t(Object, "defineProperty");
      return r({}, "", {}), r;
    } catch {
    }
  })();
  return mg = e, mg;
}
var gg, KE;
function qB() {
  if (KE) return gg;
  KE = 1;
  var t = PB(), e = SN(), r = il(), a = e ? function(l, o) {
    return e(l, "toString", {
      configurable: !0,
      enumerable: !1,
      value: t(o),
      writable: !0
    });
  } : r;
  return gg = a, gg;
}
var bg, ZE;
function zB() {
  if (ZE) return bg;
  ZE = 1;
  var t = 800, e = 16, r = Date.now;
  function a(l) {
    var o = 0, f = 0;
    return function() {
      var s = r(), d = e - (s - f);
      if (f = s, d > 0) {
        if (++o >= t)
          return arguments[0];
      } else
        o = 0;
      return l.apply(void 0, arguments);
    };
  }
  return bg = a, bg;
}
var _g, QE;
function BB() {
  if (QE) return _g;
  QE = 1;
  var t = qB(), e = zB(), r = e(t);
  return _g = r, _g;
}
var Sg, FE;
function $B() {
  if (FE) return Sg;
  FE = 1;
  var t = il(), e = RB(), r = BB();
  function a(l, o) {
    return r(e(l, o, t), l + "");
  }
  return Sg = a, Sg;
}
var Og, WE;
function mh() {
  if (WE) return Og;
  WE = 1;
  var t = Zb(), e = sc(), r = d1(), a = Ra();
  function l(o, f, s) {
    if (!a(s))
      return !1;
    var d = typeof f;
    return (d == "number" ? e(s) && r(f, s.length) : d == "string" && f in s) ? t(s[f], o) : !1;
  }
  return Og = l, Og;
}
var xg, JE;
function UB() {
  if (JE) return xg;
  JE = 1;
  var t = gN(), e = NB(), r = $B(), a = mh(), l = r(function(o, f) {
    if (o == null)
      return [];
    var s = f.length;
    return s > 1 && a(o, f[0], f[1]) ? f = [] : s > 2 && a(f[0], f[1], f[2]) && (f = [f[0]]), e(o, t(f, 1), []);
  });
  return xg = l, xg;
}
var LB = UB();
const m1 = /* @__PURE__ */ ee(LB);
function Mo(t) {
  "@babel/helpers - typeof";
  return Mo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Mo(t);
}
function H0() {
  return H0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, H0.apply(this, arguments);
}
function IB(t, e) {
  return YB(t) || kB(t, e) || GB(t, e) || HB();
}
function HB() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function GB(t, e) {
  if (t) {
    if (typeof t == "string") return t2(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return t2(t, e);
  }
}
function t2(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function kB(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function YB(t) {
  if (Array.isArray(t)) return t;
}
function e2(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Ag(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? e2(Object(r), !0).forEach(function(a) {
      XB(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : e2(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function XB(t, e, r) {
  return e = VB(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function VB(t) {
  var e = KB(t, "string");
  return Mo(e) == "symbol" ? e : e + "";
}
function KB(t, e) {
  if (Mo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Mo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function ZB(t) {
  return Array.isArray(t) && Ae(t[0]) && Ae(t[1]) ? t.join(" ~ ") : t;
}
var QB = function(e) {
  var r = e.separator, a = r === void 0 ? " : " : r, l = e.contentStyle, o = l === void 0 ? {} : l, f = e.itemStyle, s = f === void 0 ? {} : f, d = e.labelStyle, y = d === void 0 ? {} : d, m = e.payload, p = e.formatter, g = e.itemSorter, S = e.wrapperClassName, x = e.labelClassName, O = e.label, _ = e.labelFormatter, T = e.accessibilityLayer, E = T === void 0 ? !1 : T, C = function() {
    if (m && m.length) {
      var $ = {
        padding: 0,
        margin: 0
      }, Z = (g ? m1(m, g) : m).map(function(W, V) {
        if (W.type === "none")
          return null;
        var H = Ag({
          display: "block",
          paddingTop: 4,
          paddingBottom: 4,
          color: W.color || "#000"
        }, s), Q = W.formatter || p || ZB, J = W.value, ut = W.name, lt = J, gt = ut;
        if (Q && lt != null && gt != null) {
          var st = Q(J, ut, W, V, m);
          if (Array.isArray(st)) {
            var _t = IB(st, 2);
            lt = _t[0], gt = _t[1];
          } else
            lt = st;
        }
        return (
          // eslint-disable-next-line react/no-array-index-key
          /* @__PURE__ */ B.createElement("li", {
            className: "recharts-tooltip-item",
            key: "tooltip-item-".concat(V),
            style: H
          }, Ae(gt) ? /* @__PURE__ */ B.createElement("span", {
            className: "recharts-tooltip-item-name"
          }, gt) : null, Ae(gt) ? /* @__PURE__ */ B.createElement("span", {
            className: "recharts-tooltip-item-separator"
          }, a) : null, /* @__PURE__ */ B.createElement("span", {
            className: "recharts-tooltip-item-value"
          }, lt), /* @__PURE__ */ B.createElement("span", {
            className: "recharts-tooltip-item-unit"
          }, W.unit || ""))
        );
      });
      return /* @__PURE__ */ B.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: $
      }, Z);
    }
    return null;
  }, N = Ag({
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  }, o), A = Ag({
    margin: 0
  }, y), w = !qt(O), j = w ? O : "", D = $t("recharts-default-tooltip", S), z = $t("recharts-tooltip-label", x);
  w && _ && m !== void 0 && m !== null && (j = _(O, m));
  var K = E ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ B.createElement("div", H0({
    className: D,
    style: N
  }, K), /* @__PURE__ */ B.createElement("p", {
    className: z,
    style: A
  }, /* @__PURE__ */ B.isValidElement(j) ? j : "".concat(j)), C());
};
function Co(t) {
  "@babel/helpers - typeof";
  return Co = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Co(t);
}
function Kf(t, e, r) {
  return e = FB(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function FB(t) {
  var e = WB(t, "string");
  return Co(e) == "symbol" ? e : e + "";
}
function WB(t, e) {
  if (Co(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Co(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var lo = "recharts-tooltip-wrapper", JB = {
  visibility: "hidden"
};
function t6(t) {
  var e = t.coordinate, r = t.translateX, a = t.translateY;
  return $t(lo, Kf(Kf(Kf(Kf({}, "".concat(lo, "-right"), ct(r) && e && ct(e.x) && r >= e.x), "".concat(lo, "-left"), ct(r) && e && ct(e.x) && r < e.x), "".concat(lo, "-bottom"), ct(a) && e && ct(e.y) && a >= e.y), "".concat(lo, "-top"), ct(a) && e && ct(e.y) && a < e.y));
}
function n2(t) {
  var e = t.allowEscapeViewBox, r = t.coordinate, a = t.key, l = t.offsetTopLeft, o = t.position, f = t.reverseDirection, s = t.tooltipDimension, d = t.viewBox, y = t.viewBoxDimension;
  if (o && ct(o[a]))
    return o[a];
  var m = r[a] - s - l, p = r[a] + l;
  if (e[a])
    return f[a] ? m : p;
  if (f[a]) {
    var g = m, S = d[a];
    return g < S ? Math.max(p, d[a]) : Math.max(m, d[a]);
  }
  var x = p + s, O = d[a] + y;
  return x > O ? Math.max(m, d[a]) : Math.max(p, d[a]);
}
function e6(t) {
  var e = t.translateX, r = t.translateY, a = t.useTranslate3d;
  return {
    transform: a ? "translate3d(".concat(e, "px, ").concat(r, "px, 0)") : "translate(".concat(e, "px, ").concat(r, "px)")
  };
}
function n6(t) {
  var e = t.allowEscapeViewBox, r = t.coordinate, a = t.offsetTopLeft, l = t.position, o = t.reverseDirection, f = t.tooltipBox, s = t.useTranslate3d, d = t.viewBox, y, m, p;
  return f.height > 0 && f.width > 0 && r ? (m = n2({
    allowEscapeViewBox: e,
    coordinate: r,
    key: "x",
    offsetTopLeft: a,
    position: l,
    reverseDirection: o,
    tooltipDimension: f.width,
    viewBox: d,
    viewBoxDimension: d.width
  }), p = n2({
    allowEscapeViewBox: e,
    coordinate: r,
    key: "y",
    offsetTopLeft: a,
    position: l,
    reverseDirection: o,
    tooltipDimension: f.height,
    viewBox: d,
    viewBoxDimension: d.height
  }), y = e6({
    translateX: m,
    translateY: p,
    useTranslate3d: s
  })) : y = JB, {
    cssProperties: y,
    cssClasses: t6({
      translateX: m,
      translateY: p,
      coordinate: r
    })
  };
}
function zu(t) {
  "@babel/helpers - typeof";
  return zu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, zu(t);
}
function r2(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function a2(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? r2(Object(r), !0).forEach(function(a) {
      k0(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : r2(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function r6(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function a6(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, xN(a.key), a);
  }
}
function i6(t, e, r) {
  return e && a6(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function u6(t, e, r) {
  return e = ps(e), l6(t, ON() ? Reflect.construct(e, r || [], ps(t).constructor) : e.apply(t, r));
}
function l6(t, e) {
  if (e && (zu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return o6(t);
}
function o6(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function ON() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (ON = function() {
    return !!t;
  })();
}
function ps(t) {
  return ps = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ps(t);
}
function c6(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && G0(t, e);
}
function G0(t, e) {
  return G0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, G0(t, e);
}
function k0(t, e, r) {
  return e = xN(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function xN(t) {
  var e = f6(t, "string");
  return zu(e) == "symbol" ? e : e + "";
}
function f6(t, e) {
  if (zu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (zu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var i2 = 1, s6 = /* @__PURE__ */ (function(t) {
  function e() {
    var r;
    r6(this, e);
    for (var a = arguments.length, l = new Array(a), o = 0; o < a; o++)
      l[o] = arguments[o];
    return r = u6(this, e, [].concat(l)), k0(r, "state", {
      dismissed: !1,
      dismissedAtCoordinate: {
        x: 0,
        y: 0
      },
      lastBoundingBox: {
        width: -1,
        height: -1
      }
    }), k0(r, "handleKeyDown", function(f) {
      if (f.key === "Escape") {
        var s, d, y, m;
        r.setState({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (s = (d = r.props.coordinate) === null || d === void 0 ? void 0 : d.x) !== null && s !== void 0 ? s : 0,
            y: (y = (m = r.props.coordinate) === null || m === void 0 ? void 0 : m.y) !== null && y !== void 0 ? y : 0
          }
        });
      }
    }), r;
  }
  return c6(e, t), i6(e, [{
    key: "updateBBox",
    value: function() {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var a = this.wrapperNode.getBoundingClientRect();
        (Math.abs(a.width - this.state.lastBoundingBox.width) > i2 || Math.abs(a.height - this.state.lastBoundingBox.height) > i2) && this.setState({
          lastBoundingBox: {
            width: a.width,
            height: a.height
          }
        });
      } else (this.state.lastBoundingBox.width !== -1 || this.state.lastBoundingBox.height !== -1) && this.setState({
        lastBoundingBox: {
          width: -1,
          height: -1
        }
      });
    }
  }, {
    key: "componentDidMount",
    value: function() {
      document.addEventListener("keydown", this.handleKeyDown), this.updateBBox();
    }
  }, {
    key: "componentWillUnmount",
    value: function() {
      document.removeEventListener("keydown", this.handleKeyDown);
    }
  }, {
    key: "componentDidUpdate",
    value: function() {
      var a, l;
      this.props.active && this.updateBBox(), this.state.dismissed && (((a = this.props.coordinate) === null || a === void 0 ? void 0 : a.x) !== this.state.dismissedAtCoordinate.x || ((l = this.props.coordinate) === null || l === void 0 ? void 0 : l.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = !1);
    }
  }, {
    key: "render",
    value: function() {
      var a = this, l = this.props, o = l.active, f = l.allowEscapeViewBox, s = l.animationDuration, d = l.animationEasing, y = l.children, m = l.coordinate, p = l.hasPayload, g = l.isAnimationActive, S = l.offset, x = l.position, O = l.reverseDirection, _ = l.useTranslate3d, T = l.viewBox, E = l.wrapperStyle, C = n6({
        allowEscapeViewBox: f,
        coordinate: m,
        offsetTopLeft: S,
        position: x,
        reverseDirection: O,
        tooltipBox: this.state.lastBoundingBox,
        useTranslate3d: _,
        viewBox: T
      }), N = C.cssClasses, A = C.cssProperties, w = a2(a2({
        transition: g && o ? "transform ".concat(s, "ms ").concat(d) : void 0
      }, A), {}, {
        pointerEvents: "none",
        visibility: !this.state.dismissed && o && p ? "visible" : "hidden",
        position: "absolute",
        top: 0,
        left: 0
      }, E);
      return (
        // This element allow listening to the `Escape` key.
        // See https://github.com/recharts/recharts/pull/2925
        /* @__PURE__ */ B.createElement("div", {
          tabIndex: -1,
          className: N,
          style: w,
          ref: function(D) {
            a.wrapperNode = D;
          }
        }, y)
      );
    }
  }]);
})(ot.PureComponent), h6 = function() {
  return !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout);
}, ul = {
  isSsr: h6()
};
function Bu(t) {
  "@babel/helpers - typeof";
  return Bu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Bu(t);
}
function u2(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function l2(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? u2(Object(r), !0).forEach(function(a) {
      g1(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : u2(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function d6(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function v6(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, wN(a.key), a);
  }
}
function y6(t, e, r) {
  return e && v6(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function p6(t, e, r) {
  return e = ms(e), m6(t, AN() ? Reflect.construct(e, r || [], ms(t).constructor) : e.apply(t, r));
}
function m6(t, e) {
  if (e && (Bu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return g6(t);
}
function g6(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function AN() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (AN = function() {
    return !!t;
  })();
}
function ms(t) {
  return ms = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ms(t);
}
function b6(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Y0(t, e);
}
function Y0(t, e) {
  return Y0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Y0(t, e);
}
function g1(t, e, r) {
  return e = wN(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function wN(t) {
  var e = _6(t, "string");
  return Bu(e) == "symbol" ? e : e + "";
}
function _6(t, e) {
  if (Bu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Bu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function S6(t) {
  return t.dataKey;
}
function O6(t, e) {
  return /* @__PURE__ */ B.isValidElement(t) ? /* @__PURE__ */ B.cloneElement(t, e) : typeof t == "function" ? /* @__PURE__ */ B.createElement(t, e) : /* @__PURE__ */ B.createElement(QB, e);
}
var sr = /* @__PURE__ */ (function(t) {
  function e() {
    return d6(this, e), p6(this, e, arguments);
  }
  return b6(e, t), y6(e, [{
    key: "render",
    value: function() {
      var a = this, l = this.props, o = l.active, f = l.allowEscapeViewBox, s = l.animationDuration, d = l.animationEasing, y = l.content, m = l.coordinate, p = l.filterNull, g = l.isAnimationActive, S = l.offset, x = l.payload, O = l.payloadUniqBy, _ = l.position, T = l.reverseDirection, E = l.useTranslate3d, C = l.viewBox, N = l.wrapperStyle, A = x ?? [];
      p && A.length && (A = yN(x.filter(function(j) {
        return j.value != null && (j.hide !== !0 || a.props.includeHidden);
      }), O, S6));
      var w = A.length > 0;
      return /* @__PURE__ */ B.createElement(s6, {
        allowEscapeViewBox: f,
        animationDuration: s,
        animationEasing: d,
        isAnimationActive: g,
        active: o,
        coordinate: m,
        hasPayload: w,
        offset: S,
        position: _,
        reverseDirection: T,
        useTranslate3d: E,
        viewBox: C,
        wrapperStyle: N
      }, O6(y, l2(l2({}, this.props), {}, {
        payload: A
      })));
    }
  }]);
})(ot.PureComponent);
g1(sr, "displayName", "Tooltip");
g1(sr, "defaultProps", {
  accessibilityLayer: !1,
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  contentStyle: {},
  coordinate: {
    x: 0,
    y: 0
  },
  cursor: !0,
  cursorStyle: {},
  filterNull: !0,
  isAnimationActive: !ul.isSsr,
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  viewBox: {
    x: 0,
    y: 0,
    height: 0,
    width: 0
  },
  wrapperStyle: {}
});
var wg, o2;
function x6() {
  if (o2) return wg;
  o2 = 1;
  var t = gr(), e = function() {
    return t.Date.now();
  };
  return wg = e, wg;
}
var Tg, c2;
function A6() {
  if (c2) return Tg;
  c2 = 1;
  var t = /\s/;
  function e(r) {
    for (var a = r.length; a-- && t.test(r.charAt(a)); )
      ;
    return a;
  }
  return Tg = e, Tg;
}
var Eg, f2;
function w6() {
  if (f2) return Eg;
  f2 = 1;
  var t = A6(), e = /^\s+/;
  function r(a) {
    return a && a.slice(0, t(a) + 1).replace(e, "");
  }
  return Eg = r, Eg;
}
var Mg, s2;
function TN() {
  if (s2) return Mg;
  s2 = 1;
  var t = w6(), e = Ra(), r = nl(), a = NaN, l = /^[-+]0x[0-9a-f]+$/i, o = /^0b[01]+$/i, f = /^0o[0-7]+$/i, s = parseInt;
  function d(y) {
    if (typeof y == "number")
      return y;
    if (r(y))
      return a;
    if (e(y)) {
      var m = typeof y.valueOf == "function" ? y.valueOf() : y;
      y = e(m) ? m + "" : m;
    }
    if (typeof y != "string")
      return y === 0 ? y : +y;
    y = t(y);
    var p = o.test(y);
    return p || f.test(y) ? s(y.slice(2), p ? 2 : 8) : l.test(y) ? a : +y;
  }
  return Mg = d, Mg;
}
var Cg, h2;
function T6() {
  if (h2) return Cg;
  h2 = 1;
  var t = Ra(), e = x6(), r = TN(), a = "Expected a function", l = Math.max, o = Math.min;
  function f(s, d, y) {
    var m, p, g, S, x, O, _ = 0, T = !1, E = !1, C = !0;
    if (typeof s != "function")
      throw new TypeError(a);
    d = r(d) || 0, t(y) && (T = !!y.leading, E = "maxWait" in y, g = E ? l(r(y.maxWait) || 0, d) : g, C = "trailing" in y ? !!y.trailing : C);
    function N(Z) {
      var W = m, V = p;
      return m = p = void 0, _ = Z, S = s.apply(V, W), S;
    }
    function A(Z) {
      return _ = Z, x = setTimeout(D, d), T ? N(Z) : S;
    }
    function w(Z) {
      var W = Z - O, V = Z - _, H = d - W;
      return E ? o(H, g - V) : H;
    }
    function j(Z) {
      var W = Z - O, V = Z - _;
      return O === void 0 || W >= d || W < 0 || E && V >= g;
    }
    function D() {
      var Z = e();
      if (j(Z))
        return z(Z);
      x = setTimeout(D, w(Z));
    }
    function z(Z) {
      return x = void 0, C && m ? N(Z) : (m = p = void 0, S);
    }
    function K() {
      x !== void 0 && clearTimeout(x), _ = 0, m = O = p = x = void 0;
    }
    function I() {
      return x === void 0 ? S : z(e());
    }
    function $() {
      var Z = e(), W = j(Z);
      if (m = arguments, p = this, O = Z, W) {
        if (x === void 0)
          return A(O);
        if (E)
          return clearTimeout(x), x = setTimeout(D, d), N(O);
      }
      return x === void 0 && (x = setTimeout(D, d)), S;
    }
    return $.cancel = K, $.flush = I, $;
  }
  return Cg = f, Cg;
}
var jg, d2;
function E6() {
  if (d2) return jg;
  d2 = 1;
  var t = T6(), e = Ra(), r = "Expected a function";
  function a(l, o, f) {
    var s = !0, d = !0;
    if (typeof l != "function")
      throw new TypeError(r);
    return e(f) && (s = "leading" in f ? !!f.leading : s, d = "trailing" in f ? !!f.trailing : d), t(l, o, {
      leading: s,
      maxWait: o,
      trailing: d
    });
  }
  return jg = a, jg;
}
var M6 = E6();
const EN = /* @__PURE__ */ ee(M6);
function jo(t) {
  "@babel/helpers - typeof";
  return jo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jo(t);
}
function v2(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Zf(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? v2(Object(r), !0).forEach(function(a) {
      C6(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : v2(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function C6(t, e, r) {
  return e = j6(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function j6(t) {
  var e = N6(t, "string");
  return jo(e) == "symbol" ? e : e + "";
}
function N6(t, e) {
  if (jo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (jo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function D6(t, e) {
  return z6(t) || q6(t, e) || P6(t, e) || R6();
}
function R6() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function P6(t, e) {
  if (t) {
    if (typeof t == "string") return y2(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return y2(t, e);
  }
}
function y2(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function q6(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function z6(t) {
  if (Array.isArray(t)) return t;
}
var B6 = /* @__PURE__ */ ot.forwardRef(function(t, e) {
  var r = t.aspect, a = t.initialDimension, l = a === void 0 ? {
    width: -1,
    height: -1
  } : a, o = t.width, f = o === void 0 ? "100%" : o, s = t.height, d = s === void 0 ? "100%" : s, y = t.minWidth, m = y === void 0 ? 0 : y, p = t.minHeight, g = t.maxHeight, S = t.children, x = t.debounce, O = x === void 0 ? 0 : x, _ = t.id, T = t.className, E = t.onResize, C = t.style, N = C === void 0 ? {} : C, A = ot.useRef(null), w = ot.useRef();
  w.current = E, ot.useImperativeHandle(e, function() {
    return Object.defineProperty(A.current, "current", {
      get: function() {
        return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), A.current;
      },
      configurable: !0
    });
  });
  var j = ot.useState({
    containerWidth: l.width,
    containerHeight: l.height
  }), D = D6(j, 2), z = D[0], K = D[1], I = ot.useCallback(function(Z, W) {
    K(function(V) {
      var H = Math.round(Z), Q = Math.round(W);
      return V.containerWidth === H && V.containerHeight === Q ? V : {
        containerWidth: H,
        containerHeight: Q
      };
    });
  }, []);
  ot.useEffect(function() {
    var Z = function(ut) {
      var lt, gt = ut[0].contentRect, st = gt.width, _t = gt.height;
      I(st, _t), (lt = w.current) === null || lt === void 0 || lt.call(w, st, _t);
    };
    O > 0 && (Z = EN(Z, O, {
      trailing: !0,
      leading: !1
    }));
    var W = new ResizeObserver(Z), V = A.current.getBoundingClientRect(), H = V.width, Q = V.height;
    return I(H, Q), W.observe(A.current), function() {
      W.disconnect();
    };
  }, [I, O]);
  var $ = ot.useMemo(function() {
    var Z = z.containerWidth, W = z.containerHeight;
    if (Z < 0 || W < 0)
      return null;
    Ir(hi(f) || hi(d), `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`, f, d), Ir(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
    var V = hi(f) ? Z : f, H = hi(d) ? W : d;
    r && r > 0 && (V ? H = V / r : H && (V = H * r), g && H > g && (H = g)), Ir(V > 0 || H > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, V, H, f, d, m, p, r);
    var Q = !Array.isArray(S) && Lr(S.type).endsWith("Chart");
    return B.Children.map(S, function(J) {
      return /* @__PURE__ */ B.isValidElement(J) ? /* @__PURE__ */ ot.cloneElement(J, Zf({
        width: V,
        height: H
      }, Q ? {
        style: Zf({
          height: "100%",
          width: "100%",
          maxHeight: H,
          maxWidth: V
        }, J.props.style)
      } : {})) : J;
    });
  }, [r, S, d, g, p, m, z, f]);
  return /* @__PURE__ */ B.createElement("div", {
    id: _ ? "".concat(_) : void 0,
    className: $t("recharts-responsive-container", T),
    style: Zf(Zf({}, N), {}, {
      width: f,
      height: d,
      minWidth: m,
      minHeight: p,
      maxHeight: g
    }),
    ref: A
  }, $);
}), MN = function(e) {
  return null;
};
MN.displayName = "Cell";
function No(t) {
  "@babel/helpers - typeof";
  return No = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, No(t);
}
function p2(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function X0(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? p2(Object(r), !0).forEach(function(a) {
      $6(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : p2(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function $6(t, e, r) {
  return e = U6(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function U6(t) {
  var e = L6(t, "string");
  return No(e) == "symbol" ? e : e + "";
}
function L6(t, e) {
  if (No(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (No(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var _u = {
  widthCache: {},
  cacheCount: 0
}, I6 = 2e3, H6 = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, m2 = "recharts_measurement_span";
function G6(t) {
  var e = X0({}, t);
  return Object.keys(e).forEach(function(r) {
    e[r] || delete e[r];
  }), e;
}
var So = function(e) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (e == null || ul.isSsr)
    return {
      width: 0,
      height: 0
    };
  var a = G6(r), l = JSON.stringify({
    text: e,
    copyStyle: a
  });
  if (_u.widthCache[l])
    return _u.widthCache[l];
  try {
    var o = document.getElementById(m2);
    o || (o = document.createElement("span"), o.setAttribute("id", m2), o.setAttribute("aria-hidden", "true"), document.body.appendChild(o));
    var f = X0(X0({}, H6), a);
    Object.assign(o.style, f), o.textContent = "".concat(e);
    var s = o.getBoundingClientRect(), d = {
      width: s.width,
      height: s.height
    };
    return _u.widthCache[l] = d, ++_u.cacheCount > I6 && (_u.cacheCount = 0, _u.widthCache = {}), d;
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, k6 = function(e) {
  return {
    top: e.top + window.scrollY - document.documentElement.clientTop,
    left: e.left + window.scrollX - document.documentElement.clientLeft
  };
};
function Do(t) {
  "@babel/helpers - typeof";
  return Do = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Do(t);
}
function gs(t, e) {
  return K6(t) || V6(t, e) || X6(t, e) || Y6();
}
function Y6() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function X6(t, e) {
  if (t) {
    if (typeof t == "string") return g2(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return g2(t, e);
  }
}
function g2(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function V6(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e === 0) {
        if (Object(r) !== r) return;
        d = !1;
      } else for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function K6(t) {
  if (Array.isArray(t)) return t;
}
function Z6(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function b2(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, F6(a.key), a);
  }
}
function Q6(t, e, r) {
  return e && b2(t.prototype, e), r && b2(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function F6(t) {
  var e = W6(t, "string");
  return Do(e) == "symbol" ? e : e + "";
}
function W6(t, e) {
  if (Do(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Do(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var _2 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, S2 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, J6 = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, t8 = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, CN = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, e8 = Object.keys(CN), Au = "NaN";
function n8(t, e) {
  return t * CN[e];
}
var Qf = /* @__PURE__ */ (function() {
  function t(e, r) {
    Z6(this, t), this.num = e, this.unit = r, this.num = e, this.unit = r, Number.isNaN(e) && (this.unit = ""), r !== "" && !J6.test(r) && (this.num = NaN, this.unit = ""), e8.includes(r) && (this.num = n8(e, r), this.unit = "px");
  }
  return Q6(t, [{
    key: "add",
    value: function(r) {
      return this.unit !== r.unit ? new t(NaN, "") : new t(this.num + r.num, this.unit);
    }
  }, {
    key: "subtract",
    value: function(r) {
      return this.unit !== r.unit ? new t(NaN, "") : new t(this.num - r.num, this.unit);
    }
  }, {
    key: "multiply",
    value: function(r) {
      return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new t(NaN, "") : new t(this.num * r.num, this.unit || r.unit);
    }
  }, {
    key: "divide",
    value: function(r) {
      return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new t(NaN, "") : new t(this.num / r.num, this.unit || r.unit);
    }
  }, {
    key: "toString",
    value: function() {
      return "".concat(this.num).concat(this.unit);
    }
  }, {
    key: "isNaN",
    value: function() {
      return Number.isNaN(this.num);
    }
  }], [{
    key: "parse",
    value: function(r) {
      var a, l = (a = t8.exec(r)) !== null && a !== void 0 ? a : [], o = gs(l, 3), f = o[1], s = o[2];
      return new t(parseFloat(f), s ?? "");
    }
  }]);
})();
function jN(t) {
  if (t.includes(Au))
    return Au;
  for (var e = t; e.includes("*") || e.includes("/"); ) {
    var r, a = (r = _2.exec(e)) !== null && r !== void 0 ? r : [], l = gs(a, 4), o = l[1], f = l[2], s = l[3], d = Qf.parse(o ?? ""), y = Qf.parse(s ?? ""), m = f === "*" ? d.multiply(y) : d.divide(y);
    if (m.isNaN())
      return Au;
    e = e.replace(_2, m.toString());
  }
  for (; e.includes("+") || /.-\d+(?:\.\d+)?/.test(e); ) {
    var p, g = (p = S2.exec(e)) !== null && p !== void 0 ? p : [], S = gs(g, 4), x = S[1], O = S[2], _ = S[3], T = Qf.parse(x ?? ""), E = Qf.parse(_ ?? ""), C = O === "+" ? T.add(E) : T.subtract(E);
    if (C.isNaN())
      return Au;
    e = e.replace(S2, C.toString());
  }
  return e;
}
var O2 = /\(([^()]*)\)/;
function r8(t) {
  for (var e = t; e.includes("("); ) {
    var r = O2.exec(e), a = gs(r, 2), l = a[1];
    e = e.replace(O2, jN(l));
  }
  return e;
}
function a8(t) {
  var e = t.replace(/\s+/g, "");
  return e = r8(e), e = jN(e), e;
}
function i8(t) {
  try {
    return a8(t);
  } catch {
    return Au;
  }
}
function Ng(t) {
  var e = i8(t.slice(5, -1));
  return e === Au ? "" : e;
}
var u8 = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"], l8 = ["dx", "dy", "angle", "className", "breakAll"];
function V0() {
  return V0 = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, V0.apply(this, arguments);
}
function x2(t, e) {
  if (t == null) return {};
  var r = o8(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function o8(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function A2(t, e) {
  return h8(t) || s8(t, e) || f8(t, e) || c8();
}
function c8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function f8(t, e) {
  if (t) {
    if (typeof t == "string") return w2(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return w2(t, e);
  }
}
function w2(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function s8(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e === 0) {
        if (Object(r) !== r) return;
        d = !1;
      } else for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function h8(t) {
  if (Array.isArray(t)) return t;
}
var NN = /[ \f\n\r\t\v\u2028\u2029]+/, DN = function(e) {
  var r = e.children, a = e.breakAll, l = e.style;
  try {
    var o = [];
    qt(r) || (a ? o = r.toString().split("") : o = r.toString().split(NN));
    var f = o.map(function(d) {
      return {
        word: d,
        width: So(d, l).width
      };
    }), s = a ? 0 : So(" ", l).width;
    return {
      wordsWithComputedWidth: f,
      spaceWidth: s
    };
  } catch {
    return null;
  }
}, d8 = function(e, r, a, l, o) {
  var f = e.maxLines, s = e.children, d = e.style, y = e.breakAll, m = ct(f), p = s, g = function() {
    var V = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
    return V.reduce(function(H, Q) {
      var J = Q.word, ut = Q.width, lt = H[H.length - 1];
      if (lt && (l == null || o || lt.width + ut + a < Number(l)))
        lt.words.push(J), lt.width += ut + a;
      else {
        var gt = {
          words: [J],
          width: ut
        };
        H.push(gt);
      }
      return H;
    }, []);
  }, S = g(r), x = function(V) {
    return V.reduce(function(H, Q) {
      return H.width > Q.width ? H : Q;
    });
  };
  if (!m)
    return S;
  for (var O = "…", _ = function(V) {
    var H = p.slice(0, V), Q = DN({
      breakAll: y,
      style: d,
      children: H + O
    }).wordsWithComputedWidth, J = g(Q), ut = J.length > f || x(J).width > Number(l);
    return [ut, J];
  }, T = 0, E = p.length - 1, C = 0, N; T <= E && C <= p.length - 1; ) {
    var A = Math.floor((T + E) / 2), w = A - 1, j = _(w), D = A2(j, 2), z = D[0], K = D[1], I = _(A), $ = A2(I, 1), Z = $[0];
    if (!z && !Z && (T = A + 1), z && Z && (E = A - 1), !z && Z) {
      N = K;
      break;
    }
    C++;
  }
  return N || S;
}, T2 = function(e) {
  var r = qt(e) ? [] : e.toString().split(NN);
  return [{
    words: r
  }];
}, v8 = function(e) {
  var r = e.width, a = e.scaleToFit, l = e.children, o = e.style, f = e.breakAll, s = e.maxLines;
  if ((r || a) && !ul.isSsr) {
    var d, y, m = DN({
      breakAll: f,
      children: l,
      style: o
    });
    if (m) {
      var p = m.wordsWithComputedWidth, g = m.spaceWidth;
      d = p, y = g;
    } else
      return T2(l);
    return d8({
      breakAll: f,
      children: l,
      maxLines: s,
      style: o
    }, d, y, r, a);
  }
  return T2(l);
}, E2 = "#808080", bs = function(e) {
  var r = e.x, a = r === void 0 ? 0 : r, l = e.y, o = l === void 0 ? 0 : l, f = e.lineHeight, s = f === void 0 ? "1em" : f, d = e.capHeight, y = d === void 0 ? "0.71em" : d, m = e.scaleToFit, p = m === void 0 ? !1 : m, g = e.textAnchor, S = g === void 0 ? "start" : g, x = e.verticalAnchor, O = x === void 0 ? "end" : x, _ = e.fill, T = _ === void 0 ? E2 : _, E = x2(e, u8), C = ot.useMemo(function() {
    return v8({
      breakAll: E.breakAll,
      children: E.children,
      maxLines: E.maxLines,
      scaleToFit: p,
      style: E.style,
      width: E.width
    });
  }, [E.breakAll, E.children, E.maxLines, p, E.style, E.width]), N = E.dx, A = E.dy, w = E.angle, j = E.className, D = E.breakAll, z = x2(E, l8);
  if (!Ae(a) || !Ae(o))
    return null;
  var K = a + (ct(N) ? N : 0), I = o + (ct(A) ? A : 0), $;
  switch (O) {
    case "start":
      $ = Ng("calc(".concat(y, ")"));
      break;
    case "middle":
      $ = Ng("calc(".concat((C.length - 1) / 2, " * -").concat(s, " + (").concat(y, " / 2))"));
      break;
    default:
      $ = Ng("calc(".concat(C.length - 1, " * -").concat(s, ")"));
      break;
  }
  var Z = [];
  if (p) {
    var W = C[0].width, V = E.width;
    Z.push("scale(".concat((ct(V) ? V / W : 1) / W, ")"));
  }
  return w && Z.push("rotate(".concat(w, ", ").concat(K, ", ").concat(I, ")")), Z.length && (z.transform = Z.join(" ")), /* @__PURE__ */ B.createElement("text", V0({}, Dt(z, !0), {
    x: K,
    y: I,
    className: $t("recharts-text", j),
    textAnchor: S,
    fill: T.includes("url") ? E2 : T
  }), C.map(function(H, Q) {
    var J = H.words.join(D ? "" : " ");
    return (
      // duplicate words will cause duplicate keys
      // eslint-disable-next-line react/no-array-index-key
      /* @__PURE__ */ B.createElement("tspan", {
        x: K,
        dy: Q === 0 ? $ : s,
        key: "".concat(J, "-").concat(Q)
      }, J)
    );
  }));
};
function ja(t, e) {
  return t == null || e == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function y8(t, e) {
  return t == null || e == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function b1(t) {
  let e, r, a;
  t.length !== 2 ? (e = ja, r = (s, d) => ja(t(s), d), a = (s, d) => t(s) - d) : (e = t === ja || t === y8 ? t : p8, r = t, a = t);
  function l(s, d, y = 0, m = s.length) {
    if (y < m) {
      if (e(d, d) !== 0) return m;
      do {
        const p = y + m >>> 1;
        r(s[p], d) < 0 ? y = p + 1 : m = p;
      } while (y < m);
    }
    return y;
  }
  function o(s, d, y = 0, m = s.length) {
    if (y < m) {
      if (e(d, d) !== 0) return m;
      do {
        const p = y + m >>> 1;
        r(s[p], d) <= 0 ? y = p + 1 : m = p;
      } while (y < m);
    }
    return y;
  }
  function f(s, d, y = 0, m = s.length) {
    const p = l(s, d, y, m - 1);
    return p > y && a(s[p - 1], d) > -a(s[p], d) ? p - 1 : p;
  }
  return { left: l, center: f, right: o };
}
function p8() {
  return 0;
}
function RN(t) {
  return t === null ? NaN : +t;
}
function* m8(t, e) {
  for (let r of t)
    r != null && (r = +r) >= r && (yield r);
}
const g8 = b1(ja), hc = g8.right;
b1(RN).center;
class M2 extends Map {
  constructor(e, r = S8) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), e != null) for (const [a, l] of e) this.set(a, l);
  }
  get(e) {
    return super.get(C2(this, e));
  }
  has(e) {
    return super.has(C2(this, e));
  }
  set(e, r) {
    return super.set(b8(this, e), r);
  }
  delete(e) {
    return super.delete(_8(this, e));
  }
}
function C2({ _intern: t, _key: e }, r) {
  const a = e(r);
  return t.has(a) ? t.get(a) : r;
}
function b8({ _intern: t, _key: e }, r) {
  const a = e(r);
  return t.has(a) ? t.get(a) : (t.set(a, r), r);
}
function _8({ _intern: t, _key: e }, r) {
  const a = e(r);
  return t.has(a) && (r = t.get(a), t.delete(a)), r;
}
function S8(t) {
  return t !== null && typeof t == "object" ? t.valueOf() : t;
}
function O8(t = ja) {
  if (t === ja) return PN;
  if (typeof t != "function") throw new TypeError("compare is not a function");
  return (e, r) => {
    const a = t(e, r);
    return a || a === 0 ? a : (t(r, r) === 0) - (t(e, e) === 0);
  };
}
function PN(t, e) {
  return (t == null || !(t >= t)) - (e == null || !(e >= e)) || (t < e ? -1 : t > e ? 1 : 0);
}
const x8 = Math.sqrt(50), A8 = Math.sqrt(10), w8 = Math.sqrt(2);
function _s(t, e, r) {
  const a = (e - t) / Math.max(0, r), l = Math.floor(Math.log10(a)), o = a / Math.pow(10, l), f = o >= x8 ? 10 : o >= A8 ? 5 : o >= w8 ? 2 : 1;
  let s, d, y;
  return l < 0 ? (y = Math.pow(10, -l) / f, s = Math.round(t * y), d = Math.round(e * y), s / y < t && ++s, d / y > e && --d, y = -y) : (y = Math.pow(10, l) * f, s = Math.round(t / y), d = Math.round(e / y), s * y < t && ++s, d * y > e && --d), d < s && 0.5 <= r && r < 2 ? _s(t, e, r * 2) : [s, d, y];
}
function K0(t, e, r) {
  if (e = +e, t = +t, r = +r, !(r > 0)) return [];
  if (t === e) return [t];
  const a = e < t, [l, o, f] = a ? _s(e, t, r) : _s(t, e, r);
  if (!(o >= l)) return [];
  const s = o - l + 1, d = new Array(s);
  if (a)
    if (f < 0) for (let y = 0; y < s; ++y) d[y] = (o - y) / -f;
    else for (let y = 0; y < s; ++y) d[y] = (o - y) * f;
  else if (f < 0) for (let y = 0; y < s; ++y) d[y] = (l + y) / -f;
  else for (let y = 0; y < s; ++y) d[y] = (l + y) * f;
  return d;
}
function Z0(t, e, r) {
  return e = +e, t = +t, r = +r, _s(t, e, r)[2];
}
function Q0(t, e, r) {
  e = +e, t = +t, r = +r;
  const a = e < t, l = a ? Z0(e, t, r) : Z0(t, e, r);
  return (a ? -1 : 1) * (l < 0 ? 1 / -l : l);
}
function j2(t, e) {
  let r;
  for (const a of t)
    a != null && (r < a || r === void 0 && a >= a) && (r = a);
  return r;
}
function N2(t, e) {
  let r;
  for (const a of t)
    a != null && (r > a || r === void 0 && a >= a) && (r = a);
  return r;
}
function qN(t, e, r = 0, a = 1 / 0, l) {
  if (e = Math.floor(e), r = Math.floor(Math.max(0, r)), a = Math.floor(Math.min(t.length - 1, a)), !(r <= e && e <= a)) return t;
  for (l = l === void 0 ? PN : O8(l); a > r; ) {
    if (a - r > 600) {
      const d = a - r + 1, y = e - r + 1, m = Math.log(d), p = 0.5 * Math.exp(2 * m / 3), g = 0.5 * Math.sqrt(m * p * (d - p) / d) * (y - d / 2 < 0 ? -1 : 1), S = Math.max(r, Math.floor(e - y * p / d + g)), x = Math.min(a, Math.floor(e + (d - y) * p / d + g));
      qN(t, e, S, x, l);
    }
    const o = t[e];
    let f = r, s = a;
    for (oo(t, r, e), l(t[a], o) > 0 && oo(t, r, a); f < s; ) {
      for (oo(t, f, s), ++f, --s; l(t[f], o) < 0; ) ++f;
      for (; l(t[s], o) > 0; ) --s;
    }
    l(t[r], o) === 0 ? oo(t, r, s) : (++s, oo(t, s, a)), s <= e && (r = s + 1), e <= s && (a = s - 1);
  }
  return t;
}
function oo(t, e, r) {
  const a = t[e];
  t[e] = t[r], t[r] = a;
}
function T8(t, e, r) {
  if (t = Float64Array.from(m8(t)), !(!(a = t.length) || isNaN(e = +e))) {
    if (e <= 0 || a < 2) return N2(t);
    if (e >= 1) return j2(t);
    var a, l = (a - 1) * e, o = Math.floor(l), f = j2(qN(t, o).subarray(0, o + 1)), s = N2(t.subarray(o + 1));
    return f + (s - f) * (l - o);
  }
}
function E8(t, e, r = RN) {
  if (!(!(a = t.length) || isNaN(e = +e))) {
    if (e <= 0 || a < 2) return +r(t[0], 0, t);
    if (e >= 1) return +r(t[a - 1], a - 1, t);
    var a, l = (a - 1) * e, o = Math.floor(l), f = +r(t[o], o, t), s = +r(t[o + 1], o + 1, t);
    return f + (s - f) * (l - o);
  }
}
function M8(t, e, r) {
  t = +t, e = +e, r = (l = arguments.length) < 2 ? (e = t, t = 0, 1) : l < 3 ? 1 : +r;
  for (var a = -1, l = Math.max(0, Math.ceil((e - t) / r)) | 0, o = new Array(l); ++a < l; )
    o[a] = t + a * r;
  return o;
}
function ll(t, e, r) {
  t.prototype = e.prototype = r, r.constructor = t;
}
function dc(t, e) {
  var r = Object.create(t.prototype);
  for (var a in e) r[a] = e[a];
  return r;
}
function qa() {
}
var Oi = 0.7, $u = 1 / Oi, Cu = "\\s*([+-]?\\d+)\\s*", Ro = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", vr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", C8 = /^#([0-9a-f]{3,8})$/, j8 = new RegExp(`^rgb\\(${Cu},${Cu},${Cu}\\)$`), N8 = new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`), D8 = new RegExp(`^rgba\\(${Cu},${Cu},${Cu},${Ro}\\)$`), R8 = new RegExp(`^rgba\\(${vr},${vr},${vr},${Ro}\\)$`), P8 = new RegExp(`^hsl\\(${Ro},${vr},${vr}\\)$`), q8 = new RegExp(`^hsla\\(${Ro},${vr},${vr},${Ro}\\)$`), D2 = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
ll(qa, Po, {
  copy(t) {
    return Object.assign(new this.constructor(), this, t);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: R2,
  // Deprecated! Use color.formatHex.
  formatHex: R2,
  formatHex8: z8,
  formatHsl: B8,
  formatRgb: P2,
  toString: P2
});
function R2() {
  return this.rgb().formatHex();
}
function z8() {
  return this.rgb().formatHex8();
}
function B8() {
  return zN(this).formatHsl();
}
function P2() {
  return this.rgb().formatRgb();
}
function Po(t) {
  var e, r;
  return t = (t + "").trim().toLowerCase(), (e = C8.exec(t)) ? (r = e[1].length, e = parseInt(e[1], 16), r === 6 ? q2(e) : r === 3 ? new Ne(e >> 8 & 15 | e >> 4 & 240, e >> 4 & 15 | e & 240, (e & 15) << 4 | e & 15, 1) : r === 8 ? Ff(e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, (e & 255) / 255) : r === 4 ? Ff(e >> 12 & 15 | e >> 8 & 240, e >> 8 & 15 | e >> 4 & 240, e >> 4 & 15 | e & 240, ((e & 15) << 4 | e & 15) / 255) : null) : (e = j8.exec(t)) ? new Ne(e[1], e[2], e[3], 1) : (e = N8.exec(t)) ? new Ne(e[1] * 255 / 100, e[2] * 255 / 100, e[3] * 255 / 100, 1) : (e = D8.exec(t)) ? Ff(e[1], e[2], e[3], e[4]) : (e = R8.exec(t)) ? Ff(e[1] * 255 / 100, e[2] * 255 / 100, e[3] * 255 / 100, e[4]) : (e = P8.exec(t)) ? $2(e[1], e[2] / 100, e[3] / 100, 1) : (e = q8.exec(t)) ? $2(e[1], e[2] / 100, e[3] / 100, e[4]) : D2.hasOwnProperty(t) ? q2(D2[t]) : t === "transparent" ? new Ne(NaN, NaN, NaN, 0) : null;
}
function q2(t) {
  return new Ne(t >> 16 & 255, t >> 8 & 255, t & 255, 1);
}
function Ff(t, e, r, a) {
  return a <= 0 && (t = e = r = NaN), new Ne(t, e, r, a);
}
function _1(t) {
  return t instanceof qa || (t = Po(t)), t ? (t = t.rgb(), new Ne(t.r, t.g, t.b, t.opacity)) : new Ne();
}
function F0(t, e, r, a) {
  return arguments.length === 1 ? _1(t) : new Ne(t, e, r, a ?? 1);
}
function Ne(t, e, r, a) {
  this.r = +t, this.g = +e, this.b = +r, this.opacity = +a;
}
ll(Ne, F0, dc(qa, {
  brighter(t) {
    return t = t == null ? $u : Math.pow($u, t), new Ne(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? Oi : Math.pow(Oi, t), new Ne(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Ne(mi(this.r), mi(this.g), mi(this.b), Ss(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: z2,
  // Deprecated! Use color.formatHex.
  formatHex: z2,
  formatHex8: $8,
  formatRgb: B2,
  toString: B2
}));
function z2() {
  return `#${di(this.r)}${di(this.g)}${di(this.b)}`;
}
function $8() {
  return `#${di(this.r)}${di(this.g)}${di(this.b)}${di((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function B2() {
  const t = Ss(this.opacity);
  return `${t === 1 ? "rgb(" : "rgba("}${mi(this.r)}, ${mi(this.g)}, ${mi(this.b)}${t === 1 ? ")" : `, ${t})`}`;
}
function Ss(t) {
  return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function mi(t) {
  return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function di(t) {
  return t = mi(t), (t < 16 ? "0" : "") + t.toString(16);
}
function $2(t, e, r, a) {
  return a <= 0 ? t = e = r = NaN : r <= 0 || r >= 1 ? t = e = NaN : e <= 0 && (t = NaN), new Zn(t, e, r, a);
}
function zN(t) {
  if (t instanceof Zn) return new Zn(t.h, t.s, t.l, t.opacity);
  if (t instanceof qa || (t = Po(t)), !t) return new Zn();
  if (t instanceof Zn) return t;
  t = t.rgb();
  var e = t.r / 255, r = t.g / 255, a = t.b / 255, l = Math.min(e, r, a), o = Math.max(e, r, a), f = NaN, s = o - l, d = (o + l) / 2;
  return s ? (e === o ? f = (r - a) / s + (r < a) * 6 : r === o ? f = (a - e) / s + 2 : f = (e - r) / s + 4, s /= d < 0.5 ? o + l : 2 - o - l, f *= 60) : s = d > 0 && d < 1 ? 0 : f, new Zn(f, s, d, t.opacity);
}
function U8(t, e, r, a) {
  return arguments.length === 1 ? zN(t) : new Zn(t, e, r, a ?? 1);
}
function Zn(t, e, r, a) {
  this.h = +t, this.s = +e, this.l = +r, this.opacity = +a;
}
ll(Zn, U8, dc(qa, {
  brighter(t) {
    return t = t == null ? $u : Math.pow($u, t), new Zn(this.h, this.s, this.l * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? Oi : Math.pow(Oi, t), new Zn(this.h, this.s, this.l * t, this.opacity);
  },
  rgb() {
    var t = this.h % 360 + (this.h < 0) * 360, e = isNaN(t) || isNaN(this.s) ? 0 : this.s, r = this.l, a = r + (r < 0.5 ? r : 1 - r) * e, l = 2 * r - a;
    return new Ne(
      Dg(t >= 240 ? t - 240 : t + 120, l, a),
      Dg(t, l, a),
      Dg(t < 120 ? t + 240 : t - 120, l, a),
      this.opacity
    );
  },
  clamp() {
    return new Zn(U2(this.h), Wf(this.s), Wf(this.l), Ss(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const t = Ss(this.opacity);
    return `${t === 1 ? "hsl(" : "hsla("}${U2(this.h)}, ${Wf(this.s) * 100}%, ${Wf(this.l) * 100}%${t === 1 ? ")" : `, ${t})`}`;
  }
}));
function U2(t) {
  return t = (t || 0) % 360, t < 0 ? t + 360 : t;
}
function Wf(t) {
  return Math.max(0, Math.min(1, t || 0));
}
function Dg(t, e, r) {
  return (t < 60 ? e + (r - e) * t / 60 : t < 180 ? r : t < 240 ? e + (r - e) * (240 - t) / 60 : e) * 255;
}
const BN = Math.PI / 180, $N = 180 / Math.PI, Os = 18, UN = 0.96422, LN = 1, IN = 0.82521, HN = 4 / 29, ju = 6 / 29, GN = 3 * ju * ju, L8 = ju * ju * ju;
function kN(t) {
  if (t instanceof yr) return new yr(t.l, t.a, t.b, t.opacity);
  if (t instanceof zr) return YN(t);
  t instanceof Ne || (t = _1(t));
  var e = zg(t.r), r = zg(t.g), a = zg(t.b), l = Rg((0.2225045 * e + 0.7168786 * r + 0.0606169 * a) / LN), o, f;
  return e === r && r === a ? o = f = l : (o = Rg((0.4360747 * e + 0.3850649 * r + 0.1430804 * a) / UN), f = Rg((0.0139322 * e + 0.0971045 * r + 0.7141733 * a) / IN)), new yr(116 * l - 16, 500 * (o - l), 200 * (l - f), t.opacity);
}
function I8(t, e, r, a) {
  return arguments.length === 1 ? kN(t) : new yr(t, e, r, a ?? 1);
}
function yr(t, e, r, a) {
  this.l = +t, this.a = +e, this.b = +r, this.opacity = +a;
}
ll(yr, I8, dc(qa, {
  brighter(t) {
    return new yr(this.l + Os * (t ?? 1), this.a, this.b, this.opacity);
  },
  darker(t) {
    return new yr(this.l - Os * (t ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var t = (this.l + 16) / 116, e = isNaN(this.a) ? t : t + this.a / 500, r = isNaN(this.b) ? t : t - this.b / 200;
    return e = UN * Pg(e), t = LN * Pg(t), r = IN * Pg(r), new Ne(
      qg(3.1338561 * e - 1.6168667 * t - 0.4906146 * r),
      qg(-0.9787684 * e + 1.9161415 * t + 0.033454 * r),
      qg(0.0719453 * e - 0.2289914 * t + 1.4052427 * r),
      this.opacity
    );
  }
}));
function Rg(t) {
  return t > L8 ? Math.pow(t, 1 / 3) : t / GN + HN;
}
function Pg(t) {
  return t > ju ? t * t * t : GN * (t - HN);
}
function qg(t) {
  return 255 * (t <= 31308e-7 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055);
}
function zg(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function H8(t) {
  if (t instanceof zr) return new zr(t.h, t.c, t.l, t.opacity);
  if (t instanceof yr || (t = kN(t)), t.a === 0 && t.b === 0) return new zr(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
  var e = Math.atan2(t.b, t.a) * $N;
  return new zr(e < 0 ? e + 360 : e, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity);
}
function G8(t, e, r, a) {
  return arguments.length === 1 ? H8(t) : new zr(t, e, r, a ?? 1);
}
function zr(t, e, r, a) {
  this.h = +t, this.c = +e, this.l = +r, this.opacity = +a;
}
function YN(t) {
  if (isNaN(t.h)) return new yr(t.l, 0, 0, t.opacity);
  var e = t.h * BN;
  return new yr(t.l, Math.cos(e) * t.c, Math.sin(e) * t.c, t.opacity);
}
ll(zr, G8, dc(qa, {
  brighter(t) {
    return new zr(this.h, this.c, this.l + Os * (t ?? 1), this.opacity);
  },
  darker(t) {
    return new zr(this.h, this.c, this.l - Os * (t ?? 1), this.opacity);
  },
  rgb() {
    return YN(this).rgb();
  }
}));
var XN = -0.14861, S1 = 1.78277, O1 = -0.29227, gh = -0.90649, qo = 1.97294, L2 = qo * gh, I2 = qo * S1, H2 = S1 * O1 - gh * XN;
function k8(t) {
  if (t instanceof gi) return new gi(t.h, t.s, t.l, t.opacity);
  t instanceof Ne || (t = _1(t));
  var e = t.r / 255, r = t.g / 255, a = t.b / 255, l = (H2 * a + L2 * e - I2 * r) / (H2 + L2 - I2), o = a - l, f = (qo * (r - l) - O1 * o) / gh, s = Math.sqrt(f * f + o * o) / (qo * l * (1 - l)), d = s ? Math.atan2(f, o) * $N - 120 : NaN;
  return new gi(d < 0 ? d + 360 : d, s, l, t.opacity);
}
function W0(t, e, r, a) {
  return arguments.length === 1 ? k8(t) : new gi(t, e, r, a ?? 1);
}
function gi(t, e, r, a) {
  this.h = +t, this.s = +e, this.l = +r, this.opacity = +a;
}
ll(gi, W0, dc(qa, {
  brighter(t) {
    return t = t == null ? $u : Math.pow($u, t), new gi(this.h, this.s, this.l * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? Oi : Math.pow(Oi, t), new gi(this.h, this.s, this.l * t, this.opacity);
  },
  rgb() {
    var t = isNaN(this.h) ? 0 : (this.h + 120) * BN, e = +this.l, r = isNaN(this.s) ? 0 : this.s * e * (1 - e), a = Math.cos(t), l = Math.sin(t);
    return new Ne(
      255 * (e + r * (XN * a + S1 * l)),
      255 * (e + r * (O1 * a + gh * l)),
      255 * (e + r * (qo * a)),
      this.opacity
    );
  }
}));
var bh = (t) => () => t;
function VN(t, e) {
  return function(r) {
    return t + r * e;
  };
}
function Y8(t, e, r) {
  return t = Math.pow(t, r), e = Math.pow(e, r) - t, r = 1 / r, function(a) {
    return Math.pow(t + a * e, r);
  };
}
function X8(t, e) {
  var r = e - t;
  return r ? VN(t, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : bh(isNaN(t) ? e : t);
}
function V8(t) {
  return (t = +t) == 1 ? Nu : function(e, r) {
    return r - e ? Y8(e, r, t) : bh(isNaN(e) ? r : e);
  };
}
function Nu(t, e) {
  var r = e - t;
  return r ? VN(t, r) : bh(isNaN(t) ? e : t);
}
var G2 = (function t(e) {
  var r = V8(e);
  function a(l, o) {
    var f = r((l = F0(l)).r, (o = F0(o)).r), s = r(l.g, o.g), d = r(l.b, o.b), y = Nu(l.opacity, o.opacity);
    return function(m) {
      return l.r = f(m), l.g = s(m), l.b = d(m), l.opacity = y(m), l + "";
    };
  }
  return a.gamma = t, a;
})(1);
function K8(t, e) {
  e || (e = []);
  var r = t ? Math.min(e.length, t.length) : 0, a = e.slice(), l;
  return function(o) {
    for (l = 0; l < r; ++l) a[l] = t[l] * (1 - o) + e[l] * o;
    return a;
  };
}
function Z8(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function Q8(t, e) {
  var r = e ? e.length : 0, a = t ? Math.min(r, t.length) : 0, l = new Array(a), o = new Array(r), f;
  for (f = 0; f < a; ++f) l[f] = ol(t[f], e[f]);
  for (; f < r; ++f) o[f] = e[f];
  return function(s) {
    for (f = 0; f < a; ++f) o[f] = l[f](s);
    return o;
  };
}
function F8(t, e) {
  var r = /* @__PURE__ */ new Date();
  return t = +t, e = +e, function(a) {
    return r.setTime(t * (1 - a) + e * a), r;
  };
}
function xs(t, e) {
  return t = +t, e = +e, function(r) {
    return t * (1 - r) + e * r;
  };
}
function W8(t, e) {
  var r = {}, a = {}, l;
  (t === null || typeof t != "object") && (t = {}), (e === null || typeof e != "object") && (e = {});
  for (l in e)
    l in t ? r[l] = ol(t[l], e[l]) : a[l] = e[l];
  return function(o) {
    for (l in r) a[l] = r[l](o);
    return a;
  };
}
var J0 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Bg = new RegExp(J0.source, "g");
function J8(t) {
  return function() {
    return t;
  };
}
function t$(t) {
  return function(e) {
    return t(e) + "";
  };
}
function e$(t, e) {
  var r = J0.lastIndex = Bg.lastIndex = 0, a, l, o, f = -1, s = [], d = [];
  for (t = t + "", e = e + ""; (a = J0.exec(t)) && (l = Bg.exec(e)); )
    (o = l.index) > r && (o = e.slice(r, o), s[f] ? s[f] += o : s[++f] = o), (a = a[0]) === (l = l[0]) ? s[f] ? s[f] += l : s[++f] = l : (s[++f] = null, d.push({ i: f, x: xs(a, l) })), r = Bg.lastIndex;
  return r < e.length && (o = e.slice(r), s[f] ? s[f] += o : s[++f] = o), s.length < 2 ? d[0] ? t$(d[0].x) : J8(e) : (e = d.length, function(y) {
    for (var m = 0, p; m < e; ++m) s[(p = d[m]).i] = p.x(y);
    return s.join("");
  });
}
function ol(t, e) {
  var r = typeof e, a;
  return e == null || r === "boolean" ? bh(e) : (r === "number" ? xs : r === "string" ? (a = Po(e)) ? (e = a, G2) : e$ : e instanceof Po ? G2 : e instanceof Date ? F8 : Z8(e) ? K8 : Array.isArray(e) ? Q8 : typeof e.valueOf != "function" && typeof e.toString != "function" || isNaN(e) ? W8 : xs)(t, e);
}
function x1(t, e) {
  return t = +t, e = +e, function(r) {
    return Math.round(t * (1 - r) + e * r);
  };
}
var n$ = 1e-12;
function k2(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function r$(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function a$(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
(function t(e, r, a) {
  function l(o, f) {
    var s = o[0], d = o[1], y = o[2], m = f[0], p = f[1], g = f[2], S = m - s, x = p - d, O = S * S + x * x, _, T;
    if (O < n$)
      T = Math.log(g / y) / e, _ = function(j) {
        return [
          s + j * S,
          d + j * x,
          y * Math.exp(e * j * T)
        ];
      };
    else {
      var E = Math.sqrt(O), C = (g * g - y * y + a * O) / (2 * y * r * E), N = (g * g - y * y - a * O) / (2 * g * r * E), A = Math.log(Math.sqrt(C * C + 1) - C), w = Math.log(Math.sqrt(N * N + 1) - N);
      T = (w - A) / e, _ = function(j) {
        var D = j * T, z = k2(A), K = y / (r * E) * (z * a$(e * D + A) - r$(A));
        return [
          s + K * S,
          d + K * x,
          y * z / k2(e * D + A)
        ];
      };
    }
    return _.duration = Math.abs(T) * 1e3 * e / Math.SQRT2, _;
  }
  return l.rho = function(o) {
    var f = Math.max(1e-3, +o), s = f * f, d = s * s;
    return t(f, s, d);
  }, l;
})(Math.SQRT2, 2, 4);
function KN(t) {
  return (function e(r) {
    r = +r;
    function a(l, o) {
      var f = t((l = W0(l)).h, (o = W0(o)).h), s = Nu(l.s, o.s), d = Nu(l.l, o.l), y = Nu(l.opacity, o.opacity);
      return function(m) {
        return l.h = f(m), l.s = s(m), l.l = d(Math.pow(m, r)), l.opacity = y(m), l + "";
      };
    }
    return a.gamma = e, a;
  })(1);
}
KN(X8);
KN(Nu);
function i$(t, e) {
  e === void 0 && (e = t, t = ol);
  for (var r = 0, a = e.length - 1, l = e[0], o = new Array(a < 0 ? 0 : a); r < a; ) o[r] = t(l, l = e[++r]);
  return function(f) {
    var s = Math.max(0, Math.min(a - 1, Math.floor(f *= a)));
    return o[s](f - s);
  };
}
function u$(t) {
  return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10);
}
function As(t, e) {
  if (!isFinite(t) || t === 0) return null;
  var r = (t = e ? t.toExponential(e - 1) : t.toExponential()).indexOf("e"), a = t.slice(0, r);
  return [
    a.length > 1 ? a[0] + a.slice(2) : a,
    +t.slice(r + 1)
  ];
}
function Uu(t) {
  return t = As(Math.abs(t)), t ? t[1] : NaN;
}
function l$(t, e) {
  return function(r, a) {
    for (var l = r.length, o = [], f = 0, s = t[0], d = 0; l > 0 && s > 0 && (d + s + 1 > a && (s = Math.max(1, a - d)), o.push(r.substring(l -= s, l + s)), !((d += s + 1) > a)); )
      s = t[f = (f + 1) % t.length];
    return o.reverse().join(e);
  };
}
function o$(t) {
  return function(e) {
    return e.replace(/[0-9]/g, function(r) {
      return t[+r];
    });
  };
}
var c$ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function zo(t) {
  if (!(e = c$.exec(t))) throw new Error("invalid format: " + t);
  var e;
  return new A1({
    fill: e[1],
    align: e[2],
    sign: e[3],
    symbol: e[4],
    zero: e[5],
    width: e[6],
    comma: e[7],
    precision: e[8] && e[8].slice(1),
    trim: e[9],
    type: e[10]
  });
}
zo.prototype = A1.prototype;
function A1(t) {
  this.fill = t.fill === void 0 ? " " : t.fill + "", this.align = t.align === void 0 ? ">" : t.align + "", this.sign = t.sign === void 0 ? "-" : t.sign + "", this.symbol = t.symbol === void 0 ? "" : t.symbol + "", this.zero = !!t.zero, this.width = t.width === void 0 ? void 0 : +t.width, this.comma = !!t.comma, this.precision = t.precision === void 0 ? void 0 : +t.precision, this.trim = !!t.trim, this.type = t.type === void 0 ? "" : t.type + "";
}
A1.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function f$(t) {
  t: for (var e = t.length, r = 1, a = -1, l; r < e; ++r)
    switch (t[r]) {
      case ".":
        a = l = r;
        break;
      case "0":
        a === 0 && (a = r), l = r;
        break;
      default:
        if (!+t[r]) break t;
        a > 0 && (a = 0);
        break;
    }
  return a > 0 ? t.slice(0, a) + t.slice(l + 1) : t;
}
var ws;
function s$(t, e) {
  var r = As(t, e);
  if (!r) return ws = void 0, t.toPrecision(e);
  var a = r[0], l = r[1], o = l - (ws = Math.max(-8, Math.min(8, Math.floor(l / 3))) * 3) + 1, f = a.length;
  return o === f ? a : o > f ? a + new Array(o - f + 1).join("0") : o > 0 ? a.slice(0, o) + "." + a.slice(o) : "0." + new Array(1 - o).join("0") + As(t, Math.max(0, e + o - 1))[0];
}
function Y2(t, e) {
  var r = As(t, e);
  if (!r) return t + "";
  var a = r[0], l = r[1];
  return l < 0 ? "0." + new Array(-l).join("0") + a : a.length > l + 1 ? a.slice(0, l + 1) + "." + a.slice(l + 1) : a + new Array(l - a.length + 2).join("0");
}
var X2 = {
  "%": (t, e) => (t * 100).toFixed(e),
  b: (t) => Math.round(t).toString(2),
  c: (t) => t + "",
  d: u$,
  e: (t, e) => t.toExponential(e),
  f: (t, e) => t.toFixed(e),
  g: (t, e) => t.toPrecision(e),
  o: (t) => Math.round(t).toString(8),
  p: (t, e) => Y2(t * 100, e),
  r: Y2,
  s: s$,
  X: (t) => Math.round(t).toString(16).toUpperCase(),
  x: (t) => Math.round(t).toString(16)
};
function V2(t) {
  return t;
}
var K2 = Array.prototype.map, Z2 = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function h$(t) {
  var e = t.grouping === void 0 || t.thousands === void 0 ? V2 : l$(K2.call(t.grouping, Number), t.thousands + ""), r = t.currency === void 0 ? "" : t.currency[0] + "", a = t.currency === void 0 ? "" : t.currency[1] + "", l = t.decimal === void 0 ? "." : t.decimal + "", o = t.numerals === void 0 ? V2 : o$(K2.call(t.numerals, String)), f = t.percent === void 0 ? "%" : t.percent + "", s = t.minus === void 0 ? "−" : t.minus + "", d = t.nan === void 0 ? "NaN" : t.nan + "";
  function y(p, g) {
    p = zo(p);
    var S = p.fill, x = p.align, O = p.sign, _ = p.symbol, T = p.zero, E = p.width, C = p.comma, N = p.precision, A = p.trim, w = p.type;
    w === "n" ? (C = !0, w = "g") : X2[w] || (N === void 0 && (N = 12), A = !0, w = "g"), (T || S === "0" && x === "=") && (T = !0, S = "0", x = "=");
    var j = (g && g.prefix !== void 0 ? g.prefix : "") + (_ === "$" ? r : _ === "#" && /[boxX]/.test(w) ? "0" + w.toLowerCase() : ""), D = (_ === "$" ? a : /[%p]/.test(w) ? f : "") + (g && g.suffix !== void 0 ? g.suffix : ""), z = X2[w], K = /[defgprs%]/.test(w);
    N = N === void 0 ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, N)) : Math.max(0, Math.min(20, N));
    function I($) {
      var Z = j, W = D, V, H, Q;
      if (w === "c")
        W = z($) + W, $ = "";
      else {
        $ = +$;
        var J = $ < 0 || 1 / $ < 0;
        if ($ = isNaN($) ? d : z(Math.abs($), N), A && ($ = f$($)), J && +$ == 0 && O !== "+" && (J = !1), Z = (J ? O === "(" ? O : s : O === "-" || O === "(" ? "" : O) + Z, W = (w === "s" && !isNaN($) && ws !== void 0 ? Z2[8 + ws / 3] : "") + W + (J && O === "(" ? ")" : ""), K) {
          for (V = -1, H = $.length; ++V < H; )
            if (Q = $.charCodeAt(V), 48 > Q || Q > 57) {
              W = (Q === 46 ? l + $.slice(V + 1) : $.slice(V)) + W, $ = $.slice(0, V);
              break;
            }
        }
      }
      C && !T && ($ = e($, 1 / 0));
      var ut = Z.length + $.length + W.length, lt = ut < E ? new Array(E - ut + 1).join(S) : "";
      switch (C && T && ($ = e(lt + $, lt.length ? E - W.length : 1 / 0), lt = ""), x) {
        case "<":
          $ = Z + $ + W + lt;
          break;
        case "=":
          $ = Z + lt + $ + W;
          break;
        case "^":
          $ = lt.slice(0, ut = lt.length >> 1) + Z + $ + W + lt.slice(ut);
          break;
        default:
          $ = lt + Z + $ + W;
          break;
      }
      return o($);
    }
    return I.toString = function() {
      return p + "";
    }, I;
  }
  function m(p, g) {
    var S = Math.max(-8, Math.min(8, Math.floor(Uu(g) / 3))) * 3, x = Math.pow(10, -S), O = y((p = zo(p), p.type = "f", p), { suffix: Z2[8 + S / 3] });
    return function(_) {
      return O(x * _);
    };
  }
  return {
    format: y,
    formatPrefix: m
  };
}
var Jf, w1, ZN;
d$({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function d$(t) {
  return Jf = h$(t), w1 = Jf.format, ZN = Jf.formatPrefix, Jf;
}
function v$(t) {
  return Math.max(0, -Uu(Math.abs(t)));
}
function y$(t, e) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Uu(e) / 3))) * 3 - Uu(Math.abs(t)));
}
function p$(t, e) {
  return t = Math.abs(t), e = Math.abs(e) - t, Math.max(0, Uu(e) - Uu(t)) + 1;
}
const $g = /* @__PURE__ */ new Date(), Ug = /* @__PURE__ */ new Date();
function we(t, e, r, a) {
  function l(o) {
    return t(o = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+o)), o;
  }
  return l.floor = (o) => (t(o = /* @__PURE__ */ new Date(+o)), o), l.ceil = (o) => (t(o = new Date(o - 1)), e(o, 1), t(o), o), l.round = (o) => {
    const f = l(o), s = l.ceil(o);
    return o - f < s - o ? f : s;
  }, l.offset = (o, f) => (e(o = /* @__PURE__ */ new Date(+o), f == null ? 1 : Math.floor(f)), o), l.range = (o, f, s) => {
    const d = [];
    if (o = l.ceil(o), s = s == null ? 1 : Math.floor(s), !(o < f) || !(s > 0)) return d;
    let y;
    do
      d.push(y = /* @__PURE__ */ new Date(+o)), e(o, s), t(o);
    while (y < o && o < f);
    return d;
  }, l.filter = (o) => we((f) => {
    if (f >= f) for (; t(f), !o(f); ) f.setTime(f - 1);
  }, (f, s) => {
    if (f >= f)
      if (s < 0) for (; ++s <= 0; )
        for (; e(f, -1), !o(f); )
          ;
      else for (; --s >= 0; )
        for (; e(f, 1), !o(f); )
          ;
  }), r && (l.count = (o, f) => ($g.setTime(+o), Ug.setTime(+f), t($g), t(Ug), Math.floor(r($g, Ug))), l.every = (o) => (o = Math.floor(o), !isFinite(o) || !(o > 0) ? null : o > 1 ? l.filter(a ? (f) => a(f) % o === 0 : (f) => l.count(0, f) % o === 0) : l)), l;
}
const Ts = we(() => {
}, (t, e) => {
  t.setTime(+t + e);
}, (t, e) => e - t);
Ts.every = (t) => (t = Math.floor(t), !isFinite(t) || !(t > 0) ? null : t > 1 ? we((e) => {
  e.setTime(Math.floor(e / t) * t);
}, (e, r) => {
  e.setTime(+e + r * t);
}, (e, r) => (r - e) / t) : Ts);
Ts.range;
const Br = 1e3, Bn = Br * 60, $r = Bn * 60, Gr = $r * 24, T1 = Gr * 7, Q2 = Gr * 30, Lg = Gr * 365, vi = we((t) => {
  t.setTime(t - t.getMilliseconds());
}, (t, e) => {
  t.setTime(+t + e * Br);
}, (t, e) => (e - t) / Br, (t) => t.getUTCSeconds());
vi.range;
const E1 = we((t) => {
  t.setTime(t - t.getMilliseconds() - t.getSeconds() * Br);
}, (t, e) => {
  t.setTime(+t + e * Bn);
}, (t, e) => (e - t) / Bn, (t) => t.getMinutes());
E1.range;
const M1 = we((t) => {
  t.setUTCSeconds(0, 0);
}, (t, e) => {
  t.setTime(+t + e * Bn);
}, (t, e) => (e - t) / Bn, (t) => t.getUTCMinutes());
M1.range;
const C1 = we((t) => {
  t.setTime(t - t.getMilliseconds() - t.getSeconds() * Br - t.getMinutes() * Bn);
}, (t, e) => {
  t.setTime(+t + e * $r);
}, (t, e) => (e - t) / $r, (t) => t.getHours());
C1.range;
const j1 = we((t) => {
  t.setUTCMinutes(0, 0, 0);
}, (t, e) => {
  t.setTime(+t + e * $r);
}, (t, e) => (e - t) / $r, (t) => t.getUTCHours());
j1.range;
const vc = we(
  (t) => t.setHours(0, 0, 0, 0),
  (t, e) => t.setDate(t.getDate() + e),
  (t, e) => (e - t - (e.getTimezoneOffset() - t.getTimezoneOffset()) * Bn) / Gr,
  (t) => t.getDate() - 1
);
vc.range;
const _h = we((t) => {
  t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCDate(t.getUTCDate() + e);
}, (t, e) => (e - t) / Gr, (t) => t.getUTCDate() - 1);
_h.range;
const QN = we((t) => {
  t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCDate(t.getUTCDate() + e);
}, (t, e) => (e - t) / Gr, (t) => Math.floor(t / Gr));
QN.range;
function Ei(t) {
  return we((e) => {
    e.setDate(e.getDate() - (e.getDay() + 7 - t) % 7), e.setHours(0, 0, 0, 0);
  }, (e, r) => {
    e.setDate(e.getDate() + r * 7);
  }, (e, r) => (r - e - (r.getTimezoneOffset() - e.getTimezoneOffset()) * Bn) / T1);
}
const Sh = Ei(0), Es = Ei(1), m$ = Ei(2), g$ = Ei(3), Lu = Ei(4), b$ = Ei(5), _$ = Ei(6);
Sh.range;
Es.range;
m$.range;
g$.range;
Lu.range;
b$.range;
_$.range;
function Mi(t) {
  return we((e) => {
    e.setUTCDate(e.getUTCDate() - (e.getUTCDay() + 7 - t) % 7), e.setUTCHours(0, 0, 0, 0);
  }, (e, r) => {
    e.setUTCDate(e.getUTCDate() + r * 7);
  }, (e, r) => (r - e) / T1);
}
const Oh = Mi(0), Ms = Mi(1), S$ = Mi(2), O$ = Mi(3), Iu = Mi(4), x$ = Mi(5), A$ = Mi(6);
Oh.range;
Ms.range;
S$.range;
O$.range;
Iu.range;
x$.range;
A$.range;
const N1 = we((t) => {
  t.setDate(1), t.setHours(0, 0, 0, 0);
}, (t, e) => {
  t.setMonth(t.getMonth() + e);
}, (t, e) => e.getMonth() - t.getMonth() + (e.getFullYear() - t.getFullYear()) * 12, (t) => t.getMonth());
N1.range;
const D1 = we((t) => {
  t.setUTCDate(1), t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCMonth(t.getUTCMonth() + e);
}, (t, e) => e.getUTCMonth() - t.getUTCMonth() + (e.getUTCFullYear() - t.getUTCFullYear()) * 12, (t) => t.getUTCMonth());
D1.range;
const kr = we((t) => {
  t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, e) => {
  t.setFullYear(t.getFullYear() + e);
}, (t, e) => e.getFullYear() - t.getFullYear(), (t) => t.getFullYear());
kr.every = (t) => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : we((e) => {
  e.setFullYear(Math.floor(e.getFullYear() / t) * t), e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, r) => {
  e.setFullYear(e.getFullYear() + r * t);
});
kr.range;
const Yr = we((t) => {
  t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, e) => {
  t.setUTCFullYear(t.getUTCFullYear() + e);
}, (t, e) => e.getUTCFullYear() - t.getUTCFullYear(), (t) => t.getUTCFullYear());
Yr.every = (t) => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : we((e) => {
  e.setUTCFullYear(Math.floor(e.getUTCFullYear() / t) * t), e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, r) => {
  e.setUTCFullYear(e.getUTCFullYear() + r * t);
});
Yr.range;
function FN(t, e, r, a, l, o) {
  const f = [
    [vi, 1, Br],
    [vi, 5, 5 * Br],
    [vi, 15, 15 * Br],
    [vi, 30, 30 * Br],
    [o, 1, Bn],
    [o, 5, 5 * Bn],
    [o, 15, 15 * Bn],
    [o, 30, 30 * Bn],
    [l, 1, $r],
    [l, 3, 3 * $r],
    [l, 6, 6 * $r],
    [l, 12, 12 * $r],
    [a, 1, Gr],
    [a, 2, 2 * Gr],
    [r, 1, T1],
    [e, 1, Q2],
    [e, 3, 3 * Q2],
    [t, 1, Lg]
  ];
  function s(y, m, p) {
    const g = m < y;
    g && ([y, m] = [m, y]);
    const S = p && typeof p.range == "function" ? p : d(y, m, p), x = S ? S.range(y, +m + 1) : [];
    return g ? x.reverse() : x;
  }
  function d(y, m, p) {
    const g = Math.abs(m - y) / p, S = b1(([, , _]) => _).right(f, g);
    if (S === f.length) return t.every(Q0(y / Lg, m / Lg, p));
    if (S === 0) return Ts.every(Math.max(Q0(y, m, p), 1));
    const [x, O] = f[g / f[S - 1][2] < f[S][2] / g ? S - 1 : S];
    return x.every(O);
  }
  return [s, d];
}
const [w$, T$] = FN(Yr, D1, Oh, QN, j1, M1), [E$, M$] = FN(kr, N1, Sh, vc, C1, E1);
function Ig(t) {
  if (0 <= t.y && t.y < 100) {
    var e = new Date(-1, t.m, t.d, t.H, t.M, t.S, t.L);
    return e.setFullYear(t.y), e;
  }
  return new Date(t.y, t.m, t.d, t.H, t.M, t.S, t.L);
}
function Hg(t) {
  if (0 <= t.y && t.y < 100) {
    var e = new Date(Date.UTC(-1, t.m, t.d, t.H, t.M, t.S, t.L));
    return e.setUTCFullYear(t.y), e;
  }
  return new Date(Date.UTC(t.y, t.m, t.d, t.H, t.M, t.S, t.L));
}
function co(t, e, r) {
  return { y: t, m: e, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function C$(t) {
  var e = t.dateTime, r = t.date, a = t.time, l = t.periods, o = t.days, f = t.shortDays, s = t.months, d = t.shortMonths, y = fo(l), m = so(l), p = fo(o), g = so(o), S = fo(f), x = so(f), O = fo(s), _ = so(s), T = fo(d), E = so(d), C = {
    a: Q,
    A: J,
    b: ut,
    B: lt,
    c: null,
    d: nM,
    e: nM,
    f: W$,
    g: oU,
    G: fU,
    H: Z$,
    I: Q$,
    j: F$,
    L: WN,
    m: J$,
    M: tU,
    p: gt,
    q: st,
    Q: iM,
    s: uM,
    S: eU,
    u: nU,
    U: rU,
    V: aU,
    w: iU,
    W: uU,
    x: null,
    X: null,
    y: lU,
    Y: cU,
    Z: sU,
    "%": aM
  }, N = {
    a: _t,
    A: P,
    b: rt,
    B: dt,
    c: null,
    d: rM,
    e: rM,
    f: yU,
    g: wU,
    G: EU,
    H: hU,
    I: dU,
    j: vU,
    L: tD,
    m: pU,
    M: mU,
    p: mt,
    q: xt,
    Q: iM,
    s: uM,
    S: gU,
    u: bU,
    U: _U,
    V: SU,
    w: OU,
    W: xU,
    x: null,
    X: null,
    y: AU,
    Y: TU,
    Z: MU,
    "%": aM
  }, A = {
    a: K,
    A: I,
    b: $,
    B: Z,
    c: W,
    d: tM,
    e: tM,
    f: Y$,
    g: J2,
    G: W2,
    H: eM,
    I: eM,
    j: I$,
    L: k$,
    m: L$,
    M: H$,
    p: z,
    q: U$,
    Q: V$,
    s: K$,
    S: G$,
    u: P$,
    U: q$,
    V: z$,
    w: R$,
    W: B$,
    x: V,
    X: H,
    y: J2,
    Y: W2,
    Z: $$,
    "%": X$
  };
  C.x = w(r, C), C.X = w(a, C), C.c = w(e, C), N.x = w(r, N), N.X = w(a, N), N.c = w(e, N);
  function w(at, ht) {
    return function(it) {
      var F = [], Ut = -1, Ct = 0, ne = at.length, kt, Lt, zt;
      for (it instanceof Date || (it = /* @__PURE__ */ new Date(+it)); ++Ut < ne; )
        at.charCodeAt(Ut) === 37 && (F.push(at.slice(Ct, Ut)), (Lt = F2[kt = at.charAt(++Ut)]) != null ? kt = at.charAt(++Ut) : Lt = kt === "e" ? " " : "0", (zt = ht[kt]) && (kt = zt(it, Lt)), F.push(kt), Ct = Ut + 1);
      return F.push(at.slice(Ct, Ut)), F.join("");
    };
  }
  function j(at, ht) {
    return function(it) {
      var F = co(1900, void 0, 1), Ut = D(F, at, it += "", 0), Ct, ne;
      if (Ut != it.length) return null;
      if ("Q" in F) return new Date(F.Q);
      if ("s" in F) return new Date(F.s * 1e3 + ("L" in F ? F.L : 0));
      if (ht && !("Z" in F) && (F.Z = 0), "p" in F && (F.H = F.H % 12 + F.p * 12), F.m === void 0 && (F.m = "q" in F ? F.q : 0), "V" in F) {
        if (F.V < 1 || F.V > 53) return null;
        "w" in F || (F.w = 1), "Z" in F ? (Ct = Hg(co(F.y, 0, 1)), ne = Ct.getUTCDay(), Ct = ne > 4 || ne === 0 ? Ms.ceil(Ct) : Ms(Ct), Ct = _h.offset(Ct, (F.V - 1) * 7), F.y = Ct.getUTCFullYear(), F.m = Ct.getUTCMonth(), F.d = Ct.getUTCDate() + (F.w + 6) % 7) : (Ct = Ig(co(F.y, 0, 1)), ne = Ct.getDay(), Ct = ne > 4 || ne === 0 ? Es.ceil(Ct) : Es(Ct), Ct = vc.offset(Ct, (F.V - 1) * 7), F.y = Ct.getFullYear(), F.m = Ct.getMonth(), F.d = Ct.getDate() + (F.w + 6) % 7);
      } else ("W" in F || "U" in F) && ("w" in F || (F.w = "u" in F ? F.u % 7 : "W" in F ? 1 : 0), ne = "Z" in F ? Hg(co(F.y, 0, 1)).getUTCDay() : Ig(co(F.y, 0, 1)).getDay(), F.m = 0, F.d = "W" in F ? (F.w + 6) % 7 + F.W * 7 - (ne + 5) % 7 : F.w + F.U * 7 - (ne + 6) % 7);
      return "Z" in F ? (F.H += F.Z / 100 | 0, F.M += F.Z % 100, Hg(F)) : Ig(F);
    };
  }
  function D(at, ht, it, F) {
    for (var Ut = 0, Ct = ht.length, ne = it.length, kt, Lt; Ut < Ct; ) {
      if (F >= ne) return -1;
      if (kt = ht.charCodeAt(Ut++), kt === 37) {
        if (kt = ht.charAt(Ut++), Lt = A[kt in F2 ? ht.charAt(Ut++) : kt], !Lt || (F = Lt(at, it, F)) < 0) return -1;
      } else if (kt != it.charCodeAt(F++))
        return -1;
    }
    return F;
  }
  function z(at, ht, it) {
    var F = y.exec(ht.slice(it));
    return F ? (at.p = m.get(F[0].toLowerCase()), it + F[0].length) : -1;
  }
  function K(at, ht, it) {
    var F = S.exec(ht.slice(it));
    return F ? (at.w = x.get(F[0].toLowerCase()), it + F[0].length) : -1;
  }
  function I(at, ht, it) {
    var F = p.exec(ht.slice(it));
    return F ? (at.w = g.get(F[0].toLowerCase()), it + F[0].length) : -1;
  }
  function $(at, ht, it) {
    var F = T.exec(ht.slice(it));
    return F ? (at.m = E.get(F[0].toLowerCase()), it + F[0].length) : -1;
  }
  function Z(at, ht, it) {
    var F = O.exec(ht.slice(it));
    return F ? (at.m = _.get(F[0].toLowerCase()), it + F[0].length) : -1;
  }
  function W(at, ht, it) {
    return D(at, e, ht, it);
  }
  function V(at, ht, it) {
    return D(at, r, ht, it);
  }
  function H(at, ht, it) {
    return D(at, a, ht, it);
  }
  function Q(at) {
    return f[at.getDay()];
  }
  function J(at) {
    return o[at.getDay()];
  }
  function ut(at) {
    return d[at.getMonth()];
  }
  function lt(at) {
    return s[at.getMonth()];
  }
  function gt(at) {
    return l[+(at.getHours() >= 12)];
  }
  function st(at) {
    return 1 + ~~(at.getMonth() / 3);
  }
  function _t(at) {
    return f[at.getUTCDay()];
  }
  function P(at) {
    return o[at.getUTCDay()];
  }
  function rt(at) {
    return d[at.getUTCMonth()];
  }
  function dt(at) {
    return s[at.getUTCMonth()];
  }
  function mt(at) {
    return l[+(at.getUTCHours() >= 12)];
  }
  function xt(at) {
    return 1 + ~~(at.getUTCMonth() / 3);
  }
  return {
    format: function(at) {
      var ht = w(at += "", C);
      return ht.toString = function() {
        return at;
      }, ht;
    },
    parse: function(at) {
      var ht = j(at += "", !1);
      return ht.toString = function() {
        return at;
      }, ht;
    },
    utcFormat: function(at) {
      var ht = w(at += "", N);
      return ht.toString = function() {
        return at;
      }, ht;
    },
    utcParse: function(at) {
      var ht = j(at += "", !0);
      return ht.toString = function() {
        return at;
      }, ht;
    }
  };
}
var F2 = { "-": "", _: " ", 0: "0" }, De = /^\s*\d+/, j$ = /^%/, N$ = /[\\^$*+?|[\]().{}]/g;
function Ht(t, e, r) {
  var a = t < 0 ? "-" : "", l = (a ? -t : t) + "", o = l.length;
  return a + (o < r ? new Array(r - o + 1).join(e) + l : l);
}
function D$(t) {
  return t.replace(N$, "\\$&");
}
function fo(t) {
  return new RegExp("^(?:" + t.map(D$).join("|") + ")", "i");
}
function so(t) {
  return new Map(t.map((e, r) => [e.toLowerCase(), r]));
}
function R$(t, e, r) {
  var a = De.exec(e.slice(r, r + 1));
  return a ? (t.w = +a[0], r + a[0].length) : -1;
}
function P$(t, e, r) {
  var a = De.exec(e.slice(r, r + 1));
  return a ? (t.u = +a[0], r + a[0].length) : -1;
}
function q$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.U = +a[0], r + a[0].length) : -1;
}
function z$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.V = +a[0], r + a[0].length) : -1;
}
function B$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.W = +a[0], r + a[0].length) : -1;
}
function W2(t, e, r) {
  var a = De.exec(e.slice(r, r + 4));
  return a ? (t.y = +a[0], r + a[0].length) : -1;
}
function J2(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.y = +a[0] + (+a[0] > 68 ? 1900 : 2e3), r + a[0].length) : -1;
}
function $$(t, e, r) {
  var a = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(e.slice(r, r + 6));
  return a ? (t.Z = a[1] ? 0 : -(a[2] + (a[3] || "00")), r + a[0].length) : -1;
}
function U$(t, e, r) {
  var a = De.exec(e.slice(r, r + 1));
  return a ? (t.q = a[0] * 3 - 3, r + a[0].length) : -1;
}
function L$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.m = a[0] - 1, r + a[0].length) : -1;
}
function tM(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.d = +a[0], r + a[0].length) : -1;
}
function I$(t, e, r) {
  var a = De.exec(e.slice(r, r + 3));
  return a ? (t.m = 0, t.d = +a[0], r + a[0].length) : -1;
}
function eM(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.H = +a[0], r + a[0].length) : -1;
}
function H$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.M = +a[0], r + a[0].length) : -1;
}
function G$(t, e, r) {
  var a = De.exec(e.slice(r, r + 2));
  return a ? (t.S = +a[0], r + a[0].length) : -1;
}
function k$(t, e, r) {
  var a = De.exec(e.slice(r, r + 3));
  return a ? (t.L = +a[0], r + a[0].length) : -1;
}
function Y$(t, e, r) {
  var a = De.exec(e.slice(r, r + 6));
  return a ? (t.L = Math.floor(a[0] / 1e3), r + a[0].length) : -1;
}
function X$(t, e, r) {
  var a = j$.exec(e.slice(r, r + 1));
  return a ? r + a[0].length : -1;
}
function V$(t, e, r) {
  var a = De.exec(e.slice(r));
  return a ? (t.Q = +a[0], r + a[0].length) : -1;
}
function K$(t, e, r) {
  var a = De.exec(e.slice(r));
  return a ? (t.s = +a[0], r + a[0].length) : -1;
}
function nM(t, e) {
  return Ht(t.getDate(), e, 2);
}
function Z$(t, e) {
  return Ht(t.getHours(), e, 2);
}
function Q$(t, e) {
  return Ht(t.getHours() % 12 || 12, e, 2);
}
function F$(t, e) {
  return Ht(1 + vc.count(kr(t), t), e, 3);
}
function WN(t, e) {
  return Ht(t.getMilliseconds(), e, 3);
}
function W$(t, e) {
  return WN(t, e) + "000";
}
function J$(t, e) {
  return Ht(t.getMonth() + 1, e, 2);
}
function tU(t, e) {
  return Ht(t.getMinutes(), e, 2);
}
function eU(t, e) {
  return Ht(t.getSeconds(), e, 2);
}
function nU(t) {
  var e = t.getDay();
  return e === 0 ? 7 : e;
}
function rU(t, e) {
  return Ht(Sh.count(kr(t) - 1, t), e, 2);
}
function JN(t) {
  var e = t.getDay();
  return e >= 4 || e === 0 ? Lu(t) : Lu.ceil(t);
}
function aU(t, e) {
  return t = JN(t), Ht(Lu.count(kr(t), t) + (kr(t).getDay() === 4), e, 2);
}
function iU(t) {
  return t.getDay();
}
function uU(t, e) {
  return Ht(Es.count(kr(t) - 1, t), e, 2);
}
function lU(t, e) {
  return Ht(t.getFullYear() % 100, e, 2);
}
function oU(t, e) {
  return t = JN(t), Ht(t.getFullYear() % 100, e, 2);
}
function cU(t, e) {
  return Ht(t.getFullYear() % 1e4, e, 4);
}
function fU(t, e) {
  var r = t.getDay();
  return t = r >= 4 || r === 0 ? Lu(t) : Lu.ceil(t), Ht(t.getFullYear() % 1e4, e, 4);
}
function sU(t) {
  var e = t.getTimezoneOffset();
  return (e > 0 ? "-" : (e *= -1, "+")) + Ht(e / 60 | 0, "0", 2) + Ht(e % 60, "0", 2);
}
function rM(t, e) {
  return Ht(t.getUTCDate(), e, 2);
}
function hU(t, e) {
  return Ht(t.getUTCHours(), e, 2);
}
function dU(t, e) {
  return Ht(t.getUTCHours() % 12 || 12, e, 2);
}
function vU(t, e) {
  return Ht(1 + _h.count(Yr(t), t), e, 3);
}
function tD(t, e) {
  return Ht(t.getUTCMilliseconds(), e, 3);
}
function yU(t, e) {
  return tD(t, e) + "000";
}
function pU(t, e) {
  return Ht(t.getUTCMonth() + 1, e, 2);
}
function mU(t, e) {
  return Ht(t.getUTCMinutes(), e, 2);
}
function gU(t, e) {
  return Ht(t.getUTCSeconds(), e, 2);
}
function bU(t) {
  var e = t.getUTCDay();
  return e === 0 ? 7 : e;
}
function _U(t, e) {
  return Ht(Oh.count(Yr(t) - 1, t), e, 2);
}
function eD(t) {
  var e = t.getUTCDay();
  return e >= 4 || e === 0 ? Iu(t) : Iu.ceil(t);
}
function SU(t, e) {
  return t = eD(t), Ht(Iu.count(Yr(t), t) + (Yr(t).getUTCDay() === 4), e, 2);
}
function OU(t) {
  return t.getUTCDay();
}
function xU(t, e) {
  return Ht(Ms.count(Yr(t) - 1, t), e, 2);
}
function AU(t, e) {
  return Ht(t.getUTCFullYear() % 100, e, 2);
}
function wU(t, e) {
  return t = eD(t), Ht(t.getUTCFullYear() % 100, e, 2);
}
function TU(t, e) {
  return Ht(t.getUTCFullYear() % 1e4, e, 4);
}
function EU(t, e) {
  var r = t.getUTCDay();
  return t = r >= 4 || r === 0 ? Iu(t) : Iu.ceil(t), Ht(t.getUTCFullYear() % 1e4, e, 4);
}
function MU() {
  return "+0000";
}
function aM() {
  return "%";
}
function iM(t) {
  return +t;
}
function uM(t) {
  return Math.floor(+t / 1e3);
}
var Su, nD, R1, rD;
CU({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function CU(t) {
  return Su = C$(t), nD = Su.format, Su.parse, R1 = Su.utcFormat, rD = Su.utcParse, Su;
}
var aD = "%Y-%m-%dT%H:%M:%S.%LZ";
function jU(t) {
  return t.toISOString();
}
Date.prototype.toISOString || R1(aD);
function NU(t) {
  var e = new Date(t);
  return isNaN(e) ? null : e;
}
+/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") || rD(aD);
function Ln(t, e) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(t);
      break;
    default:
      this.range(e).domain(t);
      break;
  }
  return this;
}
function Zr(t, e) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
    default: {
      this.domain(t), typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
  }
  return this;
}
const tb = Symbol("implicit");
function P1() {
  var t = new M2(), e = [], r = [], a = tb;
  function l(o) {
    let f = t.get(o);
    if (f === void 0) {
      if (a !== tb) return a;
      t.set(o, f = e.push(o) - 1);
    }
    return r[f % r.length];
  }
  return l.domain = function(o) {
    if (!arguments.length) return e.slice();
    e = [], t = new M2();
    for (const f of o)
      t.has(f) || t.set(f, e.push(f) - 1);
    return l;
  }, l.range = function(o) {
    return arguments.length ? (r = Array.from(o), l) : r.slice();
  }, l.unknown = function(o) {
    return arguments.length ? (a = o, l) : a;
  }, l.copy = function() {
    return P1(e, r).unknown(a);
  }, Ln.apply(l, arguments), l;
}
function Bo() {
  var t = P1().unknown(void 0), e = t.domain, r = t.range, a = 0, l = 1, o, f, s = !1, d = 0, y = 0, m = 0.5;
  delete t.unknown;
  function p() {
    var g = e().length, S = l < a, x = S ? l : a, O = S ? a : l;
    o = (O - x) / Math.max(1, g - d + y * 2), s && (o = Math.floor(o)), x += (O - x - o * (g - d)) * m, f = o * (1 - d), s && (x = Math.round(x), f = Math.round(f));
    var _ = M8(g).map(function(T) {
      return x + o * T;
    });
    return r(S ? _.reverse() : _);
  }
  return t.domain = function(g) {
    return arguments.length ? (e(g), p()) : e();
  }, t.range = function(g) {
    return arguments.length ? ([a, l] = g, a = +a, l = +l, p()) : [a, l];
  }, t.rangeRound = function(g) {
    return [a, l] = g, a = +a, l = +l, s = !0, p();
  }, t.bandwidth = function() {
    return f;
  }, t.step = function() {
    return o;
  }, t.round = function(g) {
    return arguments.length ? (s = !!g, p()) : s;
  }, t.padding = function(g) {
    return arguments.length ? (d = Math.min(1, y = +g), p()) : d;
  }, t.paddingInner = function(g) {
    return arguments.length ? (d = Math.min(1, g), p()) : d;
  }, t.paddingOuter = function(g) {
    return arguments.length ? (y = +g, p()) : y;
  }, t.align = function(g) {
    return arguments.length ? (m = Math.max(0, Math.min(1, g)), p()) : m;
  }, t.copy = function() {
    return Bo(e(), [a, l]).round(s).paddingInner(d).paddingOuter(y).align(m);
  }, Ln.apply(p(), arguments);
}
function iD(t) {
  var e = t.copy;
  return t.padding = t.paddingOuter, delete t.paddingInner, delete t.paddingOuter, t.copy = function() {
    return iD(e());
  }, t;
}
function Oo() {
  return iD(Bo.apply(null, arguments).paddingInner(1));
}
function DU(t) {
  return function() {
    return t;
  };
}
function Cs(t) {
  return +t;
}
var lM = [0, 1];
function Je(t) {
  return t;
}
function eb(t, e) {
  return (e -= t = +t) ? function(r) {
    return (r - t) / e;
  } : DU(isNaN(e) ? NaN : 0.5);
}
function RU(t, e) {
  var r;
  return t > e && (r = t, t = e, e = r), function(a) {
    return Math.max(t, Math.min(e, a));
  };
}
function PU(t, e, r) {
  var a = t[0], l = t[1], o = e[0], f = e[1];
  return l < a ? (a = eb(l, a), o = r(f, o)) : (a = eb(a, l), o = r(o, f)), function(s) {
    return o(a(s));
  };
}
function qU(t, e, r) {
  var a = Math.min(t.length, e.length) - 1, l = new Array(a), o = new Array(a), f = -1;
  for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++f < a; )
    l[f] = eb(t[f], t[f + 1]), o[f] = r(e[f], e[f + 1]);
  return function(s) {
    var d = hc(t, s, 1, a) - 1;
    return o[d](l[d](s));
  };
}
function yc(t, e) {
  return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown());
}
function xh() {
  var t = lM, e = lM, r = ol, a, l, o, f = Je, s, d, y;
  function m() {
    var g = Math.min(t.length, e.length);
    return f !== Je && (f = RU(t[0], t[g - 1])), s = g > 2 ? qU : PU, d = y = null, p;
  }
  function p(g) {
    return g == null || isNaN(g = +g) ? o : (d || (d = s(t.map(a), e, r)))(a(f(g)));
  }
  return p.invert = function(g) {
    return f(l((y || (y = s(e, t.map(a), xs)))(g)));
  }, p.domain = function(g) {
    return arguments.length ? (t = Array.from(g, Cs), m()) : t.slice();
  }, p.range = function(g) {
    return arguments.length ? (e = Array.from(g), m()) : e.slice();
  }, p.rangeRound = function(g) {
    return e = Array.from(g), r = x1, m();
  }, p.clamp = function(g) {
    return arguments.length ? (f = g ? !0 : Je, m()) : f !== Je;
  }, p.interpolate = function(g) {
    return arguments.length ? (r = g, m()) : r;
  }, p.unknown = function(g) {
    return arguments.length ? (o = g, p) : o;
  }, function(g, S) {
    return a = g, l = S, m();
  };
}
function q1() {
  return xh()(Je, Je);
}
function uD(t, e, r, a) {
  var l = Q0(t, e, r), o;
  switch (a = zo(a ?? ",f"), a.type) {
    case "s": {
      var f = Math.max(Math.abs(t), Math.abs(e));
      return a.precision == null && !isNaN(o = y$(l, f)) && (a.precision = o), ZN(a, f);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      a.precision == null && !isNaN(o = p$(l, Math.max(Math.abs(t), Math.abs(e)))) && (a.precision = o - (a.type === "e"));
      break;
    }
    case "f":
    case "%": {
      a.precision == null && !isNaN(o = v$(l)) && (a.precision = o - (a.type === "%") * 2);
      break;
    }
  }
  return w1(a);
}
function za(t) {
  var e = t.domain;
  return t.ticks = function(r) {
    var a = e();
    return K0(a[0], a[a.length - 1], r ?? 10);
  }, t.tickFormat = function(r, a) {
    var l = e();
    return uD(l[0], l[l.length - 1], r ?? 10, a);
  }, t.nice = function(r) {
    r == null && (r = 10);
    var a = e(), l = 0, o = a.length - 1, f = a[l], s = a[o], d, y, m = 10;
    for (s < f && (y = f, f = s, s = y, y = l, l = o, o = y); m-- > 0; ) {
      if (y = Z0(f, s, r), y === d)
        return a[l] = f, a[o] = s, e(a);
      if (y > 0)
        f = Math.floor(f / y) * y, s = Math.ceil(s / y) * y;
      else if (y < 0)
        f = Math.ceil(f * y) / y, s = Math.floor(s * y) / y;
      else
        break;
      d = y;
    }
    return t;
  }, t;
}
function js() {
  var t = q1();
  return t.copy = function() {
    return yc(t, js());
  }, Ln.apply(t, arguments), za(t);
}
function lD(t) {
  var e;
  function r(a) {
    return a == null || isNaN(a = +a) ? e : a;
  }
  return r.invert = r, r.domain = r.range = function(a) {
    return arguments.length ? (t = Array.from(a, Cs), r) : t.slice();
  }, r.unknown = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r.copy = function() {
    return lD(t).unknown(e);
  }, t = arguments.length ? Array.from(t, Cs) : [0, 1], za(r);
}
function oD(t, e) {
  t = t.slice();
  var r = 0, a = t.length - 1, l = t[r], o = t[a], f;
  return o < l && (f = r, r = a, a = f, f = l, l = o, o = f), t[r] = e.floor(l), t[a] = e.ceil(o), t;
}
function oM(t) {
  return Math.log(t);
}
function cM(t) {
  return Math.exp(t);
}
function zU(t) {
  return -Math.log(-t);
}
function BU(t) {
  return -Math.exp(-t);
}
function $U(t) {
  return isFinite(t) ? +("1e" + t) : t < 0 ? 0 : t;
}
function UU(t) {
  return t === 10 ? $U : t === Math.E ? Math.exp : (e) => Math.pow(t, e);
}
function LU(t) {
  return t === Math.E ? Math.log : t === 10 && Math.log10 || t === 2 && Math.log2 || (t = Math.log(t), (e) => Math.log(e) / t);
}
function fM(t) {
  return (e, r) => -t(-e, r);
}
function z1(t) {
  const e = t(oM, cM), r = e.domain;
  let a = 10, l, o;
  function f() {
    return l = LU(a), o = UU(a), r()[0] < 0 ? (l = fM(l), o = fM(o), t(zU, BU)) : t(oM, cM), e;
  }
  return e.base = function(s) {
    return arguments.length ? (a = +s, f()) : a;
  }, e.domain = function(s) {
    return arguments.length ? (r(s), f()) : r();
  }, e.ticks = (s) => {
    const d = r();
    let y = d[0], m = d[d.length - 1];
    const p = m < y;
    p && ([y, m] = [m, y]);
    let g = l(y), S = l(m), x, O;
    const _ = s == null ? 10 : +s;
    let T = [];
    if (!(a % 1) && S - g < _) {
      if (g = Math.floor(g), S = Math.ceil(S), y > 0) {
        for (; g <= S; ++g)
          for (x = 1; x < a; ++x)
            if (O = g < 0 ? x / o(-g) : x * o(g), !(O < y)) {
              if (O > m) break;
              T.push(O);
            }
      } else for (; g <= S; ++g)
        for (x = a - 1; x >= 1; --x)
          if (O = g > 0 ? x / o(-g) : x * o(g), !(O < y)) {
            if (O > m) break;
            T.push(O);
          }
      T.length * 2 < _ && (T = K0(y, m, _));
    } else
      T = K0(g, S, Math.min(S - g, _)).map(o);
    return p ? T.reverse() : T;
  }, e.tickFormat = (s, d) => {
    if (s == null && (s = 10), d == null && (d = a === 10 ? "s" : ","), typeof d != "function" && (!(a % 1) && (d = zo(d)).precision == null && (d.trim = !0), d = w1(d)), s === 1 / 0) return d;
    const y = Math.max(1, a * s / e.ticks().length);
    return (m) => {
      let p = m / o(Math.round(l(m)));
      return p * a < a - 0.5 && (p *= a), p <= y ? d(m) : "";
    };
  }, e.nice = () => r(oD(r(), {
    floor: (s) => o(Math.floor(l(s))),
    ceil: (s) => o(Math.ceil(l(s)))
  })), e;
}
function cD() {
  const t = z1(xh()).domain([1, 10]);
  return t.copy = () => yc(t, cD()).base(t.base()), Ln.apply(t, arguments), t;
}
function sM(t) {
  return function(e) {
    return Math.sign(e) * Math.log1p(Math.abs(e / t));
  };
}
function hM(t) {
  return function(e) {
    return Math.sign(e) * Math.expm1(Math.abs(e)) * t;
  };
}
function B1(t) {
  var e = 1, r = t(sM(e), hM(e));
  return r.constant = function(a) {
    return arguments.length ? t(sM(e = +a), hM(e)) : e;
  }, za(r);
}
function fD() {
  var t = B1(xh());
  return t.copy = function() {
    return yc(t, fD()).constant(t.constant());
  }, Ln.apply(t, arguments);
}
function dM(t) {
  return function(e) {
    return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
  };
}
function IU(t) {
  return t < 0 ? -Math.sqrt(-t) : Math.sqrt(t);
}
function HU(t) {
  return t < 0 ? -t * t : t * t;
}
function $1(t) {
  var e = t(Je, Je), r = 1;
  function a() {
    return r === 1 ? t(Je, Je) : r === 0.5 ? t(IU, HU) : t(dM(r), dM(1 / r));
  }
  return e.exponent = function(l) {
    return arguments.length ? (r = +l, a()) : r;
  }, za(e);
}
function U1() {
  var t = $1(xh());
  return t.copy = function() {
    return yc(t, U1()).exponent(t.exponent());
  }, Ln.apply(t, arguments), t;
}
function GU() {
  return U1.apply(null, arguments).exponent(0.5);
}
function vM(t) {
  return Math.sign(t) * t * t;
}
function kU(t) {
  return Math.sign(t) * Math.sqrt(Math.abs(t));
}
function sD() {
  var t = q1(), e = [0, 1], r = !1, a;
  function l(o) {
    var f = kU(t(o));
    return isNaN(f) ? a : r ? Math.round(f) : f;
  }
  return l.invert = function(o) {
    return t.invert(vM(o));
  }, l.domain = function(o) {
    return arguments.length ? (t.domain(o), l) : t.domain();
  }, l.range = function(o) {
    return arguments.length ? (t.range((e = Array.from(o, Cs)).map(vM)), l) : e.slice();
  }, l.rangeRound = function(o) {
    return l.range(o).round(!0);
  }, l.round = function(o) {
    return arguments.length ? (r = !!o, l) : r;
  }, l.clamp = function(o) {
    return arguments.length ? (t.clamp(o), l) : t.clamp();
  }, l.unknown = function(o) {
    return arguments.length ? (a = o, l) : a;
  }, l.copy = function() {
    return sD(t.domain(), e).round(r).clamp(t.clamp()).unknown(a);
  }, Ln.apply(l, arguments), za(l);
}
function hD() {
  var t = [], e = [], r = [], a;
  function l() {
    var f = 0, s = Math.max(1, e.length);
    for (r = new Array(s - 1); ++f < s; ) r[f - 1] = E8(t, f / s);
    return o;
  }
  function o(f) {
    return f == null || isNaN(f = +f) ? a : e[hc(r, f)];
  }
  return o.invertExtent = function(f) {
    var s = e.indexOf(f);
    return s < 0 ? [NaN, NaN] : [
      s > 0 ? r[s - 1] : t[0],
      s < r.length ? r[s] : t[t.length - 1]
    ];
  }, o.domain = function(f) {
    if (!arguments.length) return t.slice();
    t = [];
    for (let s of f) s != null && !isNaN(s = +s) && t.push(s);
    return t.sort(ja), l();
  }, o.range = function(f) {
    return arguments.length ? (e = Array.from(f), l()) : e.slice();
  }, o.unknown = function(f) {
    return arguments.length ? (a = f, o) : a;
  }, o.quantiles = function() {
    return r.slice();
  }, o.copy = function() {
    return hD().domain(t).range(e).unknown(a);
  }, Ln.apply(o, arguments);
}
function dD() {
  var t = 0, e = 1, r = 1, a = [0.5], l = [0, 1], o;
  function f(d) {
    return d != null && d <= d ? l[hc(a, d, 0, r)] : o;
  }
  function s() {
    var d = -1;
    for (a = new Array(r); ++d < r; ) a[d] = ((d + 1) * e - (d - r) * t) / (r + 1);
    return f;
  }
  return f.domain = function(d) {
    return arguments.length ? ([t, e] = d, t = +t, e = +e, s()) : [t, e];
  }, f.range = function(d) {
    return arguments.length ? (r = (l = Array.from(d)).length - 1, s()) : l.slice();
  }, f.invertExtent = function(d) {
    var y = l.indexOf(d);
    return y < 0 ? [NaN, NaN] : y < 1 ? [t, a[0]] : y >= r ? [a[r - 1], e] : [a[y - 1], a[y]];
  }, f.unknown = function(d) {
    return arguments.length && (o = d), f;
  }, f.thresholds = function() {
    return a.slice();
  }, f.copy = function() {
    return dD().domain([t, e]).range(l).unknown(o);
  }, Ln.apply(za(f), arguments);
}
function vD() {
  var t = [0.5], e = [0, 1], r, a = 1;
  function l(o) {
    return o != null && o <= o ? e[hc(t, o, 0, a)] : r;
  }
  return l.domain = function(o) {
    return arguments.length ? (t = Array.from(o), a = Math.min(t.length, e.length - 1), l) : t.slice();
  }, l.range = function(o) {
    return arguments.length ? (e = Array.from(o), a = Math.min(t.length, e.length - 1), l) : e.slice();
  }, l.invertExtent = function(o) {
    var f = e.indexOf(o);
    return [t[f - 1], t[f]];
  }, l.unknown = function(o) {
    return arguments.length ? (r = o, l) : r;
  }, l.copy = function() {
    return vD().domain(t).range(e).unknown(r);
  }, Ln.apply(l, arguments);
}
function YU(t) {
  return new Date(t);
}
function XU(t) {
  return t instanceof Date ? +t : Math.round(t);
}
function L1(t, e, r, a, l, o, f, s, d, y) {
  var m = q1(), p = m.invert, g = m.domain, S = y(".%L"), x = y(":%S"), O = y("%I:%M"), _ = y("%I %p"), T = y("%a %d"), E = y("%b %d"), C = y("%B"), N = y("%Y");
  function A(w) {
    return (d(w) < w ? S : s(w) < w ? x : f(w) < w ? O : o(w) < w ? _ : a(w) < w ? l(w) < w ? T : E : r(w) < w ? C : N)(w);
  }
  return m.invert = function(w) {
    return new Date(Math.round(p(w)));
  }, m.domain = function(w) {
    return arguments.length ? g(Array.from(w, XU)) : g().map(YU);
  }, m.ticks = function(w) {
    var j = g();
    return t(j[0], j[j.length - 1], w ?? 10);
  }, m.tickFormat = function(w, j) {
    return j == null ? A : y(j);
  }, m.nice = function(w) {
    var j = g();
    return (!w || typeof w.range != "function") && (w = e(j[0], j[j.length - 1], w ?? 10)), w ? g(oD(j, w)) : m;
  }, m.copy = function() {
    return yc(m, L1(t, e, r, a, l, o, f, s, d, y));
  }, m;
}
function VU() {
  return Ln.apply(L1(E$, M$, kr, N1, Sh, vc, C1, E1, vi, nD).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function KU() {
  return Ln.apply(L1(w$, T$, Yr, D1, Oh, _h, j1, M1, vi, R1).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function Ah() {
  var t = 0, e = 1, r, a, l, o, f = Je, s = !1, d;
  function y(p) {
    return p == null || isNaN(p = +p) ? d : f(l === 0 ? 0.5 : (p = (o(p) - r) * l, s ? Math.max(0, Math.min(1, p)) : p));
  }
  y.domain = function(p) {
    return arguments.length ? ([t, e] = p, r = o(t = +t), a = o(e = +e), l = r === a ? 0 : 1 / (a - r), y) : [t, e];
  }, y.clamp = function(p) {
    return arguments.length ? (s = !!p, y) : s;
  }, y.interpolator = function(p) {
    return arguments.length ? (f = p, y) : f;
  };
  function m(p) {
    return function(g) {
      var S, x;
      return arguments.length ? ([S, x] = g, f = p(S, x), y) : [f(0), f(1)];
    };
  }
  return y.range = m(ol), y.rangeRound = m(x1), y.unknown = function(p) {
    return arguments.length ? (d = p, y) : d;
  }, function(p) {
    return o = p, r = p(t), a = p(e), l = r === a ? 0 : 1 / (a - r), y;
  };
}
function Ba(t, e) {
  return e.domain(t.domain()).interpolator(t.interpolator()).clamp(t.clamp()).unknown(t.unknown());
}
function yD() {
  var t = za(Ah()(Je));
  return t.copy = function() {
    return Ba(t, yD());
  }, Zr.apply(t, arguments);
}
function pD() {
  var t = z1(Ah()).domain([1, 10]);
  return t.copy = function() {
    return Ba(t, pD()).base(t.base());
  }, Zr.apply(t, arguments);
}
function mD() {
  var t = B1(Ah());
  return t.copy = function() {
    return Ba(t, mD()).constant(t.constant());
  }, Zr.apply(t, arguments);
}
function I1() {
  var t = $1(Ah());
  return t.copy = function() {
    return Ba(t, I1()).exponent(t.exponent());
  }, Zr.apply(t, arguments);
}
function ZU() {
  return I1.apply(null, arguments).exponent(0.5);
}
function gD() {
  var t = [], e = Je;
  function r(a) {
    if (a != null && !isNaN(a = +a)) return e((hc(t, a, 1) - 1) / (t.length - 1));
  }
  return r.domain = function(a) {
    if (!arguments.length) return t.slice();
    t = [];
    for (let l of a) l != null && !isNaN(l = +l) && t.push(l);
    return t.sort(ja), r;
  }, r.interpolator = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r.range = function() {
    return t.map((a, l) => e(l / (t.length - 1)));
  }, r.quantiles = function(a) {
    return Array.from({ length: a + 1 }, (l, o) => T8(t, o / a));
  }, r.copy = function() {
    return gD(e).domain(t);
  }, Zr.apply(r, arguments);
}
function wh() {
  var t = 0, e = 0.5, r = 1, a = 1, l, o, f, s, d, y = Je, m, p = !1, g;
  function S(O) {
    return O == null || isNaN(O = +O) ? g : (O = 0.5 + ((O = +m(O)) - o) * (a * O < a * o ? s : d), y(p ? Math.max(0, Math.min(1, O)) : O));
  }
  S.domain = function(O) {
    return arguments.length ? ([t, e, r] = O, l = m(t = +t), o = m(e = +e), f = m(r = +r), s = l === o ? 0 : 0.5 / (o - l), d = o === f ? 0 : 0.5 / (f - o), a = o < l ? -1 : 1, S) : [t, e, r];
  }, S.clamp = function(O) {
    return arguments.length ? (p = !!O, S) : p;
  }, S.interpolator = function(O) {
    return arguments.length ? (y = O, S) : y;
  };
  function x(O) {
    return function(_) {
      var T, E, C;
      return arguments.length ? ([T, E, C] = _, y = i$(O, [T, E, C]), S) : [y(0), y(0.5), y(1)];
    };
  }
  return S.range = x(ol), S.rangeRound = x(x1), S.unknown = function(O) {
    return arguments.length ? (g = O, S) : g;
  }, function(O) {
    return m = O, l = O(t), o = O(e), f = O(r), s = l === o ? 0 : 0.5 / (o - l), d = o === f ? 0 : 0.5 / (f - o), a = o < l ? -1 : 1, S;
  };
}
function bD() {
  var t = za(wh()(Je));
  return t.copy = function() {
    return Ba(t, bD());
  }, Zr.apply(t, arguments);
}
function _D() {
  var t = z1(wh()).domain([0.1, 1, 10]);
  return t.copy = function() {
    return Ba(t, _D()).base(t.base());
  }, Zr.apply(t, arguments);
}
function SD() {
  var t = B1(wh());
  return t.copy = function() {
    return Ba(t, SD()).constant(t.constant());
  }, Zr.apply(t, arguments);
}
function H1() {
  var t = $1(wh());
  return t.copy = function() {
    return Ba(t, H1()).exponent(t.exponent());
  }, Zr.apply(t, arguments);
}
function QU() {
  return H1.apply(null, arguments).exponent(0.5);
}
const yM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: Bo,
  scaleDiverging: bD,
  scaleDivergingLog: _D,
  scaleDivergingPow: H1,
  scaleDivergingSqrt: QU,
  scaleDivergingSymlog: SD,
  scaleIdentity: lD,
  scaleImplicit: tb,
  scaleLinear: js,
  scaleLog: cD,
  scaleOrdinal: P1,
  scalePoint: Oo,
  scalePow: U1,
  scaleQuantile: hD,
  scaleQuantize: dD,
  scaleRadial: sD,
  scaleSequential: yD,
  scaleSequentialLog: pD,
  scaleSequentialPow: I1,
  scaleSequentialQuantile: gD,
  scaleSequentialSqrt: ZU,
  scaleSequentialSymlog: mD,
  scaleSqrt: GU,
  scaleSymlog: fD,
  scaleThreshold: vD,
  scaleTime: VU,
  scaleUtc: KU,
  tickFormat: uD
}, Symbol.toStringTag, { value: "Module" }));
var Gg, pM;
function OD() {
  if (pM) return Gg;
  pM = 1;
  var t = nl();
  function e(r, a, l) {
    for (var o = -1, f = r.length; ++o < f; ) {
      var s = r[o], d = a(s);
      if (d != null && (y === void 0 ? d === d && !t(d) : l(d, y)))
        var y = d, m = s;
    }
    return m;
  }
  return Gg = e, Gg;
}
var kg, mM;
function FU() {
  if (mM) return kg;
  mM = 1;
  function t(e, r) {
    return e > r;
  }
  return kg = t, kg;
}
var Yg, gM;
function WU() {
  if (gM) return Yg;
  gM = 1;
  var t = OD(), e = FU(), r = il();
  function a(l) {
    return l && l.length ? t(l, r, e) : void 0;
  }
  return Yg = a, Yg;
}
var JU = WU();
const Ma = /* @__PURE__ */ ee(JU);
var Xg, bM;
function tL() {
  if (bM) return Xg;
  bM = 1;
  function t(e, r) {
    return e < r;
  }
  return Xg = t, Xg;
}
var Vg, _M;
function eL() {
  if (_M) return Vg;
  _M = 1;
  var t = OD(), e = tL(), r = il();
  function a(l) {
    return l && l.length ? t(l, r, e) : void 0;
  }
  return Vg = a, Vg;
}
var nL = eL();
const Th = /* @__PURE__ */ ee(nL);
var Kg, SM;
function rL() {
  if (SM) return Kg;
  SM = 1;
  var t = Wb(), e = Pa(), r = _N(), a = ln();
  function l(o, f) {
    var s = a(o) ? t : r;
    return s(o, e(f, 3));
  }
  return Kg = l, Kg;
}
var Zg, OM;
function aL() {
  if (OM) return Zg;
  OM = 1;
  var t = gN(), e = rL();
  function r(a, l) {
    return t(e(a, l), 1);
  }
  return Zg = r, Zg;
}
var iL = aL();
const uL = /* @__PURE__ */ ee(iL);
var Qg, xM;
function lL() {
  if (xM) return Qg;
  xM = 1;
  var t = y1();
  function e(r, a) {
    return t(r, a);
  }
  return Qg = e, Qg;
}
var oL = lL();
const $o = /* @__PURE__ */ ee(oL);
var cl = 1e9, cL = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, k1, oe = !0, Un = "[DecimalError] ", bi = Un + "Invalid argument: ", G1 = Un + "Exponent out of range: ", fl = Math.floor, si = Math.pow, fL = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Sn, je = 1e7, ue = 7, xD = 9007199254740991, Ns = fl(xD / ue), yt = {};
yt.absoluteValue = yt.abs = function() {
  var t = new this.constructor(this);
  return t.s && (t.s = 1), t;
};
yt.comparedTo = yt.cmp = function(t) {
  var e, r, a, l, o = this;
  if (t = new o.constructor(t), o.s !== t.s) return o.s || -t.s;
  if (o.e !== t.e) return o.e > t.e ^ o.s < 0 ? 1 : -1;
  for (a = o.d.length, l = t.d.length, e = 0, r = a < l ? a : l; e < r; ++e)
    if (o.d[e] !== t.d[e]) return o.d[e] > t.d[e] ^ o.s < 0 ? 1 : -1;
  return a === l ? 0 : a > l ^ o.s < 0 ? 1 : -1;
};
yt.decimalPlaces = yt.dp = function() {
  var t = this, e = t.d.length - 1, r = (e - t.e) * ue;
  if (e = t.d[e], e) for (; e % 10 == 0; e /= 10) r--;
  return r < 0 ? 0 : r;
};
yt.dividedBy = yt.div = function(t) {
  return Hr(this, new this.constructor(t));
};
yt.dividedToIntegerBy = yt.idiv = function(t) {
  var e = this, r = e.constructor;
  return te(Hr(e, new r(t), 0, 1), r.precision);
};
yt.equals = yt.eq = function(t) {
  return !this.cmp(t);
};
yt.exponent = function() {
  return _e(this);
};
yt.greaterThan = yt.gt = function(t) {
  return this.cmp(t) > 0;
};
yt.greaterThanOrEqualTo = yt.gte = function(t) {
  return this.cmp(t) >= 0;
};
yt.isInteger = yt.isint = function() {
  return this.e > this.d.length - 2;
};
yt.isNegative = yt.isneg = function() {
  return this.s < 0;
};
yt.isPositive = yt.ispos = function() {
  return this.s > 0;
};
yt.isZero = function() {
  return this.s === 0;
};
yt.lessThan = yt.lt = function(t) {
  return this.cmp(t) < 0;
};
yt.lessThanOrEqualTo = yt.lte = function(t) {
  return this.cmp(t) < 1;
};
yt.logarithm = yt.log = function(t) {
  var e, r = this, a = r.constructor, l = a.precision, o = l + 5;
  if (t === void 0)
    t = new a(10);
  else if (t = new a(t), t.s < 1 || t.eq(Sn)) throw Error(Un + "NaN");
  if (r.s < 1) throw Error(Un + (r.s ? "NaN" : "-Infinity"));
  return r.eq(Sn) ? new a(0) : (oe = !1, e = Hr(Uo(r, o), Uo(t, o), o), oe = !0, te(e, l));
};
yt.minus = yt.sub = function(t) {
  var e = this;
  return t = new e.constructor(t), e.s == t.s ? TD(e, t) : AD(e, (t.s = -t.s, t));
};
yt.modulo = yt.mod = function(t) {
  var e, r = this, a = r.constructor, l = a.precision;
  if (t = new a(t), !t.s) throw Error(Un + "NaN");
  return r.s ? (oe = !1, e = Hr(r, t, 0, 1).times(t), oe = !0, r.minus(e)) : te(new a(r), l);
};
yt.naturalExponential = yt.exp = function() {
  return wD(this);
};
yt.naturalLogarithm = yt.ln = function() {
  return Uo(this);
};
yt.negated = yt.neg = function() {
  var t = new this.constructor(this);
  return t.s = -t.s || 0, t;
};
yt.plus = yt.add = function(t) {
  var e = this;
  return t = new e.constructor(t), e.s == t.s ? AD(e, t) : TD(e, (t.s = -t.s, t));
};
yt.precision = yt.sd = function(t) {
  var e, r, a, l = this;
  if (t !== void 0 && t !== !!t && t !== 1 && t !== 0) throw Error(bi + t);
  if (e = _e(l) + 1, a = l.d.length - 1, r = a * ue + 1, a = l.d[a], a) {
    for (; a % 10 == 0; a /= 10) r--;
    for (a = l.d[0]; a >= 10; a /= 10) r++;
  }
  return t && e > r ? e : r;
};
yt.squareRoot = yt.sqrt = function() {
  var t, e, r, a, l, o, f, s = this, d = s.constructor;
  if (s.s < 1) {
    if (!s.s) return new d(0);
    throw Error(Un + "NaN");
  }
  for (t = _e(s), oe = !1, l = Math.sqrt(+s), l == 0 || l == 1 / 0 ? (e = hr(s.d), (e.length + t) % 2 == 0 && (e += "0"), l = Math.sqrt(e), t = fl((t + 1) / 2) - (t < 0 || t % 2), l == 1 / 0 ? e = "5e" + t : (e = l.toExponential(), e = e.slice(0, e.indexOf("e") + 1) + t), a = new d(e)) : a = new d(l.toString()), r = d.precision, l = f = r + 3; ; )
    if (o = a, a = o.plus(Hr(s, o, f + 2)).times(0.5), hr(o.d).slice(0, f) === (e = hr(a.d)).slice(0, f)) {
      if (e = e.slice(f - 3, f + 1), l == f && e == "4999") {
        if (te(o, r + 1, 0), o.times(o).eq(s)) {
          a = o;
          break;
        }
      } else if (e != "9999")
        break;
      f += 4;
    }
  return oe = !0, te(a, r);
};
yt.times = yt.mul = function(t) {
  var e, r, a, l, o, f, s, d, y, m = this, p = m.constructor, g = m.d, S = (t = new p(t)).d;
  if (!m.s || !t.s) return new p(0);
  for (t.s *= m.s, r = m.e + t.e, d = g.length, y = S.length, d < y && (o = g, g = S, S = o, f = d, d = y, y = f), o = [], f = d + y, a = f; a--; ) o.push(0);
  for (a = y; --a >= 0; ) {
    for (e = 0, l = d + a; l > a; )
      s = o[l] + S[a] * g[l - a - 1] + e, o[l--] = s % je | 0, e = s / je | 0;
    o[l] = (o[l] + e) % je | 0;
  }
  for (; !o[--f]; ) o.pop();
  return e ? ++r : o.shift(), t.d = o, t.e = r, oe ? te(t, p.precision) : t;
};
yt.toDecimalPlaces = yt.todp = function(t, e) {
  var r = this, a = r.constructor;
  return r = new a(r), t === void 0 ? r : (mr(t, 0, cl), e === void 0 ? e = a.rounding : mr(e, 0, 8), te(r, t + _e(r) + 1, e));
};
yt.toExponential = function(t, e) {
  var r, a = this, l = a.constructor;
  return t === void 0 ? r = xi(a, !0) : (mr(t, 0, cl), e === void 0 ? e = l.rounding : mr(e, 0, 8), a = te(new l(a), t + 1, e), r = xi(a, !0, t + 1)), r;
};
yt.toFixed = function(t, e) {
  var r, a, l = this, o = l.constructor;
  return t === void 0 ? xi(l) : (mr(t, 0, cl), e === void 0 ? e = o.rounding : mr(e, 0, 8), a = te(new o(l), t + _e(l) + 1, e), r = xi(a.abs(), !1, t + _e(a) + 1), l.isneg() && !l.isZero() ? "-" + r : r);
};
yt.toInteger = yt.toint = function() {
  var t = this, e = t.constructor;
  return te(new e(t), _e(t) + 1, e.rounding);
};
yt.toNumber = function() {
  return +this;
};
yt.toPower = yt.pow = function(t) {
  var e, r, a, l, o, f, s = this, d = s.constructor, y = 12, m = +(t = new d(t));
  if (!t.s) return new d(Sn);
  if (s = new d(s), !s.s) {
    if (t.s < 1) throw Error(Un + "Infinity");
    return s;
  }
  if (s.eq(Sn)) return s;
  if (a = d.precision, t.eq(Sn)) return te(s, a);
  if (e = t.e, r = t.d.length - 1, f = e >= r, o = s.s, f) {
    if ((r = m < 0 ? -m : m) <= xD) {
      for (l = new d(Sn), e = Math.ceil(a / ue + 4), oe = !1; r % 2 && (l = l.times(s), wM(l.d, e)), r = fl(r / 2), r !== 0; )
        s = s.times(s), wM(s.d, e);
      return oe = !0, t.s < 0 ? new d(Sn).div(l) : te(l, a);
    }
  } else if (o < 0) throw Error(Un + "NaN");
  return o = o < 0 && t.d[Math.max(e, r)] & 1 ? -1 : 1, s.s = 1, oe = !1, l = t.times(Uo(s, a + y)), oe = !0, l = wD(l), l.s = o, l;
};
yt.toPrecision = function(t, e) {
  var r, a, l = this, o = l.constructor;
  return t === void 0 ? (r = _e(l), a = xi(l, r <= o.toExpNeg || r >= o.toExpPos)) : (mr(t, 1, cl), e === void 0 ? e = o.rounding : mr(e, 0, 8), l = te(new o(l), t, e), r = _e(l), a = xi(l, t <= r || r <= o.toExpNeg, t)), a;
};
yt.toSignificantDigits = yt.tosd = function(t, e) {
  var r = this, a = r.constructor;
  return t === void 0 ? (t = a.precision, e = a.rounding) : (mr(t, 1, cl), e === void 0 ? e = a.rounding : mr(e, 0, 8)), te(new a(r), t, e);
};
yt.toString = yt.valueOf = yt.val = yt.toJSON = yt[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var t = this, e = _e(t), r = t.constructor;
  return xi(t, e <= r.toExpNeg || e >= r.toExpPos);
};
function AD(t, e) {
  var r, a, l, o, f, s, d, y, m = t.constructor, p = m.precision;
  if (!t.s || !e.s)
    return e.s || (e = new m(t)), oe ? te(e, p) : e;
  if (d = t.d, y = e.d, f = t.e, l = e.e, d = d.slice(), o = f - l, o) {
    for (o < 0 ? (a = d, o = -o, s = y.length) : (a = y, l = f, s = d.length), f = Math.ceil(p / ue), s = f > s ? f + 1 : s + 1, o > s && (o = s, a.length = 1), a.reverse(); o--; ) a.push(0);
    a.reverse();
  }
  for (s = d.length, o = y.length, s - o < 0 && (o = s, a = y, y = d, d = a), r = 0; o; )
    r = (d[--o] = d[o] + y[o] + r) / je | 0, d[o] %= je;
  for (r && (d.unshift(r), ++l), s = d.length; d[--s] == 0; ) d.pop();
  return e.d = d, e.e = l, oe ? te(e, p) : e;
}
function mr(t, e, r) {
  if (t !== ~~t || t < e || t > r)
    throw Error(bi + t);
}
function hr(t) {
  var e, r, a, l = t.length - 1, o = "", f = t[0];
  if (l > 0) {
    for (o += f, e = 1; e < l; e++)
      a = t[e] + "", r = ue - a.length, r && (o += Ta(r)), o += a;
    f = t[e], a = f + "", r = ue - a.length, r && (o += Ta(r));
  } else if (f === 0)
    return "0";
  for (; f % 10 === 0; ) f /= 10;
  return o + f;
}
var Hr = /* @__PURE__ */ (function() {
  function t(a, l) {
    var o, f = 0, s = a.length;
    for (a = a.slice(); s--; )
      o = a[s] * l + f, a[s] = o % je | 0, f = o / je | 0;
    return f && a.unshift(f), a;
  }
  function e(a, l, o, f) {
    var s, d;
    if (o != f)
      d = o > f ? 1 : -1;
    else
      for (s = d = 0; s < o; s++)
        if (a[s] != l[s]) {
          d = a[s] > l[s] ? 1 : -1;
          break;
        }
    return d;
  }
  function r(a, l, o) {
    for (var f = 0; o--; )
      a[o] -= f, f = a[o] < l[o] ? 1 : 0, a[o] = f * je + a[o] - l[o];
    for (; !a[0] && a.length > 1; ) a.shift();
  }
  return function(a, l, o, f) {
    var s, d, y, m, p, g, S, x, O, _, T, E, C, N, A, w, j, D, z = a.constructor, K = a.s == l.s ? 1 : -1, I = a.d, $ = l.d;
    if (!a.s) return new z(a);
    if (!l.s) throw Error(Un + "Division by zero");
    for (d = a.e - l.e, j = $.length, A = I.length, S = new z(K), x = S.d = [], y = 0; $[y] == (I[y] || 0); ) ++y;
    if ($[y] > (I[y] || 0) && --d, o == null ? E = o = z.precision : f ? E = o + (_e(a) - _e(l)) + 1 : E = o, E < 0) return new z(0);
    if (E = E / ue + 2 | 0, y = 0, j == 1)
      for (m = 0, $ = $[0], E++; (y < A || m) && E--; y++)
        C = m * je + (I[y] || 0), x[y] = C / $ | 0, m = C % $ | 0;
    else {
      for (m = je / ($[0] + 1) | 0, m > 1 && ($ = t($, m), I = t(I, m), j = $.length, A = I.length), N = j, O = I.slice(0, j), _ = O.length; _ < j; ) O[_++] = 0;
      D = $.slice(), D.unshift(0), w = $[0], $[1] >= je / 2 && ++w;
      do
        m = 0, s = e($, O, j, _), s < 0 ? (T = O[0], j != _ && (T = T * je + (O[1] || 0)), m = T / w | 0, m > 1 ? (m >= je && (m = je - 1), p = t($, m), g = p.length, _ = O.length, s = e(p, O, g, _), s == 1 && (m--, r(p, j < g ? D : $, g))) : (m == 0 && (s = m = 1), p = $.slice()), g = p.length, g < _ && p.unshift(0), r(O, p, _), s == -1 && (_ = O.length, s = e($, O, j, _), s < 1 && (m++, r(O, j < _ ? D : $, _))), _ = O.length) : s === 0 && (m++, O = [0]), x[y++] = m, s && O[0] ? O[_++] = I[N] || 0 : (O = [I[N]], _ = 1);
      while ((N++ < A || O[0] !== void 0) && E--);
    }
    return x[0] || x.shift(), S.e = d, te(S, f ? o + _e(S) + 1 : o);
  };
})();
function wD(t, e) {
  var r, a, l, o, f, s, d = 0, y = 0, m = t.constructor, p = m.precision;
  if (_e(t) > 16) throw Error(G1 + _e(t));
  if (!t.s) return new m(Sn);
  for (oe = !1, s = p, f = new m(0.03125); t.abs().gte(0.1); )
    t = t.times(f), y += 5;
  for (a = Math.log(si(2, y)) / Math.LN10 * 2 + 5 | 0, s += a, r = l = o = new m(Sn), m.precision = s; ; ) {
    if (l = te(l.times(t), s), r = r.times(++d), f = o.plus(Hr(l, r, s)), hr(f.d).slice(0, s) === hr(o.d).slice(0, s)) {
      for (; y--; ) o = te(o.times(o), s);
      return m.precision = p, e == null ? (oe = !0, te(o, p)) : o;
    }
    o = f;
  }
}
function _e(t) {
  for (var e = t.e * ue, r = t.d[0]; r >= 10; r /= 10) e++;
  return e;
}
function Fg(t, e, r) {
  if (e > t.LN10.sd())
    throw oe = !0, r && (t.precision = r), Error(Un + "LN10 precision limit exceeded");
  return te(new t(t.LN10), e);
}
function Ta(t) {
  for (var e = ""; t--; ) e += "0";
  return e;
}
function Uo(t, e) {
  var r, a, l, o, f, s, d, y, m, p = 1, g = 10, S = t, x = S.d, O = S.constructor, _ = O.precision;
  if (S.s < 1) throw Error(Un + (S.s ? "NaN" : "-Infinity"));
  if (S.eq(Sn)) return new O(0);
  if (e == null ? (oe = !1, y = _) : y = e, S.eq(10))
    return e == null && (oe = !0), Fg(O, y);
  if (y += g, O.precision = y, r = hr(x), a = r.charAt(0), o = _e(S), Math.abs(o) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && r.charAt(1) > 3; )
      S = S.times(t), r = hr(S.d), a = r.charAt(0), p++;
    o = _e(S), a > 1 ? (S = new O("0." + r), o++) : S = new O(a + "." + r.slice(1));
  } else
    return d = Fg(O, y + 2, _).times(o + ""), S = Uo(new O(a + "." + r.slice(1)), y - g).plus(d), O.precision = _, e == null ? (oe = !0, te(S, _)) : S;
  for (s = f = S = Hr(S.minus(Sn), S.plus(Sn), y), m = te(S.times(S), y), l = 3; ; ) {
    if (f = te(f.times(m), y), d = s.plus(Hr(f, new O(l), y)), hr(d.d).slice(0, y) === hr(s.d).slice(0, y))
      return s = s.times(2), o !== 0 && (s = s.plus(Fg(O, y + 2, _).times(o + ""))), s = Hr(s, new O(p), y), O.precision = _, e == null ? (oe = !0, te(s, _)) : s;
    s = d, l += 2;
  }
}
function AM(t, e) {
  var r, a, l;
  for ((r = e.indexOf(".")) > -1 && (e = e.replace(".", "")), (a = e.search(/e/i)) > 0 ? (r < 0 && (r = a), r += +e.slice(a + 1), e = e.substring(0, a)) : r < 0 && (r = e.length), a = 0; e.charCodeAt(a) === 48; ) ++a;
  for (l = e.length; e.charCodeAt(l - 1) === 48; ) --l;
  if (e = e.slice(a, l), e) {
    if (l -= a, r = r - a - 1, t.e = fl(r / ue), t.d = [], a = (r + 1) % ue, r < 0 && (a += ue), a < l) {
      for (a && t.d.push(+e.slice(0, a)), l -= ue; a < l; ) t.d.push(+e.slice(a, a += ue));
      e = e.slice(a), a = ue - e.length;
    } else
      a -= l;
    for (; a--; ) e += "0";
    if (t.d.push(+e), oe && (t.e > Ns || t.e < -Ns)) throw Error(G1 + r);
  } else
    t.s = 0, t.e = 0, t.d = [0];
  return t;
}
function te(t, e, r) {
  var a, l, o, f, s, d, y, m, p = t.d;
  for (f = 1, o = p[0]; o >= 10; o /= 10) f++;
  if (a = e - f, a < 0)
    a += ue, l = e, y = p[m = 0];
  else {
    if (m = Math.ceil((a + 1) / ue), o = p.length, m >= o) return t;
    for (y = o = p[m], f = 1; o >= 10; o /= 10) f++;
    a %= ue, l = a - ue + f;
  }
  if (r !== void 0 && (o = si(10, f - l - 1), s = y / o % 10 | 0, d = e < 0 || p[m + 1] !== void 0 || y % o, d = r < 4 ? (s || d) && (r == 0 || r == (t.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (r == 4 || d || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (a > 0 ? l > 0 ? y / si(10, f - l) : 0 : p[m - 1]) % 10 & 1 || r == (t.s < 0 ? 8 : 7))), e < 1 || !p[0])
    return d ? (o = _e(t), p.length = 1, e = e - o - 1, p[0] = si(10, (ue - e % ue) % ue), t.e = fl(-e / ue) || 0) : (p.length = 1, p[0] = t.e = t.s = 0), t;
  if (a == 0 ? (p.length = m, o = 1, m--) : (p.length = m + 1, o = si(10, ue - a), p[m] = l > 0 ? (y / si(10, f - l) % si(10, l) | 0) * o : 0), d)
    for (; ; )
      if (m == 0) {
        (p[0] += o) == je && (p[0] = 1, ++t.e);
        break;
      } else {
        if (p[m] += o, p[m] != je) break;
        p[m--] = 0, o = 1;
      }
  for (a = p.length; p[--a] === 0; ) p.pop();
  if (oe && (t.e > Ns || t.e < -Ns))
    throw Error(G1 + _e(t));
  return t;
}
function TD(t, e) {
  var r, a, l, o, f, s, d, y, m, p, g = t.constructor, S = g.precision;
  if (!t.s || !e.s)
    return e.s ? e.s = -e.s : e = new g(t), oe ? te(e, S) : e;
  if (d = t.d, p = e.d, a = e.e, y = t.e, d = d.slice(), f = y - a, f) {
    for (m = f < 0, m ? (r = d, f = -f, s = p.length) : (r = p, a = y, s = d.length), l = Math.max(Math.ceil(S / ue), s) + 2, f > l && (f = l, r.length = 1), r.reverse(), l = f; l--; ) r.push(0);
    r.reverse();
  } else {
    for (l = d.length, s = p.length, m = l < s, m && (s = l), l = 0; l < s; l++)
      if (d[l] != p[l]) {
        m = d[l] < p[l];
        break;
      }
    f = 0;
  }
  for (m && (r = d, d = p, p = r, e.s = -e.s), s = d.length, l = p.length - s; l > 0; --l) d[s++] = 0;
  for (l = p.length; l > f; ) {
    if (d[--l] < p[l]) {
      for (o = l; o && d[--o] === 0; ) d[o] = je - 1;
      --d[o], d[l] += je;
    }
    d[l] -= p[l];
  }
  for (; d[--s] === 0; ) d.pop();
  for (; d[0] === 0; d.shift()) --a;
  return d[0] ? (e.d = d, e.e = a, oe ? te(e, S) : e) : new g(0);
}
function xi(t, e, r) {
  var a, l = _e(t), o = hr(t.d), f = o.length;
  return e ? (r && (a = r - f) > 0 ? o = o.charAt(0) + "." + o.slice(1) + Ta(a) : f > 1 && (o = o.charAt(0) + "." + o.slice(1)), o = o + (l < 0 ? "e" : "e+") + l) : l < 0 ? (o = "0." + Ta(-l - 1) + o, r && (a = r - f) > 0 && (o += Ta(a))) : l >= f ? (o += Ta(l + 1 - f), r && (a = r - l - 1) > 0 && (o = o + "." + Ta(a))) : ((a = l + 1) < f && (o = o.slice(0, a) + "." + o.slice(a)), r && (a = r - f) > 0 && (l + 1 === f && (o += "."), o += Ta(a))), t.s < 0 ? "-" + o : o;
}
function wM(t, e) {
  if (t.length > e)
    return t.length = e, !0;
}
function ED(t) {
  var e, r, a;
  function l(o) {
    var f = this;
    if (!(f instanceof l)) return new l(o);
    if (f.constructor = l, o instanceof l) {
      f.s = o.s, f.e = o.e, f.d = (o = o.d) ? o.slice() : o;
      return;
    }
    if (typeof o == "number") {
      if (o * 0 !== 0)
        throw Error(bi + o);
      if (o > 0)
        f.s = 1;
      else if (o < 0)
        o = -o, f.s = -1;
      else {
        f.s = 0, f.e = 0, f.d = [0];
        return;
      }
      if (o === ~~o && o < 1e7) {
        f.e = 0, f.d = [o];
        return;
      }
      return AM(f, o.toString());
    } else if (typeof o != "string")
      throw Error(bi + o);
    if (o.charCodeAt(0) === 45 ? (o = o.slice(1), f.s = -1) : f.s = 1, fL.test(o)) AM(f, o);
    else throw Error(bi + o);
  }
  if (l.prototype = yt, l.ROUND_UP = 0, l.ROUND_DOWN = 1, l.ROUND_CEIL = 2, l.ROUND_FLOOR = 3, l.ROUND_HALF_UP = 4, l.ROUND_HALF_DOWN = 5, l.ROUND_HALF_EVEN = 6, l.ROUND_HALF_CEIL = 7, l.ROUND_HALF_FLOOR = 8, l.clone = ED, l.config = l.set = sL, t === void 0 && (t = {}), t)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], e = 0; e < a.length; ) t.hasOwnProperty(r = a[e++]) || (t[r] = this[r]);
  return l.config(t), l;
}
function sL(t) {
  if (!t || typeof t != "object")
    throw Error(Un + "Object expected");
  var e, r, a, l = [
    "precision",
    1,
    cl,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (e = 0; e < l.length; e += 3)
    if ((a = t[r = l[e]]) !== void 0)
      if (fl(a) === a && a >= l[e + 1] && a <= l[e + 2]) this[r] = a;
      else throw Error(bi + r + ": " + a);
  if ((a = t[r = "LN10"]) !== void 0)
    if (a == Math.LN10) this[r] = new this(a);
    else throw Error(bi + r + ": " + a);
  return this;
}
var k1 = ED(cL);
Sn = new k1(1);
const Wt = k1;
function hL(t) {
  return pL(t) || yL(t) || vL(t) || dL();
}
function dL() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vL(t, e) {
  if (t) {
    if (typeof t == "string") return nb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return nb(t, e);
  }
}
function yL(t) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(t)) return Array.from(t);
}
function pL(t) {
  if (Array.isArray(t)) return nb(t);
}
function nb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++)
    a[r] = t[r];
  return a;
}
var mL = function(e) {
  return e;
}, MD = {}, CD = function(e) {
  return e === MD;
}, TM = function(e) {
  return function r() {
    return arguments.length === 0 || arguments.length === 1 && CD(arguments.length <= 0 ? void 0 : arguments[0]) ? r : e.apply(void 0, arguments);
  };
}, gL = function t(e, r) {
  return e === 1 ? r : TM(function() {
    for (var a = arguments.length, l = new Array(a), o = 0; o < a; o++)
      l[o] = arguments[o];
    var f = l.filter(function(s) {
      return s !== MD;
    }).length;
    return f >= e ? r.apply(void 0, l) : t(e - f, TM(function() {
      for (var s = arguments.length, d = new Array(s), y = 0; y < s; y++)
        d[y] = arguments[y];
      var m = l.map(function(p) {
        return CD(p) ? d.shift() : p;
      });
      return r.apply(void 0, hL(m).concat(d));
    }));
  });
}, Eh = function(e) {
  return gL(e.length, e);
}, rb = function(e, r) {
  for (var a = [], l = e; l < r; ++l)
    a[l - e] = l;
  return a;
}, bL = Eh(function(t, e) {
  return Array.isArray(e) ? e.map(t) : Object.keys(e).map(function(r) {
    return e[r];
  }).map(t);
}), _L = function() {
  for (var e = arguments.length, r = new Array(e), a = 0; a < e; a++)
    r[a] = arguments[a];
  if (!r.length)
    return mL;
  var l = r.reverse(), o = l[0], f = l.slice(1);
  return function() {
    return f.reduce(function(s, d) {
      return d(s);
    }, o.apply(void 0, arguments));
  };
}, ab = function(e) {
  return Array.isArray(e) ? e.reverse() : e.split("").reverse.join("");
}, jD = function(e) {
  var r = null, a = null;
  return function() {
    for (var l = arguments.length, o = new Array(l), f = 0; f < l; f++)
      o[f] = arguments[f];
    return r && o.every(function(s, d) {
      return s === r[d];
    }) || (r = o, a = e.apply(void 0, o)), a;
  };
};
function SL(t) {
  var e;
  return t === 0 ? e = 1 : e = Math.floor(new Wt(t).abs().log(10).toNumber()) + 1, e;
}
function OL(t, e, r) {
  for (var a = new Wt(t), l = 0, o = []; a.lt(e) && l < 1e5; )
    o.push(a.toNumber()), a = a.add(r), l++;
  return o;
}
var xL = Eh(function(t, e, r) {
  var a = +t, l = +e;
  return a + r * (l - a);
}), AL = Eh(function(t, e, r) {
  var a = e - +t;
  return a = a || 1 / 0, (r - t) / a;
}), wL = Eh(function(t, e, r) {
  var a = e - +t;
  return a = a || 1 / 0, Math.max(0, Math.min(1, (r - t) / a));
});
const Mh = {
  rangeStep: OL,
  getDigitCount: SL,
  interpolateNumber: xL,
  uninterpolateNumber: AL,
  uninterpolateTruncation: wL
};
function ib(t) {
  return ML(t) || EL(t) || ND(t) || TL();
}
function TL() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function EL(t) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(t)) return Array.from(t);
}
function ML(t) {
  if (Array.isArray(t)) return ub(t);
}
function Lo(t, e) {
  return NL(t) || jL(t, e) || ND(t, e) || CL();
}
function CL() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ND(t, e) {
  if (t) {
    if (typeof t == "string") return ub(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ub(t, e);
  }
}
function ub(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++)
    a[r] = t[r];
  return a;
}
function jL(t, e) {
  if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(t)))) {
    var r = [], a = !0, l = !1, o = void 0;
    try {
      for (var f = t[Symbol.iterator](), s; !(a = (s = f.next()).done) && (r.push(s.value), !(e && r.length === e)); a = !0)
        ;
    } catch (d) {
      l = !0, o = d;
    } finally {
      try {
        !a && f.return != null && f.return();
      } finally {
        if (l) throw o;
      }
    }
    return r;
  }
}
function NL(t) {
  if (Array.isArray(t)) return t;
}
function DD(t) {
  var e = Lo(t, 2), r = e[0], a = e[1], l = r, o = a;
  return r > a && (l = a, o = r), [l, o];
}
function RD(t, e, r) {
  if (t.lte(0))
    return new Wt(0);
  var a = Mh.getDigitCount(t.toNumber()), l = new Wt(10).pow(a), o = t.div(l), f = a !== 1 ? 0.05 : 0.1, s = new Wt(Math.ceil(o.div(f).toNumber())).add(r).mul(f), d = s.mul(l);
  return e ? d : new Wt(Math.ceil(d));
}
function DL(t, e, r) {
  var a = 1, l = new Wt(t);
  if (!l.isint() && r) {
    var o = Math.abs(t);
    o < 1 ? (a = new Wt(10).pow(Mh.getDigitCount(t) - 1), l = new Wt(Math.floor(l.div(a).toNumber())).mul(a)) : o > 1 && (l = new Wt(Math.floor(t)));
  } else t === 0 ? l = new Wt(Math.floor((e - 1) / 2)) : r || (l = new Wt(Math.floor(t)));
  var f = Math.floor((e - 1) / 2), s = _L(bL(function(d) {
    return l.add(new Wt(d - f).mul(a)).toNumber();
  }), rb);
  return s(0, e);
}
function PD(t, e, r, a) {
  var l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((e - t) / (r - 1)))
    return {
      step: new Wt(0),
      tickMin: new Wt(0),
      tickMax: new Wt(0)
    };
  var o = RD(new Wt(e).sub(t).div(r - 1), a, l), f;
  t <= 0 && e >= 0 ? f = new Wt(0) : (f = new Wt(t).add(e).div(2), f = f.sub(new Wt(f).mod(o)));
  var s = Math.ceil(f.sub(t).div(o).toNumber()), d = Math.ceil(new Wt(e).sub(f).div(o).toNumber()), y = s + d + 1;
  return y > r ? PD(t, e, r, a, l + 1) : (y < r && (d = e > 0 ? d + (r - y) : d, s = e > 0 ? s : s + (r - y)), {
    step: o,
    tickMin: f.sub(new Wt(s).mul(o)),
    tickMax: f.add(new Wt(d).mul(o))
  });
}
function RL(t) {
  var e = Lo(t, 2), r = e[0], a = e[1], l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, f = Math.max(l, 2), s = DD([r, a]), d = Lo(s, 2), y = d[0], m = d[1];
  if (y === -1 / 0 || m === 1 / 0) {
    var p = m === 1 / 0 ? [y].concat(ib(rb(0, l - 1).map(function() {
      return 1 / 0;
    }))) : [].concat(ib(rb(0, l - 1).map(function() {
      return -1 / 0;
    })), [m]);
    return r > a ? ab(p) : p;
  }
  if (y === m)
    return DL(y, l, o);
  var g = PD(y, m, f, o), S = g.step, x = g.tickMin, O = g.tickMax, _ = Mh.rangeStep(x, O.add(new Wt(0.1).mul(S)), S);
  return r > a ? ab(_) : _;
}
function PL(t, e) {
  var r = Lo(t, 2), a = r[0], l = r[1], o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, f = DD([a, l]), s = Lo(f, 2), d = s[0], y = s[1];
  if (d === -1 / 0 || y === 1 / 0)
    return [a, l];
  if (d === y)
    return [d];
  var m = Math.max(e, 2), p = RD(new Wt(y).sub(d).div(m - 1), o, 0), g = [].concat(ib(Mh.rangeStep(new Wt(d), new Wt(y).sub(new Wt(0.99).mul(p)), p)), [y]);
  return a > l ? ab(g) : g;
}
var qL = jD(RL), zL = jD(PL), BL = "Invariant failed";
function Ai(t, e) {
  throw new Error(BL);
}
var $L = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];
function Hu(t) {
  "@babel/helpers - typeof";
  return Hu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Hu(t);
}
function Ds() {
  return Ds = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Ds.apply(this, arguments);
}
function UL(t, e) {
  return GL(t) || HL(t, e) || IL(t, e) || LL();
}
function LL() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function IL(t, e) {
  if (t) {
    if (typeof t == "string") return EM(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return EM(t, e);
  }
}
function EM(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function HL(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function GL(t) {
  if (Array.isArray(t)) return t;
}
function kL(t, e) {
  if (t == null) return {};
  var r = YL(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function YL(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function XL(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function VL(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, BD(a.key), a);
  }
}
function KL(t, e, r) {
  return e && VL(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function ZL(t, e, r) {
  return e = Rs(e), QL(t, qD() ? Reflect.construct(e, r || [], Rs(t).constructor) : e.apply(t, r));
}
function QL(t, e) {
  if (e && (Hu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return FL(t);
}
function FL(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function qD() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (qD = function() {
    return !!t;
  })();
}
function Rs(t) {
  return Rs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Rs(t);
}
function WL(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && lb(t, e);
}
function lb(t, e) {
  return lb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, lb(t, e);
}
function zD(t, e, r) {
  return e = BD(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function BD(t) {
  var e = JL(t, "string");
  return Hu(e) == "symbol" ? e : e + "";
}
function JL(t, e) {
  if (Hu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Hu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ch = /* @__PURE__ */ (function(t) {
  function e() {
    return XL(this, e), ZL(this, e, arguments);
  }
  return WL(e, t), KL(e, [{
    key: "render",
    value: function() {
      var a = this.props, l = a.offset, o = a.layout, f = a.width, s = a.dataKey, d = a.data, y = a.dataPointFormatter, m = a.xAxis, p = a.yAxis, g = kL(a, $L), S = Dt(g, !1);
      this.props.direction === "x" && m.type !== "number" && Ai();
      var x = d.map(function(O) {
        var _ = y(O, s), T = _.x, E = _.y, C = _.value, N = _.errorVal;
        if (!N)
          return null;
        var A = [], w, j;
        if (Array.isArray(N)) {
          var D = UL(N, 2);
          w = D[0], j = D[1];
        } else
          w = j = N;
        if (o === "vertical") {
          var z = m.scale, K = E + l, I = K + f, $ = K - f, Z = z(C - w), W = z(C + j);
          A.push({
            x1: W,
            y1: I,
            x2: W,
            y2: $
          }), A.push({
            x1: Z,
            y1: K,
            x2: W,
            y2: K
          }), A.push({
            x1: Z,
            y1: I,
            x2: Z,
            y2: $
          });
        } else if (o === "horizontal") {
          var V = p.scale, H = T + l, Q = H - f, J = H + f, ut = V(C - w), lt = V(C + j);
          A.push({
            x1: Q,
            y1: lt,
            x2: J,
            y2: lt
          }), A.push({
            x1: H,
            y1: ut,
            x2: H,
            y2: lt
          }), A.push({
            x1: Q,
            y1: ut,
            x2: J,
            y2: ut
          });
        }
        return /* @__PURE__ */ B.createElement(fe, Ds({
          className: "recharts-errorBar",
          key: "bar-".concat(A.map(function(gt) {
            return "".concat(gt.x1, "-").concat(gt.x2, "-").concat(gt.y1, "-").concat(gt.y2);
          }))
        }, S), A.map(function(gt) {
          return /* @__PURE__ */ B.createElement("line", Ds({}, gt, {
            key: "line-".concat(gt.x1, "-").concat(gt.x2, "-").concat(gt.y1, "-").concat(gt.y2)
          }));
        }));
      });
      return /* @__PURE__ */ B.createElement(fe, {
        className: "recharts-errorBars"
      }, x);
    }
  }]);
})(B.Component);
zD(Ch, "defaultProps", {
  stroke: "black",
  strokeWidth: 1.5,
  width: 5,
  offset: 0,
  layout: "horizontal"
});
zD(Ch, "displayName", "ErrorBar");
function Io(t) {
  "@babel/helpers - typeof";
  return Io = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Io(t);
}
function MM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function ci(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? MM(Object(r), !0).forEach(function(a) {
      tI(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : MM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function tI(t, e, r) {
  return e = eI(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function eI(t) {
  var e = nI(t, "string");
  return Io(e) == "symbol" ? e : e + "";
}
function nI(t, e) {
  if (Io(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Io(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var $D = function(e) {
  var r = e.children, a = e.formattedGraphicalItems, l = e.legendWidth, o = e.legendContent, f = _n(r, Mu);
  if (!f)
    return null;
  var s = Mu.defaultProps, d = s !== void 0 ? ci(ci({}, s), f.props) : {}, y;
  return f.props && f.props.payload ? y = f.props && f.props.payload : o === "children" ? y = (a || []).reduce(function(m, p) {
    var g = p.item, S = p.props, x = S.sectors || S.data || [];
    return m.concat(x.map(function(O) {
      return {
        type: f.props.iconType || g.props.legendType,
        value: O.name,
        color: O.fill,
        payload: O
      };
    }));
  }, []) : y = (a || []).map(function(m) {
    var p = m.item, g = p.type.defaultProps, S = g !== void 0 ? ci(ci({}, g), p.props) : {}, x = S.dataKey, O = S.name, _ = S.legendType, T = S.hide;
    return {
      inactive: T,
      dataKey: x,
      type: d.iconType || _ || "square",
      color: Y1(p),
      value: O || x,
      // @ts-expect-error property strokeDasharray is required in Payload but optional in props
      payload: S
    };
  }), ci(ci(ci({}, d), Mu.getWithHeight(f, l)), {}, {
    payload: y,
    item: f
  });
};
function Ho(t) {
  "@babel/helpers - typeof";
  return Ho = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ho(t);
}
function CM(t) {
  return uI(t) || iI(t) || aI(t) || rI();
}
function rI() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aI(t, e) {
  if (t) {
    if (typeof t == "string") return ob(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ob(t, e);
  }
}
function iI(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function uI(t) {
  if (Array.isArray(t)) return ob(t);
}
function ob(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function jM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function de(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? jM(Object(r), !0).forEach(function(a) {
      Du(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : jM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function Du(t, e, r) {
  return e = lI(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function lI(t) {
  var e = oI(t, "string");
  return Ho(e) == "symbol" ? e : e + "";
}
function oI(t, e) {
  if (Ho(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Ho(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function On(t, e, r) {
  return qt(t) || qt(e) ? r : Ae(e) ? $n(t, e, r) : Et(e) ? e(t) : r;
}
function xo(t, e, r, a) {
  var l = uL(t, function(s) {
    return On(s, e);
  });
  if (r === "number") {
    var o = l.filter(function(s) {
      return ct(s) || parseFloat(s);
    });
    return o.length ? [Th(o), Ma(o)] : [1 / 0, -1 / 0];
  }
  var f = a ? l.filter(function(s) {
    return !qt(s);
  }) : l;
  return f.map(function(s) {
    return Ae(s) || s instanceof Date ? s : "";
  });
}
var cI = function(e) {
  var r, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], l = arguments.length > 2 ? arguments[2] : void 0, o = arguments.length > 3 ? arguments[3] : void 0, f = -1, s = (r = a == null ? void 0 : a.length) !== null && r !== void 0 ? r : 0;
  if (s <= 1)
    return 0;
  if (o && o.axisType === "angleAxis" && Math.abs(Math.abs(o.range[1] - o.range[0]) - 360) <= 1e-6)
    for (var d = o.range, y = 0; y < s; y++) {
      var m = y > 0 ? l[y - 1].coordinate : l[s - 1].coordinate, p = l[y].coordinate, g = y >= s - 1 ? l[0].coordinate : l[y + 1].coordinate, S = void 0;
      if (Qn(p - m) !== Qn(g - p)) {
        var x = [];
        if (Qn(g - p) === Qn(d[1] - d[0])) {
          S = g;
          var O = p + d[1] - d[0];
          x[0] = Math.min(O, (O + m) / 2), x[1] = Math.max(O, (O + m) / 2);
        } else {
          S = m;
          var _ = g + d[1] - d[0];
          x[0] = Math.min(p, (_ + p) / 2), x[1] = Math.max(p, (_ + p) / 2);
        }
        var T = [Math.min(p, (S + p) / 2), Math.max(p, (S + p) / 2)];
        if (e > T[0] && e <= T[1] || e >= x[0] && e <= x[1]) {
          f = l[y].index;
          break;
        }
      } else {
        var E = Math.min(m, g), C = Math.max(m, g);
        if (e > (E + p) / 2 && e <= (C + p) / 2) {
          f = l[y].index;
          break;
        }
      }
    }
  else
    for (var N = 0; N < s; N++)
      if (N === 0 && e <= (a[N].coordinate + a[N + 1].coordinate) / 2 || N > 0 && N < s - 1 && e > (a[N].coordinate + a[N - 1].coordinate) / 2 && e <= (a[N].coordinate + a[N + 1].coordinate) / 2 || N === s - 1 && e > (a[N].coordinate + a[N - 1].coordinate) / 2) {
        f = a[N].index;
        break;
      }
  return f;
}, Y1 = function(e) {
  var r, a = e, l = a.type.displayName, o = (r = e.type) !== null && r !== void 0 && r.defaultProps ? de(de({}, e.type.defaultProps), e.props) : e.props, f = o.stroke, s = o.fill, d;
  switch (l) {
    case "Line":
      d = f;
      break;
    case "Area":
    case "Radar":
      d = f && f !== "none" ? f : s;
      break;
    default:
      d = s;
      break;
  }
  return d;
}, fI = function(e) {
  var r = e.barSize, a = e.totalSize, l = e.stackGroups, o = l === void 0 ? {} : l;
  if (!o)
    return {};
  for (var f = {}, s = Object.keys(o), d = 0, y = s.length; d < y; d++)
    for (var m = o[s[d]].stackGroups, p = Object.keys(m), g = 0, S = p.length; g < S; g++) {
      var x = m[p[g]], O = x.items, _ = x.cateAxisId, T = O.filter(function(j) {
        return Lr(j.type).indexOf("Bar") >= 0;
      });
      if (T && T.length) {
        var E = T[0].type.defaultProps, C = E !== void 0 ? de(de({}, E), T[0].props) : T[0].props, N = C.barSize, A = C[_];
        f[A] || (f[A] = []);
        var w = qt(N) ? r : N;
        f[A].push({
          item: T[0],
          stackList: T.slice(1),
          barSize: qt(w) ? void 0 : Si(w, a, 0)
        });
      }
    }
  return f;
}, sI = function(e) {
  var r = e.barGap, a = e.barCategoryGap, l = e.bandSize, o = e.sizeList, f = o === void 0 ? [] : o, s = e.maxBarSize, d = f.length;
  if (d < 1) return null;
  var y = Si(r, l, 0, !0), m, p = [];
  if (f[0].barSize === +f[0].barSize) {
    var g = !1, S = l / d, x = f.reduce(function(N, A) {
      return N + A.barSize || 0;
    }, 0);
    x += (d - 1) * y, x >= l && (x -= (d - 1) * y, y = 0), x >= l && S > 0 && (g = !0, S *= 0.9, x = d * S);
    var O = (l - x) / 2 >> 0, _ = {
      offset: O - y,
      size: 0
    };
    m = f.reduce(function(N, A) {
      var w = {
        item: A.item,
        position: {
          offset: _.offset + _.size + y,
          // @ts-expect-error the type check above does not check for type number explicitly
          size: g ? S : A.barSize
        }
      }, j = [].concat(CM(N), [w]);
      return _ = j[j.length - 1].position, A.stackList && A.stackList.length && A.stackList.forEach(function(D) {
        j.push({
          item: D,
          position: _
        });
      }), j;
    }, p);
  } else {
    var T = Si(a, l, 0, !0);
    l - 2 * T - (d - 1) * y <= 0 && (y = 0);
    var E = (l - 2 * T - (d - 1) * y) / d;
    E > 1 && (E >>= 0);
    var C = s === +s ? Math.min(E, s) : E;
    m = f.reduce(function(N, A, w) {
      var j = [].concat(CM(N), [{
        item: A.item,
        position: {
          offset: T + (E + y) * w + (E - C) / 2,
          size: C
        }
      }]);
      return A.stackList && A.stackList.length && A.stackList.forEach(function(D) {
        j.push({
          item: D,
          position: j[j.length - 1].position
        });
      }), j;
    }, p);
  }
  return m;
}, hI = function(e, r, a, l) {
  var o = a.children, f = a.width, s = a.margin, d = f - (s.left || 0) - (s.right || 0), y = $D({
    children: o,
    legendWidth: d
  });
  if (y) {
    var m = l || {}, p = m.width, g = m.height, S = y.align, x = y.verticalAlign, O = y.layout;
    if ((O === "vertical" || O === "horizontal" && x === "middle") && S !== "center" && ct(e[S]))
      return de(de({}, e), {}, Du({}, S, e[S] + (p || 0)));
    if ((O === "horizontal" || O === "vertical" && S === "center") && x !== "middle" && ct(e[x]))
      return de(de({}, e), {}, Du({}, x, e[x] + (g || 0)));
  }
  return e;
}, dI = function(e, r, a) {
  return qt(r) ? !0 : e === "horizontal" ? r === "yAxis" : e === "vertical" || a === "x" ? r === "xAxis" : a === "y" ? r === "yAxis" : !0;
}, UD = function(e, r, a, l, o) {
  var f = r.props.children, s = Fn(f, Ch).filter(function(y) {
    return dI(l, o, y.props.direction);
  });
  if (s && s.length) {
    var d = s.map(function(y) {
      return y.props.dataKey;
    });
    return e.reduce(function(y, m) {
      var p = On(m, a);
      if (qt(p)) return y;
      var g = Array.isArray(p) ? [Th(p), Ma(p)] : [p, p], S = d.reduce(function(x, O) {
        var _ = On(m, O, 0), T = g[0] - Math.abs(Array.isArray(_) ? _[0] : _), E = g[1] + Math.abs(Array.isArray(_) ? _[1] : _);
        return [Math.min(T, x[0]), Math.max(E, x[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(S[0], y[0]), Math.max(S[1], y[1])];
    }, [1 / 0, -1 / 0]);
  }
  return null;
}, vI = function(e, r, a, l, o) {
  var f = r.map(function(s) {
    return UD(e, s, a, o, l);
  }).filter(function(s) {
    return !qt(s);
  });
  return f && f.length ? f.reduce(function(s, d) {
    return [Math.min(s[0], d[0]), Math.max(s[1], d[1])];
  }, [1 / 0, -1 / 0]) : null;
}, LD = function(e, r, a, l, o) {
  var f = r.map(function(d) {
    var y = d.props.dataKey;
    return a === "number" && y && UD(e, d, y, l) || xo(e, y, a, o);
  });
  if (a === "number")
    return f.reduce(
      // @ts-expect-error if (type === number) means that the domain is numerical type
      // - but this link is missing in the type definition
      function(d, y) {
        return [Math.min(d[0], y[0]), Math.max(d[1], y[1])];
      },
      [1 / 0, -1 / 0]
    );
  var s = {};
  return f.reduce(function(d, y) {
    for (var m = 0, p = y.length; m < p; m++)
      s[y[m]] || (s[y[m]] = !0, d.push(y[m]));
    return d;
  }, []);
}, ID = function(e, r) {
  return e === "horizontal" && r === "xAxis" || e === "vertical" && r === "yAxis" || e === "centric" && r === "angleAxis" || e === "radial" && r === "radiusAxis";
}, HD = function(e, r, a, l) {
  if (l)
    return e.map(function(d) {
      return d.coordinate;
    });
  var o, f, s = e.map(function(d) {
    return d.coordinate === r && (o = !0), d.coordinate === a && (f = !0), d.coordinate;
  });
  return o || s.push(r), f || s.push(a), s;
}, Ur = function(e, r, a) {
  if (!e) return null;
  var l = e.scale, o = e.duplicateDomain, f = e.type, s = e.range, d = e.realScaleType === "scaleBand" ? l.bandwidth() / 2 : 2, y = (r || a) && f === "category" && l.bandwidth ? l.bandwidth() / d : 0;
  if (y = e.axisType === "angleAxis" && (s == null ? void 0 : s.length) >= 2 ? Qn(s[0] - s[1]) * 2 * y : y, r && (e.ticks || e.niceTicks)) {
    var m = (e.ticks || e.niceTicks).map(function(p) {
      var g = o ? o.indexOf(p) : p;
      return {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: l(g) + y,
        value: p,
        offset: y
      };
    });
    return m.filter(function(p) {
      return !al(p.coordinate);
    });
  }
  return e.isCategorical && e.categoricalDomain ? e.categoricalDomain.map(function(p, g) {
    return {
      coordinate: l(p) + y,
      value: p,
      index: g,
      offset: y
    };
  }) : l.ticks && !a ? l.ticks(e.tickCount).map(function(p) {
    return {
      coordinate: l(p) + y,
      value: p,
      offset: y
    };
  }) : l.domain().map(function(p, g) {
    return {
      coordinate: l(p) + y,
      value: o ? o[p] : p,
      index: g,
      offset: y
    };
  });
}, Wg = /* @__PURE__ */ new WeakMap(), ts = function(e, r) {
  if (typeof r != "function")
    return e;
  Wg.has(e) || Wg.set(e, /* @__PURE__ */ new WeakMap());
  var a = Wg.get(e);
  if (a.has(r))
    return a.get(r);
  var l = function() {
    e.apply(void 0, arguments), r.apply(void 0, arguments);
  };
  return a.set(r, l), l;
}, yI = function(e, r, a) {
  var l = e.scale, o = e.type, f = e.layout, s = e.axisType;
  if (l === "auto")
    return f === "radial" && s === "radiusAxis" ? {
      scale: Bo(),
      realScaleType: "band"
    } : f === "radial" && s === "angleAxis" ? {
      scale: js(),
      realScaleType: "linear"
    } : o === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !a) ? {
      scale: Oo(),
      realScaleType: "point"
    } : o === "category" ? {
      scale: Bo(),
      realScaleType: "band"
    } : {
      scale: js(),
      realScaleType: "linear"
    };
  if (_i(l)) {
    var d = "scale".concat(fh(l));
    return {
      scale: (yM[d] || Oo)(),
      realScaleType: yM[d] ? d : "point"
    };
  }
  return Et(l) ? {
    scale: l
  } : {
    scale: Oo(),
    realScaleType: "point"
  };
}, NM = 1e-4, pI = function(e) {
  var r = e.domain();
  if (!(!r || r.length <= 2)) {
    var a = r.length, l = e.range(), o = Math.min(l[0], l[1]) - NM, f = Math.max(l[0], l[1]) + NM, s = e(r[0]), d = e(r[a - 1]);
    (s < o || s > f || d < o || d > f) && e.domain([r[0], r[a - 1]]);
  }
}, mI = function(e, r) {
  if (!e)
    return null;
  for (var a = 0, l = e.length; a < l; a++)
    if (e[a].item === r)
      return e[a].position;
  return null;
}, gI = function(e, r) {
  if (!r || r.length !== 2 || !ct(r[0]) || !ct(r[1]))
    return e;
  var a = Math.min(r[0], r[1]), l = Math.max(r[0], r[1]), o = [e[0], e[1]];
  return (!ct(e[0]) || e[0] < a) && (o[0] = a), (!ct(e[1]) || e[1] > l) && (o[1] = l), o[0] > l && (o[0] = l), o[1] < a && (o[1] = a), o;
}, bI = function(e) {
  var r = e.length;
  if (!(r <= 0))
    for (var a = 0, l = e[0].length; a < l; ++a)
      for (var o = 0, f = 0, s = 0; s < r; ++s) {
        var d = al(e[s][a][1]) ? e[s][a][0] : e[s][a][1];
        d >= 0 ? (e[s][a][0] = o, e[s][a][1] = o + d, o = e[s][a][1]) : (e[s][a][0] = f, e[s][a][1] = f + d, f = e[s][a][1]);
      }
}, _I = function(e) {
  var r = e.length;
  if (!(r <= 0))
    for (var a = 0, l = e[0].length; a < l; ++a)
      for (var o = 0, f = 0; f < r; ++f) {
        var s = al(e[f][a][1]) ? e[f][a][0] : e[f][a][1];
        s >= 0 ? (e[f][a][0] = o, e[f][a][1] = o + s, o = e[f][a][1]) : (e[f][a][0] = 0, e[f][a][1] = 0);
      }
}, SI = {
  sign: bI,
  // @ts-expect-error definitelytyped types are incorrect
  expand: K4,
  // @ts-expect-error definitelytyped types are incorrect
  none: Ru,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: Z4,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: Q4,
  positive: _I
}, OI = function(e, r, a) {
  var l = r.map(function(s) {
    return s.props.dataKey;
  }), o = SI[a], f = V4().keys(l).value(function(s, d) {
    return +On(s, d, 0);
  }).order(B0).offset(o);
  return f(e);
}, xI = function(e, r, a, l, o, f) {
  if (!e)
    return null;
  var s = f ? r.reverse() : r, d = {}, y = s.reduce(function(p, g) {
    var S, x = (S = g.type) !== null && S !== void 0 && S.defaultProps ? de(de({}, g.type.defaultProps), g.props) : g.props, O = x.stackId, _ = x.hide;
    if (_)
      return p;
    var T = x[a], E = p[T] || {
      hasStack: !1,
      stackGroups: {}
    };
    if (Ae(O)) {
      var C = E.stackGroups[O] || {
        numericAxisId: a,
        cateAxisId: l,
        items: []
      };
      C.items.push(g), E.hasStack = !0, E.stackGroups[O] = C;
    } else
      E.stackGroups[fc("_stackId_")] = {
        numericAxisId: a,
        cateAxisId: l,
        items: [g]
      };
    return de(de({}, p), {}, Du({}, T, E));
  }, d), m = {};
  return Object.keys(y).reduce(function(p, g) {
    var S = y[g];
    if (S.hasStack) {
      var x = {};
      S.stackGroups = Object.keys(S.stackGroups).reduce(function(O, _) {
        var T = S.stackGroups[_];
        return de(de({}, O), {}, Du({}, _, {
          numericAxisId: a,
          cateAxisId: l,
          items: T.items,
          stackedData: OI(e, T.items, o)
        }));
      }, x);
    }
    return de(de({}, p), {}, Du({}, g, S));
  }, m);
}, AI = function(e, r) {
  var a = r.realScaleType, l = r.type, o = r.tickCount, f = r.originalDomain, s = r.allowDecimals, d = a || r.scale;
  if (d !== "auto" && d !== "linear")
    return null;
  if (o && l === "number" && f && (f[0] === "auto" || f[1] === "auto")) {
    var y = e.domain();
    if (!y.length)
      return null;
    var m = qL(y, o, s);
    return e.domain([Th(m), Ma(m)]), {
      niceTicks: m
    };
  }
  if (o && l === "number") {
    var p = e.domain(), g = zL(p, o, s);
    return {
      niceTicks: g
    };
  }
  return null;
};
function DM(t) {
  var e = t.axis, r = t.ticks, a = t.bandSize, l = t.entry, o = t.index, f = t.dataKey;
  if (e.type === "category") {
    if (!e.allowDuplicatedCategory && e.dataKey && !qt(l[e.dataKey])) {
      var s = us(r, "value", l[e.dataKey]);
      if (s)
        return s.coordinate + a / 2;
    }
    return r[o] ? r[o].coordinate + a / 2 : null;
  }
  var d = On(l, qt(f) ? e.dataKey : f);
  return qt(d) ? null : e.scale(d);
}
var RM = function(e) {
  var r = e.axis, a = e.ticks, l = e.offset, o = e.bandSize, f = e.entry, s = e.index;
  if (r.type === "category")
    return a[s] ? a[s].coordinate + l : null;
  var d = On(f, r.dataKey, r.domain[s]);
  return qt(d) ? null : r.scale(d) - o / 2 + l;
}, wI = function(e) {
  var r = e.numericAxis, a = r.scale.domain();
  if (r.type === "number") {
    var l = Math.min(a[0], a[1]), o = Math.max(a[0], a[1]);
    return l <= 0 && o >= 0 ? 0 : o < 0 ? o : l;
  }
  return a[0];
}, TI = function(e, r) {
  var a, l = (a = e.type) !== null && a !== void 0 && a.defaultProps ? de(de({}, e.type.defaultProps), e.props) : e.props, o = l.stackId;
  if (Ae(o)) {
    var f = r[o];
    if (f) {
      var s = f.items.indexOf(e);
      return s >= 0 ? f.stackedData[s] : null;
    }
  }
  return null;
}, EI = function(e) {
  return e.reduce(function(r, a) {
    return [Th(a.concat([r[0]]).filter(ct)), Ma(a.concat([r[1]]).filter(ct))];
  }, [1 / 0, -1 / 0]);
}, GD = function(e, r, a) {
  return Object.keys(e).reduce(function(l, o) {
    var f = e[o], s = f.stackedData, d = s.reduce(function(y, m) {
      var p = EI(m.slice(r, a + 1));
      return [Math.min(y[0], p[0]), Math.max(y[1], p[1])];
    }, [1 / 0, -1 / 0]);
    return [Math.min(d[0], l[0]), Math.max(d[1], l[1])];
  }, [1 / 0, -1 / 0]).map(function(l) {
    return l === 1 / 0 || l === -1 / 0 ? 0 : l;
  });
}, PM = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, qM = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, cb = function(e, r, a) {
  if (Et(e))
    return e(r, a);
  if (!Array.isArray(e))
    return r;
  var l = [];
  if (ct(e[0]))
    l[0] = a ? e[0] : Math.min(e[0], r[0]);
  else if (PM.test(e[0])) {
    var o = +PM.exec(e[0])[1];
    l[0] = r[0] - o;
  } else Et(e[0]) ? l[0] = e[0](r[0]) : l[0] = r[0];
  if (ct(e[1]))
    l[1] = a ? e[1] : Math.max(e[1], r[1]);
  else if (qM.test(e[1])) {
    var f = +qM.exec(e[1])[1];
    l[1] = r[1] + f;
  } else Et(e[1]) ? l[1] = e[1](r[1]) : l[1] = r[1];
  return l;
}, Ps = function(e, r, a) {
  if (e && e.scale && e.scale.bandwidth) {
    var l = e.scale.bandwidth();
    if (!a || l > 0)
      return l;
  }
  if (e && r && r.length >= 2) {
    for (var o = m1(r, function(p) {
      return p.coordinate;
    }), f = 1 / 0, s = 1, d = o.length; s < d; s++) {
      var y = o[s], m = o[s - 1];
      f = Math.min((y.coordinate || 0) - (m.coordinate || 0), f);
    }
    return f === 1 / 0 ? 0 : f;
  }
  return a ? void 0 : 0;
}, zM = function(e, r, a) {
  return !e || !e.length || $o(e, $n(a, "type.defaultProps.domain")) ? r : e;
}, kD = function(e, r) {
  var a = e.type.defaultProps ? de(de({}, e.type.defaultProps), e.props) : e.props, l = a.dataKey, o = a.name, f = a.unit, s = a.formatter, d = a.tooltipType, y = a.chartType, m = a.hide;
  return de(de({}, Dt(e, !1)), {}, {
    dataKey: l,
    unit: f,
    formatter: s,
    name: o || l,
    color: Y1(e),
    value: On(r, l),
    type: d,
    payload: r,
    chartType: y,
    hide: m
  });
};
function Go(t) {
  "@babel/helpers - typeof";
  return Go = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Go(t);
}
function BM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function $M(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? BM(Object(r), !0).forEach(function(a) {
      MI(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : BM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function MI(t, e, r) {
  return e = CI(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function CI(t) {
  var e = jI(t, "string");
  return Go(e) == "symbol" ? e : e + "";
}
function jI(t, e) {
  if (Go(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Go(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var qs = Math.PI / 180, NI = function(e) {
  return e * 180 / Math.PI;
}, He = function(e, r, a, l) {
  return {
    x: e + Math.cos(-qs * l) * a,
    y: r + Math.sin(-qs * l) * a
  };
}, DI = function(e, r) {
  var a = e.x, l = e.y, o = r.x, f = r.y;
  return Math.sqrt(Math.pow(a - o, 2) + Math.pow(l - f, 2));
}, RI = function(e, r) {
  var a = e.x, l = e.y, o = r.cx, f = r.cy, s = DI({
    x: a,
    y: l
  }, {
    x: o,
    y: f
  });
  if (s <= 0)
    return {
      radius: s
    };
  var d = (a - o) / s, y = Math.acos(d);
  return l > f && (y = 2 * Math.PI - y), {
    radius: s,
    angle: NI(y),
    angleInRadian: y
  };
}, PI = function(e) {
  var r = e.startAngle, a = e.endAngle, l = Math.floor(r / 360), o = Math.floor(a / 360), f = Math.min(l, o);
  return {
    startAngle: r - f * 360,
    endAngle: a - f * 360
  };
}, qI = function(e, r) {
  var a = r.startAngle, l = r.endAngle, o = Math.floor(a / 360), f = Math.floor(l / 360), s = Math.min(o, f);
  return e + s * 360;
}, UM = function(e, r) {
  var a = e.x, l = e.y, o = RI({
    x: a,
    y: l
  }, r), f = o.radius, s = o.angle, d = r.innerRadius, y = r.outerRadius;
  if (f < d || f > y)
    return !1;
  if (f === 0)
    return !0;
  var m = PI(r), p = m.startAngle, g = m.endAngle, S = s, x;
  if (p <= g) {
    for (; S > g; )
      S -= 360;
    for (; S < p; )
      S += 360;
    x = S >= p && S <= g;
  } else {
    for (; S > p; )
      S -= 360;
    for (; S < g; )
      S += 360;
    x = S >= g && S <= p;
  }
  return x ? $M($M({}, r), {}, {
    radius: f,
    angle: qI(S, r)
  }) : null;
};
function ko(t) {
  "@babel/helpers - typeof";
  return ko = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ko(t);
}
var zI = ["offset"];
function BI(t) {
  return II(t) || LI(t) || UI(t) || $I();
}
function $I() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function UI(t, e) {
  if (t) {
    if (typeof t == "string") return fb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return fb(t, e);
  }
}
function LI(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function II(t) {
  if (Array.isArray(t)) return fb(t);
}
function fb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function HI(t, e) {
  if (t == null) return {};
  var r = GI(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function GI(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function LM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function xe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? LM(Object(r), !0).forEach(function(a) {
      kI(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : LM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function kI(t, e, r) {
  return e = YI(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function YI(t) {
  var e = XI(t, "string");
  return ko(e) == "symbol" ? e : e + "";
}
function XI(t, e) {
  if (ko(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (ko(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Yo() {
  return Yo = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Yo.apply(this, arguments);
}
var VI = function(e) {
  var r = e.value, a = e.formatter, l = qt(e.children) ? r : e.children;
  return Et(a) ? a(l) : l;
}, KI = function(e, r) {
  var a = Qn(r - e), l = Math.min(Math.abs(r - e), 360);
  return a * l;
}, ZI = function(e, r, a) {
  var l = e.position, o = e.viewBox, f = e.offset, s = e.className, d = o, y = d.cx, m = d.cy, p = d.innerRadius, g = d.outerRadius, S = d.startAngle, x = d.endAngle, O = d.clockWise, _ = (p + g) / 2, T = KI(S, x), E = T >= 0 ? 1 : -1, C, N;
  l === "insideStart" ? (C = S + E * f, N = O) : l === "insideEnd" ? (C = x - E * f, N = !O) : l === "end" && (C = x + E * f, N = O), N = T <= 0 ? N : !N;
  var A = He(y, m, _, C), w = He(y, m, _, C + (N ? 1 : -1) * 359), j = "M".concat(A.x, ",").concat(A.y, `
    A`).concat(_, ",").concat(_, ",0,1,").concat(N ? 0 : 1, `,
    `).concat(w.x, ",").concat(w.y), D = qt(e.id) ? fc("recharts-radial-line-") : e.id;
  return /* @__PURE__ */ B.createElement("text", Yo({}, a, {
    dominantBaseline: "central",
    className: $t("recharts-radial-bar-label", s)
  }), /* @__PURE__ */ B.createElement("defs", null, /* @__PURE__ */ B.createElement("path", {
    id: D,
    d: j
  })), /* @__PURE__ */ B.createElement("textPath", {
    xlinkHref: "#".concat(D)
  }, r));
}, QI = function(e) {
  var r = e.viewBox, a = e.offset, l = e.position, o = r, f = o.cx, s = o.cy, d = o.innerRadius, y = o.outerRadius, m = o.startAngle, p = o.endAngle, g = (m + p) / 2;
  if (l === "outside") {
    var S = He(f, s, y + a, g), x = S.x, O = S.y;
    return {
      x,
      y: O,
      textAnchor: x >= f ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (l === "center")
    return {
      x: f,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (l === "centerTop")
    return {
      x: f,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (l === "centerBottom")
    return {
      x: f,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var _ = (d + y) / 2, T = He(f, s, _, g), E = T.x, C = T.y;
  return {
    x: E,
    y: C,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, FI = function(e) {
  var r = e.viewBox, a = e.parentViewBox, l = e.offset, o = e.position, f = r, s = f.x, d = f.y, y = f.width, m = f.height, p = m >= 0 ? 1 : -1, g = p * l, S = p > 0 ? "end" : "start", x = p > 0 ? "start" : "end", O = y >= 0 ? 1 : -1, _ = O * l, T = O > 0 ? "end" : "start", E = O > 0 ? "start" : "end";
  if (o === "top") {
    var C = {
      x: s + y / 2,
      y: d - p * l,
      textAnchor: "middle",
      verticalAnchor: S
    };
    return xe(xe({}, C), a ? {
      height: Math.max(d - a.y, 0),
      width: y
    } : {});
  }
  if (o === "bottom") {
    var N = {
      x: s + y / 2,
      y: d + m + g,
      textAnchor: "middle",
      verticalAnchor: x
    };
    return xe(xe({}, N), a ? {
      height: Math.max(a.y + a.height - (d + m), 0),
      width: y
    } : {});
  }
  if (o === "left") {
    var A = {
      x: s - _,
      y: d + m / 2,
      textAnchor: T,
      verticalAnchor: "middle"
    };
    return xe(xe({}, A), a ? {
      width: Math.max(A.x - a.x, 0),
      height: m
    } : {});
  }
  if (o === "right") {
    var w = {
      x: s + y + _,
      y: d + m / 2,
      textAnchor: E,
      verticalAnchor: "middle"
    };
    return xe(xe({}, w), a ? {
      width: Math.max(a.x + a.width - w.x, 0),
      height: m
    } : {});
  }
  var j = a ? {
    width: y,
    height: m
  } : {};
  return o === "insideLeft" ? xe({
    x: s + _,
    y: d + m / 2,
    textAnchor: E,
    verticalAnchor: "middle"
  }, j) : o === "insideRight" ? xe({
    x: s + y - _,
    y: d + m / 2,
    textAnchor: T,
    verticalAnchor: "middle"
  }, j) : o === "insideTop" ? xe({
    x: s + y / 2,
    y: d + g,
    textAnchor: "middle",
    verticalAnchor: x
  }, j) : o === "insideBottom" ? xe({
    x: s + y / 2,
    y: d + m - g,
    textAnchor: "middle",
    verticalAnchor: S
  }, j) : o === "insideTopLeft" ? xe({
    x: s + _,
    y: d + g,
    textAnchor: E,
    verticalAnchor: x
  }, j) : o === "insideTopRight" ? xe({
    x: s + y - _,
    y: d + g,
    textAnchor: T,
    verticalAnchor: x
  }, j) : o === "insideBottomLeft" ? xe({
    x: s + _,
    y: d + m - g,
    textAnchor: E,
    verticalAnchor: S
  }, j) : o === "insideBottomRight" ? xe({
    x: s + y - _,
    y: d + m - g,
    textAnchor: T,
    verticalAnchor: S
  }, j) : rl(o) && (ct(o.x) || hi(o.x)) && (ct(o.y) || hi(o.y)) ? xe({
    x: s + Si(o.x, y),
    y: d + Si(o.y, m),
    textAnchor: "end",
    verticalAnchor: "end"
  }, j) : xe({
    x: s + y / 2,
    y: d + m / 2,
    textAnchor: "middle",
    verticalAnchor: "middle"
  }, j);
}, WI = function(e) {
  return "cx" in e && ct(e.cx);
};
function Ve(t) {
  var e = t.offset, r = e === void 0 ? 5 : e, a = HI(t, zI), l = xe({
    offset: r
  }, a), o = l.viewBox, f = l.position, s = l.value, d = l.children, y = l.content, m = l.className, p = m === void 0 ? "" : m, g = l.textBreakAll;
  if (!o || qt(s) && qt(d) && !/* @__PURE__ */ ot.isValidElement(y) && !Et(y))
    return null;
  if (/* @__PURE__ */ ot.isValidElement(y))
    return /* @__PURE__ */ ot.cloneElement(y, l);
  var S;
  if (Et(y)) {
    if (S = /* @__PURE__ */ ot.createElement(y, l), /* @__PURE__ */ ot.isValidElement(S))
      return S;
  } else
    S = VI(l);
  var x = WI(o), O = Dt(l, !0);
  if (x && (f === "insideStart" || f === "insideEnd" || f === "end"))
    return ZI(l, S, O);
  var _ = x ? QI(l) : FI(l);
  return /* @__PURE__ */ B.createElement(bs, Yo({
    className: $t("recharts-label", p)
  }, O, _, {
    breakAll: g
  }), S);
}
Ve.displayName = "Label";
var YD = function(e) {
  var r = e.cx, a = e.cy, l = e.angle, o = e.startAngle, f = e.endAngle, s = e.r, d = e.radius, y = e.innerRadius, m = e.outerRadius, p = e.x, g = e.y, S = e.top, x = e.left, O = e.width, _ = e.height, T = e.clockWise, E = e.labelViewBox;
  if (E)
    return E;
  if (ct(O) && ct(_)) {
    if (ct(p) && ct(g))
      return {
        x: p,
        y: g,
        width: O,
        height: _
      };
    if (ct(S) && ct(x))
      return {
        x: S,
        y: x,
        width: O,
        height: _
      };
  }
  return ct(p) && ct(g) ? {
    x: p,
    y: g,
    width: 0,
    height: 0
  } : ct(r) && ct(a) ? {
    cx: r,
    cy: a,
    startAngle: o || l || 0,
    endAngle: f || l || 0,
    innerRadius: y || 0,
    outerRadius: m || d || s || 0,
    clockWise: T
  } : e.viewBox ? e.viewBox : {};
}, JI = function(e, r) {
  return e ? e === !0 ? /* @__PURE__ */ B.createElement(Ve, {
    key: "label-implicit",
    viewBox: r
  }) : Ae(e) ? /* @__PURE__ */ B.createElement(Ve, {
    key: "label-implicit",
    viewBox: r,
    value: e
  }) : /* @__PURE__ */ ot.isValidElement(e) ? e.type === Ve ? /* @__PURE__ */ ot.cloneElement(e, {
    key: "label-implicit",
    viewBox: r
  }) : /* @__PURE__ */ B.createElement(Ve, {
    key: "label-implicit",
    content: e,
    viewBox: r
  }) : Et(e) ? /* @__PURE__ */ B.createElement(Ve, {
    key: "label-implicit",
    content: e,
    viewBox: r
  }) : rl(e) ? /* @__PURE__ */ B.createElement(Ve, Yo({
    viewBox: r
  }, e, {
    key: "label-implicit"
  })) : null : null;
}, tH = function(e, r) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!e || !e.children && a && !e.label)
    return null;
  var l = e.children, o = YD(e), f = Fn(l, Ve).map(function(d, y) {
    return /* @__PURE__ */ ot.cloneElement(d, {
      viewBox: r || o,
      // eslint-disable-next-line react/no-array-index-key
      key: "label-".concat(y)
    });
  });
  if (!a)
    return f;
  var s = JI(e.label, r || o);
  return [s].concat(BI(f));
};
Ve.parseViewBox = YD;
Ve.renderCallByParent = tH;
var Jg, IM;
function eH() {
  if (IM) return Jg;
  IM = 1;
  function t(e) {
    var r = e == null ? 0 : e.length;
    return r ? e[r - 1] : void 0;
  }
  return Jg = t, Jg;
}
var nH = eH();
const rH = /* @__PURE__ */ ee(nH);
function Xo(t) {
  "@babel/helpers - typeof";
  return Xo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Xo(t);
}
var aH = ["valueAccessor"], iH = ["data", "dataKey", "clockWise", "id", "textBreakAll"];
function uH(t) {
  return fH(t) || cH(t) || oH(t) || lH();
}
function lH() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oH(t, e) {
  if (t) {
    if (typeof t == "string") return sb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return sb(t, e);
  }
}
function cH(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function fH(t) {
  if (Array.isArray(t)) return sb(t);
}
function sb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function zs() {
  return zs = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, zs.apply(this, arguments);
}
function HM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function GM(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? HM(Object(r), !0).forEach(function(a) {
      sH(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : HM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function sH(t, e, r) {
  return e = hH(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function hH(t) {
  var e = dH(t, "string");
  return Xo(e) == "symbol" ? e : e + "";
}
function dH(t, e) {
  if (Xo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Xo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function kM(t, e) {
  if (t == null) return {};
  var r = vH(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function vH(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
var yH = function(e) {
  return Array.isArray(e.value) ? rH(e.value) : e.value;
};
function Na(t) {
  var e = t.valueAccessor, r = e === void 0 ? yH : e, a = kM(t, aH), l = a.data, o = a.dataKey, f = a.clockWise, s = a.id, d = a.textBreakAll, y = kM(a, iH);
  return !l || !l.length ? null : /* @__PURE__ */ B.createElement(fe, {
    className: "recharts-label-list"
  }, l.map(function(m, p) {
    var g = qt(o) ? r(m, p) : On(m && m.payload, o), S = qt(s) ? {} : {
      id: "".concat(s, "-").concat(p)
    };
    return /* @__PURE__ */ B.createElement(Ve, zs({}, Dt(m, !0), y, S, {
      parentViewBox: m.parentViewBox,
      value: g,
      textBreakAll: d,
      viewBox: Ve.parseViewBox(qt(f) ? m : GM(GM({}, m), {}, {
        clockWise: f
      })),
      key: "label-".concat(p),
      index: p
    }));
  }));
}
Na.displayName = "LabelList";
function pH(t, e) {
  return t ? t === !0 ? /* @__PURE__ */ B.createElement(Na, {
    key: "labelList-implicit",
    data: e
  }) : /* @__PURE__ */ B.isValidElement(t) || Et(t) ? /* @__PURE__ */ B.createElement(Na, {
    key: "labelList-implicit",
    data: e,
    content: t
  }) : rl(t) ? /* @__PURE__ */ B.createElement(Na, zs({
    data: e
  }, t, {
    key: "labelList-implicit"
  })) : null : null;
}
function mH(t, e) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!t || !t.children && r && !t.label)
    return null;
  var a = t.children, l = Fn(a, Na).map(function(f, s) {
    return /* @__PURE__ */ ot.cloneElement(f, {
      data: e,
      // eslint-disable-next-line react/no-array-index-key
      key: "labelList-".concat(s)
    });
  });
  if (!r)
    return l;
  var o = pH(t.label, e);
  return [o].concat(uH(l));
}
Na.renderCallByParent = mH;
function Vo(t) {
  "@babel/helpers - typeof";
  return Vo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Vo(t);
}
function hb() {
  return hb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, hb.apply(this, arguments);
}
function YM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function XM(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? YM(Object(r), !0).forEach(function(a) {
      gH(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : YM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function gH(t, e, r) {
  return e = bH(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function bH(t) {
  var e = _H(t, "string");
  return Vo(e) == "symbol" ? e : e + "";
}
function _H(t, e) {
  if (Vo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Vo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var SH = function(e, r) {
  var a = Qn(r - e), l = Math.min(Math.abs(r - e), 359.999);
  return a * l;
}, es = function(e) {
  var r = e.cx, a = e.cy, l = e.radius, o = e.angle, f = e.sign, s = e.isExternal, d = e.cornerRadius, y = e.cornerIsExternal, m = d * (s ? 1 : -1) + l, p = Math.asin(d / m) / qs, g = y ? o : o + f * p, S = He(r, a, m, g), x = He(r, a, l, g), O = y ? o - f * p : o, _ = He(r, a, m * Math.cos(p * qs), O);
  return {
    center: S,
    circleTangency: x,
    lineTangency: _,
    theta: p
  };
}, XD = function(e) {
  var r = e.cx, a = e.cy, l = e.innerRadius, o = e.outerRadius, f = e.startAngle, s = e.endAngle, d = SH(f, s), y = f + d, m = He(r, a, o, f), p = He(r, a, o, y), g = "M ".concat(m.x, ",").concat(m.y, `
    A `).concat(o, ",").concat(o, `,0,
    `).concat(+(Math.abs(d) > 180), ",").concat(+(f > y), `,
    `).concat(p.x, ",").concat(p.y, `
  `);
  if (l > 0) {
    var S = He(r, a, l, f), x = He(r, a, l, y);
    g += "L ".concat(x.x, ",").concat(x.y, `
            A `).concat(l, ",").concat(l, `,0,
            `).concat(+(Math.abs(d) > 180), ",").concat(+(f <= y), `,
            `).concat(S.x, ",").concat(S.y, " Z");
  } else
    g += "L ".concat(r, ",").concat(a, " Z");
  return g;
}, OH = function(e) {
  var r = e.cx, a = e.cy, l = e.innerRadius, o = e.outerRadius, f = e.cornerRadius, s = e.forceCornerRadius, d = e.cornerIsExternal, y = e.startAngle, m = e.endAngle, p = Qn(m - y), g = es({
    cx: r,
    cy: a,
    radius: o,
    angle: y,
    sign: p,
    cornerRadius: f,
    cornerIsExternal: d
  }), S = g.circleTangency, x = g.lineTangency, O = g.theta, _ = es({
    cx: r,
    cy: a,
    radius: o,
    angle: m,
    sign: -p,
    cornerRadius: f,
    cornerIsExternal: d
  }), T = _.circleTangency, E = _.lineTangency, C = _.theta, N = d ? Math.abs(y - m) : Math.abs(y - m) - O - C;
  if (N < 0)
    return s ? "M ".concat(x.x, ",").concat(x.y, `
        a`).concat(f, ",").concat(f, ",0,0,1,").concat(f * 2, `,0
        a`).concat(f, ",").concat(f, ",0,0,1,").concat(-f * 2, `,0
      `) : XD({
      cx: r,
      cy: a,
      innerRadius: l,
      outerRadius: o,
      startAngle: y,
      endAngle: m
    });
  var A = "M ".concat(x.x, ",").concat(x.y, `
    A`).concat(f, ",").concat(f, ",0,0,").concat(+(p < 0), ",").concat(S.x, ",").concat(S.y, `
    A`).concat(o, ",").concat(o, ",0,").concat(+(N > 180), ",").concat(+(p < 0), ",").concat(T.x, ",").concat(T.y, `
    A`).concat(f, ",").concat(f, ",0,0,").concat(+(p < 0), ",").concat(E.x, ",").concat(E.y, `
  `);
  if (l > 0) {
    var w = es({
      cx: r,
      cy: a,
      radius: l,
      angle: y,
      sign: p,
      isExternal: !0,
      cornerRadius: f,
      cornerIsExternal: d
    }), j = w.circleTangency, D = w.lineTangency, z = w.theta, K = es({
      cx: r,
      cy: a,
      radius: l,
      angle: m,
      sign: -p,
      isExternal: !0,
      cornerRadius: f,
      cornerIsExternal: d
    }), I = K.circleTangency, $ = K.lineTangency, Z = K.theta, W = d ? Math.abs(y - m) : Math.abs(y - m) - z - Z;
    if (W < 0 && f === 0)
      return "".concat(A, "L").concat(r, ",").concat(a, "Z");
    A += "L".concat($.x, ",").concat($.y, `
      A`).concat(f, ",").concat(f, ",0,0,").concat(+(p < 0), ",").concat(I.x, ",").concat(I.y, `
      A`).concat(l, ",").concat(l, ",0,").concat(+(W > 180), ",").concat(+(p > 0), ",").concat(j.x, ",").concat(j.y, `
      A`).concat(f, ",").concat(f, ",0,0,").concat(+(p < 0), ",").concat(D.x, ",").concat(D.y, "Z");
  } else
    A += "L".concat(r, ",").concat(a, "Z");
  return A;
}, xH = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, VD = function(e) {
  var r = XM(XM({}, xH), e), a = r.cx, l = r.cy, o = r.innerRadius, f = r.outerRadius, s = r.cornerRadius, d = r.forceCornerRadius, y = r.cornerIsExternal, m = r.startAngle, p = r.endAngle, g = r.className;
  if (f < o || m === p)
    return null;
  var S = $t("recharts-sector", g), x = f - o, O = Si(s, x, 0, !0), _;
  return O > 0 && Math.abs(m - p) < 360 ? _ = OH({
    cx: a,
    cy: l,
    innerRadius: o,
    outerRadius: f,
    cornerRadius: Math.min(O, x / 2),
    forceCornerRadius: d,
    cornerIsExternal: y,
    startAngle: m,
    endAngle: p
  }) : _ = XD({
    cx: a,
    cy: l,
    innerRadius: o,
    outerRadius: f,
    startAngle: m,
    endAngle: p
  }), /* @__PURE__ */ B.createElement("path", hb({}, Dt(r, !0), {
    className: S,
    d: _,
    role: "img"
  }));
};
function Ko(t) {
  "@babel/helpers - typeof";
  return Ko = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ko(t);
}
function db() {
  return db = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, db.apply(this, arguments);
}
function VM(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function KM(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? VM(Object(r), !0).forEach(function(a) {
      AH(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : VM(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function AH(t, e, r) {
  return e = wH(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function wH(t) {
  var e = TH(t, "string");
  return Ko(e) == "symbol" ? e : e + "";
}
function TH(t, e) {
  if (Ko(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Ko(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ZM = {
  curveBasisClosed: z4,
  curveBasisOpen: B4,
  curveBasis: q4,
  curveBumpX: S4,
  curveBumpY: O4,
  curveLinearClosed: $4,
  curveLinear: hh,
  curveMonotoneX: U4,
  curveMonotoneY: L4,
  curveNatural: I4,
  curveStep: H4,
  curveStepAfter: k4,
  curveStepBefore: G4
}, ns = function(e) {
  return e.x === +e.x && e.y === +e.y;
}, ho = function(e) {
  return e.x;
}, vo = function(e) {
  return e.y;
}, EH = function(e, r) {
  if (Et(e))
    return e;
  var a = "curve".concat(fh(e));
  return (a === "curveMonotone" || a === "curveBump") && r ? ZM["".concat(a).concat(r === "vertical" ? "Y" : "X")] : ZM[a] || hh;
}, MH = function(e) {
  var r = e.type, a = r === void 0 ? "linear" : r, l = e.points, o = l === void 0 ? [] : l, f = e.baseLine, s = e.layout, d = e.connectNulls, y = d === void 0 ? !1 : d, m = EH(a, s), p = y ? o.filter(function(O) {
    return ns(O);
  }) : o, g;
  if (Array.isArray(f)) {
    var S = y ? f.filter(function(O) {
      return ns(O);
    }) : f, x = p.map(function(O, _) {
      return KM(KM({}, O), {}, {
        base: S[_]
      });
    });
    return s === "vertical" ? g = Vf().y(vo).x1(ho).x0(function(O) {
      return O.base.x;
    }) : g = Vf().x(ho).y1(vo).y0(function(O) {
      return O.base.y;
    }), g.defined(ns).curve(m), g(x);
  }
  return s === "vertical" && ct(f) ? g = Vf().y(vo).x1(ho).x0(f) : ct(f) ? g = Vf().x(ho).y1(vo).y0(f) : g = $j().x(ho).y(vo), g.defined(ns).curve(m), g(p);
}, Ao = function(e) {
  var r = e.className, a = e.points, l = e.path, o = e.pathRef;
  if ((!a || !a.length) && !l)
    return null;
  var f = a && a.length ? MH(e) : l;
  return /* @__PURE__ */ ot.createElement("path", db({}, Dt(e, !1), ls(e), {
    className: $t("recharts-curve", r),
    d: f,
    ref: o
  }));
}, t0 = { exports: {} }, e0, QM;
function CH() {
  if (QM) return e0;
  QM = 1;
  var t = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return e0 = t, e0;
}
var n0, FM;
function jH() {
  if (FM) return n0;
  FM = 1;
  var t = /* @__PURE__ */ CH();
  function e() {
  }
  function r() {
  }
  return r.resetWarningCache = e, n0 = function() {
    function a(f, s, d, y, m, p) {
      if (p !== t) {
        var g = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw g.name = "Invariant Violation", g;
      }
    }
    a.isRequired = a;
    function l() {
      return a;
    }
    var o = {
      array: a,
      bigint: a,
      bool: a,
      func: a,
      number: a,
      object: a,
      string: a,
      symbol: a,
      any: a,
      arrayOf: l,
      element: a,
      elementType: a,
      instanceOf: l,
      node: a,
      objectOf: l,
      oneOf: l,
      oneOfType: l,
      shape: l,
      exact: l,
      checkPropTypes: r,
      resetWarningCache: e
    };
    return o.PropTypes = o, o;
  }, n0;
}
var WM;
function NH() {
  return WM || (WM = 1, t0.exports = /* @__PURE__ */ jH()()), t0.exports;
}
var DH = /* @__PURE__ */ NH();
const Vt = /* @__PURE__ */ ee(DH), { getOwnPropertyNames: RH, getOwnPropertySymbols: PH } = Object, { hasOwnProperty: qH } = Object.prototype;
function r0(t, e) {
  return function(a, l, o) {
    return t(a, l, o) && e(a, l, o);
  };
}
function yo(t) {
  return function(r, a, l) {
    if (!r || !a || typeof r != "object" || typeof a != "object")
      return t(r, a, l);
    const { cache: o } = l, f = o.get(r), s = o.get(a);
    if (f && s)
      return f === a && s === r;
    o.set(r, a), o.set(a, r);
    const d = t(r, a, l);
    return o.delete(r), o.delete(a), d;
  };
}
function zH(t) {
  return t != null ? t[Symbol.toStringTag] : void 0;
}
function JM(t) {
  return RH(t).concat(PH(t));
}
const BH = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  Object.hasOwn || ((t, e) => qH.call(t, e))
);
function Ci(t, e) {
  return t === e || !t && !e && t !== t && e !== e;
}
const $H = "__v", UH = "__o", LH = "_owner", IH = 64, { getOwnPropertyDescriptor: vb, keys: Bs } = Object, { propertyIsEnumerable: is } = Object.prototype, HH = vb(Object.getPrototypeOf(Int8Array.prototype), Symbol.toStringTag).get;
function GH(t, e) {
  return t.byteLength === e.byteLength && $s(new Uint8Array(t), new Uint8Array(e));
}
function kH(t, e, r) {
  let a = t.length;
  if (e.length !== a)
    return !1;
  for (; a-- > 0; )
    if (!r.equals(t[a], e[a], a, a, t, e, r))
      return !1;
  return !0;
}
function YH(t, e) {
  return t.byteLength === e.byteLength && $s(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
}
function XH(t, e) {
  return Ci(t.getTime(), e.getTime());
}
function VH(t, e, r) {
  if (t.name !== e.name || t.message !== e.message || t.stack !== e.stack)
    return !1;
  const a = t.cause, l = e.cause;
  if (a !== l && !r.equals(a, l, "cause", "cause", t, e, r))
    return !1;
  const o = t.errors, f = e.errors;
  if (o !== f && !r.equals(o, f, "errors", "errors", t, e, r))
    return !1;
  const s = Bs(t), d = Bs(e);
  let y = s.length;
  if (!y && !d.length)
    return !0;
  let m = 0, p;
  for (; y-- > 0; )
    if (p = s[y], !(p === "cause" || p === "errors")) {
      if (p !== d[y] && !is.call(e, p) || !r.equals(t[p], e[p], p, p, t, e, r))
        return !1;
      ++m;
    }
  const g = d.length - m;
  return !g || g === (is.call(e, "cause") ? 1 : 0) + (is.call(e, "errors") ? 1 : 0);
}
function KH(t, e) {
  return t === e;
}
function ZH(t, e, r) {
  return t.name === e.name && t.message === e.message && t.stack === e.stack && xu(t, e, r);
}
function tC(t, e, r) {
  const a = t.size;
  if (a !== e.size)
    return !1;
  if (!a)
    return !0;
  const l = new Array(a), o = t.entries();
  let f, s, d = 0;
  for (; (f = o.next()) && !f.done; ) {
    const y = e.entries();
    let m = !1, p = 0;
    for (; (s = y.next()) && !s.done; ) {
      if (l[p]) {
        p++;
        continue;
      }
      const g = f.value, S = s.value;
      if (r.equals(g[0], S[0], d, p, t, e, r) && r.equals(g[1], S[1], g[0], S[0], t, e, r)) {
        m = l[p] = !0;
        break;
      }
      p++;
    }
    if (!m)
      return !1;
    d++;
  }
  return !0;
}
const QH = Ci;
function FH(t, e, r) {
  const a = Bs(t), l = Bs(e);
  let o = a.length;
  if (l.length !== o)
    return !1;
  const f = o <= IH;
  let s;
  for (; o-- > 0; )
    if (s = a[o], !KD(t, e, s) && (s !== l[o] && !(f ? l.includes(s) : is.call(e, s)) || !r.equals(t[s], e[s], s, s, t, e, r)))
      return !1;
  return !0;
}
function xu(t, e, r) {
  const a = JM(t);
  let l = a.length;
  if (JM(e).length !== l)
    return !1;
  let o, f, s;
  for (; l-- > 0; )
    if (o = a[l], !KD(t, e, o) && (!BH(e, o) || !r.equals(t[o], e[o], o, o, t, e, r)) || (f = vb(t, o), s = vb(e, o), (f || s) && (!f || !s || f.configurable !== s.configurable || f.enumerable !== s.enumerable || f.writable !== s.writable)))
      return !1;
  return !0;
}
function WH(t, e) {
  return Ci(t.valueOf(), e.valueOf());
}
function JH(t, e) {
  return t.source === e.source && t.flags === e.flags;
}
function eC(t, e, r) {
  const a = t.size;
  if (a !== e.size)
    return !1;
  if (!a)
    return !0;
  const l = new Array(a), o = t.values();
  let f, s;
  for (; (f = o.next()) && !f.done; ) {
    const d = e.values();
    let y = !1, m = 0;
    for (; (s = d.next()) && !s.done; ) {
      if (!l[m] && r.equals(f.value, s.value, f.value, s.value, t, e, r)) {
        y = l[m] = !0;
        break;
      }
      m++;
    }
    if (!y)
      return !1;
  }
  return !0;
}
function $s(t, e) {
  let r = t.length;
  if (e.length !== r || t.byteOffset !== e.byteOffset)
    return !1;
  const a = HH.call(t);
  if (a === "Float64Array" || a === "Float32Array" || a === "Float16Array") {
    for (; r-- > 0; )
      if (t[r] !== e[r] && (t[r] === t[r] || e[r] === e[r]))
        return !1;
    return !0;
  }
  for (; r-- > 0; )
    if (t[r] !== e[r])
      return !1;
  return !0;
}
function t7(t, e) {
  return t.href === e.href ? !0 : t.protocol === e.protocol && t.username === e.username && t.password === e.password && t.host === e.host && t.pathname === e.pathname && t.hash === e.hash && e7(t.searchParams, e.searchParams);
}
function e7(t, e) {
  const r = t.toString(), a = e.toString();
  return r === a || nC(r) === nC(a);
}
function nC(t) {
  return t.split("&").sort().join("&");
}
function KD(t, e, r) {
  return (r === LH || r === UH || r === $H) && !!(t.$$typeof || e.$$typeof);
}
const n7 = "[object ArrayBuffer]", r7 = "[object Arguments]", a7 = "[object Boolean]", i7 = "[object DataView]", u7 = "[object Date]", l7 = "[object Error]", o7 = "[object Map]", c7 = "[object Number]", f7 = "[object Object]", s7 = "[object RegExp]", h7 = "[object Set]", d7 = "[object String]", v7 = {
  "[object Int8Array]": !0,
  "[object Uint8Array]": !0,
  "[object Uint8ClampedArray]": !0,
  "[object Int16Array]": !0,
  "[object Uint16Array]": !0,
  "[object Int32Array]": !0,
  "[object Uint32Array]": !0,
  "[object Float16Array]": !0,
  "[object Float32Array]": !0,
  "[object Float64Array]": !0,
  "[object BigInt64Array]": !0,
  "[object BigUint64Array]": !0
}, y7 = "[object URL]", p7 = Object.prototype.toString;
function m7({ areArrayBuffersEqual: t, areArraysEqual: e, areDataViewsEqual: r, areDatesEqual: a, areErrorsEqual: l, areFunctionsEqual: o, areMapsEqual: f, areNumbersEqual: s, areObjectsEqual: d, arePrimitiveWrappersEqual: y, areRegExpsEqual: m, areSetsEqual: p, areTypedArraysEqual: g, areUrlsEqual: S, unknownTagComparators: x }) {
  return function(_, T, E) {
    if (_ === T)
      return !0;
    if (_ == null || T == null)
      return !1;
    const C = typeof _;
    if (C !== typeof T)
      return !1;
    if (C !== "object")
      return C === "number" ? s(_, T, E) : C === "function" ? o(_, T, E) : !1;
    const N = _.constructor;
    if (N !== T.constructor)
      return !1;
    if (N === Object)
      return d(_, T, E);
    if (Array.isArray(_))
      return e(_, T, E);
    if (N === Date)
      return a(_, T, E);
    if (N === RegExp)
      return m(_, T, E);
    if (N === Map)
      return f(_, T, E);
    if (N === Set)
      return p(_, T, E);
    if (N == null)
      return d(_, T, E);
    const A = p7.call(_);
    if (A === u7)
      return a(_, T, E);
    if (A === s7)
      return m(_, T, E);
    if (A === o7)
      return f(_, T, E);
    if (A === h7)
      return p(_, T, E);
    if (A === f7)
      return typeof _.then != "function" && typeof T.then != "function" && d(_, T, E);
    if (A === y7)
      return S(_, T, E);
    if (A === l7)
      return l(_, T, E);
    if (A === r7)
      return d(_, T, E);
    if (v7[A])
      return g(_, T, E);
    if (A === n7)
      return t(_, T, E);
    if (A === i7)
      return r(_, T, E);
    if (A === a7 || A === c7 || A === d7)
      return y(_, T, E);
    if (x) {
      let w = x[A];
      if (!w) {
        const j = zH(_);
        j && (w = x[j]);
      }
      if (w)
        return w(_, T, E);
    }
    return !1;
  };
}
function g7({ circular: t, createCustomConfig: e, strict: r }) {
  let a = {
    areArrayBuffersEqual: GH,
    areArraysEqual: r ? xu : kH,
    areDataViewsEqual: YH,
    areDatesEqual: XH,
    // `name` / `message` / `stack` / `cause` / `errors` are not enumerable (unless assigned), which is why
    // errors need a comparator of their own rather than being treated as plain objects. Each variant also
    // compares the own properties that `Error` subclasses routinely carry (`status`, `code`, ...):
    // enumerable ones in loose mode, and all of them (via `areObjectsEqualStrict`) in strict mode.
    areErrorsEqual: r ? ZH : VH,
    areFunctionsEqual: KH,
    areMapsEqual: r ? r0(tC, xu) : tC,
    areNumbersEqual: QH,
    areObjectsEqual: r ? xu : FH,
    arePrimitiveWrappersEqual: WH,
    areRegExpsEqual: JH,
    areSetsEqual: r ? r0(eC, xu) : eC,
    areTypedArraysEqual: r ? r0($s, xu) : $s,
    areUrlsEqual: t7,
    unknownTagComparators: void 0
  };
  if (e && (a = Object.assign({}, a, e(a))), t) {
    const l = yo(a.areArraysEqual), o = yo(a.areErrorsEqual), f = yo(a.areMapsEqual), s = yo(a.areObjectsEqual), d = yo(a.areSetsEqual);
    a = Object.assign({}, a, {
      areArraysEqual: l,
      areErrorsEqual: o,
      areMapsEqual: f,
      areObjectsEqual: s,
      areSetsEqual: d
    });
  }
  return a;
}
function b7(t) {
  return function(e, r, a, l, o, f, s) {
    return t(e, r, s);
  };
}
function _7({ circular: t, comparator: e, createState: r, equals: a, strict: l }) {
  if (r)
    return function(s, d) {
      const { cache: y = t ? /* @__PURE__ */ new WeakMap() : void 0, meta: m } = r();
      return e(s, d, {
        cache: y,
        equals: a,
        meta: m,
        strict: l
      });
    };
  if (t)
    return function(s, d) {
      return e(s, d, {
        cache: /* @__PURE__ */ new WeakMap(),
        equals: a,
        meta: void 0,
        strict: l
      });
    };
  const o = {
    cache: void 0,
    equals: a,
    meta: void 0,
    strict: l
  };
  return function(s, d) {
    return e(s, d, o);
  };
}
const S7 = $a();
$a({ strict: !0 });
$a({ circular: !0 });
$a({
  circular: !0,
  strict: !0
});
$a({
  createInternalComparator: () => Ci
});
$a({
  strict: !0,
  createInternalComparator: () => Ci
});
$a({
  circular: !0,
  createInternalComparator: () => Ci
});
$a({
  circular: !0,
  createInternalComparator: () => Ci,
  strict: !0
});
function $a(t = {}) {
  const { circular: e = !1, createInternalComparator: r, createState: a, strict: l = !1 } = t, o = g7(t), f = m7(o), s = r ? r(f) : b7(f);
  return _7({ circular: e, comparator: f, createState: a, equals: s, strict: l });
}
function O7(t) {
  typeof requestAnimationFrame < "u" && requestAnimationFrame(t);
}
function rC(t) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, r = -1, a = function l(o) {
    r < 0 && (r = o), o - r > e ? (t(o), r = -1) : O7(l);
  };
  requestAnimationFrame(a);
}
function yb(t) {
  "@babel/helpers - typeof";
  return yb = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, yb(t);
}
function x7(t) {
  return E7(t) || T7(t) || w7(t) || A7();
}
function A7() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function w7(t, e) {
  if (t) {
    if (typeof t == "string") return aC(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return aC(t, e);
  }
}
function aC(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function T7(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function E7(t) {
  if (Array.isArray(t)) return t;
}
function M7() {
  var t = {}, e = function() {
    return null;
  }, r = !1, a = function l(o) {
    if (!r) {
      if (Array.isArray(o)) {
        if (!o.length)
          return;
        var f = o, s = x7(f), d = s[0], y = s.slice(1);
        if (typeof d == "number") {
          rC(l.bind(null, y), d);
          return;
        }
        l(d), rC(l.bind(null, y));
        return;
      }
      yb(o) === "object" && (t = o, e(t)), typeof o == "function" && o();
    }
  };
  return {
    stop: function() {
      r = !0;
    },
    start: function(o) {
      r = !1, a(o);
    },
    subscribe: function(o) {
      return e = o, function() {
        e = function() {
          return null;
        };
      };
    }
  };
}
function Zo(t) {
  "@babel/helpers - typeof";
  return Zo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Zo(t);
}
function iC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function uC(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? iC(Object(r), !0).forEach(function(a) {
      ZD(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : iC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function ZD(t, e, r) {
  return e = C7(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function C7(t) {
  var e = j7(t, "string");
  return Zo(e) === "symbol" ? e : String(e);
}
function j7(t, e) {
  if (Zo(t) !== "object" || t === null) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Zo(a) !== "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var N7 = function(e, r) {
  return [Object.keys(e), Object.keys(r)].reduce(function(a, l) {
    return a.filter(function(o) {
      return l.includes(o);
    });
  });
}, D7 = function(e) {
  return e;
}, R7 = function(e) {
  return e.replace(/([A-Z])/g, function(r) {
    return "-".concat(r.toLowerCase());
  });
}, wo = function(e, r) {
  return Object.keys(r).reduce(function(a, l) {
    return uC(uC({}, a), {}, ZD({}, l, e(l, r[l])));
  }, {});
}, lC = function(e, r, a) {
  return e.map(function(l) {
    return "".concat(R7(l), " ").concat(r, "ms ").concat(a);
  }).join(",");
};
function P7(t, e) {
  return B7(t) || z7(t, e) || QD(t, e) || q7();
}
function q7() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function z7(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function B7(t) {
  if (Array.isArray(t)) return t;
}
function $7(t) {
  return I7(t) || L7(t) || QD(t) || U7();
}
function U7() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function QD(t, e) {
  if (t) {
    if (typeof t == "string") return pb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return pb(t, e);
  }
}
function L7(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function I7(t) {
  if (Array.isArray(t)) return pb(t);
}
function pb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
var Us = 1e-4, FD = function(e, r) {
  return [0, 3 * e, 3 * r - 6 * e, 3 * e - 3 * r + 1];
}, WD = function(e, r) {
  return e.map(function(a, l) {
    return a * Math.pow(r, l);
  }).reduce(function(a, l) {
    return a + l;
  });
}, oC = function(e, r) {
  return function(a) {
    var l = FD(e, r);
    return WD(l, a);
  };
}, H7 = function(e, r) {
  return function(a) {
    var l = FD(e, r), o = [].concat($7(l.map(function(f, s) {
      return f * s;
    }).slice(1)), [0]);
    return WD(o, a);
  };
}, cC = function() {
  for (var e = arguments.length, r = new Array(e), a = 0; a < e; a++)
    r[a] = arguments[a];
  var l = r[0], o = r[1], f = r[2], s = r[3];
  if (r.length === 1)
    switch (r[0]) {
      case "linear":
        l = 0, o = 0, f = 1, s = 1;
        break;
      case "ease":
        l = 0.25, o = 0.1, f = 0.25, s = 1;
        break;
      case "ease-in":
        l = 0.42, o = 0, f = 1, s = 1;
        break;
      case "ease-out":
        l = 0.42, o = 0, f = 0.58, s = 1;
        break;
      case "ease-in-out":
        l = 0, o = 0, f = 0.58, s = 1;
        break;
      default: {
        var d = r[0].split("(");
        if (d[0] === "cubic-bezier" && d[1].split(")")[0].split(",").length === 4) {
          var y = d[1].split(")")[0].split(",").map(function(_) {
            return parseFloat(_);
          }), m = P7(y, 4);
          l = m[0], o = m[1], f = m[2], s = m[3];
        }
      }
    }
  var p = oC(l, f), g = oC(o, s), S = H7(l, f), x = function(T) {
    return T > 1 ? 1 : T < 0 ? 0 : T;
  }, O = function(T) {
    for (var E = T > 1 ? 1 : T, C = E, N = 0; N < 8; ++N) {
      var A = p(C) - E, w = S(C);
      if (Math.abs(A - E) < Us || w < Us)
        return g(C);
      C = x(C - A / w);
    }
    return g(C);
  };
  return O.isStepper = !1, O;
}, G7 = function() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = e.stiff, a = r === void 0 ? 100 : r, l = e.damping, o = l === void 0 ? 8 : l, f = e.dt, s = f === void 0 ? 17 : f, d = function(m, p, g) {
    var S = -(m - p) * a, x = g * o, O = g + (S - x) * s / 1e3, _ = g * s / 1e3 + m;
    return Math.abs(_ - p) < Us && Math.abs(O) < Us ? [p, 0] : [_, O];
  };
  return d.isStepper = !0, d.dt = s, d;
}, k7 = function() {
  for (var e = arguments.length, r = new Array(e), a = 0; a < e; a++)
    r[a] = arguments[a];
  var l = r[0];
  if (typeof l == "string")
    switch (l) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return cC(l);
      case "spring":
        return G7();
      default:
        if (l.split("(")[0] === "cubic-bezier")
          return cC(l);
    }
  return typeof l == "function" ? l : null;
};
function Qo(t) {
  "@babel/helpers - typeof";
  return Qo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Qo(t);
}
function fC(t) {
  return V7(t) || X7(t) || JD(t) || Y7();
}
function Y7() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function X7(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function V7(t) {
  if (Array.isArray(t)) return gb(t);
}
function sC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Ie(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? sC(Object(r), !0).forEach(function(a) {
      mb(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : sC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function mb(t, e, r) {
  return e = K7(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function K7(t) {
  var e = Z7(t, "string");
  return Qo(e) === "symbol" ? e : String(e);
}
function Z7(t, e) {
  if (Qo(t) !== "object" || t === null) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Qo(a) !== "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Q7(t, e) {
  return J7(t) || W7(t, e) || JD(t, e) || F7();
}
function F7() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function JD(t, e) {
  if (t) {
    if (typeof t == "string") return gb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return gb(t, e);
  }
}
function gb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function W7(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function J7(t) {
  if (Array.isArray(t)) return t;
}
var Ls = function(e, r, a) {
  return e + (r - e) * a;
}, bb = function(e) {
  var r = e.from, a = e.to;
  return r !== a;
}, t9 = function t(e, r, a) {
  var l = wo(function(o, f) {
    if (bb(f)) {
      var s = e(f.from, f.to, f.velocity), d = Q7(s, 2), y = d[0], m = d[1];
      return Ie(Ie({}, f), {}, {
        from: y,
        velocity: m
      });
    }
    return f;
  }, r);
  return a < 1 ? wo(function(o, f) {
    return bb(f) ? Ie(Ie({}, f), {}, {
      velocity: Ls(f.velocity, l[o].velocity, a),
      from: Ls(f.from, l[o].from, a)
    }) : f;
  }, r) : t(e, l, a - 1);
};
const e9 = (function(t, e, r, a, l) {
  var o = N7(t, e), f = o.reduce(function(_, T) {
    return Ie(Ie({}, _), {}, mb({}, T, [t[T], e[T]]));
  }, {}), s = o.reduce(function(_, T) {
    return Ie(Ie({}, _), {}, mb({}, T, {
      from: t[T],
      velocity: 0,
      to: e[T]
    }));
  }, {}), d = -1, y, m, p = function() {
    return null;
  }, g = function() {
    return wo(function(T, E) {
      return E.from;
    }, s);
  }, S = function() {
    return !Object.values(s).filter(bb).length;
  }, x = function(T) {
    y || (y = T);
    var E = T - y, C = E / r.dt;
    s = t9(r, s, C), l(Ie(Ie(Ie({}, t), e), g())), y = T, S() || (d = requestAnimationFrame(p));
  }, O = function(T) {
    m || (m = T);
    var E = (T - m) / a, C = wo(function(A, w) {
      return Ls.apply(void 0, fC(w).concat([r(E)]));
    }, f);
    if (l(Ie(Ie(Ie({}, t), e), C)), E < 1)
      d = requestAnimationFrame(p);
    else {
      var N = wo(function(A, w) {
        return Ls.apply(void 0, fC(w).concat([r(1)]));
      }, f);
      l(Ie(Ie(Ie({}, t), e), N));
    }
  };
  return p = r.isStepper ? x : O, function() {
    return requestAnimationFrame(p), function() {
      cancelAnimationFrame(d);
    };
  };
});
function Gu(t) {
  "@babel/helpers - typeof";
  return Gu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Gu(t);
}
var n9 = ["children", "begin", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];
function r9(t, e) {
  if (t == null) return {};
  var r = a9(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function a9(t, e) {
  if (t == null) return {};
  var r = {}, a = Object.keys(t), l, o;
  for (o = 0; o < a.length; o++)
    l = a[o], !(e.indexOf(l) >= 0) && (r[l] = t[l]);
  return r;
}
function a0(t) {
  return o9(t) || l9(t) || u9(t) || i9();
}
function i9() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function u9(t, e) {
  if (t) {
    if (typeof t == "string") return _b(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return _b(t, e);
  }
}
function l9(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function o9(t) {
  if (Array.isArray(t)) return _b(t);
}
function _b(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function hC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Vn(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? hC(Object(r), !0).forEach(function(a) {
      _o(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : hC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function _o(t, e, r) {
  return e = tR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function c9(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function f9(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, tR(a.key), a);
  }
}
function s9(t, e, r) {
  return e && f9(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function tR(t) {
  var e = h9(t, "string");
  return Gu(e) === "symbol" ? e : String(e);
}
function h9(t, e) {
  if (Gu(t) !== "object" || t === null) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Gu(a) !== "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function d9(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Sb(t, e);
}
function Sb(t, e) {
  return Sb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Sb(t, e);
}
function v9(t) {
  var e = y9();
  return function() {
    var a = Is(t), l;
    if (e) {
      var o = Is(this).constructor;
      l = Reflect.construct(a, arguments, o);
    } else
      l = a.apply(this, arguments);
    return Ob(this, l);
  };
}
function Ob(t, e) {
  if (e && (Gu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return xb(t);
}
function xb(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function y9() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function Is(t) {
  return Is = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Is(t);
}
var Xr = /* @__PURE__ */ (function(t) {
  d9(r, t);
  var e = v9(r);
  function r(a, l) {
    var o;
    c9(this, r), o = e.call(this, a, l);
    var f = o.props, s = f.isActive, d = f.attributeName, y = f.from, m = f.to, p = f.steps, g = f.children, S = f.duration;
    if (o.handleStyleChange = o.handleStyleChange.bind(xb(o)), o.changeStyle = o.changeStyle.bind(xb(o)), !s || S <= 0)
      return o.state = {
        style: {}
      }, typeof g == "function" && (o.state = {
        style: m
      }), Ob(o);
    if (p && p.length)
      o.state = {
        style: p[0].style
      };
    else if (y) {
      if (typeof g == "function")
        return o.state = {
          style: y
        }, Ob(o);
      o.state = {
        style: d ? _o({}, d, y) : y
      };
    } else
      o.state = {
        style: {}
      };
    return o;
  }
  return s9(r, [{
    key: "componentDidMount",
    value: function() {
      var l = this.props, o = l.isActive, f = l.canBegin;
      this.mounted = !0, !(!o || !f) && this.runAnimation(this.props);
    }
  }, {
    key: "componentDidUpdate",
    value: function(l) {
      var o = this.props, f = o.isActive, s = o.canBegin, d = o.attributeName, y = o.shouldReAnimate, m = o.to, p = o.from, g = this.state.style;
      if (s) {
        if (!f) {
          var S = {
            style: d ? _o({}, d, m) : m
          };
          this.state && g && (d && g[d] !== m || !d && g !== m) && this.setState(S);
          return;
        }
        if (!(S7(l.to, m) && l.canBegin && l.isActive)) {
          var x = !l.canBegin || !l.isActive;
          this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
          var O = x || y ? p : l.to;
          if (this.state && g) {
            var _ = {
              style: d ? _o({}, d, O) : O
            };
            (d && g[d] !== O || !d && g !== O) && this.setState(_);
          }
          this.runAnimation(Vn(Vn({}, this.props), {}, {
            from: O,
            begin: 0
          }));
        }
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function() {
      this.mounted = !1;
      var l = this.props.onAnimationEnd;
      this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), l && l();
    }
  }, {
    key: "handleStyleChange",
    value: function(l) {
      this.changeStyle(l);
    }
  }, {
    key: "changeStyle",
    value: function(l) {
      this.mounted && this.setState({
        style: l
      });
    }
  }, {
    key: "runJSAnimation",
    value: function(l) {
      var o = this, f = l.from, s = l.to, d = l.duration, y = l.easing, m = l.begin, p = l.onAnimationEnd, g = l.onAnimationStart, S = e9(f, s, k7(y), d, this.changeStyle), x = function() {
        o.stopJSAnimation = S();
      };
      this.manager.start([g, m, x, d, p]);
    }
  }, {
    key: "runStepAnimation",
    value: function(l) {
      var o = this, f = l.steps, s = l.begin, d = l.onAnimationStart, y = f[0], m = y.style, p = y.duration, g = p === void 0 ? 0 : p, S = function(O, _, T) {
        if (T === 0)
          return O;
        var E = _.duration, C = _.easing, N = C === void 0 ? "ease" : C, A = _.style, w = _.properties, j = _.onAnimationEnd, D = T > 0 ? f[T - 1] : _, z = w || Object.keys(A);
        if (typeof N == "function" || N === "spring")
          return [].concat(a0(O), [o.runJSAnimation.bind(o, {
            from: D.style,
            to: A,
            duration: E,
            easing: N
          }), E]);
        var K = lC(z, E, N), I = Vn(Vn(Vn({}, D.style), A), {}, {
          transition: K
        });
        return [].concat(a0(O), [I, E, j]).filter(D7);
      };
      return this.manager.start([d].concat(a0(f.reduce(S, [m, Math.max(g, s)])), [l.onAnimationEnd]));
    }
  }, {
    key: "runAnimation",
    value: function(l) {
      this.manager || (this.manager = M7());
      var o = l.begin, f = l.duration, s = l.attributeName, d = l.to, y = l.easing, m = l.onAnimationStart, p = l.onAnimationEnd, g = l.steps, S = l.children, x = this.manager;
      if (this.unSubscribe = x.subscribe(this.handleStyleChange), typeof y == "function" || typeof S == "function" || y === "spring") {
        this.runJSAnimation(l);
        return;
      }
      if (g.length > 1) {
        this.runStepAnimation(l);
        return;
      }
      var O = s ? _o({}, s, d) : d, _ = lC(Object.keys(O), f, y);
      x.start([m, o, Vn(Vn({}, O), {}, {
        transition: _
      }), f, p]);
    }
  }, {
    key: "render",
    value: function() {
      var l = this.props, o = l.children;
      l.begin;
      var f = l.duration;
      l.attributeName, l.easing;
      var s = l.isActive;
      l.steps, l.from, l.to, l.canBegin, l.onAnimationEnd, l.shouldReAnimate, l.onAnimationReStart;
      var d = r9(l, n9), y = ot.Children.count(o), m = this.state.style;
      if (typeof o == "function")
        return o(m);
      if (!s || y === 0 || f <= 0)
        return o;
      var p = function(S) {
        var x = S.props, O = x.style, _ = O === void 0 ? {} : O, T = x.className, E = /* @__PURE__ */ ot.cloneElement(S, Vn(Vn({}, d), {}, {
          style: Vn(Vn({}, _), m),
          className: T
        }));
        return E;
      };
      return y === 1 ? p(ot.Children.only(o)) : /* @__PURE__ */ B.createElement("div", null, ot.Children.map(o, function(g) {
        return p(g);
      }));
    }
  }]), r;
})(ot.PureComponent);
Xr.displayName = "Animate";
Xr.defaultProps = {
  begin: 0,
  duration: 1e3,
  from: "",
  to: "",
  attributeName: "",
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  steps: [],
  onAnimationEnd: function() {
  },
  onAnimationStart: function() {
  }
};
Xr.propTypes = {
  from: Vt.oneOfType([Vt.object, Vt.string]),
  to: Vt.oneOfType([Vt.object, Vt.string]),
  attributeName: Vt.string,
  // animation duration
  duration: Vt.number,
  begin: Vt.number,
  easing: Vt.oneOfType([Vt.string, Vt.func]),
  steps: Vt.arrayOf(Vt.shape({
    duration: Vt.number.isRequired,
    style: Vt.object.isRequired,
    easing: Vt.oneOfType([Vt.oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Vt.func]),
    // transition css properties(dash case), optional
    properties: Vt.arrayOf("string"),
    onAnimationEnd: Vt.func
  })),
  children: Vt.oneOfType([Vt.node, Vt.func]),
  isActive: Vt.bool,
  canBegin: Vt.bool,
  onAnimationEnd: Vt.func,
  // decide if it should reanimate with initial from style when props change
  shouldReAnimate: Vt.bool,
  onAnimationStart: Vt.func,
  onAnimationReStart: Vt.func
};
function Fo(t) {
  "@babel/helpers - typeof";
  return Fo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Fo(t);
}
function Hs() {
  return Hs = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Hs.apply(this, arguments);
}
function p9(t, e) {
  return _9(t) || b9(t, e) || g9(t, e) || m9();
}
function m9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function g9(t, e) {
  if (t) {
    if (typeof t == "string") return dC(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return dC(t, e);
  }
}
function dC(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function b9(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function _9(t) {
  if (Array.isArray(t)) return t;
}
function vC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function yC(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? vC(Object(r), !0).forEach(function(a) {
      S9(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : vC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function S9(t, e, r) {
  return e = O9(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function O9(t) {
  var e = x9(t, "string");
  return Fo(e) == "symbol" ? e : e + "";
}
function x9(t, e) {
  if (Fo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Fo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var pC = function(e, r, a, l, o) {
  var f = Math.min(Math.abs(a) / 2, Math.abs(l) / 2), s = l >= 0 ? 1 : -1, d = a >= 0 ? 1 : -1, y = l >= 0 && a >= 0 || l < 0 && a < 0 ? 1 : 0, m;
  if (f > 0 && o instanceof Array) {
    for (var p = [0, 0, 0, 0], g = 0, S = 4; g < S; g++)
      p[g] = o[g] > f ? f : o[g];
    m = "M".concat(e, ",").concat(r + s * p[0]), p[0] > 0 && (m += "A ".concat(p[0], ",").concat(p[0], ",0,0,").concat(y, ",").concat(e + d * p[0], ",").concat(r)), m += "L ".concat(e + a - d * p[1], ",").concat(r), p[1] > 0 && (m += "A ".concat(p[1], ",").concat(p[1], ",0,0,").concat(y, `,
        `).concat(e + a, ",").concat(r + s * p[1])), m += "L ".concat(e + a, ",").concat(r + l - s * p[2]), p[2] > 0 && (m += "A ".concat(p[2], ",").concat(p[2], ",0,0,").concat(y, `,
        `).concat(e + a - d * p[2], ",").concat(r + l)), m += "L ".concat(e + d * p[3], ",").concat(r + l), p[3] > 0 && (m += "A ".concat(p[3], ",").concat(p[3], ",0,0,").concat(y, `,
        `).concat(e, ",").concat(r + l - s * p[3])), m += "Z";
  } else if (f > 0 && o === +o && o > 0) {
    var x = Math.min(f, o);
    m = "M ".concat(e, ",").concat(r + s * x, `
            A `).concat(x, ",").concat(x, ",0,0,").concat(y, ",").concat(e + d * x, ",").concat(r, `
            L `).concat(e + a - d * x, ",").concat(r, `
            A `).concat(x, ",").concat(x, ",0,0,").concat(y, ",").concat(e + a, ",").concat(r + s * x, `
            L `).concat(e + a, ",").concat(r + l - s * x, `
            A `).concat(x, ",").concat(x, ",0,0,").concat(y, ",").concat(e + a - d * x, ",").concat(r + l, `
            L `).concat(e + d * x, ",").concat(r + l, `
            A `).concat(x, ",").concat(x, ",0,0,").concat(y, ",").concat(e, ",").concat(r + l - s * x, " Z");
  } else
    m = "M ".concat(e, ",").concat(r, " h ").concat(a, " v ").concat(l, " h ").concat(-a, " Z");
  return m;
}, A9 = function(e, r) {
  if (!e || !r)
    return !1;
  var a = e.x, l = e.y, o = r.x, f = r.y, s = r.width, d = r.height;
  if (Math.abs(s) > 0 && Math.abs(d) > 0) {
    var y = Math.min(o, o + s), m = Math.max(o, o + s), p = Math.min(f, f + d), g = Math.max(f, f + d);
    return a >= y && a <= m && l >= p && l <= g;
  }
  return !1;
}, w9 = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  // The radius of border
  // The radius of four corners when radius is a number
  // The radius of left-top, right-top, right-bottom, left-bottom when radius is an array
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, X1 = function(e) {
  var r = yC(yC({}, w9), e), a = ot.useRef(), l = ot.useState(-1), o = p9(l, 2), f = o[0], s = o[1];
  ot.useEffect(function() {
    if (a.current && a.current.getTotalLength)
      try {
        var N = a.current.getTotalLength();
        N && s(N);
      } catch {
      }
  }, []);
  var d = r.x, y = r.y, m = r.width, p = r.height, g = r.radius, S = r.className, x = r.animationEasing, O = r.animationDuration, _ = r.animationBegin, T = r.isAnimationActive, E = r.isUpdateAnimationActive;
  if (d !== +d || y !== +y || m !== +m || p !== +p || m === 0 || p === 0)
    return null;
  var C = $t("recharts-rectangle", S);
  return E ? /* @__PURE__ */ B.createElement(Xr, {
    canBegin: f > 0,
    from: {
      width: m,
      height: p,
      x: d,
      y
    },
    to: {
      width: m,
      height: p,
      x: d,
      y
    },
    duration: O,
    animationEasing: x,
    isActive: E
  }, function(N) {
    var A = N.width, w = N.height, j = N.x, D = N.y;
    return /* @__PURE__ */ B.createElement(Xr, {
      canBegin: f > 0,
      from: "0px ".concat(f === -1 ? 1 : f, "px"),
      to: "".concat(f, "px 0px"),
      attributeName: "strokeDasharray",
      begin: _,
      duration: O,
      isActive: T,
      easing: x
    }, /* @__PURE__ */ B.createElement("path", Hs({}, Dt(r, !0), {
      className: C,
      d: pC(j, D, A, w, g),
      ref: a
    })));
  }) : /* @__PURE__ */ B.createElement("path", Hs({}, Dt(r, !0), {
    className: C,
    d: pC(d, y, m, p, g)
  }));
};
function Ab() {
  return Ab = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Ab.apply(this, arguments);
}
var V1 = function(e) {
  var r = e.cx, a = e.cy, l = e.r, o = e.className, f = $t("recharts-dot", o);
  return r === +r && a === +a && l === +l ? /* @__PURE__ */ ot.createElement("circle", Ab({}, Dt(e, !1), ls(e), {
    className: f,
    cx: r,
    cy: a,
    r: l
  })) : null;
};
function Wo(t) {
  "@babel/helpers - typeof";
  return Wo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Wo(t);
}
var T9 = ["x", "y", "top", "left", "width", "height", "className"];
function wb() {
  return wb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, wb.apply(this, arguments);
}
function mC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function E9(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? mC(Object(r), !0).forEach(function(a) {
      M9(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : mC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function M9(t, e, r) {
  return e = C9(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function C9(t) {
  var e = j9(t, "string");
  return Wo(e) == "symbol" ? e : e + "";
}
function j9(t, e) {
  if (Wo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Wo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function N9(t, e) {
  if (t == null) return {};
  var r = D9(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function D9(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
var R9 = function(e, r, a, l, o, f) {
  return "M".concat(e, ",").concat(o, "v").concat(l, "M").concat(f, ",").concat(r, "h").concat(a);
}, P9 = function(e) {
  var r = e.x, a = r === void 0 ? 0 : r, l = e.y, o = l === void 0 ? 0 : l, f = e.top, s = f === void 0 ? 0 : f, d = e.left, y = d === void 0 ? 0 : d, m = e.width, p = m === void 0 ? 0 : m, g = e.height, S = g === void 0 ? 0 : g, x = e.className, O = N9(e, T9), _ = E9({
    x: a,
    y: o,
    top: s,
    left: y,
    width: p,
    height: S
  }, O);
  return !ct(a) || !ct(o) || !ct(p) || !ct(S) || !ct(s) || !ct(y) ? null : /* @__PURE__ */ B.createElement("path", wb({}, Dt(_, !0), {
    className: $t("recharts-cross", x),
    d: R9(a, o, p, S, s, y)
  }));
}, i0, gC;
function q9() {
  if (gC) return i0;
  gC = 1;
  var t = fN(), e = t(Object.getPrototypeOf, Object);
  return i0 = e, i0;
}
var u0, bC;
function z9() {
  if (bC) return u0;
  bC = 1;
  var t = Vr(), e = q9(), r = Kr(), a = "[object Object]", l = Function.prototype, o = Object.prototype, f = l.toString, s = o.hasOwnProperty, d = f.call(Object);
  function y(m) {
    if (!r(m) || t(m) != a)
      return !1;
    var p = e(m);
    if (p === null)
      return !0;
    var g = s.call(p, "constructor") && p.constructor;
    return typeof g == "function" && g instanceof g && f.call(g) == d;
  }
  return u0 = y, u0;
}
var B9 = z9();
const $9 = /* @__PURE__ */ ee(B9);
var l0, _C;
function U9() {
  if (_C) return l0;
  _C = 1;
  var t = Vr(), e = Kr(), r = "[object Boolean]";
  function a(l) {
    return l === !0 || l === !1 || e(l) && t(l) == r;
  }
  return l0 = a, l0;
}
var L9 = U9();
const I9 = /* @__PURE__ */ ee(L9);
function Jo(t) {
  "@babel/helpers - typeof";
  return Jo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Jo(t);
}
function Gs() {
  return Gs = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Gs.apply(this, arguments);
}
function H9(t, e) {
  return X9(t) || Y9(t, e) || k9(t, e) || G9();
}
function G9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function k9(t, e) {
  if (t) {
    if (typeof t == "string") return SC(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return SC(t, e);
  }
}
function SC(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function Y9(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function X9(t) {
  if (Array.isArray(t)) return t;
}
function OC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function xC(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? OC(Object(r), !0).forEach(function(a) {
      V9(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : OC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function V9(t, e, r) {
  return e = K9(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function K9(t) {
  var e = Z9(t, "string");
  return Jo(e) == "symbol" ? e : e + "";
}
function Z9(t, e) {
  if (Jo(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Jo(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var AC = function(e, r, a, l, o) {
  var f = a - l, s;
  return s = "M ".concat(e, ",").concat(r), s += "L ".concat(e + a, ",").concat(r), s += "L ".concat(e + a - f / 2, ",").concat(r + o), s += "L ".concat(e + a - f / 2 - l, ",").concat(r + o), s += "L ".concat(e, ",").concat(r, " Z"), s;
}, Q9 = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, F9 = function(e) {
  var r = xC(xC({}, Q9), e), a = ot.useRef(), l = ot.useState(-1), o = H9(l, 2), f = o[0], s = o[1];
  ot.useEffect(function() {
    if (a.current && a.current.getTotalLength)
      try {
        var C = a.current.getTotalLength();
        C && s(C);
      } catch {
      }
  }, []);
  var d = r.x, y = r.y, m = r.upperWidth, p = r.lowerWidth, g = r.height, S = r.className, x = r.animationEasing, O = r.animationDuration, _ = r.animationBegin, T = r.isUpdateAnimationActive;
  if (d !== +d || y !== +y || m !== +m || p !== +p || g !== +g || m === 0 && p === 0 || g === 0)
    return null;
  var E = $t("recharts-trapezoid", S);
  return T ? /* @__PURE__ */ B.createElement(Xr, {
    canBegin: f > 0,
    from: {
      upperWidth: 0,
      lowerWidth: 0,
      height: g,
      x: d,
      y
    },
    to: {
      upperWidth: m,
      lowerWidth: p,
      height: g,
      x: d,
      y
    },
    duration: O,
    animationEasing: x,
    isActive: T
  }, function(C) {
    var N = C.upperWidth, A = C.lowerWidth, w = C.height, j = C.x, D = C.y;
    return /* @__PURE__ */ B.createElement(Xr, {
      canBegin: f > 0,
      from: "0px ".concat(f === -1 ? 1 : f, "px"),
      to: "".concat(f, "px 0px"),
      attributeName: "strokeDasharray",
      begin: _,
      duration: O,
      easing: x
    }, /* @__PURE__ */ B.createElement("path", Gs({}, Dt(r, !0), {
      className: E,
      d: AC(j, D, N, A, w),
      ref: a
    })));
  }) : /* @__PURE__ */ B.createElement("g", null, /* @__PURE__ */ B.createElement("path", Gs({}, Dt(r, !0), {
    className: E,
    d: AC(d, y, m, p, g)
  })));
}, W9 = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
function tc(t) {
  "@babel/helpers - typeof";
  return tc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, tc(t);
}
function J9(t, e) {
  if (t == null) return {};
  var r = tG(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function tG(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function wC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function ks(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? wC(Object(r), !0).forEach(function(a) {
      eG(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : wC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function eG(t, e, r) {
  return e = nG(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function nG(t) {
  var e = rG(t, "string");
  return tc(e) == "symbol" ? e : e + "";
}
function rG(t, e) {
  if (tc(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (tc(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function aG(t, e) {
  return ks(ks({}, e), t);
}
function iG(t, e) {
  return t === "symbols";
}
function TC(t) {
  var e = t.shapeType, r = t.elementProps;
  switch (e) {
    case "rectangle":
      return /* @__PURE__ */ B.createElement(X1, r);
    case "trapezoid":
      return /* @__PURE__ */ B.createElement(F9, r);
    case "sector":
      return /* @__PURE__ */ B.createElement(VD, r);
    case "symbols":
      if (iG(e))
        return /* @__PURE__ */ B.createElement(c1, r);
      break;
    default:
      return null;
  }
}
function uG(t) {
  return /* @__PURE__ */ ot.isValidElement(t) ? t.props : t;
}
function lG(t) {
  var e = t.option, r = t.shapeType, a = t.propTransformer, l = a === void 0 ? aG : a, o = t.activeClassName, f = o === void 0 ? "recharts-active-shape" : o, s = t.isActive, d = J9(t, W9), y;
  if (/* @__PURE__ */ ot.isValidElement(e))
    y = /* @__PURE__ */ ot.cloneElement(e, ks(ks({}, d), uG(e)));
  else if (Et(e))
    y = e(d);
  else if ($9(e) && !I9(e)) {
    var m = l(e, d);
    y = /* @__PURE__ */ B.createElement(TC, {
      shapeType: r,
      elementProps: m
    });
  } else {
    var p = d;
    y = /* @__PURE__ */ B.createElement(TC, {
      shapeType: r,
      elementProps: p
    });
  }
  return s ? /* @__PURE__ */ B.createElement(fe, {
    className: f
  }, y) : y;
}
function jh(t, e) {
  return e != null && "trapezoids" in t.props;
}
function Nh(t, e) {
  return e != null && "sectors" in t.props;
}
function ec(t, e) {
  return e != null && "points" in t.props;
}
function oG(t, e) {
  var r, a, l = t.x === (e == null || (r = e.labelViewBox) === null || r === void 0 ? void 0 : r.x) || t.x === e.x, o = t.y === (e == null || (a = e.labelViewBox) === null || a === void 0 ? void 0 : a.y) || t.y === e.y;
  return l && o;
}
function cG(t, e) {
  var r = t.endAngle === e.endAngle, a = t.startAngle === e.startAngle;
  return r && a;
}
function fG(t, e) {
  var r = t.x === e.x, a = t.y === e.y, l = t.z === e.z;
  return r && a && l;
}
function sG(t, e) {
  var r;
  return jh(t, e) ? r = oG : Nh(t, e) ? r = cG : ec(t, e) && (r = fG), r;
}
function hG(t, e) {
  var r;
  return jh(t, e) ? r = "trapezoids" : Nh(t, e) ? r = "sectors" : ec(t, e) && (r = "points"), r;
}
function dG(t, e) {
  if (jh(t, e)) {
    var r;
    return (r = e.tooltipPayload) === null || r === void 0 || (r = r[0]) === null || r === void 0 || (r = r.payload) === null || r === void 0 ? void 0 : r.payload;
  }
  if (Nh(t, e)) {
    var a;
    return (a = e.tooltipPayload) === null || a === void 0 || (a = a[0]) === null || a === void 0 || (a = a.payload) === null || a === void 0 ? void 0 : a.payload;
  }
  return ec(t, e) ? e.payload : {};
}
function vG(t) {
  var e = t.activeTooltipItem, r = t.graphicalItem, a = t.itemData, l = hG(r, e), o = dG(r, e), f = a.filter(function(d, y) {
    var m = $o(o, d), p = r.props[l].filter(function(x) {
      var O = sG(r, e);
      return O(x, e);
    }), g = r.props[l].indexOf(p[p.length - 1]), S = y === g;
    return m && S;
  }), s = a.indexOf(f[f.length - 1]);
  return s;
}
var o0, EC;
function yG() {
  if (EC) return o0;
  EC = 1;
  var t = Math.ceil, e = Math.max;
  function r(a, l, o, f) {
    for (var s = -1, d = e(t((l - a) / (o || 1)), 0), y = Array(d); d--; )
      y[f ? d : ++s] = a, a += o;
    return y;
  }
  return o0 = r, o0;
}
var c0, MC;
function eR() {
  if (MC) return c0;
  MC = 1;
  var t = TN(), e = 1 / 0, r = 17976931348623157e292;
  function a(l) {
    if (!l)
      return l === 0 ? l : 0;
    if (l = t(l), l === e || l === -e) {
      var o = l < 0 ? -1 : 1;
      return o * r;
    }
    return l === l ? l : 0;
  }
  return c0 = a, c0;
}
var f0, CC;
function pG() {
  if (CC) return f0;
  CC = 1;
  var t = yG(), e = mh(), r = eR();
  function a(l) {
    return function(o, f, s) {
      return s && typeof s != "number" && e(o, f, s) && (f = s = void 0), o = r(o), f === void 0 ? (f = o, o = 0) : f = r(f), s = s === void 0 ? o < f ? 1 : -1 : r(s), t(o, f, s, l);
    };
  }
  return f0 = a, f0;
}
var s0, jC;
function mG() {
  if (jC) return s0;
  jC = 1;
  var t = pG(), e = t();
  return s0 = e, s0;
}
var gG = mG();
const Ys = /* @__PURE__ */ ee(gG);
function nc(t) {
  "@babel/helpers - typeof";
  return nc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, nc(t);
}
function NC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function DC(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? NC(Object(r), !0).forEach(function(a) {
      nR(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : NC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function nR(t, e, r) {
  return e = bG(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function bG(t) {
  var e = _G(t, "string");
  return nc(e) == "symbol" ? e : e + "";
}
function _G(t, e) {
  if (nc(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (nc(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var SG = ["Webkit", "Moz", "O", "ms"], OG = function(e, r) {
  var a = e.replace(/(\w)/, function(o) {
    return o.toUpperCase();
  }), l = SG.reduce(function(o, f) {
    return DC(DC({}, o), {}, nR({}, f + a, r));
  }, {});
  return l[e] = r, l;
};
function ku(t) {
  "@babel/helpers - typeof";
  return ku = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ku(t);
}
function Xs() {
  return Xs = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Xs.apply(this, arguments);
}
function RC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function h0(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? RC(Object(r), !0).forEach(function(a) {
      bn(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : RC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function xG(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function PC(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, aR(a.key), a);
  }
}
function AG(t, e, r) {
  return e && PC(t.prototype, e), r && PC(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function wG(t, e, r) {
  return e = Vs(e), TG(t, rR() ? Reflect.construct(e, r || [], Vs(t).constructor) : e.apply(t, r));
}
function TG(t, e) {
  if (e && (ku(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return EG(t);
}
function EG(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function rR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (rR = function() {
    return !!t;
  })();
}
function Vs(t) {
  return Vs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Vs(t);
}
function MG(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Tb(t, e);
}
function Tb(t, e) {
  return Tb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Tb(t, e);
}
function bn(t, e, r) {
  return e = aR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function aR(t) {
  var e = CG(t, "string");
  return ku(e) == "symbol" ? e : e + "";
}
function CG(t, e) {
  if (ku(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (ku(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var jG = function(e) {
  var r = e.data, a = e.startIndex, l = e.endIndex, o = e.x, f = e.width, s = e.travellerWidth;
  if (!r || !r.length)
    return {};
  var d = r.length, y = Oo().domain(Ys(0, d)).range([o, o + f - s]), m = y.domain().map(function(p) {
    return y(p);
  });
  return {
    isTextActive: !1,
    isSlideMoving: !1,
    isTravellerMoving: !1,
    isTravellerFocused: !1,
    startX: y(a),
    endX: y(l),
    scale: y,
    scaleValues: m
  };
}, qC = function(e) {
  return e.changedTouches && !!e.changedTouches.length;
}, Yu = /* @__PURE__ */ (function(t) {
  function e(r) {
    var a;
    return xG(this, e), a = wG(this, e, [r]), bn(a, "handleDrag", function(l) {
      a.leaveTimer && (clearTimeout(a.leaveTimer), a.leaveTimer = null), a.state.isTravellerMoving ? a.handleTravellerMove(l) : a.state.isSlideMoving && a.handleSlideDrag(l);
    }), bn(a, "handleTouchMove", function(l) {
      l.changedTouches != null && l.changedTouches.length > 0 && a.handleDrag(l.changedTouches[0]);
    }), bn(a, "handleDragEnd", function() {
      a.setState({
        isTravellerMoving: !1,
        isSlideMoving: !1
      }, function() {
        var l = a.props, o = l.endIndex, f = l.onDragEnd, s = l.startIndex;
        f == null || f({
          endIndex: o,
          startIndex: s
        });
      }), a.detachDragEndListener();
    }), bn(a, "handleLeaveWrapper", function() {
      (a.state.isTravellerMoving || a.state.isSlideMoving) && (a.leaveTimer = window.setTimeout(a.handleDragEnd, a.props.leaveTimeOut));
    }), bn(a, "handleEnterSlideOrTraveller", function() {
      a.setState({
        isTextActive: !0
      });
    }), bn(a, "handleLeaveSlideOrTraveller", function() {
      a.setState({
        isTextActive: !1
      });
    }), bn(a, "handleSlideDragStart", function(l) {
      var o = qC(l) ? l.changedTouches[0] : l;
      a.setState({
        isTravellerMoving: !1,
        isSlideMoving: !0,
        slideMoveStartX: o.pageX
      }), a.attachDragEndListener();
    }), a.travellerDragStartHandlers = {
      startX: a.handleTravellerDragStart.bind(a, "startX"),
      endX: a.handleTravellerDragStart.bind(a, "endX")
    }, a.state = {}, a;
  }
  return MG(e, t), AG(e, [{
    key: "componentWillUnmount",
    value: function() {
      this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener();
    }
  }, {
    key: "getIndex",
    value: function(a) {
      var l = a.startX, o = a.endX, f = this.state.scaleValues, s = this.props, d = s.gap, y = s.data, m = y.length - 1, p = Math.min(l, o), g = Math.max(l, o), S = e.getIndexInRange(f, p), x = e.getIndexInRange(f, g);
      return {
        startIndex: S - S % d,
        endIndex: x === m ? m : x - x % d
      };
    }
  }, {
    key: "getTextOfTick",
    value: function(a) {
      var l = this.props, o = l.data, f = l.tickFormatter, s = l.dataKey, d = On(o[a], s, a);
      return Et(f) ? f(d, a) : d;
    }
  }, {
    key: "attachDragEndListener",
    value: function() {
      window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0);
    }
  }, {
    key: "detachDragEndListener",
    value: function() {
      window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0);
    }
  }, {
    key: "handleSlideDrag",
    value: function(a) {
      var l = this.state, o = l.slideMoveStartX, f = l.startX, s = l.endX, d = this.props, y = d.x, m = d.width, p = d.travellerWidth, g = d.startIndex, S = d.endIndex, x = d.onChange, O = a.pageX - o;
      O > 0 ? O = Math.min(O, y + m - p - s, y + m - p - f) : O < 0 && (O = Math.max(O, y - f, y - s));
      var _ = this.getIndex({
        startX: f + O,
        endX: s + O
      });
      (_.startIndex !== g || _.endIndex !== S) && x && x(_), this.setState({
        startX: f + O,
        endX: s + O,
        slideMoveStartX: a.pageX
      });
    }
  }, {
    key: "handleTravellerDragStart",
    value: function(a, l) {
      var o = qC(l) ? l.changedTouches[0] : l;
      this.setState({
        isSlideMoving: !1,
        isTravellerMoving: !0,
        movingTravellerId: a,
        brushMoveStartX: o.pageX
      }), this.attachDragEndListener();
    }
  }, {
    key: "handleTravellerMove",
    value: function(a) {
      var l = this.state, o = l.brushMoveStartX, f = l.movingTravellerId, s = l.endX, d = l.startX, y = this.state[f], m = this.props, p = m.x, g = m.width, S = m.travellerWidth, x = m.onChange, O = m.gap, _ = m.data, T = {
        startX: this.state.startX,
        endX: this.state.endX
      }, E = a.pageX - o;
      E > 0 ? E = Math.min(E, p + g - S - y) : E < 0 && (E = Math.max(E, p - y)), T[f] = y + E;
      var C = this.getIndex(T), N = C.startIndex, A = C.endIndex, w = function() {
        var D = _.length - 1;
        return f === "startX" && (s > d ? N % O === 0 : A % O === 0) || s < d && A === D || f === "endX" && (s > d ? A % O === 0 : N % O === 0) || s > d && A === D;
      };
      this.setState(bn(bn({}, f, y + E), "brushMoveStartX", a.pageX), function() {
        x && w() && x(C);
      });
    }
  }, {
    key: "handleTravellerMoveKeyboard",
    value: function(a, l) {
      var o = this, f = this.state, s = f.scaleValues, d = f.startX, y = f.endX, m = this.state[l], p = s.indexOf(m);
      if (p !== -1) {
        var g = p + a;
        if (!(g === -1 || g >= s.length)) {
          var S = s[g];
          l === "startX" && S >= y || l === "endX" && S <= d || this.setState(bn({}, l, S), function() {
            o.props.onChange(o.getIndex({
              startX: o.state.startX,
              endX: o.state.endX
            }));
          });
        }
      }
    }
  }, {
    key: "renderBackground",
    value: function() {
      var a = this.props, l = a.x, o = a.y, f = a.width, s = a.height, d = a.fill, y = a.stroke;
      return /* @__PURE__ */ B.createElement("rect", {
        stroke: y,
        fill: d,
        x: l,
        y: o,
        width: f,
        height: s
      });
    }
  }, {
    key: "renderPanorama",
    value: function() {
      var a = this.props, l = a.x, o = a.y, f = a.width, s = a.height, d = a.data, y = a.children, m = a.padding, p = ot.Children.only(y);
      return p ? /* @__PURE__ */ B.cloneElement(p, {
        x: l,
        y: o,
        width: f,
        height: s,
        margin: m,
        compact: !0,
        data: d
      }) : null;
    }
  }, {
    key: "renderTravellerLayer",
    value: function(a, l) {
      var o, f, s = this, d = this.props, y = d.y, m = d.travellerWidth, p = d.height, g = d.traveller, S = d.ariaLabel, x = d.data, O = d.startIndex, _ = d.endIndex, T = Math.max(a, this.props.x), E = h0(h0({}, Dt(this.props, !1)), {}, {
        x: T,
        y,
        width: m,
        height: p
      }), C = S || "Min value: ".concat((o = x[O]) === null || o === void 0 ? void 0 : o.name, ", Max value: ").concat((f = x[_]) === null || f === void 0 ? void 0 : f.name);
      return /* @__PURE__ */ B.createElement(fe, {
        tabIndex: 0,
        role: "slider",
        "aria-label": C,
        "aria-valuenow": a,
        className: "recharts-brush-traveller",
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.travellerDragStartHandlers[l],
        onTouchStart: this.travellerDragStartHandlers[l],
        onKeyDown: function(A) {
          ["ArrowLeft", "ArrowRight"].includes(A.key) && (A.preventDefault(), A.stopPropagation(), s.handleTravellerMoveKeyboard(A.key === "ArrowRight" ? 1 : -1, l));
        },
        onFocus: function() {
          s.setState({
            isTravellerFocused: !0
          });
        },
        onBlur: function() {
          s.setState({
            isTravellerFocused: !1
          });
        },
        style: {
          cursor: "col-resize"
        }
      }, e.renderTraveller(g, E));
    }
  }, {
    key: "renderSlide",
    value: function(a, l) {
      var o = this.props, f = o.y, s = o.height, d = o.stroke, y = o.travellerWidth, m = Math.min(a, l) + y, p = Math.max(Math.abs(l - a) - y, 0);
      return /* @__PURE__ */ B.createElement("rect", {
        className: "recharts-brush-slide",
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.handleSlideDragStart,
        onTouchStart: this.handleSlideDragStart,
        style: {
          cursor: "move"
        },
        stroke: "none",
        fill: d,
        fillOpacity: 0.2,
        x: m,
        y: f,
        width: p,
        height: s
      });
    }
  }, {
    key: "renderText",
    value: function() {
      var a = this.props, l = a.startIndex, o = a.endIndex, f = a.y, s = a.height, d = a.travellerWidth, y = a.stroke, m = this.state, p = m.startX, g = m.endX, S = 5, x = {
        pointerEvents: "none",
        fill: y
      };
      return /* @__PURE__ */ B.createElement(fe, {
        className: "recharts-brush-texts"
      }, /* @__PURE__ */ B.createElement(bs, Xs({
        textAnchor: "end",
        verticalAnchor: "middle",
        x: Math.min(p, g) - S,
        y: f + s / 2
      }, x), this.getTextOfTick(l)), /* @__PURE__ */ B.createElement(bs, Xs({
        textAnchor: "start",
        verticalAnchor: "middle",
        x: Math.max(p, g) + d + S,
        y: f + s / 2
      }, x), this.getTextOfTick(o)));
    }
  }, {
    key: "render",
    value: function() {
      var a = this.props, l = a.data, o = a.className, f = a.children, s = a.x, d = a.y, y = a.width, m = a.height, p = a.alwaysShowText, g = this.state, S = g.startX, x = g.endX, O = g.isTextActive, _ = g.isSlideMoving, T = g.isTravellerMoving, E = g.isTravellerFocused;
      if (!l || !l.length || !ct(s) || !ct(d) || !ct(y) || !ct(m) || y <= 0 || m <= 0)
        return null;
      var C = $t("recharts-brush", o), N = B.Children.count(f) === 1, A = OG("userSelect", "none");
      return /* @__PURE__ */ B.createElement(fe, {
        className: C,
        onMouseLeave: this.handleLeaveWrapper,
        onTouchMove: this.handleTouchMove,
        style: A
      }, this.renderBackground(), N && this.renderPanorama(), this.renderSlide(S, x), this.renderTravellerLayer(S, "startX"), this.renderTravellerLayer(x, "endX"), (O || _ || T || E || p) && this.renderText());
    }
  }], [{
    key: "renderDefaultTraveller",
    value: function(a) {
      var l = a.x, o = a.y, f = a.width, s = a.height, d = a.stroke, y = Math.floor(o + s / 2) - 1;
      return /* @__PURE__ */ B.createElement(B.Fragment, null, /* @__PURE__ */ B.createElement("rect", {
        x: l,
        y: o,
        width: f,
        height: s,
        fill: d,
        stroke: "none"
      }), /* @__PURE__ */ B.createElement("line", {
        x1: l + 1,
        y1: y,
        x2: l + f - 1,
        y2: y,
        fill: "none",
        stroke: "#fff"
      }), /* @__PURE__ */ B.createElement("line", {
        x1: l + 1,
        y1: y + 2,
        x2: l + f - 1,
        y2: y + 2,
        fill: "none",
        stroke: "#fff"
      }));
    }
  }, {
    key: "renderTraveller",
    value: function(a, l) {
      var o;
      return /* @__PURE__ */ B.isValidElement(a) ? o = /* @__PURE__ */ B.cloneElement(a, l) : Et(a) ? o = a(l) : o = e.renderDefaultTraveller(l), o;
    }
  }, {
    key: "getDerivedStateFromProps",
    value: function(a, l) {
      var o = a.data, f = a.width, s = a.x, d = a.travellerWidth, y = a.updateId, m = a.startIndex, p = a.endIndex;
      if (o !== l.prevData || y !== l.prevUpdateId)
        return h0({
          prevData: o,
          prevTravellerWidth: d,
          prevUpdateId: y,
          prevX: s,
          prevWidth: f
        }, o && o.length ? jG({
          data: o,
          width: f,
          x: s,
          travellerWidth: d,
          startIndex: m,
          endIndex: p
        }) : {
          scale: null,
          scaleValues: null
        });
      if (l.scale && (f !== l.prevWidth || s !== l.prevX || d !== l.prevTravellerWidth)) {
        l.scale.range([s, s + f - d]);
        var g = l.scale.domain().map(function(S) {
          return l.scale(S);
        });
        return {
          prevData: o,
          prevTravellerWidth: d,
          prevUpdateId: y,
          prevX: s,
          prevWidth: f,
          startX: l.scale(a.startIndex),
          endX: l.scale(a.endIndex),
          scaleValues: g
        };
      }
      return null;
    }
  }, {
    key: "getIndexInRange",
    value: function(a, l) {
      for (var o = a.length, f = 0, s = o - 1; s - f > 1; ) {
        var d = Math.floor((f + s) / 2);
        a[d] > l ? s = d : f = d;
      }
      return l >= a[s] ? s : f;
    }
  }]);
})(ot.PureComponent);
bn(Yu, "displayName", "Brush");
bn(Yu, "defaultProps", {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  fill: "#fff",
  stroke: "#666",
  padding: {
    top: 1,
    right: 1,
    bottom: 1,
    left: 1
  },
  leaveTimeOut: 1e3,
  alwaysShowText: !1
});
var d0, zC;
function NG() {
  if (zC) return d0;
  zC = 1;
  var t = p1();
  function e(r, a) {
    var l;
    return t(r, function(o, f, s) {
      return l = a(o, f, s), !l;
    }), !!l;
  }
  return d0 = e, d0;
}
var v0, BC;
function DG() {
  if (BC) return v0;
  BC = 1;
  var t = rN(), e = Pa(), r = NG(), a = ln(), l = mh();
  function o(f, s, d) {
    var y = a(f) ? t : r;
    return d && l(f, s, d) && (s = void 0), y(f, e(s, 3));
  }
  return v0 = o, v0;
}
var RG = DG();
const PG = /* @__PURE__ */ ee(RG);
var pr = function(e, r) {
  var a = e.alwaysShow, l = e.ifOverflow;
  return a && (l = "extendDomain"), l === r;
}, y0, $C;
function qG() {
  if ($C) return y0;
  $C = 1;
  var t = SN();
  function e(r, a, l) {
    a == "__proto__" && t ? t(r, a, {
      configurable: !0,
      enumerable: !0,
      value: l,
      writable: !0
    }) : r[a] = l;
  }
  return y0 = e, y0;
}
var p0, UC;
function zG() {
  if (UC) return p0;
  UC = 1;
  var t = qG(), e = bN(), r = Pa();
  function a(l, o) {
    var f = {};
    return o = r(o, 3), e(l, function(s, d, y) {
      t(f, d, o(s, d, y));
    }), f;
  }
  return p0 = a, p0;
}
var BG = zG();
const $G = /* @__PURE__ */ ee(BG);
var m0, LC;
function UG() {
  if (LC) return m0;
  LC = 1;
  function t(e, r) {
    for (var a = -1, l = e == null ? 0 : e.length; ++a < l; )
      if (!r(e[a], a, e))
        return !1;
    return !0;
  }
  return m0 = t, m0;
}
var g0, IC;
function LG() {
  if (IC) return g0;
  IC = 1;
  var t = p1();
  function e(r, a) {
    var l = !0;
    return t(r, function(o, f, s) {
      return l = !!a(o, f, s), l;
    }), l;
  }
  return g0 = e, g0;
}
var b0, HC;
function IG() {
  if (HC) return b0;
  HC = 1;
  var t = UG(), e = LG(), r = Pa(), a = ln(), l = mh();
  function o(f, s, d) {
    var y = a(f) ? t : e;
    return d && l(f, s, d) && (s = void 0), y(f, r(s, 3));
  }
  return b0 = o, b0;
}
var HG = IG();
const iR = /* @__PURE__ */ ee(HG);
var GG = ["x", "y"];
function rc(t) {
  "@babel/helpers - typeof";
  return rc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, rc(t);
}
function Eb() {
  return Eb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Eb.apply(this, arguments);
}
function GC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function po(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? GC(Object(r), !0).forEach(function(a) {
      kG(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : GC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function kG(t, e, r) {
  return e = YG(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function YG(t) {
  var e = XG(t, "string");
  return rc(e) == "symbol" ? e : e + "";
}
function XG(t, e) {
  if (rc(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (rc(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function VG(t, e) {
  if (t == null) return {};
  var r = KG(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function KG(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function ZG(t, e) {
  var r = t.x, a = t.y, l = VG(t, GG), o = "".concat(r), f = parseInt(o, 10), s = "".concat(a), d = parseInt(s, 10), y = "".concat(e.height || l.height), m = parseInt(y, 10), p = "".concat(e.width || l.width), g = parseInt(p, 10);
  return po(po(po(po(po({}, e), l), f ? {
    x: f
  } : {}), d ? {
    y: d
  } : {}), {}, {
    height: m,
    width: g,
    name: e.name,
    radius: e.radius
  });
}
function kC(t) {
  return /* @__PURE__ */ B.createElement(lG, Eb({
    shapeType: "rectangle",
    propTransformer: ZG,
    activeClassName: "recharts-active-bar"
  }, t));
}
var QG = function(e) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return function(a, l) {
    if (typeof e == "number") return e;
    var o = ct(a) || Iz(a);
    return o ? e(a, l) : (o || Ai(), r);
  };
}, FG = ["value", "background"], uR;
function Xu(t) {
  "@babel/helpers - typeof";
  return Xu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Xu(t);
}
function WG(t, e) {
  if (t == null) return {};
  var r = JG(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function JG(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function Ks() {
  return Ks = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Ks.apply(this, arguments);
}
function YC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function be(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? YC(Object(r), !0).forEach(function(a) {
      Ca(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : YC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function tk(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function XC(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, oR(a.key), a);
  }
}
function ek(t, e, r) {
  return e && XC(t.prototype, e), r && XC(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function nk(t, e, r) {
  return e = Zs(e), rk(t, lR() ? Reflect.construct(e, r || [], Zs(t).constructor) : e.apply(t, r));
}
function rk(t, e) {
  if (e && (Xu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return ak(t);
}
function ak(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function lR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (lR = function() {
    return !!t;
  })();
}
function Zs(t) {
  return Zs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Zs(t);
}
function ik(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Mb(t, e);
}
function Mb(t, e) {
  return Mb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Mb(t, e);
}
function Ca(t, e, r) {
  return e = oR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function oR(t) {
  var e = uk(t, "string");
  return Xu(e) == "symbol" ? e : e + "";
}
function uk(t, e) {
  if (Xu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Xu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var pc = /* @__PURE__ */ (function(t) {
  function e() {
    var r;
    tk(this, e);
    for (var a = arguments.length, l = new Array(a), o = 0; o < a; o++)
      l[o] = arguments[o];
    return r = nk(this, e, [].concat(l)), Ca(r, "state", {
      isAnimationFinished: !1
    }), Ca(r, "id", fc("recharts-bar-")), Ca(r, "handleAnimationEnd", function() {
      var f = r.props.onAnimationEnd;
      r.setState({
        isAnimationFinished: !0
      }), f && f();
    }), Ca(r, "handleAnimationStart", function() {
      var f = r.props.onAnimationStart;
      r.setState({
        isAnimationFinished: !1
      }), f && f();
    }), r;
  }
  return ik(e, t), ek(e, [{
    key: "renderRectanglesStatically",
    value: function(a) {
      var l = this, o = this.props, f = o.shape, s = o.dataKey, d = o.activeIndex, y = o.activeBar, m = Dt(this.props, !1);
      return a && a.map(function(p, g) {
        var S = g === d, x = S ? y : f, O = be(be(be({}, m), p), {}, {
          isActive: S,
          option: x,
          index: g,
          dataKey: s,
          onAnimationStart: l.handleAnimationStart,
          onAnimationEnd: l.handleAnimationEnd
        });
        return /* @__PURE__ */ B.createElement(fe, Ks({
          className: "recharts-bar-rectangle"
        }, os(l.props, p, g), {
          // https://github.com/recharts/recharts/issues/5415
          // eslint-disable-next-line react/no-array-index-key
          key: "rectangle-".concat(p == null ? void 0 : p.x, "-").concat(p == null ? void 0 : p.y, "-").concat(p == null ? void 0 : p.value, "-").concat(g)
        }), /* @__PURE__ */ B.createElement(kC, O));
      });
    }
  }, {
    key: "renderRectanglesWithAnimation",
    value: function() {
      var a = this, l = this.props, o = l.data, f = l.layout, s = l.isAnimationActive, d = l.animationBegin, y = l.animationDuration, m = l.animationEasing, p = l.animationId, g = this.state.prevData;
      return /* @__PURE__ */ B.createElement(Xr, {
        begin: d,
        duration: y,
        isActive: s,
        easing: m,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "bar-".concat(p),
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function(S) {
        var x = S.t, O = o.map(function(_, T) {
          var E = g && g[T];
          if (E) {
            var C = zn(E.x, _.x), N = zn(E.y, _.y), A = zn(E.width, _.width), w = zn(E.height, _.height);
            return be(be({}, _), {}, {
              x: C(x),
              y: N(x),
              width: A(x),
              height: w(x)
            });
          }
          if (f === "horizontal") {
            var j = zn(0, _.height), D = j(x);
            return be(be({}, _), {}, {
              y: _.y + _.height - D,
              height: D
            });
          }
          var z = zn(0, _.width), K = z(x);
          return be(be({}, _), {}, {
            width: K
          });
        });
        return /* @__PURE__ */ B.createElement(fe, null, a.renderRectanglesStatically(O));
      });
    }
  }, {
    key: "renderRectangles",
    value: function() {
      var a = this.props, l = a.data, o = a.isAnimationActive, f = this.state.prevData;
      return o && l && l.length && (!f || !$o(f, l)) ? this.renderRectanglesWithAnimation() : this.renderRectanglesStatically(l);
    }
  }, {
    key: "renderBackground",
    value: function() {
      var a = this, l = this.props, o = l.data, f = l.dataKey, s = l.activeIndex, d = Dt(this.props.background, !1);
      return o.map(function(y, m) {
        y.value;
        var p = y.background, g = WG(y, FG);
        if (!p)
          return null;
        var S = be(be(be(be(be({}, g), {}, {
          fill: "#eee"
        }, p), d), os(a.props, y, m)), {}, {
          onAnimationStart: a.handleAnimationStart,
          onAnimationEnd: a.handleAnimationEnd,
          dataKey: f,
          index: m,
          className: "recharts-bar-background-rectangle"
        });
        return /* @__PURE__ */ B.createElement(kC, Ks({
          key: "background-bar-".concat(m),
          option: a.props.background,
          isActive: m === s
        }, S));
      });
    }
  }, {
    key: "renderErrorBar",
    value: function(a, l) {
      if (this.props.isAnimationActive && !this.state.isAnimationFinished)
        return null;
      var o = this.props, f = o.data, s = o.xAxis, d = o.yAxis, y = o.layout, m = o.children, p = Fn(m, Ch);
      if (!p)
        return null;
      var g = y === "vertical" ? f[0].height / 2 : f[0].width / 2, S = function(_, T) {
        var E = Array.isArray(_.value) ? _.value[1] : _.value;
        return {
          x: _.x,
          y: _.y,
          value: E,
          errorVal: On(_, T)
        };
      }, x = {
        clipPath: a ? "url(#clipPath-".concat(l, ")") : null
      };
      return /* @__PURE__ */ B.createElement(fe, x, p.map(function(O) {
        return /* @__PURE__ */ B.cloneElement(O, {
          key: "error-bar-".concat(l, "-").concat(O.props.dataKey),
          data: f,
          xAxis: s,
          yAxis: d,
          layout: y,
          offset: g,
          dataPointFormatter: S
        });
      }));
    }
  }, {
    key: "render",
    value: function() {
      var a = this.props, l = a.hide, o = a.data, f = a.className, s = a.xAxis, d = a.yAxis, y = a.left, m = a.top, p = a.width, g = a.height, S = a.isAnimationActive, x = a.background, O = a.id;
      if (l || !o || !o.length)
        return null;
      var _ = this.state.isAnimationFinished, T = $t("recharts-bar", f), E = s && s.allowDataOverflow, C = d && d.allowDataOverflow, N = E || C, A = qt(O) ? this.id : O;
      return /* @__PURE__ */ B.createElement(fe, {
        className: T
      }, E || C ? /* @__PURE__ */ B.createElement("defs", null, /* @__PURE__ */ B.createElement("clipPath", {
        id: "clipPath-".concat(A)
      }, /* @__PURE__ */ B.createElement("rect", {
        x: E ? y : y - p / 2,
        y: C ? m : m - g / 2,
        width: E ? p : p * 2,
        height: C ? g : g * 2
      }))) : null, /* @__PURE__ */ B.createElement(fe, {
        className: "recharts-bar-rectangles",
        clipPath: N ? "url(#clipPath-".concat(A, ")") : null
      }, x ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(N, A), (!S || _) && Na.renderCallByParent(this.props, o));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function(a, l) {
      return a.animationId !== l.prevAnimationId ? {
        prevAnimationId: a.animationId,
        curData: a.data,
        prevData: l.curData
      } : a.data !== l.curData ? {
        curData: a.data
      } : null;
    }
  }]);
})(ot.PureComponent);
uR = pc;
Ca(pc, "displayName", "Bar");
Ca(pc, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  legendType: "rect",
  minPointSize: 0,
  hide: !1,
  data: [],
  layout: "vertical",
  activeBar: !1,
  isAnimationActive: !ul.isSsr,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease"
});
Ca(pc, "getComposedData", function(t) {
  var e = t.props, r = t.item, a = t.barPosition, l = t.bandSize, o = t.xAxis, f = t.yAxis, s = t.xAxisTicks, d = t.yAxisTicks, y = t.stackedData, m = t.dataStartIndex, p = t.displayedData, g = t.offset, S = mI(a, r);
  if (!S)
    return null;
  var x = e.layout, O = r.type.defaultProps, _ = O !== void 0 ? be(be({}, O), r.props) : r.props, T = _.dataKey, E = _.children, C = _.minPointSize, N = x === "horizontal" ? f : o, A = y ? N.scale.domain() : null, w = wI({
    numericAxis: N
  }), j = Fn(E, MN), D = p.map(function(z, K) {
    var I, $, Z, W, V, H;
    y ? I = gI(y[m + K], A) : (I = On(z, T), Array.isArray(I) || (I = [w, I]));
    var Q = QG(C, uR.defaultProps.minPointSize)(I[1], K);
    if (x === "horizontal") {
      var J, ut = [f.scale(I[0]), f.scale(I[1])], lt = ut[0], gt = ut[1];
      $ = RM({
        axis: o,
        ticks: s,
        bandSize: l,
        offset: S.offset,
        entry: z,
        index: K
      }), Z = (J = gt ?? lt) !== null && J !== void 0 ? J : void 0, W = S.size;
      var st = lt - gt;
      if (V = Number.isNaN(st) ? 0 : st, H = {
        x: $,
        y: f.y,
        width: W,
        height: f.height
      }, Math.abs(Q) > 0 && Math.abs(V) < Math.abs(Q)) {
        var _t = Qn(V || Q) * (Math.abs(Q) - Math.abs(V));
        Z -= _t, V += _t;
      }
    } else {
      var P = [o.scale(I[0]), o.scale(I[1])], rt = P[0], dt = P[1];
      if ($ = rt, Z = RM({
        axis: f,
        ticks: d,
        bandSize: l,
        offset: S.offset,
        entry: z,
        index: K
      }), W = dt - rt, V = S.size, H = {
        x: o.x,
        y: Z,
        width: o.width,
        height: V
      }, Math.abs(Q) > 0 && Math.abs(W) < Math.abs(Q)) {
        var mt = Qn(W || Q) * (Math.abs(Q) - Math.abs(W));
        W += mt;
      }
    }
    return be(be(be({}, z), {}, {
      x: $,
      y: Z,
      width: W,
      height: V,
      value: y ? I : I[1],
      payload: z,
      background: H
    }, j && j[K] && j[K].props), {}, {
      tooltipPayload: [kD(r, z)],
      tooltipPosition: {
        x: $ + W / 2,
        y: Z + V / 2
      }
    });
  });
  return be({
    data: D,
    layout: x
  }, g);
});
function ac(t) {
  "@babel/helpers - typeof";
  return ac = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ac(t);
}
function lk(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function VC(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, cR(a.key), a);
  }
}
function ok(t, e, r) {
  return e && VC(t.prototype, e), r && VC(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function KC(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Kn(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? KC(Object(r), !0).forEach(function(a) {
      Dh(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : KC(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function Dh(t, e, r) {
  return e = cR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function cR(t) {
  var e = ck(t, "string");
  return ac(e) == "symbol" ? e : e + "";
}
function ck(t, e) {
  if (ac(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (ac(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var fk = function(e, r, a, l, o) {
  var f = e.width, s = e.height, d = e.layout, y = e.children, m = Object.keys(r), p = {
    left: a.left,
    leftMirror: a.left,
    right: f - a.right,
    rightMirror: f - a.right,
    top: a.top,
    topMirror: a.top,
    bottom: s - a.bottom,
    bottomMirror: s - a.bottom
  }, g = !!_n(y, pc);
  return m.reduce(function(S, x) {
    var O = r[x], _ = O.orientation, T = O.domain, E = O.padding, C = E === void 0 ? {} : E, N = O.mirror, A = O.reversed, w = "".concat(_).concat(N ? "Mirror" : ""), j, D, z, K, I;
    if (O.type === "number" && (O.padding === "gap" || O.padding === "no-gap")) {
      var $ = T[1] - T[0], Z = 1 / 0, W = O.categoricalDomain.sort(kz);
      if (W.forEach(function(P, rt) {
        rt > 0 && (Z = Math.min((P || 0) - (W[rt - 1] || 0), Z));
      }), Number.isFinite(Z)) {
        var V = Z / $, H = O.layout === "vertical" ? a.height : a.width;
        if (O.padding === "gap" && (j = V * H / 2), O.padding === "no-gap") {
          var Q = Si(e.barCategoryGap, V * H), J = V * H / 2;
          j = J - Q - (J - Q) / H * Q;
        }
      }
    }
    l === "xAxis" ? D = [a.left + (C.left || 0) + (j || 0), a.left + a.width - (C.right || 0) - (j || 0)] : l === "yAxis" ? D = d === "horizontal" ? [a.top + a.height - (C.bottom || 0), a.top + (C.top || 0)] : [a.top + (C.top || 0) + (j || 0), a.top + a.height - (C.bottom || 0) - (j || 0)] : D = O.range, A && (D = [D[1], D[0]]);
    var ut = yI(O, o, g), lt = ut.scale, gt = ut.realScaleType;
    lt.domain(T).range(D), pI(lt);
    var st = AI(lt, Kn(Kn({}, O), {}, {
      realScaleType: gt
    }));
    l === "xAxis" ? (I = _ === "top" && !N || _ === "bottom" && N, z = a.left, K = p[w] - I * O.height) : l === "yAxis" && (I = _ === "left" && !N || _ === "right" && N, z = p[w] - I * O.width, K = a.top);
    var _t = Kn(Kn(Kn({}, O), st), {}, {
      realScaleType: gt,
      x: z,
      y: K,
      scale: lt,
      width: l === "xAxis" ? a.width : O.width,
      height: l === "yAxis" ? a.height : O.height
    });
    return _t.bandSize = Ps(_t, st), !O.hide && l === "xAxis" ? p[w] += (I ? -1 : 1) * _t.height : O.hide || (p[w] += (I ? -1 : 1) * _t.width), Kn(Kn({}, S), {}, Dh({}, x, _t));
  }, {});
}, fR = function(e, r) {
  var a = e.x, l = e.y, o = r.x, f = r.y;
  return {
    x: Math.min(a, o),
    y: Math.min(l, f),
    width: Math.abs(o - a),
    height: Math.abs(f - l)
  };
}, sk = function(e) {
  var r = e.x1, a = e.y1, l = e.x2, o = e.y2;
  return fR({
    x: r,
    y: a
  }, {
    x: l,
    y: o
  });
}, sR = /* @__PURE__ */ (function() {
  function t(e) {
    lk(this, t), this.scale = e;
  }
  return ok(t, [{
    key: "domain",
    get: function() {
      return this.scale.domain;
    }
  }, {
    key: "range",
    get: function() {
      return this.scale.range;
    }
  }, {
    key: "rangeMin",
    get: function() {
      return this.range()[0];
    }
  }, {
    key: "rangeMax",
    get: function() {
      return this.range()[1];
    }
  }, {
    key: "bandwidth",
    get: function() {
      return this.scale.bandwidth;
    }
  }, {
    key: "apply",
    value: function(r) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, l = a.bandAware, o = a.position;
      if (r !== void 0) {
        if (o)
          switch (o) {
            case "start":
              return this.scale(r);
            case "middle": {
              var f = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(r) + f;
            }
            case "end": {
              var s = this.bandwidth ? this.bandwidth() : 0;
              return this.scale(r) + s;
            }
            default:
              return this.scale(r);
          }
        if (l) {
          var d = this.bandwidth ? this.bandwidth() / 2 : 0;
          return this.scale(r) + d;
        }
        return this.scale(r);
      }
    }
  }, {
    key: "isInRange",
    value: function(r) {
      var a = this.range(), l = a[0], o = a[a.length - 1];
      return l <= o ? r >= l && r <= o : r >= o && r <= l;
    }
  }], [{
    key: "create",
    value: function(r) {
      return new t(r);
    }
  }]);
})();
Dh(sR, "EPS", 1e-4);
var K1 = function(e) {
  var r = Object.keys(e).reduce(function(a, l) {
    return Kn(Kn({}, a), {}, Dh({}, l, sR.create(e[l])));
  }, {});
  return Kn(Kn({}, r), {}, {
    apply: function(l) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, f = o.bandAware, s = o.position;
      return $G(l, function(d, y) {
        return r[y].apply(d, {
          bandAware: f,
          position: s
        });
      });
    },
    isInRange: function(l) {
      return iR(l, function(o, f) {
        return r[f].isInRange(o);
      });
    }
  });
};
function hk(t) {
  return (t % 180 + 180) % 180;
}
var dk = function(e) {
  var r = e.width, a = e.height, l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, o = hk(l), f = o * Math.PI / 180, s = Math.atan(a / r), d = f > s && f < Math.PI - s ? a / Math.sin(f) : r / Math.cos(f);
  return Math.abs(d);
}, _0, ZC;
function vk() {
  if (ZC) return _0;
  ZC = 1;
  var t = Pa(), e = sc(), r = yh();
  function a(l) {
    return function(o, f, s) {
      var d = Object(o);
      if (!e(o)) {
        var y = t(f, 3);
        o = r(o), f = function(p) {
          return y(d[p], p, d);
        };
      }
      var m = l(o, f, s);
      return m > -1 ? d[y ? o[m] : m] : void 0;
    };
  }
  return _0 = a, _0;
}
var S0, QC;
function yk() {
  if (QC) return S0;
  QC = 1;
  var t = eR();
  function e(r) {
    var a = t(r), l = a % 1;
    return a === a ? l ? a - l : a : 0;
  }
  return S0 = e, S0;
}
var O0, FC;
function pk() {
  if (FC) return O0;
  FC = 1;
  var t = vN(), e = Pa(), r = yk(), a = Math.max;
  function l(o, f, s) {
    var d = o == null ? 0 : o.length;
    if (!d)
      return -1;
    var y = s == null ? 0 : r(s);
    return y < 0 && (y = a(d + y, 0)), t(o, e(f, 3), y);
  }
  return O0 = l, O0;
}
var x0, WC;
function mk() {
  if (WC) return x0;
  WC = 1;
  var t = vk(), e = pk(), r = t(e);
  return x0 = r, x0;
}
var gk = mk();
const bk = /* @__PURE__ */ ee(gk);
var _k = Tj();
const Sk = /* @__PURE__ */ ee(_k);
var Ok = Sk(function(t) {
  return {
    x: t.left,
    y: t.top,
    width: t.width,
    height: t.height
  };
}, function(t) {
  return ["l", t.left, "t", t.top, "w", t.width, "h", t.height].join("");
}), Z1 = /* @__PURE__ */ ot.createContext(void 0), Q1 = /* @__PURE__ */ ot.createContext(void 0), hR = /* @__PURE__ */ ot.createContext(void 0), dR = /* @__PURE__ */ ot.createContext({}), vR = /* @__PURE__ */ ot.createContext(void 0), yR = /* @__PURE__ */ ot.createContext(0), pR = /* @__PURE__ */ ot.createContext(0), JC = function(e) {
  var r = e.state, a = r.xAxisMap, l = r.yAxisMap, o = r.offset, f = e.clipPathId, s = e.children, d = e.width, y = e.height, m = Ok(o);
  return /* @__PURE__ */ B.createElement(Z1.Provider, {
    value: a
  }, /* @__PURE__ */ B.createElement(Q1.Provider, {
    value: l
  }, /* @__PURE__ */ B.createElement(dR.Provider, {
    value: o
  }, /* @__PURE__ */ B.createElement(hR.Provider, {
    value: m
  }, /* @__PURE__ */ B.createElement(vR.Provider, {
    value: f
  }, /* @__PURE__ */ B.createElement(yR.Provider, {
    value: y
  }, /* @__PURE__ */ B.createElement(pR.Provider, {
    value: d
  }, s)))))));
}, xk = function() {
  return ot.useContext(vR);
}, mR = function(e) {
  var r = ot.useContext(Z1);
  r == null && Ai();
  var a = r[e];
  return a == null && Ai(), a;
}, Ak = function() {
  var e = ot.useContext(Z1);
  return Ea(e);
}, wk = function() {
  var e = ot.useContext(Q1), r = bk(e, function(a) {
    return iR(a.domain, Number.isFinite);
  });
  return r || Ea(e);
}, gR = function(e) {
  var r = ot.useContext(Q1);
  r == null && Ai();
  var a = r[e];
  return a == null && Ai(), a;
}, Tk = function() {
  var e = ot.useContext(hR);
  return e;
}, Ek = function() {
  return ot.useContext(dR);
}, F1 = function() {
  return ot.useContext(pR);
}, W1 = function() {
  return ot.useContext(yR);
};
function Vu(t) {
  "@babel/helpers - typeof";
  return Vu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Vu(t);
}
function Mk(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Ck(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, _R(a.key), a);
  }
}
function jk(t, e, r) {
  return e && Ck(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function Nk(t, e, r) {
  return e = Qs(e), Dk(t, bR() ? Reflect.construct(e, r || [], Qs(t).constructor) : e.apply(t, r));
}
function Dk(t, e) {
  if (e && (Vu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return Rk(t);
}
function Rk(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function bR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (bR = function() {
    return !!t;
  })();
}
function Qs(t) {
  return Qs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Qs(t);
}
function Pk(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Cb(t, e);
}
function Cb(t, e) {
  return Cb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Cb(t, e);
}
function tj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function ej(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? tj(Object(r), !0).forEach(function(a) {
      J1(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : tj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function J1(t, e, r) {
  return e = _R(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function _R(t) {
  var e = qk(t, "string");
  return Vu(e) == "symbol" ? e : e + "";
}
function qk(t, e) {
  if (Vu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Vu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function zk(t, e) {
  return Lk(t) || Uk(t, e) || $k(t, e) || Bk();
}
function Bk() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $k(t, e) {
  if (t) {
    if (typeof t == "string") return nj(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return nj(t, e);
  }
}
function nj(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function Uk(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function Lk(t) {
  if (Array.isArray(t)) return t;
}
function jb() {
  return jb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, jb.apply(this, arguments);
}
var Ik = function(e, r) {
  var a;
  return /* @__PURE__ */ B.isValidElement(e) ? a = /* @__PURE__ */ B.cloneElement(e, r) : Et(e) ? a = e(r) : a = /* @__PURE__ */ B.createElement("line", jb({}, r, {
    className: "recharts-reference-line-line"
  })), a;
}, Hk = function(e, r, a, l, o, f, s, d, y) {
  var m = o.x, p = o.y, g = o.width, S = o.height;
  if (a) {
    var x = y.y, O = e.y.apply(x, {
      position: f
    });
    if (pr(y, "discard") && !e.y.isInRange(O))
      return null;
    var _ = [{
      x: m + g,
      y: O
    }, {
      x: m,
      y: O
    }];
    return d === "left" ? _.reverse() : _;
  }
  if (r) {
    var T = y.x, E = e.x.apply(T, {
      position: f
    });
    if (pr(y, "discard") && !e.x.isInRange(E))
      return null;
    var C = [{
      x: E,
      y: p + S
    }, {
      x: E,
      y: p
    }];
    return s === "top" ? C.reverse() : C;
  }
  if (l) {
    var N = y.segment, A = N.map(function(w) {
      return e.apply(w, {
        position: f
      });
    });
    return pr(y, "discard") && PG(A, function(w) {
      return !e.isInRange(w);
    }) ? null : A;
  }
  return null;
};
function Gk(t) {
  var e = t.x, r = t.y, a = t.segment, l = t.xAxisId, o = t.yAxisId, f = t.shape, s = t.className, d = t.alwaysShow, y = xk(), m = mR(l), p = gR(o), g = Tk();
  if (!y || !g)
    return null;
  Ir(d === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
  var S = K1({
    x: m.scale,
    y: p.scale
  }), x = Ae(e), O = Ae(r), _ = a && a.length === 2, T = Hk(S, x, O, _, g, t.position, m.orientation, p.orientation, t);
  if (!T)
    return null;
  var E = zk(T, 2), C = E[0], N = C.x, A = C.y, w = E[1], j = w.x, D = w.y, z = pr(t, "hidden") ? "url(#".concat(y, ")") : void 0, K = ej(ej({
    clipPath: z
  }, Dt(t, !0)), {}, {
    x1: N,
    y1: A,
    x2: j,
    y2: D
  });
  return /* @__PURE__ */ B.createElement(fe, {
    className: $t("recharts-reference-line", s)
  }, Ik(f, K), Ve.renderCallByParent(t, sk({
    x1: N,
    y1: A,
    x2: j,
    y2: D
  })));
}
var t_ = /* @__PURE__ */ (function(t) {
  function e() {
    return Mk(this, e), Nk(this, e, arguments);
  }
  return Pk(e, t), jk(e, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ B.createElement(Gk, this.props);
    }
  }]);
})(B.Component);
J1(t_, "displayName", "ReferenceLine");
J1(t_, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  fill: "none",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
  position: "middle"
});
function Nb() {
  return Nb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Nb.apply(this, arguments);
}
function Ku(t) {
  "@babel/helpers - typeof";
  return Ku = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ku(t);
}
function rj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function aj(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? rj(Object(r), !0).forEach(function(a) {
      Rh(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : rj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function kk(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Yk(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, OR(a.key), a);
  }
}
function Xk(t, e, r) {
  return e && Yk(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function Vk(t, e, r) {
  return e = Fs(e), Kk(t, SR() ? Reflect.construct(e, r || [], Fs(t).constructor) : e.apply(t, r));
}
function Kk(t, e) {
  if (e && (Ku(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return Zk(t);
}
function Zk(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function SR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (SR = function() {
    return !!t;
  })();
}
function Fs(t) {
  return Fs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Fs(t);
}
function Qk(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Db(t, e);
}
function Db(t, e) {
  return Db = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Db(t, e);
}
function Rh(t, e, r) {
  return e = OR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function OR(t) {
  var e = Fk(t, "string");
  return Ku(e) == "symbol" ? e : e + "";
}
function Fk(t, e) {
  if (Ku(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Ku(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Wk = function(e) {
  var r = e.x, a = e.y, l = e.xAxis, o = e.yAxis, f = K1({
    x: l.scale,
    y: o.scale
  }), s = f.apply({
    x: r,
    y: a
  }, {
    bandAware: !0
  });
  return pr(e, "discard") && !f.isInRange(s) ? null : s;
}, Ph = /* @__PURE__ */ (function(t) {
  function e() {
    return kk(this, e), Vk(this, e, arguments);
  }
  return Qk(e, t), Xk(e, [{
    key: "render",
    value: function() {
      var a = this.props, l = a.x, o = a.y, f = a.r, s = a.alwaysShow, d = a.clipPathId, y = Ae(l), m = Ae(o);
      if (Ir(s === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !y || !m)
        return null;
      var p = Wk(this.props);
      if (!p)
        return null;
      var g = p.x, S = p.y, x = this.props, O = x.shape, _ = x.className, T = pr(this.props, "hidden") ? "url(#".concat(d, ")") : void 0, E = aj(aj({
        clipPath: T
      }, Dt(this.props, !0)), {}, {
        cx: g,
        cy: S
      });
      return /* @__PURE__ */ B.createElement(fe, {
        className: $t("recharts-reference-dot", _)
      }, e.renderDot(O, E), Ve.renderCallByParent(this.props, {
        x: g - f,
        y: S - f,
        width: 2 * f,
        height: 2 * f
      }));
    }
  }]);
})(B.Component);
Rh(Ph, "displayName", "ReferenceDot");
Rh(Ph, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#fff",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1
});
Rh(Ph, "renderDot", function(t, e) {
  var r;
  return /* @__PURE__ */ B.isValidElement(t) ? r = /* @__PURE__ */ B.cloneElement(t, e) : Et(t) ? r = t(e) : r = /* @__PURE__ */ B.createElement(V1, Nb({}, e, {
    cx: e.cx,
    cy: e.cy,
    className: "recharts-reference-dot-dot"
  })), r;
});
function Rb() {
  return Rb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Rb.apply(this, arguments);
}
function Zu(t) {
  "@babel/helpers - typeof";
  return Zu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Zu(t);
}
function ij(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function uj(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? ij(Object(r), !0).forEach(function(a) {
      qh(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : ij(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function Jk(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function tY(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, AR(a.key), a);
  }
}
function eY(t, e, r) {
  return e && tY(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function nY(t, e, r) {
  return e = Ws(e), rY(t, xR() ? Reflect.construct(e, r || [], Ws(t).constructor) : e.apply(t, r));
}
function rY(t, e) {
  if (e && (Zu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return aY(t);
}
function aY(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function xR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (xR = function() {
    return !!t;
  })();
}
function Ws(t) {
  return Ws = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Ws(t);
}
function iY(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Pb(t, e);
}
function Pb(t, e) {
  return Pb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Pb(t, e);
}
function qh(t, e, r) {
  return e = AR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function AR(t) {
  var e = uY(t, "string");
  return Zu(e) == "symbol" ? e : e + "";
}
function uY(t, e) {
  if (Zu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Zu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var lY = function(e, r, a, l, o) {
  var f = o.x1, s = o.x2, d = o.y1, y = o.y2, m = o.xAxis, p = o.yAxis;
  if (!m || !p) return null;
  var g = K1({
    x: m.scale,
    y: p.scale
  }), S = {
    x: e ? g.x.apply(f, {
      position: "start"
    }) : g.x.rangeMin,
    y: a ? g.y.apply(d, {
      position: "start"
    }) : g.y.rangeMin
  }, x = {
    x: r ? g.x.apply(s, {
      position: "end"
    }) : g.x.rangeMax,
    y: l ? g.y.apply(y, {
      position: "end"
    }) : g.y.rangeMax
  };
  return pr(o, "discard") && (!g.isInRange(S) || !g.isInRange(x)) ? null : fR(S, x);
}, zh = /* @__PURE__ */ (function(t) {
  function e() {
    return Jk(this, e), nY(this, e, arguments);
  }
  return iY(e, t), eY(e, [{
    key: "render",
    value: function() {
      var a = this.props, l = a.x1, o = a.x2, f = a.y1, s = a.y2, d = a.className, y = a.alwaysShow, m = a.clipPathId;
      Ir(y === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var p = Ae(l), g = Ae(o), S = Ae(f), x = Ae(s), O = this.props.shape;
      if (!p && !g && !S && !x && !O)
        return null;
      var _ = lY(p, g, S, x, this.props);
      if (!_ && !O)
        return null;
      var T = pr(this.props, "hidden") ? "url(#".concat(m, ")") : void 0;
      return /* @__PURE__ */ B.createElement(fe, {
        className: $t("recharts-reference-area", d)
      }, e.renderRect(O, uj(uj({
        clipPath: T
      }, Dt(this.props, !0)), _)), Ve.renderCallByParent(this.props, _));
    }
  }]);
})(B.Component);
qh(zh, "displayName", "ReferenceArea");
qh(zh, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#ccc",
  fillOpacity: 0.5,
  stroke: "none",
  strokeWidth: 1
});
qh(zh, "renderRect", function(t, e) {
  var r;
  return /* @__PURE__ */ B.isValidElement(t) ? r = /* @__PURE__ */ B.cloneElement(t, e) : Et(t) ? r = t(e) : r = /* @__PURE__ */ B.createElement(X1, Rb({}, e, {
    className: "recharts-reference-area-rect"
  })), r;
});
function wR(t, e, r) {
  if (e < 1)
    return [];
  if (e === 1 && r === void 0)
    return t;
  for (var a = [], l = 0; l < t.length; l += e)
    a.push(t[l]);
  return a;
}
function oY(t, e, r) {
  var a = {
    width: t.width + e.width,
    height: t.height + e.height
  };
  return dk(a, r);
}
function cY(t, e, r) {
  var a = r === "width", l = t.x, o = t.y, f = t.width, s = t.height;
  return e === 1 ? {
    start: a ? l : o,
    end: a ? l + f : o + s
  } : {
    start: a ? l + f : o + s,
    end: a ? l : o
  };
}
function Js(t, e, r, a, l) {
  if (t * e < t * a || t * e > t * l)
    return !1;
  var o = r();
  return t * (e - t * o / 2 - a) >= 0 && t * (e + t * o / 2 - l) <= 0;
}
function fY(t, e) {
  return wR(t, e + 1);
}
function sY(t, e, r, a, l) {
  for (var o = (a || []).slice(), f = e.start, s = e.end, d = 0, y = 1, m = f, p = function() {
    var x = a == null ? void 0 : a[d];
    if (x === void 0)
      return {
        v: wR(a, y)
      };
    var O = d, _, T = function() {
      return _ === void 0 && (_ = r(x, O)), _;
    }, E = x.coordinate, C = d === 0 || Js(t, E, T, m, s);
    C || (d = 0, m = f, y += 1), C && (m = E + t * (T() / 2 + l), d += y);
  }, g; y <= o.length; )
    if (g = p(), g) return g.v;
  return [];
}
function ic(t) {
  "@babel/helpers - typeof";
  return ic = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ic(t);
}
function lj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Xe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? lj(Object(r), !0).forEach(function(a) {
      hY(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : lj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function hY(t, e, r) {
  return e = dY(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function dY(t) {
  var e = vY(t, "string");
  return ic(e) == "symbol" ? e : e + "";
}
function vY(t, e) {
  if (ic(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (ic(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function yY(t, e, r, a, l) {
  for (var o = (a || []).slice(), f = o.length, s = e.start, d = e.end, y = function(g) {
    var S = o[g], x, O = function() {
      return x === void 0 && (x = r(S, g)), x;
    };
    if (g === f - 1) {
      var _ = t * (S.coordinate + t * O() / 2 - d);
      o[g] = S = Xe(Xe({}, S), {}, {
        tickCoord: _ > 0 ? S.coordinate - _ * t : S.coordinate
      });
    } else
      o[g] = S = Xe(Xe({}, S), {}, {
        tickCoord: S.coordinate
      });
    var T = Js(t, S.tickCoord, O, s, d);
    T && (d = S.tickCoord - t * (O() / 2 + l), o[g] = Xe(Xe({}, S), {}, {
      isShow: !0
    }));
  }, m = f - 1; m >= 0; m--)
    y(m);
  return o;
}
function pY(t, e, r, a, l, o) {
  var f = (a || []).slice(), s = f.length, d = e.start, y = e.end;
  if (o) {
    var m = a[s - 1], p = r(m, s - 1), g = t * (m.coordinate + t * p / 2 - y);
    f[s - 1] = m = Xe(Xe({}, m), {}, {
      tickCoord: g > 0 ? m.coordinate - g * t : m.coordinate
    });
    var S = Js(t, m.tickCoord, function() {
      return p;
    }, d, y);
    S && (y = m.tickCoord - t * (p / 2 + l), f[s - 1] = Xe(Xe({}, m), {}, {
      isShow: !0
    }));
  }
  for (var x = o ? s - 1 : s, O = function(E) {
    var C = f[E], N, A = function() {
      return N === void 0 && (N = r(C, E)), N;
    };
    if (E === 0) {
      var w = t * (C.coordinate - t * A() / 2 - d);
      f[E] = C = Xe(Xe({}, C), {}, {
        tickCoord: w < 0 ? C.coordinate - w * t : C.coordinate
      });
    } else
      f[E] = C = Xe(Xe({}, C), {}, {
        tickCoord: C.coordinate
      });
    var j = Js(t, C.tickCoord, A, d, y);
    j && (d = C.tickCoord + t * (A() / 2 + l), f[E] = Xe(Xe({}, C), {}, {
      isShow: !0
    }));
  }, _ = 0; _ < x; _++)
    O(_);
  return f;
}
function e_(t, e, r) {
  var a = t.tick, l = t.ticks, o = t.viewBox, f = t.minTickGap, s = t.orientation, d = t.interval, y = t.tickFormatter, m = t.unit, p = t.angle;
  if (!l || !l.length || !a)
    return [];
  if (ct(d) || ul.isSsr)
    return fY(l, typeof d == "number" && ct(d) ? d : 0);
  var g = [], S = s === "top" || s === "bottom" ? "width" : "height", x = m && S === "width" ? So(m, {
    fontSize: e,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, O = function(C, N) {
    var A = Et(y) ? y(C.value, N) : C.value;
    return S === "width" ? oY(So(A, {
      fontSize: e,
      letterSpacing: r
    }), x, p) : So(A, {
      fontSize: e,
      letterSpacing: r
    })[S];
  }, _ = l.length >= 2 ? Qn(l[1].coordinate - l[0].coordinate) : 1, T = cY(o, _, S);
  return d === "equidistantPreserveStart" ? sY(_, T, O, l, f) : (d === "preserveStart" || d === "preserveStartEnd" ? g = pY(_, T, O, l, f, d === "preserveStartEnd") : g = yY(_, T, O, l, f), g.filter(function(E) {
    return E.isShow;
  }));
}
var mY = ["viewBox"], gY = ["viewBox"], bY = ["ticks"];
function Qu(t) {
  "@babel/helpers - typeof";
  return Qu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Qu(t);
}
function wu() {
  return wu = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, wu.apply(this, arguments);
}
function oj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Oe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? oj(Object(r), !0).forEach(function(a) {
      n_(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : oj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function A0(t, e) {
  if (t == null) return {};
  var r = _Y(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function _Y(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function SY(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function cj(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, ER(a.key), a);
  }
}
function OY(t, e, r) {
  return e && cj(t.prototype, e), r && cj(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function xY(t, e, r) {
  return e = th(e), AY(t, TR() ? Reflect.construct(e, r || [], th(t).constructor) : e.apply(t, r));
}
function AY(t, e) {
  if (e && (Qu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return wY(t);
}
function wY(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function TR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (TR = function() {
    return !!t;
  })();
}
function th(t) {
  return th = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, th(t);
}
function TY(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && qb(t, e);
}
function qb(t, e) {
  return qb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, qb(t, e);
}
function n_(t, e, r) {
  return e = ER(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function ER(t) {
  var e = EY(t, "string");
  return Qu(e) == "symbol" ? e : e + "";
}
function EY(t, e) {
  if (Qu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Qu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var sl = /* @__PURE__ */ (function(t) {
  function e(r) {
    var a;
    return SY(this, e), a = xY(this, e, [r]), a.state = {
      fontSize: "",
      letterSpacing: ""
    }, a;
  }
  return TY(e, t), OY(e, [{
    key: "shouldComponentUpdate",
    value: function(a, l) {
      var o = a.viewBox, f = A0(a, mY), s = this.props, d = s.viewBox, y = A0(s, gY);
      return !Eu(o, d) || !Eu(f, y) || !Eu(l, this.state);
    }
  }, {
    key: "componentDidMount",
    value: function() {
      var a = this.layerReference;
      if (a) {
        var l = a.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
        l && this.setState({
          fontSize: window.getComputedStyle(l).fontSize,
          letterSpacing: window.getComputedStyle(l).letterSpacing
        });
      }
    }
    /**
     * Calculate the coordinates of endpoints in ticks
     * @param  {Object} data The data of a simple tick
     * @return {Object} (x1, y1): The coordinate of endpoint close to tick text
     *  (x2, y2): The coordinate of endpoint close to axis
     */
  }, {
    key: "getTickLineCoord",
    value: function(a) {
      var l = this.props, o = l.x, f = l.y, s = l.width, d = l.height, y = l.orientation, m = l.tickSize, p = l.mirror, g = l.tickMargin, S, x, O, _, T, E, C = p ? -1 : 1, N = a.tickSize || m, A = ct(a.tickCoord) ? a.tickCoord : a.coordinate;
      switch (y) {
        case "top":
          S = x = a.coordinate, _ = f + +!p * d, O = _ - C * N, E = O - C * g, T = A;
          break;
        case "left":
          O = _ = a.coordinate, x = o + +!p * s, S = x - C * N, T = S - C * g, E = A;
          break;
        case "right":
          O = _ = a.coordinate, x = o + +p * s, S = x + C * N, T = S + C * g, E = A;
          break;
        default:
          S = x = a.coordinate, _ = f + +p * d, O = _ + C * N, E = O + C * g, T = A;
          break;
      }
      return {
        line: {
          x1: S,
          y1: O,
          x2: x,
          y2: _
        },
        tick: {
          x: T,
          y: E
        }
      };
    }
  }, {
    key: "getTickTextAnchor",
    value: function() {
      var a = this.props, l = a.orientation, o = a.mirror, f;
      switch (l) {
        case "left":
          f = o ? "start" : "end";
          break;
        case "right":
          f = o ? "end" : "start";
          break;
        default:
          f = "middle";
          break;
      }
      return f;
    }
  }, {
    key: "getTickVerticalAnchor",
    value: function() {
      var a = this.props, l = a.orientation, o = a.mirror, f = "end";
      switch (l) {
        case "left":
        case "right":
          f = "middle";
          break;
        case "top":
          f = o ? "start" : "end";
          break;
        default:
          f = o ? "end" : "start";
          break;
      }
      return f;
    }
  }, {
    key: "renderAxisLine",
    value: function() {
      var a = this.props, l = a.x, o = a.y, f = a.width, s = a.height, d = a.orientation, y = a.mirror, m = a.axisLine, p = Oe(Oe(Oe({}, Dt(this.props, !1)), Dt(m, !1)), {}, {
        fill: "none"
      });
      if (d === "top" || d === "bottom") {
        var g = +(d === "top" && !y || d === "bottom" && y);
        p = Oe(Oe({}, p), {}, {
          x1: l,
          y1: o + g * s,
          x2: l + f,
          y2: o + g * s
        });
      } else {
        var S = +(d === "left" && !y || d === "right" && y);
        p = Oe(Oe({}, p), {}, {
          x1: l + S * f,
          y1: o,
          x2: l + S * f,
          y2: o + s
        });
      }
      return /* @__PURE__ */ B.createElement("line", wu({}, p, {
        className: $t("recharts-cartesian-axis-line", $n(m, "className"))
      }));
    }
  }, {
    key: "renderTicks",
    value: (
      /**
       * render the ticks
       * @param {Array} ticks The ticks to actually render (overrides what was passed in props)
       * @param {string} fontSize Fontsize to consider for tick spacing
       * @param {string} letterSpacing Letterspacing to consider for tick spacing
       * @return {ReactComponent} renderedTicks
       */
      function(a, l, o) {
        var f = this, s = this.props, d = s.tickLine, y = s.stroke, m = s.tick, p = s.tickFormatter, g = s.unit, S = e_(Oe(Oe({}, this.props), {}, {
          ticks: a
        }), l, o), x = this.getTickTextAnchor(), O = this.getTickVerticalAnchor(), _ = Dt(this.props, !1), T = Dt(m, !1), E = Oe(Oe({}, _), {}, {
          fill: "none"
        }, Dt(d, !1)), C = S.map(function(N, A) {
          var w = f.getTickLineCoord(N), j = w.line, D = w.tick, z = Oe(Oe(Oe(Oe({
            textAnchor: x,
            verticalAnchor: O
          }, _), {}, {
            stroke: "none",
            fill: y
          }, T), D), {}, {
            index: A,
            payload: N,
            visibleTicksCount: S.length,
            tickFormatter: p
          });
          return /* @__PURE__ */ B.createElement(fe, wu({
            className: "recharts-cartesian-axis-tick",
            key: "tick-".concat(N.value, "-").concat(N.coordinate, "-").concat(N.tickCoord)
          }, os(f.props, N, A)), d && /* @__PURE__ */ B.createElement("line", wu({}, E, j, {
            className: $t("recharts-cartesian-axis-tick-line", $n(d, "className"))
          })), m && e.renderTickItem(m, z, "".concat(Et(p) ? p(N.value, A) : N.value).concat(g || "")));
        });
        return /* @__PURE__ */ B.createElement("g", {
          className: "recharts-cartesian-axis-ticks"
        }, C);
      }
    )
  }, {
    key: "render",
    value: function() {
      var a = this, l = this.props, o = l.axisLine, f = l.width, s = l.height, d = l.ticksGenerator, y = l.className, m = l.hide;
      if (m)
        return null;
      var p = this.props, g = p.ticks, S = A0(p, bY), x = g;
      return Et(d) && (x = g && g.length > 0 ? d(this.props) : d(S)), f <= 0 || s <= 0 || !x || !x.length ? null : /* @__PURE__ */ B.createElement(fe, {
        className: $t("recharts-cartesian-axis", y),
        ref: function(_) {
          a.layerReference = _;
        }
      }, o && this.renderAxisLine(), this.renderTicks(x, this.state.fontSize, this.state.letterSpacing), Ve.renderCallByParent(this.props));
    }
  }], [{
    key: "renderTickItem",
    value: function(a, l, o) {
      var f, s = $t(l.className, "recharts-cartesian-axis-tick-value");
      return /* @__PURE__ */ B.isValidElement(a) ? f = /* @__PURE__ */ B.cloneElement(a, Oe(Oe({}, l), {}, {
        className: s
      })) : Et(a) ? f = a(Oe(Oe({}, l), {}, {
        className: s
      })) : f = /* @__PURE__ */ B.createElement(bs, wu({}, l, {
        className: "recharts-cartesian-axis-tick-value"
      }), o), f;
    }
  }]);
})(ot.Component);
n_(sl, "displayName", "CartesianAxis");
n_(sl, "defaultProps", {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd"
});
var MY = ["x1", "y1", "x2", "y2", "key"], CY = ["offset"];
function wi(t) {
  "@babel/helpers - typeof";
  return wi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, wi(t);
}
function fj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function Ke(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? fj(Object(r), !0).forEach(function(a) {
      jY(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : fj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function jY(t, e, r) {
  return e = NY(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function NY(t) {
  var e = DY(t, "string");
  return wi(e) == "symbol" ? e : e + "";
}
function DY(t, e) {
  if (wi(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (wi(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function yi() {
  return yi = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, yi.apply(this, arguments);
}
function sj(t, e) {
  if (t == null) return {};
  var r = RY(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function RY(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
var PY = function(e) {
  var r = e.fill;
  if (!r || r === "none")
    return null;
  var a = e.fillOpacity, l = e.x, o = e.y, f = e.width, s = e.height, d = e.ry;
  return /* @__PURE__ */ B.createElement("rect", {
    x: l,
    y: o,
    ry: d,
    width: f,
    height: s,
    stroke: "none",
    fill: r,
    fillOpacity: a,
    className: "recharts-cartesian-grid-bg"
  });
};
function MR(t, e) {
  var r;
  if (/* @__PURE__ */ B.isValidElement(t))
    r = /* @__PURE__ */ B.cloneElement(t, e);
  else if (Et(t))
    r = t(e);
  else {
    var a = e.x1, l = e.y1, o = e.x2, f = e.y2, s = e.key, d = sj(e, MY), y = Dt(d, !1);
    y.offset;
    var m = sj(y, CY);
    r = /* @__PURE__ */ B.createElement("line", yi({}, m, {
      x1: a,
      y1: l,
      x2: o,
      y2: f,
      fill: "none",
      key: s
    }));
  }
  return r;
}
function qY(t) {
  var e = t.x, r = t.width, a = t.horizontal, l = a === void 0 ? !0 : a, o = t.horizontalPoints;
  if (!l || !o || !o.length)
    return null;
  var f = o.map(function(s, d) {
    var y = Ke(Ke({}, t), {}, {
      x1: e,
      y1: s,
      x2: e + r,
      y2: s,
      key: "line-".concat(d),
      index: d
    });
    return MR(l, y);
  });
  return /* @__PURE__ */ B.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, f);
}
function zY(t) {
  var e = t.y, r = t.height, a = t.vertical, l = a === void 0 ? !0 : a, o = t.verticalPoints;
  if (!l || !o || !o.length)
    return null;
  var f = o.map(function(s, d) {
    var y = Ke(Ke({}, t), {}, {
      x1: s,
      y1: e,
      x2: s,
      y2: e + r,
      key: "line-".concat(d),
      index: d
    });
    return MR(l, y);
  });
  return /* @__PURE__ */ B.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, f);
}
function BY(t) {
  var e = t.horizontalFill, r = t.fillOpacity, a = t.x, l = t.y, o = t.width, f = t.height, s = t.horizontalPoints, d = t.horizontal, y = d === void 0 ? !0 : d;
  if (!y || !e || !e.length)
    return null;
  var m = s.map(function(g) {
    return Math.round(g + l - l);
  }).sort(function(g, S) {
    return g - S;
  });
  l !== m[0] && m.unshift(0);
  var p = m.map(function(g, S) {
    var x = !m[S + 1], O = x ? l + f - g : m[S + 1] - g;
    if (O <= 0)
      return null;
    var _ = S % e.length;
    return /* @__PURE__ */ B.createElement("rect", {
      key: "react-".concat(S),
      y: g,
      x: a,
      height: O,
      width: o,
      stroke: "none",
      fill: e[_],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ B.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, p);
}
function $Y(t) {
  var e = t.vertical, r = e === void 0 ? !0 : e, a = t.verticalFill, l = t.fillOpacity, o = t.x, f = t.y, s = t.width, d = t.height, y = t.verticalPoints;
  if (!r || !a || !a.length)
    return null;
  var m = y.map(function(g) {
    return Math.round(g + o - o);
  }).sort(function(g, S) {
    return g - S;
  });
  o !== m[0] && m.unshift(0);
  var p = m.map(function(g, S) {
    var x = !m[S + 1], O = x ? o + s - g : m[S + 1] - g;
    if (O <= 0)
      return null;
    var _ = S % a.length;
    return /* @__PURE__ */ B.createElement("rect", {
      key: "react-".concat(S),
      x: g,
      y: f,
      width: O,
      height: d,
      stroke: "none",
      fill: a[_],
      fillOpacity: l,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ B.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, p);
}
var UY = function(e, r) {
  var a = e.xAxis, l = e.width, o = e.height, f = e.offset;
  return HD(e_(Ke(Ke(Ke({}, sl.defaultProps), a), {}, {
    ticks: Ur(a, !0),
    viewBox: {
      x: 0,
      y: 0,
      width: l,
      height: o
    }
  })), f.left, f.left + f.width, r);
}, LY = function(e, r) {
  var a = e.yAxis, l = e.width, o = e.height, f = e.offset;
  return HD(e_(Ke(Ke(Ke({}, sl.defaultProps), a), {}, {
    ticks: Ur(a, !0),
    viewBox: {
      x: 0,
      y: 0,
      width: l,
      height: o
    }
  })), f.top, f.top + f.height, r);
}, Ou = {
  horizontal: !0,
  vertical: !0,
  stroke: "#ccc",
  fill: "none",
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: []
};
function CR(t) {
  var e, r, a, l, o, f, s = F1(), d = W1(), y = Ek(), m = Ke(Ke({}, t), {}, {
    stroke: (e = t.stroke) !== null && e !== void 0 ? e : Ou.stroke,
    fill: (r = t.fill) !== null && r !== void 0 ? r : Ou.fill,
    horizontal: (a = t.horizontal) !== null && a !== void 0 ? a : Ou.horizontal,
    horizontalFill: (l = t.horizontalFill) !== null && l !== void 0 ? l : Ou.horizontalFill,
    vertical: (o = t.vertical) !== null && o !== void 0 ? o : Ou.vertical,
    verticalFill: (f = t.verticalFill) !== null && f !== void 0 ? f : Ou.verticalFill,
    x: ct(t.x) ? t.x : y.left,
    y: ct(t.y) ? t.y : y.top,
    width: ct(t.width) ? t.width : y.width,
    height: ct(t.height) ? t.height : y.height
  }), p = m.x, g = m.y, S = m.width, x = m.height, O = m.syncWithTicks, _ = m.horizontalValues, T = m.verticalValues, E = Ak(), C = wk();
  if (!ct(S) || S <= 0 || !ct(x) || x <= 0 || !ct(p) || p !== +p || !ct(g) || g !== +g)
    return null;
  var N = m.verticalCoordinatesGenerator || UY, A = m.horizontalCoordinatesGenerator || LY, w = m.horizontalPoints, j = m.verticalPoints;
  if ((!w || !w.length) && Et(A)) {
    var D = _ && _.length, z = A({
      yAxis: C ? Ke(Ke({}, C), {}, {
        ticks: D ? _ : C.ticks
      }) : void 0,
      width: s,
      height: d,
      offset: y
    }, D ? !0 : O);
    Ir(Array.isArray(z), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(wi(z), "]")), Array.isArray(z) && (w = z);
  }
  if ((!j || !j.length) && Et(N)) {
    var K = T && T.length, I = N({
      xAxis: E ? Ke(Ke({}, E), {}, {
        ticks: K ? T : E.ticks
      }) : void 0,
      width: s,
      height: d,
      offset: y
    }, K ? !0 : O);
    Ir(Array.isArray(I), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(wi(I), "]")), Array.isArray(I) && (j = I);
  }
  return /* @__PURE__ */ B.createElement("g", {
    className: "recharts-cartesian-grid"
  }, /* @__PURE__ */ B.createElement(PY, {
    fill: m.fill,
    fillOpacity: m.fillOpacity,
    x: m.x,
    y: m.y,
    width: m.width,
    height: m.height,
    ry: m.ry
  }), /* @__PURE__ */ B.createElement(qY, yi({}, m, {
    offset: y,
    horizontalPoints: w,
    xAxis: E,
    yAxis: C
  })), /* @__PURE__ */ B.createElement(zY, yi({}, m, {
    offset: y,
    verticalPoints: j,
    xAxis: E,
    yAxis: C
  })), /* @__PURE__ */ B.createElement(BY, yi({}, m, {
    horizontalPoints: w
  })), /* @__PURE__ */ B.createElement($Y, yi({}, m, {
    verticalPoints: j
  })));
}
CR.displayName = "CartesianGrid";
var IY = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"], HY = ["key"], jR;
function Fu(t) {
  "@babel/helpers - typeof";
  return Fu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Fu(t);
}
function NR(t, e) {
  if (t == null) return {};
  var r = GY(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function GY(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function pi() {
  return pi = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, pi.apply(this, arguments);
}
function hj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function wa(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? hj(Object(r), !0).forEach(function(a) {
      dr(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : hj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function kY(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function dj(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, RR(a.key), a);
  }
}
function YY(t, e, r) {
  return e && dj(t.prototype, e), r && dj(t, r), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function XY(t, e, r) {
  return e = eh(e), VY(t, DR() ? Reflect.construct(e, r || [], eh(t).constructor) : e.apply(t, r));
}
function VY(t, e) {
  if (e && (Fu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return KY(t);
}
function KY(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function DR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (DR = function() {
    return !!t;
  })();
}
function eh(t) {
  return eh = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, eh(t);
}
function ZY(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && zb(t, e);
}
function zb(t, e) {
  return zb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, zb(t, e);
}
function dr(t, e, r) {
  return e = RR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function RR(t) {
  var e = QY(t, "string");
  return Fu(e) == "symbol" ? e : e + "";
}
function QY(t, e) {
  if (Fu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Fu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ua = /* @__PURE__ */ (function(t) {
  function e() {
    var r;
    kY(this, e);
    for (var a = arguments.length, l = new Array(a), o = 0; o < a; o++)
      l[o] = arguments[o];
    return r = XY(this, e, [].concat(l)), dr(r, "state", {
      isAnimationFinished: !0
    }), dr(r, "id", fc("recharts-area-")), dr(r, "handleAnimationEnd", function() {
      var f = r.props.onAnimationEnd;
      r.setState({
        isAnimationFinished: !0
      }), Et(f) && f();
    }), dr(r, "handleAnimationStart", function() {
      var f = r.props.onAnimationStart;
      r.setState({
        isAnimationFinished: !1
      }), Et(f) && f();
    }), r;
  }
  return ZY(e, t), YY(e, [{
    key: "renderDots",
    value: function(a, l, o) {
      var f = this.props.isAnimationActive, s = this.state.isAnimationFinished;
      if (f && !s)
        return null;
      var d = this.props, y = d.dot, m = d.points, p = d.dataKey, g = Dt(this.props, !1), S = Dt(y, !0), x = m.map(function(_, T) {
        var E = wa(wa(wa({
          key: "dot-".concat(T),
          r: 3
        }, g), S), {}, {
          index: T,
          cx: _.x,
          cy: _.y,
          dataKey: p,
          value: _.value,
          payload: _.payload,
          points: m
        });
        return e.renderDotItem(y, E);
      }), O = {
        clipPath: a ? "url(#clipPath-".concat(l ? "" : "dots-").concat(o, ")") : null
      };
      return /* @__PURE__ */ B.createElement(fe, pi({
        className: "recharts-area-dots"
      }, O), x);
    }
  }, {
    key: "renderHorizontalRect",
    value: function(a) {
      var l = this.props, o = l.baseLine, f = l.points, s = l.strokeWidth, d = f[0].x, y = f[f.length - 1].x, m = a * Math.abs(d - y), p = Ma(f.map(function(g) {
        return g.y || 0;
      }));
      return ct(o) && typeof o == "number" ? p = Math.max(o, p) : o && Array.isArray(o) && o.length && (p = Math.max(Ma(o.map(function(g) {
        return g.y || 0;
      })), p)), ct(p) ? /* @__PURE__ */ B.createElement("rect", {
        x: d < y ? d : d - m,
        y: 0,
        width: m,
        height: Math.floor(p + (s ? parseInt("".concat(s), 10) : 1))
      }) : null;
    }
  }, {
    key: "renderVerticalRect",
    value: function(a) {
      var l = this.props, o = l.baseLine, f = l.points, s = l.strokeWidth, d = f[0].y, y = f[f.length - 1].y, m = a * Math.abs(d - y), p = Ma(f.map(function(g) {
        return g.x || 0;
      }));
      return ct(o) && typeof o == "number" ? p = Math.max(o, p) : o && Array.isArray(o) && o.length && (p = Math.max(Ma(o.map(function(g) {
        return g.x || 0;
      })), p)), ct(p) ? /* @__PURE__ */ B.createElement("rect", {
        x: 0,
        y: d < y ? d : d - m,
        width: p + (s ? parseInt("".concat(s), 10) : 1),
        height: Math.floor(m)
      }) : null;
    }
  }, {
    key: "renderClipRect",
    value: function(a) {
      var l = this.props.layout;
      return l === "vertical" ? this.renderVerticalRect(a) : this.renderHorizontalRect(a);
    }
  }, {
    key: "renderAreaStatically",
    value: function(a, l, o, f) {
      var s = this.props, d = s.layout, y = s.type, m = s.stroke, p = s.connectNulls, g = s.isRange;
      s.ref;
      var S = NR(s, IY);
      return /* @__PURE__ */ B.createElement(fe, {
        clipPath: o ? "url(#clipPath-".concat(f, ")") : null
      }, /* @__PURE__ */ B.createElement(Ao, pi({}, Dt(S, !0), {
        points: a,
        connectNulls: p,
        type: y,
        baseLine: l,
        layout: d,
        stroke: "none",
        className: "recharts-area-area"
      })), m !== "none" && /* @__PURE__ */ B.createElement(Ao, pi({}, Dt(this.props, !1), {
        className: "recharts-area-curve",
        layout: d,
        type: y,
        connectNulls: p,
        fill: "none",
        points: a
      })), m !== "none" && g && /* @__PURE__ */ B.createElement(Ao, pi({}, Dt(this.props, !1), {
        className: "recharts-area-curve",
        layout: d,
        type: y,
        connectNulls: p,
        fill: "none",
        points: l
      })));
    }
  }, {
    key: "renderAreaWithAnimation",
    value: function(a, l) {
      var o = this, f = this.props, s = f.points, d = f.baseLine, y = f.isAnimationActive, m = f.animationBegin, p = f.animationDuration, g = f.animationEasing, S = f.animationId, x = this.state, O = x.prevPoints, _ = x.prevBaseLine;
      return /* @__PURE__ */ B.createElement(Xr, {
        begin: m,
        duration: p,
        isActive: y,
        easing: g,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "area-".concat(S),
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function(T) {
        var E = T.t;
        if (O) {
          var C = O.length / s.length, N = s.map(function(D, z) {
            var K = Math.floor(z * C);
            if (O[K]) {
              var I = O[K], $ = zn(I.x, D.x), Z = zn(I.y, D.y);
              return wa(wa({}, D), {}, {
                x: $(E),
                y: Z(E)
              });
            }
            return D;
          }), A;
          if (ct(d) && typeof d == "number") {
            var w = zn(_, d);
            A = w(E);
          } else if (qt(d) || al(d)) {
            var j = zn(_, 0);
            A = j(E);
          } else
            A = d.map(function(D, z) {
              var K = Math.floor(z * C);
              if (_[K]) {
                var I = _[K], $ = zn(I.x, D.x), Z = zn(I.y, D.y);
                return wa(wa({}, D), {}, {
                  x: $(E),
                  y: Z(E)
                });
              }
              return D;
            });
          return o.renderAreaStatically(N, A, a, l);
        }
        return /* @__PURE__ */ B.createElement(fe, null, /* @__PURE__ */ B.createElement("defs", null, /* @__PURE__ */ B.createElement("clipPath", {
          id: "animationClipPath-".concat(l)
        }, o.renderClipRect(E))), /* @__PURE__ */ B.createElement(fe, {
          clipPath: "url(#animationClipPath-".concat(l, ")")
        }, o.renderAreaStatically(s, d, a, l)));
      });
    }
  }, {
    key: "renderArea",
    value: function(a, l) {
      var o = this.props, f = o.points, s = o.baseLine, d = o.isAnimationActive, y = this.state, m = y.prevPoints, p = y.prevBaseLine, g = y.totalLength;
      return d && f && f.length && (!m && g > 0 || !$o(m, f) || !$o(p, s)) ? this.renderAreaWithAnimation(a, l) : this.renderAreaStatically(f, s, a, l);
    }
  }, {
    key: "render",
    value: function() {
      var a, l = this.props, o = l.hide, f = l.dot, s = l.points, d = l.className, y = l.top, m = l.left, p = l.xAxis, g = l.yAxis, S = l.width, x = l.height, O = l.isAnimationActive, _ = l.id;
      if (o || !s || !s.length)
        return null;
      var T = this.state.isAnimationFinished, E = s.length === 1, C = $t("recharts-area", d), N = p && p.allowDataOverflow, A = g && g.allowDataOverflow, w = N || A, j = qt(_) ? this.id : _, D = (a = Dt(f, !1)) !== null && a !== void 0 ? a : {
        r: 3,
        strokeWidth: 2
      }, z = D.r, K = z === void 0 ? 3 : z, I = D.strokeWidth, $ = I === void 0 ? 2 : I, Z = Jz(f) ? f : {}, W = Z.clipDot, V = W === void 0 ? !0 : W, H = K * 2 + $;
      return /* @__PURE__ */ B.createElement(fe, {
        className: C
      }, N || A ? /* @__PURE__ */ B.createElement("defs", null, /* @__PURE__ */ B.createElement("clipPath", {
        id: "clipPath-".concat(j)
      }, /* @__PURE__ */ B.createElement("rect", {
        x: N ? m : m - S / 2,
        y: A ? y : y - x / 2,
        width: N ? S : S * 2,
        height: A ? x : x * 2
      })), !V && /* @__PURE__ */ B.createElement("clipPath", {
        id: "clipPath-dots-".concat(j)
      }, /* @__PURE__ */ B.createElement("rect", {
        x: m - H / 2,
        y: y - H / 2,
        width: S + H,
        height: x + H
      }))) : null, E ? null : this.renderArea(w, j), (f || E) && this.renderDots(w, V, j), (!O || T) && Na.renderCallByParent(this.props, s));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function(a, l) {
      return a.animationId !== l.prevAnimationId ? {
        prevAnimationId: a.animationId,
        curPoints: a.points,
        curBaseLine: a.baseLine,
        prevPoints: l.curPoints,
        prevBaseLine: l.curBaseLine
      } : a.points !== l.curPoints || a.baseLine !== l.curBaseLine ? {
        curPoints: a.points,
        curBaseLine: a.baseLine
      } : null;
    }
  }]);
})(ot.PureComponent);
jR = Ua;
dr(Ua, "displayName", "Area");
dr(Ua, "defaultProps", {
  stroke: "#3182bd",
  fill: "#3182bd",
  fillOpacity: 0.6,
  xAxisId: 0,
  yAxisId: 0,
  legendType: "line",
  connectNulls: !1,
  // points of area
  points: [],
  dot: !1,
  activeDot: !0,
  hide: !1,
  isAnimationActive: !ul.isSsr,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
});
dr(Ua, "getBaseValue", function(t, e, r, a) {
  var l = t.layout, o = t.baseValue, f = e.props.baseValue, s = f ?? o;
  if (ct(s) && typeof s == "number")
    return s;
  var d = l === "horizontal" ? a : r, y = d.scale.domain();
  if (d.type === "number") {
    var m = Math.max(y[0], y[1]), p = Math.min(y[0], y[1]);
    return s === "dataMin" ? p : s === "dataMax" || m < 0 ? m : Math.max(Math.min(y[0], y[1]), 0);
  }
  return s === "dataMin" ? y[0] : s === "dataMax" ? y[1] : y[0];
});
dr(Ua, "getComposedData", function(t) {
  var e = t.props, r = t.item, a = t.xAxis, l = t.yAxis, o = t.xAxisTicks, f = t.yAxisTicks, s = t.bandSize, d = t.dataKey, y = t.stackedData, m = t.dataStartIndex, p = t.displayedData, g = t.offset, S = e.layout, x = y && y.length, O = jR.getBaseValue(e, r, a, l), _ = S === "horizontal", T = !1, E = p.map(function(N, A) {
    var w;
    x ? w = y[m + A] : (w = On(N, d), Array.isArray(w) ? T = !0 : w = [O, w]);
    var j = w[1] == null || x && On(N, d) == null;
    return _ ? {
      x: DM({
        axis: a,
        ticks: o,
        bandSize: s,
        entry: N,
        index: A
      }),
      y: j ? null : l.scale(w[1]),
      value: w,
      payload: N
    } : {
      x: j ? null : a.scale(w[1]),
      y: DM({
        axis: l,
        ticks: f,
        bandSize: s,
        entry: N,
        index: A
      }),
      value: w,
      payload: N
    };
  }), C;
  return x || T ? C = E.map(function(N) {
    var A = Array.isArray(N.value) ? N.value[0] : null;
    return _ ? {
      x: N.x,
      y: A != null && N.y != null ? l.scale(A) : null
    } : {
      x: A != null ? a.scale(A) : null,
      y: N.y
    };
  }) : C = _ ? l.scale(O) : a.scale(O), wa({
    points: E,
    baseLine: C,
    layout: S,
    isRange: T
  }, g);
});
dr(Ua, "renderDotItem", function(t, e) {
  var r;
  if (/* @__PURE__ */ B.isValidElement(t))
    r = /* @__PURE__ */ B.cloneElement(t, e);
  else if (Et(t))
    r = t(e);
  else {
    var a = $t("recharts-area-dot", typeof t != "boolean" ? t.className : ""), l = e.key, o = NR(e, HY);
    r = /* @__PURE__ */ B.createElement(V1, pi({}, o, {
      key: l,
      className: a
    }));
  }
  return r;
});
function Wu(t) {
  "@babel/helpers - typeof";
  return Wu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Wu(t);
}
function FY(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function WY(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, zR(a.key), a);
  }
}
function JY(t, e, r) {
  return e && WY(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function tX(t, e, r) {
  return e = nh(e), eX(t, PR() ? Reflect.construct(e, r || [], nh(t).constructor) : e.apply(t, r));
}
function eX(t, e) {
  if (e && (Wu(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return nX(t);
}
function nX(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function PR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (PR = function() {
    return !!t;
  })();
}
function nh(t) {
  return nh = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, nh(t);
}
function rX(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Bb(t, e);
}
function Bb(t, e) {
  return Bb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Bb(t, e);
}
function qR(t, e, r) {
  return e = zR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function zR(t) {
  var e = aX(t, "string");
  return Wu(e) == "symbol" ? e : e + "";
}
function aX(t, e) {
  if (Wu(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Wu(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function $b() {
  return $b = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, $b.apply(this, arguments);
}
function iX(t) {
  var e = t.xAxisId, r = F1(), a = W1(), l = mR(e);
  return l == null ? null : (
    // @ts-expect-error the axisOptions type is not exactly what CartesianAxis is expecting.
    /* @__PURE__ */ ot.createElement(sl, $b({}, l, {
      className: $t("recharts-".concat(l.axisType, " ").concat(l.axisType), l.className),
      viewBox: {
        x: 0,
        y: 0,
        width: r,
        height: a
      },
      ticksGenerator: function(f) {
        return Ur(f, !0);
      }
    }))
  );
}
var Bh = /* @__PURE__ */ (function(t) {
  function e() {
    return FY(this, e), tX(this, e, arguments);
  }
  return rX(e, t), JY(e, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ ot.createElement(iX, this.props);
    }
  }]);
})(ot.Component);
qR(Bh, "displayName", "XAxis");
qR(Bh, "defaultProps", {
  allowDecimals: !0,
  hide: !1,
  orientation: "bottom",
  width: 0,
  height: 30,
  mirror: !1,
  xAxisId: 0,
  tickCount: 5,
  type: "category",
  padding: {
    left: 0,
    right: 0
  },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
  allowDuplicatedCategory: !0
});
function Ju(t) {
  "@babel/helpers - typeof";
  return Ju = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ju(t);
}
function uX(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function lX(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, UR(a.key), a);
  }
}
function oX(t, e, r) {
  return e && lX(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function cX(t, e, r) {
  return e = rh(e), fX(t, BR() ? Reflect.construct(e, r || [], rh(t).constructor) : e.apply(t, r));
}
function fX(t, e) {
  if (e && (Ju(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return sX(t);
}
function sX(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function BR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (BR = function() {
    return !!t;
  })();
}
function rh(t) {
  return rh = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, rh(t);
}
function hX(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Ub(t, e);
}
function Ub(t, e) {
  return Ub = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Ub(t, e);
}
function $R(t, e, r) {
  return e = UR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function UR(t) {
  var e = dX(t, "string");
  return Ju(e) == "symbol" ? e : e + "";
}
function dX(t, e) {
  if (Ju(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (Ju(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Lb() {
  return Lb = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Lb.apply(this, arguments);
}
var vX = function(e) {
  var r = e.yAxisId, a = F1(), l = W1(), o = gR(r);
  return o == null ? null : (
    // @ts-expect-error the axisOptions type is not exactly what CartesianAxis is expecting.
    /* @__PURE__ */ ot.createElement(sl, Lb({}, o, {
      className: $t("recharts-".concat(o.axisType, " ").concat(o.axisType), o.className),
      viewBox: {
        x: 0,
        y: 0,
        width: a,
        height: l
      },
      ticksGenerator: function(s) {
        return Ur(s, !0);
      }
    }))
  );
}, $h = /* @__PURE__ */ (function(t) {
  function e() {
    return uX(this, e), cX(this, e, arguments);
  }
  return hX(e, t), oX(e, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ ot.createElement(vX, this.props);
    }
  }]);
})(ot.Component);
$R($h, "displayName", "YAxis");
$R($h, "defaultProps", {
  allowDuplicatedCategory: !0,
  allowDecimals: !0,
  hide: !1,
  orientation: "left",
  width: 60,
  height: 0,
  mirror: !1,
  yAxisId: 0,
  tickCount: 5,
  type: "number",
  padding: {
    top: 0,
    bottom: 0
  },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1
});
function vj(t) {
  return gX(t) || mX(t) || pX(t) || yX();
}
function yX() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pX(t, e) {
  if (t) {
    if (typeof t == "string") return Ib(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Ib(t, e);
  }
}
function mX(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function gX(t) {
  if (Array.isArray(t)) return Ib(t);
}
function Ib(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
var Hb = function(e, r, a, l, o) {
  var f = Fn(e, t_), s = Fn(e, Ph), d = [].concat(vj(f), vj(s)), y = Fn(e, zh), m = "".concat(l, "Id"), p = l[0], g = r;
  if (d.length && (g = d.reduce(function(O, _) {
    if (_.props[m] === a && pr(_.props, "extendDomain") && ct(_.props[p])) {
      var T = _.props[p];
      return [Math.min(O[0], T), Math.max(O[1], T)];
    }
    return O;
  }, g)), y.length) {
    var S = "".concat(p, "1"), x = "".concat(p, "2");
    g = y.reduce(function(O, _) {
      if (_.props[m] === a && pr(_.props, "extendDomain") && ct(_.props[S]) && ct(_.props[x])) {
        var T = _.props[S], E = _.props[x];
        return [Math.min(O[0], T, E), Math.max(O[1], T, E)];
      }
      return O;
    }, g);
  }
  return o && o.length && (g = o.reduce(function(O, _) {
    return ct(_) ? [Math.min(O[0], _), Math.max(O[1], _)] : O;
  }, g)), g;
}, w0 = { exports: {} }, yj;
function bX() {
  return yj || (yj = 1, (function(t) {
    var e = Object.prototype.hasOwnProperty, r = "~";
    function a() {
    }
    Object.create && (a.prototype = /* @__PURE__ */ Object.create(null), new a().__proto__ || (r = !1));
    function l(d, y, m) {
      this.fn = d, this.context = y, this.once = m || !1;
    }
    function o(d, y, m, p, g) {
      if (typeof m != "function")
        throw new TypeError("The listener must be a function");
      var S = new l(m, p || d, g), x = r ? r + y : y;
      return d._events[x] ? d._events[x].fn ? d._events[x] = [d._events[x], S] : d._events[x].push(S) : (d._events[x] = S, d._eventsCount++), d;
    }
    function f(d, y) {
      --d._eventsCount === 0 ? d._events = new a() : delete d._events[y];
    }
    function s() {
      this._events = new a(), this._eventsCount = 0;
    }
    s.prototype.eventNames = function() {
      var y = [], m, p;
      if (this._eventsCount === 0) return y;
      for (p in m = this._events)
        e.call(m, p) && y.push(r ? p.slice(1) : p);
      return Object.getOwnPropertySymbols ? y.concat(Object.getOwnPropertySymbols(m)) : y;
    }, s.prototype.listeners = function(y) {
      var m = r ? r + y : y, p = this._events[m];
      if (!p) return [];
      if (p.fn) return [p.fn];
      for (var g = 0, S = p.length, x = new Array(S); g < S; g++)
        x[g] = p[g].fn;
      return x;
    }, s.prototype.listenerCount = function(y) {
      var m = r ? r + y : y, p = this._events[m];
      return p ? p.fn ? 1 : p.length : 0;
    }, s.prototype.emit = function(y, m, p, g, S, x) {
      var O = r ? r + y : y;
      if (!this._events[O]) return !1;
      var _ = this._events[O], T = arguments.length, E, C;
      if (_.fn) {
        switch (_.once && this.removeListener(y, _.fn, void 0, !0), T) {
          case 1:
            return _.fn.call(_.context), !0;
          case 2:
            return _.fn.call(_.context, m), !0;
          case 3:
            return _.fn.call(_.context, m, p), !0;
          case 4:
            return _.fn.call(_.context, m, p, g), !0;
          case 5:
            return _.fn.call(_.context, m, p, g, S), !0;
          case 6:
            return _.fn.call(_.context, m, p, g, S, x), !0;
        }
        for (C = 1, E = new Array(T - 1); C < T; C++)
          E[C - 1] = arguments[C];
        _.fn.apply(_.context, E);
      } else {
        var N = _.length, A;
        for (C = 0; C < N; C++)
          switch (_[C].once && this.removeListener(y, _[C].fn, void 0, !0), T) {
            case 1:
              _[C].fn.call(_[C].context);
              break;
            case 2:
              _[C].fn.call(_[C].context, m);
              break;
            case 3:
              _[C].fn.call(_[C].context, m, p);
              break;
            case 4:
              _[C].fn.call(_[C].context, m, p, g);
              break;
            default:
              if (!E) for (A = 1, E = new Array(T - 1); A < T; A++)
                E[A - 1] = arguments[A];
              _[C].fn.apply(_[C].context, E);
          }
      }
      return !0;
    }, s.prototype.on = function(y, m, p) {
      return o(this, y, m, p, !1);
    }, s.prototype.once = function(y, m, p) {
      return o(this, y, m, p, !0);
    }, s.prototype.removeListener = function(y, m, p, g) {
      var S = r ? r + y : y;
      if (!this._events[S]) return this;
      if (!m)
        return f(this, S), this;
      var x = this._events[S];
      if (x.fn)
        x.fn === m && (!g || x.once) && (!p || x.context === p) && f(this, S);
      else {
        for (var O = 0, _ = [], T = x.length; O < T; O++)
          (x[O].fn !== m || g && !x[O].once || p && x[O].context !== p) && _.push(x[O]);
        _.length ? this._events[S] = _.length === 1 ? _[0] : _ : f(this, S);
      }
      return this;
    }, s.prototype.removeAllListeners = function(y) {
      var m;
      return y ? (m = r ? r + y : y, this._events[m] && f(this, m)) : (this._events = new a(), this._eventsCount = 0), this;
    }, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = r, s.EventEmitter = s, t.exports = s;
  })(w0)), w0.exports;
}
var _X = bX();
const SX = /* @__PURE__ */ ee(_X);
var T0 = new SX(), E0 = "recharts.syncMouseEvents";
function uc(t) {
  "@babel/helpers - typeof";
  return uc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, uc(t);
}
function OX(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function xX(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, LR(a.key), a);
  }
}
function AX(t, e, r) {
  return e && xX(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function M0(t, e, r) {
  return e = LR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function LR(t) {
  var e = wX(t, "string");
  return uc(e) == "symbol" ? e : e + "";
}
function wX(t, e) {
  if (uc(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (uc(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var TX = /* @__PURE__ */ (function() {
  function t() {
    OX(this, t), M0(this, "activeIndex", 0), M0(this, "coordinateList", []), M0(this, "layout", "horizontal");
  }
  return AX(t, [{
    key: "setDetails",
    value: function(r) {
      var a, l = r.coordinateList, o = l === void 0 ? null : l, f = r.container, s = f === void 0 ? null : f, d = r.layout, y = d === void 0 ? null : d, m = r.offset, p = m === void 0 ? null : m, g = r.mouseHandlerCallback, S = g === void 0 ? null : g;
      this.coordinateList = (a = o ?? this.coordinateList) !== null && a !== void 0 ? a : [], this.container = s ?? this.container, this.layout = y ?? this.layout, this.offset = p ?? this.offset, this.mouseHandlerCallback = S ?? this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1);
    }
  }, {
    key: "focus",
    value: function() {
      this.spoofMouse();
    }
  }, {
    key: "keyboardEvent",
    value: function(r) {
      if (this.coordinateList.length !== 0)
        switch (r.key) {
          case "ArrowRight": {
            if (this.layout !== "horizontal")
              return;
            this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1), this.spoofMouse();
            break;
          }
          case "ArrowLeft": {
            if (this.layout !== "horizontal")
              return;
            this.activeIndex = Math.max(this.activeIndex - 1, 0), this.spoofMouse();
            break;
          }
        }
    }
  }, {
    key: "setIndex",
    value: function(r) {
      this.activeIndex = r;
    }
  }, {
    key: "spoofMouse",
    value: function() {
      var r, a;
      if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
        var l = this.container.getBoundingClientRect(), o = l.x, f = l.y, s = l.height, d = this.coordinateList[this.activeIndex].coordinate, y = ((r = window) === null || r === void 0 ? void 0 : r.scrollX) || 0, m = ((a = window) === null || a === void 0 ? void 0 : a.scrollY) || 0, p = o + d + y, g = f + this.offset.top + s / 2 + m;
        this.mouseHandlerCallback({
          pageX: p,
          pageY: g
        });
      }
    }
  }]);
})();
function EX(t, e, r) {
  if (r === "number" && e === !0 && Array.isArray(t)) {
    var a = t == null ? void 0 : t[0], l = t == null ? void 0 : t[1];
    if (a && l && ct(a) && ct(l))
      return !0;
  }
  return !1;
}
function MX(t, e, r, a) {
  var l = a / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: t === "horizontal" ? e.x - l : r.left + 0.5,
    y: t === "horizontal" ? r.top + 0.5 : e.y - l,
    width: t === "horizontal" ? a : r.width - 1,
    height: t === "horizontal" ? r.height - 1 : a
  };
}
function IR(t) {
  var e = t.cx, r = t.cy, a = t.radius, l = t.startAngle, o = t.endAngle, f = He(e, r, a, l), s = He(e, r, a, o);
  return {
    points: [f, s],
    cx: e,
    cy: r,
    radius: a,
    startAngle: l,
    endAngle: o
  };
}
function CX(t, e, r) {
  var a, l, o, f;
  if (t === "horizontal")
    a = e.x, o = a, l = r.top, f = r.top + r.height;
  else if (t === "vertical")
    l = e.y, f = l, a = r.left, o = r.left + r.width;
  else if (e.cx != null && e.cy != null)
    if (t === "centric") {
      var s = e.cx, d = e.cy, y = e.innerRadius, m = e.outerRadius, p = e.angle, g = He(s, d, y, p), S = He(s, d, m, p);
      a = g.x, l = g.y, o = S.x, f = S.y;
    } else
      return IR(e);
  return [{
    x: a,
    y: l
  }, {
    x: o,
    y: f
  }];
}
function lc(t) {
  "@babel/helpers - typeof";
  return lc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, lc(t);
}
function pj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function rs(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? pj(Object(r), !0).forEach(function(a) {
      jX(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : pj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function jX(t, e, r) {
  return e = NX(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function NX(t) {
  var e = DX(t, "string");
  return lc(e) == "symbol" ? e : e + "";
}
function DX(t, e) {
  if (lc(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (lc(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function RX(t) {
  var e, r, a = t.element, l = t.tooltipEventType, o = t.isActive, f = t.activeCoordinate, s = t.activePayload, d = t.offset, y = t.activeTooltipIndex, m = t.tooltipAxisBandSize, p = t.layout, g = t.chartName, S = (e = a.props.cursor) !== null && e !== void 0 ? e : (r = a.type.defaultProps) === null || r === void 0 ? void 0 : r.cursor;
  if (!a || !S || !o || !f || g !== "ScatterChart" && l !== "axis")
    return null;
  var x, O = Ao;
  if (g === "ScatterChart")
    x = f, O = P9;
  else if (g === "BarChart")
    x = MX(p, f, d, m), O = X1;
  else if (p === "radial") {
    var _ = IR(f), T = _.cx, E = _.cy, C = _.radius, N = _.startAngle, A = _.endAngle;
    x = {
      cx: T,
      cy: E,
      startAngle: N,
      endAngle: A,
      innerRadius: C,
      outerRadius: C
    }, O = VD;
  } else
    x = {
      points: CX(p, f, d)
    }, O = Ao;
  var w = rs(rs(rs(rs({
    stroke: "#ccc",
    pointerEvents: "none"
  }, d), x), Dt(S, !1)), {}, {
    payload: s,
    payloadIndex: y,
    className: $t("recharts-tooltip-cursor", S.className)
  });
  return /* @__PURE__ */ ot.isValidElement(S) ? /* @__PURE__ */ ot.cloneElement(S, w) : /* @__PURE__ */ ot.createElement(O, w);
}
var PX = ["item"], qX = ["children", "className", "width", "height", "style", "compact", "title", "desc"];
function tl(t) {
  "@babel/helpers - typeof";
  return tl = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, tl(t);
}
function Tu() {
  return Tu = Object.assign ? Object.assign.bind() : function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r)
        Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Tu.apply(this, arguments);
}
function mj(t, e) {
  return $X(t) || BX(t, e) || GR(t, e) || zX();
}
function zX() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function BX(t, e) {
  var r = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (r != null) {
    var a, l, o, f, s = [], d = !0, y = !1;
    try {
      if (o = (r = r.call(t)).next, e !== 0) for (; !(d = (a = o.call(r)).done) && (s.push(a.value), s.length !== e); d = !0) ;
    } catch (m) {
      y = !0, l = m;
    } finally {
      try {
        if (!d && r.return != null && (f = r.return(), Object(f) !== f)) return;
      } finally {
        if (y) throw l;
      }
    }
    return s;
  }
}
function $X(t) {
  if (Array.isArray(t)) return t;
}
function gj(t, e) {
  if (t == null) return {};
  var r = UX(t, e), a, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (l = 0; l < o.length; l++)
      a = o[l], !(e.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(t, a) && (r[a] = t[a]);
  }
  return r;
}
function UX(t, e) {
  if (t == null) return {};
  var r = {};
  for (var a in t)
    if (Object.prototype.hasOwnProperty.call(t, a)) {
      if (e.indexOf(a) >= 0) continue;
      r[a] = t[a];
    }
  return r;
}
function LX(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function IX(t, e) {
  for (var r = 0; r < e.length; r++) {
    var a = e[r];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, kR(a.key), a);
  }
}
function HX(t, e, r) {
  return e && IX(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function GX(t, e, r) {
  return e = ah(e), kX(t, HR() ? Reflect.construct(e, r || [], ah(t).constructor) : e.apply(t, r));
}
function kX(t, e) {
  if (e && (tl(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return YX(t);
}
function YX(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function HR() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (HR = function() {
    return !!t;
  })();
}
function ah(t) {
  return ah = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ah(t);
}
function XX(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Gb(t, e);
}
function Gb(t, e) {
  return Gb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(a, l) {
    return a.__proto__ = l, a;
  }, Gb(t, e);
}
function el(t) {
  return ZX(t) || KX(t) || GR(t) || VX();
}
function VX() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function GR(t, e) {
  if (t) {
    if (typeof t == "string") return kb(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return kb(t, e);
  }
}
function KX(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ZX(t) {
  if (Array.isArray(t)) return kb(t);
}
function kb(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var r = 0, a = new Array(e); r < e; r++) a[r] = t[r];
  return a;
}
function bj(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(l) {
      return Object.getOwnPropertyDescriptor(t, l).enumerable;
    })), r.push.apply(r, a);
  }
  return r;
}
function tt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? bj(Object(r), !0).forEach(function(a) {
      Ot(t, a, r[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : bj(Object(r)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(r, a));
    });
  }
  return t;
}
function Ot(t, e, r) {
  return e = kR(e), e in t ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = r, t;
}
function kR(t) {
  var e = QX(t, "string");
  return tl(e) == "symbol" ? e : e + "";
}
function QX(t, e) {
  if (tl(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var a = r.call(t, e);
    if (tl(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var FX = {
  xAxis: ["bottom", "top"],
  yAxis: ["left", "right"]
}, WX = {
  width: "100%",
  height: "100%"
}, YR = {
  x: 0,
  y: 0
};
function as(t) {
  return t;
}
var JX = function(e, r) {
  return r === "horizontal" ? e.x : r === "vertical" ? e.y : r === "centric" ? e.angle : e.radius;
}, tV = function(e, r, a, l) {
  var o = r.find(function(m) {
    return m && m.index === a;
  });
  if (o) {
    if (e === "horizontal")
      return {
        x: o.coordinate,
        y: l.y
      };
    if (e === "vertical")
      return {
        x: l.x,
        y: o.coordinate
      };
    if (e === "centric") {
      var f = o.coordinate, s = l.radius;
      return tt(tt(tt({}, l), He(l.cx, l.cy, s, f)), {}, {
        angle: f,
        radius: s
      });
    }
    var d = o.coordinate, y = l.angle;
    return tt(tt(tt({}, l), He(l.cx, l.cy, d, y)), {}, {
      angle: y,
      radius: d
    });
  }
  return YR;
}, Uh = function(e, r) {
  var a = r.graphicalItems, l = r.dataStartIndex, o = r.dataEndIndex, f = (a ?? []).reduce(function(s, d) {
    var y = d.props.data;
    return y && y.length ? [].concat(el(s), el(y)) : s;
  }, []);
  return f.length > 0 ? f : e && e.length && ct(l) && ct(o) ? e.slice(l, o + 1) : [];
};
function XR(t) {
  return t === "number" ? [0, "auto"] : void 0;
}
var Yb = function(e, r, a, l) {
  var o = e.graphicalItems, f = e.tooltipAxis, s = Uh(r, e);
  return a < 0 || !o || !o.length || a >= s.length ? null : o.reduce(function(d, y) {
    var m, p = (m = y.props.data) !== null && m !== void 0 ? m : r;
    p && e.dataStartIndex + e.dataEndIndex !== 0 && // https://github.com/recharts/recharts/issues/4717
    // The data is sliced only when the active index is within the start/end index range.
    e.dataEndIndex - e.dataStartIndex >= a && (p = p.slice(e.dataStartIndex, e.dataEndIndex + 1));
    var g;
    if (f.dataKey && !f.allowDuplicatedCategory) {
      var S = p === void 0 ? s : p;
      g = us(S, f.dataKey, l);
    } else
      g = p && p[a] || s[a];
    return g ? [].concat(el(d), [kD(y, g)]) : d;
  }, []);
}, _j = function(e, r, a, l) {
  var o = l || {
    x: e.chartX,
    y: e.chartY
  }, f = JX(o, a), s = e.orderedTooltipTicks, d = e.tooltipAxis, y = e.tooltipTicks, m = cI(f, s, y, d);
  if (m >= 0 && y) {
    var p = y[m] && y[m].value, g = Yb(e, r, m, p), S = tV(a, s, m, o);
    return {
      activeTooltipIndex: m,
      activeLabel: p,
      activePayload: g,
      activeCoordinate: S
    };
  }
  return null;
}, eV = function(e, r) {
  var a = r.axes, l = r.graphicalItems, o = r.axisType, f = r.axisIdKey, s = r.stackGroups, d = r.dataStartIndex, y = r.dataEndIndex, m = e.layout, p = e.children, g = e.stackOffset, S = ID(m, o);
  return a.reduce(function(x, O) {
    var _, T = O.type.defaultProps !== void 0 ? tt(tt({}, O.type.defaultProps), O.props) : O.props, E = T.type, C = T.dataKey, N = T.allowDataOverflow, A = T.allowDuplicatedCategory, w = T.scale, j = T.ticks, D = T.includeHidden, z = T[f];
    if (x[z])
      return x;
    var K = Uh(e.data, {
      graphicalItems: l.filter(function(st) {
        var _t, P = f in st.props ? st.props[f] : (_t = st.type.defaultProps) === null || _t === void 0 ? void 0 : _t[f];
        return P === z;
      }),
      dataStartIndex: d,
      dataEndIndex: y
    }), I = K.length, $, Z, W;
    EX(T.domain, N, E) && ($ = cb(T.domain, null, N), S && (E === "number" || w !== "auto") && (W = xo(K, C, "category")));
    var V = XR(E);
    if (!$ || $.length === 0) {
      var H, Q = (H = T.domain) !== null && H !== void 0 ? H : V;
      if (C) {
        if ($ = xo(K, C, E), E === "category" && S) {
          var J = Gz($);
          A && J ? (Z = $, $ = Ys(0, I)) : A || ($ = zM(Q, $, O).reduce(function(st, _t) {
            return st.indexOf(_t) >= 0 ? st : [].concat(el(st), [_t]);
          }, []));
        } else if (E === "category")
          A ? $ = $.filter(function(st) {
            return st !== "" && !qt(st);
          }) : $ = zM(Q, $, O).reduce(function(st, _t) {
            return st.indexOf(_t) >= 0 || _t === "" || qt(_t) ? st : [].concat(el(st), [_t]);
          }, []);
        else if (E === "number") {
          var ut = vI(K, l.filter(function(st) {
            var _t, P, rt = f in st.props ? st.props[f] : (_t = st.type.defaultProps) === null || _t === void 0 ? void 0 : _t[f], dt = "hide" in st.props ? st.props.hide : (P = st.type.defaultProps) === null || P === void 0 ? void 0 : P.hide;
            return rt === z && (D || !dt);
          }), C, o, m);
          ut && ($ = ut);
        }
        S && (E === "number" || w !== "auto") && (W = xo(K, C, "category"));
      } else S ? $ = Ys(0, I) : s && s[z] && s[z].hasStack && E === "number" ? $ = g === "expand" ? [0, 1] : GD(s[z].stackGroups, d, y) : $ = LD(K, l.filter(function(st) {
        var _t = f in st.props ? st.props[f] : st.type.defaultProps[f], P = "hide" in st.props ? st.props.hide : st.type.defaultProps.hide;
        return _t === z && (D || !P);
      }), E, m, !0);
      if (E === "number")
        $ = Hb(p, $, z, o, j), Q && ($ = cb(Q, $, N));
      else if (E === "category" && Q) {
        var lt = Q, gt = $.every(function(st) {
          return lt.indexOf(st) >= 0;
        });
        gt && ($ = lt);
      }
    }
    return tt(tt({}, x), {}, Ot({}, z, tt(tt({}, T), {}, {
      axisType: o,
      domain: $,
      categoricalDomain: W,
      duplicateDomain: Z,
      originalDomain: (_ = T.domain) !== null && _ !== void 0 ? _ : V,
      isCategorical: S,
      layout: m
    })));
  }, {});
}, nV = function(e, r) {
  var a = r.graphicalItems, l = r.Axis, o = r.axisType, f = r.axisIdKey, s = r.stackGroups, d = r.dataStartIndex, y = r.dataEndIndex, m = e.layout, p = e.children, g = Uh(e.data, {
    graphicalItems: a,
    dataStartIndex: d,
    dataEndIndex: y
  }), S = g.length, x = ID(m, o), O = -1;
  return a.reduce(function(_, T) {
    var E = T.type.defaultProps !== void 0 ? tt(tt({}, T.type.defaultProps), T.props) : T.props, C = E[f], N = XR("number");
    if (!_[C]) {
      O++;
      var A;
      return x ? A = Ys(0, S) : s && s[C] && s[C].hasStack ? (A = GD(s[C].stackGroups, d, y), A = Hb(p, A, C, o)) : (A = cb(N, LD(g, a.filter(function(w) {
        var j, D, z = f in w.props ? w.props[f] : (j = w.type.defaultProps) === null || j === void 0 ? void 0 : j[f], K = "hide" in w.props ? w.props.hide : (D = w.type.defaultProps) === null || D === void 0 ? void 0 : D.hide;
        return z === C && !K;
      }), "number", m), l.defaultProps.allowDataOverflow), A = Hb(p, A, C, o)), tt(tt({}, _), {}, Ot({}, C, tt(tt({
        axisType: o
      }, l.defaultProps), {}, {
        hide: !0,
        orientation: $n(FX, "".concat(o, ".").concat(O % 2), null),
        domain: A,
        originalDomain: N,
        isCategorical: x,
        layout: m
        // specify scale when no Axis
        // scale: isCategorical ? 'band' : 'linear',
      })));
    }
    return _;
  }, {});
}, rV = function(e, r) {
  var a = r.axisType, l = a === void 0 ? "xAxis" : a, o = r.AxisComp, f = r.graphicalItems, s = r.stackGroups, d = r.dataStartIndex, y = r.dataEndIndex, m = e.children, p = "".concat(l, "Id"), g = Fn(m, o), S = {};
  return g && g.length ? S = eV(e, {
    axes: g,
    graphicalItems: f,
    axisType: l,
    axisIdKey: p,
    stackGroups: s,
    dataStartIndex: d,
    dataEndIndex: y
  }) : f && f.length && (S = nV(e, {
    Axis: o,
    graphicalItems: f,
    axisType: l,
    axisIdKey: p,
    stackGroups: s,
    dataStartIndex: d,
    dataEndIndex: y
  })), S;
}, aV = function(e) {
  var r = Ea(e), a = Ur(r, !1, !0);
  return {
    tooltipTicks: a,
    orderedTooltipTicks: m1(a, function(l) {
      return l.coordinate;
    }),
    tooltipAxis: r,
    tooltipAxisBandSize: Ps(r, a)
  };
}, Sj = function(e) {
  var r = e.children, a = e.defaultShowTooltip, l = _n(r, Yu), o = 0, f = 0;
  return e.data && e.data.length !== 0 && (f = e.data.length - 1), l && l.props && (l.props.startIndex >= 0 && (o = l.props.startIndex), l.props.endIndex >= 0 && (f = l.props.endIndex)), {
    chartX: 0,
    chartY: 0,
    dataStartIndex: o,
    dataEndIndex: f,
    activeTooltipIndex: -1,
    isTooltipActive: !!a
  };
}, iV = function(e) {
  return !e || !e.length ? !1 : e.some(function(r) {
    var a = Lr(r && r.type);
    return a && a.indexOf("Bar") >= 0;
  });
}, Oj = function(e) {
  return e === "horizontal" ? {
    numericAxisName: "yAxis",
    cateAxisName: "xAxis"
  } : e === "vertical" ? {
    numericAxisName: "xAxis",
    cateAxisName: "yAxis"
  } : e === "centric" ? {
    numericAxisName: "radiusAxis",
    cateAxisName: "angleAxis"
  } : {
    numericAxisName: "angleAxis",
    cateAxisName: "radiusAxis"
  };
}, uV = function(e, r) {
  var a = e.props, l = e.graphicalItems, o = e.xAxisMap, f = o === void 0 ? {} : o, s = e.yAxisMap, d = s === void 0 ? {} : s, y = a.width, m = a.height, p = a.children, g = a.margin || {}, S = _n(p, Yu), x = _n(p, Mu), O = Object.keys(d).reduce(function(A, w) {
    var j = d[w], D = j.orientation;
    return !j.mirror && !j.hide ? tt(tt({}, A), {}, Ot({}, D, A[D] + j.width)) : A;
  }, {
    left: g.left || 0,
    right: g.right || 0
  }), _ = Object.keys(f).reduce(function(A, w) {
    var j = f[w], D = j.orientation;
    return !j.mirror && !j.hide ? tt(tt({}, A), {}, Ot({}, D, $n(A, "".concat(D)) + j.height)) : A;
  }, {
    top: g.top || 0,
    bottom: g.bottom || 0
  }), T = tt(tt({}, _), O), E = T.bottom;
  S && (T.bottom += S.props.height || Yu.defaultProps.height), x && r && (T = hI(T, l, a, r));
  var C = y - T.left - T.right, N = m - T.top - T.bottom;
  return tt(tt({
    brushBottom: E
  }, T), {}, {
    // never return negative values for height and width
    width: Math.max(C, 0),
    height: Math.max(N, 0)
  });
}, lV = function(e, r) {
  if (r === "xAxis")
    return e[r].width;
  if (r === "yAxis")
    return e[r].height;
}, oV = function(e) {
  var r = e.chartName, a = e.GraphicalChild, l = e.defaultTooltipEventType, o = l === void 0 ? "axis" : l, f = e.validateTooltipEventTypes, s = f === void 0 ? ["axis"] : f, d = e.axisComponents, y = e.legendContent, m = e.formatAxisMap, p = e.defaultProps, g = function(T, E) {
    var C = E.graphicalItems, N = E.stackGroups, A = E.offset, w = E.updateId, j = E.dataStartIndex, D = E.dataEndIndex, z = T.barSize, K = T.layout, I = T.barGap, $ = T.barCategoryGap, Z = T.maxBarSize, W = Oj(K), V = W.numericAxisName, H = W.cateAxisName, Q = iV(C), J = [];
    return C.forEach(function(ut, lt) {
      var gt = Uh(T.data, {
        graphicalItems: [ut],
        dataStartIndex: j,
        dataEndIndex: D
      }), st = ut.type.defaultProps !== void 0 ? tt(tt({}, ut.type.defaultProps), ut.props) : ut.props, _t = st.dataKey, P = st.maxBarSize, rt = st["".concat(V, "Id")], dt = st["".concat(H, "Id")], mt = {}, xt = d.reduce(function(Ge, xn) {
        var Qr = E["".concat(xn.axisType, "Map")], br = st["".concat(xn.axisType, "Id")];
        Qr && Qr[br] || xn.axisType === "zAxis" || Ai();
        var ji = Qr[br];
        return tt(tt({}, Ge), {}, Ot(Ot({}, xn.axisType, ji), "".concat(xn.axisType, "Ticks"), Ur(ji)));
      }, mt), at = xt[H], ht = xt["".concat(H, "Ticks")], it = N && N[rt] && N[rt].hasStack && TI(ut, N[rt].stackGroups), F = Lr(ut.type).indexOf("Bar") >= 0, Ut = Ps(at, ht), Ct = [], ne = Q && fI({
        barSize: z,
        stackGroups: N,
        totalSize: lV(xt, H)
      });
      if (F) {
        var kt, Lt, zt = qt(P) ? Z : P, Re = (kt = (Lt = Ps(at, ht, !0)) !== null && Lt !== void 0 ? Lt : zt) !== null && kt !== void 0 ? kt : 0;
        Ct = sI({
          barGap: I,
          barCategoryGap: $,
          bandSize: Re !== Ut ? Re : Ut,
          sizeList: ne[dt],
          maxBarSize: zt
        }), Re !== Ut && (Ct = Ct.map(function(Ge) {
          return tt(tt({}, Ge), {}, {
            position: tt(tt({}, Ge.position), {}, {
              offset: Ge.position.offset - Re / 2
            })
          });
        }));
      }
      var Jn = ut && ut.type && ut.type.getComposedData;
      Jn && J.push({
        props: tt(tt({}, Jn(tt(tt({}, xt), {}, {
          displayedData: gt,
          props: T,
          dataKey: _t,
          item: ut,
          bandSize: Ut,
          barPosition: Ct,
          offset: A,
          stackedData: it,
          layout: K,
          dataStartIndex: j,
          dataEndIndex: D
        }))), {}, Ot(Ot(Ot({
          key: ut.key || "item-".concat(lt)
        }, V, xt[V]), H, xt[H]), "animationId", w)),
        childIndex: n4(ut, T.children),
        item: ut
      });
    }), J;
  }, S = function(T, E) {
    var C = T.props, N = T.dataStartIndex, A = T.dataEndIndex, w = T.updateId;
    if (!Yw({
      props: C
    }))
      return null;
    var j = C.children, D = C.layout, z = C.stackOffset, K = C.data, I = C.reverseStackOrder, $ = Oj(D), Z = $.numericAxisName, W = $.cateAxisName, V = Fn(j, a), H = xI(K, V, "".concat(Z, "Id"), "".concat(W, "Id"), z, I), Q = d.reduce(function(st, _t) {
      var P = "".concat(_t.axisType, "Map");
      return tt(tt({}, st), {}, Ot({}, P, rV(C, tt(tt({}, _t), {}, {
        graphicalItems: V,
        stackGroups: _t.axisType === Z && H,
        dataStartIndex: N,
        dataEndIndex: A
      }))));
    }, {}), J = uV(tt(tt({}, Q), {}, {
      props: C,
      graphicalItems: V
    }), E == null ? void 0 : E.legendBBox);
    Object.keys(Q).forEach(function(st) {
      Q[st] = m(C, Q[st], J, st.replace("Map", ""), r);
    });
    var ut = Q["".concat(W, "Map")], lt = aV(ut), gt = g(C, tt(tt({}, Q), {}, {
      dataStartIndex: N,
      dataEndIndex: A,
      updateId: w,
      graphicalItems: V,
      stackGroups: H,
      offset: J
    }));
    return tt(tt({
      formattedGraphicalItems: gt,
      graphicalItems: V,
      offset: J,
      stackGroups: H
    }, lt), Q);
  }, x = /* @__PURE__ */ (function(_) {
    function T(E) {
      var C, N, A;
      return LX(this, T), A = GX(this, T, [E]), Ot(A, "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Ot(A, "accessibilityManager", new TX()), Ot(A, "handleLegendBBoxUpdate", function(w) {
        if (w) {
          var j = A.state, D = j.dataStartIndex, z = j.dataEndIndex, K = j.updateId;
          A.setState(tt({
            legendBBox: w
          }, S({
            props: A.props,
            dataStartIndex: D,
            dataEndIndex: z,
            updateId: K
          }, tt(tt({}, A.state), {}, {
            legendBBox: w
          }))));
        }
      }), Ot(A, "handleReceiveSyncEvent", function(w, j, D) {
        if (A.props.syncId === w) {
          if (D === A.eventEmitterSymbol && typeof A.props.syncMethod != "function")
            return;
          A.applySyncEvent(j);
        }
      }), Ot(A, "handleBrushChange", function(w) {
        var j = w.startIndex, D = w.endIndex;
        if (j !== A.state.dataStartIndex || D !== A.state.dataEndIndex) {
          var z = A.state.updateId;
          A.setState(function() {
            return tt({
              dataStartIndex: j,
              dataEndIndex: D
            }, S({
              props: A.props,
              dataStartIndex: j,
              dataEndIndex: D,
              updateId: z
            }, A.state));
          }), A.triggerSyncEvent({
            dataStartIndex: j,
            dataEndIndex: D
          });
        }
      }), Ot(A, "handleMouseEnter", function(w) {
        var j = A.getMouseInfo(w);
        if (j) {
          var D = tt(tt({}, j), {}, {
            isTooltipActive: !0
          });
          A.setState(D), A.triggerSyncEvent(D);
          var z = A.props.onMouseEnter;
          Et(z) && z(D, w);
        }
      }), Ot(A, "triggeredAfterMouseMove", function(w) {
        var j = A.getMouseInfo(w), D = j ? tt(tt({}, j), {}, {
          isTooltipActive: !0
        }) : {
          isTooltipActive: !1
        };
        A.setState(D), A.triggerSyncEvent(D);
        var z = A.props.onMouseMove;
        Et(z) && z(D, w);
      }), Ot(A, "handleItemMouseEnter", function(w) {
        A.setState(function() {
          return {
            isTooltipActive: !0,
            activeItem: w,
            activePayload: w.tooltipPayload,
            activeCoordinate: w.tooltipPosition || {
              x: w.cx,
              y: w.cy
            }
          };
        });
      }), Ot(A, "handleItemMouseLeave", function() {
        A.setState(function() {
          return {
            isTooltipActive: !1
          };
        });
      }), Ot(A, "handleMouseMove", function(w) {
        w.persist(), A.throttleTriggeredAfterMouseMove(w);
      }), Ot(A, "handleMouseLeave", function(w) {
        A.throttleTriggeredAfterMouseMove.cancel();
        var j = {
          isTooltipActive: !1
        };
        A.setState(j), A.triggerSyncEvent(j);
        var D = A.props.onMouseLeave;
        Et(D) && D(j, w);
      }), Ot(A, "handleOuterEvent", function(w) {
        var j = e4(w), D = $n(A.props, "".concat(j));
        if (j && Et(D)) {
          var z, K;
          /.*touch.*/i.test(j) ? K = A.getMouseInfo(w.changedTouches[0]) : K = A.getMouseInfo(w), D((z = K) !== null && z !== void 0 ? z : {}, w);
        }
      }), Ot(A, "handleClick", function(w) {
        var j = A.getMouseInfo(w);
        if (j) {
          var D = tt(tt({}, j), {}, {
            isTooltipActive: !0
          });
          A.setState(D), A.triggerSyncEvent(D);
          var z = A.props.onClick;
          Et(z) && z(D, w);
        }
      }), Ot(A, "handleMouseDown", function(w) {
        var j = A.props.onMouseDown;
        if (Et(j)) {
          var D = A.getMouseInfo(w);
          j(D, w);
        }
      }), Ot(A, "handleMouseUp", function(w) {
        var j = A.props.onMouseUp;
        if (Et(j)) {
          var D = A.getMouseInfo(w);
          j(D, w);
        }
      }), Ot(A, "handleTouchMove", function(w) {
        w.changedTouches != null && w.changedTouches.length > 0 && A.throttleTriggeredAfterMouseMove(w.changedTouches[0]);
      }), Ot(A, "handleTouchStart", function(w) {
        w.changedTouches != null && w.changedTouches.length > 0 && A.handleMouseDown(w.changedTouches[0]);
      }), Ot(A, "handleTouchEnd", function(w) {
        w.changedTouches != null && w.changedTouches.length > 0 && A.handleMouseUp(w.changedTouches[0]);
      }), Ot(A, "handleDoubleClick", function(w) {
        var j = A.props.onDoubleClick;
        if (Et(j)) {
          var D = A.getMouseInfo(w);
          j(D, w);
        }
      }), Ot(A, "handleContextMenu", function(w) {
        var j = A.props.onContextMenu;
        if (Et(j)) {
          var D = A.getMouseInfo(w);
          j(D, w);
        }
      }), Ot(A, "triggerSyncEvent", function(w) {
        A.props.syncId !== void 0 && T0.emit(E0, A.props.syncId, w, A.eventEmitterSymbol);
      }), Ot(A, "applySyncEvent", function(w) {
        var j = A.props, D = j.layout, z = j.syncMethod, K = A.state.updateId, I = w.dataStartIndex, $ = w.dataEndIndex;
        if (w.dataStartIndex !== void 0 || w.dataEndIndex !== void 0)
          A.setState(tt({
            dataStartIndex: I,
            dataEndIndex: $
          }, S({
            props: A.props,
            dataStartIndex: I,
            dataEndIndex: $,
            updateId: K
          }, A.state)));
        else if (w.activeTooltipIndex !== void 0) {
          var Z = w.chartX, W = w.chartY, V = w.activeTooltipIndex, H = A.state, Q = H.offset, J = H.tooltipTicks;
          if (!Q)
            return;
          if (typeof z == "function")
            V = z(J, w);
          else if (z === "value") {
            V = -1;
            for (var ut = 0; ut < J.length; ut++)
              if (J[ut].value === w.activeLabel) {
                V = ut;
                break;
              }
          }
          var lt = tt(tt({}, Q), {}, {
            x: Q.left,
            y: Q.top
          }), gt = Math.min(Z, lt.x + lt.width), st = Math.min(W, lt.y + lt.height), _t = J[V] && J[V].value, P = Yb(A.state, A.props.data, V), rt = J[V] ? {
            x: D === "horizontal" ? J[V].coordinate : gt,
            y: D === "horizontal" ? st : J[V].coordinate
          } : YR;
          A.setState(tt(tt({}, w), {}, {
            activeLabel: _t,
            activeCoordinate: rt,
            activePayload: P,
            activeTooltipIndex: V
          }));
        } else
          A.setState(w);
      }), Ot(A, "renderCursor", function(w) {
        var j, D = A.state, z = D.isTooltipActive, K = D.activeCoordinate, I = D.activePayload, $ = D.offset, Z = D.activeTooltipIndex, W = D.tooltipAxisBandSize, V = A.getTooltipEventType(), H = (j = w.props.active) !== null && j !== void 0 ? j : z, Q = A.props.layout, J = w.key || "_recharts-cursor";
        return /* @__PURE__ */ B.createElement(RX, {
          key: J,
          activeCoordinate: K,
          activePayload: I,
          activeTooltipIndex: Z,
          chartName: r,
          element: w,
          isActive: H,
          layout: Q,
          offset: $,
          tooltipAxisBandSize: W,
          tooltipEventType: V
        });
      }), Ot(A, "renderPolarAxis", function(w, j, D) {
        var z = $n(w, "type.axisType"), K = $n(A.state, "".concat(z, "Map")), I = w.type.defaultProps, $ = I !== void 0 ? tt(tt({}, I), w.props) : w.props, Z = K && K[$["".concat(z, "Id")]];
        return /* @__PURE__ */ ot.cloneElement(w, tt(tt({}, Z), {}, {
          className: $t(z, Z.className),
          key: w.key || "".concat(j, "-").concat(D),
          ticks: Ur(Z, !0)
        }));
      }), Ot(A, "renderPolarGrid", function(w) {
        var j = w.props, D = j.radialLines, z = j.polarAngles, K = j.polarRadius, I = A.state, $ = I.radiusAxisMap, Z = I.angleAxisMap, W = Ea($), V = Ea(Z), H = V.cx, Q = V.cy, J = V.innerRadius, ut = V.outerRadius;
        return /* @__PURE__ */ ot.cloneElement(w, {
          polarAngles: Array.isArray(z) ? z : Ur(V, !0).map(function(lt) {
            return lt.coordinate;
          }),
          polarRadius: Array.isArray(K) ? K : Ur(W, !0).map(function(lt) {
            return lt.coordinate;
          }),
          cx: H,
          cy: Q,
          innerRadius: J,
          outerRadius: ut,
          key: w.key || "polar-grid",
          radialLines: D
        });
      }), Ot(A, "renderLegend", function() {
        var w = A.state.formattedGraphicalItems, j = A.props, D = j.children, z = j.width, K = j.height, I = A.props.margin || {}, $ = z - (I.left || 0) - (I.right || 0), Z = $D({
          children: D,
          formattedGraphicalItems: w,
          legendWidth: $,
          legendContent: y
        });
        if (!Z)
          return null;
        var W = Z.item, V = gj(Z, PX);
        return /* @__PURE__ */ ot.cloneElement(W, tt(tt({}, V), {}, {
          chartWidth: z,
          chartHeight: K,
          margin: I,
          onBBoxUpdate: A.handleLegendBBoxUpdate
        }));
      }), Ot(A, "renderTooltip", function() {
        var w, j = A.props, D = j.children, z = j.accessibilityLayer, K = _n(D, sr);
        if (!K)
          return null;
        var I = A.state, $ = I.isTooltipActive, Z = I.activeCoordinate, W = I.activePayload, V = I.activeLabel, H = I.offset, Q = (w = K.props.active) !== null && w !== void 0 ? w : $;
        return /* @__PURE__ */ ot.cloneElement(K, {
          viewBox: tt(tt({}, H), {}, {
            x: H.left,
            y: H.top
          }),
          active: Q,
          label: V,
          payload: Q ? W : [],
          coordinate: Z,
          accessibilityLayer: z
        });
      }), Ot(A, "renderBrush", function(w) {
        var j = A.props, D = j.margin, z = j.data, K = A.state, I = K.offset, $ = K.dataStartIndex, Z = K.dataEndIndex, W = K.updateId;
        return /* @__PURE__ */ ot.cloneElement(w, {
          key: w.key || "_recharts-brush",
          onChange: ts(A.handleBrushChange, w.props.onChange),
          data: z,
          x: ct(w.props.x) ? w.props.x : I.left,
          y: ct(w.props.y) ? w.props.y : I.top + I.height + I.brushBottom - (D.bottom || 0),
          width: ct(w.props.width) ? w.props.width : I.width,
          startIndex: $,
          endIndex: Z,
          updateId: "brush-".concat(W)
        });
      }), Ot(A, "renderReferenceElement", function(w, j, D) {
        if (!w)
          return null;
        var z = A, K = z.clipPathId, I = A.state, $ = I.xAxisMap, Z = I.yAxisMap, W = I.offset, V = w.type.defaultProps || {}, H = w.props, Q = H.xAxisId, J = Q === void 0 ? V.xAxisId : Q, ut = H.yAxisId, lt = ut === void 0 ? V.yAxisId : ut;
        return /* @__PURE__ */ ot.cloneElement(w, {
          key: w.key || "".concat(j, "-").concat(D),
          xAxis: $[J],
          yAxis: Z[lt],
          viewBox: {
            x: W.left,
            y: W.top,
            width: W.width,
            height: W.height
          },
          clipPathId: K
        });
      }), Ot(A, "renderActivePoints", function(w) {
        var j = w.item, D = w.activePoint, z = w.basePoint, K = w.childIndex, I = w.isRange, $ = [], Z = j.props.key, W = j.item.type.defaultProps !== void 0 ? tt(tt({}, j.item.type.defaultProps), j.item.props) : j.item.props, V = W.activeDot, H = W.dataKey, Q = tt(tt({
          index: K,
          dataKey: H,
          cx: D.x,
          cy: D.y,
          r: 4,
          fill: Y1(j.item),
          strokeWidth: 2,
          stroke: "#fff",
          payload: D.payload,
          value: D.value
        }, Dt(V, !1)), ls(V));
        return $.push(T.renderActiveDot(V, Q, "".concat(Z, "-activePoint-").concat(K))), z ? $.push(T.renderActiveDot(V, tt(tt({}, Q), {}, {
          cx: z.x,
          cy: z.y
        }), "".concat(Z, "-basePoint-").concat(K))) : I && $.push(null), $;
      }), Ot(A, "renderGraphicChild", function(w, j, D) {
        var z = A.filterFormatItem(w, j, D);
        if (!z)
          return null;
        var K = A.getTooltipEventType(), I = A.state, $ = I.isTooltipActive, Z = I.tooltipAxis, W = I.activeTooltipIndex, V = I.activeLabel, H = A.props.children, Q = _n(H, sr), J = z.props, ut = J.points, lt = J.isRange, gt = J.baseLine, st = z.item.type.defaultProps !== void 0 ? tt(tt({}, z.item.type.defaultProps), z.item.props) : z.item.props, _t = st.activeDot, P = st.hide, rt = st.activeBar, dt = st.activeShape, mt = !!(!P && $ && Q && (_t || rt || dt)), xt = {};
        K !== "axis" && Q && Q.props.trigger === "click" ? xt = {
          onClick: ts(A.handleItemMouseEnter, w.props.onClick)
        } : K !== "axis" && (xt = {
          onMouseLeave: ts(A.handleItemMouseLeave, w.props.onMouseLeave),
          onMouseEnter: ts(A.handleItemMouseEnter, w.props.onMouseEnter)
        });
        var at = /* @__PURE__ */ ot.cloneElement(w, tt(tt({}, z.props), xt));
        function ht(xn) {
          return typeof Z.dataKey == "function" ? Z.dataKey(xn.payload) : null;
        }
        if (mt)
          if (W >= 0) {
            var it, F;
            if (Z.dataKey && !Z.allowDuplicatedCategory) {
              var Ut = typeof Z.dataKey == "function" ? ht : "payload.".concat(Z.dataKey.toString());
              it = us(ut, Ut, V), F = lt && gt && us(gt, Ut, V);
            } else
              it = ut == null ? void 0 : ut[W], F = lt && gt && gt[W];
            if (dt || rt) {
              var Ct = w.props.activeIndex !== void 0 ? w.props.activeIndex : W;
              return [/* @__PURE__ */ ot.cloneElement(w, tt(tt(tt({}, z.props), xt), {}, {
                activeIndex: Ct
              })), null, null];
            }
            if (!qt(it))
              return [at].concat(el(A.renderActivePoints({
                item: z,
                activePoint: it,
                basePoint: F,
                childIndex: W,
                isRange: lt
              })));
          } else {
            var ne, kt = (ne = A.getItemByXY(A.state.activeCoordinate)) !== null && ne !== void 0 ? ne : {
              graphicalItem: at
            }, Lt = kt.graphicalItem, zt = Lt.item, Re = zt === void 0 ? w : zt, Jn = Lt.childIndex, Ge = tt(tt(tt({}, z.props), xt), {}, {
              activeIndex: Jn
            });
            return [/* @__PURE__ */ ot.cloneElement(Re, Ge), null, null];
          }
        return lt ? [at, null, null] : [at, null];
      }), Ot(A, "renderCustomized", function(w, j, D) {
        return /* @__PURE__ */ ot.cloneElement(w, tt(tt({
          key: "recharts-customized-".concat(D)
        }, A.props), A.state));
      }), Ot(A, "renderMap", {
        CartesianGrid: {
          handler: as,
          once: !0
        },
        ReferenceArea: {
          handler: A.renderReferenceElement
        },
        ReferenceLine: {
          handler: as
        },
        ReferenceDot: {
          handler: A.renderReferenceElement
        },
        XAxis: {
          handler: as
        },
        YAxis: {
          handler: as
        },
        Brush: {
          handler: A.renderBrush,
          once: !0
        },
        Bar: {
          handler: A.renderGraphicChild
        },
        Line: {
          handler: A.renderGraphicChild
        },
        Area: {
          handler: A.renderGraphicChild
        },
        Radar: {
          handler: A.renderGraphicChild
        },
        RadialBar: {
          handler: A.renderGraphicChild
        },
        Scatter: {
          handler: A.renderGraphicChild
        },
        Pie: {
          handler: A.renderGraphicChild
        },
        Funnel: {
          handler: A.renderGraphicChild
        },
        Tooltip: {
          handler: A.renderCursor,
          once: !0
        },
        PolarGrid: {
          handler: A.renderPolarGrid,
          once: !0
        },
        PolarAngleAxis: {
          handler: A.renderPolarAxis
        },
        PolarRadiusAxis: {
          handler: A.renderPolarAxis
        },
        Customized: {
          handler: A.renderCustomized
        }
      }), A.clipPathId = "".concat((C = E.id) !== null && C !== void 0 ? C : fc("recharts"), "-clip"), A.throttleTriggeredAfterMouseMove = EN(A.triggeredAfterMouseMove, (N = E.throttleDelay) !== null && N !== void 0 ? N : 1e3 / 60), A.state = {}, A;
    }
    return XX(T, _), HX(T, [{
      key: "componentDidMount",
      value: function() {
        var C, N;
        this.addListener(), this.accessibilityManager.setDetails({
          container: this.container,
          offset: {
            left: (C = this.props.margin.left) !== null && C !== void 0 ? C : 0,
            top: (N = this.props.margin.top) !== null && N !== void 0 ? N : 0
          },
          coordinateList: this.state.tooltipTicks,
          mouseHandlerCallback: this.triggeredAfterMouseMove,
          layout: this.props.layout
        }), this.displayDefaultTooltip();
      }
    }, {
      key: "displayDefaultTooltip",
      value: function() {
        var C = this.props, N = C.children, A = C.data, w = C.height, j = C.layout, D = _n(N, sr);
        if (D) {
          var z = D.props.defaultIndex;
          if (!(typeof z != "number" || z < 0 || z > this.state.tooltipTicks.length - 1)) {
            var K = this.state.tooltipTicks[z] && this.state.tooltipTicks[z].value, I = Yb(this.state, A, z, K), $ = this.state.tooltipTicks[z].coordinate, Z = (this.state.offset.top + w) / 2, W = j === "horizontal", V = W ? {
              x: $,
              y: Z
            } : {
              y: $,
              x: Z
            }, H = this.state.formattedGraphicalItems.find(function(J) {
              var ut = J.item;
              return ut.type.name === "Scatter";
            });
            H && (V = tt(tt({}, V), H.props.points[z].tooltipPosition), I = H.props.points[z].tooltipPayload);
            var Q = {
              activeTooltipIndex: z,
              isTooltipActive: !0,
              activeLabel: K,
              activePayload: I,
              activeCoordinate: V
            };
            this.setState(Q), this.renderCursor(D), this.accessibilityManager.setIndex(z);
          }
        }
      }
    }, {
      key: "getSnapshotBeforeUpdate",
      value: function(C, N) {
        if (!this.props.accessibilityLayer)
          return null;
        if (this.state.tooltipTicks !== N.tooltipTicks && this.accessibilityManager.setDetails({
          coordinateList: this.state.tooltipTicks
        }), this.props.layout !== C.layout && this.accessibilityManager.setDetails({
          layout: this.props.layout
        }), this.props.margin !== C.margin) {
          var A, w;
          this.accessibilityManager.setDetails({
            offset: {
              left: (A = this.props.margin.left) !== null && A !== void 0 ? A : 0,
              top: (w = this.props.margin.top) !== null && w !== void 0 ? w : 0
            }
          });
        }
        return null;
      }
    }, {
      key: "componentDidUpdate",
      value: function(C) {
        N0([_n(C.children, sr)], [_n(this.props.children, sr)]) || this.displayDefaultTooltip();
      }
    }, {
      key: "componentWillUnmount",
      value: function() {
        this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel();
      }
    }, {
      key: "getTooltipEventType",
      value: function() {
        var C = _n(this.props.children, sr);
        if (C && typeof C.props.shared == "boolean") {
          var N = C.props.shared ? "axis" : "item";
          return s.indexOf(N) >= 0 ? N : o;
        }
        return o;
      }
      /**
       * Get the information of mouse in chart, return null when the mouse is not in the chart
       * @param  {MousePointer} event    The event object
       * @return {Object}          Mouse data
       */
    }, {
      key: "getMouseInfo",
      value: function(C) {
        if (!this.container)
          return null;
        var N = this.container, A = N.getBoundingClientRect(), w = k6(A), j = {
          chartX: Math.round(C.pageX - w.left),
          chartY: Math.round(C.pageY - w.top)
        }, D = A.width / N.offsetWidth || 1, z = this.inRange(j.chartX, j.chartY, D);
        if (!z)
          return null;
        var K = this.state, I = K.xAxisMap, $ = K.yAxisMap, Z = this.getTooltipEventType(), W = _j(this.state, this.props.data, this.props.layout, z);
        if (Z !== "axis" && I && $) {
          var V = Ea(I).scale, H = Ea($).scale, Q = V && V.invert ? V.invert(j.chartX) : null, J = H && H.invert ? H.invert(j.chartY) : null;
          return tt(tt({}, j), {}, {
            xValue: Q,
            yValue: J
          }, W);
        }
        return W ? tt(tt({}, j), W) : null;
      }
    }, {
      key: "inRange",
      value: function(C, N) {
        var A = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, w = this.props.layout, j = C / A, D = N / A;
        if (w === "horizontal" || w === "vertical") {
          var z = this.state.offset, K = j >= z.left && j <= z.left + z.width && D >= z.top && D <= z.top + z.height;
          return K ? {
            x: j,
            y: D
          } : null;
        }
        var I = this.state, $ = I.angleAxisMap, Z = I.radiusAxisMap;
        if ($ && Z) {
          var W = Ea($);
          return UM({
            x: j,
            y: D
          }, W);
        }
        return null;
      }
    }, {
      key: "parseEventsOfWrapper",
      value: function() {
        var C = this.props.children, N = this.getTooltipEventType(), A = _n(C, sr), w = {};
        A && N === "axis" && (A.props.trigger === "click" ? w = {
          onClick: this.handleClick
        } : w = {
          onMouseEnter: this.handleMouseEnter,
          onDoubleClick: this.handleDoubleClick,
          onMouseMove: this.handleMouseMove,
          onMouseLeave: this.handleMouseLeave,
          onTouchMove: this.handleTouchMove,
          onTouchStart: this.handleTouchStart,
          onTouchEnd: this.handleTouchEnd,
          onContextMenu: this.handleContextMenu
        });
        var j = ls(this.props, this.handleOuterEvent);
        return tt(tt({}, j), w);
      }
    }, {
      key: "addListener",
      value: function() {
        T0.on(E0, this.handleReceiveSyncEvent);
      }
    }, {
      key: "removeListener",
      value: function() {
        T0.removeListener(E0, this.handleReceiveSyncEvent);
      }
    }, {
      key: "filterFormatItem",
      value: function(C, N, A) {
        for (var w = this.state.formattedGraphicalItems, j = 0, D = w.length; j < D; j++) {
          var z = w[j];
          if (z.item === C || z.props.key === C.key || N === Lr(z.item.type) && A === z.childIndex)
            return z;
        }
        return null;
      }
    }, {
      key: "renderClipPath",
      value: function() {
        var C = this.clipPathId, N = this.state.offset, A = N.left, w = N.top, j = N.height, D = N.width;
        return /* @__PURE__ */ B.createElement("defs", null, /* @__PURE__ */ B.createElement("clipPath", {
          id: C
        }, /* @__PURE__ */ B.createElement("rect", {
          x: A,
          y: w,
          height: j,
          width: D
        })));
      }
    }, {
      key: "getXScales",
      value: function() {
        var C = this.state.xAxisMap;
        return C ? Object.entries(C).reduce(function(N, A) {
          var w = mj(A, 2), j = w[0], D = w[1];
          return tt(tt({}, N), {}, Ot({}, j, D.scale));
        }, {}) : null;
      }
    }, {
      key: "getYScales",
      value: function() {
        var C = this.state.yAxisMap;
        return C ? Object.entries(C).reduce(function(N, A) {
          var w = mj(A, 2), j = w[0], D = w[1];
          return tt(tt({}, N), {}, Ot({}, j, D.scale));
        }, {}) : null;
      }
    }, {
      key: "getXScaleByAxisId",
      value: function(C) {
        var N;
        return (N = this.state.xAxisMap) === null || N === void 0 || (N = N[C]) === null || N === void 0 ? void 0 : N.scale;
      }
    }, {
      key: "getYScaleByAxisId",
      value: function(C) {
        var N;
        return (N = this.state.yAxisMap) === null || N === void 0 || (N = N[C]) === null || N === void 0 ? void 0 : N.scale;
      }
    }, {
      key: "getItemByXY",
      value: function(C) {
        var N = this.state, A = N.formattedGraphicalItems, w = N.activeItem;
        if (A && A.length)
          for (var j = 0, D = A.length; j < D; j++) {
            var z = A[j], K = z.props, I = z.item, $ = I.type.defaultProps !== void 0 ? tt(tt({}, I.type.defaultProps), I.props) : I.props, Z = Lr(I.type);
            if (Z === "Bar") {
              var W = (K.data || []).find(function(J) {
                return A9(C, J);
              });
              if (W)
                return {
                  graphicalItem: z,
                  payload: W
                };
            } else if (Z === "RadialBar") {
              var V = (K.data || []).find(function(J) {
                return UM(C, J);
              });
              if (V)
                return {
                  graphicalItem: z,
                  payload: V
                };
            } else if (jh(z, w) || Nh(z, w) || ec(z, w)) {
              var H = vG({
                graphicalItem: z,
                activeTooltipItem: w,
                itemData: $.data
              }), Q = $.activeIndex === void 0 ? H : $.activeIndex;
              return {
                graphicalItem: tt(tt({}, z), {}, {
                  childIndex: Q
                }),
                payload: ec(z, w) ? $.data[H] : z.props.data[H]
              };
            }
          }
        return null;
      }
    }, {
      key: "render",
      value: function() {
        var C = this;
        if (!Yw(this))
          return null;
        var N = this.props, A = N.children, w = N.className, j = N.width, D = N.height, z = N.style, K = N.compact, I = N.title, $ = N.desc, Z = gj(N, qX), W = Dt(Z, !1);
        if (K)
          return /* @__PURE__ */ B.createElement(JC, {
            state: this.state,
            width: this.props.width,
            height: this.props.height,
            clipPathId: this.clipPathId
          }, /* @__PURE__ */ B.createElement(R0, Tu({}, W, {
            width: j,
            height: D,
            title: I,
            desc: $
          }), this.renderClipPath(), Vw(A, this.renderMap)));
        if (this.props.accessibilityLayer) {
          var V, H;
          W.tabIndex = (V = this.props.tabIndex) !== null && V !== void 0 ? V : 0, W.role = (H = this.props.role) !== null && H !== void 0 ? H : "application", W.onKeyDown = function(J) {
            C.accessibilityManager.keyboardEvent(J);
          }, W.onFocus = function() {
            C.accessibilityManager.focus();
          };
        }
        var Q = this.parseEventsOfWrapper();
        return /* @__PURE__ */ B.createElement(JC, {
          state: this.state,
          width: this.props.width,
          height: this.props.height,
          clipPathId: this.clipPathId
        }, /* @__PURE__ */ B.createElement("div", Tu({
          className: $t("recharts-wrapper", w),
          style: tt({
            position: "relative",
            cursor: "default",
            width: j,
            height: D
          }, z)
        }, Q, {
          ref: function(ut) {
            C.container = ut;
          }
        }), /* @__PURE__ */ B.createElement(R0, Tu({}, W, {
          width: j,
          height: D,
          title: I,
          desc: $,
          style: WX
        }), this.renderClipPath(), Vw(A, this.renderMap)), this.renderLegend(), this.renderTooltip()));
      }
    }]);
  })(ot.Component);
  Ot(x, "displayName", r), Ot(x, "defaultProps", tt({
    layout: "horizontal",
    stackOffset: "none",
    barCategoryGap: "10%",
    barGap: 4,
    margin: {
      top: 5,
      right: 5,
      bottom: 5,
      left: 5
    },
    reverseStackOrder: !1,
    syncMethod: "index"
  }, p)), Ot(x, "getDerivedStateFromProps", function(_, T) {
    var E = _.dataKey, C = _.data, N = _.children, A = _.width, w = _.height, j = _.layout, D = _.stackOffset, z = _.margin, K = T.dataStartIndex, I = T.dataEndIndex;
    if (T.updateId === void 0) {
      var $ = Sj(_);
      return tt(tt(tt({}, $), {}, {
        updateId: 0
      }, S(tt(tt({
        props: _
      }, $), {}, {
        updateId: 0
      }), T)), {}, {
        prevDataKey: E,
        prevData: C,
        prevWidth: A,
        prevHeight: w,
        prevLayout: j,
        prevStackOffset: D,
        prevMargin: z,
        prevChildren: N
      });
    }
    if (E !== T.prevDataKey || C !== T.prevData || A !== T.prevWidth || w !== T.prevHeight || j !== T.prevLayout || D !== T.prevStackOffset || !Eu(z, T.prevMargin)) {
      var Z = Sj(_), W = {
        // (chartX, chartY) are (0,0) in default state, but we want to keep the last mouse position to avoid
        // any flickering
        chartX: T.chartX,
        chartY: T.chartY,
        // The tooltip should stay active when it was active in the previous render. If this is not
        // the case, the tooltip disappears and immediately re-appears, causing a flickering effect
        isTooltipActive: T.isTooltipActive
      }, V = tt(tt({}, _j(T, C, j)), {}, {
        updateId: T.updateId + 1
      }), H = tt(tt(tt({}, Z), W), V);
      return tt(tt(tt({}, H), S(tt({
        props: _
      }, H), T)), {}, {
        prevDataKey: E,
        prevData: C,
        prevWidth: A,
        prevHeight: w,
        prevLayout: j,
        prevStackOffset: D,
        prevMargin: z,
        prevChildren: N
      });
    }
    if (!N0(N, T.prevChildren)) {
      var Q, J, ut, lt, gt = _n(N, Yu), st = gt && (Q = (J = gt.props) === null || J === void 0 ? void 0 : J.startIndex) !== null && Q !== void 0 ? Q : K, _t = gt && (ut = (lt = gt.props) === null || lt === void 0 ? void 0 : lt.endIndex) !== null && ut !== void 0 ? ut : I, P = st !== K || _t !== I, rt = !qt(C), dt = rt && !P ? T.updateId : T.updateId + 1;
      return tt(tt({
        updateId: dt
      }, S(tt(tt({
        props: _
      }, T), {}, {
        updateId: dt,
        dataStartIndex: st,
        dataEndIndex: _t
      }), T)), {}, {
        prevChildren: N,
        dataStartIndex: st,
        dataEndIndex: _t
      });
    }
    return null;
  }), Ot(x, "renderActiveDot", function(_, T, E) {
    var C;
    return /* @__PURE__ */ ot.isValidElement(_) ? C = /* @__PURE__ */ ot.cloneElement(_, T) : Et(_) ? C = _(T) : C = /* @__PURE__ */ B.createElement(V1, T), /* @__PURE__ */ B.createElement(fe, {
      className: "recharts-active-dot",
      key: E
    }, C);
  });
  var O = /* @__PURE__ */ ot.forwardRef(function(T, E) {
    return /* @__PURE__ */ B.createElement(x, Tu({}, T, {
      ref: E
    }));
  });
  return O.displayName = x.displayName, O;
}, cV = oV({
  chartName: "AreaChart",
  GraphicalChild: Ua,
  axisComponents: [{
    axisType: "xAxis",
    AxisComp: Bh
  }, {
    axisType: "yAxis",
    AxisComp: $h
  }],
  formatAxisMap: fk
});
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fV = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), VR = (...t) => t.filter((e, r, a) => !!e && e.trim() !== "" && a.indexOf(e) === r).join(" ").trim();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var sV = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hV = ot.forwardRef(
  ({
    color: t = "currentColor",
    size: e = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: l = "",
    children: o,
    iconNode: f,
    ...s
  }, d) => ot.createElement(
    "svg",
    {
      ref: d,
      ...sV,
      width: e,
      height: e,
      stroke: t,
      strokeWidth: a ? Number(r) * 24 / Number(e) : r,
      className: VR("lucide", l),
      ...s
    },
    [
      ...f.map(([y, m]) => ot.createElement(y, m)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dV = (t, e) => {
  const r = ot.forwardRef(
    ({ className: a, ...l }, o) => ot.createElement(hV, {
      ref: o,
      iconNode: e,
      className: VR(`lucide-${fV(t)}`, a),
      ...l
    })
  );
  return r.displayName = `${t}`, r;
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vV = dV("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]), yV = ({
  data: t,
  emptyMessage: e = "Complete a study session to see your accuracy trend."
}) => !t || t.length === 0 ? /* @__PURE__ */ Ye.jsxs("div", { className: "flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface-white p-8 text-center", children: [
  /* @__PURE__ */ Ye.jsx(vV, { className: "mb-3 h-8 w-8 text-text-secondary", "aria-hidden": "true" }),
  /* @__PURE__ */ Ye.jsx("p", { className: "text-sm font-medium text-text-main", children: "No review data yet" }),
  /* @__PURE__ */ Ye.jsx("p", { className: "mt-1 text-xs text-text-secondary", children: e })
] }) : /* @__PURE__ */ Ye.jsx("div", { className: "h-64 w-full", children: /* @__PURE__ */ Ye.jsx(B6, { width: "100%", height: "100%", children: /* @__PURE__ */ Ye.jsxs(cV, { data: t, margin: { top: 10, right: 16, left: 0, bottom: 0 }, children: [
  /* @__PURE__ */ Ye.jsx("defs", { children: /* @__PURE__ */ Ye.jsxs("linearGradient", { id: "roseAccuracyFill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
    /* @__PURE__ */ Ye.jsx("stop", { offset: "5%", stopColor: "#C9829B", stopOpacity: 0.35 }),
    /* @__PURE__ */ Ye.jsx("stop", { offset: "95%", stopColor: "#C9829B", stopOpacity: 0.02 })
  ] }) }),
  /* @__PURE__ */ Ye.jsx(CR, { strokeDasharray: "3 3", stroke: "#E9DEE5" }),
  /* @__PURE__ */ Ye.jsx(Bh, { dataKey: "date", tick: { fill: "#766D79", fontSize: 12 }, stroke: "#E9DEE5" }),
  /* @__PURE__ */ Ye.jsx($h, { domain: [0, 100], tick: { fill: "#766D79", fontSize: 12 }, stroke: "#E9DEE5", unit: "%" }),
  /* @__PURE__ */ Ye.jsx(
    sr,
    {
      contentStyle: {
        backgroundColor: "#FFFFFF",
        borderColor: "#E9DEE5",
        borderRadius: "0.75rem",
        color: "#39313B"
      }
    }
  ),
  /* @__PURE__ */ Ye.jsx(
    Ua,
    {
      type: "monotone",
      dataKey: "accuracy",
      stroke: "#A95F7C",
      strokeWidth: 2,
      fillOpacity: 1,
      fill: "url(#roseAccuracyFill)"
    }
  )
] }) }) }), KR = {
  AccuracyTrendChart: yV
}, oc = /* @__PURE__ */ new Map();
function pV(t, e, r = {}, a) {
  const l = KR[e];
  if (!l)
    throw new Error(`React component "${e}" is not registered.`);
  let o = oc.get(t);
  o || (o = { root: Wq.createRoot(t), componentName: e }, oc.set(t, o)), o.root.render(B.createElement(l, { ...r, onEvent: a }));
}
function mV(t, e = {}, r) {
  const a = oc.get(t);
  if (!a)
    return;
  const l = KR[a.componentName];
  l && a.root.render(B.createElement(l, { ...e, onEvent: r }));
}
function gV(t) {
  const e = oc.get(t);
  e && (e.root.unmount(), oc.delete(t));
}
export {
  pV as mountReactComponent,
  gV as unmountReactComponent,
  mV as updateReactComponent
};
