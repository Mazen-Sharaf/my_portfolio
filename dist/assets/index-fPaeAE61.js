function Tp(u, r) {
  for (var o = 0; o < r.length; o++) {
    const c = r[o];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const s in c)
        if (s !== "default" && !(s in u)) {
          const d = Object.getOwnPropertyDescriptor(c, s);
          d &&
            Object.defineProperty(
              u,
              s,
              d.get ? d : { enumerable: !0, get: () => c[s] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(u, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) c(s);
  new MutationObserver((s) => {
    for (const d of s)
      if (d.type === "childList")
        for (const m of d.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && c(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(s) {
    const d = {};
    return (
      s.integrity && (d.integrity = s.integrity),
      s.referrerPolicy && (d.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function c(s) {
    if (s.ep) return;
    s.ep = !0;
    const d = o(s);
    fetch(s.href, d);
  }
})();
function Rp(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default")
    ? u.default
    : u;
}
var fs = { exports: {} },
  Oi = {};
var ey;
function Np() {
  if (ey) return Oi;
  ey = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function o(c, s, d) {
    var m = null;
    if (
      (d !== void 0 && (m = "" + d),
      s.key !== void 0 && (m = "" + s.key),
      "key" in s)
    ) {
      d = {};
      for (var y in s) y !== "key" && (d[y] = s[y]);
    } else d = s;
    return (
      (s = d.ref),
      { $$typeof: u, type: c, key: m, ref: s !== void 0 ? s : null, props: d }
    );
  }
  return ((Oi.Fragment = r), (Oi.jsx = o), (Oi.jsxs = o), Oi);
}
var ty;
function xp() {
  return (ty || ((ty = 1), (fs.exports = Np())), fs.exports);
}
var b = xp(),
  ss = { exports: {} },
  pe = {};
var ly;
function zp() {
  if (ly) return pe;
  ly = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    m = Symbol.for("react.context"),
    y = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    T = Symbol.for("react.memo"),
    R = Symbol.for("react.lazy"),
    v = Symbol.for("react.activity"),
    A = Symbol.for("react.view_transition"),
    H = Symbol.iterator;
  function X(_) {
    return _ === null || typeof _ != "object"
      ? null
      : ((_ = (H && _[H]) || _["@@iterator"]),
        typeof _ == "function" ? _ : null);
  }
  var Z = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    L = Object.assign,
    ee = {};
  function J(_, G, k) {
    ((this.props = _),
      (this.context = G),
      (this.refs = ee),
      (this.updater = k || Z));
  }
  ((J.prototype.isReactComponent = {}),
    (J.prototype.setState = function (_, G) {
      if (typeof _ != "object" && typeof _ != "function" && _ != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, _, G, "setState");
    }),
    (J.prototype.forceUpdate = function (_) {
      this.updater.enqueueForceUpdate(this, _, "forceUpdate");
    }));
  function fe() {}
  fe.prototype = J.prototype;
  function Re(_, G, k) {
    ((this.props = _),
      (this.context = G),
      (this.refs = ee),
      (this.updater = k || Z));
  }
  var he = (Re.prototype = new fe());
  ((he.constructor = Re), L(he, J.prototype), (he.isPureReactComponent = !0));
  var Ce = Array.isArray;
  function ie() {}
  var M = { H: null, A: null, T: null, S: null },
    Ne = Object.prototype.hasOwnProperty;
  function Ee(_, G, k) {
    var le = k.ref;
    return {
      $$typeof: u,
      type: _,
      key: G,
      ref: le !== void 0 ? le : null,
      props: k,
    };
  }
  function Je(_, G) {
    return Ee(_.type, G, _.props);
  }
  function be(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === u;
  }
  function ut(_) {
    var G = { "=": "=0", ":": "=2" };
    return (
      "$" +
      _.replace(/[=:]/g, function (k) {
        return G[k];
      })
    );
  }
  var Ve = /\/+/g;
  function Xe(_, G) {
    return typeof _ == "object" && _ !== null && _.key != null
      ? ut("" + _.key)
      : G.toString(36);
  }
  function q(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (
          (typeof _.status == "string"
            ? _.then(ie, ie)
            : ((_.status = "pending"),
              _.then(
                function (G) {
                  _.status === "pending" &&
                    ((_.status = "fulfilled"), (_.value = G));
                },
                function (G) {
                  _.status === "pending" &&
                    ((_.status = "rejected"), (_.reason = G));
                },
              )),
          _.status)
        ) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function $(_, G, k, le, Me) {
    var De = typeof _;
    (De === "undefined" || De === "boolean") && (_ = null);
    var Be = !1;
    if (_ === null) Be = !0;
    else
      switch (De) {
        case "bigint":
        case "string":
        case "number":
          Be = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case u:
            case r:
              Be = !0;
              break;
            case R:
              return ((Be = _._init), $(Be(_._payload), G, k, le, Me));
          }
      }
    if (Be)
      return (
        (Me = Me(_)),
        (Be = le === "" ? "." + Xe(_, 0) : le),
        Ce(Me)
          ? ((k = ""),
            Be != null && (k = Be.replace(Ve, "$&/") + "/"),
            $(Me, G, k, "", function (tt) {
              return tt;
            }))
          : Me != null &&
            (be(Me) &&
              (Me = Je(
                Me,
                k +
                  (Me.key == null || (_ && _.key === Me.key)
                    ? ""
                    : ("" + Me.key).replace(Ve, "$&/") + "/") +
                  Be,
              )),
            G.push(Me)),
        1
      );
    Be = 0;
    var ne = le === "" ? "." : le + ":";
    if (Ce(_))
      for (var ye = 0; ye < _.length; ye++)
        ((le = _[ye]), (De = ne + Xe(le, ye)), (Be += $(le, G, k, De, Me)));
    else if (((ye = X(_)), typeof ye == "function"))
      for (_ = ye.call(_), ye = 0; !(le = _.next()).done; )
        ((le = le.value),
          (De = ne + Xe(le, ye++)),
          (Be += $(le, G, k, De, Me)));
    else if (De === "object") {
      if (typeof _.then == "function") return $(q(_), G, k, le, Me);
      throw (
        (G = String(_)),
        Error(
          "Objects are not valid as a React child (found: " +
            (G === "[object Object]"
              ? "object with keys {" + Object.keys(_).join(", ") + "}"
              : G) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return Be;
  }
  function ue(_, G, k) {
    if (_ == null) return _;
    var le = [],
      Me = 0;
    return (
      $(_, le, "", "", function (De) {
        return G.call(k, De, Me++);
      }),
      le
    );
  }
  function re(_) {
    if (_._status === -1) {
      var G = _._result,
        k = G();
      (k.then(
        function (le) {
          (_._status === 0 || _._status === -1) &&
            ((_._status = 1),
            (_._result = le),
            k.status === void 0 && ((k.status = "fulfilled"), (k.value = le)));
        },
        function (le) {
          (_._status === 0 || _._status === -1) &&
            ((_._status = 2),
            (_._result = le),
            k.status === void 0 && ((k.status = "rejected"), (k.reason = le)));
        },
      ),
        _._status === -1 && ((_._status = 0), (_._result = k)));
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var ve =
    typeof reportError == "function"
      ? reportError
      : function (_) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var G = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof _ == "object" &&
                _ !== null &&
                typeof _.message == "string"
                  ? String(_.message)
                  : String(_),
              error: _,
            });
            if (!window.dispatchEvent(G)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", _);
            return;
          }
          console.error(_);
        };
  function et(_) {
    var G = M.T,
      k = {};
    ((k.types = G !== null ? G.types : null), (M.T = k));
    try {
      var le = _(),
        Me = M.S;
      (Me !== null && Me(k, le),
        typeof le == "object" &&
          le !== null &&
          typeof le.then == "function" &&
          le.then(ie, ve));
    } catch (De) {
      ve(De);
    } finally {
      (G !== null && k.types !== null && (G.types = k.types), (M.T = G));
    }
  }
  function mt(_) {
    var G = M.T;
    if (G !== null) {
      var k = G.types;
      k === null ? (G.types = [_]) : k.indexOf(_) === -1 && k.push(_);
    } else et(mt.bind(null, _));
  }
  var it = {
    map: ue,
    forEach: function (_, G, k) {
      ue(
        _,
        function () {
          G.apply(this, arguments);
        },
        k,
      );
    },
    count: function (_) {
      var G = 0;
      return (
        ue(_, function () {
          G++;
        }),
        G
      );
    },
    toArray: function (_) {
      return (
        ue(_, function (G) {
          return G;
        }) || []
      );
    },
    only: function (_) {
      if (!be(_))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return _;
    },
  };
  return (
    (pe.Activity = v),
    (pe.Children = it),
    (pe.Component = J),
    (pe.Fragment = o),
    (pe.Profiler = s),
    (pe.PureComponent = Re),
    (pe.StrictMode = c),
    (pe.Suspense = g),
    (pe.ViewTransition = A),
    (pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = M),
    (pe.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (_) {
        return M.H.useMemoCache(_);
      },
    }),
    (pe.addTransitionType = mt),
    (pe.cache = function (_) {
      return function () {
        return _.apply(null, arguments);
      };
    }),
    (pe.cacheSignal = function () {
      return null;
    }),
    (pe.cloneElement = function (_, G, k) {
      if (_ == null)
        throw Error(
          "The argument must be a React element, but you passed " + _ + ".",
        );
      var le = L({}, _.props),
        Me = _.key;
      if (G != null)
        for (De in (G.key !== void 0 && (Me = "" + G.key), G))
          !Ne.call(G, De) ||
            De === "key" ||
            De === "__self" ||
            De === "__source" ||
            (De === "ref" && G.ref === void 0) ||
            (le[De] = G[De]);
      var De = arguments.length - 2;
      if (De === 1) le.children = k;
      else if (1 < De) {
        for (var Be = Array(De), ne = 0; ne < De; ne++)
          Be[ne] = arguments[ne + 2];
        le.children = Be;
      }
      return Ee(_.type, Me, le);
    }),
    (pe.createContext = function (_) {
      return (
        (_ = {
          $$typeof: m,
          _currentValue: _,
          _currentValue2: _,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (_.Provider = _),
        (_.Consumer = { $$typeof: d, _context: _ }),
        _
      );
    }),
    (pe.createElement = function (_, G, k) {
      var le,
        Me = {},
        De = null;
      if (G != null)
        for (le in (G.key !== void 0 && (De = "" + G.key), G))
          Ne.call(G, le) &&
            le !== "key" &&
            le !== "__self" &&
            le !== "__source" &&
            (Me[le] = G[le]);
      var Be = arguments.length - 2;
      if (Be === 1) Me.children = k;
      else if (1 < Be) {
        for (var ne = Array(Be), ye = 0; ye < Be; ye++)
          ne[ye] = arguments[ye + 2];
        Me.children = ne;
      }
      if (_ && _.defaultProps)
        for (le in ((Be = _.defaultProps), Be))
          Me[le] === void 0 && (Me[le] = Be[le]);
      return Ee(_, De, Me);
    }),
    (pe.createRef = function () {
      return { current: null };
    }),
    (pe.forwardRef = function (_) {
      return { $$typeof: y, render: _ };
    }),
    (pe.isValidElement = be),
    (pe.lazy = function (_) {
      return { $$typeof: R, _payload: { _status: -1, _result: _ }, _init: re };
    }),
    (pe.memo = function (_, G) {
      return { $$typeof: T, type: _, compare: G === void 0 ? null : G };
    }),
    (pe.startTransition = et),
    (pe.unstable_useCacheRefresh = function () {
      return M.H.useCacheRefresh();
    }),
    (pe.use = function (_) {
      return M.H.use(_);
    }),
    (pe.useActionState = function (_, G, k) {
      return M.H.useActionState(_, G, k);
    }),
    (pe.useCallback = function (_, G) {
      return M.H.useCallback(_, G);
    }),
    (pe.useContext = function (_) {
      return M.H.useContext(_);
    }),
    (pe.useDebugValue = function () {}),
    (pe.useDeferredValue = function (_, G) {
      return M.H.useDeferredValue(_, G);
    }),
    (pe.useEffect = function (_, G) {
      return M.H.useEffect(_, G);
    }),
    (pe.useEffectEvent = function (_) {
      return M.H.useEffectEvent(_);
    }),
    (pe.useId = function () {
      return M.H.useId();
    }),
    (pe.useImperativeHandle = function (_, G, k) {
      return M.H.useImperativeHandle(_, G, k);
    }),
    (pe.useInsertionEffect = function (_, G) {
      return M.H.useInsertionEffect(_, G);
    }),
    (pe.useLayoutEffect = function (_, G) {
      return M.H.useLayoutEffect(_, G);
    }),
    (pe.useMemo = function (_, G) {
      return M.H.useMemo(_, G);
    }),
    (pe.useOptimistic = function (_, G) {
      return M.H.useOptimistic(_, G);
    }),
    (pe.useReducer = function (_, G, k) {
      return M.H.useReducer(_, G, k);
    }),
    (pe.useRef = function (_) {
      return M.H.useRef(_);
    }),
    (pe.useState = function (_) {
      return M.H.useState(_);
    }),
    (pe.useSyncExternalStore = function (_, G, k) {
      return M.H.useSyncExternalStore(_, G, k);
    }),
    (pe.useTransition = function () {
      return M.H.useTransition();
    }),
    (pe.version = "19.3.1"),
    pe
  );
}
var ay;
function Ds() {
  return (ay || ((ay = 1), (ss.exports = zp())), ss.exports);
}
var C = Ds();
const Op = Rp(C),
  Mp = Tp({ __proto__: null, default: Op }, [C]);
var ds = { exports: {} },
  Mi = {},
  hs = { exports: {} },
  ms = {};
var ny;
function Dp() {
  return (
    ny ||
      ((ny = 1),
      (function (u) {
        function r(q, $) {
          var ue = q.length;
          q.push($);
          e: for (; 0 < ue; ) {
            var re = (ue - 1) >>> 1,
              ve = q[re];
            if (0 < s(ve, $)) ((q[re] = $), (q[ue] = ve), (ue = re));
            else break e;
          }
        }
        function o(q) {
          return q.length === 0 ? null : q[0];
        }
        function c(q) {
          if (q.length === 0) return null;
          var $ = q[0],
            ue = q.pop();
          if (ue !== $) {
            q[0] = ue;
            e: for (var re = 0, ve = q.length, et = ve >>> 1; re < et; ) {
              var mt = 2 * (re + 1) - 1,
                it = q[mt],
                _ = mt + 1,
                G = q[_];
              if (0 > s(it, ue))
                _ < ve && 0 > s(G, it)
                  ? ((q[re] = G), (q[_] = ue), (re = _))
                  : ((q[re] = it), (q[mt] = ue), (re = mt));
              else if (_ < ve && 0 > s(G, ue))
                ((q[re] = G), (q[_] = ue), (re = _));
              else break e;
            }
          }
          return $;
        }
        function s(q, $) {
          var ue = q.sortIndex - $.sortIndex;
          return ue !== 0 ? ue : q.id - $.id;
        }
        if (
          ((u.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          u.unstable_now = function () {
            return d.now();
          };
        } else {
          var m = Date,
            y = m.now();
          u.unstable_now = function () {
            return m.now() - y;
          };
        }
        var g = [],
          T = [],
          R = 1,
          v = null,
          A = 3,
          H = !1,
          X = !1,
          Z = !1,
          L = !1,
          ee = typeof setTimeout == "function" ? setTimeout : null,
          J = typeof clearTimeout == "function" ? clearTimeout : null,
          fe = typeof setImmediate < "u" ? setImmediate : null;
        function Re(q) {
          for (var $ = o(T); $ !== null; ) {
            if ($.callback === null) c(T);
            else if ($.startTime <= q)
              (c(T), ($.sortIndex = $.expirationTime), r(g, $));
            else break;
            $ = o(T);
          }
        }
        function he(q) {
          if (((Z = !1), Re(q), !X))
            if (o(g) !== null) ((X = !0), Ce || ((Ce = !0), be()));
            else {
              var $ = o(T);
              $ !== null && Xe(he, $.startTime - q);
            }
        }
        var Ce = !1,
          ie = -1,
          M = 5,
          Ne = -1;
        function Ee() {
          return L ? !0 : !(u.unstable_now() - Ne < M);
        }
        function Je() {
          if (((L = !1), Ce)) {
            var q = u.unstable_now();
            Ne = q;
            var $ = !0;
            try {
              e: {
                ((X = !1), Z && ((Z = !1), J(ie), (ie = -1)), (H = !0));
                var ue = A;
                try {
                  t: {
                    for (
                      Re(q), v = o(g);
                      v !== null && !(v.expirationTime > q && Ee());
                    ) {
                      var re = v.callback;
                      if (typeof re == "function") {
                        ((v.callback = null), (A = v.priorityLevel));
                        var ve = re(v.expirationTime <= q);
                        if (((q = u.unstable_now()), typeof ve == "function")) {
                          ((v.callback = ve), Re(q), ($ = !0));
                          break t;
                        }
                        (v === o(g) && c(g), Re(q));
                      } else c(g);
                      v = o(g);
                    }
                    if (v !== null) $ = !0;
                    else {
                      var et = o(T);
                      (et !== null && Xe(he, et.startTime - q), ($ = !1));
                    }
                  }
                  break e;
                } finally {
                  ((v = null), (A = ue), (H = !1));
                }
                $ = void 0;
              }
            } finally {
              $ ? be() : (Ce = !1);
            }
          }
        }
        var be;
        if (typeof fe == "function")
          be = function () {
            fe(Je);
          };
        else if (typeof MessageChannel < "u") {
          var ut = new MessageChannel(),
            Ve = ut.port2;
          ((ut.port1.onmessage = Je),
            (be = function () {
              Ve.postMessage(null);
            }));
        } else
          be = function () {
            ee(Je, 0);
          };
        function Xe(q, $) {
          ie = ee(function () {
            q(u.unstable_now());
          }, $);
        }
        ((u.unstable_IdlePriority = 5),
          (u.unstable_ImmediatePriority = 1),
          (u.unstable_LowPriority = 4),
          (u.unstable_NormalPriority = 3),
          (u.unstable_Profiling = null),
          (u.unstable_UserBlockingPriority = 2),
          (u.unstable_cancelCallback = function (q) {
            q.callback = null;
          }),
          (u.unstable_forceFrameRate = function (q) {
            0 > q || 125 < q
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (M = 0 < q ? Math.floor(1e3 / q) : 5);
          }),
          (u.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (u.unstable_next = function (q) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var $ = 3;
                break;
              default:
                $ = A;
            }
            var ue = A;
            A = $;
            try {
              return q();
            } finally {
              A = ue;
            }
          }),
          (u.unstable_requestPaint = function () {
            L = !0;
          }),
          (u.unstable_runWithPriority = function (q, $) {
            switch (q) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                q = 3;
            }
            var ue = A;
            A = q;
            try {
              return $();
            } finally {
              A = ue;
            }
          }),
          (u.unstable_scheduleCallback = function (q, $, ue) {
            var re = u.unstable_now();
            switch (
              (typeof ue == "object" && ue !== null
                ? ((ue = ue.delay),
                  (ue = typeof ue == "number" && 0 < ue ? re + ue : re))
                : (ue = re),
              q)
            ) {
              case 1:
                var ve = -1;
                break;
              case 2:
                ve = 250;
                break;
              case 5:
                ve = 1073741823;
                break;
              case 4:
                ve = 1e4;
                break;
              default:
                ve = 5e3;
            }
            return (
              (ve = ue + ve),
              (q = {
                id: R++,
                callback: $,
                priorityLevel: q,
                startTime: ue,
                expirationTime: ve,
                sortIndex: -1,
              }),
              ue > re
                ? ((q.sortIndex = ue),
                  r(T, q),
                  o(g) === null &&
                    q === o(T) &&
                    (Z ? (J(ie), (ie = -1)) : (Z = !0), Xe(he, ue - re)))
                : ((q.sortIndex = ve),
                  r(g, q),
                  X || H || ((X = !0), Ce || ((Ce = !0), be()))),
              q
            );
          }),
          (u.unstable_shouldYield = Ee),
          (u.unstable_wrapCallback = function (q) {
            var $ = A;
            return function () {
              var ue = A;
              A = $;
              try {
                return q.apply(this, arguments);
              } finally {
                A = ue;
              }
            };
          }));
      })(ms)),
    ms
  );
}
var uy;
function Cp() {
  return (uy || ((uy = 1), (hs.exports = Dp())), hs.exports);
}
var vs = { exports: {} },
  Yt = {};
var iy;
function Ap() {
  if (iy) return Yt;
  iy = 1;
  var u = Ds();
  function r(R) {
    var v = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        v += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return (
      "Minified React error #" +
      R +
      "; visit " +
      v +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o() {}
  var c = {
      d: {
        f: o,
        r: function () {
          throw Error(r(522));
        },
        D: o,
        C: o,
        L: o,
        m: o,
        X: o,
        S: o,
        M: o,
      },
      p: 0,
      findDOMNode: null,
    },
    s = Symbol.for("react.portal"),
    d = Symbol.for("react.recoverable"),
    m = Symbol.for("react.optimistic_key");
  function y(R, v, A) {
    var H =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: H == null ? null : H === m ? m : "" + H,
      children: R,
      containerInfo: v,
      implementation: A,
    };
  }
  var g = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function T(R, v) {
    if (R === "font") return "";
    if (typeof v == "string") return v === "use-credentials" ? v : "";
  }
  return (
    (Yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c),
    (Yt.browser = function (R) {
      return { $$typeof: d, _reason: R };
    }),
    (Yt.createPortal = function (R, v) {
      var A =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!v || (v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11))
        throw Error(r(299));
      return y(R, v, null, A);
    }),
    (Yt.flushSync = function (R) {
      var v = g.T,
        A = c.p;
      try {
        if (((g.T = null), (c.p = 2), R)) return R();
      } finally {
        ((g.T = v), (c.p = A), c.d.f());
      }
    }),
    (Yt.preconnect = function (R, v) {
      typeof R == "string" &&
        (v
          ? ((v = v.crossOrigin),
            (v =
              typeof v == "string"
                ? v === "use-credentials"
                  ? v
                  : ""
                : void 0))
          : (v = null),
        c.d.C(R, v));
    }),
    (Yt.prefetchDNS = function (R) {
      typeof R == "string" && c.d.D(R);
    }),
    (Yt.preinit = function (R, v) {
      if (typeof R == "string" && v && typeof v.as == "string") {
        var A = v.as,
          H = T(A, v.crossOrigin),
          X = typeof v.integrity == "string" ? v.integrity : void 0,
          Z = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
        A === "style"
          ? c.d.S(R, typeof v.precedence == "string" ? v.precedence : void 0, {
              crossOrigin: H,
              integrity: X,
              fetchPriority: Z,
            })
          : A === "script" &&
            c.d.X(R, {
              crossOrigin: H,
              integrity: X,
              fetchPriority: Z,
              nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            });
      }
    }),
    (Yt.preinitModule = function (R, v) {
      if (typeof R == "string")
        if (typeof v == "object" && v !== null) {
          if (v.as == null || v.as === "script") {
            var A = T(v.as, v.crossOrigin);
            c.d.M(R, {
              crossOrigin: A,
              integrity: typeof v.integrity == "string" ? v.integrity : void 0,
              nonce: typeof v.nonce == "string" ? v.nonce : void 0,
              fetchPriority:
                typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
            });
          }
        } else v == null && c.d.M(R);
    }),
    (Yt.preload = function (R, v) {
      if (
        typeof R == "string" &&
        typeof v == "object" &&
        v !== null &&
        typeof v.as == "string"
      ) {
        var A = v.as,
          H = T(A, v.crossOrigin);
        c.d.L(R, A, {
          crossOrigin: H,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          type: typeof v.type == "string" ? v.type : void 0,
          fetchPriority:
            typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
          referrerPolicy:
            typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
          imageSrcSet:
            typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
          imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
          media: typeof v.media == "string" ? v.media : void 0,
        });
      }
    }),
    (Yt.preloadModule = function (R, v) {
      if (typeof R == "string")
        if (v) {
          var A = T(v.as, v.crossOrigin);
          c.d.m(R, {
            as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
            crossOrigin: A,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority:
              typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
          });
        } else c.d.m(R);
    }),
    (Yt.requestFormReset = function (R) {
      c.d.r(R);
    }),
    (Yt.unstable_batchedUpdates = function (R, v) {
      return R(v);
    }),
    (Yt.useFormState = function (R, v, A) {
      return g.H.useFormState(R, v, A);
    }),
    (Yt.useFormStatus = function () {
      return g.H.useHostTransitionStatus();
    }),
    (Yt.version = "19.3.1"),
    Yt
  );
}
var ry;
function jp() {
  if (ry) return vs.exports;
  ry = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (vs.exports = Ap()), vs.exports);
}
var cy;
function wp() {
  if (cy) return Mi;
  cy = 1;
  var u = Cp(),
    r = Ds(),
    o = jp();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function d(e) {
    for (var t = e, l = t; l && !l.alternate; )
      ((t = l), (t.flags & 4098) !== 0 && (e = t.return), (l = t.return));
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (d(e) !== e) throw Error(c(188));
  }
  function T(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = d(e)), t === null)) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return (g(n), e);
          if (i === a) return (g(n), t);
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== a.return) ((l = n), (a = i));
      else {
        for (var f = !1, h = n.child; h; ) {
          if (h === l) {
            ((f = !0), (l = n), (a = i));
            break;
          }
          if (h === a) {
            ((f = !0), (a = n), (l = i));
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = i.child; h; ) {
            if (h === l) {
              ((f = !0), (l = i), (a = n));
              break;
            }
            if (h === a) {
              ((f = !0), (a = i), (l = n));
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(c(189));
        }
      }
      if (l.alternate !== a) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? e : t;
  }
  function R(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = R(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          v(e.child, t, l, a, n, i))
      )
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function A(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function H(e) {
    var t = !1;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27));
    )
      e = e.return;
    return t;
  }
  function X(e) {
    var t = [null, null],
      l = A(e);
    return (l === null || Z(t, e, l.child, { foundSelf: !1 }), t);
  }
  function Z(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return ((e[1] = l), !0);
        e[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        Z(e, t, l.child, a)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function L(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var ee = null,
    J = null;
  function fe(e, t, l) {
    return e === l ? !0 : e === t ? ((ee = e), !0) : !1;
  }
  function Re(e, t, l) {
    return e === l
      ? ((J = e), !1)
      : e === t
        ? (J !== null && (ee = e), !0)
        : !1;
  }
  function he(e) {
    if (e === null) return null;
    do e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ce(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) ((e = l(e)), a--);
    for (; 0 < n - a; ) ((t = l(t)), n--);
    for (; a--; ) {
      if (e === t || (t !== null && e === t.alternate)) return e;
      ((e = l(e)), (t = l(t)));
    }
    return null;
  }
  var ie = Object.assign,
    M = Symbol.for("react.element"),
    Ne = Symbol.for("react.transitional.element"),
    Ee = Symbol.for("react.portal"),
    Je = Symbol.for("react.fragment"),
    be = Symbol.for("react.strict_mode"),
    ut = Symbol.for("react.profiler"),
    Ve = Symbol.for("react.consumer"),
    Xe = Symbol.for("react.context"),
    q = Symbol.for("react.forward_ref"),
    $ = Symbol.for("react.suspense"),
    ue = Symbol.for("react.suspense_list"),
    re = Symbol.for("react.memo"),
    ve = Symbol.for("react.lazy"),
    et = Symbol.for("react.activity"),
    mt = Symbol.for("react.legacy_hidden"),
    it = Symbol.for("react.memo_cache_sentinel"),
    _ = Symbol.for("react.view_transition"),
    G = Symbol.for("react.recoverable"),
    k = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (k && e[k]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Me = Symbol.for("react.client.reference");
  function De(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Me ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Je:
        return "Fragment";
      case ut:
        return "Profiler";
      case be:
        return "StrictMode";
      case $:
        return "Suspense";
      case ue:
        return "SuspenseList";
      case et:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Ee:
          return "Portal";
        case Xe:
          return e.displayName || "Context";
        case Ve:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case re:
          return (
            (t = e.displayName || null),
            t !== null ? t : De(e.type) || "Memo"
          );
        case ve:
          ((t = e._payload), (e = e._init));
          try {
            return De(e(t));
          } catch {}
      }
    return null;
  }
  var Be = Array.isArray,
    ne = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ye = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    tt = { pending: !1, data: null, method: null, action: null },
    Yl = [],
    oa = -1;
  function hl(e) {
    return { current: e };
  }
  function nt(e) {
    0 > oa || ((e.current = Yl[oa]), (Yl[oa] = null), oa--);
  }
  function We(e, t) {
    (oa++, (Yl[oa] = e.current), (e.current = t));
  }
  var ml = hl(null),
    Ra = hl(null),
    ql = hl(null),
    Un = hl(null);
  function Hn(e, t) {
    switch ((We(ql, t), We(Ra, e), We(ml, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ov(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = ov(t)), (e = fv(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (nt(ml), We(ml, e));
  }
  function Na() {
    (nt(ml), nt(Ra), nt(ql));
  }
  function Ml(e) {
    var t = e.memoizedState;
    (t !== null && ((xu._currentValue = t.memoizedState), We(Un, e)),
      (t = ml.current));
    var l = fv(t, e.type);
    t !== l && (We(Ra, e), We(ml, l));
  }
  function Gl(e) {
    (Ra.current === e && (nt(ml), nt(Ra)),
      Un.current === e && (nt(Un), (xu._currentValue = tt)));
  }
  var Ln, Bn;
  function Tt(e) {
    if (Ln === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((Ln = (t && t[1]) || ""),
          (Bn =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Ln +
      e +
      Bn
    );
  }
  var ll = !1;
  function Uu(e, t) {
    if (!e || ll) return "";
    ll = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var Y = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(Y.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(Y, []);
                } catch (K) {
                  var x = K;
                }
                Reflect.construct(e, [], Y);
              } else {
                try {
                  Y.call();
                } catch (K) {
                  x = K;
                }
                Y = !1;
                try {
                  var j = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  (Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (Y = !0),
                    new e());
                } finally {
                  Y &&
                    (j !== void 0
                      ? Object.defineProperty(e.prototype, "props", j)
                      : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                x = K;
              }
              (Y = e()) &&
                typeof Y.catch == "function" &&
                Y.catch(function () {});
            }
          } catch (K) {
            if (K && x && typeof K.stack == "string") return [K.stack, x.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = a.DetermineComponentFrameRoot(),
        f = i[0],
        h = i[1];
      if (f && h) {
        var p = f.split(`
`),
          O = h.split(`
`);
        for (
          n = a = 0;
          a < p.length && !p[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < O.length && !O[n].includes("DetermineComponentFrameRoot"); )
          n++;
        if (a === p.length || n === O.length)
          for (
            a = p.length - 1, n = O.length - 1;
            1 <= a && 0 <= n && p[a] !== O[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (p[a] !== O[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || p[a] !== O[n])) {
                  var U =
                    `
` + p[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      U.includes("<anonymous>") &&
                      (U = U.replace("<anonymous>", e.displayName)),
                    U
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((ll = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Tt(l) : "";
  }
  function wc(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Tt(e.type);
      case 16:
        return Tt("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Tt("Suspense Fallback")
          : Tt("Suspense");
      case 19:
        return Tt("SuspenseList");
      case 0:
      case 15:
        return Uu(e.type, !1);
      case 11:
        return Uu(e.type.render, !1);
      case 1:
        return Uu(e.type, !0);
      case 31:
        return Tt("Activity");
      case 30:
        return Tt("ViewTransition");
      default:
        return "";
    }
  }
  function Yn(e) {
    try {
      var t = "",
        l = null;
      do ((t += wc(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Hu = Object.prototype.hasOwnProperty,
    al = u.unstable_scheduleCallback,
    qn = u.unstable_cancelCallback,
    Ki = u.unstable_shouldYield,
    Ji = u.unstable_requestPaint,
    Qt = u.unstable_now,
    $i = u.unstable_getCurrentPriorityLevel,
    rn = u.unstable_ImmediatePriority,
    Lu = u.unstable_UserBlockingPriority,
    xa = u.unstable_NormalPriority,
    Uc = u.unstable_LowPriority,
    Bu = u.unstable_IdlePriority,
    Hc = u.log,
    ki = u.unstable_setDisableYieldValue,
    Vl = null,
    Rt = null;
  function Dl(e) {
    if (
      (typeof Hc == "function" && ki(e),
      Rt && typeof Rt.setStrictMode == "function")
    )
      try {
        Rt.setStrictMode(Vl, e);
      } catch {}
  }
  var Zt = Math.clz32 ? Math.clz32 : N,
    Lc = Math.log,
    S = Math.LN2;
  function N(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Lc(e) / S) | 0)) | 0);
  }
  var w = 256,
    V = 262144,
    Q = 4194304;
  function P(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function F(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      i = e.suspendedLanes,
      f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return (
      h !== 0
        ? ((a = h & ~i),
          a !== 0
            ? (n = P(a))
            : ((f &= h),
              f !== 0
                ? (n = P(f))
                : l || ((l = h & ~e), l !== 0 && (n = P(l)))))
        : ((h = a & ~i),
          h !== 0
            ? (n = P(h))
            : f !== 0
              ? (n = P(f))
              : l || ((l = a & ~e), l !== 0 && (n = P(l)))),
      n === 0
        ? 0
        : t !== 0 &&
            t !== n &&
            (t & i) === 0 &&
            ((i = n & -n),
            (l = t & -t),
            i >= l || (i === 32 && (l & 4194048) !== 0))
          ? t
          : n
    );
  }
  function ae(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function I(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - Zt(l),
          n = 1 << a;
        ((t |= e[a]), (l &= ~n));
      }
    return t;
  }
  function de(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function ce() {
    var e = Q;
    return ((Q <<= 1), (Q & 62914560) === 0 && (Q = 4194304), e);
  }
  function ge(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function se(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Ye(e, t, l, a, n, i) {
    var f = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var h = e.entanglements,
      p = e.expirationTimes,
      O = e.hiddenUpdates;
    for (l = f & ~l; 0 < l; ) {
      var U = 31 - Zt(l),
        Y = 1 << U;
      ((h[U] = 0), (p[U] = -1));
      var x = O[U];
      if (x !== null)
        for (O[U] = null, U = 0; U < x.length; U++) {
          var j = x[U];
          j !== null && (j.lane &= -536870913);
        }
      l &= ~Y;
    }
    (a !== 0 && Ze(e, a, 0),
      i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(f & ~t)));
  }
  function Ze(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - Zt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function st(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l; ) {
      var a = 31 - Zt(l),
        n = 1 << a;
      ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
    }
  }
  function qe(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : He(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function He(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Nt(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function At() {
    var e = ye.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Jv(e.type));
  }
  function za(e, t) {
    var l = ye.p;
    try {
      return ((ye.p = e), t());
    } finally {
      ye.p = l;
    }
  }
  var xt = Math.random().toString(36).slice(2),
    rt = "__reactFiber$" + xt,
    ot = "__reactProps$" + xt,
    jt = "__reactContainer$" + xt,
    Gn = "__reactEvents$" + xt,
    Xl = "__reactListeners$" + xt,
    Vn = "__reactHandles$" + xt,
    cn = "__reactResources$" + xt,
    Ql = "__reactMarker$" + xt,
    ze = "__reactLoad$" + xt;
  function Et(e) {
    (delete e[rt], delete e[ot], delete e[Xl], delete e[Vn]);
  }
  function zt(e) {
    var t;
    if ((t = e[rt])) return t;
    for (var l = e.parentNode; l; ) {
      if ((t = l[jt] || l[rt])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = zv(e); e !== null; ) {
            if ((l = e[rt])) return l;
            e = zv(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function Gt(e) {
    if ((e = e[rt] || e[jt])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Oa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Zl(e) {
    var t = e[cn];
    return (
      t ||
        (t = e[cn] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Se(e) {
    e[Ql] = !0;
  }
  function Kl(e) {
    e[ze] = void 0;
  }
  var Yu = new Set(),
    Fi = {};
  function on(e, t) {
    (Xn(e, t), Xn(e + "Capture", t));
  }
  function Xn(e, t) {
    for (Fi[e] = t, e = 0; e < t.length; e++) Yu.add(t[e]);
  }
  var G0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Js = {},
    $s = {};
  function V0(e) {
    return Hu.call($s, e)
      ? !0
      : Hu.call(Js, e)
        ? !1
        : G0.test(e)
          ? ($s[e] = !0)
          : ((Js[e] = !0), !1);
  }
  var Ge = !1;
  function ks() {
    var e = Ge;
    return ((Ge = !1), e);
  }
  function Wi(e, t, l) {
    if (V0(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Ii(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function fa(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function nl(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Fs(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function X0(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        i = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (f) {
            ((l = "" + f), i.call(this, f));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (f) {
            l = "" + f;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Bc(e) {
    if (!e._valueTracker) {
      var t = Fs(e) ? "checked" : "value";
      e._valueTracker = X0(e, t, "" + e[t]);
    }
  }
  function Ws(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      a = "";
    return (
      e && (a = Fs(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  var Q0 = /[\n"\\]/g;
  function vl(e) {
    return e.replace(Q0, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Yc(e, t, l, a, n, i, f, h) {
    ((e.name = ""),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (e.type = f)
        : e.removeAttribute("type"),
      t != null
        ? f === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + nl(t))
          : e.value !== "" + nl(t) && (e.value = "" + nl(t))
        : (f !== "submit" && f !== "reset") || e.removeAttribute("value"),
      t != null
        ? f === "number" && e.value == t
          ? qc(e, nl(e.value))
          : qc(e, nl(t))
        : l != null
          ? qc(e, nl(l))
          : a != null && e.removeAttribute("value"),
      n == null && i != null && (e.defaultChecked = !!i),
      n != null &&
        (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (e.name = "" + nl(h))
        : e.removeAttribute("name"));
  }
  function Is(e, t, l, a, n, i, f, h) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || l != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        Bc(e);
        return;
      }
      ((l = l != null ? "" + nl(l) : ""),
        (t = t != null ? "" + nl(t) : l),
        h || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = h ? e.checked : !!a),
      (e.defaultChecked = !!a),
      f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (e.name = f),
      Bc(e));
  }
  function qc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Qn(e, t, l, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        ((n = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== n && (e[l].selected = n),
          n && a && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + nl(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ps(e, t, l) {
    if (
      t != null &&
      ((t = "" + nl(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + nl(l) : "";
  }
  function ed(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(c(92));
        if (Be(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = nl(t)),
      (e.defaultValue = l),
      (a = e.textContent),
      a === l && a !== "" && a !== null && (e.value = a),
      Bc(e));
  }
  function Zn(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Z0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function td(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || Z0.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function ld(e, t, l) {
    if (t != null && typeof t != "object") throw Error(c(62));
    if (((e = e.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""),
          (Ge = !0));
      for (var n in t)
        ((a = t[n]),
          t.hasOwnProperty(n) && l[n] !== a && (td(e, n, a), (Ge = !0)));
    } else for (var i in t) t.hasOwnProperty(i) && td(e, i, t[i]);
  }
  function Gc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var K0 = new Map([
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
      ["xHeight", "x-height"],
    ]),
    J0 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pi(e) {
    return J0.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Jl() {}
  var Vc = null;
  function Xc(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Kn = null,
    Jn = null;
  function ad(e) {
    var t = Gt(e);
    if (t && (e = t.stateNode)) {
      var l = e[ot] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Yc(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + vl("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[ot] || null;
                if (!n) throw Error(c(90));
                Yc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((a = l[t]), a.form === e.form && Ws(a));
          }
          break e;
        case "textarea":
          Ps(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && Qn(e, !!l.multiple, t, !1));
      }
    }
  }
  var Qc = !1;
  function nd(e, t, l) {
    if (Qc) return e(t, l);
    Qc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((Qc = !1),
        (Kn !== null || Jn !== null) &&
          (Pr(), Kn && ((t = Kn), (e = Jn), (Jn = Kn = null), ad(t), e)))
      )
        for (t = 0; t < e.length; t++) ad(e[t]);
    }
  }
  function qu(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[ot] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(c(231, t, typeof l));
    return l;
  }
  var sa = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Zc = !1;
  if (sa)
    try {
      var Gu = {};
      (Object.defineProperty(Gu, "passive", {
        get: function () {
          Zc = !0;
        },
      }),
        window.addEventListener("test", Gu, Gu),
        window.removeEventListener("test", Gu, Gu));
    } catch {
      Zc = !1;
    }
  var Ma = null,
    Kc = null,
    er = null;
  function ud() {
    if (er) return er;
    var e,
      t = Kc,
      l = t.length,
      a,
      n = "value" in Ma ? Ma.value : Ma.textContent,
      i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++);
    var f = l - e;
    for (a = 1; a <= f && t[l - a] === n[i - a]; a++);
    return (er = n.slice(e, 1 < a ? 1 - a : void 0));
  }
  function tr(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function lr() {
    return !0;
  }
  function id() {
    return !1;
  }
  function Kt(e) {
    function t(l, a, n, i, f) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = i),
        (this.target = f),
        (this.currentTarget = null));
      for (var h in e)
        e.hasOwnProperty(h) && ((l = e[h]), (this[h] = l ? l(i) : i[h]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? lr
          : id),
        (this.isPropagationStopped = id),
        this
      );
    }
    return (
      ie(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = lr));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = lr));
        },
        persist: function () {},
        isPersistent: lr,
      }),
      t
    );
  }
  var Da = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ar = Kt(Da),
    Vu = ie({}, Da, { view: 0, detail: 0 }),
    $0 = Kt(Vu),
    Jc,
    $c,
    Xu,
    nr = ie({}, Vu, {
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
      getModifierState: Fc,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Xu &&
              (Xu && e.type === "mousemove"
                ? ((Jc = e.screenX - Xu.screenX), ($c = e.screenY - Xu.screenY))
                : ($c = Jc = 0),
              (Xu = e)),
            Jc);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : $c;
      },
    }),
    rd = Kt(nr),
    k0 = ie({}, nr, { dataTransfer: 0 }),
    F0 = Kt(k0),
    W0 = ie({}, Vu, { relatedTarget: 0 }),
    kc = Kt(W0),
    I0 = ie({}, Da, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    P0 = Kt(I0),
    eg = ie({}, Da, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    tg = Kt(eg),
    lg = ie({}, Da, { data: 0 }),
    cd = Kt(lg),
    ag = {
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
      MozPrintableKey: "Unidentified",
    },
    ng = {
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
      224: "Meta",
    },
    ug = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function ig(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = ug[e])
        ? !!t[e]
        : !1;
  }
  function Fc() {
    return ig;
  }
  var rg = ie({}, Vu, {
      key: function (e) {
        if (e.key) {
          var t = ag[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = tr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? ng[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Fc,
      charCode: function (e) {
        return e.type === "keypress" ? tr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? tr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    cg = Kt(rg),
    og = ie({}, nr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    od = Kt(og),
    fg = ie({}, Da, { submitter: 0 }),
    sg = Kt(fg),
    dg = ie({}, Vu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Fc,
    }),
    hg = Kt(dg),
    mg = ie({}, Da, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    vg = Kt(mg),
    yg = ie({}, nr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    gg = Kt(yg),
    pg = ie({}, Da, { newState: 0, oldState: 0, source: 0 }),
    bg = Kt(pg),
    Sg = [9, 13, 27, 32],
    Wc = sa && "CompositionEvent" in window,
    Qu = null;
  sa && "documentMode" in document && (Qu = document.documentMode);
  var Eg = sa && "TextEvent" in window && !Qu,
    fd = sa && (!Wc || (Qu && 8 < Qu && 11 >= Qu)),
    sd = " ",
    dd = !1;
  function hd(e, t) {
    switch (e) {
      case "keyup":
        return Sg.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function md(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var $n = !1;
  function _g(e, t) {
    switch (e) {
      case "compositionend":
        return md(t);
      case "keypress":
        return t.which !== 32 ? null : ((dd = !0), sd);
      case "textInput":
        return ((e = t.data), e === sd && dd ? null : e);
      default:
        return null;
    }
  }
  function Tg(e, t) {
    if ($n)
      return e === "compositionend" || (!Wc && hd(e, t))
        ? ((e = ud()), (er = Kc = Ma = null), ($n = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return fd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rg = {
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
    week: !0,
  };
  function vd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Rg[e.type] : t === "textarea";
  }
  function yd(e, t, l, a) {
    (Kn ? (Jn ? Jn.push(a) : (Jn = [a])) : (Kn = a),
      (t = uc(t, "onChange")),
      0 < t.length &&
        ((l = new ar("onChange", "change", null, l, a)),
        e.push({ event: l, listeners: t })));
  }
  var Zu = null,
    Ku = null;
  function Ng(e) {
    av(e, 0);
  }
  function ur(e) {
    var t = Oa(e);
    if (Ws(t)) return e;
  }
  function gd(e, t) {
    if (e === "change") return t;
  }
  var pd = !1;
  if (sa) {
    var Ic;
    if (sa) {
      var Pc = "oninput" in document;
      if (!Pc) {
        var bd = document.createElement("div");
        (bd.setAttribute("oninput", "return;"),
          (Pc = typeof bd.oninput == "function"));
      }
      Ic = Pc;
    } else Ic = !1;
    pd = Ic && (!document.documentMode || 9 < document.documentMode);
  }
  function Sd() {
    Zu && (Zu.detachEvent("onpropertychange", Ed), (Ku = Zu = null));
  }
  function Ed(e) {
    if (e.propertyName === "value" && ur(Ku)) {
      var t = [];
      (yd(t, Ku, e, Xc(e)), nd(Ng, t));
    }
  }
  function xg(e, t, l) {
    e === "focusin"
      ? (Sd(), (Zu = t), (Ku = l), Zu.attachEvent("onpropertychange", Ed))
      : e === "focusout" && Sd();
  }
  function zg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ur(Ku);
  }
  function Og(e, t) {
    if (e === "click") return ur(t);
  }
  function Mg(e, t) {
    if (e === "input" || e === "change") return ur(t);
  }
  function Dg(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ul = typeof Object.is == "function" ? Object.is : Dg;
  function Ju(e, t) {
    if (ul(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Hu.call(t, n) || !ul(e[n], t[n])) return !1;
    }
    return !0;
  }
  function eo(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _d(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Td(e, t) {
    var l = _d(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (((a = e + l.textContent.length), e <= t && a >= t))
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = _d(l);
    }
  }
  function Rd(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Rd(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Nd(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = eo(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = eo(e.document);
    }
    return t;
  }
  function to(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Cg = sa && "documentMode" in document && 11 >= document.documentMode,
    kn = null,
    lo = null,
    $u = null,
    ao = !1;
  function xd(e, t, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ao ||
      kn == null ||
      kn !== eo(a) ||
      ((a = kn),
      "selectionStart" in a && to(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      ($u && Ju($u, a)) ||
        (($u = a),
        (a = uc(lo, "onSelect")),
        0 < a.length &&
          ((t = new ar("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: a }),
          (t.target = kn))));
  }
  function fn(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var Fn = {
      animationend: fn("Animation", "AnimationEnd"),
      animationiteration: fn("Animation", "AnimationIteration"),
      animationstart: fn("Animation", "AnimationStart"),
      transitionrun: fn("Transition", "TransitionRun"),
      transitionstart: fn("Transition", "TransitionStart"),
      transitioncancel: fn("Transition", "TransitionCancel"),
      transitionend: fn("Transition", "TransitionEnd"),
    },
    no = {},
    zd = {};
  sa &&
    ((zd = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Fn.animationend.animation,
      delete Fn.animationiteration.animation,
      delete Fn.animationstart.animation),
    "TransitionEvent" in window || delete Fn.transitionend.transition);
  function sn(e) {
    if (no[e]) return no[e];
    if (!Fn[e]) return e;
    var t = Fn[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in zd) return (no[e] = t[l]);
    return e;
  }
  var Od = sn("animationend"),
    Md = sn("animationiteration"),
    Dd = sn("animationstart"),
    Ag = sn("transitionrun"),
    jg = sn("transitionstart"),
    wg = sn("transitioncancel"),
    Cd = sn("transitionend"),
    Ad = new Map(),
    uo =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  uo.push("scrollEnd");
  function Cl(e, t) {
    (Ad.set(e, t), on(t, [e]));
  }
  var Ug = 0;
  function da(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Ul.identifierPrefix;
    var l = Ug++;
    return ((e = "_" + e + "t_" + l.toString(32) + "_"), (t.autoName = e));
  }
  function jd(e) {
    if (e == null || typeof e == "string") return e;
    var t = null,
      l = yu;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function ha(e, t) {
    return (
      (e = jd(e)),
      (t = jd(t)),
      t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
    );
  }
  var ir =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    yl = [],
    Wn = 0,
    io = 0;
  function rr() {
    for (var e = Wn, t = (io = Wn = 0); t < e; ) {
      var l = yl[t];
      yl[t++] = null;
      var a = yl[t];
      yl[t++] = null;
      var n = yl[t];
      yl[t++] = null;
      var i = yl[t];
      if (((yl[t++] = null), a !== null && n !== null)) {
        var f = a.pending;
        (f === null ? (n.next = n) : ((n.next = f.next), (f.next = n)),
          (a.pending = n));
      }
      i !== 0 && wd(l, n, i);
    }
  }
  function cr(e, t, l, a) {
    ((yl[Wn++] = e),
      (yl[Wn++] = t),
      (yl[Wn++] = l),
      (yl[Wn++] = a),
      (io |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function ro(e, t, l, a) {
    return (cr(e, t, l, a), or(e));
  }
  function dn(e, t) {
    return (cr(e, null, null, t), or(e));
  }
  function wd(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      ((i.childLanes |= l),
        (a = i.alternate),
        a !== null && (a.childLanes |= l),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        n &&
          t !== null &&
          ((n = 31 - Zt(l)),
          (e = i.hiddenUpdates),
          (a = e[n]),
          a === null ? (e[n] = [t]) : a.push(t),
          (t.lane = l | 536870912)),
        i)
      : null;
  }
  function or(e) {
    if (50 < yi) throw ((yi = 0), (Ir = null), Error(c(185)));
    for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var In = {};
  function Hg(e, t, l, a) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ft(e, t, l, a) {
    return new Hg(e, t, l, a);
  }
  function co(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function ma(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = Ft(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 1206910976),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function Ud(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function fr(e, t, l, a, n, i) {
    var f = 0;
    if (((a = e), typeof a == "function")) co(a) && (f = 1);
    else if (typeof a == "string")
      f = fp(e, l, ml.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (a) {
        case et:
          return (
            (e = Ft(31, l, t, n)),
            (e.elementType = et),
            (e.lanes = i),
            e
          );
        case Je:
          return hn(l.children, n, i, t);
        case be:
          ((f = 8), (n |= 24));
          break;
        case ut:
          return (
            (e = Ft(12, l, t, n | 2)),
            (e.elementType = ut),
            (e.lanes = i),
            e
          );
        case $:
          return ((e = Ft(13, l, t, n)), (e.elementType = $), (e.lanes = i), e);
        case ue:
          return (
            (e = Ft(19, l, t, n)),
            (e.elementType = ue),
            (e.lanes = i),
            e
          );
        case mt:
        case _:
          return (
            (e = n | 32),
            (e = Ft(30, l, t, e)),
            (e.elementType = _),
            (e.lanes = i),
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            e
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Xe:
                f = 10;
                break e;
              case Ve:
                f = 9;
                break e;
              case q:
                f = 11;
                break e;
              case re:
                f = 14;
                break e;
              case ve:
                ((f = 16), (a = null));
                break e;
            }
          ((f = 29),
            (l = Error(c(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = Ft(f, l, t, n)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = i),
      t
    );
  }
  function hn(e, t, l, a) {
    return ((e = Ft(7, e, a, t)), (e.lanes = l), e);
  }
  function oo(e, t, l) {
    return ((e = Ft(6, e, null, t)), (e.lanes = l), e);
  }
  function Hd(e) {
    var t = Ft(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function fo(e, t, l) {
    return (
      (t = Ft(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Ld = new WeakMap();
  function gl(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Ld.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: Yn(t) }), Ld.set(e, t), t);
    }
    return { value: e, source: t, stack: Yn(t) };
  }
  var Pn = [],
    eu = 0,
    sr = null,
    ku = 0,
    pl = [],
    bl = 0,
    Ca = null,
    $l = 1,
    kl = "";
  function va(e, t) {
    ((Pn[eu++] = ku), (Pn[eu++] = sr), (sr = e), (ku = t));
  }
  function Bd(e, t, l) {
    ((pl[bl++] = $l), (pl[bl++] = kl), (pl[bl++] = Ca), (Ca = e));
    var a = $l;
    e = kl;
    var n = 32 - Zt(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var i = 32 - Zt(t) + n;
    if (30 < i) {
      var f = n - (n % 5);
      ((i = (a & ((1 << f) - 1)).toString(32)),
        (a >>= f),
        (n -= f),
        ($l = (1 << (32 - Zt(t) + n)) | (l << n) | a),
        (kl = i + e));
    } else (($l = (1 << i) | (l << n) | a), (kl = e));
  }
  function dr(e) {
    e.return !== null && (va(e, 1), Bd(e, 1, 0));
  }
  function so(e) {
    for (; e === sr; )
      ((sr = Pn[--eu]), (Pn[eu] = null), (ku = Pn[--eu]), (Pn[eu] = null));
    for (; e === Ca; )
      ((Ca = pl[--bl]),
        (pl[bl] = null),
        (kl = pl[--bl]),
        (pl[bl] = null),
        ($l = pl[--bl]),
        (pl[bl] = null));
  }
  function Yd(e, t) {
    ((pl[bl++] = $l),
      (pl[bl++] = kl),
      (pl[bl++] = Ca),
      ($l = t.id),
      (kl = t.overflow),
      (Ca = e));
  }
  var Ot = null,
    lt = null,
    Oe = !1,
    Aa = null,
    Sl = !1,
    ho = Error(c(519));
  function ja(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Fu(gl(t, e)), ho);
  }
  function qd(e) {
    var t = e.stateNode,
      l = e.type,
      a = e.memoizedProps;
    switch (((t[rt] = e), (t[ot] = a), l)) {
      case "dialog":
        (je("cancel", t), je("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < pi.length; l++) je(pi[l], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (je("error", t), je("load", t));
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        (je("invalid", t),
          Is(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        je("invalid", t);
        break;
      case "textarea":
        (je("invalid", t), ed(t, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      rv(t.textContent, l)
        ? (a.popover != null && (je("beforetoggle", t), je("toggle", t)),
          a.onScroll != null && je("scroll", t),
          a.onScrollEnd != null && je("scrollend", t),
          a.onClick != null && (t.onclick = Jl),
          (t = !0))
        : (t = !1),
      t || ja(e, !0));
  }
  function hr(e) {
    for (Ot = e.return; Ot; )
      switch (Ot.tag) {
        case 5:
        case 31:
        case 13:
          Sl = !1;
          return;
        case 27:
        case 3:
          Sl = !0;
          return;
        default:
          Ot = Ot.return;
      }
  }
  function tu(e) {
    if (e !== Ot) return !1;
    if (!Oe) return (hr(e), (Oe = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || Qf(e.type, e.memoizedProps))),
        (l = !l)),
      l && lt && ja(e),
      hr(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(c(317));
      lt = xv(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(c(317));
      lt = xv(e);
    } else
      t === 27
        ? ((t = lt), ka(e.type) ? ((e = Pf), (Pf = null), (lt = e)) : (lt = t))
        : (lt = Ot ? _l(e.stateNode.nextSibling) : null);
    return !0;
  }
  function mn() {
    ((lt = Ot = null), (Oe = !1));
  }
  function mo() {
    var e = Aa;
    return (
      e !== null &&
        (Pt === null ? (Pt = e) : Pt.push.apply(Pt, e), (Aa = null)),
      e
    );
  }
  function Fu(e) {
    Aa === null ? (Aa = [e]) : Aa.push(e);
  }
  var vo = hl(null),
    vn = null,
    ya = null;
  function wa(e, t, l) {
    (We(vo, t._currentValue), (t._currentValue = l));
  }
  function ga(e) {
    ((e._currentValue = vo.current), nt(vo));
  }
  function mr(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function yo(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var f = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var h = i;
          i = n;
          for (var p = 0; p < t.length; p++)
            if (h.context === t[p]) {
              ((i.lanes |= l),
                (h = i.alternate),
                h !== null && (h.lanes |= l),
                mr(i.return, l, e),
                a || (f = null));
              break e;
            }
          i = h.next;
        }
      } else if (n.tag === 18) {
        if (((f = n.return), f === null)) throw Error(c(341));
        ((f.lanes |= l),
          (i = f.alternate),
          i !== null && (i.lanes |= l),
          mr(f, l, e),
          (f = null));
      } else
        n.tag === 13 &&
        n.memoizedState !== null &&
        n.memoizedState.dehydrated === null
          ? ((n.lanes |= l),
            (f = n.alternate),
            f !== null && (f.lanes |= l),
            mr(n.return, l, e),
            (f = n.child),
            (f = f !== null ? f.sibling : null))
          : (f = n.child);
      if (f !== null) f.return = n;
      else
        for (f = n; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (((n = f.sibling), n !== null)) {
            ((n.return = f.return), (f = n));
            break;
          }
          f = f.return;
        }
      n = f;
    }
  }
  function yn(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var f = n.alternate;
        if (f === null) throw Error(c(387));
        if (((f = f.memoizedProps), f !== null)) {
          var h = n.type;
          ul(n.pendingProps.value, f.value) ||
            (e !== null ? e.push(h) : (e = [h]));
        }
      } else if (n === Un.current) {
        if (((f = n.alternate), f === null)) throw Error(c(387));
        f.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (e !== null ? e.push(xu) : (e = [xu]));
      }
      n = n.return;
    }
    return (e !== null && yo(t, e, l, a), (t.flags |= 262144), e !== null);
  }
  function vr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ul(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function gn(e) {
    ((vn = e),
      (ya = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function wt(e) {
    return Gd(vn, e);
  }
  function yr(e, t) {
    return (vn === null && gn(e), Gd(e, t));
  }
  function Gd(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), ya === null)) {
      if (e === null) throw Error(c(308));
      ((ya = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else ya = ya.next = t;
    return l;
  }
  var Lg =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  e.push(a);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                }));
            };
          },
    Bg = u.unstable_scheduleCallback,
    Yg = u.unstable_NormalPriority,
    yt = {
      $$typeof: Xe,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function go() {
    return { controller: new Lg(), data: new Map(), refCount: 0 };
  }
  function Wu(e) {
    (e.refCount--,
      e.refCount === 0 &&
        Bg(Yg, function () {
          e.controller.abort();
        }));
  }
  function Vd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (
        l === null && (l = e.transitionTypes = []), e = 0;
        e < t.length;
        e++
      ) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Iu = null;
  function qg(e) {
    var t = e.transitionTypes;
    return ((e.transitionTypes = null), t);
  }
  var Pu = null,
    po = 0,
    pn = 0,
    lu = null;
  function Gg(e, t) {
    if (Pu === null) {
      var l = (Pu = []);
      ((po = 0),
        (pn = Uf()),
        (lu = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (po++, t.then(Xd, Xd), t);
  }
  function Xd() {
    if (--po === 0 && ((Iu = null), Pu !== null)) {
      lu !== null && (lu.status = "fulfilled");
      var e = Pu;
      ((Pu = null), (pn = 0), (lu = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Vg(e, t) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var n = 0; n < l.length; n++) (0, l[n])(t);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var Qd = ne.S;
  ne.S = function (e, t) {
    if (
      ((Hm = Qt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Gg(e, t),
      Iu !== null)
    )
      for (var l = Su; l !== null; ) (Vd(l, Iu), (l = l.next));
    if (((l = e.types), l !== null)) {
      for (var a = Su; a !== null; ) (Vd(a, l), (a = a.next));
      if (pn !== 0) {
        ((a = Iu), a === null && (a = Iu = []));
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Qd !== null && Qd(e, t);
  };
  var bn = hl(null);
  function bo() {
    var e = bn.current;
    return e !== null ? e : Pe.pooledCache;
  }
  function gr(e, t) {
    t === null ? We(bn, bn.current) : We(bn, t.pool);
  }
  function Zd() {
    var e = bo();
    return e === null ? null : { parent: yt._currentValue, pool: e };
  }
  var au = Error(c(460)),
    So = Error(c(474)),
    pr = Error(c(542)),
    br = { then: function () {} };
  function Kd(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function Jd(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(Jl, Jl), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw (
          (e = t.reason),
          kd(e),
          e === void 0 && !("reason" in t) ? Error(c(600)) : e
        );
      default:
        if (typeof t.status == "string") t.then(Jl, Jl);
        else {
          if (((e = Pe), e !== null && 100 < e.shellSuspendCounter))
            throw Error(c(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), kd(e), e);
        }
        throw ((En = t), au);
    }
  }
  function Sn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((En = l), au)
        : l;
    }
  }
  var En = null;
  function $d() {
    if (En === null) throw Error(c(459));
    var e = En;
    return ((En = null), e);
  }
  function kd(e) {
    if (e === au || e === pr) throw Error(c(483));
  }
  var nu = null,
    ei = 0;
  function Sr(e) {
    var t = ei;
    return ((ei += 1), nu === null && (nu = []), Jd(nu, e, t));
  }
  function Ua(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Er(e, t) {
    throw t.$$typeof === M
      ? Error(c(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          c(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function Fd(e) {
    function t(z, E) {
      if (e) {
        var D = z.deletions;
        D === null ? ((z.deletions = [E]), (z.flags |= 16)) : D.push(E);
      }
    }
    function l(z, E) {
      if (!e) return null;
      for (; E !== null; ) (t(z, E), (E = E.sibling));
      return null;
    }
    function a(z) {
      for (var E = new Map(); z !== null; )
        (z.key === null ? E.set(z.index, z) : E.set(z.key, z), (z = z.sibling));
      return E;
    }
    function n(z, E) {
      return ((z = ma(z, E)), (z.index = 0), (z.sibling = null), z);
    }
    function i(z, E, D) {
      return (
        (z.index = D),
        e
          ? ((D = z.alternate),
            D !== null
              ? ((D = D.index), D < E ? ((z.flags |= 2), E) : D)
              : ((z.flags |= 134217730), E))
          : ((z.flags |= 1048576), E)
      );
    }
    function f(z) {
      return (e && z.alternate === null && (z.flags |= 134217730), z);
    }
    function h(z, E, D, B) {
      return E === null || E.tag !== 6
        ? ((E = oo(D, z.mode, B)), (E.return = z), E)
        : ((E = n(E, D)), (E.return = z), E);
    }
    function p(z, E, D, B) {
      var W = D.type;
      return W === Je
        ? ((z = U(z, E, D.props.children, B, D.key)), Ua(z, D), z)
        : E !== null &&
            (E.elementType === W ||
              (typeof W == "object" &&
                W !== null &&
                W.$$typeof === ve &&
                Sn(W) === E.type))
          ? ((E = n(E, D.props)), Ua(E, D), (E.return = z), E)
          : ((E = fr(D.type, D.key, D.props, null, z.mode, B)),
            Ua(E, D),
            (E.return = z),
            E);
    }
    function O(z, E, D, B) {
      return E === null ||
        E.tag !== 4 ||
        E.stateNode.containerInfo !== D.containerInfo ||
        E.stateNode.implementation !== D.implementation
        ? ((E = fo(D, z.mode, B)), (E.return = z), E)
        : ((E = n(E, D.children || [])), (E.return = z), E);
    }
    function U(z, E, D, B, W) {
      return E === null || E.tag !== 7
        ? ((E = hn(D, z.mode, B, W)), (E.return = z), E)
        : ((E = n(E, D)), (E.return = z), E);
    }
    function Y(z, E, D) {
      if (
        (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
      )
        return ((E = oo("" + E, z.mode, D)), (E.return = z), E);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ne:
            return (
              (D = fr(E.type, E.key, E.props, null, z.mode, D)),
              Ua(D, E),
              (D.return = z),
              D
            );
          case Ee:
            return ((E = fo(E, z.mode, D)), (E.return = z), E);
          case ve:
            return ((E = Sn(E)), Y(z, E, D));
        }
        if (Be(E) || le(E))
          return ((E = hn(E, z.mode, D, null)), (E.return = z), E);
        if (typeof E.then == "function") return Y(z, Sr(E), D);
        if (E.$$typeof === Xe) return Y(z, yr(z, E), D);
        Er(z, E);
      }
      return null;
    }
    function x(z, E, D, B) {
      var W = E !== null ? E.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return W !== null ? null : h(z, E, "" + D, B);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Ne:
            return D.key === W ? p(z, E, D, B) : null;
          case Ee:
            return D.key === W ? O(z, E, D, B) : null;
          case ve:
            return ((D = Sn(D)), x(z, E, D, B));
        }
        if (Be(D) || le(D)) return W !== null ? null : U(z, E, D, B, null);
        if (typeof D.then == "function") return x(z, E, Sr(D), B);
        if (D.$$typeof === Xe) return x(z, E, yr(z, D), B);
        Er(z, D);
      }
      return null;
    }
    function j(z, E, D, B, W) {
      if (
        (typeof B == "string" && B !== "") ||
        typeof B == "number" ||
        typeof B == "bigint"
      )
        return ((z = z.get(D) || null), h(E, z, "" + B, W));
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Ne:
            return (
              (z = z.get(B.key === null ? D : B.key) || null),
              p(E, z, B, W)
            );
          case Ee:
            return (
              (z = z.get(B.key === null ? D : B.key) || null),
              O(E, z, B, W)
            );
          case ve:
            return ((B = Sn(B)), j(z, E, D, B, W));
        }
        if (Be(B) || le(B))
          return ((z = z.get(D) || null), U(E, z, B, W, null));
        if (typeof B.then == "function") return j(z, E, D, Sr(B), W);
        if (B.$$typeof === Xe) return j(z, E, D, yr(E, B), W);
        Er(E, B);
      }
      return null;
    }
    function K(z, E, D, B) {
      for (
        var W = null, Ue = null, oe = E, me = (E = 0), bt = null;
        oe !== null && me < D.length;
        me++
      ) {
        oe.index > me ? ((bt = oe), (oe = null)) : (bt = oe.sibling);
        var Le = x(z, oe, D[me], B);
        if (Le === null) {
          oe === null && (oe = bt);
          break;
        }
        (e && oe && Le.alternate === null && t(z, oe),
          (E = i(Le, E, me)),
          Ue === null ? (W = Le) : (Ue.sibling = Le),
          (Ue = Le),
          (oe = bt));
      }
      if (me === D.length) return (l(z, oe), Oe && va(z, me), W);
      if (oe === null) {
        for (; me < D.length; me++)
          ((oe = Y(z, D[me], B)),
            oe !== null &&
              ((E = i(oe, E, me)),
              Ue === null ? (W = oe) : (Ue.sibling = oe),
              (Ue = oe)));
        return (Oe && va(z, me), W);
      }
      for (oe = a(oe); me < D.length; me++)
        ((bt = j(oe, z, me, D[me], B)),
          bt !== null &&
            (e &&
              ((Le = bt.alternate),
              Le !== null && oe.delete(Le.key === null ? me : Le.key)),
            (E = i(bt, E, me)),
            Ue === null ? (W = bt) : (Ue.sibling = bt),
            (Ue = bt)));
      return (
        e &&
          oe.forEach(function (en) {
            return t(z, en);
          }),
        Oe && va(z, me),
        W
      );
    }
    function te(z, E, D, B) {
      if (D == null) throw Error(c(151));
      for (
        var W = null, Ue = null, oe = E, me = (E = 0), bt = null, Le = D.next();
        oe !== null && !Le.done;
        me++, Le = D.next()
      ) {
        oe.index > me ? ((bt = oe), (oe = null)) : (bt = oe.sibling);
        var en = x(z, oe, Le.value, B);
        if (en === null) {
          oe === null && (oe = bt);
          break;
        }
        (e && oe && en.alternate === null && t(z, oe),
          (E = i(en, E, me)),
          Ue === null ? (W = en) : (Ue.sibling = en),
          (Ue = en),
          (oe = bt));
      }
      if (Le.done) return (l(z, oe), Oe && va(z, me), W);
      if (oe === null) {
        for (; !Le.done; me++, Le = D.next())
          ((Le = Y(z, Le.value, B)),
            Le !== null &&
              ((E = i(Le, E, me)),
              Ue === null ? (W = Le) : (Ue.sibling = Le),
              (Ue = Le)));
        return (Oe && va(z, me), W);
      }
      for (oe = a(oe); !Le.done; me++, Le = D.next())
        ((Le = j(oe, z, me, Le.value, B)),
          Le !== null &&
            (e &&
              ((bt = Le.alternate),
              bt !== null && oe.delete(bt.key === null ? me : bt.key)),
            (E = i(Le, E, me)),
            Ue === null ? (W = Le) : (Ue.sibling = Le),
            (Ue = Le)));
      return (
        e &&
          oe.forEach(function (_p) {
            return t(z, _p);
          }),
        Oe && va(z, me),
        W
      );
    }
    function Te(z, E, D, B) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === Je &&
          D.key === null &&
          D.props.ref === void 0 &&
          (D = D.props.children),
        typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case Ne:
            e: {
              for (var W = D.key; E !== null; ) {
                if (E.key === W) {
                  if (((W = D.type), W === Je)) {
                    if (E.tag === 7) {
                      (l(z, E.sibling),
                        (B = n(E, D.props.children)),
                        Ua(B, D),
                        (B.return = z),
                        (z = B));
                      break e;
                    }
                  } else if (
                    E.elementType === W ||
                    (typeof W == "object" &&
                      W !== null &&
                      W.$$typeof === ve &&
                      Sn(W) === E.type)
                  ) {
                    (l(z, E.sibling),
                      (B = n(E, D.props)),
                      Ua(B, D),
                      (B.return = z),
                      (z = B));
                    break e;
                  }
                  l(z, E);
                  break;
                } else t(z, E);
                E = E.sibling;
              }
              D.type === Je
                ? ((B = hn(D.props.children, z.mode, B, D.key)),
                  Ua(B, D),
                  (B.return = z),
                  (z = B))
                : ((B = fr(D.type, D.key, D.props, null, z.mode, B)),
                  Ua(B, D),
                  (B.return = z),
                  (z = B));
            }
            return f(z);
          case Ee:
            e: {
              for (W = D.key; E !== null; ) {
                if (E.key === W)
                  if (
                    E.tag === 4 &&
                    E.stateNode.containerInfo === D.containerInfo &&
                    E.stateNode.implementation === D.implementation
                  ) {
                    (l(z, E.sibling),
                      (B = n(E, D.children || [])),
                      (B.return = z),
                      (z = B));
                    break e;
                  } else {
                    l(z, E);
                    break;
                  }
                else t(z, E);
                E = E.sibling;
              }
              ((B = fo(D, z.mode, B)), (B.return = z), (z = B));
            }
            return f(z);
          case ve:
            return ((D = Sn(D)), Te(z, E, D, B));
        }
        if (Be(D)) return K(z, E, D, B);
        if (le(D)) {
          if (((W = le(D)), typeof W != "function")) throw Error(c(150));
          return ((D = W.call(D)), te(z, E, D, B));
        }
        if (typeof D.then == "function") return Te(z, E, Sr(D), B);
        if (D.$$typeof === Xe) return Te(z, E, yr(z, D), B);
        Er(z, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          E !== null && E.tag === 6
            ? (l(z, E.sibling), (B = n(E, D)), (B.return = z), (z = B))
            : (l(z, E), (B = oo(D, z.mode, B)), (B.return = z), (z = B)),
          f(z))
        : l(z, E);
    }
    return function (z, E, D, B) {
      try {
        ei = 0;
        var W = Te(z, E, D, B);
        return ((nu = null), W);
      } catch (oe) {
        if (oe === au || oe === pr) throw oe;
        var Ue = Ft(29, oe, null, z.mode);
        return ((Ue.lanes = B), (Ue.return = z), Ue);
      }
    };
  }
  var _n = Fd(!0),
    Wd = Fd(!1),
    Ha = !1;
  function Eo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function _o(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function La(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ba(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Qe & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (a.pending = t),
        (t = or(e)),
        wd(e, null, l),
        t
      );
    }
    return (cr(e, a, t, l), or(e));
  }
  function ti(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), st(e, l));
    }
  }
  function To(e, t) {
    var l = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        i = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var f = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (i === null ? (n = i = f) : (i = i.next = f), (l = l.next));
        } while (l !== null);
        i === null ? (n = i = t) : (i = i.next = t);
      } else n = i = t;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var Ro = !1;
  function li() {
    if (Ro) {
      var e = lu;
      if (e !== null) throw e;
    }
  }
  function ai(e, t, l, a) {
    Ro = !1;
    var n = e.updateQueue;
    Ha = !1;
    var i = n.firstBaseUpdate,
      f = n.lastBaseUpdate,
      h = n.shared.pending;
    if (h !== null) {
      n.shared.pending = null;
      var p = h,
        O = p.next;
      ((p.next = null), f === null ? (i = O) : (f.next = O), (f = p));
      var U = e.alternate;
      U !== null &&
        ((U = U.updateQueue),
        (h = U.lastBaseUpdate),
        h !== f &&
          (h === null ? (U.firstBaseUpdate = O) : (h.next = O),
          (U.lastBaseUpdate = p)));
    }
    if (i !== null) {
      var Y = n.baseState;
      ((f = 0), (U = O = p = null), (h = i));
      do {
        var x = h.lane & -536870913,
          j = x !== h.lane;
        if (j ? (we & x) === x : (a & x) === x) {
          (x !== 0 && x === pn && (Ro = !0),
            U !== null &&
              (U = U.next =
                {
                  lane: 0,
                  tag: h.tag,
                  payload: h.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var K = e,
              te = h;
            x = t;
            var Te = l;
            switch (te.tag) {
              case 1:
                if (((K = te.payload), typeof K == "function")) {
                  Y = K.call(Te, Y, x);
                  break e;
                }
                Y = K;
                break e;
              case 3:
                K.flags = (K.flags & -65537) | 128;
              case 0:
                if (
                  ((K = te.payload),
                  (x = typeof K == "function" ? K.call(Te, Y, x) : K),
                  x == null)
                )
                  break e;
                Y = ie({}, Y, x);
                break e;
              case 2:
                Ha = !0;
            }
          }
          ((x = h.callback),
            x !== null &&
              ((e.flags |= 64),
              j && (e.flags |= 8192),
              (j = n.callbacks),
              j === null ? (n.callbacks = [x]) : j.push(x)));
        } else
          ((j = {
            lane: x,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null,
          }),
            U === null ? ((O = U = j), (p = Y)) : (U = U.next = j),
            (f |= x));
        if (((h = h.next), h === null)) {
          if (((h = n.shared.pending), h === null)) break;
          ((j = h),
            (h = j.next),
            (j.next = null),
            (n.lastBaseUpdate = j),
            (n.shared.pending = null));
        }
      } while (!0);
      (U === null && (p = Y),
        (n.baseState = p),
        (n.firstBaseUpdate = O),
        (n.lastBaseUpdate = U),
        i === null && (n.shared.lanes = 0),
        (Za |= f),
        (e.lanes = f),
        (e.memoizedState = Y));
    }
  }
  function Id(e, t) {
    if (typeof e != "function") throw Error(c(191, e));
    e.call(t);
  }
  function Pd(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) Id(l[e], t);
  }
  var Ya = hl(null),
    _r = hl(0);
  function eh(e, t) {
    ((e = _a), We(_r, e), We(Ya, t), (_a = e | t.baseLanes));
  }
  function No() {
    (We(_r, _a), We(Ya, Ya.current));
  }
  function xo() {
    ((_a = _r.current), nt(Ya), nt(_r));
  }
  var Ut = hl(null),
    Vt = null;
  function qa(e) {
    var t = e.alternate;
    (We(Ht, Ht.current & 1),
      We(Ut, e),
      Vt === null &&
        (t === null || Ya.current !== null || t.memoizedState !== null) &&
        (Vt = e));
  }
  function zo(e) {
    (We(Ht, Ht.current), We(Ut, e), Vt === null && (Vt = e));
  }
  function th(e) {
    e.tag === 22
      ? (We(Ht, Ht.current), We(Ut, e), Vt === null && (Vt = e))
      : Ga();
  }
  function Ga() {
    (We(Ht, Ht.current), We(Ut, Ut.current));
  }
  function il(e) {
    (nt(Ut), Vt === e && (Vt = null), nt(Ht));
  }
  var Ht = hl(0);
  function ni(e, t) {
    (We(Ut, Ut.current), We(Ht, t));
  }
  function Oo(e) {
    (nt(Ht), nt(Ut), Vt === e && (Vt = null));
  }
  function Tr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Wf(l) || If(l)))
          return t;
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== "independent"
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var pa = 0,
    _e = null,
    Ie = null,
    gt = null,
    Rr = !1,
    uu = !1,
    Tn = !1,
    Nr = 0,
    ui = 0,
    iu = null,
    Xg = 0;
  function dt() {
    throw Error(c(321));
  }
  function Mo(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!ul(e[l], t[l])) return !1;
    return !0;
  }
  function Do(e, t, l, a, n, i) {
    return (
      (pa = i),
      (_e = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (ne.H = e === null || e.memoizedState === null ? Bh : Yh),
      (Tn = !1),
      (i = l(a, n)),
      (Tn = !1),
      uu && (i = ah(t, l, a, n)),
      lh(e),
      i
    );
  }
  function lh(e) {
    ne.H = Ar;
    var t = Ie !== null && Ie.next !== null;
    if (((pa = 0), (gt = Ie = _e = null), (Rr = !1), (ui = 0), (iu = null), t))
      throw Error(c(300));
    e === null ||
      pt ||
      ((e = e.dependencies), e !== null && vr(e) && (pt = !0));
  }
  function ah(e, t, l, a) {
    _e = e;
    var n = 0;
    do {
      if ((uu && (iu = null), (ui = 0), (uu = !1), 25 <= n))
        throw Error(c(301));
      if (((n += 1), (gt = Ie = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((ne.H = Wg), (i = t(l, a)));
    } while (uu);
    return i;
  }
  function Qg() {
    var e = ne.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? ii(t) : t),
      (e = e.useState()[0]),
      (Ie !== null ? Ie.memoizedState : null) !== e && (_e.flags |= 1024),
      t
    );
  }
  function Co() {
    var e = Nr !== 0;
    return ((Nr = 0), e);
  }
  function Ao(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function jo(e) {
    if (Rr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Rr = !1;
    }
    ((pa = 0), (gt = Ie = _e = null), (uu = !1), (ui = Nr = 0), (iu = null));
  }
  function Jt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (gt === null ? (_e.memoizedState = gt = e) : (gt = gt.next = e), gt);
  }
  function vt() {
    if (Ie === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = gt === null ? _e.memoizedState : gt.next;
    if (t !== null) ((gt = t), (Ie = e));
    else {
      if (e === null)
        throw _e.alternate === null ? Error(c(467)) : Error(c(310));
      ((Ie = e),
        (e = {
          memoizedState: Ie.memoizedState,
          baseState: Ie.baseState,
          baseQueue: Ie.baseQueue,
          queue: Ie.queue,
          next: null,
        }),
        gt === null ? (_e.memoizedState = gt = e) : (gt = gt.next = e));
    }
    return gt;
  }
  function xr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ii(e) {
    var t = ui;
    return (
      (ui += 1),
      iu === null && (iu = []),
      (e = Jd(iu, e, t)),
      (t = _e),
      (gt === null ? t.memoizedState : gt.next) === null &&
        ((t = t.alternate),
        (ne.H = t === null || t.memoizedState === null ? Bh : Yh)),
      e
    );
  }
  function zr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ii(e);
      if (e.$$typeof === G) return;
      if (e.$$typeof === Xe) return wt(e);
    }
    throw Error(c(438, String(e)));
  }
  function wo(e) {
    var t = null,
      l = _e.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var a = _e.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = xr()), (_e.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = it;
    return (t.index++, l);
  }
  function ba(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Or(e) {
    var t = vt();
    return Uo(t, Ie, e);
  }
  function Uo(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue,
      i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var f = n.next;
        ((n.next = i.next), (i.next = f));
      }
      ((t.baseQueue = n = i), (a.pending = null));
    }
    if (((i = e.baseState), n === null)) e.memoizedState = i;
    else {
      t = n.next;
      var h = (f = null),
        p = null,
        O = t,
        U = !1;
      do {
        var Y = O.lane & -536870913;
        if (Y !== O.lane ? (we & Y) === Y : (pa & Y) === Y) {
          var x = O.revertLane;
          if (x === 0)
            (p !== null &&
              (p = p.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: O.action,
                  hasEagerState: O.hasEagerState,
                  eagerState: O.eagerState,
                  next: null,
                }),
              Y === pn && (U = !0));
          else if ((pa & x) === x) {
            ((O = O.next), x === pn && (U = !0));
            continue;
          } else
            ((Y = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null,
            }),
              p === null ? ((h = p = Y), (f = i)) : (p = p.next = Y),
              (_e.lanes |= x),
              (Za |= x));
          ((Y = O.action),
            Tn && l(i, Y),
            (i = O.hasEagerState ? O.eagerState : l(i, Y)));
        } else
          ((x = {
            lane: Y,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null,
          }),
            p === null ? ((h = p = x), (f = i)) : (p = p.next = x),
            (_e.lanes |= Y),
            (Za |= Y));
        O = O.next;
      } while (O !== null && O !== t);
      if (
        (p === null ? (f = i) : (p.next = h),
        !ul(i, e.memoizedState) && ((pt = !0), U && ((l = lu), l !== null)))
      )
        throw l;
      ((e.memoizedState = i),
        (e.baseState = f),
        (e.baseQueue = p),
        (a.lastRenderedState = i));
    }
    return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function Ho(e) {
    var t = vt(),
      l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch,
      n = l.pending,
      i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var f = (n = n.next);
      do ((i = e(i, f.action)), (f = f.next));
      while (f !== n);
      (ul(i, t.memoizedState) || (pt = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (l.lastRenderedState = i));
    }
    return [i, a];
  }
  function nh(e, t, l) {
    var a = _e,
      n = vt(),
      i = Oe;
    if (i) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var f = !ul((Ie || n).memoizedState, l);
    if (
      (f && ((n.memoizedState = l), (pt = !0)),
      (n = n.queue),
      Yo(rh.bind(null, a, n, e), [e]),
      (e =
        n.getSnapshot !== t ||
        f ||
        (gt !== null && (gt.memoizedState.tag & 1) !== 0)),
      ru(e ? 9 : 8, { destroy: void 0 }, ih.bind(null, a, n, l, t), null),
      e)
    ) {
      if (((a.flags |= 2048), Pe === null)) throw Error(c(349));
      i || (pa & 127) !== 0 || uh(a, t, l);
    }
    return l;
  }
  function uh(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = _e.updateQueue),
      t === null
        ? ((t = xr()), (_e.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function ih(e, t, l, a) {
    ((t.value = l), (t.getSnapshot = a), ch(t) && oh(e));
  }
  function rh(e, t, l) {
    return l(function () {
      ch(t) && oh(e);
    });
  }
  function ch(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !ul(e, l);
    } catch {
      return !0;
    }
  }
  function oh(e) {
    var t = dn(e, 2);
    t !== null && el(t, e, 2);
  }
  function Lo(e) {
    var t = Jt();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Tn)) {
        Dl(!0);
        try {
          l();
        } finally {
          Dl(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ba,
        lastRenderedState: e,
      }),
      t
    );
  }
  function fh(e, t, l, a) {
    return ((e.baseState = l), Uo(e, Ie, typeof a == "function" ? a : ba));
  }
  function Zg(e, t, l, a, n) {
    if (Cr(e)) throw Error(c(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (f) {
          i.listeners.push(f);
        },
      };
      (ne.T !== null ? l(!0) : (i.isTransition = !1),
        a(i),
        (l = t.pending),
        l === null
          ? ((i.next = t.pending = i), sh(t, i))
          : ((i.next = l.next), (t.pending = l.next = i)));
    }
  }
  function sh(e, t) {
    var l = t.action,
      a = t.payload,
      n = e.state;
    if (t.isTransition) {
      var i = ne.T,
        f = {};
      ((f.types = i !== null ? i.types : null), (ne.T = f));
      try {
        var h = l(n, a),
          p = ne.S;
        (p !== null && p(f, h), dh(e, t, h));
      } catch (O) {
        Bo(e, t, O);
      } finally {
        (i !== null && f.types !== null && (i.types = f.types), (ne.T = i));
      }
    } else
      try {
        ((i = l(n, a)), dh(e, t, i));
      } catch (O) {
        Bo(e, t, O);
      }
  }
  function dh(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            hh(e, t, a);
          },
          function (a) {
            return Bo(e, t, a);
          },
        )
      : hh(e, t, l);
  }
  function hh(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      mh(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), sh(e, l))));
  }
  function Bo(e, t, l) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = l), mh(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function mh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function vh(e, t) {
    return t;
  }
  function yh(e, t) {
    if (Oe) {
      var l = Pe.formState;
      if (l !== null) {
        e: {
          var a = _e;
          if (Oe) {
            if (lt) {
              t: {
                for (var n = lt, i = Sl; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (((n = _l(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
              }
              if (n) {
                ((lt = _l(n.nextSibling)), (a = n.data === "F!"));
                break e;
              }
            }
            ja(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return (
      (l = Jt()),
      (l.memoizedState = l.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vh,
        lastRenderedState: t,
      }),
      (l.queue = a),
      (l = Uh.bind(null, _e, a)),
      (a.dispatch = l),
      (a = Lo(!1)),
      (i = Qo.bind(null, _e, !1, a.queue)),
      (a = Jt()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = n),
      (l = Zg.bind(null, _e, n, i, l)),
      (n.dispatch = l),
      (a.memoizedState = e),
      [t, l, !1]
    );
  }
  function gh(e) {
    var t = vt();
    return ph(t, Ie, e);
  }
  function ph(e, t, l) {
    if (
      ((t = Uo(e, t, vh)[0]),
      (e = Or(ba)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = ii(t);
      } catch (f) {
        throw f === au ? pr : f;
      }
    else a = t;
    t = vt();
    var n = t.queue,
      i = n.dispatch;
    return (
      l !== t.memoizedState &&
        ((_e.flags |= 2048),
        ru(9, { destroy: void 0 }, Kg.bind(null, n, l), null)),
      [a, i, e]
    );
  }
  function Kg(e, t) {
    e.action = t;
  }
  function bh(e) {
    var t = vt(),
      l = Ie;
    if (l !== null) return ph(t, l, e);
    (vt(), (t = t.memoizedState), (l = vt()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = e), [t, a, !1]);
  }
  function ru(e, t, l, a) {
    return (
      (e = { tag: e, create: l, deps: a, inst: t, next: null }),
      (t = _e.updateQueue),
      t === null && ((t = xr()), (_e.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function Sh() {
    return vt().memoizedState;
  }
  function Mr(e, t, l, a) {
    var n = Jt();
    ((_e.flags |= e),
      (n.memoizedState = ru(
        1 | t,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Dr(e, t, l, a) {
    var n = vt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ie !== null && a !== null && Mo(a, Ie.memoizedState.deps)
      ? (n.memoizedState = ru(t, i, l, a))
      : ((_e.flags |= e), (n.memoizedState = ru(1 | t, i, l, a)));
  }
  function Eh(e, t) {
    Mr(8390656, 8, e, t);
  }
  function Yo(e, t) {
    Dr(2048, 8, e, t);
  }
  function Jg(e) {
    _e.flags |= 4;
    var t = _e.updateQueue;
    if (t === null) ((t = xr()), (_e.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function _h(e) {
    var t = vt().memoizedState;
    return (
      Jg({ ref: t, nextImpl: e }),
      function () {
        if ((Qe & 2) !== 0) throw Error(c(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Th(e, t) {
    return Dr(4, 2, e, t);
  }
  function Rh(e, t) {
    return Dr(4, 4, e, t);
  }
  function Nh(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function xh(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), Dr(4, 4, Nh.bind(null, t, e), l));
  }
  function qo() {}
  function zh(e, t) {
    var l = vt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Mo(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
  }
  function Oh(e, t) {
    var l = vt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Mo(t, a[1])) return a[0];
    if (((a = e()), Tn)) {
      Dl(!0);
      try {
        e();
      } finally {
        Dl(!1);
      }
    }
    return ((l.memoizedState = [a, t]), a);
  }
  function Go(e, t, l) {
    return l === void 0 || ((pa & 1073741824) !== 0 && (we & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = Bm()), (_e.lanes |= e), (Za |= e), l);
  }
  function Mh(e, t, l, a) {
    return ul(l, t)
      ? l
      : Ya.current !== null
        ? ((e = Go(e, l, a)), ul(e, t) || (pt = !0), e)
        : (pa & 106) === 0 || ((pa & 1073741824) !== 0 && (we & 261930) === 0)
          ? ((pt = !0), (e.memoizedState = l))
          : ((e = Bm()), (_e.lanes |= e), (Za |= e), t);
  }
  function Dh(e, t, l, a, n) {
    var i = ye.p;
    ye.p = i !== 0 && 8 > i ? i : 8;
    var f = ne.T,
      h = {};
    ((h.types = f !== null ? f.types : null), (ne.T = h), Qo(e, !1, t, l));
    try {
      var p = n(),
        O = ne.S;
      if (
        (O !== null && O(h, p),
        p !== null && typeof p == "object" && typeof p.then == "function")
      ) {
        var U = Vg(p, a);
        ri(e, t, U, fl(e));
      } else ri(e, t, a, fl(e));
    } catch (Y) {
      ri(e, t, { then: function () {}, status: "rejected", reason: Y }, fl());
    } finally {
      ((ye.p = i),
        f !== null && h.types !== null && (f.types = h.types),
        (ne.T = f));
    }
  }
  function $g() {}
  function Vo(e, t, l, a) {
    if (e.tag !== 5) throw Error(c(476));
    var n = Ch(e).queue;
    Dh(
      e,
      n,
      t,
      tt,
      l === null
        ? $g
        : function () {
            return (Ah(e), l(a));
          },
    );
  }
  function Ch(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: tt,
      baseState: tt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ba,
        lastRenderedState: tt,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ba,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Ah(e) {
    var t = Ch(e);
    (t.next === null && (t = e.alternate.memoizedState),
      ri(e, t.next.queue, {}, fl()));
  }
  function Xo() {
    return wt(xu);
  }
  function jh() {
    return vt().memoizedState;
  }
  function wh() {
    return vt().memoizedState;
  }
  function kg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = fl();
          e = La(l);
          var a = Ba(t, e, l);
          (a !== null && (el(a, t, l), ti(a, t, l)),
            (t = { cache: go() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Fg(e, t, l) {
    var a = fl();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Cr(e)
        ? Hh(t, l)
        : ((l = ro(e, t, l, a)), l !== null && (el(l, e, a), Lh(l, t, a))));
  }
  function Uh(e, t, l) {
    var a = fl();
    ri(e, t, l, a);
  }
  function ri(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Cr(e)) Hh(t, n);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var f = t.lastRenderedState,
            h = i(f, l);
          if (((n.hasEagerState = !0), (n.eagerState = h), ul(h, f)))
            return (cr(e, t, n, 0), Pe === null && rr(), !1);
        } catch {}
      if (((l = ro(e, t, n, a)), l !== null))
        return (el(l, e, a), Lh(l, t, a), !0);
    }
    return !1;
  }
  function Qo(e, t, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Uf(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Cr(e))
    ) {
      if (t) throw Error(c(479));
    } else ((t = ro(e, l, a, 2)), t !== null && el(t, e, 2));
  }
  function Cr(e) {
    var t = e.alternate;
    return e === _e || (t !== null && t === _e);
  }
  function Hh(e, t) {
    uu = Rr = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function Lh(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), st(e, l));
    }
  }
  var Ar = {
      readContext: wt,
      use: zr,
      useCallback: dt,
      useContext: dt,
      useEffect: dt,
      useImperativeHandle: dt,
      useLayoutEffect: dt,
      useInsertionEffect: dt,
      useMemo: dt,
      useReducer: dt,
      useRef: dt,
      useState: dt,
      useDebugValue: dt,
      useDeferredValue: dt,
      useTransition: dt,
      useSyncExternalStore: dt,
      useId: dt,
      useHostTransitionStatus: dt,
      useFormState: dt,
      useActionState: dt,
      useOptimistic: dt,
      useMemoCache: dt,
      useCacheRefresh: dt,
      useEffectEvent: dt,
    },
    Bh = {
      readContext: wt,
      use: zr,
      useCallback: function (e, t) {
        return ((Jt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: wt,
      useEffect: Eh,
      useImperativeHandle: function (e, t, l) {
        ((l = l != null ? l.concat([e]) : null),
          Mr(4194308, 4, Nh.bind(null, t, e), l));
      },
      useLayoutEffect: function (e, t) {
        return Mr(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Mr(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = Jt();
        t = t === void 0 ? null : t;
        var a = e();
        if (Tn) {
          Dl(!0);
          try {
            e();
          } finally {
            Dl(!1);
          }
        }
        return ((l.memoizedState = [a, t]), a);
      },
      useReducer: function (e, t, l) {
        var a = Jt();
        if (l !== void 0) {
          var n = l(t);
          if (Tn) {
            Dl(!0);
            try {
              l(t);
            } finally {
              Dl(!1);
            }
          }
        } else n = t;
        return (
          (a.memoizedState = a.baseState = n),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (a.queue = e),
          (e = e.dispatch = Fg.bind(null, _e, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Jt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Lo(e);
        var t = e.queue,
          l = Uh.bind(null, _e, t);
        return ((t.dispatch = l), [e.memoizedState, l]);
      },
      useDebugValue: qo,
      useDeferredValue: function (e, t) {
        var l = Jt();
        return Go(l, e, t);
      },
      useTransition: function () {
        var e = Lo(!1);
        return (
          (e = Dh.bind(null, _e, e.queue, !0, !1)),
          (Jt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var a = _e,
          n = Jt();
        if (Oe) {
          if (l === void 0) throw Error(c(407));
          l = l();
        } else {
          if (((l = t()), Pe === null)) throw Error(c(349));
          (we & 127) !== 0 || uh(a, t, l);
        }
        n.memoizedState = l;
        var i = { value: l, getSnapshot: t };
        return (
          (n.queue = i),
          Eh(rh.bind(null, a, i, e), [e]),
          (a.flags |= 2048),
          ru(9, { destroy: void 0 }, ih.bind(null, a, i, l, t), null),
          l
        );
      },
      useId: function () {
        var e = Jt(),
          t = Pe.identifierPrefix;
        if (Oe) {
          var l = kl,
            a = $l;
          ((l = (a & ~(1 << (32 - Zt(a) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = Nr++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_"));
        } else ((l = Xg++), (t = "_" + t + "r_" + l.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Xo,
      useFormState: yh,
      useActionState: yh,
      useOptimistic: function (e) {
        var t = Jt();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = Qo.bind(null, _e, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: wo,
      useCacheRefresh: function () {
        return (Jt().memoizedState = kg.bind(null, _e));
      },
      useEffectEvent: function (e) {
        var t = Jt(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((Qe & 2) !== 0) throw Error(c(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Yh = {
      readContext: wt,
      use: zr,
      useCallback: zh,
      useContext: wt,
      useEffect: Yo,
      useImperativeHandle: xh,
      useInsertionEffect: Th,
      useLayoutEffect: Rh,
      useMemo: Oh,
      useReducer: Or,
      useRef: Sh,
      useState: function () {
        return Or(ba);
      },
      useDebugValue: qo,
      useDeferredValue: function (e, t) {
        var l = vt();
        return Mh(l, Ie.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Or(ba)[0],
          t = vt().memoizedState;
        return [typeof e == "boolean" ? e : ii(e), t];
      },
      useSyncExternalStore: nh,
      useId: jh,
      useHostTransitionStatus: Xo,
      useFormState: gh,
      useActionState: gh,
      useOptimistic: function (e, t) {
        var l = vt();
        return fh(l, Ie, e, t);
      },
      useMemoCache: wo,
      useCacheRefresh: wh,
      useEffectEvent: _h,
    },
    Wg = {
      readContext: wt,
      use: zr,
      useCallback: zh,
      useContext: wt,
      useEffect: Yo,
      useImperativeHandle: xh,
      useInsertionEffect: Th,
      useLayoutEffect: Rh,
      useMemo: Oh,
      useReducer: Ho,
      useRef: Sh,
      useState: function () {
        return Ho(ba);
      },
      useDebugValue: qo,
      useDeferredValue: function (e, t) {
        var l = vt();
        return Ie === null ? Go(l, e, t) : Mh(l, Ie.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ho(ba)[0],
          t = vt().memoizedState;
        return [typeof e == "boolean" ? e : ii(e), t];
      },
      useSyncExternalStore: nh,
      useId: jh,
      useHostTransitionStatus: Xo,
      useFormState: bh,
      useActionState: bh,
      useOptimistic: function (e, t) {
        var l = vt();
        return Ie !== null
          ? fh(l, Ie, e, t)
          : ((l.baseState = e), [e, l.queue.dispatch]);
      },
      useMemoCache: wo,
      useCacheRefresh: wh,
      useEffectEvent: _h,
    };
  function Zo(e, t, l, a) {
    ((t = e.memoizedState),
      (l = l(a, t)),
      (l = l == null ? t : ie({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var Ko = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var a = fl(),
        n = La(a);
      ((n.payload = t),
        l != null && (n.callback = l),
        (t = Ba(e, n, a)),
        t !== null && (el(t, e, a), ti(t, e, a)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var a = fl(),
        n = La(a);
      ((n.tag = 1),
        (n.payload = t),
        l != null && (n.callback = l),
        (t = Ba(e, n, a)),
        t !== null && (el(t, e, a), ti(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = fl(),
        a = La(l);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = Ba(e, a, l)),
        t !== null && (el(t, e, l), ti(t, e, l)));
    },
  };
  function qh(e, t, l, a, n, i, f) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, i, f)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Ju(l, a) || !Ju(n, i)
          : !0
    );
  }
  function Gh(e, t, l, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, a),
      t.state !== e && Ko.enqueueReplaceState(t, t.state, null));
  }
  function Rn(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t) a !== "ref" && (l[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = ie({}, l));
      for (var n in e) l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Vh(e) {
    ir(e);
  }
  function Xh(e) {
    console.error(e);
  }
  function Qh(e) {
    ir(e);
  }
  function jr(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Zh(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Jo(e, t, l) {
    return (
      (l = La(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        jr(e, t);
      }),
      l
    );
  }
  function Kh(e) {
    return ((e = La(e)), (e.tag = 3), e);
  }
  function Jh(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      ((e.payload = function () {
        return n(i);
      }),
        (e.callback = function () {
          Zh(t, l, a);
        }));
    }
    var f = l.stateNode;
    f !== null &&
      typeof f.componentDidCatch == "function" &&
      (e.callback = function () {
        (Zh(t, l, a),
          typeof n != "function" &&
            (Ka === null ? (Ka = new Set([this])) : Ka.add(this)));
        var h = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: h !== null ? h : "",
        });
      });
  }
  function Ig(e, t, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && yn(t, l, n, !0),
        (l = Ut.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              Vt === null ? ec() : l.alternate === null && ht === 0 && (ht = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === br
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                  Af(e, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === br
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                  Af(e, a, n)),
              !1
            );
        }
        throw Error(c(435, l.tag));
      }
      return (Af(e, a, n), ec(), !1);
    }
    if (Oe)
      return (
        (t = Ut.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            a !== ho && ((e = Error(c(422), { cause: a })), Fu(gl(e, l))))
          : (a !== ho && ((t = Error(c(423), { cause: a })), Fu(gl(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (a = gl(a, l)),
            (n = Jo(e.stateNode, a, n)),
            To(e, n),
            ht !== 4 && (ht = 2)),
        !1
      );
    var i = Error(c(520), { cause: a });
    if (
      ((i = gl(i, l)),
      vi === null ? (vi = [i]) : vi.push(i),
      ht !== 4 && (ht = 2),
      t === null)
    )
      return !0;
    ((a = gl(a, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = n & -n),
            (l.lanes |= e),
            (e = Jo(l.stateNode, a, e)),
            To(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (i = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (Ka === null || !Ka.has(i)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = Kh(n)),
              Jh(n, e, l, a),
              To(l, n),
              !1
            );
          break;
        case 22:
          if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var $o = Error(c(461)),
    pt = !1;
  function _t(e, t, l, a) {
    t.child = e === null ? Wd(t, null, l, a) : _n(t, e.child, l, a);
  }
  function $h(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a) h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return (
      gn(t),
      (a = Do(e, t, l, f, i, n)),
      (h = Co()),
      e !== null && !pt
        ? (Ao(e, t, n), Sa(e, t, n))
        : (Oe && h && dr(t), (t.flags |= 1), _t(e, t, a, n), t.child)
    );
  }
  function kh(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" &&
        !co(i) &&
        i.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = i), Fh(e, t, i, a, n))
        : ((e = fr(l.type, null, a, t, t.mode, n)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !lf(e, n))) {
      var f = i.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Ju), l(f, a) && e.ref === t.ref)
      )
        return Sa(e, t, n);
    }
    return (
      (t.flags |= 1),
      (e = ma(i, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Fh(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ju(i, a) && e.ref === t.ref)
        if (((pt = !1), (t.pendingProps = a = i), lf(e, n)))
          (e.flags & 131072) !== 0 && (pt = !0);
        else return ((t.lanes = e.lanes), Sa(e, t, n));
    }
    return ko(e, t, l, a, n);
  }
  function Wh(e, t, l, a) {
    var n = a.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | l : l), e !== null)) {
          for (a = t.child = e.child, n = 0; a !== null; )
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~i;
        } else ((a = 0), (t.child = null));
        return Ih(e, t, i, l, a);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && gr(t, i !== null ? i.cachePool : null),
          i !== null ? eh(t, i) : No(),
          th(t));
      else
        return (
          (a = t.lanes = 536870912),
          Ih(e, t, i !== null ? i.baseLanes | l : l, l, a)
        );
    } else
      i !== null
        ? (gr(t, i.cachePool), eh(t, i), Ga(), (t.memoizedState = null))
        : (e !== null && gr(t, null), No(), Ga());
    return (_t(e, t, n, l), t.child);
  }
  function ci(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function Ih(e, t, l, a, n) {
    var i = bo();
    return (
      (i = i === null ? null : { parent: yt._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: l, cachePool: i }),
      e !== null && gr(t, null),
      No(),
      th(t),
      e !== null && yn(e, t, a, !0),
      (t.childLanes = n),
      null
    );
  }
  function wr(e, t) {
    return (
      (t = Ur({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Ph(e, t, l) {
    return (
      _n(t, e.child, null, l),
      (e = wr(t, t.pendingProps)),
      (e.flags |= 2),
      il(t),
      (t.memoizedState = null),
      e
    );
  }
  function Pg(e, t, l) {
    var a = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (Oe) {
        if (a.mode === "hidden")
          return (
            (e = wr(t, a)),
            (t.lanes = 536870912),
            (e.memoizedState = { baseLanes: 0, cachePool: null }),
            ci(null, e)
          );
        if (
          (zo(t),
          (e = lt)
            ? ((e = Nv(e, Sl)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Ca !== null ? { id: $l, overflow: kl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Hd(e)),
                (l.return = t),
                (t.child = l),
                (Ot = t),
                (lt = null)))
            : (e = null),
          e === null)
        )
          throw ja(t);
        return ((t.lanes = 536870912), null);
      }
      return wr(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var f = i.dehydrated;
      if ((zo(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = Ph(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(c(558));
      else if (
        (pt || yn(e, t, l, !1), (n = (l & e.childLanes) !== 0), pt || n)
      ) {
        if (Ya.current === null) {
          if (
            ((a = Pe),
            a !== null && ((f = qe(a, l)), f !== 0 && f !== i.retryLane))
          )
            throw ((i.retryLane = f), dn(e, f), el(a, e, f), $o);
          ec();
        }
        t = Ph(e, t, l);
      } else
        ((e = i.treeContext),
          (lt = _l(f.nextSibling)),
          (Ot = t),
          (Oe = !0),
          (Aa = null),
          (Sl = !1),
          e !== null && Yd(t, e),
          (t = wr(t, a)),
          (t.flags |= 134221824));
      return t;
    }
    return (
      (e = ma(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function cu(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function ko(e, t, l, a, n) {
    return (
      gn(t),
      (l = Do(e, t, l, a, void 0, n)),
      (a = Co()),
      e !== null && !pt
        ? (Ao(e, t, n), Sa(e, t, n))
        : (Oe && a && dr(t), (t.flags |= 1), _t(e, t, l, n), t.child)
    );
  }
  function em(e, t, l, a, n, i) {
    return (
      gn(t),
      (t.updateQueue = null),
      (l = ah(t, a, l, n)),
      lh(e),
      (a = Co()),
      e !== null && !pt
        ? (Ao(e, t, i), Sa(e, t, i))
        : (Oe && a && dr(t), (t.flags |= 1), _t(e, t, l, i), t.child)
    );
  }
  function tm(e, t, l, a, n) {
    if ((gn(t), t.stateNode === null)) {
      var i = In,
        f = l.contextType;
      (typeof f == "object" && f !== null && (i = wt(f)),
        (i = new l(a, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Ko),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = a),
        (i.state = t.memoizedState),
        (i.refs = {}),
        Eo(t),
        (f = l.contextType),
        (i.context = typeof f == "object" && f !== null ? wt(f) : In),
        (i.state = t.memoizedState),
        (f = l.getDerivedStateFromProps),
        typeof f == "function" && (Zo(t, l, f, a), (i.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((f = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          f !== i.state && Ko.enqueueReplaceState(i, i.state, null),
          ai(t, a, i, n),
          li(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      i = t.stateNode;
      var h = t.memoizedProps,
        p = Rn(l, h);
      i.props = p;
      var O = i.context,
        U = l.contextType;
      ((f = In), typeof U == "object" && U !== null && (f = wt(U)));
      var Y = l.getDerivedStateFromProps;
      ((U =
        typeof Y == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (h = t.pendingProps !== h),
        U ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((h || O !== f) && Gh(t, i, a, f)),
        (Ha = !1));
      var x = t.memoizedState;
      ((i.state = x),
        ai(t, a, i, n),
        li(),
        (O = t.memoizedState),
        h || x !== O || Ha
          ? (typeof Y == "function" && (Zo(t, l, Y, a), (O = t.memoizedState)),
            (p = Ha || qh(t, l, p, a, x, O, f))
              ? (U ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = O)),
            (i.props = a),
            (i.state = O),
            (i.context = f),
            (a = p))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((i = t.stateNode),
        _o(e, t),
        (f = t.memoizedProps),
        (U = Rn(l, f)),
        (i.props = U),
        (Y = t.pendingProps),
        (x = i.context),
        (O = l.contextType),
        (p = In),
        typeof O == "object" && O !== null && (p = wt(O)),
        (h = l.getDerivedStateFromProps),
        (O =
          typeof h == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((f !== Y || x !== p) && Gh(t, i, a, p)),
        (Ha = !1),
        (x = t.memoizedState),
        (i.state = x),
        ai(t, a, i, n),
        li());
      var j = t.memoizedState;
      f !== Y ||
      x !== j ||
      Ha ||
      (e !== null && e.dependencies !== null && vr(e.dependencies))
        ? (typeof h == "function" && (Zo(t, l, h, a), (j = t.memoizedState)),
          (U =
            Ha ||
            qh(t, l, U, a, x, j, p) ||
            (e !== null && e.dependencies !== null && vr(e.dependencies)))
            ? (O ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(a, j, p),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(a, j, p)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (f === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (f === e.memoizedProps && x === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = j)),
          (i.props = a),
          (i.state = j),
          (i.context = p),
          (a = U))
        : (typeof i.componentDidUpdate != "function" ||
            (f === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (f === e.memoizedProps && x === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (i = a),
      cu(e, t),
      (a = (t.flags & 128) !== 0),
      i || a
        ? ((i = t.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = _n(t, e.child, null, n)),
              (t.child = _n(t, null, l, n)))
            : _t(e, t, l, n),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = Sa(e, t, n)),
      e
    );
  }
  function lm(e, t, l, a) {
    return (mn(), (t.flags |= 256), _t(e, t, l, a), t.child);
  }
  var Fo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Wo(e) {
    return { baseLanes: e, cachePool: Zd() };
  }
  function Io(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= ol), e);
  }
  function am(e, t, l) {
    var a = t.pendingProps,
      n = !1,
      i = (t.flags & 128) !== 0,
      f;
    if (
      ((f = i) ||
        (f =
          e !== null && e.memoizedState === null ? !1 : (Ht.current & 2) !== 0),
      f && ((n = !0), (t.flags &= -129)),
      (f = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Oe) {
        if (
          (n ? qa(t) : Ga(),
          (e = lt)
            ? ((e = Nv(e, Sl)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Ca !== null ? { id: $l, overflow: kl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Hd(e)),
                (l.return = t),
                (t.child = l),
                (Ot = t),
                (lt = null)))
            : (e = null),
          e === null)
        )
          throw ja(t);
        return (If(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      return (
        (i = a.children),
        (a = a.fallback),
        n
          ? (Ga(),
            (n = t.mode),
            (i = Ur({ mode: "hidden", children: i }, n)),
            (a = hn(a, n, l, null)),
            (i.return = t),
            (a.return = t),
            (i.sibling = a),
            (t.child = i),
            (a = t.child),
            (a.memoizedState = Wo(l)),
            (a.childLanes = Io(e, f, l)),
            (t.memoizedState = Fo),
            ci(null, a))
          : (qa(t), Po(t, i))
      );
    }
    var h = e.memoizedState;
    if (h !== null) {
      var p = h.dehydrated;
      if (p !== null) return e1(e, t, i, f, a, p, h, l);
    }
    return n
      ? (Ga(),
        (n = a.fallback),
        (i = t.mode),
        (h = e.child),
        (p = h.sibling),
        (a = ma(h, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = h.subtreeFlags & 1206910976),
        p !== null ? (n = ma(p, n)) : ((n = hn(n, i, l, null)), (n.flags |= 2)),
        (n.return = t),
        (a.return = t),
        (a.sibling = n),
        (t.child = a),
        ci(null, a),
        (a = t.child),
        (n = e.child.memoizedState),
        n === null
          ? (n = Wo(l))
          : ((i = n.cachePool),
            i !== null
              ? ((h = yt._currentValue),
                (i = i.parent !== h ? { parent: h, pool: h } : i))
              : (i = Zd()),
            (n = { baseLanes: n.baseLanes | l, cachePool: i })),
        (a.memoizedState = n),
        (a.childLanes = Io(e, f, l)),
        (t.memoizedState = Fo),
        ci(e.child, a))
      : (qa(t),
        (l = e.child),
        (e = l.sibling),
        (l = ma(l, { mode: "visible", children: a.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((f = t.deletions),
          f === null ? ((t.deletions = [e]), (t.flags |= 16)) : f.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function Po(e, t) {
    return (
      (t = Ur({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Ur(e, t) {
    return ((e = Ft(22, e, null, t)), (e.lanes = 0), e);
  }
  function Hr(e, t, l) {
    return (
      _n(t, e.child, null, l),
      (e = Po(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function e1(e, t, l, a, n, i, f, h) {
    if (l)
      return t.flags & 256
        ? (qa(t), (t.flags &= -257), Hr(e, t, h))
        : t.memoizedState !== null
          ? (Ga(), (t.child = e.child), (t.flags |= 128), null)
          : (Ga(),
            (i = n.fallback),
            (f = t.mode),
            (n = Ur({ mode: "visible", children: n.children }, f)),
            (i = hn(i, f, h, null)),
            (i.flags |= 2),
            (n.return = t),
            (i.return = t),
            (n.sibling = i),
            (t.child = n),
            _n(t, e.child, null, h),
            (n = t.child),
            (n.memoizedState = Wo(h)),
            (n.childLanes = Io(e, a, h)),
            (t.memoizedState = Fo),
            ci(null, n));
    if ((qa(t), If(i))) {
      if (((a = i.nextSibling && i.nextSibling.dataset), a)) var p = a.dgst;
      return (
        (a = p),
        a !== "" &&
          ((n = Error(c(419))),
          (n.stack = ""),
          (n.digest = a),
          Fu({ value: n, source: null, stack: null })),
        Hr(e, t, h)
      );
    }
    if ((pt || yn(e, t, h, !1), (a = (h & e.childLanes) !== 0), pt || a)) {
      if (Ya.current !== null) return Hr(e, t, h);
      if (
        ((a = Pe), a !== null && ((n = qe(a, h)), n !== 0 && n !== f.retryLane))
      )
        throw ((f.retryLane = n), dn(e, n), el(a, e, n), $o);
      return (Wf(i) || ec(), Hr(e, t, h));
    }
    return Wf(i)
      ? ((t.flags |= 192), (t.child = e.child), null)
      : ((e = f.treeContext),
        (lt = _l(i.nextSibling)),
        (Ot = t),
        (Oe = !0),
        (Aa = null),
        (Sl = !1),
        e !== null && Yd(t, e),
        (t = Po(t, n.children)),
        (t.flags |= 134221824),
        t);
  }
  function nm(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), mr(e.return, t, l));
  }
  function um(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      (l !== null && Tr(l) === null && (t = e), (e = e.sibling));
    }
    return t;
  }
  function Lr(e, t, l, a, n, i) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: i,
        })
      : ((f.isBackwards = t),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = a),
        (f.tail = l),
        (f.tailMode = n),
        (f.treeForkCount = i));
  }
  function ef(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      ((t.sibling = e.child), (e.child = t), (t = l));
    }
  }
  function tf(e, t, l) {
    var a = t.pendingProps,
      n = a.revealOrder,
      i = a.tail;
    a = a.children;
    var f = Ht.current;
    if (t.flags & 128) return (ni(t, f), null);
    var h = (f & 2) !== 0;
    if (
      (h ? ((f = (f & 1) | 2), (t.flags |= 128)) : (f &= 1),
      ni(t, f),
      n === "backwards" && e !== null
        ? (ef(e), _t(e, t, a, l), ef(e))
        : _t(e, t, a, l),
      (a = Oe ? ku : 0),
      !h && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && nm(e, l, t);
        else if (e.tag === 19) nm(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "backwards":
        ((l = um(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null), ef(t)),
          Lr(t, !0, n, null, i, a));
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (((e = n.alternate), e !== null && Tr(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
        }
        Lr(t, !0, l, null, i, a);
        break;
      case "together":
        Lr(t, !1, null, null, void 0, a);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        ((l = um(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Lr(t, !1, n, l, i, a));
    }
    return t.child;
  }
  function im(e, t, l) {
    var a = t.pendingProps;
    return (wa(t, t.type, a.value), _t(e, t, a.children, l), t.child);
  }
  function Sa(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Za |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((yn(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(c(153));
    if (t.child !== null) {
      for (
        e = t.child, l = ma(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = ma(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function lf(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && vr(e)));
  }
  function t1(e, t, l) {
    switch (t.tag) {
      case 3:
        (Hn(t, t.stateNode.containerInfo),
          wa(t, yt, e.memoizedState.cache),
          mn());
        break;
      case 27:
      case 5:
        Ml(t);
        break;
      case 4:
        Hn(t, t.stateNode.containerInfo);
        break;
      case 10:
        wa(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), zo(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (qa(t), (t.flags |= 128), null);
          a = yn(e, t, l, !1);
          var n = t.child.childLanes;
          return a || (l & n) !== 0
            ? am(e, t, l)
            : (qa(t), (e = Sa(e, t, l)), e !== null ? e.sibling : null);
        }
        qa(t);
        break;
      case 19:
        if (t.flags & 128) return tf(e, t, l);
        if (
          ((n = (e.flags & 128) !== 0),
          (a = (l & t.childLanes) !== 0),
          a || (yn(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
          n)
        ) {
          if (a) return tf(e, t, l);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          ni(t, Ht.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), Wh(e, t, l, t.pendingProps));
      case 24:
        wa(t, yt, e.memoizedState.cache);
    }
    return Sa(e, t, l);
  }
  function rm(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) pt = !0;
      else {
        if (!lf(e, l) && (t.flags & 128) === 0) return ((pt = !1), t1(e, t, l));
        pt = (e.flags & 131072) !== 0;
      }
    else ((pt = !1), Oe && (t.flags & 1048576) !== 0 && Bd(t, ku, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = Sn(t.elementType)), (t.type = e), typeof e == "function"))
            co(e)
              ? ((a = Rn(e, a)), (t.tag = 1), (t = tm(null, t, e, a, l)))
              : ((t.tag = 0), (t = ko(null, t, e, a, l)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === q) {
                ((t.tag = 11), (t = $h(null, t, e, a, l)));
                break e;
              } else if (n === re) {
                ((t.tag = 14), (t = kh(null, t, e, a, l)));
                break e;
              } else if (n === Xe) {
                ((t.tag = 10), (t.type = e), (t = im(null, t, l)));
                break e;
              }
            }
            throw ((t = De(e) || e), Error(c(306, t, "")));
          }
        }
        return t;
      case 0:
        return ko(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((a = t.type), (n = Rn(a, t.pendingProps)), tm(e, t, a, n, l));
      case 3:
        e: {
          if ((Hn(t, t.stateNode.containerInfo), e === null))
            throw Error(c(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          ((n = i.element), _o(e, t), ai(t, a, null, l));
          var f = t.memoizedState;
          if (
            ((a = f.cache),
            wa(t, yt, a),
            a !== i.cache && yo(t, [yt], l, !0),
            li(),
            (a = f.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: a, isDehydrated: !1, cache: f.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = lm(e, t, a, l);
              break e;
            } else if (a !== n) {
              ((n = gl(Error(c(424)), t)), Fu(n), (t = lm(e, t, a, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  lt = _l(e.firstChild),
                  Ot = t,
                  Oe = !0,
                  Aa = null,
                  Sl = !0,
                  l = Wd(t, null, a, l),
                  t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((mn(), a === n)) {
              t = Sa(e, t, l);
              break e;
            }
            _t(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          cu(e, t),
          e === null
            ? (l = Av(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : Oe || (t.stateNode = sv(t.type, t.pendingProps, ql.current, t))
            : (t.memoizedState = Av(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Ml(t),
          e === null &&
            Oe &&
            ((a = t.stateNode = Ov(t.type, t.pendingProps, ql.current)),
            (Ot = t),
            (Sl = !0),
            (n = lt),
            ka(t.type) ? ((Pf = n), (lt = _l(a.firstChild))) : (lt = n)),
          _t(e, t, t.pendingProps.children, l),
          cu(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Oe &&
            ((n = a = lt) &&
              ((a = k1(a, t.type, t.pendingProps, Sl)),
              a !== null
                ? ((t.stateNode = a),
                  (Ot = t),
                  (lt = _l(a.firstChild)),
                  (Sl = !1),
                  (n = !0))
                : (n = !1)),
            n || ja(t)),
          Ml(t),
          (n = t.type),
          (i = t.pendingProps),
          (f = e !== null ? e.memoizedProps : null),
          (a = i.children),
          Qf(n, i) ? (a = null) : f !== null && Qf(n, f) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((n = Do(e, t, Qg, null, null, l)), (xu._currentValue = n)),
          cu(e, t),
          _t(e, t, a, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            Oe &&
            ((e = l = lt) &&
              ((l = F1(l, t.pendingProps, Sl)),
              l !== null
                ? ((t.stateNode = l), (Ot = t), (lt = null), (e = !0))
                : (e = !1)),
            e || ja(t)),
          null
        );
      case 13:
        return am(e, t, l);
      case 4:
        return (
          Hn(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = _n(t, null, a, l)) : _t(e, t, a, l),
          t.child
        );
      case 11:
        return $h(e, t, t.type, t.pendingProps, l);
      case 7:
        return ((a = t.pendingProps), cu(e, t), _t(e, t, a, l), t.child);
      case 8:
        return (_t(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (_t(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return im(e, t, l);
      case 9:
        return (
          (n = t.type._context),
          (a = t.pendingProps.children),
          gn(t),
          (n = wt(n)),
          (a = a(n)),
          (t.flags |= 1),
          _t(e, t, a, l),
          t.child
        );
      case 14:
        return kh(e, t, t.type, t.pendingProps, l);
      case 15:
        return Fh(e, t, t.type, t.pendingProps, l);
      case 19:
        return tf(e, t, l);
      case 31:
        return Pg(e, t, l);
      case 22:
        return Wh(e, t, l, t.pendingProps);
      case 24:
        return (
          gn(t),
          (a = wt(yt)),
          e === null
            ? ((n = bo()),
              n === null &&
                ((n = Pe),
                (i = go()),
                (n.pooledCache = i),
                i.refCount++,
                i !== null && (n.pooledCacheLanes |= l),
                (n = i)),
              (t.memoizedState = { parent: a, cache: n }),
              Eo(t),
              wa(t, yt, n))
            : ((e.lanes & l) !== 0 && (_o(e, t), ai(t, null, null, l), li()),
              (n = e.memoizedState),
              (i = t.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (t.memoizedState = n),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = n),
                  wa(t, yt, a))
                : ((a = i.cache),
                  wa(t, yt, a),
                  a !== n.cache && yo(t, [yt], l, !0))),
          _t(e, t, t.pendingProps.children, l),
          t.child
        );
      case 30:
        return (
          t.stateNode === null &&
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (a = t.pendingProps),
          a.name != null && a.name !== "auto"
            ? (t.flags |= e === null ? 18882560 : 18874368)
            : Oe && dr(t),
          e !== null && e.memoizedProps.name !== a.name
            ? (t.flags |= 4194816)
            : cu(e, t),
          _t(e, t, a.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Ea(e) {
    e.flags |= 4;
  }
  function af(e, t, l, a, n) {
    var i;
    if (
      ((i = (e.mode & 32) !== 0) &&
        (i =
          l === null
            ? Hv(t, a)
            : Hv(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
      i)
    ) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vm()) e.flags |= 8192;
        else throw ((En = br), So);
    } else e.flags &= -16777217;
  }
  function cm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Lv(t)))
      if (Vm()) e.flags |= 8192;
      else throw ((En = br), So);
  }
  function Br(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? ce() : 536870912), (e.lanes |= t), (hu |= t)));
  }
  function oi(e, t) {
    if (!Oe)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
      }
  }
  function at(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 1206910976),
          (a |= n.flags & 1206910976),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null; )
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = e),
          (n = n.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = l), t);
  }
  function l1(e, t, l) {
    var a = t.pendingProps;
    switch ((so(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (at(t), null);
      case 1:
        return (at(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          ga(yt),
          Na(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            (tu(t)
              ? Ea(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), mo())),
          at(t),
          null
        );
      case 26:
        var n = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (Ea(t),
              i !== null ? (at(t), cm(t, i)) : (at(t), af(t, n, null, a, l)))
            : i
              ? i !== e.memoizedState
                ? (Ea(t), at(t), cm(t, i))
                : (at(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && Ea(t),
                at(t),
                af(t, n, e, a, l)),
          null
        );
      case 27:
        if (
          (Gl(t),
          (l = ql.current),
          (n = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && Ea(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(c(166));
            return (at(t), (t.subtreeFlags &= -33554433), null);
          }
          ((e = ml.current),
            tu(t) ? qd(t) : ((e = Ov(n, a, l)), (t.stateNode = e), Ea(t)));
        }
        return (at(t), (t.subtreeFlags &= -33554433), null);
      case 5:
        if ((Gl(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && Ea(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(c(166));
            return (at(t), (t.subtreeFlags &= -33554433), null);
          }
          if (((i = ml.current), tu(t))) qd(t);
          else {
            var f = Si(ql.current);
            switch (i) {
              case 1:
                i = f.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                i = f.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    i = f.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    i = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((i = f.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof a.is == "string"
                        ? f.createElement("select", { is: a.is })
                        : f.createElement("select")),
                      a.multiple
                        ? (i.multiple = !0)
                        : a.size && (i.size = a.size));
                    break;
                  default:
                    i =
                      typeof a.is == "string"
                        ? f.createElement(n, { is: a.is })
                        : f.createElement(n);
                }
            }
            ((i[rt] = t), (i[ot] = a));
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6) i.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                ((f.child.return = f), (f = f.child));
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t) break e;
                f = f.return;
              }
              ((f.sibling.return = f.return), (f = f.sibling));
            }
            t.stateNode = i;
            e: switch ((Bt(i, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ea(t);
          }
        }
        return (
          at(t),
          (t.subtreeFlags &= -33554433),
          af(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && Ea(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(c(166));
          if (((e = ql.current), tu(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (a = null),
              (n = Ot),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((e[rt] = t),
              (e = !!(
                e.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                rv(e.nodeValue, l)
              )),
              e || ja(t, !0));
          } else
            ((e = Si(e).createTextNode(a)), (e[rt] = t), (t.stateNode = e));
        }
        return (at(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = tu(t)), l !== null)) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(c(557));
              e[rt] = t;
            } else
              (mn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (at(t), (e = !1));
          } else
            ((l = mo()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (il(t), t) : (il(t), null);
          if ((t.flags & 128) !== 0) throw Error(c(558));
        }
        return (at(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((n = tu(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(c(318));
              if (
                ((n = t.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(c(317));
              n[rt] = t;
            } else
              (mn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (at(t), (n = !1));
          } else
            ((n = mo()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return t.flags & 256 ? (il(t), t) : (il(t), null);
        }
        return (
          il(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = a !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((a = t.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (i = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (i = a.memoizedState.cachePool.pool),
                i !== n && (a.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              Br(t, t.updateQueue),
              at(t),
              null)
        );
      case 4:
        return (
          Na(),
          e === null && Yf(t.stateNode.containerInfo),
          (t.flags |= 67108864),
          at(t),
          null
        );
      case 10:
        return (ga(t.type), at(t), null);
      case 19:
        if ((Oo(t), (a = t.memoizedState), a === null)) return (at(t), null);
        if (((n = (t.flags & 128) !== 0), (i = a.rendering), i === null))
          if (n) oi(a, !1);
          else {
            if (ht !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((i = Tr(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      oi(a, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      Br(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;
                  )
                    (Ud(l, e), (l = l.sibling));
                  return (
                    ni(t, (Ht.current & 1) | 2),
                    Oe && va(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              Qt() > Fr &&
              ((t.flags |= 128), (n = !0), oi(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = Tr(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Br(t, e),
                oi(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !i.alternate &&
                  !Oe)
              )
                return (at(t), null);
            } else
              2 * Qt() - a.renderingStartTime > Fr &&
                l !== 536870912 &&
                ((t.flags |= 128), (n = !0), oi(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = a.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (a.last = i));
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return (
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = Qt()),
            (e.sibling = null),
            (i = Ht.current),
            (i = n ? (i & 1) | 2 : i & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Oe
              ? ni(t, i)
              : ((l = i), We(Ut, t), We(Ht, l), Vt === null && (Vt = t)),
            Oe && va(t, a.treeForkCount),
            e
          );
        }
        return (at(t), null);
      case 22:
      case 23:
        return (
          il(t),
          xo(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (at(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : at(t),
          (l = t.updateQueue),
          l !== null && Br(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== l && (t.flags |= 2048),
          e !== null && nt(bn),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          ga(yt),
          at(t),
          null
        );
      case 25:
        return null;
      case 30:
        return ((t.flags |= 33554432), at(t), null);
    }
    throw Error(c(156, t.tag));
  }
  function a1(e, t) {
    switch ((so(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          ga(yt),
          Na(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Gl(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((il(t), t.alternate === null)) throw Error(c(340));
          mn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (il(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(c(340));
          mn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (
          Oo(t),
          (e = t.flags),
          e & 65536
            ? ((t.flags = (e & -65537) | 128),
              (e = t.memoizedState),
              e !== null && ((e.rendering = null), (e.tail = null)),
              (t.flags |= 4),
              t)
            : null
        );
      case 4:
        return (Na(), null);
      case 10:
        return (ga(t.type), null);
      case 22:
      case 23:
        return (
          il(t),
          xo(),
          e !== null && nt(bn),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (ga(yt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function om(e, t) {
    switch ((so(t), t.tag)) {
      case 3:
        (ga(yt), Na());
        break;
      case 26:
      case 27:
      case 5:
        Gl(t);
        break;
      case 4:
        Na();
        break;
      case 31:
        t.memoizedState !== null && il(t);
        break;
      case 13:
        il(t);
        break;
      case 19:
        Oo(t);
        break;
      case 10:
        ga(t.type);
        break;
      case 22:
      case 23:
        (il(t), xo(), e !== null && nt(bn));
        break;
      case 24:
        ga(yt);
    }
  }
  function fi(e, t) {
    try {
      var l = t.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create,
              f = l.inst;
            ((a = i()), (f.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (h) {
      ke(t, t.return, h);
    }
  }
  function Va(e, t, l) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst,
              h = f.destroy;
            if (h !== void 0) {
              ((f.destroy = void 0), (n = t));
              var p = l,
                O = h;
              try {
                O();
              } catch (U) {
                ke(n, p, U);
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (U) {
      ke(t, t.return, U);
    }
  }
  function fm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Pd(t, l);
      } catch (a) {
        ke(e, e.return, a);
      }
    }
  }
  function sm(e, t, l) {
    ((l.props = Rn(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      ke(e, t, a);
    }
  }
  function Fl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode,
              i = da(e.memoizedProps, n);
            ((n.ref === null || n.ref.name !== i) && (n.ref = pv(i)),
              (a = n.ref));
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new sl(e);
              (v(e.child, !1, J1, f, void 0, void 0), (e.stateNode = f));
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
      }
    } catch (h) {
      ke(e, t, h);
    }
  }
  function Lt(e, t) {
    var l = e.ref,
      a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          ke(e, t, n);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          ke(e, t, n);
        }
      else l.current = null;
  }
  function Yr(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    )
      for (var l = 0; l < t.length; l++) Rv(e.stateNode, t[l]);
  }
  function dm(e) {
    for (
      var t = e.return;
      t !== null && (uf(t) && Rv(e.stateNode, t.stateNode), !nf(t));
    )
      t = t.return;
  }
  function si(e) {
    for (
      var t = e.return;
      t !== null && (uf(t) && $1(e.stateNode, t.stateNode), !nf(t));
    )
      t = t.return;
  }
  function nf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function uf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function rf(e) {
    var t = e.type,
      l = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      ke(e, e.return, n);
    }
  }
  function cf(e, t, l) {
    try {
      var a = e.stateNode;
      (M1(a, e.type, l, t), (a[ot] = t));
    } catch (n) {
      ke(e, e.return, n);
    }
  }
  function hm(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && ka(e.type)) ||
      e.tag === 4
    );
  }
  function of(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || hm(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && ka(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ff(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(n, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            t.appendChild(n),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = Jl)),
        Yr(e, a),
        (Ge = !0));
    else if (
      n !== 4 &&
      (n === 27 &&
        (Yr(e, a), (a = null), ka(e.type) && ((l = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    )
      for (ff(e, t, l, a), e = e.sibling; e !== null; )
        (ff(e, t, l, a), (e = e.sibling));
  }
  function qr(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t ? l.insertBefore(n, t) : l.appendChild(n),
        Yr(e, a),
        (Ge = !0));
    else if (
      n !== 4 &&
      (n === 27 && (Yr(e, a), (a = null), ka(e.type) && (l = e.stateNode)),
      (e = e.child),
      e !== null)
    )
      for (qr(e, t, l, a), e = e.sibling; e !== null; )
        (qr(e, t, l, a), (e = e.sibling));
  }
  function mm(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      (Bt(t, a, l), (t[rt] = e), (t[ot] = l));
    } catch (i) {
      ke(e, e.return, i);
    }
  }
  var Gr = !1,
    rl = null;
  function vm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Gr = !0);
  }
  var Wl = null;
  function ym() {
    var e = Wl;
    return ((Wl = null), e);
  }
  var Wt = 0;
  function ou(e, t, l, a, n) {
    return ((Wt = 0), gm(e.child, t, l, a, n));
  }
  function gm(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = Jf(f);
          (a.push(h), h.view && (i = !0));
        } else i || (Jf(f).view && (i = !0));
        ((Gr = !0), yv(f, Wt === 0 ? t : t + "_" + Wt, l), Wt++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && n) || (gm(e.child, t, l, a, n) && (i = !0)));
      e = e.sibling;
    }
    return i;
  }
  function Il(e, t) {
    for (; e !== null; )
      (e.tag === 5
        ? gv(e.stateNode, e.memoizedProps)
        : (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && t) || Il(e.child, t)),
        (e = e.sibling));
  }
  function Vr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (Vr(e),
          e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
        ) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(c(544));
          var l = t.name;
          ((t = ha(t.default, t.share)),
            t !== "none" && (ou(e, l, t, null, !1) || Il(e.child, !1)));
        }
        e = e.sibling;
      }
  }
  function sf(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode,
        a = e.memoizedProps,
        n = da(a, l),
        i = ha(a.default, l.paired ? a.share : a.enter);
      i !== "none"
        ? ou(e, n, i, null, !1)
          ? (Vr(e), l.paired || t || gu(e, a.onEnter))
          : Il(e.child, !1)
        : Vr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (sf(e, t), (e = e.sibling));
    else Vr(e);
  }
  function df(e) {
    if (rl !== null && rl.size !== 0) {
      var t = rl;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps,
                a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = ha(l.default, l.share);
                  if (
                    (i !== "none" &&
                      (ou(e, a, i, null, !1)
                        ? ((i = e.stateNode),
                          (n.paired = i),
                          (i.paired = n),
                          gu(e, l.onShare))
                        : Il(e.child, !1)),
                    t.delete(a),
                    t.size === 0)
                  )
                    break;
                }
              }
            }
            df(e);
          }
          e = e.sibling;
        }
    }
  }
  function hf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps,
        l = da(t, e.stateNode),
        a = rl !== null ? rl.get(l) : void 0,
        n = ha(t.default, a !== void 0 ? t.share : t.exit);
      (n !== "none" &&
        (ou(e, l, n, null, !1)
          ? a !== void 0
            ? ((n = e.stateNode),
              (a.paired = n),
              (n.paired = a),
              rl.delete(l),
              gu(e, t.onShare))
            : gu(e, t.onExit)
          : Il(e.child, !1)),
        rl !== null && df(e));
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (hf(e), (e = e.sibling));
    else rl !== null && df(e);
  }
  function pm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          l = da(t, e.stateNode);
        ((t = ha(t.default, t.update)),
          (e.flags &= -5),
          t !== "none" && ou(e, l, t, (e.memoizedState = []), !1));
      } else (e.subtreeFlags & 33554432) !== 0 && pm(e);
      e = e.sibling;
    }
  }
  function mf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && ((t.paired = null), Il(e.child, !1));
          }
          mf(e);
        }
        e = e.sibling;
      }
  }
  function Xr(e) {
    if (e.tag === 30) ((e.stateNode.paired = null), Il(e.child, !1), mf(e));
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (Xr(e), (e = e.sibling));
    else mf(e);
  }
  function bm(e) {
    for (e = e.child; e !== null; )
      (e.tag === 30
        ? Il(e.child, !1)
        : (e.subtreeFlags & 33554432) !== 0 && bm(e),
        (e = e.sibling));
  }
  function vf(e, t, l, a, n, i, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var p = t.stateNode;
        if (i !== null && Wt < i.length) {
          var O = i[Wt],
            U = Jf(p);
          (O.view || U.view) && (h = !0);
          var Y;
          if ((Y = (e.flags & 4) === 0))
            if (U.clip) Y = !0;
            else {
              Y = O.rect;
              var x = U.rect;
              Y =
                Y.y !== x.y ||
                Y.x !== x.x ||
                Y.height !== x.height ||
                Y.width !== x.width;
            }
          (Y && (e.flags |= 4),
            U.abs
              ? (U = !O.abs)
              : ((O = O.rect),
                (U = U.rect),
                (U = O.height !== U.height || O.width !== U.width)),
            U && (e.flags |= 32));
        } else e.flags |= 32;
        ((e.flags & 4) !== 0 && yv(p, Wt === 0 ? l : l + "_" + Wt, n),
          (h && (e.flags & 4) !== 0) ||
            (Wl === null && (Wl = []),
            Wl.push(p, Wt === 0 ? a : a + "_" + Wt, t.memoizedProps)),
          Wt++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          (t.tag === 30 && f
            ? (e.flags |= t.flags & 32)
            : vf(e, t.child, l, a, n, i, f) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Sm(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps,
          a = e.stateNode,
          n = da(l, a),
          i = ha(l.default, l.update),
          f;
        ((f = e.memoizedState), (e.memoizedState = null), (a = e));
        var h = e.child;
        ((Wt = 0),
          (n = vf(a, h, n, n, i, f, !1)),
          (e.flags & 4) !== 0 && n && gu(e, l.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && Sm(e);
      e = e.sibling;
    }
  }
  var Mt = !1,
    Ke = !1,
    Pl = !1,
    yf = !1,
    Em = typeof WeakSet == "function" ? WeakSet : Set,
    Dt = null,
    ea = !1,
    di = !1,
    Qr = !1,
    gf = !1;
  function n1(e, t, l) {
    if (((e = e.containerInfo), (Vf = zu), (e = Nd(e)), to(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset,
              f = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, f.nodeType);
            } catch {
              a = null;
              break e;
            }
            var h = 0,
              p = -1,
              O = -1,
              U = 0,
              Y = 0,
              x = e,
              j = null;
            t: for (;;) {
              for (
                var K;
                x !== a || (i !== 0 && x.nodeType !== 3) || (p = h + i),
                  x !== f || (n !== 0 && x.nodeType !== 3) || (O = h + n),
                  x.nodeType === 3 && (h += x.nodeValue.length),
                  (K = x.firstChild) !== null;
              )
                ((j = x), (x = K));
              for (;;) {
                if (x === e) break t;
                if (
                  (j === a && ++U === i && (p = h),
                  j === f && ++Y === n && (O = h),
                  (K = x.nextSibling) !== null)
                )
                  break;
                ((x = j), (j = x.parentNode));
              }
              x = K;
            }
            a = p === -1 || O === -1 ? null : { start: p, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Xf = { focusedElem: e, selectionRange: a },
        zu = !1,
        l = (l & 335544064) === l,
        Dt = t,
        t = l ? 9270 : 1024;
      Dt !== null;
    ) {
      if (((e = Dt), l && ((a = e.deletions), a !== null)))
        for (i = 0; i < a.length; i++) l && hf(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0) (l && vm(e), Zr(l));
      else {
        if (e.tag === 22) {
          if (((a = e.alternate), e.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && l && hf(a), Zr(l));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (l && vm(e), Zr(l));
            continue;
          }
        }
        ((a = e.child),
          (e.subtreeFlags & t) !== 0 && a !== null
            ? ((a.return = e), (Dt = a))
            : (l && pm(e), Zr(l)));
      }
    }
    rl = null;
  }
  function Zr(e) {
    for (; Dt !== null; ) {
      var t = Dt,
        l = e,
        a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
            var i = t.stateNode;
            try {
              var f = Rn(t.type, n);
              ((l = i.getSnapshotBeforeUpdate(f, a)),
                (i.__reactInternalSnapshotBeforeUpdate = l));
            } catch (h) {
              ke(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((a = t.stateNode.containerInfo), (l = a.nodeType), l === 9))
              Ff(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ff(a);
                  break;
                default:
                  a.textContent = "";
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
          l &&
            a !== null &&
            ((l = da(a.memoizedProps, a.stateNode)),
            (n = t.memoizedProps),
            (n = ha(n.default, n.update)),
            n !== "none" && ou(a, l, n, (a.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(c(163));
      }
      if (((a = t.sibling), a !== null)) {
        ((a.return = t.return), (Dt = a));
        break;
      }
      Dt = t.return;
    }
  }
  function _m(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (ta(e, l), a & 4 && fi(5, l));
        break;
      case 1:
        if ((ta(e, l), a & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (f) {
              ke(l, l.return, f);
            }
          else {
            var n = Rn(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (f) {
              ke(l, l.return, f);
            }
          }
        (a & 64 && fm(l), a & 512 && Fl(l, l.return));
        break;
      case 3:
        if ((ta(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Pd(e, t);
          } catch (f) {
            ke(l, l.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && mm(l);
      case 26:
      case 5:
        (ta(e, l), t === null && a & 4 && rf(l), a & 512 && Fl(l, l.return));
        break;
      case 12:
        ta(e, l);
        break;
      case 31:
        (ta(e, l), a & 4 && xm(e, l));
        break;
      case 13:
        (ta(e, l),
          a & 4 && zm(e, l),
          a & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = y1.bind(null, l)), W1(e, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || Mt), !a)) {
          var i = (t !== null && t.memoizedState !== null) || Ke;
          ((t = Mt),
            (n = Ke),
            (Mt = a),
            (Ke = i) && !n
              ? ((a = 2),
                (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                wl(e, l, a))
              : ta(e, l),
            (Mt = t),
            (Ke = n));
        }
        break;
      case 30:
        (ta(e, l), a & 512 && Fl(l, l.return));
        break;
      case 7:
        a & 512 && Fl(l, l.return);
      default:
        ta(e, l);
    }
  }
  function pf(e, t) {
    for (e = e.child; e !== null; ) (Tm(e, t), (e = e.sibling));
  }
  function Tm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var n = e.stateNode,
              i = e.memoizedProps.style,
              f = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display =
              f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (p) {
          ke(e, e.return, p);
        }
        bf(e, t);
        break;
      case 6:
        try {
          ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (Ge = !0));
        } catch (p) {
          ke(e, e.return, p);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? vv(h, !0) : vv(e.stateNode, !1);
        } catch (p) {
          ke(e, e.return, p);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && pf(e, t);
        break;
      default:
        pf(e, t);
    }
  }
  function bf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e,
            a = t;
          switch (l.tag) {
            case 4:
              Tm(l, a);
              break e;
            case 22:
              l.memoizedState === null && bf(l, a);
              break e;
            default:
              bf(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Rm(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Rm(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && Et(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var ct = null,
    It = !1;
  function Al(e, t, l) {
    for (l = l.child; l !== null; ) (Nm(e, t, l), (l = l.sibling));
  }
  function Nm(e, t, l) {
    if (Rt && typeof Rt.onCommitFiberUnmount == "function")
      try {
        Rt.onCommitFiberUnmount(Vl, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Ke || Lt(l, t),
          Al(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !Ke &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (Ke || Lt(l, t), si(l));
        var a = ct,
          n = It;
        (ka(l.type) && ((ct = l.stateNode), (It = !1)),
          Al(e, t, l),
          Mv(l.stateNode, l.type, l.memoizedProps),
          (ct = a),
          (It = n));
        break;
      case 5:
        (Ke || Lt(l, t), si(l));
      case 6:
        if (
          (l.tag === 6 && si(l),
          (a = ct),
          (n = It),
          (ct = null),
          Al(e, t, l),
          (ct = a),
          (It = n),
          ct !== null)
        )
          if (It)
            try {
              ((ct.nodeType === 9
                ? ct.body
                : ct.nodeName === "HTML"
                  ? ct.ownerDocument.body
                  : ct
              ).removeChild(l.stateNode),
                (Ge = !0));
            } catch (i) {
              ke(l, t, i);
            }
          else
            try {
              (ct.removeChild(l.stateNode), (Ge = !0));
            } catch (i) {
              ke(l, t, i);
            }
        break;
      case 18:
        ct !== null &&
          (It
            ? ((e = ct),
              mv(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              Ou(e))
            : mv(ct, l.stateNode));
        break;
      case 4:
        ((a = ct),
          (n = It),
          (ct = l.stateNode.containerInfo),
          (It = !0),
          Al(e, t, l),
          (ct = a),
          (It = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Va(2, l, t), Ke || Va(4, l, t), Al(e, t, l));
        break;
      case 1:
        (Ke ||
          (Lt(l, t),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && sm(l, t, a)),
          Al(e, t, l));
        break;
      case 21:
        Al(e, t, l);
        break;
      case 22:
        ((Ke = (a = Ke) || l.memoizedState !== null), Al(e, t, l), (Ke = a));
        break;
      case 30:
        (Lt(l, t), Al(e, t, l));
        break;
      case 7:
        (Ke || Lt(l, t), Al(e, t, l));
        break;
      default:
        Al(e, t, l);
    }
  }
  function xm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Ou(e);
      } catch (l) {
        ke(t, t.return, l);
      }
    }
  }
  function zm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Ou(e);
      } catch (l) {
        ke(t, t.return, l);
      }
  }
  function u1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Em()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Em()),
          t
        );
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Kr(e, t) {
    var l = u1(e);
    t.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = g1.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function $t(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n],
          f = e,
          h = t,
          p = h;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (ka(p.type)) {
                ((ct = p.stateNode), (It = !1));
                break e;
              }
              break;
            case 5:
              ((ct = p.stateNode), (It = !1));
              break e;
            case 3:
            case 4:
              ((ct = p.stateNode.containerInfo), (It = !0));
              break e;
          }
          p = p.return;
        }
        if (ct === null) throw Error(c(160));
        (Nm(f, h, i),
          (ct = null),
          (It = !1),
          (f = i.alternate),
          f !== null && (f.return = null),
          (i.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) (Om(t, e, l), (t = t.sibling));
  }
  var jl = null;
  function Om(e, t, l) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          n & 4 &&
          ((a = e.updateQueue), (a = a !== null ? a.events : null), a !== null)
        )
          for (var i = 0; i < a.length; i++) {
            var f = a[i];
            f.ref.impl = f.nextImpl;
          }
        ($t(t, e, l),
          kt(e),
          n & 4 && (Va(3, e, e.return), fi(3, e), Va(5, e, e.return)));
        break;
      case 1:
        ($t(t, e, l),
          kt(e),
          n & 512 && (Ke || a === null || Lt(a, a.return)),
          n & 64 &&
            Mt &&
            ((e = e.updateQueue),
            e !== null &&
              ((t = e.callbacks),
              t !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? t : l.concat(t))))));
        break;
      case 26:
        if (
          ((i = jl),
          $t(t, e, l),
          kt(e),
          n & 512 && (Ke || a === null || Lt(a, a.return)),
          n & 4)
        )
          if (
            ((n = a !== null ? a.memoizedState : null),
            (l = e.memoizedState),
            a === null)
          )
            if (l === null)
              if (e.stateNode === null)
                if (Mt)
                  e.stateNode = sv(e.type, e.memoizedProps, t.containerInfo, e);
                else {
                  e: {
                    ((t = e.type),
                      (l = e.memoizedProps),
                      (n = i.ownerDocument || i));
                    t: switch (t) {
                      case "title":
                        ((a = n.getElementsByTagName("title")[0]),
                          (!a ||
                            a[Ql] ||
                            a[rt] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = n.createElement(t)),
                            n.head.insertBefore(
                              a,
                              n.querySelector("head > title"),
                            )),
                          Bt(a, t, l),
                          (a[rt] = e),
                          Se(a),
                          (t = a));
                        break e;
                      case "link":
                        if (
                          (i = Uv("link", "href", n).get(t + (l.href || "")))
                        ) {
                          for (f = 0; f < i.length; f++)
                            if (
                              ((a = i[f]),
                              a.getAttribute("href") ===
                                (l.href == null || l.href === ""
                                  ? null
                                  : l.href) &&
                                a.getAttribute("rel") ===
                                  (l.rel == null ? null : l.rel) &&
                                a.getAttribute("title") ===
                                  (l.title == null ? null : l.title) &&
                                a.getAttribute("crossorigin") ===
                                  (l.crossOrigin == null
                                    ? null
                                    : l.crossOrigin))
                            ) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          Bt(a, t, l),
                          n.head.appendChild(a));
                        break;
                      case "meta":
                        if (
                          (i = Uv("meta", "content", n).get(
                            t + (l.content || ""),
                          ))
                        ) {
                          for (f = 0; f < i.length; f++)
                            if (
                              ((a = i[f]),
                              a.getAttribute("content") ===
                                (l.content == null ? null : "" + l.content) &&
                                a.getAttribute("name") ===
                                  (l.name == null ? null : l.name) &&
                                a.getAttribute("property") ===
                                  (l.property == null ? null : l.property) &&
                                a.getAttribute("http-equiv") ===
                                  (l.httpEquiv == null ? null : l.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (l.charSet == null ? null : l.charSet))
                            ) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          Bt(a, t, l),
                          n.head.appendChild(a));
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    ((a[rt] = e), Se(a), (t = a));
                  }
                  e.stateNode = t;
                }
              else Mt || as(i, e.type, e.stateNode);
            else e.stateNode = wv(i, l, e.memoizedProps);
          else
            n !== l
              ? (n === null
                  ? ((t = a.stateNode),
                    t === null || Ke || t.parentNode.removeChild(t))
                  : n.count--,
                l === null
                  ? Mt || as(i, e.type, e.stateNode)
                  : wv(i, l, e.memoizedProps))
              : l === null &&
                e.stateNode !== null &&
                cf(e, e.memoizedProps, a.memoizedProps);
        break;
      case 27:
        ($t(t, e, l),
          kt(e),
          n & 512 && (Ke || a === null || Lt(a, a.return)),
          a !== null && n & 4 && cf(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((i = Pl),
          (Pl = !1),
          $t(t, e, l),
          (Pl = i),
          kt(e),
          n & 512 && (Ke || a === null || Lt(a, a.return)),
          e.flags & 32)
        ) {
          t = e.stateNode;
          try {
            (Zn(t, ""), (Ge = !0));
          } catch (U) {
            ke(e, e.return, U);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((t = e.memoizedProps), cf(e, t, a !== null ? a.memoizedProps : t)),
          n & 1024 && (yf = !0));
        break;
      case 6:
        if (($t(t, e, l), kt(e), n & 4)) {
          if (e.stateNode === null) throw Error(c(162));
          ((t = e.memoizedProps), (l = e.stateNode));
          try {
            ((l.nodeValue = t), (Ge = !0));
          } catch (U) {
            ke(e, e.return, U);
          }
        }
        break;
      case 3:
        if (
          ((Ge = !1),
          (rc = null),
          (i = jl),
          (jl = Ei(t.containerInfo)),
          $t(t, e, l),
          (jl = i),
          kt(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Ou(t.containerInfo);
          } catch (U) {
            ke(e, e.return, U);
          }
        (yf && ((yf = !1), Mm(e)), (Ge = !1));
        break;
      case 4:
        ((n = Pl),
          (Pl = Mt),
          (a = ks()),
          (i = jl),
          (jl = Ei(e.stateNode.containerInfo)),
          $t(t, e, l),
          kt(e),
          (jl = i),
          Ge && di && (Qr = !0),
          (Ge = a),
          (Pl = n));
        break;
      case 12:
        ($t(t, e, l), kt(e));
        break;
      case 31:
        ($t(t, e, l),
          kt(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Kr(e, t))));
        break;
      case 13:
        ($t(t, e, l),
          kt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (kr = Qt()),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Kr(e, t))));
        break;
      case 22:
        ((i = e.memoizedState !== null),
          (f = a !== null && a.memoizedState !== null));
        var h = Mt,
          p = Ke,
          O = Pl;
        ((Mt = h || i),
          (Pl = O || i),
          (Ke = p || f),
          $t(t, e, l),
          (Ke = p),
          (Pl = O),
          (Mt = h),
          kt(e),
          n & 8192 &&
            ((t = e.stateNode),
            (t._visibility = i ? t._visibility & -2 : t._visibility | 1),
            !i ||
              a === null ||
              f ||
              Mt ||
              Ke ||
              ((t = f || Ke),
              (l = Mt),
              (a = Ke),
              (Mt = i || Mt),
              (Ke = t),
              Xa(e, 2),
              (Mt = l),
              (Ke = a)),
            (!i && Pl) || pf(e, i)),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null &&
              ((l = t.retryQueue),
              l !== null && ((t.retryQueue = null), Kr(e, l)))));
        break;
      case 19:
        ($t(t, e, l),
          kt(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Kr(e, t))));
        break;
      case 30:
        (n & 512 && (Ke || a === null || Lt(a, a.return)),
          (n = ks()),
          (i = di),
          (f = (l & 335544064) === l),
          (h = e.memoizedProps),
          (di = f && ha(h.default, h.update) !== "none"),
          $t(t, e, l),
          kt(e),
          f && a !== null && Ge && (e.flags |= 4),
          (di = i),
          (Ge = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (Ke || a === null || Lt(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = e));
      default:
        ($t(t, e, l), kt(e));
    }
  }
  function kt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (hm(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (uf(n)) {
            var i = n.stateNode;
            a === null ? (a = [i]) : a.push(i);
          }
          if (nf(n)) break;
          n = n.return;
        }
        var f = a;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var h = l.stateNode,
              p = of(e);
            qr(e, p, h, f);
            break;
          case 5:
            var O = l.stateNode;
            l.flags & 32 && (Zn(O, ""), (l.flags &= -33));
            var U = of(e);
            qr(e, U, O, f);
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo,
              x = of(e);
            ff(e, x, Y, f);
            break;
          default:
            throw Error(c(161));
        }
      } catch (j) {
        ke(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        (Mm(t),
          t.tag === 5 &&
            t.flags & 1024 &&
            ((t = t.stateNode), (zu = !0), t.reset(), (zu = !1)),
          (e = e.sibling));
      }
  }
  function fu(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; ) (Dm(t, e), (t = t.sibling));
    else Sm(t);
  }
  function Dm(e, t) {
    var l = e.alternate;
    if (l === null) sf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (((gf = ea = !1), ym(), fu(t, e), !ea && !Qr)) {
            if (((e = Wl), e !== null))
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                (gv(l, e[a + 2]),
                  (l = l.ownerDocument.documentElement),
                  l !== null &&
                    l.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((e = t.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.documentElement
                  : e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "" &&
                ((e.style.viewTransitionName = "none"),
                e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                e.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (gf = !0));
          }
          Wl = null;
          break;
        case 5:
          fu(t, e);
          break;
        case 4:
          ((a = ea), (ea = !1), fu(t, e), ea && (Qr = !0), (ea = a));
          break;
        case 22:
          e.memoizedState === null &&
            (l.memoizedState !== null ? sf(e, !1) : fu(t, e));
          break;
        case 30:
          ((a = ea), (n = ym()), (ea = !1), fu(t, e), ea && (e.flags |= 4));
          var i = e.memoizedProps,
            f = e.stateNode;
          ((t = da(i, f)), (f = da(l.memoizedProps, f)));
          var h = ha(i.default, i.update);
          (h === "none"
            ? (t = !1)
            : ((i = l.memoizedState),
              (l.memoizedState = null),
              (l = e.child),
              (Wt = 0),
              (t = vf(e, l, t, f, h, i, !0)),
              Wt !== (i === null ? 0 : i.length) && (e.flags |= 32)),
            (e.flags & 4) !== 0 && t
              ? (gu(e, e.memoizedProps.onUpdate), (Wl = n))
              : n !== null && (n.push.apply(n, Wl), (Wl = n)),
            (ea = (e.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          fu(t, e);
      }
  }
  function ta(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) (_m(e, t.alternate, t), (t = t.sibling));
  }
  function Xa(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e,
        a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Va(4, l, l.return), Xa(l, a));
          break;
        case 1:
          Lt(l, l.return);
          var n = l.stateNode;
          (typeof n.componentWillUnmount == "function" && sm(l, l.return, n),
            Xa(l, a));
          break;
        case 27:
          (a & 2) !== 0 && Mv(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (Lt(l, l.return), (l.tag !== 5 && l.tag !== 27) || si(l), Xa(l, a));
          break;
        case 6:
          si(l);
          break;
        case 26:
          (Lt(l, l.return),
            (n = l.stateNode),
            l.memoizedState !== null ||
              n === null ||
              Ke ||
              n.parentNode.removeChild(n),
            Xa(l, a));
          break;
        case 22:
          l.memoizedState === null && Xa(l, a);
          break;
        case 30:
          (Lt(l, l.return), Xa(l, a));
          break;
        case 7:
          Lt(l, l.return);
        default:
          Xa(l, a);
      }
      e = e.sibling;
    }
  }
  function wl(e, t, l) {
    for (
      l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child;
      t !== null;
    ) {
      var a = t.alternate,
        n = e,
        i = t,
        f = i.flags,
        h = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (wl(n, i, l), fi(4, i));
          break;
        case 1:
          if (
            (wl(n, i, l),
            (a = i),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (U) {
              ke(a, a.return, U);
            }
          if (((a = i), (n = a.updateQueue), n !== null)) {
            var p = a.stateNode;
            try {
              var O = n.shared.hiddenCallbacks;
              if (O !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < O.length; n++)
                  Id(O[n], p);
            } catch (U) {
              ke(a, a.return, U);
            }
          }
          (h && f & 64 && fm(i), Fl(i, i.return));
          break;
        case 27:
          (l & 2) !== 0 && mm(i);
        case 5:
          ((i.tag !== 5 && i.tag !== 27) || dm(i),
            wl(n, i, l),
            h && a === null && f & 4 && rf(i),
            Fl(i, i.return));
          break;
        case 6:
          dm(i);
          break;
        case 26:
          ((p = i.stateNode),
            i.memoizedState !== null ||
              p === null ||
              Mt ||
              as(Ei(p.ownerDocument), i.type, p),
            wl(n, i, l),
            h && a === null && f & 4 && rf(i),
            Fl(i, i.return));
          break;
        case 12:
          wl(n, i, l);
          break;
        case 31:
          (wl(n, i, l), h && f & 4 && xm(n, i));
          break;
        case 13:
          (wl(n, i, l), h && f & 4 && zm(n, i));
          break;
        case 22:
          (i.memoizedState === null && wl(n, i, l), Fl(i, i.return));
          break;
        case 30:
          (wl(n, i, l), Fl(i, i.return));
          break;
        case 7:
          Fl(i, i.return);
        default:
          wl(n, i, l);
      }
      t = t.sibling;
    }
  }
  function Sf(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && Wu(l)));
  }
  function Ef(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Wu(e)));
  }
  function El(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; ) (Cm(e, t, l, a), (t = t.sibling));
    else n && bm(t);
  }
  function Cm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null &&
      Xr(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (El(e, t, l, a), i & 2048 && fi(9, t));
        break;
      case 1:
        El(e, t, l, a);
        break;
      case 3:
        (El(e, t, l, a),
          n &&
            gf &&
            ((e = e.containerInfo),
            (e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            e.style.viewTransitionName === "root" &&
              (e.style.viewTransitionName = ""),
            (e = e.ownerDocument.documentElement),
            e !== null &&
              e.style.viewTransitionName === "none" &&
              (e.style.viewTransitionName = "")),
          i & 2048 &&
            ((i = null),
            t.alternate !== null && (i = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== i && (t.refCount++, i != null && Wu(i))));
        break;
      case 12:
        if (i & 2048) {
          (El(e, t, l, a), (i = t.stateNode));
          try {
            var f = t.memoizedProps,
              h = f.id,
              p = f.onPostCommit;
            typeof p == "function" &&
              p(
                h,
                t.alternate === null ? "mount" : "update",
                i.passiveEffectDuration,
                -0,
              );
          } catch (O) {
            ke(t, t.return, O);
          }
        } else El(e, t, l, a);
        break;
      case 31:
        El(e, t, l, a);
        break;
      case 13:
        El(e, t, l, a);
        break;
      case 23:
        break;
      case 22:
        ((f = t.stateNode),
          (h = t.alternate),
          t.memoizedState !== null
            ? (n && h !== null && h.memoizedState === null && Xr(h),
              f._visibility & 2 ? El(e, t, l, a) : hi(e, t))
            : (n && h !== null && h.memoizedState !== null && Xr(t),
              f._visibility & 2
                ? El(e, t, l, a)
                : ((f._visibility |= 2),
                  su(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1))),
          i & 2048 && Sf(h, t));
        break;
      case 24:
        (El(e, t, l, a), i & 2048 && Ef(t.alternate, t));
        break;
      case 30:
        (n &&
          ((i = t.alternate), i !== null && (Il(i.child, !0), Il(t.child, !0))),
          El(e, t, l, a));
        break;
      default:
        El(e, t, l, a);
    }
  }
  function su(e, t, l, a, n) {
    for (
      n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        f = t,
        h = l,
        p = a,
        O = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          (su(i, f, h, p, n), fi(8, f));
          break;
        case 23:
          break;
        case 22:
          var U = f.stateNode;
          (f.memoizedState !== null
            ? U._visibility & 2
              ? su(i, f, h, p, n)
              : hi(i, f)
            : ((U._visibility |= 2), su(i, f, h, p, n)),
            n && O & 2048 && Sf(f.alternate, f));
          break;
        case 24:
          (su(i, f, h, p, n), n && O & 2048 && Ef(f.alternate, f));
          break;
        default:
          su(i, f, h, p, n);
      }
      t = t.sibling;
    }
  }
  function hi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e,
          a = t,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (hi(l, a), n & 2048 && Sf(a.alternate, a));
            break;
          case 24:
            (hi(l, a), n & 2048 && Ef(a.alternate, a));
            break;
          default:
            hi(l, a);
        }
        t = t.sibling;
      }
  }
  var Nn = 8192;
  function xn(e, t, l) {
    if (e.subtreeFlags & Nn)
      for (e = e.child; e !== null; ) (Am(e, t, l), (e = e.sibling));
  }
  function Am(e, t, l) {
    switch (e.tag) {
      case 26:
        (xn(e, t, l),
          e.flags & Nn &&
            (e.memoizedState !== null
              ? sp(l, jl, e.memoizedState, e.memoizedProps)
              : ((e = e.stateNode), (t & 335544128) === t && Yv(l, e))));
        break;
      case 5:
        (xn(e, t, l),
          e.flags & Nn &&
            ((e = e.stateNode), (t & 335544128) === t && Yv(l, e)));
        break;
      case 3:
      case 4:
        var a = jl;
        ((jl = Ei(e.stateNode.containerInfo)), xn(e, t, l), (jl = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Nn), (Nn = 16777216), xn(e, t, l), (Nn = a))
            : xn(e, t, l));
        break;
      case 30:
        if (
          (e.flags & Nn) !== 0 &&
          ((a = e.memoizedProps.name), a != null && a !== "auto")
        ) {
          var n = e.stateNode;
          ((n.paired = null), rl === null && (rl = new Map()), rl.set(a, n));
        }
        xn(e, t, l);
        break;
      default:
        xn(e, t, l);
    }
  }
  function jm(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function mi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Dt = a), Um(a, e));
        }
      jm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (wm(e), (e = e.sibling));
  }
  function wm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (mi(e), e.flags & 2048 && Va(9, e, e.return));
        break;
      case 3:
        mi(e);
        break;
      case 12:
        mi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Jr(e))
          : mi(e);
        break;
      default:
        mi(e);
    }
  }
  function Jr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Dt = a), Um(a, e));
        }
      jm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Va(8, t, t.return), Jr(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Jr(t)));
          break;
        default:
          Jr(t);
      }
      e = e.sibling;
    }
  }
  function Um(e, t) {
    for (; Dt !== null; ) {
      var l = Dt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Va(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Wu(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (Dt = a));
      else
        e: for (l = e; Dt !== null; ) {
          a = Dt;
          var n = a.sibling,
            i = a.return;
          if ((Rm(a), a === l)) {
            Dt = null;
            break e;
          }
          if (n !== null) {
            ((n.return = i), (Dt = n));
            break e;
          }
          Dt = i;
        }
    }
  }
  var i1 = {
      getCacheForType: function (e) {
        var t = wt(yt),
          l = t.data.get(e);
        return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
      },
      cacheSignal: function () {
        return wt(yt).controller.signal;
      },
    },
    r1 = typeof WeakMap == "function" ? WeakMap : Map,
    Qe = 0,
    Pe = null,
    Ae = null,
    we = 0,
    $e = 0,
    cl = null,
    Qa = !1,
    du = !1,
    _f = !1,
    _a = 0,
    ht = 0,
    Za = 0,
    zn = 0,
    $r = 0,
    ol = 0,
    hu = 0,
    vi = null,
    Pt = null,
    Tf = !1,
    kr = 0,
    Hm = 0,
    Fr = 1 / 0,
    Wr = null,
    Ka = null,
    ft = 0,
    Ul = null,
    On = null,
    la = 0,
    Rf = 0,
    Nf = null,
    Lm = null,
    mu = null,
    vu = null,
    yu = null,
    yi = 0,
    Ir = null;
  function fl() {
    return (Qe & 2) !== 0 && we !== 0 ? we & -we : ne.T !== null ? Uf() : At();
  }
  function Bm() {
    if (ol === 0)
      if ((we & 536870912) === 0 || Oe) {
        var e = V;
        ((V <<= 1), (V & 3932160) === 0 && (V = 262144), (ol = e));
      } else ol = 536870912;
    return ((e = Ut.current), e !== null && (e.flags |= 32), ol);
  }
  function gu(e, t) {
    if (t != null) {
      var l = e.stateNode,
        a = l.ref;
      (a === null && (a = l.ref = pv(da(e.memoizedProps, l))),
        vu === null && (vu = []),
        vu.push(t.bind(null, a)));
    }
  }
  function el(e, t, l) {
    (((e === Pe && ($e === 2 || $e === 9)) || e.cancelPendingCommit !== null) &&
      (pu(e, 0), Ja(e, we, ol, !1)),
      se(e, l),
      ((Qe & 2) === 0 || e !== Pe) &&
        (e === Pe &&
          ((Qe & 2) === 0 && (zn |= l), ht === 4 && Ja(e, we, ol, !1)),
        aa(e)));
  }
  function Ym(e, t, l) {
    if ((Qe & 6) !== 0) throw Error(c(327));
    var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || ae(e, t),
      n = a ? f1(e, t) : zf(e, t, !0),
      i = a;
    do {
      if (n === 0) {
        du && !a && Ja(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), i && !c1(l))) {
          ((n = zf(e, t, !1)), (i = !1));
          continue;
        }
        if (n === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var f = 0;
          else
            ((f = e.pendingLanes & -536870913),
              (f = f !== 0 ? f : f & 536870912 ? 536870912 : 0));
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              n = vi;
              var p = h.current.memoizedState.isDehydrated;
              if (
                (p && (pu(h, f).flags |= 256),
                (f = zf(h, f, !1)),
                f !== 2 && f !== 6)
              ) {
                if (_f && !p) {
                  ((h.errorRecoveryDisabledLanes |= i), (zn |= i), (n = 4));
                  break e;
                }
                ((i = Pt),
                  (Pt = n),
                  i !== null &&
                    (Pt === null ? (Pt = i) : Pt.push.apply(Pt, i)));
              }
              n = f;
            }
            if (((i = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (pu(e, 0), Ja(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (i = n), i)) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              Ja(a, t, ol, !Qa);
              break e;
            case 2:
              Pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && ((n = kr + 300 - Qt()), 10 < n)) {
            if ((Ja(a, t, ol, !Qa), F(a, 0, !0) !== 0)) break e;
            ((la = t),
              (a.timeoutHandle = Kf(
                qm.bind(
                  null,
                  a,
                  l,
                  Pt,
                  Wr,
                  Tf,
                  t,
                  ol,
                  zn,
                  hu,
                  Qa,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          qm(a, l, Pt, Wr, Tf, t, ol, zn, hu, Qa, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    aa(e);
  }
  function qm(e, t, l, a, n, i, f, h, p, O, U, Y, x, j) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags,
      te = (i & 335544064) === i;
    if (
      ((Y = null),
      (te || K & 8192 || (K & 16785408) === 16785408) &&
        ((Y = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Jl,
        }),
        (rl = null),
        Am(t, i, Y),
        te &&
          ((K = Y),
          (te = e.containerInfo),
          (te = (te.nodeType === 9 ? te : te.ownerDocument)
            .__reactViewTransition),
          te != null &&
            (K.count++,
            (K.waitingForViewTransition = !0),
            (K = Ri.bind(K)),
            te.finished.then(K, K))),
        (K =
          (i & 62914560) === i
            ? kr - Qt()
            : (i & 4194048) === i
              ? Hm - Qt()
              : 0),
        (K = dp(Y, K)),
        K !== null))
    ) {
      ((la = i),
        (e.cancelPendingCommit = K(
          $m.bind(null, e, t, i, l, a, n, f, h, p, O, U, Y, null, x, j),
        )),
        Ja(e, i, f, !O));
      return;
    }
    $m(e, t, i, l, a, n, f, h, p, O, U, Y);
  }
  function c1(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            i = n.getSnapshot;
          n = n.value;
          try {
            if (!ul(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Ja(e, t, l, a) {
    ((t = I(e, t)),
      (t &= ~$r),
      (t &= ~zn),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var n = t; 0 < n; ) {
      var i = 31 - Zt(n),
        f = 1 << i;
      ((a[i] = -1), (n &= ~f));
    }
    l !== 0 && Ze(e, l, t);
  }
  function Pr() {
    return (Qe & 6) === 0 ? (gi(0), !1) : !0;
  }
  function xf() {
    if (Ae !== null) {
      if ($e === 0) var e = Ae.return;
      else ((e = Ae), (ya = vn = null), jo(e), (nu = null), (ei = 0), (e = Ae));
      for (; e !== null; ) (om(e.alternate, e), (e = e.return));
      Ae = null;
    }
  }
  function pu(e, t) {
    var l = e.timeoutHandle;
    return (
      l !== -1 && ((e.timeoutHandle = -1), A1(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (la = 0),
      xf(),
      (Pe = e),
      (Ae = l = ma(e.current, null)),
      (we = t),
      ($e = 0),
      (cl = null),
      (Qa = !1),
      (du = ae(e, t)),
      (_f = !1),
      (hu = ol = $r = zn = Za = ht = 0),
      (Pt = vi = null),
      (Tf = !1),
      (_a = I(e, t)),
      rr(),
      l
    );
  }
  function Gm(e, t) {
    ((_e = null),
      (ne.H = Ar),
      t === au || t === pr
        ? ((t = $d()), ($e = 3))
        : t === So
          ? ((t = $d()), ($e = 4))
          : ($e =
              t === $o
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (cl = t),
      Ae === null && ((ht = 1), jr(e, gl(t, e.current))));
  }
  function Vm() {
    var e = Ut.current;
    return e === null
      ? !0
      : (we & 4194048) === we
        ? Vt === null
        : (we & 62914560) === we || (we & 536870912) !== 0
          ? e === Vt
          : !1;
  }
  function Xm() {
    var e = ne.H;
    return ((ne.H = Ar), e === null ? Ar : e);
  }
  function Qm() {
    var e = ne.A;
    return ((ne.A = i1), e);
  }
  function ec() {
    ((ht = 4),
      Qa || ((we & 4194048) !== we && Ut.current !== null) || (du = !0),
      ((Za & 134217727) === 0 && (zn & 134217727) === 0) ||
        Pe === null ||
        Ja(Pe, we, ol, !1));
  }
  function zf(e, t, l) {
    var a = Qe;
    Qe |= 2;
    var n = Xm(),
      i = Qm();
    ((Pe !== e || we !== t) && ((Wr = null), pu(e, t)), (t = !1));
    var f = ht;
    e: do
      try {
        if ($e !== 0 && Ae !== null) {
          var h = Ae,
            p = cl;
          switch ($e) {
            case 8:
              (xf(), (f = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ut.current === null && (t = !0);
              var O = $e;
              if ((($e = 0), (cl = null), bu(e, h, p, O), l && du)) {
                f = 0;
                break e;
              }
              break;
            default:
              ((O = $e), ($e = 0), (cl = null), bu(e, h, p, O));
          }
        }
        (o1(), (f = ht));
        break;
      } catch (U) {
        Gm(e, U);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (ya = vn = null),
      (Qe = a),
      (ne.H = n),
      (ne.A = i),
      Ae === null && ((Pe = null), (we = 0), rr()),
      f
    );
  }
  function o1() {
    for (; Ae !== null; ) Zm(Ae);
  }
  function f1(e, t) {
    var l = Qe;
    Qe |= 2;
    var a = Xm(),
      n = Qm();
    Pe !== e || we !== t
      ? ((Wr = null), (Fr = Qt() + 500), pu(e, t))
      : (du = ae(e, t));
    e: do
      try {
        if ($e !== 0 && Ae !== null) {
          t = Ae;
          var i = cl;
          t: switch ($e) {
            case 1:
              (($e = 0), (cl = null), bu(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (Kd(i)) {
                (($e = 0), (cl = null), Km(t));
                break;
              }
              ((t = function () {
                (($e !== 2 && $e !== 9) || Pe !== e || ($e = 7), aa(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              Kd(i)
                ? (($e = 0), (cl = null), Km(t))
                : (($e = 0), (cl = null), bu(e, t, i, 7));
              break;
            case 5:
              var f = null;
              switch (Ae.tag) {
                case 26:
                  f = Ae.memoizedState;
                case 5:
                case 27:
                  var h = Ae;
                  if (f ? Lv(f) : h.stateNode.complete) {
                    (($e = 0), (cl = null));
                    var p = h.sibling;
                    if (p !== null) Ae = p;
                    else {
                      var O = h.return;
                      O !== null ? ((Ae = O), tc(O)) : (Ae = null);
                    }
                    break t;
                  }
              }
              (($e = 0), (cl = null), bu(e, t, i, 5));
              break;
            case 6:
              (($e = 0), (cl = null), bu(e, t, i, 6));
              break;
            case 8:
              (xf(), (ht = 6));
              break e;
            default:
              throw Error(c(462));
          }
        }
        s1();
        break;
      } catch (U) {
        Gm(e, U);
      }
    while (!0);
    return (
      (ya = vn = null),
      (ne.H = a),
      (ne.A = n),
      (Qe = l),
      Ae !== null ? 0 : ((Pe = null), (we = 0), rr(), ht)
    );
  }
  function s1() {
    for (; Ae !== null && !Ki(); ) Zm(Ae);
  }
  function Zm(e) {
    var t = rm(e.alternate, e, _a);
    ((e.memoizedProps = e.pendingProps), t === null ? tc(e) : (Ae = t));
  }
  function Km(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = em(l, t, t.pendingProps, t.type, void 0, we);
        break;
      case 11:
        t = em(l, t, t.pendingProps, t.type.render, t.ref, we);
        break;
      case 5:
        jo(t);
        var a = t;
        a === Ot &&
          (Oe
            ? (hr(a), a.tag === 5 && a.stateNode != null && (lt = a.stateNode))
            : (hr(a), (Oe = !0)));
      default:
        (om(l, t), (t = Ae = Ud(t, _a)), (t = rm(l, t, _a)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? tc(e) : (Ae = t));
  }
  function bu(e, t, l, a) {
    ((ya = vn = null), jo(t), (nu = null), (ei = 0));
    var n = t.return;
    try {
      if (Ig(e, n, t, l, we)) {
        ((ht = 1), jr(e, gl(l, e.current)), (Ae = null));
        return;
      }
    } catch (i) {
      if (n !== null) throw ((Ae = n), i);
      ((ht = 1), jr(e, gl(l, e.current)), (Ae = null));
      return;
    }
    t.flags & 32768
      ? (Oe || a === 1
          ? (e = !0)
          : du || (we & 536870912) !== 0
            ? (e = !1)
            : ((Qa = e = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = Ut.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        Jm(t, e))
      : tc(t);
  }
  function tc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Jm(t, Qa);
        return;
      }
      e = t.return;
      var l = l1(t.alternate, t, _a);
      if (l !== null) {
        Ae = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    ht === 0 && (ht = 5);
  }
  function Jm(e, t) {
    do {
      var l = a1(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (Ae = l));
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        Ae = e;
        return;
      }
      Ae = e = l;
    } while (e !== null);
    ((ht = 6), (Ae = null));
  }
  function $m(e, t, l, a, n, i, f, h, p, O, U, Y) {
    e.cancelPendingCommit = null;
    do lc();
    while (ft !== 0);
    if ((Qe & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      (e === Pe && ((Ae = Pe = null), (we = 0)),
        (On = t),
        (Ul = e),
        (la = l),
        (Nf = n),
        (Lm = a),
        d1(e, t, l, f, h, p, Y));
    }
  }
  function d1(e, t, l, a, n, i, f) {
    var h = t.lanes | t.childLanes;
    if (
      ((Rf = h),
      (h |= io),
      Ye(e, l, h, a, n, i),
      (vu = null),
      (l & 335544064) === l
        ? ((yu = qg(e)), (a = 10262))
        : ((yu = null), (a = 10256)),
      (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          p1(xa, function () {
            return (Cf(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (Gr = !1),
      (a = (t.flags & 13878) !== 0),
      (t.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = ne.T), (ne.T = null), (n = ye.p), (ye.p = 2), (i = Qe), (Qe |= 4));
      try {
        n1(e, t, l);
      } finally {
        ((Qe = i), (ye.p = n), (ne.T = a));
      }
    }
    ((ft = 1),
      Gr
        ? (mu = B1(f, e.containerInfo, yu, Of, Mf, m1, Df, Cf, h1))
        : (Of(), Mf(), Df()));
  }
  function h1(e) {
    if (ft !== 0) {
      var t = Ul.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function m1() {
    ft === 3 && ((ft = 0), Dm(On, Ul), (ft = 4));
  }
  function Of() {
    if (ft === 1) {
      ft = 0;
      var e = Ul,
        t = On,
        l = la,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = ne.T), (ne.T = null));
        var n = ye.p;
        ye.p = 2;
        var i = Qe;
        Qe |= 4;
        try {
          ((di = Qr = !1), Om(t, e, l), (l = Xf));
          var f = Nd(e.containerInfo),
            h = l.focusedElem,
            p = l.selectionRange;
          if (
            f !== h &&
            h &&
            h.ownerDocument &&
            Rd(h.ownerDocument.documentElement, h)
          ) {
            if (p !== null && to(h)) {
              var O = p.start,
                U = p.end;
              if ((U === void 0 && (U = O), "selectionStart" in h))
                ((h.selectionStart = O),
                  (h.selectionEnd = Math.min(U, h.value.length)));
              else {
                var Y = h.ownerDocument || document,
                  x = (Y && Y.defaultView) || window;
                if (x.getSelection) {
                  var j = x.getSelection(),
                    K = h.textContent.length,
                    te = Math.min(p.start, K),
                    Te = p.end === void 0 ? te : Math.min(p.end, K);
                  !j.extend && te > Te && ((f = Te), (Te = te), (te = f));
                  var z = Td(h, te),
                    E = Td(h, Te);
                  if (
                    z &&
                    E &&
                    (j.rangeCount !== 1 ||
                      j.anchorNode !== z.node ||
                      j.anchorOffset !== z.offset ||
                      j.focusNode !== E.node ||
                      j.focusOffset !== E.offset)
                  ) {
                    var D = Y.createRange();
                    (D.setStart(z.node, z.offset),
                      j.removeAllRanges(),
                      te > Te
                        ? (j.addRange(D), j.extend(E.node, E.offset))
                        : (D.setEnd(E.node, E.offset), j.addRange(D)));
                  }
                }
              }
            }
            for (Y = [], j = h; (j = j.parentNode); )
              j.nodeType === 1 &&
                Y.push({ element: j, left: j.scrollLeft, top: j.scrollTop });
            for (
              typeof h.focus == "function" && h.focus(), h = 0;
              h < Y.length;
              h++
            ) {
              var B = Y[h];
              ((B.element.scrollLeft = B.left), (B.element.scrollTop = B.top));
            }
          }
          ((zu = !!Vf), (Xf = Vf = null));
        } finally {
          ((Qe = i), (ye.p = n), (ne.T = a));
        }
      }
      ((e.current = t), (ft = 2));
    }
  }
  function Mf() {
    if (ft === 2) {
      ft = 0;
      var e = Ul,
        t = On,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = ne.T), (ne.T = null));
        var a = ye.p;
        ye.p = 2;
        var n = Qe;
        Qe |= 4;
        try {
          _m(e, t.alternate, t);
        } finally {
          ((Qe = n), (ye.p = a), (ne.T = l));
        }
      }
      ft = 3;
    }
  }
  function Df() {
    if (ft === 4 || ft === 3) {
      ft = 0;
      var e = mu;
      ((mu = null), Ji());
      var t = Ul,
        l = On,
        a = la,
        n = Lm,
        i = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0
          ? (ft = 5)
          : ((ft = 0), (On = Ul = null), km(t, t.pendingLanes)),
        (i = t.pendingLanes),
        i === 0 && (Ka = null),
        Nt(a),
        (l = l.stateNode),
        Rt && typeof Rt.onCommitFiberRoot == "function")
      )
        try {
          Rt.onCommitFiberRoot(Vl, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((l = ne.T), (i = ye.p), (ye.p = 2), (ne.T = null));
        try {
          for (var f = t.onRecoverableError, h = 0; h < n.length; h++) {
            var p = n[h];
            f(p.value, { componentStack: p.stack });
          }
        } finally {
          ((ne.T = l), (ye.p = i));
        }
      }
      if (
        ((n = vu),
        (f = yu),
        (yu = null),
        n !== null && ((vu = null), f === null && (f = []), e !== null))
      )
        for (p = 0; p < n.length; p++)
          ((l = (0, n[p])(f)), l !== void 0 && e.finished.finally(l));
      ((la & 3) !== 0 && lc(),
        aa(t),
        (i = t.pendingLanes),
        (a & 261930) !== 0 && (i & 42) !== 0
          ? t === Ir
            ? yi++
            : ((yi = 0), (Ir = t))
          : ((yi = 0), (Ir = null)),
        gi(0));
    }
  }
  function km(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Wu(t)));
  }
  function lc() {
    return (
      mu !== null && (mu.skipTransition(), (mu = null)),
      Of(),
      Mf(),
      Df(),
      Cf()
    );
  }
  function Cf() {
    if (ft !== 5) return !1;
    var e = Ul,
      t = Rf;
    Rf = 0;
    var l = Nt(la),
      a = ne.T,
      n = ye.p;
    try {
      ((ye.p = 32 > l ? 32 : l), (ne.T = null), (l = Nf), (Nf = null));
      var i = Ul,
        f = la;
      if (((ft = 0), (On = Ul = null), (la = 0), (Qe & 6) !== 0))
        throw Error(c(331));
      var h = Qe;
      if (
        ((Qe |= 4),
        wm(i.current),
        Cm(i, i.current, f, l),
        (Qe = h),
        gi(0, !1),
        Rt && typeof Rt.onPostCommitFiberRoot == "function")
      )
        try {
          Rt.onPostCommitFiberRoot(Vl, i);
        } catch {}
      return !0;
    } finally {
      ((ye.p = n), (ne.T = a), km(e, t));
    }
  }
  function Fm(e, t, l) {
    ((t = gl(l, t)),
      (t = Jo(e.stateNode, t, 2)),
      (e = Ba(e, t, 2)),
      e !== null && (se(e, 2), aa(e)));
  }
  function ke(e, t, l) {
    if (e.tag === 3) Fm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fm(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Ka === null || !Ka.has(a)))
          ) {
            ((e = gl(l, e)),
              (l = Kh(2)),
              (a = Ba(t, l, 2)),
              a !== null && (Jh(l, a, t, e), se(a, 2), aa(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Af(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new r1();
      var n = new Set();
      a.set(t, n);
    } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
    n.has(l) ||
      ((_f = !0), n.add(l), (e = v1.bind(null, e, t, l)), t.then(e, e));
  }
  function v1(e, t, l) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      Pe === e &&
        (we & l) === l &&
        ((ht === 4 ||
          (ht === 3 && (we & 62914560) === we && 300 > Qt() - kr)) &&
        (Qe & 2) === 0
          ? pu(e, 0)
          : ($r |= l),
        hu === we && (hu = 0)),
      aa(e));
  }
  function Wm(e, t) {
    (t === 0 && (t = ce()), (e = dn(e, t)), e !== null && (se(e, t), aa(e)));
  }
  function y1(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), Wm(e, l));
  }
  function g1(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    (a !== null && a.delete(t), Wm(e, l));
  }
  function p1(e, t) {
    return al(e, t);
  }
  var Su = null,
    Eu = null,
    jf = !1,
    ac = !1,
    wf = !1,
    $a = 0;
  function aa(e) {
    (e !== Eu &&
      e.next === null &&
      (Eu === null ? (Su = Eu = e) : (Eu = Eu.next = e)),
      (ac = !0),
      jf || ((jf = !0), S1()));
  }
  function gi(e, t) {
    if (!wf && ac) {
      wf = !0;
      do
        for (var l = !1, a = Su; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var f = a.suspendedLanes,
                h = a.pingedLanes;
              ((i = (1 << (31 - Zt(42 | e) + 1)) - 1),
                (i &= n & ~(f & ~h)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((l = !0), tv(a, i));
          } else
            ((i = we),
              (i = F(
                a,
                a === Pe ? i : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || ae(a, i) || ((l = !0), tv(a, i)));
          a = a.next;
        }
      while (l);
      wf = !1;
    }
  }
  function b1() {
    Im();
  }
  function Im() {
    ac = jf = !1;
    var e = 0;
    $a !== 0 && C1() && (e = $a);
    for (var t = Qt(), l = null, a = Su; a !== null; ) {
      var n = a.next,
        i = Pm(a, t);
      (i === 0
        ? ((a.next = null),
          l === null ? (Su = n) : (l.next = n),
          n === null && (Eu = l))
        : ((l = a), (e !== 0 || (i & 3) !== 0) && (ac = !0)),
        (a = n));
    }
    ((ft !== 0 && ft !== 5) || gi(e), $a !== 0 && ($a = 0));
  }
  function Pm(e, t) {
    for (
      var l = e.suspendedLanes,
        a = e.pingedLanes,
        n = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var f = 31 - Zt(i),
        h = 1 << f,
        p = n[f];
      (p === -1
        ? ((h & l) === 0 || (h & a) !== 0) && (n[f] = de(h, t))
        : p <= t && (e.expiredLanes |= h),
        (i &= ~h));
    }
    if (
      ((t = Pe),
      (l = we),
      (l = F(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (a = e.callbackNode),
      l === 0 ||
        (e === t && ($e === 2 || $e === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && qn(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || ae(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((a !== null && qn(a), Nt(l))) {
        case 2:
        case 8:
          l = Lu;
          break;
        case 32:
          l = xa;
          break;
        case 268435456:
          l = Bu;
          break;
        default:
          l = xa;
      }
      return (
        (a = ev.bind(null, e)),
        (l = al(l, a)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      a !== null && a !== null && qn(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function ev(e, t) {
    if (ft !== 0 && ft !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (lc() && e.callbackNode !== l) return null;
    var a = we;
    return (
      (a = F(
        e,
        e === Pe ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (Ym(e, a, t),
          Pm(e, Qt()),
          e.callbackNode != null && e.callbackNode === l
            ? ev.bind(null, e)
            : null)
    );
  }
  function tv(e, t) {
    if (lc()) return null;
    Ym(e, t, !0);
  }
  function S1() {
    j1(function () {
      (Qe & 6) !== 0 ? al(rn, b1) : Im();
    });
  }
  function Uf() {
    if ($a === 0) {
      var e = pn;
      (e === 0 && ((e = w), (w <<= 1), (w & 261888) === 0 && (w = 256)),
        ($a = e));
    }
    return $a;
  }
  function lv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Pi(e);
  }
  function E1(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = lv((n[ot] || null).action),
        f = a.submitter;
      f &&
        ((t = (t = f[ot] || null)
          ? lv(t.formAction)
          : f.getAttribute("formAction")),
        t !== null && ((i = t), (f = null)));
      var h = new ar("action", "action", null, a, n);
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if ($a !== 0) {
                  var p = new FormData(n, f);
                  Vo(
                    l,
                    { pending: !0, data: p, method: n.method, action: i },
                    null,
                    p,
                  );
                }
              } else
                typeof i == "function" &&
                  (h.preventDefault(),
                  (p = new FormData(n, f)),
                  Vo(
                    l,
                    { pending: !0, data: p, method: n.method, action: i },
                    i,
                    p,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Hf = 0; Hf < uo.length; Hf++) {
    var Lf = uo[Hf],
      _1 = Lf.toLowerCase(),
      T1 = Lf[0].toUpperCase() + Lf.slice(1);
    Cl(_1, "on" + T1);
  }
  (Cl(Od, "onAnimationEnd"),
    Cl(Md, "onAnimationIteration"),
    Cl(Dd, "onAnimationStart"),
    Cl("dblclick", "onDoubleClick"),
    Cl("focusin", "onFocus"),
    Cl("focusout", "onBlur"),
    Cl(Ag, "onTransitionRun"),
    Cl(jg, "onTransitionStart"),
    Cl(wg, "onTransitionCancel"),
    Cl(Cd, "onTransitionEnd"),
    Xn("onMouseEnter", ["mouseout", "mouseover"]),
    Xn("onMouseLeave", ["mouseout", "mouseover"]),
    Xn("onPointerEnter", ["pointerout", "pointerover"]),
    Xn("onPointerLeave", ["pointerout", "pointerover"]),
    on(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    on(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    on("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    on(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    on(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    on(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var pi =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    R1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(pi),
    );
  function av(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l],
        n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f],
              p = h.instance,
              O = h.currentTarget;
            if (((h = h.listener), p !== i && n.isPropagationStopped()))
              break e;
            ((i = h), (n.currentTarget = O));
            try {
              i(n);
            } catch (U) {
              ir(U);
            }
            ((n.currentTarget = null), (i = p));
          }
        else
          for (f = 0; f < a.length; f++) {
            if (
              ((h = a[f]),
              (p = h.instance),
              (O = h.currentTarget),
              (h = h.listener),
              p !== i && n.isPropagationStopped())
            )
              break e;
            ((i = h), (n.currentTarget = O));
            try {
              i(n);
            } catch (U) {
              ir(U);
            }
            ((n.currentTarget = null), (i = p));
          }
      }
    }
  }
  function je(e, t) {
    var l = t[Gn];
    l === void 0 && (l = t[Gn] = new Set());
    var a = e + "__bubble";
    l.has(a) || (nv(t, e, 2, !1), l.add(a));
  }
  function Bf(e, t, l) {
    var a = 0;
    (t && (a |= 4), nv(l, e, a, t));
  }
  var nc = "_reactListening" + Math.random().toString(36).slice(2);
  function Yf(e) {
    if (!e[nc]) {
      ((e[nc] = !0),
        Yu.forEach(function (l) {
          l !== "selectionchange" && (R1.has(l) || Bf(l, !1, e), Bf(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[nc] || ((t[nc] = !0), Bf("selectionchange", !1, t));
    }
  }
  function nv(e, t, l, a) {
    switch (Jv(t)) {
      case 2:
        var n = yp;
        break;
      case 8:
        n = gp;
        break;
      default:
        n = us;
    }
    ((l = n.bind(null, t, l, e)),
      (n = void 0),
      !Zc ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: n })
          : e.addEventListener(t, l, !0)
        : n !== void 0
          ? e.addEventListener(t, l, { passive: n })
          : e.addEventListener(t, l, !1));
  }
  function qf(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === n) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var p = f.tag;
              if ((p === 3 || p === 4) && f.stateNode.containerInfo === n)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (((f = zt(h)), f === null)) return;
            if (((p = f.tag), p === 5 || p === 6 || p === 26 || p === 27)) {
              a = i = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    nd(function () {
      var O = i,
        U = Xc(l),
        Y = [];
      e: {
        var x = Ad.get(e);
        if (x !== void 0) {
          var j = ar,
            K = e;
          switch (e) {
            case "keypress":
              if (tr(l) === 0) break e;
            case "keydown":
            case "keyup":
              j = cg;
              break;
            case "focusin":
              ((K = "focus"), (j = kc));
              break;
            case "focusout":
              ((K = "blur"), (j = kc));
              break;
            case "beforeblur":
            case "afterblur":
              j = kc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              j = rd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = F0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = hg;
              break;
            case Od:
            case Md:
            case Dd:
              j = P0;
              break;
            case Cd:
              j = vg;
              break;
            case "scroll":
            case "scrollend":
              j = $0;
              break;
            case "wheel":
              j = gg;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = tg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = od;
              break;
            case "submit":
              j = sg;
              break;
            case "toggle":
            case "beforetoggle":
              j = bg;
          }
          var te = (t & 4) !== 0,
            Te = !te && (e === "scroll" || e === "scrollend"),
            z = te ? (x !== null ? x + "Capture" : null) : x;
          te = [];
          for (var E = O, D; E !== null; ) {
            var B = E;
            if (
              ((D = B.stateNode),
              (B = B.tag),
              (B !== 5 && B !== 26 && B !== 27) ||
                D === null ||
                z === null ||
                ((B = qu(E, z)), B != null && te.push(bi(E, B, D))),
              Te)
            )
              break;
            E = E.return;
          }
          0 < te.length &&
            ((x = new j(x, K, null, l, U)),
            Y.push({ event: x, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((j = e === "mouseover" || e === "pointerover"),
            (x = e === "mouseout" || e === "pointerout"),
            j &&
              l !== Vc &&
              (K = l.relatedTarget || l.fromElement) &&
              (zt(K) || K[jt]))
          )
            break e;
          (x || j) &&
            ((K =
              U.window === U
                ? U
                : (j = U.ownerDocument)
                  ? j.defaultView || j.parentWindow
                  : window),
            x
              ? ((j = l.relatedTarget || l.toElement),
                (x = O),
                (j = j ? zt(j) : null),
                j !== null &&
                  ((Te = d(j)),
                  (te = j.tag),
                  j !== Te || (te !== 5 && te !== 27 && te !== 6)) &&
                  (j = null))
              : ((x = null), (j = O)),
            x !== j &&
              ((te = rd),
              (B = "onMouseLeave"),
              (z = "onMouseEnter"),
              (E = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((te = od),
                (B = "onPointerLeave"),
                (z = "onPointerEnter"),
                (E = "pointer")),
              (Te = x == null ? K : Oa(x)),
              (D = j == null ? K : Oa(j)),
              (K = new te(B, E + "leave", x, l, U)),
              (K.target = Te),
              (K.relatedTarget = D),
              (B = null),
              zt(U) === O &&
                ((te = new te(z, E + "enter", j, l, U)),
                (te.target = D),
                (te.relatedTarget = Te),
                (B = te)),
              (Te = B),
              (te = x && j ? Ce(x, j, N1) : null),
              x !== null && uv(Y, K, x, te, !1),
              j !== null && Te !== null && uv(Y, Te, j, te, !0)));
        }
        e: {
          if (
            ((x = O ? Oa(O) : window),
            (j = x.nodeName && x.nodeName.toLowerCase()),
            j === "select" || (j === "input" && x.type === "file"))
          )
            var W = gd;
          else if (vd(x))
            if (pd) W = Mg;
            else {
              W = zg;
              var Ue = xg;
            }
          else
            ((j = x.nodeName),
              !j ||
              j.toLowerCase() !== "input" ||
              (x.type !== "checkbox" && x.type !== "radio")
                ? O && Gc(O.elementType) && (W = gd)
                : (W = Og));
          if (W && (W = W(e, O))) {
            yd(Y, W, l, U);
            break e;
          }
          Ue && Ue(e, x, O);
        }
        switch (((Ue = O ? Oa(O) : window), e)) {
          case "focusin":
            (vd(Ue) || Ue.contentEditable === "true") &&
              ((kn = Ue), (lo = O), ($u = null));
            break;
          case "focusout":
            $u = lo = kn = null;
            break;
          case "mousedown":
            ao = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ao = !1), xd(Y, l, U));
            break;
          case "selectionchange":
            if (Cg) break;
          case "keydown":
          case "keyup":
            xd(Y, l, U);
        }
        var oe;
        if (Wc)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          $n
            ? hd(e, l) && (me = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (me = "onCompositionStart");
        (me &&
          (fd &&
            l.locale !== "ko" &&
            ($n || me !== "onCompositionStart"
              ? me === "onCompositionEnd" && $n && (oe = ud())
              : ((Ma = U),
                (Kc = "value" in Ma ? Ma.value : Ma.textContent),
                ($n = !0))),
          (Ue = uc(O, me)),
          0 < Ue.length &&
            ((me = new cd(me, e, null, l, U)),
            Y.push({ event: me, listeners: Ue }),
            oe
              ? (me.data = oe)
              : ((oe = md(l)), oe !== null && (me.data = oe)))),
          (oe = Eg ? _g(e, l) : Tg(e, l)) &&
            ((me = uc(O, "onBeforeInput")),
            0 < me.length &&
              ((Ue = new cd("onBeforeInput", "beforeinput", null, l, U)),
              Y.push({ event: Ue, listeners: me }),
              (Ue.data = oe))),
          E1(Y, e, O, l, U));
      }
      av(Y, t);
    });
  }
  function bi(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function uc(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e,
        i = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          i === null ||
          ((n = qu(e, l)),
          n != null && a.unshift(bi(e, n, i)),
          (n = qu(e, t)),
          n != null && a.push(bi(e, n, i))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function N1(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function uv(e, t, l, a, n) {
    for (var i = t._reactName, f = []; l !== null && l !== a; ) {
      var h = l,
        p = h.alternate,
        O = h.stateNode;
      if (((h = h.tag), p !== null && p === a)) break;
      ((h !== 5 && h !== 26 && h !== 27) ||
        O === null ||
        ((p = O),
        n
          ? ((O = qu(l, i)), O != null && f.unshift(bi(l, O, p)))
          : n || ((O = qu(l, i)), O != null && f.push(bi(l, O, p)))),
        (l = l.return));
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var x1 = /\r\n?/g,
    z1 = /\u0000|\uFFFD/g;
  function iv(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        x1,
        `
`,
      )
      .replace(z1, "");
  }
  function rv(e, t) {
    return ((t = iv(t)), iv(e) === t);
  }
  function Fe(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || (t === "textarea" && a === "") || Zn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Zn(e, "" + a);
        else return;
        break;
      case "className":
        Ii(e, "class", a);
        break;
      case "tabIndex":
        Ii(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ii(e, l, a);
        break;
      case "style":
        ld(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Ii(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((a = Pi(a)), e.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (l === "formAction"
              ? (t !== "input" && Fe(e, t, "name", n.name, n, null),
                Fe(e, t, "formEncType", n.formEncType, n, null),
                Fe(e, t, "formMethod", n.formMethod, n, null),
                Fe(e, t, "formTarget", n.formTarget, n, null))
              : (Fe(e, t, "encType", n.encType, n, null),
                Fe(e, t, "method", n.method, n, null),
                Fe(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((a = Pi(a)), e.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (e.onclick = Jl);
        return;
      case "onScroll":
        a != null && je("scroll", e);
        return;
      case "onScrollEnd":
        a != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(c(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = Pi(a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(l)
          : e.setAttribute(l, a);
        break;
      case "popover":
        (je("beforetoggle", e), je("toggle", e), Wi(e, "popover", a));
        break;
      case "xlinkActuate":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        fa(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        fa(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        fa(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        fa(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Wi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")
        )
          ((l = K0.get(l) || l), Wi(e, l, a));
        else return;
    }
    Ge = !0;
  }
  function Gf(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        ld(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(c(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Zn(e, a);
        else if (typeof a == "number" || typeof a == "bigint") Zn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && je("scroll", e);
        return;
      case "onScrollEnd":
        a != null && je("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Jl);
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
        if (!Fi.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (i = l.slice(2, n ? l.length - 7 : void 0)),
              (t = e[ot] || null),
              (t = t != null ? t[l] : null),
              typeof t == "function" && e.removeEventListener(i, t, n),
              typeof a == "function")
            ) {
              (typeof t != "function" &&
                t !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(i, a, n));
              break e;
            }
            ((Ge = !0),
              l in e
                ? (e[l] = a)
                : a === !0
                  ? e.setAttribute(l, "")
                  : Wi(e, l, a));
          }
        return;
    }
    Ge = !0;
  }
  function Bt(e, t, l) {
    switch (t) {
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
        (je("error", e), je("load", e));
        var a = !1,
          n = !1,
          i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var f = l[i];
            if (f != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Fe(e, t, i, f, l, null);
              }
          }
        (n && Fe(e, t, "srcSet", l.srcSet, l, null),
          a && Fe(e, t, "src", l.src, l, null));
        return;
      case "input":
        je("invalid", e);
        var h = (i = f = n = null),
          p = null,
          O = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var U = l[a];
            if (U != null)
              switch (a) {
                case "name":
                  n = U;
                  break;
                case "type":
                  f = U;
                  break;
                case "checked":
                  p = U;
                  break;
                case "defaultChecked":
                  O = U;
                  break;
                case "value":
                  i = U;
                  break;
                case "defaultValue":
                  h = U;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (U != null) throw Error(c(137, t));
                  break;
                default:
                  Fe(e, t, a, U, l, null);
              }
          }
        Is(e, i, h, p, O, f, n, !1);
        return;
      case "select":
        (je("invalid", e), (a = f = i = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((h = l[n]), h != null))
            switch (n) {
              case "value":
                i = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                Fe(e, t, n, h, l, null);
            }
        ((t = i),
          (l = f),
          (e.multiple = !!a),
          t != null ? Qn(e, !!a, t, !1) : l != null && Qn(e, !!a, l, !0));
        return;
      case "textarea":
        (je("invalid", e), (i = n = a = null));
        for (f in l)
          if (l.hasOwnProperty(f) && ((h = l[f]), h != null))
            switch (f) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                n = h;
                break;
              case "children":
                i = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(c(91));
                break;
              default:
                Fe(e, t, f, h, l, null);
            }
        ed(e, a, n, i);
        return;
      case "option":
        for (p in l)
          l.hasOwnProperty(p) &&
            ((a = l[p]), a != null) &&
            (p === "selected"
              ? (e.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : Fe(e, t, p, a, l, null));
        return;
      case "dialog":
        (je("beforetoggle", e),
          je("toggle", e),
          je("cancel", e),
          je("close", e));
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < pi.length; a++) je(pi[a], e);
        break;
      case "image":
        (je("error", e), je("load", e));
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (je("error", e), je("load", e));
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
        for (O in l)
          if (l.hasOwnProperty(O) && ((a = l[O]), a != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Fe(e, t, O, a, l, null);
            }
        return;
      default:
        if (Gc(t)) {
          for (U in l)
            l.hasOwnProperty(U) &&
              ((a = l[U]), a !== void 0 && Gf(e, t, U, a, l, void 0));
          return;
        }
    }
    for (h in l)
      l.hasOwnProperty(h) && ((a = l[h]), a != null && Fe(e, t, h, a, l, null));
  }
  var O1 = {};
  function M1(e, t, l, a) {
    switch (t) {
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
        var n = null,
          i = null,
          f = null,
          h = null,
          p = null,
          O = null,
          U = null;
        for (j in l) {
          var Y = l[j];
          if (l.hasOwnProperty(j) && Y != null)
            switch (j) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = Y;
              default:
                a.hasOwnProperty(j) || Fe(e, t, j, null, a, Y);
            }
        }
        for (var x in a) {
          var j = a[x];
          if (((Y = l[x]), a.hasOwnProperty(x) && (j != null || Y != null)))
            switch (x) {
              case "type":
                (j !== Y && (Ge = !0), (i = j));
                break;
              case "name":
                (j !== Y && (Ge = !0), (n = j));
                break;
              case "checked":
                (j !== Y && (Ge = !0), (O = j));
                break;
              case "defaultChecked":
                (j !== Y && (Ge = !0), (U = j));
                break;
              case "value":
                (j !== Y && (Ge = !0), (f = j));
                break;
              case "defaultValue":
                (j !== Y && (Ge = !0), (h = j));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null) throw Error(c(137, t));
                break;
              default:
                j !== Y && Fe(e, t, x, j, a, Y);
            }
        }
        Yc(e, f, h, p, O, U, i, n);
        return;
      case "select":
        j = f = h = x = null;
        for (i in l)
          if (((p = l[i]), l.hasOwnProperty(i) && p != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                j = p;
              default:
                a.hasOwnProperty(i) || Fe(e, t, i, null, a, p);
            }
        for (n in a)
          if (
            ((i = a[n]),
            (p = l[n]),
            a.hasOwnProperty(n) && (i != null || p != null))
          )
            switch (n) {
              case "value":
                (i !== p && (Ge = !0), (x = i));
                break;
              case "defaultValue":
                (i !== p && (Ge = !0), (h = i));
                break;
              case "multiple":
                (i !== p && (Ge = !0), (f = i));
              default:
                i !== p && Fe(e, t, n, i, a, p);
            }
        ((t = h),
          (l = f),
          (a = j),
          x != null
            ? Qn(e, !!l, x, !1)
            : !!a != !!l &&
              (t != null ? Qn(e, !!l, t, !0) : Qn(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        j = x = null;
        for (h in l)
          if (
            ((n = l[h]),
            l.hasOwnProperty(h) && n != null && !a.hasOwnProperty(h))
          )
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Fe(e, t, h, null, a, n);
            }
        for (f in a)
          if (
            ((n = a[f]),
            (i = l[f]),
            a.hasOwnProperty(f) && (n != null || i != null))
          )
            switch (f) {
              case "value":
                (n !== i && (Ge = !0), (x = n));
                break;
              case "defaultValue":
                (n !== i && (Ge = !0), (j = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== i && Fe(e, t, f, n, a, i);
            }
        Ps(e, x, j);
        return;
      case "option":
        for (var K in l)
          ((x = l[K]),
            l.hasOwnProperty(K) &&
              x != null &&
              !a.hasOwnProperty(K) &&
              (K === "selected" ? (e.selected = !1) : Fe(e, t, K, null, a, x)));
        for (p in a)
          ((x = a[p]),
            (j = l[p]),
            a.hasOwnProperty(p) &&
              x !== j &&
              (x != null || j != null) &&
              (p === "selected"
                ? (x !== j && (Ge = !0),
                  (e.selected =
                    x && typeof x != "function" && typeof x != "symbol"))
                : Fe(e, t, p, x, a, j)));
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
        for (var te in l)
          ((x = l[te]),
            l.hasOwnProperty(te) &&
              x != null &&
              !a.hasOwnProperty(te) &&
              Fe(e, t, te, null, a, x));
        for (O in a)
          if (
            ((x = a[O]),
            (j = l[O]),
            a.hasOwnProperty(O) && x !== j && (x != null || j != null))
          )
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(c(137, t));
                break;
              default:
                Fe(e, t, O, x, a, j);
            }
        return;
      default:
        if (Gc(t)) {
          for (var Te in l)
            ((x = l[Te]),
              l.hasOwnProperty(Te) &&
                x !== void 0 &&
                !a.hasOwnProperty(Te) &&
                Gf(e, t, Te, void 0, a, x));
          for (U in a)
            ((x = a[U]),
              (j = l[U]),
              !a.hasOwnProperty(U) ||
                x === j ||
                (x === void 0 && j === void 0) ||
                Gf(e, t, U, x, a, j));
          return;
        }
    }
    for (var z in l)
      ((x = l[z]),
        l.hasOwnProperty(z) &&
          x != null &&
          !a.hasOwnProperty(z) &&
          Fe(e, t, z, null, a, x));
    for (Y in a)
      ((x = a[Y]),
        (j = l[Y]),
        !a.hasOwnProperty(Y) ||
          x === j ||
          (x == null && j == null) ||
          Fe(e, t, Y, x, a, j));
  }
  function cv(e) {
    switch (e) {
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
  function D1() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          i = n.transferSize,
          f = n.initiatorType,
          h = n.duration;
        if (i && h && cv(f)) {
          for (f = 0, h = n.responseEnd, a += 1; a < l.length; a++) {
            var p = l[a],
              O = p.startTime;
            if (O > h) break;
            var U = p.transferSize,
              Y = p.initiatorType;
            U &&
              cv(Y) &&
              ((p = p.responseEnd), (f += U * (p < h ? 1 : (h - O) / (p - O))));
          }
          if ((--a, (t += (8 * (i + f)) / (n.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Vf = null,
    Xf = null;
  function Si(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ov(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fv(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function sv(e, t, l, a) {
    return (
      (l = Si(l).createElement(e)),
      (l[rt] = a),
      (l[ot] = t),
      Bt(l, e, t),
      Se(l),
      l
    );
  }
  function Qf(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Zf = null;
  function C1() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Zf
        ? !1
        : ((Zf = e), !0)
      : ((Zf = null), !1);
  }
  var Kf = typeof setTimeout == "function" ? setTimeout : void 0,
    A1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    dv = typeof Promise == "function" ? Promise : void 0,
    hv =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : Kf,
    j1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof dv < "u"
          ? function (e) {
              return dv.resolve(null).then(e).catch(w1);
            }
          : Kf;
  function w1(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ka(e) {
    return e === "head";
  }
  function mv(e, t) {
    var l = t,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((e.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (e.removeChild(n), Ou(t));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") es(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), es(l));
          for (var i = l.firstChild; i; ) {
            var f = i.nextSibling,
              h = i.nodeName;
            (i[Ql] ||
              h === "SCRIPT" ||
              h === "STYLE" ||
              (h === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(i),
              (i = f));
          }
        } else l === "body" && es(e.ownerDocument.body);
      l = n;
    } while (l);
    Ou(t);
  }
  function vv(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = a;
    } while (l);
  }
  function yv(e, t, l) {
    if (
      ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
      (e.style.viewTransitionName = t),
      l != null && (e.style.viewTransitionClass = l),
      (l = getComputedStyle(e)),
      l.display === "inline")
    ) {
      if (((t = e.getClientRects()), t.length === 1)) var a = 1;
      else
        for (var n = (a = 0); n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 &&
        ((e = e.style),
        (e.display = t.length === 1 ? "inline-block" : "block"),
        (e.marginTop = "-" + l.paddingTop),
        (e.marginBottom = "-" + l.paddingBottom));
    }
  }
  function gv(e, t) {
    ((e = e.style), (t = t.style));
    var l =
      t != null
        ? t.hasOwnProperty("viewTransitionName")
          ? t.viewTransitionName
          : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
        : null;
    ((e.viewTransitionName =
      l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      (l =
        t != null
          ? t.hasOwnProperty("viewTransitionClass")
            ? t.viewTransitionClass
            : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
          : null),
      (e.viewTransitionClass =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      e.display === "inline-block" &&
        (t == null
          ? (e.display = e.margin = "")
          : ((l = t.display),
            (e.display = l == null || typeof l == "boolean" ? "" : l),
            (l = t.margin),
            l != null
              ? (e.margin = l)
              : ((l = t.hasOwnProperty("marginTop")
                  ? t.marginTop
                  : t["margin-top"]),
                (e.marginTop = l == null || typeof l == "boolean" ? "" : l),
                (t = t.hasOwnProperty("marginBottom")
                  ? t.marginBottom
                  : t["margin-bottom"]),
                (e.marginBottom =
                  t == null || typeof t == "boolean" ? "" : t)))));
  }
  function U1(e, t, l) {
    return (
      (l = l.ownerDocument.defaultView),
      {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip:
          t.clipPath !== "none" ||
          t.overflow !== "visible" ||
          t.filter !== "none" ||
          t.mask !== "none" ||
          t.mask !== "none" ||
          t.borderRadius !== "0px",
        view:
          0 <= e.bottom &&
          0 <= e.right &&
          e.top <= l.innerHeight &&
          e.left <= l.innerWidth,
      }
    );
  }
  function Jf(e) {
    var t = e.getBoundingClientRect(),
      l = getComputedStyle(e);
    return U1(t, l, e);
  }
  function H1(e) {
    return e.documentElement.clientHeight;
  }
  function L1(e) {
    (this.addEventListener("load", e), this.addEventListener("error", e));
  }
  function B1(e, t, l, a, n, i, f, h, p) {
    var O = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var U = O.startViewTransition({
        update: function () {
          var x = O.defaultView,
            j = x.navigation && x.navigation.transition,
            K = O.fonts.status;
          a();
          var te = [];
          if (
            (K === "loaded" &&
              (H1(O), O.fonts.status === "loading" && te.push(O.fonts.ready)),
            (K = te.length),
            e !== null)
          )
            for (var Te = e.suspenseyImages, z = 0, E = 0; E < Te.length; E++) {
              var D = Te[E];
              if (!D.complete) {
                var B = D.getBoundingClientRect();
                if (
                  0 < B.bottom &&
                  0 < B.right &&
                  B.top < x.innerHeight &&
                  B.left < x.innerWidth
                ) {
                  if (((z += Bv(D)), z > cc)) {
                    te.length = K;
                    break;
                  }
                  ((D = new Promise(L1.bind(D))), te.push(D));
                }
              }
            }
          if (0 < te.length)
            return (
              (x = Promise.race([
                Promise.all(te),
                new Promise(function (W) {
                  return setTimeout(W, 500);
                }),
              ]).then(n, n)),
              (j ? Promise.allSettled([j.finished, x]) : x).then(i, i)
            );
          if ((n(), j)) return j.finished.then(i, i);
          i();
        },
        types: l,
      });
      O.__reactViewTransition = U;
      var Y = [];
      return (
        U.ready.then(
          function () {
            for (
              var x = O.documentElement.getAnimations({ subtree: !0 }), j = 0;
              j < x.length;
              j++
            ) {
              var K = x[j],
                te = K.effect,
                Te = te.pseudoElement;
              if (Te != null && Te.startsWith("::view-transition")) {
                (Y.push(K), (K = te.getKeyframes()));
                for (var z = (Te = void 0), E = !0, D = 0; D < K.length; D++) {
                  var B = K[D],
                    W = B.width;
                  if (Te === void 0) Te = W;
                  else if (Te !== W) {
                    E = !1;
                    break;
                  }
                  if (((W = B.height), z === void 0)) z = W;
                  else if (z !== W) {
                    E = !1;
                    break;
                  }
                  (delete B.width,
                    delete B.height,
                    B.transform === "none" && delete B.transform);
                }
                E &&
                  Te !== void 0 &&
                  z !== void 0 &&
                  (te.setKeyframes(K),
                  (E = getComputedStyle(te.target, te.pseudoElement)),
                  E.width !== Te || E.height !== z) &&
                  ((E = K[0]),
                  (E.width = Te),
                  (E.height = z),
                  (E = K[K.length - 1]),
                  (E.width = Te),
                  (E.height = z),
                  te.setKeyframes(K));
              }
            }
            f();
          },
          function (x) {
            O.__reactViewTransition === U && (O.__reactViewTransition = null);
            try {
              (typeof x == "object" &&
                x !== null &&
                x.name === "InvalidStateError" &&
                (x.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  x.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  x.message ===
                    "Skipping view transition because viewport size changed." ||
                  x.message ===
                    "Transition was aborted because of invalid state") &&
                (x = null),
                x !== null && p(x));
            } finally {
              (a(), n(), f());
            }
          },
        ),
        U.finished.finally(function () {
          for (var x = 0; x < Y.length; x++) Y[x].cancel();
          (O.__reactViewTransition === U && (O.__reactViewTransition = null),
            h());
        }),
        U
      );
    } catch {
      return (a(), n(), f(), null);
    }
  }
  function Mn(e, t) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + e + "(" + t + ")"));
  }
  ((Mn.prototype.animate = function (e, t) {
    return (
      (t = typeof t == "number" ? { duration: t } : ie({}, t)),
      (t.pseudoElement = this._selector),
      this._scope.animate(e, t)
    );
  }),
    (Mn.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          l = e.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < l.length;
        n++
      ) {
        var i = l[n].effect;
        i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
      }
      return a;
    }),
    (Mn.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function pv(e) {
    return {
      name: e,
      group: new Mn("group", e),
      imagePair: new Mn("image-pair", e),
      old: new Mn("old", e),
      new: new Mn("new", e),
    };
  }
  function sl(e) {
    ((this._fragmentFiber = e),
      (this._observers = this._eventListeners = null));
  }
  sl.prototype.addEventListener = function (e, t, l) {
    var a = null,
      n = null;
    if (
      !(
        l != null &&
        typeof l != "boolean" &&
        ((a = l.signal || null), a !== null && a.aborted)
      )
    ) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Sv(i, e, t, l) === -1) {
        var f = this,
          h = t;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (h = function (p) {
            (f.removeEventListener(e, t, l),
              typeof t == "function" ? t.call(this, p) : t.handleEvent(p));
          }),
          a !== null &&
            ((n = f.removeEventListener.bind(f, e, t, l)),
            a.addEventListener("abort", n, { once: !0 }),
            (n = a.removeEventListener.bind(a, "abort", n))),
          (a = _u(l)),
          i.push({
            type: e,
            listener: t,
            optionsOrUseCapture: l,
            attachedListener: h,
            cleanup: n,
          }),
          v(this._fragmentFiber.child, !1, Y1, e, h, a));
      }
      this._eventListeners = i;
    }
  };
  function Y1(e, t, l, a) {
    return (L(e).addEventListener(t, l, a), !1);
  }
  sl.prototype.removeEventListener = function (e, t, l) {
    var a = this._eventListeners;
    if (a !== null && ((t = Sv(a, e, t, l)), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      ((n = _u(n.optionsOrUseCapture)),
        v(this._fragmentFiber.child, !1, q1, e, l, n),
        a.splice(t, 1),
        i !== null && i());
    }
  };
  function q1(e, t, l, a) {
    return (L(e).removeEventListener(t, l, a), !1);
  }
  function _u(e) {
    return e != null &&
      typeof e != "boolean" &&
      (e.once === !0 || e.signal instanceof AbortSignal)
      ? { capture: e.capture, passive: e.passive }
      : e;
  }
  function bv(e) {
    return e == null
      ? "c=0"
      : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
  }
  function Sv(e, t, l, a) {
    if (e.length === 0) return -1;
    a = bv(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && bv(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  ((sl.prototype.dispatchEvent = function (e) {
    var t = A(this._fragmentFiber);
    if (t === null) return !0;
    t = L(t);
    var l = this._eventListeners;
    if ((l !== null && 0 < l.length) || !e.bubbles) {
      var a =
        t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            _u(i.optionsOrUseCapture),
          );
        }
      if ((t.appendChild(a), (e = a.dispatchEvent(e)), l))
        for (n = 0; n < l.length; n++)
          ((i = l[n]),
            a.removeEventListener(
              i.type,
              i.attachedListener,
              _u(i.optionsOrUseCapture),
            ));
      return (t.removeChild(a), e);
    }
    return t.dispatchEvent(e);
  }),
    (sl.prototype.focus = function (e) {
      v(this._fragmentFiber.child, !0, Ev, e, void 0, void 0);
    }));
  function Ev(e, t) {
    return e.tag === 6 ? !1 : ((e = L(e)), I1(e, t));
  }
  sl.prototype.focusLast = function (e) {
    var t = [];
    v(this._fragmentFiber.child, !0, $f, t, void 0, void 0);
    for (var l = t.length - 1; 0 <= l && !Ev(t[l], e); l--);
  };
  function $f(e, t) {
    return (t.push(e), !1);
  }
  sl.prototype.blur = function () {
    var e = A(this._fragmentFiber);
    e !== null &&
      ((e = L(e)),
      (e = Si(e).activeElement),
      e !== null && v(this._fragmentFiber.child, !1, G1, e, void 0, void 0));
  };
  function G1(e, t) {
    return e.tag === 6
      ? !1
      : ((e = L(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  sl.prototype.observeUsing = function (e) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(e),
      v(this._fragmentFiber.child, !1, V1, e, void 0, void 0));
  };
  function V1(e, t) {
    return (e.tag === 6 || ((e = L(e)), t.observe(e)), !1);
  }
  sl.prototype.unobserveUsing = function (e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      (t.delete(e), v(this._fragmentFiber.child, !1, X1, e, void 0, void 0));
      for (var l = (t = 0); l < Hl.length; l++) {
        var a = Hl[l];
        a.fragmentInstance === this && a.observer === e
          ? e.unobserve(a.instance)
          : (Hl[t++] = a);
      }
      Hl.length = t;
    }
  };
  function X1(e, t) {
    return (e.tag === 6 || ((e = L(e)), t.unobserve(e)), !1);
  }
  var Hl = [],
    kf = !1;
  function Q1(e, t, l) {
    (Hl.push({ fragmentInstance: e, observer: t, instance: l }),
      kf ||
        ((kf = !0),
        P1(function () {
          kf = !1;
          var a = Hl;
          Hl = [];
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.observer.unobserve(i.instance);
          }
        })));
  }
  sl.prototype.getClientRects = function () {
    var e = [];
    return (v(this._fragmentFiber.child, !1, Z1, e, void 0, void 0), e);
  };
  function Z1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      (l.selectNodeContents(e), t.push.apply(t, l.getClientRects()));
    } else ((e = L(e)), t.push.apply(t, e.getClientRects()));
    return !1;
  }
  ((sl.prototype.getRootNode = function (e) {
    var t = A(this._fragmentFiber);
    return t === null ? this : L(t).getRootNode(e);
  }),
    (sl.prototype.compareDocumentPosition = function (e) {
      var t = A(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      v(this._fragmentFiber.child, !1, $f, l, void 0, void 0);
      var a = L(t);
      if (l.length === 0) {
        if (((l = a), H(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null; ) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (l = t);
        }
        t = this._fragmentFiber;
        var n = (a = l.compareDocumentPosition(e));
        return (
          l === e
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = X(t)[1]),
              l === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = L(l).compareDocumentPosition(e)),
                  (n =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((t = L(l[0])), (n = L(l[l.length - 1])));
      var i = H(this._fragmentFiber) ? t.parentElement : a;
      if (i == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (i =
          i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var f = t.compareDocumentPosition(e),
        h = n.compareDocumentPosition(e),
        p =
          f & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          h & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (h =
          a &&
          i &&
          f & Node.DOCUMENT_POSITION_FOLLOWING &&
          h & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (a && t === e) || (i && n === e) || p || h
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && t === e) || (!i && n === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : f),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        K1(t, this._fragmentFiber, l[0], l[l.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function K1(e, t, l, a, n) {
    var i = zt(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((l = !!i))
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return (
          (i = n.ownerDocument),
          n === i || n === i.documentElement || n === i.body
        );
      e: {
        for (i = t, t = A(t); i !== null; ) {
          if (
            !(
              (i.tag !== 5 && i.tag !== 3 && i.tag !== 27) ||
              (i !== t && i.alternate !== t)
            )
          ) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING
      ? ((t = !!i) &&
          !(t = i === l) &&
          ((t = Ce(l, i, he)),
          t === null
            ? (t = !1)
            : (v(t, !0, fe, i, l), (i = ee), (ee = null), (t = i !== null))),
        t)
      : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!i) &&
            !(t = i === a) &&
            ((t = Ce(a, i, he)),
            t === null
              ? (t = !1)
              : (v(t, !0, Re, i, a),
                (i = ee),
                (J = ee = null),
                (t = i !== null))),
          t)
        : !1;
  }
  function _v(e, t) {
    var l = e.ownerDocument.createRange();
    (l.selectNodeContents(e),
      (e = l.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + e.left,
        t
          ? window.scrollY + e.top
          : window.scrollY + e.bottom - window.innerHeight,
      ));
  }
  sl.prototype.scrollIntoView = function (e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    v(this._fragmentFiber.child, !1, $f, t, void 0, void 0);
    var l = e !== !1;
    if (t.length === 0) {
      var a = X(this._fragmentFiber);
      if (
        ((a = l ? a[1] || a[0] || A(this._fragmentFiber) : a[0] || a[1]),
        a === null)
      )
        return;
      if (a.tag === 6) {
        ((e = L(a)), _v(e, l));
        return;
      }
      if (((a = L(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((l = "host" in a ? a.host : null),
            l !== null && l.scrollIntoView(e));
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      (n.tag === 6 ? ((n = L(n)), _v(n, l)) : L(n).scrollIntoView(e),
        (a += l ? -1 : 1));
    }
  };
  function J1(e, t) {
    return ((e = L(e)), Tv(e, t), !1);
  }
  function Tv(e, t) {
    (e.reactFragments == null && (e.reactFragments = new Set()),
      e.reactFragments.add(t));
  }
  function Rv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          _u(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (i) {
          for (var f = 0, h = 0; h < Hl.length; h++) {
            var p = Hl[h];
            (p.fragmentInstance !== t ||
              p.observer !== i ||
              p.instance !== e) &&
              (Hl[f++] = p);
          }
          ((Hl.length = f), i.observe(e));
        }),
      Tv(e, t));
  }
  function $1(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          _u(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (i) {
          typeof i.rootMargin == "string" ? Q1(t, i, e) : i.unobserve(e);
        }),
      e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ff(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Ff(l), Et(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function k1(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Ql])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== n.rel ||
                e.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (n.src == null ? null : n.src) ||
                  e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = _l(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function F1(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = _l(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Nv(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = _l(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Wf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function If(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function W1(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function _l(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Pf = null;
  function xv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return _l(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function zv(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function I1(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      (e.ownerDocument.addEventListener("focus", l, !0),
        (e.focus || HTMLElement.prototype.focus).call(e, t));
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function P1(e) {
    hv(function () {
      hv(function (t) {
        return e(t);
      });
    });
  }
  function Ov(e, t, l) {
    switch (((t = Si(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(c(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(c(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(c(454));
        return e;
      default:
        throw Error(c(451));
    }
  }
  function Mv(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Fe(e, t, a, null, O1, n);
    }
    (l.dangerouslySetInnerHTML != null && (e.textContent = ""),
      e.onclick === Jl && (e.onclick = null),
      Et(e));
  }
  function es(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    Et(e);
  }
  var Tl = new Map(),
    Dv = new Set();
  function Ei(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ta = ye.d;
  ye.d = { f: ep, r: tp, D: lp, C: ap, L: np, m: up, X: rp, S: ip, M: cp };
  function ep() {
    var e = Ta.f(),
      t = Pr();
    return e || t;
  }
  function tp(e) {
    var t = Gt(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ah(t) : Ta.r(e);
  }
  var Tu = typeof document > "u" ? null : document;
  function Cv(e, t, l) {
    var a = Tu;
    if (a && typeof t == "string" && t) {
      var n = vl(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        Dv.has(n) ||
          (Dv.add(n),
          (e = { rel: e, crossOrigin: l, href: t }),
          a.querySelector(n) === null &&
            ((t = a.createElement("link")),
            Bt(t, "link", e),
            Se(t),
            a.head.appendChild(t))));
    }
  }
  function lp(e) {
    (Ta.D(e), Cv("dns-prefetch", e, null));
  }
  function ap(e, t) {
    (Ta.C(e, t), Cv("preconnect", e, t));
  }
  function np(e, t, l) {
    Ta.L(e, t, l);
    var a = Tu;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + vl(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + vl(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + vl(l.imageSizes) + '"]'))
        : (n += '[href="' + vl(e) + '"]');
      var i = n;
      switch (t) {
        case "style":
          i = Ru(e);
          break;
        case "script":
          i = Nu(e);
      }
      if (
        !(
          Tl.has(i) ||
          ((e = ie(
            {
              rel: "preload",
              href: t === "image" && l && l.imageSrcSet ? void 0 : e,
              as: t,
            },
            l,
          )),
          Tl.set(i, e),
          a.querySelector(n) !== null ||
            (t === "style" && a.querySelector(_i(i))) ||
            (t === "script" && a.querySelector(Ti(i))))
        )
      ) {
        var f = a.createElement("link");
        (Bt(f, "link", e),
          t === "style" &&
            ((f[ze] = !0),
            (f.onload = f.onerror =
              function () {
                Kl(f);
              })),
          Se(f),
          a.head.appendChild(f));
      }
    }
  }
  function up(e, t) {
    Ta.m(e, t);
    var l = Tu;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        n =
          'link[rel="modulepreload"][as="' + vl(a) + '"][href="' + vl(e) + '"]',
        i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Nu(e);
      }
      if (
        !Tl.has(i) &&
        ((e = ie({ rel: "modulepreload", href: e }, t)),
        Tl.set(i, e),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ti(i))) return;
        }
        ((a = l.createElement("link")),
          Bt(a, "link", e),
          Se(a),
          l.head.appendChild(a));
      }
    }
  }
  function ip(e, t, l) {
    Ta.S(e, t, l);
    var a = Tu;
    if (a && e) {
      var n = Zl(a).hoistableStyles,
        i = Ru(e);
      t = t || "default";
      var f = n.get(i);
      if (!f) {
        var h = { loading: 0, preload: null };
        if ((f = a.querySelector(_i(i)))) h.loading = 5;
        else {
          ((e = ie({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = Tl.get(i)) && ts(e, l));
          var p = (f = a.createElement("link"));
          (Se(p),
            Bt(p, "link", e),
            (p._p = new Promise(function (O, U) {
              ((p.onload = O), (p.onerror = U));
            })),
            p.addEventListener("load", function () {
              h.loading |= 1;
            }),
            p.addEventListener("error", function () {
              h.loading |= 2;
            }),
            (h.loading |= 4),
            ic(f, t, a));
        }
        ((f = { type: "stylesheet", instance: f, count: 1, state: h }),
          n.set(i, f));
      }
    }
  }
  function rp(e, t) {
    Ta.X(e, t);
    var l = Tu;
    if (l && e) {
      var a = Zl(l).hoistableScripts,
        n = Nu(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Ti(n))),
        i ||
          ((e = ie({ src: e, async: !0 }, t)),
          (t = Tl.get(n)) && ls(e, t),
          (i = l.createElement("script")),
          Se(i),
          Bt(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function cp(e, t) {
    Ta.M(e, t);
    var l = Tu;
    if (l && e) {
      var a = Zl(l).hoistableScripts,
        n = Nu(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Ti(n))),
        i ||
          ((e = ie({ src: e, async: !0, type: "module" }, t)),
          (t = Tl.get(n)) && ls(e, t),
          (i = l.createElement("script")),
          Se(i),
          Bt(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function Av(e, t, l, a) {
    var n = (n = ql.current) ? Ei(n) : null;
    if (!n) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = Ru(l.href)),
            (t = Zl(n).hoistableStyles),
            (a = t.get(l)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              t.set(l, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = Ru(l.href);
          var i = Zl(n).hoistableStyles,
            f = i.get(e);
          if (
            (f ||
              ((n = n.ownerDocument || n),
              (f = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, f),
              (i = n.querySelector(_i(e)))
                ? i._p || ((f.instance = i), (f.state.loading = 5))
                : ((i = Tl.get(e)),
                  i ||
                    ((i = {
                      rel: "preload",
                      as: "style",
                      href: l.href,
                      crossOrigin: l.crossOrigin,
                      integrity: l.integrity,
                      media: l.media,
                      hrefLang: l.hrefLang,
                      referrerPolicy: l.referrerPolicy,
                    }),
                    Tl.set(e, i)),
                  op(n, e, i, f.state))),
            t && a === null)
          )
            throw Error(c(528, ""));
          return f;
        }
        if (t && a !== null) throw Error(c(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((l = Nu(l)),
              (t = Zl(n).hoistableScripts),
              (a = t.get(l)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                t.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(c(444, e));
    }
  }
  function Ru(e) {
    return 'href="' + vl(e) + '"';
  }
  function _i(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function jv(e) {
    return ie({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function op(e, t, l, a) {
    if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
      if (t[ze] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((t = e.createElement("link")),
        (t[ze] = !0),
        (t.onload = t.onerror = Kl.bind(null, t)),
        Bt(t, "link", l),
        Se(t),
        e.head.appendChild(t));
    ((a.preload = t),
      t.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function Nu(e) {
    return '[src="' + vl(e) + '"]';
  }
  function Ti(e) {
    return "script[async]" + e;
  }
  function wv(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + vl(l.href) + '"]');
          if (a) return ((t.instance = a), Se(a), a);
          var n = ie({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Se(a),
            Bt(a, "style", n),
            ic(a, l.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          n = Ru(l.href);
          var i = e.querySelector(_i(n));
          if (i) return ((t.state.loading |= 4), (t.instance = i), Se(i), i);
          ((a = jv(l)),
            (n = Tl.get(n)) && ts(a, n),
            (i = (e.ownerDocument || e).createElement("link")),
            Se(i));
          var f = i;
          return (
            (f._p = new Promise(function (h, p) {
              ((f.onload = h), (f.onerror = p));
            })),
            Bt(i, "link", a),
            (t.state.loading |= 4),
            ic(i, l.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Nu(l.src)),
            (n = e.querySelector(Ti(i)))
              ? ((t.instance = n), Se(n), n)
              : ((a = l),
                (n = Tl.get(i)) && ((a = ie({}, l)), ls(a, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                Se(n),
                Bt(n, "link", a),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), ic(a, l.precedence, e));
    return t.instance;
  }
  function ic(e, t, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        i = n,
        f = 0;
      f < a.length;
      f++
    ) {
      var h = a[f];
      if (h.dataset.precedence === t) i = h;
      else if (i !== n) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function ts(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function ls(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var rc = null;
  function Uv(e, t, l) {
    if (rc === null) {
      var a = new Map(),
        n = (rc = new Map());
      n.set(l, a);
    } else ((n = rc), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), l = l.getElementsByTagName(e), n = 0;
      n < l.length;
      n++
    ) {
      var i = l[n];
      if (
        !(
          i[Ql] ||
          i[rt] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var f = i.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(i) : a.set(f, [i]);
      }
    }
    return a;
  }
  function as(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function fp(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Hv(e, t) {
    return (
      e === "img" &&
      t.src != null &&
      t.src !== "" &&
      t.onLoad == null &&
      t.loading !== "lazy"
    );
  }
  function Lv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Bv(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function Yv(e, t) {
    typeof t.decode == "function" &&
      (e.imgCount++,
      t.complete || ((e.imgBytes += Bv(t)), e.suspenseyImages.push(t)),
      (e = hp.bind(e)),
      t.decode().then(e, e));
  }
  function sp(e, t, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = Ru(a.href),
          i = t.querySelector(_i(n));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Ri.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = i),
            Se(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (a = jv(a)),
          (n = Tl.get(n)) && ts(a, n),
          (i = i.createElement("link")),
          Se(i));
        var f = i;
        ((f._p = new Promise(function (h, p) {
          ((f.onload = h), (f.onerror = p));
        })),
          Bt(i, "link", a),
          (l.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = Ri.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var cc = 0;
  function dp(e, t) {
    return (
      e.stylesheets && e.count === 0 && fc(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((e.stylesheets && fc(e, e.stylesheets), e.unsuspend)) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            }, 6e4 + t);
            0 < e.imgBytes && cc === 0 && (cc = 62500 * D1());
            var n = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && fc(e, e.stylesheets), e.unsuspend))
                ) {
                  var i = e.unsuspend;
                  ((e.unsuspend = null), i());
                }
              },
              (e.imgBytes > cc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = l),
              function () {
                ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function qv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) fc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        ((e.unsuspend = null), t());
      }
    }
  }
  function Ri() {
    (this.count--, qv(this));
  }
  function hp() {
    (this.imgCount--, qv(this));
  }
  var oc = null;
  function fc(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (oc = new Map()),
        t.forEach(mp, e),
        (oc = null),
        Ri.call(e)));
  }
  function mp(e, t) {
    if (!(t.state.loading & 4)) {
      var l = oc.get(e);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), oc.set(e, l));
        for (
          var n = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < n.length;
          i++
        ) {
          var f = n[i];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") &&
            (l.set(f.dataset.precedence, f), (a = f));
        }
        a && l.set(null, a);
      }
      ((n = t.instance),
        (f = n.getAttribute("data-precedence")),
        (i = l.get(f) || a),
        i === a && l.set(null, n),
        l.set(f, n),
        this.count++,
        (a = Ri.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        i
          ? i.parentNode.insertBefore(n, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var xu = {
    $$typeof: Xe,
    Provider: null,
    Consumer: null,
    _currentValue: tt,
    _currentValue2: tt,
    _threadCount: 0,
  };
  function vp(e, t, l, a, n, i, f, h, p) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = ge(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = ge(0)),
      (this.hiddenUpdates = ge(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = i),
      (this.onRecoverableError = f),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = p),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function Gv(e, t, l, a, n, i, f, h, p, O, U, Y) {
    return (
      (e = new vp(e, t, l, f, p, O, U, Y, h)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = Ft(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = go()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: a, isDehydrated: l, cache: t }),
      Eo(i),
      e
    );
  }
  function Vv(e) {
    return e ? ((e = In), e) : In;
  }
  function Xv(e, t, l, a, n, i) {
    ((n = Vv(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = La(t)),
      (a.payload = { element: l }),
      (i = i === void 0 ? null : i),
      i !== null && (a.callback = i),
      (l = Ba(e, a, t)),
      l !== null && (el(l, e, t), ti(l, e, t)));
  }
  function Qv(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function ns(e, t) {
    (Qv(e, t), (e = e.alternate) && Qv(e, t));
  }
  function Zv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = dn(e, 67108864);
      (t !== null && el(t, e, 67108864), ns(e, 67108864));
    }
  }
  function Kv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = fl();
      t = He(t);
      var l = dn(e, t);
      (l !== null && el(l, e, t), ns(e, t));
    }
  }
  var zu = !0;
  function yp(e, t, l, a) {
    var n = ne.T;
    ne.T = null;
    var i = ye.p;
    try {
      ((ye.p = 2), us(e, t, l, a));
    } finally {
      ((ye.p = i), (ne.T = n));
    }
  }
  function gp(e, t, l, a) {
    var n = ne.T;
    ne.T = null;
    var i = ye.p;
    try {
      ((ye.p = 8), us(e, t, l, a));
    } finally {
      ((ye.p = i), (ne.T = n));
    }
  }
  function us(e, t, l, a) {
    if (zu) {
      var n = is(a);
      if (n === null) (qf(e, t, a, sc, l), $v(e, a));
      else if (bp(n, e, t, l, a)) a.stopPropagation();
      else if (($v(e, a), t & 4 && -1 < pp.indexOf(e))) {
        for (; n !== null; ) {
          var i = Gt(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var f = P(i.pendingLanes);
                  if (f !== 0) {
                    var h = i;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var p = 1 << (31 - Zt(f));
                      ((h.entanglements[1] |= p), (f &= ~p));
                    }
                    (aa(i), (Qe & 6) === 0 && ((Fr = Qt() + 500), gi(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((h = dn(i, 2)), h !== null && el(h, i, 2), Pr(), ns(i, 2));
            }
          if (((i = is(a)), i === null && qf(e, t, a, sc, l), i === n)) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else qf(e, t, a, null, l);
    }
  }
  function is(e) {
    return ((e = Xc(e)), rs(e));
  }
  var sc = null;
  function rs(e) {
    if (((sc = null), (e = zt(e)), e !== null)) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = m(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = y(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((sc = e), null);
  }
  function Jv(e) {
    switch (e) {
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
        switch ($i()) {
          case rn:
            return 2;
          case Lu:
            return 8;
          case xa:
          case Uc:
            return 32;
          case Bu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var cs = !1,
    Fa = null,
    Wa = null,
    Ia = null,
    Ni = new Map(),
    xi = new Map(),
    Pa = [],
    pp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function $v(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fa = null;
        break;
      case "dragenter":
      case "dragleave":
        Wa = null;
        break;
      case "mouseover":
      case "mouseout":
        Ia = null;
        break;
      case "pointerover":
      case "pointerout":
        Ni.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xi.delete(t.pointerId);
    }
  }
  function zi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: i,
          targetContainers: [n],
        }),
        t !== null && ((t = Gt(t)), t !== null && Zv(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e);
  }
  function bp(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ((Fa = zi(Fa, e, t, l, a, n)), !0);
      case "dragenter":
        return ((Wa = zi(Wa, e, t, l, a, n)), !0);
      case "mouseover":
        return ((Ia = zi(Ia, e, t, l, a, n)), !0);
      case "pointerover":
        var i = n.pointerId;
        return (Ni.set(i, zi(Ni.get(i) || null, e, t, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (i = n.pointerId),
          xi.set(i, zi(xi.get(i) || null, e, t, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function kv(e) {
    var t = zt(e.target);
    if (t !== null) {
      var l = d(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = m(l)), t !== null)) {
            ((e.blockedOn = t),
              za(e.priority, function () {
                Kv(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = y(l)), t !== null)) {
            ((e.blockedOn = t),
              za(e.priority, function () {
                Kv(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function dc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = is(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Vc = a), l.target.dispatchEvent(a), (Vc = null));
      } else return ((t = Gt(l)), t !== null && Zv(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function Fv(e, t, l) {
    dc(e) && l.delete(t);
  }
  function Sp() {
    ((cs = !1),
      Fa !== null && dc(Fa) && (Fa = null),
      Wa !== null && dc(Wa) && (Wa = null),
      Ia !== null && dc(Ia) && (Ia = null),
      Ni.forEach(Fv),
      xi.forEach(Fv));
  }
  function hc(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      cs ||
        ((cs = !0),
        u.unstable_scheduleCallback(u.unstable_NormalPriority, Sp)));
  }
  var mc = null;
  function Wv(e) {
    mc !== e &&
      ((mc = e),
      u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
        mc === e && (mc = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            a = e[t + 1],
            n = e[t + 2];
          if (typeof a != "function") {
            if (rs(a || l) === null) continue;
            break;
          }
          var i = Gt(l);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Vo(i, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function Ou(e) {
    function t(p) {
      return hc(p, e);
    }
    (Fa !== null && hc(Fa, e),
      Wa !== null && hc(Wa, e),
      Ia !== null && hc(Ia, e),
      Ni.forEach(t),
      xi.forEach(t));
    for (var l = 0; l < Pa.length; l++) {
      var a = Pa[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Pa.length && ((l = Pa[0]), l.blockedOn === null); )
      (kv(l), l.blockedOn === null && Pa.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          i = l[a + 1],
          f = n[ot] || null;
        if (typeof i == "function") f || Wv(l);
        else if (f) {
          var h = null;
          if (i && i.hasAttribute("formAction")) {
            if (((n = i), (f = i[ot] || null))) h = f.formAction;
            else if (rs(n) !== null) continue;
          } else h = f.action;
          (typeof h == "function" ? (l[a + 1] = h) : (l.splice(a, 3), (a -= 3)),
            Wv(l));
        }
      }
  }
  function Iv() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (f) {
              return (n = f);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function os(e) {
    this._internalRoot = e;
  }
  ((vc.prototype.render = os.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(c(409));
      var l = t.current,
        a = fl();
      Xv(l, a, e, t, null, null);
    }),
    (vc.prototype.unmount = os.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Xv(e.current, 2, null, e, null, null), Pr(), (t[jt] = null));
        }
      }));
  function vc(e) {
    this._internalRoot = e;
  }
  vc.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = At();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Pa.length && t !== 0 && t < Pa[l].priority; l++);
      (Pa.splice(l, 0, e), l === 0 && kv(e));
    }
  };
  var Pv = r.version;
  if (Pv !== "19.3.1") throw Error(c(527, Pv, "19.3.1"));
  ye.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(c(188))
        : ((e = Object.keys(e).join(",")), Error(c(268, e)));
    return (
      (e = T(t)),
      (e = e !== null ? R(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var Ep = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ne,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!yc.isDisabled && yc.supportsFiber)
      try {
        ((Vl = yc.inject(Ep)), (Rt = yc));
      } catch {}
  }
  return (
    (Mi.createRoot = function (e, t) {
      if (!s(e)) throw Error(c(299));
      var l = !1,
        a = "",
        n = Vh,
        i = Xh,
        f = Qh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (f = t.onRecoverableError)),
        (t = Gv(e, 1, !1, null, null, l, a, null, n, i, f, Iv)),
        (e[jt] = t.current),
        Yf(e),
        new os(t)
      );
    }),
    (Mi.hydrateRoot = function (e, t, l) {
      if (!s(e)) throw Error(c(299));
      var a = !1,
        n = "",
        i = Vh,
        f = Xh,
        h = Qh,
        p = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
          l.onCaughtError !== void 0 && (f = l.onCaughtError),
          l.onRecoverableError !== void 0 && (h = l.onRecoverableError),
          l.formState !== void 0 && (p = l.formState)),
        (t = Gv(e, 1, !0, t, l ?? null, a, n, p, i, f, h, Iv)),
        (t.context = Vv(null)),
        (l = t.current),
        (a = fl()),
        (a = He(a)),
        (n = La(a)),
        (n.callback = null),
        Ba(l, n, a),
        (l = a),
        (t.current.lanes = l),
        se(t, l),
        aa(t),
        (e[jt] = t.current),
        Yf(e),
        new vc(t)
      );
    }),
    (Mi.version = "19.3.1"),
    Mi
  );
}
var oy;
function Up() {
  if (oy) return ds.exports;
  oy = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (ds.exports = wp()), ds.exports);
}
var Hp = Up();
var Qy = (u) => {
    throw TypeError(u);
  },
  Zy = (u, r, o) => r.has(u) || Qy("Cannot " + o),
  Rl = (u, r, o) => (
    Zy(u, r, "read from private field"),
    o ? o.call(u) : r.get(u)
  ),
  ji = (u, r, o) =>
    r.has(u)
      ? Qy("Cannot add the same private member more than once")
      : r instanceof WeakSet
        ? r.add(u)
        : r.set(u, o),
  na = (u, r, o, c) => (Zy(u, r, "write to private field"), r.set(u, o), o),
  Yi = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,
  xc = /^[\\/]{2}/;
function Ky(u, r) {
  return r + u.replace(/\\/g, "/");
}
var fy = "popstate";
function sy(u) {
  return (
    typeof u == "object" &&
    u != null &&
    "pathname" in u &&
    "search" in u &&
    "hash" in u &&
    "state" in u &&
    "key" in u
  );
}
function Lp(u = {}) {
  function r(c, s) {
    let d = s.state?.masked,
      { pathname: m, search: y, hash: g } = d || c.location;
    return Hi(
      "",
      { pathname: m, search: y, hash: g },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || "default",
      d
        ? {
            pathname: c.location.pathname,
            search: c.location.search,
            hash: c.location.hash,
          }
        : void 0,
    );
  }
  function o(c, s) {
    return typeof s == "string" ? s : tl(s);
  }
  return Yp(r, o, null, u);
}
function xe(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function St(u, r) {
  if (!u) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function Bp() {
  return Math.random().toString(36).substring(2, 10);
}
function dy(u, r) {
  return {
    usr: u.state,
    key: u.key,
    idx: r,
    masked: u.mask
      ? { pathname: u.pathname, search: u.search, hash: u.hash }
      : void 0,
  };
}
function Hi(u, r, o = null, c, s) {
  return {
    pathname: typeof u == "string" ? u : u.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? ra(r) : r),
    state: o,
    key: (r && r.key) || c || Bp(),
    mask: s,
  };
}
function tl({ pathname: u = "/", search: r = "", hash: o = "" }) {
  return (
    r && r !== "?" && (u += r.charAt(0) === "?" ? r : "?" + r),
    o && o !== "#" && (u += o.charAt(0) === "#" ? o : "#" + o),
    u
  );
}
function ra(u) {
  let r = {};
  if (u) {
    let o = u.indexOf("#");
    o >= 0 && ((r.hash = u.substring(o)), (u = u.substring(0, o)));
    let c = u.indexOf("?");
    (c >= 0 && ((r.search = u.substring(c)), (u = u.substring(0, c))),
      u && (r.pathname = u));
  }
  return r;
}
function Yp(u, r, o, c = {}) {
  let { window: s = document.defaultView, v5Compat: d = !1 } = c,
    m = s.history,
    y = "POP",
    g = null,
    T = R();
  T == null && ((T = 0), m.replaceState({ ...m.state, idx: T }, ""));
  function R() {
    return (m.state || { idx: null }).idx;
  }
  function v() {
    y = "POP";
    let L = R(),
      ee = L == null ? null : L - T;
    ((T = L), g && g({ action: y, location: Z.location, delta: ee }));
  }
  function A(L, ee) {
    y = "PUSH";
    let J = sy(L) ? L : Hi(Z.location, L, ee);
    T = R() + 1;
    let fe = dy(J, T),
      Re = Z.createHref(J.mask || J);
    try {
      m.pushState(fe, "", Re);
    } catch (he) {
      if (he instanceof DOMException && he.name === "DataCloneError") throw he;
      s.location.assign(Re);
    }
    d && g && g({ action: y, location: Z.location, delta: 1 });
  }
  function H(L, ee) {
    y = "REPLACE";
    let J = sy(L) ? L : Hi(Z.location, L, ee);
    T = R();
    let fe = dy(J, T),
      Re = Z.createHref(J.mask || J);
    (m.replaceState(fe, "", Re),
      d && g && g({ action: y, location: Z.location, delta: 0 }));
  }
  function X(L) {
    return Jy(s, L);
  }
  let Z = {
    get action() {
      return y;
    },
    get location() {
      return u(s, m);
    },
    listen(L) {
      if (g) throw new Error("A history only accepts one active listener");
      return (
        s.addEventListener(fy, v),
        (g = L),
        () => {
          (s.removeEventListener(fy, v), (g = null));
        }
      );
    },
    createHref(L) {
      return r(s, L);
    },
    createURL: X,
    encodeLocation(L) {
      let ee = X(L);
      return { pathname: ee.pathname, search: ee.search, hash: ee.hash };
    },
    push: A,
    replace: H,
    go(L) {
      return m.go(L);
    },
  };
  return Z;
}
function Jy(u, r, o = !1) {
  let c = "http://localhost";
  (u &&
    (c = u.location.origin !== "null" ? u.location.origin : u.location.href),
    xe(c, "No window.location.(origin|href) available to create URL"));
  let s = typeof r == "string" ? r : tl(r);
  return (
    (s = s.replace(/ $/, "%20")),
    !o && xc.test(s) && (s = c + s),
    new URL(s, c)
  );
}
var _s = new URL("http://localhost");
function $y(u) {
  if (u.createURL) return u.createURL("/");
  try {
    return new URL(u.createHref("/"), _s);
  } catch {
    return _s;
  }
}
function ys(u, r) {
  return (
    u.origin === r.origin &&
    (u.origin !== "null" || (u.protocol === r.protocol && u.host === r.host))
  );
}
var qp = /^\/\/[^\\/]/;
function hy(u) {
  return qp.test(u.replace(/[\t\n\r]/g, ""));
}
function ky(u, r) {
  if (u.startsWith("//")) return hy(u);
  let o = r.protocol.toLowerCase();
  if (!u.toLowerCase().startsWith(o)) return !1;
  let c = u.slice(o.length);
  return r.host === "" || (c.startsWith("//") && hy(c));
}
function Fy(u) {
  let r = u.replace(/[\t\n\r]/g, ""),
    o = 0;
  for (; r.charCodeAt(o) <= 32; ) o++;
  if (((r = r.slice(o)), !Yi.test(r))) return;
  let c;
  try {
    c = new URL(u, _s);
  } catch {
    return;
  }
  if (!ky(u, c)) throw new Error("External navigation is not allowed");
}
function Cn(u, r, o, c) {
  let s = null;
  try {
    s = u == null ? null : new URL(u, o);
  } catch {}
  let d = new URL(r, o),
    m = s != null && !ys(s, o),
    y = !ys(d, o);
  if (c === "reject") {
    if (m || y) throw new Error("External navigation is not allowed");
  } else if (y && (s == null || !ky(u, s) || !ys(s, d)))
    throw new Error("External navigation is not allowed");
}
var wi,
  my = class {
    constructor(u) {
      if ((ji(this, wi, new Map()), u)) for (let [r, o] of u) this.set(r, o);
    }
    get(u) {
      if (Rl(this, wi).has(u)) return Rl(this, wi).get(u);
      if (u.defaultValue !== void 0) return u.defaultValue;
      throw new Error("No value found for context");
    }
    set(u, r) {
      Rl(this, wi).set(u, r);
    }
  };
wi = new WeakMap();
var Gp = new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function Vp(u) {
  return Gp.has(u);
}
var Xp = new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "middleware",
  "children",
]);
function Qp(u) {
  return Xp.has(u);
}
function Zp(u) {
  return u.index === !0;
}
function Li(u, r, o = [], c = {}, s = !1) {
  return u.map((d, m) => {
    let y = [...o, String(m)],
      g = typeof d.id == "string" ? d.id : y.join("-");
    if (
      (xe(
        d.index !== !0 || !d.children,
        "Cannot specify children on an index route",
      ),
      xe(
        s || !c[g],
        `Found a route id collision on id "${g}".  Route id's must be globally unique within Data Router usages`,
      ),
      Zp(d))
    ) {
      let T = { ...d, id: g };
      return ((c[g] = vy(T, r(T))), T);
    } else {
      let T = { ...d, id: g, children: void 0 };
      return (
        (c[g] = vy(T, r(T))),
        d.children && (T.children = Li(d.children, r, y, c, s)),
        T
      );
    }
  });
}
function vy(u, r) {
  return Object.assign(u, {
    ...r,
    ...(typeof r.lazy == "object" && r.lazy != null
      ? { lazy: { ...u.lazy, ...r.lazy } }
      : {}),
  });
}
function Wy(u, r, o = "/") {
  return Ll(u, r, o, !1);
}
function Ll(u, r, o, c, s) {
  let d = typeof r == "string" ? ra(r) : r,
    m = zl(d.pathname || "/", o);
  if (m == null) return null;
  let y = s ?? Sc(u),
    g = null,
    T = nb(m);
  for (let R = 0; g == null && R < y.length; ++R) g = lb(y[R], T, c);
  return g;
}
function Kp(u, r) {
  let { route: o, pathname: c, params: s } = u;
  return {
    id: o.id,
    pathname: c,
    params: s,
    data: r[o.id],
    loaderData: r[o.id],
    handle: o.handle,
  };
}
function Sc(u) {
  let r = Iy(u);
  return (Jp(r), r);
}
function Iy(u, r = [], o = [], c = "", s = !1) {
  let d = (m, y, g = s, T) => {
    let R = {
      relativePath: T === void 0 ? m.path || "" : T,
      caseSensitive: m.caseSensitive === !0,
      childrenIndex: y,
      route: m,
    };
    if (R.relativePath.startsWith("/")) {
      if (!R.relativePath.startsWith(c) && g) return;
      (xe(
        R.relativePath.startsWith(c),
        `Absolute route path "${R.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (R.relativePath = R.relativePath.slice(c.length)));
    }
    let v = xl([c, R.relativePath]),
      A = o.concat(R);
    (m.children &&
      m.children.length > 0 &&
      (xe(
        m.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${v}".`,
      ),
      Iy(m.children, r, A, v, g)),
      !(m.path == null && !m.index) &&
        r.push({
          path: v,
          score: eb(v, m.index),
          routesMeta: A.map((H, X) => {
            let [Z, L] = t0(
              H.relativePath,
              H.caseSensitive,
              X === A.length - 1,
            );
            return { ...H, matcher: Z, compiledParams: L };
          }),
        }));
  };
  return (
    u.forEach((m, y) => {
      if ((ab(m, o), m.path === "" || !m.path?.includes("?"))) d(m, y);
      else for (let g of Py(m.path)) d(m, y, !0, g);
    }),
    r
  );
}
function Py(u) {
  let r = u.split("/");
  if (r.length === 0) return [];
  let [o, ...c] = r,
    s = o.endsWith("?"),
    d = o.replace(/\?$/, "");
  if (c.length === 0) return s ? [d, ""] : [d];
  let m = Py(c.join("/")),
    y = [];
  return (
    y.push(...m.map((g) => (g === "" ? d : [d, g].join("/")))),
    s && y.push(...m),
    y.map((g) => (u.startsWith("/") && g === "" ? "/" : g))
  );
}
function Jp(u) {
  u.sort((r, o) =>
    r.score !== o.score
      ? o.score - r.score
      : tb(
          r.routesMeta.map((c) => c.childrenIndex),
          o.routesMeta.map((c) => c.childrenIndex),
        ),
  );
}
var $p = /^:[\w-]+$/,
  kp = 3,
  Fp = 2,
  Wp = 1,
  Ip = 10,
  Pp = -2,
  yy = (u) => u === "*";
function eb(u, r) {
  let o = u.split("/"),
    c = o.length;
  return (
    o.some(yy) && (c += Pp),
    r && (c += Fp),
    o
      .filter((s) => !yy(s))
      .reduce((s, d) => s + ($p.test(d) ? kp : d === "" ? Wp : Ip), c)
  );
}
function tb(u, r) {
  return u.length === r.length && u.slice(0, -1).every((c, s) => c === r[s])
    ? u[u.length - 1] - r[r.length - 1]
    : 0;
}
function lb(u, r, o = !1) {
  let { routesMeta: c } = u,
    s = {},
    d = "/",
    m = [];
  for (let y = 0; y < c.length; ++y) {
    let g = c[y],
      T = y === c.length - 1,
      R = d === "/" ? r : r.slice(d.length) || "/",
      v = { path: g.relativePath, caseSensitive: g.caseSensitive, end: T },
      A =
        g.matcher && g.compiledParams
          ? e0(v, R, g.matcher, g.compiledParams)
          : Nc(v, R),
      H = g.route;
    if (
      (!A &&
        T &&
        o &&
        !c[c.length - 1].route.index &&
        (A = Nc(
          { path: g.relativePath, caseSensitive: g.caseSensitive, end: !1 },
          R,
        )),
      !A)
    )
      return null;
    (Object.assign(s, A.params),
      m.push({
        params: s,
        pathname: xl([d, A.pathname]),
        pathnameBase: rb(xl([d, A.pathnameBase])),
        route: H,
      }),
      A.pathnameBase !== "/" && (d = xl([d, A.pathnameBase])));
  }
  return m;
}
var Rc = 12;
function ab(u, r) {
  let o = Ts(u.path);
  for (let c of r) o += Ts(c.route.path);
  xe(
    o <= Rc,
    `Route path ${JSON.stringify(u.path)} exceeds the limit of ${Rc} optional segments, counting its parent routes.`,
  );
}
function Ts(u) {
  return u ? u.split("?").length - 1 : 0;
}
function Nc(u, r) {
  typeof u == "string" && (u = { path: u, caseSensitive: !1, end: !0 });
  let { path: o } = u;
  if (Ts(o) > Rc)
    throw new Error(
      `Path pattern ${JSON.stringify(o)} exceeds the limit of ${Rc} optional segments.`,
    );
  let [c, s] = t0(o, u.caseSensitive, u.end);
  return e0(u, r, c, s);
}
function e0(u, r, o, c) {
  let s = r.match(o);
  if (!s) return null;
  let d = s[0],
    m = wu(d, 1),
    y = s.slice(1);
  return {
    params: c.reduce((T, { paramName: R, isOptional: v }, A) => {
      if (R === "*") {
        let X = y[A] || "";
        m = wu(d.slice(0, d.length - X.length), 1);
      }
      const H = y[A];
      return (
        v && !H ? (T[R] = void 0) : (T[R] = (H || "").replace(/%2F/g, "/")),
        T
      );
    }, {}),
    pathname: d,
    pathnameBase: m,
    pattern: u,
  };
}
function t0(u, r = !1, o = !0) {
  St(
    u === "*" || !u.endsWith("*") || u.endsWith("/*"),
    `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`,
  );
  let c = [],
    s =
      "^" +
      u
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (m, y, g, T, R) => {
          if ((c.push({ paramName: y, isOptional: g != null }), g)) {
            let v = R.charAt(T + m.length);
            return v && v !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    u.endsWith("*")
      ? (c.push({ paramName: "*" }),
        (s += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : o
        ? (s += "\\/*$")
        : u !== "" && u !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s, r ? void 0 : "i"), c]
  );
}
function nb(u) {
  try {
    return u
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      St(
        !1,
        `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`,
      ),
      u
    );
  }
}
function zl(u, r) {
  if (r === "/") return u;
  if (!u.toLowerCase().startsWith(r.toLowerCase())) return null;
  let o = r.endsWith("/") ? r.length - 1 : r.length,
    c = u.charAt(o);
  return c && c !== "/" ? null : u.slice(o) || "/";
}
function ub({ basename: u, pathname: r }) {
  return r === "/" ? u : xl([u, r]);
}
var Cs = (u) => Yi.test(u);
function ib(u, r = "/") {
  let {
      pathname: o,
      search: c = "",
      hash: s = "",
    } = typeof u == "string" ? ra(u) : u,
    d;
  return (
    o
      ? ((o = js(o)),
        o.startsWith("/") || o.startsWith("\\")
          ? (d = gy(o.substring(1), "/"))
          : (d = gy(o, r)))
      : (d = r),
    { pathname: d, search: cb(c), hash: ob(s) }
  );
}
function gy(u, r) {
  let o = wu(r).split("/");
  return (
    u.split("/").forEach((s) => {
      s === ".." ? o.length > 1 && o.pop() : s !== "." && o.push(s);
    }),
    o.length > 1 ? o.join("/") : "/"
  );
}
function gs(u, r, o, c) {
  return `Cannot include a '${u}' character in a manually specified \`to.${r}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function l0(u) {
  return u.filter(
    (r, o) => o === 0 || (r.route.path && r.route.path.length > 0),
  );
}
function As(u) {
  let r = l0(u);
  return r.map((o, c) => (c === r.length - 1 ? o.pathname : o.pathnameBase));
}
function zc(u, r, o, c = !1) {
  let s;
  typeof u == "string"
    ? (s = ra(u))
    : ((s = { ...u }),
      xe(
        !s.pathname || !s.pathname.includes("?"),
        gs("?", "pathname", "search", s),
      ),
      xe(
        !s.pathname || !s.pathname.includes("#"),
        gs("#", "pathname", "hash", s),
      ),
      xe(!s.search || !s.search.includes("#"), gs("#", "search", "hash", s)));
  let d = u === "" || s.pathname === "",
    m = d ? "/" : s.pathname,
    y;
  if (m == null) y = o;
  else {
    let v = r.length - 1;
    if (!c && m.startsWith("..")) {
      let A = m.split("/");
      for (; A[0] === ".."; ) (A.shift(), (v -= 1));
      s.pathname = A.join("/");
    }
    y = v >= 0 ? r[v] : "/";
  }
  let g = ib(s, y),
    T = m && m !== "/" && m.endsWith("/"),
    R = (d || m === ".") && o.endsWith("/");
  return (!g.pathname.endsWith("/") && (T || R) && (g.pathname += "/"), g);
}
var js = (u) => u.replace(/[\\/]{2,}/g, "/"),
  xl = (u) => js(u.join("/"));
function wu(u, r = 0) {
  let o = u.length;
  for (; o > r && u.charCodeAt(o - 1) === 47; ) o--;
  return o === u.length ? u : u.slice(0, o);
}
var rb = (u) => wu(u).replace(/^\/*/, "/"),
  cb = (u) => (!u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u),
  ob = (u) => (!u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u),
  fb = [
    "EvalError",
    "RangeError",
    "ReferenceError",
    "SyntaxError",
    "TypeError",
    "URIError",
  ],
  qi = class {
    constructor(u, r, o, c = !1) {
      ((this.status = u),
        (this.statusText = r || ""),
        (this.internal = c),
        o instanceof Error
          ? ((this.data = o.toString()), (this.error = o))
          : (this.data = o));
    }
  };
function Bi(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.internal == "boolean" &&
    "data" in u
  );
}
function Gi(u) {
  let r = u.map((o) => o.route.path).filter(Boolean);
  return xl(r) || "/";
}
var a0 =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function n0(u, r) {
  let o = u;
  if (typeof o != "string" || !Yi.test(o))
    return { absoluteURL: void 0, isExternal: !1, to: o };
  let c = o,
    s = !1;
  if (a0)
    try {
      let d = new URL(window.location.href),
        m = xc.test(o) ? new URL(Ky(o, d.protocol)) : new URL(o),
        y = zl(m.pathname, r);
      m.origin === d.origin && y != null
        ? (o = y + m.search + m.hash)
        : (s = !0);
    } catch {
      St(
        !1,
        `<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: c, isExternal: s, to: o };
}
var an = Symbol("Uninstrumented");
function sb(u, r) {
  let o = {
    lazy: [],
    "lazy.loader": [],
    "lazy.action": [],
    "lazy.middleware": [],
    middleware: [],
    loader: [],
    action: [],
  };
  u.forEach((s) =>
    s({
      id: r.id,
      index: r.index,
      path: r.path,
      instrument(d) {
        let m = Object.keys(o);
        for (let y of m) d[y] && o[y].push(d[y]);
      },
    }),
  );
  let c = {};
  if (typeof r.lazy == "function" && o.lazy.length > 0) {
    let s = Au(o.lazy, r.lazy, () => {});
    s && (c.lazy = s);
  }
  if (typeof r.lazy == "object") {
    let s = r.lazy;
    ["middleware", "loader", "action"].forEach((d) => {
      let m = s[d],
        y = o[`lazy.${d}`];
      if (typeof m == "function" && y.length > 0) {
        let g = Au(y, m, () => {});
        g && (c.lazy = Object.assign(c.lazy || {}, { [d]: g }));
      }
    });
  }
  return (
    ["loader", "action"].forEach((s) => {
      let d = r[s];
      if (typeof d == "function" && o[s].length > 0) {
        let m = d[an] ?? d,
          y = Au(o[s], m, (...g) => py(g[0]));
        y &&
          (s === "loader" && m.hydrate === !0 && (y.hydrate = !0),
          (y[an] = m),
          (c[s] = y));
      }
    }),
    r.middleware &&
      r.middleware.length > 0 &&
      o.middleware.length > 0 &&
      (c.middleware = r.middleware.map((s) => {
        let d = s[an] ?? s,
          m = Au(o.middleware, d, (...y) => py(y[0]));
        return m ? ((m[an] = d), m) : s;
      })),
    c
  );
}
function db(u, r) {
  let o = { navigate: [], fetch: [] };
  if (
    (r.forEach((c) =>
      c({
        instrument(s) {
          let d = Object.keys(s);
          for (let m of d) s[m] && o[m].push(s[m]);
        },
      }),
    ),
    o.navigate.length > 0)
  ) {
    let c = u.navigate[an] ?? u.navigate,
      s = Au(o.navigate, c, (...d) => {
        let [m, y] = d;
        return {
          to:
            typeof m == "number" || typeof m == "string" ? m : m ? tl(m) : ".",
          ...by(u, y ?? {}),
        };
      });
    s && ((s[an] = c), (u.navigate = s));
  }
  if (o.fetch.length > 0) {
    let c = u.fetch[an] ?? u.fetch,
      s = Au(o.fetch, c, (...d) => {
        let [m, , y, g] = d;
        return { href: y ?? ".", fetcherKey: m, ...by(u, g ?? {}) };
      });
    s && ((s[an] = c), (u.fetch = s));
  }
  return u;
}
function Au(u, r, o) {
  return u.length === 0
    ? null
    : async (...c) => {
        let s = await u0(u, o(...c), () => r(...c), u.length - 1);
        if (s.type === "error") throw s.value;
        return s.value;
      };
}
async function u0(u, r, o, c) {
  let s = u[c],
    d;
  if (s) {
    let m,
      y = async () => (
        m
          ? console.error(
              "You cannot call instrumented handlers more than once",
            )
          : (m = u0(u, r, o, c - 1)),
        (d = await m),
        xe(d, "Expected a result"),
        d.type === "error" && d.value instanceof Error
          ? { status: "error", error: d.value }
          : { status: "success", error: void 0 }
      );
    try {
      await s(y, r);
    } catch (g) {
      console.error("An instrumentation function threw an error:", g);
    }
    (m || (await y()), await m);
  } else
    try {
      d = { type: "success", value: await o() };
    } catch (m) {
      d = { type: "error", value: m };
    }
  return (
    d || {
      type: "error",
      value: new Error("No result assigned in instrumentation chain."),
    }
  );
}
function py(u) {
  let { request: r, context: o, params: c, pattern: s } = u;
  return { request: hb(r), params: { ...c }, pattern: s, context: mb(o) };
}
function by(u, r) {
  return {
    currentUrl: tl(u.state.location),
    ...("formMethod" in r ? { formMethod: r.formMethod } : {}),
    ...("formEncType" in r ? { formEncType: r.formEncType } : {}),
    ...("formData" in r ? { formData: r.formData } : {}),
    ...("body" in r ? { body: r.body } : {}),
  };
}
function hb(u) {
  return {
    method: u.method,
    url: u.url,
    headers: { get: (...r) => u.headers.get(...r) },
  };
}
function mb(u) {
  if (yb(u)) {
    let r = { ...u };
    return (Object.freeze(r), r);
  } else return { get: (r) => u.get(r) };
}
var vb = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function yb(u) {
  if (u === null || typeof u != "object") return !1;
  const r = Object.getPrototypeOf(u);
  return (
    r === Object.prototype ||
    r === null ||
    Object.getOwnPropertyNames(r).sort().join("\0") === vb
  );
}
var i0 = ["POST", "PUT", "PATCH", "DELETE"],
  gb = new Set(i0),
  pb = ["GET", ...i0],
  bb = new Set(pb),
  r0 = new Set([301, 302, 303, 307, 308]),
  Sb = new Set([307, 308]),
  ps = {
    state: "idle",
    location: void 0,
    matches: void 0,
    historyAction: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Eb = {
    state: "idle",
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Di = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 },
  _b = (u) => ({ hasErrorBoundary: !!u.hasErrorBoundary }),
  c0 = "remix-router-transitions",
  o0 = Symbol("ResetLoaderData"),
  Dn,
  Mu,
  tn,
  Du,
  Tb = class {
    constructor(u) {
      (ji(this, Dn),
        ji(this, Mu),
        ji(this, tn),
        ji(this, Du),
        na(this, Dn, u),
        na(this, Mu, Sc(u)));
    }
    get stableRoutes() {
      return Rl(this, Dn);
    }
    get activeRoutes() {
      return Rl(this, tn) ?? Rl(this, Dn);
    }
    get branches() {
      return Rl(this, Du) ?? Rl(this, Mu);
    }
    get hasHMRRoutes() {
      return Rl(this, tn) != null;
    }
    setRoutes(u) {
      (na(this, Dn, u), na(this, Mu, Sc(u)));
    }
    setHmrRoutes(u) {
      (na(this, tn, u), na(this, Du, Sc(u)));
    }
    commitHmrRoutes() {
      Rl(this, tn) &&
        (na(this, Dn, Rl(this, tn)),
        na(this, Mu, Rl(this, Du)),
        na(this, tn, void 0),
        na(this, Du, void 0));
    }
  };
Dn = new WeakMap();
Mu = new WeakMap();
tn = new WeakMap();
Du = new WeakMap();
function Rb(u) {
  const r = u.window ? u.window : typeof window < "u" ? window : void 0,
    o =
      typeof r < "u" &&
      typeof r.document < "u" &&
      typeof r.document.createElement < "u";
  xe(
    u.routes.length > 0,
    "You must provide a non-empty routes array to createRouter",
  );
  let c = u.hydrationRouteProperties || [],
    s = u.mapRouteProperties || _b,
    d = s;
  if (u.instrumentations) {
    let S = u.instrumentations;
    d = (N) => ({ ...s(N), ...sb(S.map((w) => w.route).filter(Boolean), N) });
  }
  let m = {},
    y = new Tb(Li(u.routes, d, void 0, m)),
    g = u.basename || "/";
  g.startsWith("/") || (g = `/${g}`);
  let T = u.dataStrategy || Mb,
    R = { ...u.future },
    v = null,
    A = new Set(),
    H = null,
    X = null,
    Z = null,
    L = null,
    ee = u.hydrationData != null,
    J = Ll(y.activeRoutes, u.history.location, g, !1, y.branches),
    fe = !1,
    Re = null,
    he,
    Ce;
  if (J == null && !u.patchRoutesOnNavigation) {
    let S = Nl(404, { pathname: u.history.location.pathname }),
      { matches: N, route: w } = gc(y.activeRoutes);
    ((he = !0), (Ce = !he), (J = N), (Re = { [w.id]: S }));
  } else if (
    (J &&
      !u.hydrationData &&
      Vl(J, y.activeRoutes, u.history.location.pathname).active &&
      (J = null),
    J)
  )
    if (J.some((S) => S.route.lazy)) ((he = !1), (Ce = !he));
    else if (!J.some((S) => ws(S.route))) ((he = !0), (Ce = !he));
    else {
      let S = u.hydrationData ? u.hydrationData.loaderData : null,
        N = u.hydrationData ? u.hydrationData.errors : null,
        w = J;
      if (N) {
        let V = J.findIndex((Q) => N[Q.route.id] !== void 0);
        w = w.slice(0, V + 1);
      }
      ((Ce = !1),
        (he = !0),
        w.forEach((V) => {
          let Q = f0(V.route, S, N);
          ((Ce = Ce || Q.renderFallback), (he = he && !Q.shouldLoad));
        }));
    }
  else {
    ((he = !1), (Ce = !he), (J = []));
    let S = Vl(null, y.activeRoutes, u.history.location.pathname);
    S.active && S.matches && ((fe = !0), (J = S.matches));
  }
  let ie,
    M = {
      historyAction: u.history.action,
      location: u.history.location,
      matches: J,
      initialized: he,
      renderFallback: Ce,
      navigation: ps,
      restoreScrollPosition: u.hydrationData != null ? !1 : null,
      preventScrollReset: !1,
      revalidation: "idle",
      loaderData: (u.hydrationData && u.hydrationData.loaderData) || {},
      actionData: (u.hydrationData && u.hydrationData.actionData) || null,
      errors: (u.hydrationData && u.hydrationData.errors) || Re,
      fetchers: new Map(),
      blockers: new Map(),
    },
    Ne = "POP",
    Ee = null,
    Je = !1,
    be,
    ut = !1,
    Ve = new Map(),
    Xe = null,
    q = !1,
    $ = !1,
    ue = new Set(),
    re = new Map(),
    ve = 0,
    et = -1,
    mt = new Map(),
    it = new Set(),
    _ = new Map(),
    G = new Map(),
    k = new Set(),
    le = new Map(),
    Me,
    De = null;
  function Be() {
    if (
      ((v = u.history.listen(({ action: S, location: N, delta: w }) => {
        if (Me) {
          (Me(), (Me = void 0));
          return;
        }
        St(
          le.size === 0 || w != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
        );
        let V = Lu({
          currentLocation: M.location,
          nextLocation: N,
          historyAction: S,
        });
        if (V && w != null) {
          let Q = new Promise((P) => {
            Me = P;
          });
          (u.history.go(w * -1),
            rn(V, {
              state: "blocked",
              location: N,
              proceed() {
                (rn(V, {
                  state: "proceeding",
                  proceed: void 0,
                  reset: void 0,
                  location: N,
                }),
                  Q.then(() => u.history.go(w)));
              },
              reset() {
                let P = new Map(M.blockers);
                (P.set(V, Di), tt({ blockers: P }));
              },
            }),
            Ee?.resolve(),
            (Ee = null));
          return;
        }
        return nt(S, N);
      })),
      o)
    ) {
      $b(r, Ve);
      let S = () => kb(r, Ve);
      (r.addEventListener("pagehide", S),
        (Xe = () => r.removeEventListener("pagehide", S)));
    }
    return (
      M.initialized || nt("POP", M.location, { initialHydration: !0 }),
      ie
    );
  }
  function ne() {
    (v && v(),
      Xe && Xe(),
      A.clear(),
      be && be.abort(),
      M.fetchers.forEach((S, N) => Yn(M.fetchers, N)),
      M.blockers.forEach((S, N) => $i(N)));
  }
  function ye(S) {
    if ((A.add(S), H)) {
      let { newErrors: N } = H;
      ((H = null),
        S(M, {
          deletedFetchers: [],
          newErrors: N,
          viewTransitionOpts: void 0,
          flushSync: !1,
        }));
    }
    return () => A.delete(S);
  }
  function tt(S, N = {}) {
    (S.matches &&
      (S.matches = S.matches.map((Q) => {
        let P = m[Q.route.id],
          F = Q.route;
        return F.element !== P.element ||
          F.errorElement !== P.errorElement ||
          F.hydrateFallbackElement !== P.hydrateFallbackElement
          ? { ...Q, route: P }
          : Q;
      })),
      (M = { ...M, ...S }));
    let w = [],
      V = [];
    (M.fetchers.forEach((Q, P) => {
      Q.state === "idle" && (k.has(P) ? w.push(P) : V.push(P));
    }),
      k.forEach((Q) => {
        !M.fetchers.has(Q) && !re.has(Q) && w.push(Q);
      }),
      A.size === 0 && (H = { newErrors: S.errors ?? null }),
      [...A].forEach((Q) =>
        Q(M, {
          deletedFetchers: w,
          newErrors: S.errors ?? null,
          viewTransitionOpts: N.viewTransitionOpts,
          flushSync: N.flushSync === !0,
        }),
      ),
      w.forEach((Q) => Yn(M.fetchers, Q)),
      V.forEach((Q) => M.fetchers.delete(Q)));
  }
  function Yl(S, N, { flushSync: w } = {}) {
    let V =
        M.actionData != null &&
        M.navigation.formMethod != null &&
        Xt(M.navigation.formMethod) &&
        M.navigation.state === "loading" &&
        S.state?._isRedirect !== !0,
      Q;
    N.actionData
      ? Object.keys(N.actionData).length > 0
        ? (Q = N.actionData)
        : (Q = null)
      : V
        ? (Q = M.actionData)
        : (Q = null);
    let P = N.loaderData
        ? My(M.loaderData, N.loaderData, N.matches || [], N.errors)
        : M.loaderData,
      F = M.blockers;
    F.size > 0 && ((F = new Map(F)), F.forEach((ce, ge) => F.set(ge, Di)));
    let ae = q ? !1 : ki(S, N.matches || M.matches),
      I =
        Je === !0 ||
        (M.navigation.formMethod != null &&
          Xt(M.navigation.formMethod) &&
          S.state?._isRedirect !== !0);
    (y.commitHmrRoutes(),
      q ||
        Ne === "POP" ||
        (Ne === "PUSH"
          ? u.history.push(S, S.state)
          : Ne === "REPLACE" && u.history.replace(S, S.state)));
    let de;
    if (Ne === "POP" && !q && S !== M.location) {
      let ce = Ve.get(M.location.pathname);
      ce && ce.has(S.pathname)
        ? (de = { currentLocation: M.location, nextLocation: S })
        : Ve.has(S.pathname) &&
          (de = { currentLocation: S, nextLocation: M.location });
    } else if (ut) {
      let ce = Ve.get(M.location.pathname);
      (ce
        ? ce.add(S.pathname)
        : ((ce = new Set([S.pathname])), Ve.set(M.location.pathname, ce)),
        (de = { currentLocation: M.location, nextLocation: S }));
    }
    (tt(
      {
        ...N,
        actionData: Q,
        loaderData: P,
        historyAction: Ne,
        location: S,
        initialized: !0,
        renderFallback: !1,
        navigation: ps,
        revalidation: "idle",
        restoreScrollPosition: ae,
        preventScrollReset: I,
        blockers: F,
      },
      { viewTransitionOpts: de, flushSync: w === !0 },
    ),
      (Ne = "POP"),
      (Je = !1),
      (ut = !1),
      (q = !1),
      ($ = !1),
      Ee?.resolve(),
      (Ee = null),
      De?.resolve(),
      (De = null));
  }
  async function oa(S, N) {
    if ((Ee?.resolve(), (Ee = null), typeof S == "number")) {
      Ee || (Ee = jy());
      let Ze = Ee.promise;
      return (u.history.go(S), Ze);
    }
    let w = Rs(M.location, M.matches, g, S, N?.fromRouteId, N?.relative),
      { path: V, submission: Q, error: P } = Sy(!1, w, N),
      F;
    if (N?.mask) {
      let Ze =
        typeof N.mask == "string"
          ? ra(N.mask)
          : { ...M.location.mask, ...N.mask };
      if (
        ((F = {
          pathname: Ze.pathname ?? "",
          search: Ze.search ?? "",
          hash: Ze.hash ?? "",
        }),
        xc.test(F.pathname))
      )
        throw new Error("External navigation is not allowed");
      (F.pathname.startsWith("\\") &&
        (F.pathname = F.pathname.replace(/^\\+/, "/")),
        Cn(
          typeof N.mask == "string" ? N.mask : tl(N.mask),
          tl(F),
          u.history.createURL("/"),
          "reject",
        ));
    }
    let ae = M.location,
      I = Hi(ae, V, N && N.state, void 0, F);
    ((I = { ...I, ...u.history.encodeLocation(I) }),
      Cn(
        S == null
          ? u.history.createHref(M.location)
          : typeof S == "string"
            ? S
            : tl(S),
        u.history.createHref(I.mask || I),
        u.history.createURL("/"),
        "reject",
      ));
    let de = N && N.replace != null ? N.replace : void 0,
      ce = "PUSH";
    de === !0
      ? (ce = "REPLACE")
      : de === !1 ||
        (Q != null &&
          Xt(Q.formMethod) &&
          Q.formAction === M.location.pathname + M.location.search &&
          (ce = "REPLACE"));
    let ge =
        N && "preventScrollReset" in N ? N.preventScrollReset === !0 : void 0,
      se = (N && N.flushSync) === !0,
      Ye = Lu({ currentLocation: ae, nextLocation: I, historyAction: ce });
    if (Ye) {
      rn(Ye, {
        state: "blocked",
        location: I,
        proceed() {
          (rn(Ye, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: I,
          }),
            oa(S, N));
        },
        reset() {
          let Ze = new Map(M.blockers);
          (Ze.set(Ye, Di), tt({ blockers: Ze }));
        },
      });
      return;
    }
    await nt(ce, I, {
      submission: Q,
      pendingError: P,
      preventScrollReset: ge,
      replace: N && N.replace,
      enableViewTransition: N && N.viewTransition,
      flushSync: se,
      callSiteDefaultShouldRevalidate: N && N.defaultShouldRevalidate,
    });
  }
  function hl() {
    (De || (De = jy()), Bn(), tt({ revalidation: "loading" }));
    let S = De.promise;
    return M.navigation.state === "submitting"
      ? S
      : M.navigation.state === "idle"
        ? (nt(M.historyAction, M.location, {
            startUninterruptedRevalidation: !0,
          }),
          S)
        : (nt(Ne || M.historyAction, M.navigation.location, {
            overrideNavigation: M.navigation,
            enableViewTransition: ut === !0,
          }),
          S);
  }
  async function nt(S, N, w) {
    (be && be.abort(),
      (be = null),
      (Ne = S),
      (q = (w && w.startUninterruptedRevalidation) === !0),
      Hc(M.location, M.matches),
      (Je = (w && w.preventScrollReset) === !0),
      (ut = (w && w.enableViewTransition) === !0));
    let V = y.activeRoutes,
      Q =
        w?.initialHydration && M.matches && M.matches.length > 0 && !fe
          ? M.matches
          : Ll(V, N, g, !1, y.branches),
      P = (w && w.flushSync) === !0;
    if (
      Q &&
      M.initialized &&
      !$ &&
      Bb(M.location, N) &&
      !(w && w.submission && Xt(w.submission.formMethod))
    ) {
      Yl(N, { matches: Q }, { flushSync: P });
      return;
    }
    let F = Vl(Q, V, N.pathname);
    if ((F.active && F.matches && (Q = F.matches), !Q)) {
      let { error: qe, notFoundMatches: He, route: Nt } = xa(N.pathname);
      Yl(
        N,
        { matches: He, loaderData: {}, errors: { [Nt.id]: qe } },
        { flushSync: P },
      );
      return;
    }
    let ae =
      w && w.overrideNavigation
        ? { ...w.overrideNavigation, matches: Q, historyAction: S }
        : void 0;
    be = new AbortController();
    let I = Cu(u.history, N, be.signal, w && w.submission),
      de = u.getContext ? await u.getContext() : new my(),
      ce;
    if (w && w.pendingError)
      ce = [ln(Q).route.id, { type: "error", error: w.pendingError }];
    else if (w && w.submission && Xt(w.submission.formMethod)) {
      let qe = await We(
        I,
        N,
        w.submission,
        Q,
        S,
        de,
        F.active,
        w && w.initialHydration === !0,
        { replace: w.replace, flushSync: P },
      );
      if (qe.shortCircuited) return;
      if (qe.pendingActionResult) {
        let [He, Nt] = qe.pendingActionResult;
        if (dl(Nt) && Bi(Nt.error) && Nt.error.status === 404) {
          ((be = null),
            Yl(N, {
              matches: qe.matches,
              loaderData: {},
              errors: { [He]: Nt.error },
            }));
          return;
        }
      }
      ((Q = qe.matches || Q),
        (ce = qe.pendingActionResult),
        (ae = bs(N, Q, S, w.submission)),
        (P = !1),
        (F.active = !1),
        (I = Cu(u.history, I.url, I.signal)));
    }
    let {
      shortCircuited: ge,
      matches: se,
      loaderData: Ye,
      errors: Ze,
      workingFetchers: st,
    } = await ml(
      I,
      N,
      Q,
      S,
      de,
      F.active,
      ae,
      w && w.submission,
      w && w.fetcherSubmission,
      w && w.replace,
      w && w.initialHydration === !0,
      P,
      ce,
      w && w.callSiteDefaultShouldRevalidate,
    );
    ge ||
      ((be = null),
      Yl(N, {
        matches: se || Q,
        ...Dy(ce),
        loaderData: Ye,
        errors: Ze,
        ...(st ? { fetchers: st } : {}),
      }));
  }
  async function We(S, N, w, V, Q, P, F, ae, I = {}) {
    Bn();
    let de = Kb(N, V, Q, w);
    if ((tt({ navigation: de }, { flushSync: I.flushSync === !0 }), F)) {
      let se = await Rt(V, N.pathname, S.signal);
      if (se.type === "aborted") return { shortCircuited: !0 };
      if (se.type === "error") {
        if (se.partialMatches.length === 0) {
          let { matches: Ze, route: st } = gc(y.activeRoutes);
          return {
            matches: Ze,
            pendingActionResult: [st.id, { type: "error", error: se.error }],
          };
        }
        let Ye = ln(se.partialMatches).route.id;
        return {
          matches: se.partialMatches,
          pendingActionResult: [Ye, { type: "error", error: se.error }],
        };
      } else if (se.matches) V = se.matches;
      else {
        let { notFoundMatches: Ye, error: Ze, route: st } = xa(N.pathname);
        return {
          matches: Ye,
          pendingActionResult: [st.id, { type: "error", error: Ze }],
        };
      }
    }
    let ce,
      ge = Ec(V, N);
    if (!ge.route.action && !ge.route.lazy)
      ce = {
        type: "error",
        error: Nl(405, {
          method: S.method,
          pathname: N.pathname,
          routeId: ge.route.id,
        }),
      };
    else {
      let se = ju(d, m, S, N, V, ge, ae ? [] : c, P),
        Ye = await Gl(S, N, se, P, null);
      if (((ce = Ye[ge.route.id]), !ce)) {
        for (let Ze of V)
          if (Ye[Ze.route.id]) {
            ce = Ye[Ze.route.id];
            break;
          }
      }
      if (S.signal.aborted) return { shortCircuited: !0 };
    }
    if (An(ce)) {
      let se;
      return (
        I && I.replace != null
          ? (se = I.replace)
          : (se =
              xy(
                ce.response.headers.get("Location"),
                new URL(S.url),
                g,
                u.history,
              ) ===
              M.location.pathname + M.location.search),
        await Ml(S, ce, !0, { submission: w, replace: se }),
        { shortCircuited: !0 }
      );
    }
    if (dl(ce)) {
      let se = ln(V, ge.route.id);
      return (
        (I && I.replace) !== !0 && (Ne = "PUSH"),
        { matches: V, pendingActionResult: [se.route.id, ce, ge.route.id] }
      );
    }
    return { matches: V, pendingActionResult: [ge.route.id, ce] };
  }
  async function ml(S, N, w, V, Q, P, F, ae, I, de, ce, ge, se, Ye) {
    let Ze = F || bs(N, w, V, ae),
      st = ae || I || Ay(Ze),
      qe = !q && !ce;
    if (P) {
      if (qe) {
        let Et = Ra(se);
        tt(
          { navigation: Ze, ...(Et !== void 0 ? { actionData: Et } : {}) },
          { flushSync: ge },
        );
      }
      let ze = await Rt(w, N.pathname, S.signal);
      if (ze.type === "aborted") return { shortCircuited: !0 };
      if (ze.type === "error") {
        if (ze.partialMatches.length === 0) {
          let { matches: zt, route: Gt } = gc(y.activeRoutes);
          return { matches: zt, loaderData: {}, errors: { [Gt.id]: ze.error } };
        }
        let Et = ln(ze.partialMatches).route.id;
        return {
          matches: ze.partialMatches,
          loaderData: {},
          errors: { [Et]: ze.error },
        };
      } else if (ze.matches) w = ze.matches;
      else {
        let { error: Et, notFoundMatches: zt, route: Gt } = xa(N.pathname);
        return { matches: zt, loaderData: {}, errors: { [Gt.id]: Et } };
      }
    }
    let He = y.activeRoutes,
      { dsMatches: Nt, revalidatingFetchers: At } = Ey(
        S,
        Q,
        d,
        m,
        u.history,
        M,
        w,
        st,
        N,
        ce ? [] : c,
        ce === !0,
        $,
        ue,
        k,
        _,
        it,
        He,
        g,
        u.patchRoutesOnNavigation != null,
        y.branches,
        se,
        Ye,
      );
    if (
      ((et = ++ve),
      !u.dataStrategy &&
        !Nt.some((ze) => ze.shouldLoad) &&
        !Nt.some(
          (ze) => ze.route.middleware && ze.route.middleware.length > 0,
        ) &&
        At.length === 0)
    ) {
      let ze = new Map(M.fetchers),
        Et = Ki(ze);
      return (
        Yl(
          N,
          {
            matches: w,
            loaderData: {},
            errors: se && dl(se[1]) ? { [se[0]]: se[1].error } : null,
            ...Dy(se),
            ...(Et ? { fetchers: ze } : {}),
          },
          { flushSync: ge },
        ),
        { shortCircuited: !0 }
      );
    }
    if (qe) {
      let ze = {};
      if (!P) {
        ze.navigation = Ze;
        let Et = Ra(se);
        Et !== void 0 && (ze.actionData = Et);
      }
      (At.length > 0 && (ze.fetchers = ql(At)), tt(ze, { flushSync: ge }));
    }
    At.forEach((ze) => {
      (al(ze.key), ze.controller && re.set(ze.key, ze.controller));
    });
    let za = () => At.forEach((ze) => al(ze.key));
    be && be.signal.addEventListener("abort", za);
    let { loaderResults: xt, fetcherResults: rt } = await Ln(Nt, At, S, N, Q);
    if (S.signal.aborted) return { shortCircuited: !0 };
    (be && be.signal.removeEventListener("abort", za),
      At.forEach((ze) => re.delete(ze.key)));
    let ot = pc(xt);
    if (ot)
      return (
        await Ml(S, ot.result, !0, { replace: de }),
        { shortCircuited: !0 }
      );
    if (((ot = pc(rt)), ot))
      return (
        it.add(ot.key),
        await Ml(S, ot.result, !0, { replace: de }),
        { shortCircuited: !0 }
      );
    let jt = new Map(M.fetchers),
      { loaderData: Gn, errors: Xl } = Oy(M, w, xt, se, At, rt, jt);
    ce && M.errors && (Xl = { ...M.errors, ...Xl });
    let Vn = Ki(jt),
      cn = Ji(et, jt),
      Ql = Vn || cn || At.length > 0;
    return {
      matches: w,
      loaderData: Gn,
      errors: Xl,
      ...(Ql ? { workingFetchers: jt } : {}),
    };
  }
  function Ra(S) {
    if (S && !dl(S[1])) return { [S[0]]: S[1].data };
    if (M.actionData)
      return Object.keys(M.actionData).length === 0 ? null : M.actionData;
  }
  function ql(S) {
    let N = new Map(M.fetchers);
    return (
      S.forEach((w) => {
        let V = N.get(w.key),
          Q = Ci(void 0, V ? V.data : void 0);
        N.set(w.key, Q);
      }),
      N
    );
  }
  async function Un(S, N, w, V) {
    al(S);
    let Q = (V && V.flushSync) === !0,
      P = y.activeRoutes,
      F = Rs(M.location, M.matches, g, w, N, V?.relative);
    Cn(null, F, u.history.createURL("/"), "reject");
    let ae = Ll(P, F, g, !1, y.branches),
      I = Vl(ae, P, F);
    if ((I.active && I.matches && (ae = I.matches), !ae)) {
      ll(S, N, Nl(404, { pathname: F }), { flushSync: Q });
      return;
    }
    let { path: de, submission: ce, error: ge } = Sy(!0, F, V);
    if (ge) {
      ll(S, N, ge, { flushSync: Q });
      return;
    }
    let se = u.getContext ? await u.getContext() : new my(),
      Ye = (V && V.preventScrollReset) === !0;
    if (ce && Xt(ce.formMethod)) {
      await Hn(
        S,
        N,
        de,
        ae,
        se,
        I.active,
        Q,
        Ye,
        ce,
        V && V.defaultShouldRevalidate,
      );
      return;
    }
    (_.set(S, { routeId: N, path: de }),
      await Na(S, N, de, ae, se, I.active, Q, Ye, ce));
  }
  async function Hn(S, N, w, V, Q, P, F, ae, I, de) {
    (Bn(), _.delete(S));
    let ce = M.fetchers.get(S);
    Tt(S, Jb(I, ce), { flushSync: F });
    let ge = new AbortController(),
      se = Cu(u.history, w, ge.signal, I);
    if (P) {
      let Se = await Rt(V, new URL(se.url).pathname, se.signal, S);
      if (Se.type === "aborted") return;
      if (Se.type === "error") {
        ll(S, N, Se.error, { flushSync: F });
        return;
      } else if (Se.matches) V = Se.matches;
      else {
        ll(S, N, Nl(404, { pathname: w }), { flushSync: F });
        return;
      }
    }
    let Ye = Ec(V, w);
    if (!Ye.route.action && !Ye.route.lazy) {
      let Se = Nl(405, { method: I.formMethod, pathname: w, routeId: N });
      ll(S, N, Se, { flushSync: F });
      return;
    }
    re.set(S, ge);
    let Ze = ve,
      st = ju(d, m, se, w, V, Ye, c, Q),
      qe = await Gl(se, w, st, Q, S),
      He = qe[Ye.route.id];
    if (!He) {
      for (let Se of st)
        if (qe[Se.route.id]) {
          He = qe[Se.route.id];
          break;
        }
    }
    if (se.signal.aborted) {
      re.get(S) === ge && re.delete(S);
      return;
    }
    if (k.has(S)) {
      if (An(He) || dl(He)) {
        Tt(S, ua(void 0));
        return;
      }
    } else {
      if (An(He))
        if ((re.delete(S), et > Ze)) {
          Tt(S, ua(void 0));
          return;
        } else
          return (
            it.add(S),
            Tt(S, Ci(I)),
            Ml(se, He, !1, { fetcherSubmission: I, preventScrollReset: ae })
          );
      if (dl(He)) {
        ll(S, N, He.error);
        return;
      }
    }
    let Nt = M.navigation.location || M.location,
      At = Cu(u.history, Nt, ge.signal),
      za = y.activeRoutes,
      xt =
        M.navigation.state !== "idle"
          ? Ll(za, M.navigation.location, g, !1, y.branches)
          : M.matches;
    xe(xt, "Didn't find any matches after fetcher action");
    let rt = ++ve;
    mt.set(S, rt);
    let { dsMatches: ot, revalidatingFetchers: jt } = Ey(
        At,
        Q,
        d,
        m,
        u.history,
        M,
        xt,
        I,
        Nt,
        c,
        !1,
        $,
        ue,
        k,
        _,
        it,
        za,
        g,
        u.patchRoutesOnNavigation != null,
        y.branches,
        [Ye.route.id, He],
        de,
      ),
      Gn = Ci(I, He.data),
      Xl = new Map(M.fetchers);
    (Xl.set(S, Gn),
      jt
        .filter((Se) => Se.key !== S)
        .forEach((Se) => {
          let Kl = Se.key,
            Yu = Xl.get(Kl),
            Fi = Ci(void 0, Yu ? Yu.data : void 0);
          (Xl.set(Kl, Fi), al(Kl), Se.controller && re.set(Kl, Se.controller));
        }),
      tt({ fetchers: Xl }));
    let Vn = () => jt.forEach((Se) => al(Se.key));
    ge.signal.addEventListener("abort", Vn);
    let { loaderResults: cn, fetcherResults: Ql } = await Ln(ot, jt, At, Nt, Q);
    if (ge.signal.aborted) return;
    (ge.signal.removeEventListener("abort", Vn),
      mt.delete(S),
      re.delete(S),
      jt.forEach((Se) => re.delete(Se.key)));
    let ze = M.fetchers.has(S),
      Et = (Se) => {
        if (!ze) return Se;
        let Kl = new Map(Se.fetchers);
        return (Kl.set(S, ua(He.data)), { ...Se, fetchers: Kl });
      },
      zt = pc(cn);
    if (zt)
      return ((M = Et(M)), Ml(At, zt.result, !1, { preventScrollReset: ae }));
    if (((zt = pc(Ql)), zt))
      return (
        it.add(zt.key),
        (M = Et(M)),
        Ml(At, zt.result, !1, { preventScrollReset: ae })
      );
    let Gt = new Map(M.fetchers);
    ze && Gt.set(S, ua(He.data));
    let { loaderData: Oa, errors: Zl } = Oy(M, xt, cn, void 0, jt, Ql, Gt);
    (Ji(rt, Gt),
      M.navigation.state === "loading" && rt > et
        ? (xe(Ne, "Expected pending action"),
          be && be.abort(),
          Yl(M.navigation.location, {
            matches: xt,
            loaderData: Oa,
            errors: Zl,
            fetchers: Gt,
          }))
        : (tt({
            errors: Zl,
            loaderData: My(M.loaderData, Oa, xt, Zl),
            fetchers: Gt,
          }),
          ($ = !1)));
  }
  async function Na(S, N, w, V, Q, P, F, ae, I) {
    let de = M.fetchers.get(S);
    Tt(S, Ci(I, de ? de.data : void 0), { flushSync: F });
    let ce = new AbortController(),
      ge = Cu(u.history, w, ce.signal);
    if (P) {
      let He = await Rt(V, new URL(ge.url).pathname, ge.signal, S);
      if (He.type === "aborted") return;
      if (He.type === "error") {
        ll(S, N, He.error, { flushSync: F });
        return;
      } else if (He.matches) V = He.matches;
      else {
        ll(S, N, Nl(404, { pathname: w }), { flushSync: F });
        return;
      }
    }
    let se = Ec(V, w);
    re.set(S, ce);
    let Ye = ve,
      Ze = ju(d, m, ge, w, V, se, c, Q),
      st = await Gl(ge, w, Ze, Q, S),
      qe = st[se.route.id];
    if (!qe) {
      for (let He of V)
        if (st[He.route.id]) {
          qe = st[He.route.id];
          break;
        }
    }
    if ((re.get(S) === ce && re.delete(S), !ge.signal.aborted)) {
      if (k.has(S)) {
        Tt(S, ua(void 0));
        return;
      }
      if (An(qe))
        if (et > Ye) {
          Tt(S, ua(void 0));
          return;
        } else {
          (it.add(S), await Ml(ge, qe, !1, { preventScrollReset: ae }));
          return;
        }
      if (dl(qe)) {
        ll(S, N, qe.error);
        return;
      }
      Tt(S, ua(qe.data));
    }
  }
  async function Ml(
    S,
    N,
    w,
    {
      submission: V,
      fetcherSubmission: Q,
      preventScrollReset: P,
      replace: F,
    } = {},
  ) {
    (w || (Ee?.resolve(), (Ee = null)),
      N.response.headers.has("X-Remix-Revalidate") && ($ = !0));
    let ae = N.response.headers.get("Location");
    xe(ae, "Expected a Location header on the redirect Response");
    let I = ae,
      de = new URL(S.url);
    ((ae = xy(ae, de, g, u.history)), Cn(I, ae, de, "allow-explicit"));
    let ce = Hi(M.location, ae, { _isRedirect: !0 });
    if (o) {
      let qe = !1;
      if (N.response.headers.has("X-Remix-Reload-Document")) qe = !0;
      else if (Cs(ae)) {
        const He = Jy(r, ae, !0);
        qe = He.origin !== r.location.origin || zl(He.pathname, g) == null;
      }
      if (qe) {
        F ? r.location.replace(ae) : r.location.assign(ae);
        return;
      }
    }
    be = null;
    let ge =
        F === !0 || N.response.headers.has("X-Remix-Replace")
          ? "REPLACE"
          : "PUSH",
      { formMethod: se, formAction: Ye, formEncType: Ze } = M.navigation;
    !V && !Q && se && Ye && Ze && (V = Ay(M.navigation));
    let st = V || Q;
    if (Sb.has(N.response.status) && st && Xt(st.formMethod))
      await nt(ge, ce, {
        submission: { ...st, formAction: ae },
        preventScrollReset: P || Je,
        enableViewTransition: w ? ut : void 0,
      });
    else {
      let qe = bs(ce, [], ge, V);
      await nt(ge, ce, {
        overrideNavigation: qe,
        fetcherSubmission: Q,
        preventScrollReset: P || Je,
        enableViewTransition: w ? ut : void 0,
      });
    }
  }
  async function Gl(S, N, w, V, Q) {
    let P,
      F = {};
    try {
      P = await Cb(T, S, N, w, Q, V, !1);
    } catch (ae) {
      return (
        w
          .filter((I) => I.shouldLoad)
          .forEach((I) => {
            F[I.route.id] = { type: "error", error: ae };
          }),
        F
      );
    }
    if (S.signal.aborted) return F;
    if (!Xt(S.method))
      for (let ae of w) {
        if (P[ae.route.id]?.type === "error") break;
        !P.hasOwnProperty(ae.route.id) &&
          !M.loaderData.hasOwnProperty(ae.route.id) &&
          (!M.errors || !M.errors.hasOwnProperty(ae.route.id)) &&
          ae.shouldCallHandler() &&
          (P[ae.route.id] = {
            type: "error",
            result: new Error(
              `No result returned from dataStrategy for route ${ae.route.id}`,
            ),
          });
      }
    for (let [ae, I] of Object.entries(P))
      if (Vb(I)) {
        let de = I.result;
        F[ae] = { type: "redirect", response: Ub(de, S, ae, w, g) };
      } else F[ae] = await wb(I);
    return F;
  }
  async function Ln(S, N, w, V, Q) {
    let P = Gl(w, V, S, Q, null),
      F = Promise.all(
        N.map(async (de) => {
          if (de.matches && de.match && de.request && de.controller) {
            let ge = (await Gl(de.request, de.path, de.matches, Q, de.key))[
              de.match.route.id
            ];
            return { [de.key]: ge };
          } else
            return Promise.resolve({
              [de.key]: {
                type: "error",
                error: Nl(404, { pathname: de.path }),
              },
            });
        }),
      ),
      ae = await P,
      I = (await F).reduce((de, ce) => Object.assign(de, ce), {});
    return { loaderResults: ae, fetcherResults: I };
  }
  function Bn() {
    (($ = !0),
      _.forEach((S, N) => {
        (re.has(N) && ue.add(N), al(N));
      }));
  }
  function Tt(S, N, w = {}) {
    let V = new Map(M.fetchers);
    (V.set(S, N),
      tt({ fetchers: V }, { flushSync: (w && w.flushSync) === !0 }));
  }
  function ll(S, N, w, V = {}) {
    let Q = ln(M.matches, N),
      P = new Map(M.fetchers);
    (Yn(P, S),
      tt(
        { errors: { [Q.route.id]: w }, fetchers: P },
        { flushSync: (V && V.flushSync) === !0 },
      ));
  }
  function Uu(S) {
    return (
      G.set(S, (G.get(S) || 0) + 1),
      k.has(S) && k.delete(S),
      M.fetchers.get(S) || Eb
    );
  }
  function wc(S, N) {
    (al(S, N?.reason), Tt(S, ua(null)));
  }
  function Yn(S, N) {
    let w = M.fetchers.get(N);
    (re.has(N) && !(w && w.state === "loading" && mt.has(N)) && al(N),
      _.delete(N),
      mt.delete(N),
      it.delete(N),
      k.delete(N),
      ue.delete(N),
      S.delete(N));
  }
  function Hu(S) {
    let N = (G.get(S) || 0) - 1;
    (N <= 0 ? (G.delete(S), k.add(S)) : G.set(S, N),
      tt({ fetchers: new Map(M.fetchers) }));
  }
  function al(S, N) {
    let w = re.get(S);
    w && (w.abort(N), re.delete(S));
  }
  function qn(S, N) {
    for (let w of S) {
      let V = N.get(w);
      xe(V, `Expected fetcher: ${w}`);
      let Q = ua(V.data);
      N.set(w, Q);
    }
  }
  function Ki(S) {
    let N = [],
      w = !1;
    for (let V of it) {
      let Q = S.get(V);
      (xe(Q, `Expected fetcher: ${V}`),
        Q.state === "loading" && (it.delete(V), N.push(V), (w = !0)));
    }
    return (qn(N, S), w);
  }
  function Ji(S, N) {
    let w = [];
    for (let [V, Q] of mt)
      if (Q < S) {
        let P = N.get(V);
        (xe(P, `Expected fetcher: ${V}`),
          P.state === "loading" && (al(V), mt.delete(V), w.push(V)));
      }
    return (qn(w, N), w.length > 0);
  }
  function Qt(S, N) {
    let w = M.blockers.get(S) || Di;
    return (le.get(S) !== N && le.set(S, N), w);
  }
  function $i(S) {
    (M.blockers.delete(S), le.delete(S));
  }
  function rn(S, N) {
    let w = M.blockers.get(S) || Di;
    xe(
      (w.state === "unblocked" && N.state === "blocked") ||
        (w.state === "blocked" && N.state === "blocked") ||
        (w.state === "blocked" && N.state === "proceeding") ||
        (w.state === "blocked" && N.state === "unblocked") ||
        (w.state === "proceeding" && N.state === "unblocked"),
      `Invalid blocker state transition: ${w.state} -> ${N.state}`,
    );
    let V = new Map(M.blockers);
    (V.set(S, N), tt({ blockers: V }));
  }
  function Lu({ currentLocation: S, nextLocation: N, historyAction: w }) {
    if (le.size === 0) return;
    le.size > 1 && St(!1, "A router only supports one blocker at a time");
    let V = Array.from(le.entries()),
      [Q, P] = V[V.length - 1],
      F = M.blockers.get(Q);
    if (
      !(F && F.state === "proceeding") &&
      P({ currentLocation: S, nextLocation: N, historyAction: w })
    )
      return Q;
  }
  function xa(S) {
    let N = Nl(404, { pathname: S }),
      w = y.activeRoutes,
      { matches: V, route: Q } = gc(w);
    return { notFoundMatches: V, route: Q, error: N };
  }
  function Uc(S, N, w) {
    if (((X = S), (L = N), (Z = w || null), !ee && M.navigation === ps)) {
      ee = !0;
      let V = ki(M.location, M.matches);
      V != null && tt({ restoreScrollPosition: V });
    }
    return () => {
      ((X = null), (L = null), (Z = null));
    };
  }
  function Bu(S, N) {
    return (
      (Z &&
        Z(
          S,
          N.map((V) => Kp(V, M.loaderData)),
        )) ||
      S.key
    );
  }
  function Hc(S, N) {
    if (X && L) {
      let w = Bu(S, N);
      X[w] = L();
    }
  }
  function ki(S, N) {
    if (X) {
      let w = Bu(S, N),
        V = X[w];
      if (typeof V == "number") return V;
    }
    return null;
  }
  function Vl(S, N, w) {
    if (u.patchRoutesOnNavigation) {
      let V = y.branches;
      if (S) {
        if (Object.keys(S[0].params).length > 0)
          return { active: !0, matches: Ll(N, w, g, !0, V) };
      } else return { active: !0, matches: Ll(N, w, g, !0, V) || [] };
    }
    return { active: !1, matches: null };
  }
  async function Rt(S, N, w, V) {
    if (!u.patchRoutesOnNavigation) return { type: "success", matches: S };
    let Q = S;
    for (;;) {
      let P = m;
      try {
        await u.patchRoutesOnNavigation({
          signal: w,
          path: N,
          matches: Q,
          fetcherKey: V,
          patch: (de, ce) => {
            w.aborted || _y(de, ce, y, P, d, !1);
          },
        });
      } catch (de) {
        return { type: "error", error: de, partialMatches: Q };
      }
      if (w.aborted) return { type: "aborted" };
      let F = y.branches,
        ae = Ll(y.activeRoutes, N, g, !1, F),
        I = null;
      if (ae) {
        if (Object.keys(ae[0].params).length === 0)
          return { type: "success", matches: ae };
        if (
          ((I = Ll(y.activeRoutes, N, g, !0, F)),
          !(I && Q.length < I.length && Dl(Q, I.slice(0, Q.length))))
        )
          return { type: "success", matches: ae };
      }
      if ((I || (I = Ll(y.activeRoutes, N, g, !0, F)), !I || Dl(Q, I)))
        return { type: "success", matches: null };
      Q = I;
    }
  }
  function Dl(S, N) {
    return (
      S.length === N.length && S.every((w, V) => w.route.id === N[V].route.id)
    );
  }
  function Zt(S) {
    ((m = {}), y.setHmrRoutes(Li(S, d, void 0, m)));
  }
  function Lc(S, N, w = !1) {
    (_y(S, N, y, m, d, w), y.hasHMRRoutes || tt({}));
  }
  return (
    (ie = {
      get basename() {
        return g;
      },
      get future() {
        return R;
      },
      get state() {
        return M;
      },
      get routes() {
        return y.stableRoutes;
      },
      get branches() {
        return y.branches;
      },
      get manifest() {
        return m;
      },
      get window() {
        return r;
      },
      initialize: Be,
      subscribe: ye,
      enableScrollRestoration: Uc,
      navigate: oa,
      fetch: Un,
      revalidate: hl,
      createHref: (S) => u.history.createHref(S),
      createURL: (S) => u.history.createURL(S),
      encodeLocation: (S) => u.history.encodeLocation(S),
      getFetcher: Uu,
      resetFetcher: wc,
      deleteFetcher: Hu,
      dispose: ne,
      getBlocker: Qt,
      deleteBlocker: $i,
      patchRoutes: Lc,
      _internalFetchControllers: re,
      _internalSetRoutes: Zt,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(S) {
        tt(S);
      },
    }),
    u.instrumentations &&
      (ie = db(ie, u.instrumentations.map((S) => S.router).filter(Boolean))),
    ie
  );
}
function Nb(u) {
  return (
    u != null &&
    (("formData" in u && u.formData != null) ||
      ("body" in u && u.body !== void 0))
  );
}
function Rs(u, r, o, c, s, d) {
  let m, y;
  if (s) {
    m = [];
    for (let T of r)
      if ((m.push(T), T.route.id === s)) {
        y = T;
        break;
      }
  } else ((m = r), (y = r[r.length - 1]));
  let g = zc(c || ".", As(m), zl(u.pathname, o) || u.pathname, d === "path");
  if (
    (c == null && ((g.search = u.search), (g.hash = u.hash)),
    (c == null || c === "" || c === ".") && y)
  ) {
    let T = Hs(g.search);
    if (y.route.index && !T)
      g.search = g.search ? g.search.replace(/^\?/, "?index&") : "?index";
    else if (!y.route.index && T) {
      let R = new URLSearchParams(g.search),
        v = R.getAll("index");
      (R.delete("index"),
        v.filter((H) => H).forEach((H) => R.append("index", H)));
      let A = R.toString();
      g.search = A ? `?${A}` : "";
    }
  }
  return (
    o !== "/" && (g.pathname = ub({ basename: o, pathname: g.pathname })),
    tl(g)
  );
}
function Sy(u, r, o) {
  if (!o || !Nb(o)) return { path: r };
  if (o.formMethod && !Zb(o.formMethod))
    return { path: r, error: Nl(405, { method: o.formMethod }) };
  let c = () => ({ path: r, error: Nl(400, { type: "invalid-body" }) }),
    d = (o.formMethod || "get").toUpperCase(),
    m = g0(r);
  if (o.body !== void 0) {
    if (o.formEncType === "text/plain") {
      if (!Xt(d)) return c();
      let v =
        typeof o.body == "string"
          ? o.body
          : o.body instanceof FormData || o.body instanceof URLSearchParams
            ? Array.from(o.body.entries()).reduce(
                (A, [H, X]) => `${A}${H}=${X}
`,
                "",
              )
            : String(o.body);
      return {
        path: r,
        submission: {
          formMethod: d,
          formAction: m,
          formEncType: o.formEncType,
          formData: void 0,
          json: void 0,
          text: v,
        },
      };
    } else if (o.formEncType === "application/json") {
      if (!Xt(d)) return c();
      try {
        let v = typeof o.body == "string" ? JSON.parse(o.body) : o.body;
        return {
          path: r,
          submission: {
            formMethod: d,
            formAction: m,
            formEncType: o.formEncType,
            formData: void 0,
            json: v,
            text: void 0,
          },
        };
      } catch {
        return c();
      }
    }
  }
  xe(
    typeof FormData == "function",
    "FormData is not available in this environment",
  );
  let y, g;
  if (o.formData) ((y = zs(o.formData)), (g = o.formData));
  else if (o.body instanceof FormData) ((y = zs(o.body)), (g = o.body));
  else if (o.body instanceof URLSearchParams) ((y = o.body), (g = zy(y)));
  else if (o.body == null) ((y = new URLSearchParams()), (g = new FormData()));
  else
    try {
      ((y = new URLSearchParams(o.body)), (g = zy(y)));
    } catch {
      return c();
    }
  let T = {
    formMethod: d,
    formAction: m,
    formEncType: (o && o.formEncType) || "application/x-www-form-urlencoded",
    formData: g,
    json: void 0,
    text: void 0,
  };
  if (Xt(T.formMethod)) return { path: r, submission: T };
  let R = ra(r);
  return (
    u && R.search && Hs(R.search) && y.append("index", ""),
    (R.search = `?${y}`),
    { path: tl(R), submission: T }
  );
}
function Ey(
  u,
  r,
  o,
  c,
  s,
  d,
  m,
  y,
  g,
  T,
  R,
  v,
  A,
  H,
  X,
  Z,
  L,
  ee,
  J,
  fe,
  Re,
  he,
) {
  let Ce = Re ? (dl(Re[1]) ? Re[1].error : Re[1].data) : void 0,
    ie = s.createURL(d.location),
    M = s.createURL(g),
    Ne;
  if (R && d.errors) {
    let q = Object.keys(d.errors)[0];
    Ne = m.findIndex(($) => $.route.id === q);
  } else if (Re && dl(Re[1])) {
    let q = Re[0];
    Ne = m.findIndex(($) => $.route.id === q) - 1;
  }
  let Ee = Re ? Re[1].statusCode : void 0,
    Je = Ee && Ee >= 400,
    be = {
      currentUrl: ie,
      currentParams: d.matches[0]?.params || {},
      nextUrl: M,
      nextParams: m[0].params,
      ...y,
      actionResult: Ce,
      actionStatus: Ee,
    },
    ut = Gi(m),
    Ve = m.map((q, $) => {
      let { route: ue } = q,
        re = null;
      if (Ne != null && $ > Ne) re = !1;
      else if (ue.lazy) re = !0;
      else if (!ws(ue)) re = !1;
      else if (R) {
        let { shouldLoad: it } = f0(ue, d.loaderData, d.errors);
        re = it;
      } else xb(d.loaderData, d.matches[$], q) && (re = !0);
      if (re !== null) return Ns(o, c, u, g, ut, q, T, r, re);
      let ve = !1;
      typeof he == "boolean"
        ? (ve = he)
        : Je
          ? (ve = !1)
          : (v ||
              ie.pathname + ie.search === M.pathname + M.search ||
              ie.search !== M.search ||
              zb(d.matches[$], q)) &&
            (ve = !0);
      let et = { ...be, defaultShouldRevalidate: ve },
        mt = Ui(q, et);
      return Ns(o, c, u, g, ut, q, T, r, mt, et, he);
    }),
    Xe = [];
  return (
    X.forEach((q, $) => {
      if (R || !m.some((G) => G.route.id === q.routeId) || H.has($)) return;
      let ue = d.fetchers.get($),
        re = ue && ue.state !== "idle" && ue.data === void 0,
        ve = Ll(L, q.path, ee ?? "/", !1, fe);
      if (!ve) {
        if (J && re) return;
        Xe.push({
          key: $,
          routeId: q.routeId,
          path: q.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (Z.has($)) return;
      let et = Ec(ve, q.path),
        mt = new AbortController(),
        it = Cu(s, q.path, mt.signal),
        _ = null;
      if (A.has($)) (A.delete($), (_ = ju(o, c, it, q.path, ve, et, T, r)));
      else if (re) v && (_ = ju(o, c, it, q.path, ve, et, T, r));
      else {
        let G;
        typeof he == "boolean" ? (G = he) : Je ? (G = !1) : (G = v);
        let k = { ...be, defaultShouldRevalidate: G };
        Ui(et, k) && (_ = ju(o, c, it, q.path, ve, et, T, r, k));
      }
      _ &&
        Xe.push({
          key: $,
          routeId: q.routeId,
          path: q.path,
          matches: _,
          match: et,
          request: it,
          controller: mt,
        });
    }),
    { dsMatches: Ve, revalidatingFetchers: Xe }
  );
}
function ws(u) {
  return u.loader != null || (u.middleware != null && u.middleware.length > 0);
}
function f0(u, r, o) {
  if (u.lazy) return { shouldLoad: !0, renderFallback: !0 };
  if (!ws(u)) return { shouldLoad: !1, renderFallback: !1 };
  let c = r != null && u.id in r,
    s = o != null && o[u.id] !== void 0;
  if (!c && s) return { shouldLoad: !1, renderFallback: !1 };
  if (typeof u.loader == "function" && u.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !c };
  let d = !c && !s;
  return { shouldLoad: d, renderFallback: d };
}
function xb(u, r, o) {
  let c = !r || o.route.id !== r.route.id,
    s = !u.hasOwnProperty(o.route.id);
  return c || s;
}
function zb(u, r) {
  let o = u.route.path;
  return (
    u.pathname !== r.pathname ||
    (o != null && o.endsWith("*") && u.params["*"] !== r.params["*"])
  );
}
function Ui(u, r) {
  if (u.route.shouldRevalidate) {
    let o = u.route.shouldRevalidate(r);
    if (typeof o == "boolean") return o;
  }
  return r.defaultShouldRevalidate;
}
function _y(u, r, o, c, s, d) {
  let m;
  if (u) {
    let T = c[u];
    (xe(T, `No route found to patch children into: routeId = ${u}`),
      T.children || (T.children = []),
      (m = T.children));
  } else m = o.activeRoutes;
  let y = [],
    g = [];
  if (
    (r.forEach((T) => {
      let R = m.find((v) => s0(T, v));
      R ? g.push({ existingRoute: R, newRoute: T }) : y.push(T);
    }),
    y.length > 0)
  ) {
    let T = Li(y, s, [u || "_", "patch", String(m?.length || "0")], c);
    m.push(...T);
  }
  if (d && g.length > 0)
    for (let T = 0; T < g.length; T++) {
      let { existingRoute: R, newRoute: v } = g[T],
        A = R,
        [H] = Li([v], s, [], {}, !0);
      Object.assign(A, {
        element: H.element ? H.element : A.element,
        errorElement: H.errorElement ? H.errorElement : A.errorElement,
        hydrateFallbackElement: H.hydrateFallbackElement
          ? H.hydrateFallbackElement
          : A.hydrateFallbackElement,
      });
    }
  o.hasHMRRoutes || o.setRoutes([...o.activeRoutes]);
}
function s0(u, r) {
  return "id" in u && "id" in r && u.id === r.id
    ? !0
    : u.index === r.index &&
        u.path === r.path &&
        u.caseSensitive === r.caseSensitive
      ? (!u.children || u.children.length === 0) &&
        (!r.children || r.children.length === 0)
        ? !0
        : (u.children?.every((o, c) => r.children?.some((s) => s0(o, s))) ?? !1)
      : !1;
}
var Ty = new WeakMap(),
  d0 = ({ key: u, route: r, manifest: o, mapRouteProperties: c }) => {
    let s = o[r.id];
    if (
      (xe(s, "No route found in manifest"),
      !s.lazy || typeof s.lazy != "object")
    )
      return;
    let d = s.lazy[u];
    if (!d) return;
    let m = Ty.get(s);
    m || ((m = {}), Ty.set(s, m));
    let y = m[u];
    if (y) return y;
    let g = (async () => {
      let T = Vp(u),
        v = s[u] !== void 0 && u !== "hasErrorBoundary";
      if (T)
        (St(
          !T,
          "Route property " +
            u +
            " is not a supported lazy route property. This property will be ignored.",
        ),
          (m[u] = Promise.resolve()));
      else if (v)
        St(
          !1,
          `Route "${s.id}" has a static property "${u}" defined. The lazy property will be ignored.`,
        );
      else {
        let A = await d();
        A != null && (Object.assign(s, { [u]: A }), Object.assign(s, c(s)));
      }
      typeof s.lazy == "object" &&
        ((s.lazy[u] = void 0),
        Object.values(s.lazy).every((A) => A === void 0) && (s.lazy = void 0));
    })();
    return ((m[u] = g), g);
  },
  Ry = new WeakMap();
function Ob(u, r, o, c, s) {
  let d = o[u.id];
  if ((xe(d, "No route found in manifest"), !u.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof u.lazy == "function") {
    let R = Ry.get(d);
    if (R) return { lazyRoutePromise: R, lazyHandlerPromise: R };
    let v = (async () => {
      xe(typeof u.lazy == "function", "No lazy route function found");
      let A = await u.lazy(),
        H = {};
      for (let X in A) {
        let Z = A[X];
        if (Z === void 0) continue;
        let L = Qp(X),
          J = d[X] !== void 0 && X !== "hasErrorBoundary";
        L
          ? St(
              !L,
              "Route property " +
                X +
                " is not a supported property to be returned from a lazy route function. This property will be ignored.",
            )
          : J
            ? St(
                !J,
                `Route "${d.id}" has a static property "${X}" defined but its lazy function is also returning a value for this property. The lazy route property "${X}" will be ignored.`,
              )
            : (H[X] = Z);
      }
      (Object.assign(d, H), Object.assign(d, { ...c(d), lazy: void 0 }));
    })();
    return (
      Ry.set(d, v),
      v.catch(() => {}),
      { lazyRoutePromise: v, lazyHandlerPromise: v }
    );
  }
  let m = Object.keys(u.lazy),
    y = [],
    g;
  for (let R of m) {
    if (s && s.includes(R)) continue;
    let v = d0({ key: R, route: u, manifest: o, mapRouteProperties: c });
    v && (y.push(v), R === r && (g = v));
  }
  let T = y.length > 0 ? Promise.all(y).then(() => {}) : void 0;
  return (
    T?.catch(() => {}),
    g?.catch(() => {}),
    { lazyRoutePromise: T, lazyHandlerPromise: g }
  );
}
async function Ny(u) {
  let r = u.matches.filter((s) => s.shouldLoad),
    o = {};
  return (
    (await Promise.all(r.map((s) => s.resolve()))).forEach((s, d) => {
      o[r[d].route.id] = s;
    }),
    o
  );
}
async function Mb(u) {
  return u.matches.some((r) => r.route.middleware) ? h0(u, () => Ny(u)) : Ny(u);
}
function h0(u, r) {
  return Db(
    u,
    r,
    (c) => {
      if (Qb(c)) throw c;
      return c;
    },
    qb,
    o,
  );
  function o(c, s, d) {
    if (d)
      return Promise.resolve(
        Object.assign(d.value, { [s]: { type: "error", result: c } }),
      );
    {
      let { matches: m } = u,
        y = Math.min(
          Math.max(
            m.findIndex((T) => T.route.id === s),
            0,
          ),
          Math.max(
            m.findIndex((T) => T.shouldCallHandler()),
            0,
          ),
        ),
        g = ln(m, m[y].route.id).route.id;
      return Promise.resolve({ [g]: { type: "error", result: c } });
    }
  }
}
async function Db(u, r, o, c, s) {
  let { matches: d, ...m } = u,
    y = d.flatMap((T) =>
      T.route.middleware ? T.route.middleware.map((R) => [T.route.id, R]) : [],
    );
  return await m0(m, y, r, o, c, s);
}
async function m0(u, r, o, c, s, d, m = 0) {
  let { request: y } = u;
  if (y.signal.aborted)
    throw y.signal.reason ?? new Error(`Request aborted: ${y.method} ${y.url}`);
  let g = r[m];
  if (!g) return await o();
  let [T, R] = g,
    v,
    A = async () => {
      if (v) throw new Error("You may only call `next()` once per middleware");
      try {
        return ((v = { value: await m0(u, r, o, c, s, d, m + 1) }), v.value);
      } catch (H) {
        return ((v = { value: await d(H, T, v) }), v.value);
      }
    };
  try {
    let H = await R(u, A),
      X = H != null ? c(H) : void 0;
    return s(X)
      ? X
      : v
        ? (X ?? v.value)
        : ((v = { value: await A() }), v.value);
  } catch (H) {
    return await d(H, T, v);
  }
}
function v0(u, r, o, c, s) {
  let d = d0({
      key: "middleware",
      route: c.route,
      manifest: r,
      mapRouteProperties: u,
    }),
    m = Ob(c.route, Xt(o.method) ? "action" : "loader", r, u, s);
  return {
    middleware: d,
    route: m.lazyRoutePromise,
    handler: m.lazyHandlerPromise,
  };
}
function Ns(u, r, o, c, s, d, m, y, g, T = null, R) {
  let v = !1,
    A = v0(u, r, o, d, m);
  return {
    ...d,
    _lazyPromises: A,
    shouldLoad: g,
    shouldRevalidateArgs: T,
    shouldCallHandler(H) {
      return (
        (v = !0),
        T
          ? typeof R == "boolean"
            ? Ui(d, { ...T, defaultShouldRevalidate: R })
            : typeof H == "boolean"
              ? Ui(d, { ...T, defaultShouldRevalidate: H })
              : Ui(d, T)
          : g
      );
    },
    resolve(H) {
      let { lazy: X, loader: Z, middleware: L } = d.route,
        ee = v || g || (H && !Xt(o.method) && (X || Z)),
        J = L && L.length > 0 && !Z && !X;
      return ee && (Xt(o.method) || !J)
        ? Ab({
            request: o,
            path: c,
            pattern: s,
            match: d,
            lazyHandlerPromise: A?.handler,
            lazyRoutePromise: A?.route,
            handlerOverride: H,
            scopedContext: y,
          })
        : Promise.resolve({ type: "data", result: void 0 });
    },
  };
}
function ju(u, r, o, c, s, d, m, y, g = null) {
  return s.map((T) =>
    T.route.id !== d.route.id
      ? {
          ...T,
          shouldLoad: !1,
          shouldRevalidateArgs: g,
          shouldCallHandler: () => !1,
          _lazyPromises: v0(u, r, o, T, m),
          resolve: () => Promise.resolve({ type: "data", result: void 0 }),
        }
      : Ns(u, r, o, c, Gi(s), T, m, y, !0, g),
  );
}
async function Cb(u, r, o, c, s, d, m) {
  c.some((R) => R._lazyPromises?.middleware) &&
    (await Promise.all(c.map((R) => R._lazyPromises?.middleware)));
  let y = {
      request: r,
      url: y0(r, o),
      pattern: Gi(c),
      params: c[0].params,
      context: d,
      matches: c,
    },
    T = await u({
      ...y,
      fetcherKey: s,
      runClientMiddleware: (R) => {
        let v = y;
        return h0(v, () =>
          R({
            ...v,
            fetcherKey: s,
            runClientMiddleware: () => {
              throw new Error(
                "Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler",
              );
            },
          }),
        );
      },
    });
  try {
    await Promise.all(
      c.flatMap((R) => [R._lazyPromises?.handler, R._lazyPromises?.route]),
    );
  } catch {}
  return T;
}
async function Ab({
  request: u,
  path: r,
  pattern: o,
  match: c,
  lazyHandlerPromise: s,
  lazyRoutePromise: d,
  handlerOverride: m,
  scopedContext: y,
}) {
  let g,
    T,
    R = Xt(u.method),
    v = R ? "action" : "loader",
    A = (H) => {
      let X,
        Z = new Promise((J, fe) => (X = fe));
      ((T = () => X()), u.signal.addEventListener("abort", T));
      let L = (J) =>
          typeof H != "function"
            ? Promise.reject(
                new Error(
                  `You cannot call the handler for a route which defines a boolean "${v}" [routeId: ${c.route.id}]`,
                ),
              )
            : H(
                {
                  request: u,
                  url: y0(u, r),
                  pattern: o,
                  params: c.params,
                  context: y,
                },
                ...(J !== void 0 ? [J] : []),
              ),
        ee = (async () => {
          try {
            return { type: "data", result: await (m ? m((fe) => L(fe)) : L()) };
          } catch (J) {
            return { type: "error", result: J };
          }
        })();
      return Promise.race([ee, Z]);
    };
  try {
    let H = R ? c.route.action : c.route.loader;
    if (s || d)
      if (H) {
        let X,
          [Z] = await Promise.all([
            A(H).catch((L) => {
              X = L;
            }),
            s,
            d,
          ]);
        if (X !== void 0) throw X;
        g = Z;
      } else {
        await s;
        let X = R ? c.route.action : c.route.loader;
        if (X) [g] = await Promise.all([A(X), d]);
        else if (v === "action") {
          let Z = new URL(u.url),
            L = Z.pathname + Z.search;
          throw Nl(405, { method: u.method, pathname: L, routeId: c.route.id });
        } else return { type: "data", result: void 0 };
      }
    else if (H) g = await A(H);
    else {
      let X = new URL(u.url),
        Z = X.pathname + X.search;
      throw Nl(404, { pathname: Z });
    }
  } catch (H) {
    return { type: "error", result: H };
  } finally {
    T && u.signal.removeEventListener("abort", T);
  }
  return g;
}
async function jb(u) {
  let r = u.headers.get("Content-Type");
  return r && /\bapplication\/json\b/.test(r)
    ? u.body == null
      ? null
      : u.json()
    : u.text();
}
async function wb(u) {
  let { result: r, type: o } = u;
  if (Us(r)) {
    let c;
    try {
      c = await jb(r);
    } catch (s) {
      return { type: "error", error: s };
    }
    return o === "error"
      ? {
          type: "error",
          error: new qi(r.status, r.statusText, c),
          statusCode: r.status,
          headers: r.headers,
        }
      : { type: "data", data: c, statusCode: r.status, headers: r.headers };
  }
  return o === "error"
    ? Cy(r)
      ? r.data instanceof Error
        ? {
            type: "error",
            error: r.data,
            statusCode: r.init?.status,
            headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
          }
        : {
            type: "error",
            error: Yb(r),
            statusCode: Bi(r) ? r.status : void 0,
            headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
          }
      : { type: "error", error: r, statusCode: Bi(r) ? r.status : void 0 }
    : Cy(r)
      ? {
          type: "data",
          data: r.data,
          statusCode: r.init?.status,
          headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
        }
      : { type: "data", data: r };
}
function Ub(u, r, o, c, s) {
  let d = u.headers.get("Location");
  if (
    (xe(
      d,
      "Redirects returned/thrown from loaders/actions must have a Location header",
    ),
    Cn(d, d, new URL(r.url), "allow-explicit"),
    !Cs(d))
  ) {
    let m = c.slice(0, c.findIndex((y) => y.route.id === o) + 1);
    ((d = Rs(new URL(r.url), m, s, d)), u.headers.set("Location", d));
  }
  return u;
}
var Hb = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  "javascript:",
];
function xs(u) {
  try {
    return Hb.includes(new URL(u).protocol);
  } catch {
    return !1;
  }
}
function xy(u, r, o, c) {
  if (Cs(u)) {
    let s = u,
      d = xc.test(s) ? new URL(Ky(s, r.protocol)) : new URL(s);
    if (xs(d.toString())) throw new Error("Invalid redirect location");
    let m = zl(d.pathname, o) != null;
    if (d.origin === r.origin && m) return js(d.pathname) + d.search + d.hash;
  }
  try {
    let s = c.createURL(u);
    if (xs(s.toString())) throw new Error("Invalid redirect location");
  } catch {}
  return u;
}
function Cu(u, r, o, c) {
  let s = u.createURL(g0(r)).toString(),
    d = { signal: o };
  if (c && Xt(c.formMethod)) {
    let { formMethod: m, formEncType: y } = c;
    ((d.method = m.toUpperCase()),
      y === "application/json"
        ? ((d.headers = new Headers({ "Content-Type": y })),
          (d.body = JSON.stringify(c.json)))
        : y === "text/plain"
          ? (d.body = c.text)
          : y === "application/x-www-form-urlencoded" && c.formData
            ? (d.body = zs(c.formData))
            : (d.body = c.formData));
  }
  return new Request(s, d);
}
function y0(u, r) {
  let o = new URL(u.url),
    c = typeof r == "string" ? ra(r) : r;
  if (((o.pathname = c.pathname || "/"), c.search)) {
    let s = new URLSearchParams(c.search),
      d = s.getAll("index");
    s.delete("index");
    for (let m of d.filter(Boolean)) s.append("index", m);
    o.search = s.size ? `?${s.toString()}` : "";
  } else o.search = "";
  return ((o.hash = c.hash || ""), o);
}
function zs(u) {
  let r = new URLSearchParams();
  for (let [o, c] of u.entries())
    r.append(o, typeof c == "string" ? c : c.name);
  return r;
}
function zy(u) {
  let r = new FormData();
  for (let [o, c] of u.entries()) r.append(o, c);
  return r;
}
function Lb(u, r, o, c = !1, s = !1) {
  let d = {},
    m = null,
    y,
    g = !1,
    T = {},
    R = o && dl(o[1]) ? o[1].error : void 0;
  return (
    u.forEach((v) => {
      if (!(v.route.id in r)) return;
      let A = v.route.id,
        H = r[A];
      if (
        (xe(!An(H), "Cannot handle redirect results in processLoaderData"),
        dl(H))
      ) {
        let X = H.error;
        if ((R !== void 0 && ((X = R), (R = void 0)), (m = m || {}), s))
          m[A] = X;
        else {
          let Z = ln(u, A);
          m[Z.route.id] == null && (m[Z.route.id] = X);
        }
        (c || (d[A] = o0),
          g || ((g = !0), (y = Bi(H.error) ? H.error.status : 500)),
          H.headers && (T[A] = H.headers));
      } else
        ((d[A] = H.data),
          H.statusCode && H.statusCode !== 200 && !g && (y = H.statusCode),
          H.headers && (T[A] = H.headers));
    }),
    R !== void 0 && o && ((m = { [o[0]]: R }), o[2] && (d[o[2]] = void 0)),
    { loaderData: d, errors: m, statusCode: y || 200, loaderHeaders: T }
  );
}
function Oy(u, r, o, c, s, d, m) {
  let { loaderData: y, errors: g } = Lb(r, o, c);
  return (
    s
      .filter((T) => !T.matches || T.matches.some((R) => R.shouldLoad))
      .forEach((T) => {
        let { key: R, match: v, controller: A } = T;
        if (A && A.signal.aborted) return;
        let H = d[R];
        if ((xe(H, "Did not find corresponding fetcher result"), dl(H))) {
          let X = ln(u.matches, v?.route.id);
          ((g && g[X.route.id]) || (g = { ...g, [X.route.id]: H.error }),
            m.delete(R));
        } else if (An(H)) xe(!1, "Unhandled fetcher revalidation redirect");
        else {
          let X = ua(H.data);
          m.set(R, X);
        }
      }),
    { loaderData: y, errors: g }
  );
}
function My(u, r, o, c) {
  let s = Object.entries(r)
    .filter(([, d]) => d !== o0)
    .reduce((d, [m, y]) => ((d[m] = y), d), {});
  for (let d of o) {
    let m = d.route.id;
    if (
      (!r.hasOwnProperty(m) &&
        u.hasOwnProperty(m) &&
        d.route.loader &&
        (s[m] = u[m]),
      c && c.hasOwnProperty(m))
    )
      break;
  }
  return s;
}
function Dy(u) {
  return u
    ? dl(u[1])
      ? { actionData: {} }
      : { actionData: { [u[0]]: u[1].data } }
    : {};
}
function ln(u, r) {
  return (
    (r ? u.slice(0, u.findIndex((c) => c.route.id === r) + 1) : [...u])
      .reverse()
      .find((c) => c.route.hasErrorBoundary === !0) || u[0]
  );
}
function gc(u) {
  let r =
    u.length === 1
      ? u[0]
      : u.find((o) => o.index || !o.path || o.path === "/") || {
          id: "__shim-error-route__",
        };
  return {
    matches: [{ params: {}, pathname: "", pathnameBase: "", route: r }],
    route: r,
  };
}
function Nl(
  u,
  { pathname: r, routeId: o, method: c, type: s, message: d } = {},
) {
  let m = "Unknown Server Error",
    y = "Unknown @remix-run/router error";
  return (
    u === 400
      ? ((m = "Bad Request"),
        c && r && o
          ? (y = `You made a ${c} request to "${r}" but did not provide a \`loader\` for route "${o}", so there is no way to handle the request.`)
          : s === "invalid-body" && (y = "Unable to encode submission body"))
      : u === 403
        ? ((m = "Forbidden"), (y = `Route "${o}" does not match URL "${r}"`))
        : u === 404
          ? ((m = "Not Found"), (y = `No route matches URL "${r}"`))
          : u === 405 &&
            ((m = "Method Not Allowed"),
            c && r && o
              ? (y = `You made a ${c.toUpperCase()} request to "${r}" but did not provide an \`action\` for route "${o}", so there is no way to handle the request.`)
              : c && (y = `Invalid request method "${c.toUpperCase()}"`)),
    new qi(u || 500, m, new Error(y), !0)
  );
}
function pc(u) {
  let r = Object.entries(u);
  for (let o = r.length - 1; o >= 0; o--) {
    let [c, s] = r[o];
    if (An(s)) return { key: c, result: s };
  }
}
function g0(u) {
  let r = typeof u == "string" ? ra(u) : u;
  return tl({ ...r, hash: "" });
}
function Bb(u, r) {
  return u.pathname !== r.pathname || u.search !== r.search
    ? !1
    : u.hash === ""
      ? r.hash !== ""
      : u.hash === r.hash
        ? !0
        : r.hash !== "";
}
function Yb(u) {
  return new qi(
    u.init?.status ?? 500,
    u.init?.statusText ?? "Internal Server Error",
    u.data,
  );
}
function qb(u) {
  return (
    u != null &&
    typeof u == "object" &&
    Object.entries(u).every(([r, o]) => typeof r == "string" && Gb(o))
  );
}
function Gb(u) {
  return (
    u != null &&
    typeof u == "object" &&
    "type" in u &&
    "result" in u &&
    (u.type === "data" || u.type === "error")
  );
}
function Vb(u) {
  return Us(u.result) && r0.has(u.result.status);
}
function dl(u) {
  return u.type === "error";
}
function An(u) {
  return (u && u.type) === "redirect";
}
function Cy(u) {
  return (
    typeof u == "object" &&
    u != null &&
    "type" in u &&
    "data" in u &&
    "init" in u &&
    u.type === "DataWithResponseInit"
  );
}
function Us(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.headers == "object" &&
    typeof u.body < "u"
  );
}
function Xb(u) {
  return r0.has(u);
}
function Qb(u) {
  return Us(u) && Xb(u.status) && u.headers.has("Location");
}
function Zb(u) {
  return bb.has(u.toUpperCase());
}
function Xt(u) {
  return gb.has(u.toUpperCase());
}
function Hs(u) {
  return new URLSearchParams(u).getAll("index").some((r) => r === "");
}
function Ec(u, r) {
  let o = typeof r == "string" ? ra(r).search : r.search;
  if (u[u.length - 1].route.index && Hs(o || "")) return u[u.length - 1];
  let c = l0(u);
  return c[c.length - 1];
}
function Ay(u) {
  let {
    formMethod: r,
    formAction: o,
    formEncType: c,
    text: s,
    formData: d,
    json: m,
  } = u;
  if (!(!r || !o || !c)) {
    if (s != null)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: void 0,
        json: void 0,
        text: s,
      };
    if (d != null)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: d,
        json: void 0,
        text: void 0,
      };
    if (m !== void 0)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: void 0,
        json: m,
        text: void 0,
      };
  }
}
function bs(u, r, o, c) {
  return c
    ? {
        state: "loading",
        location: u,
        matches: r,
        historyAction: o,
        formMethod: c.formMethod,
        formAction: c.formAction,
        formEncType: c.formEncType,
        formData: c.formData,
        json: c.json,
        text: c.text,
      }
    : {
        state: "loading",
        location: u,
        matches: r,
        historyAction: o,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
      };
}
function Kb(u, r, o, c) {
  return {
    state: "submitting",
    location: u,
    matches: r,
    historyAction: o,
    formMethod: c.formMethod,
    formAction: c.formAction,
    formEncType: c.formEncType,
    formData: c.formData,
    json: c.json,
    text: c.text,
  };
}
function Ci(u, r) {
  return u
    ? {
        state: "loading",
        formMethod: u.formMethod,
        formAction: u.formAction,
        formEncType: u.formEncType,
        formData: u.formData,
        json: u.json,
        text: u.text,
        data: r,
      }
    : {
        state: "loading",
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: r,
      };
}
function Jb(u, r) {
  return {
    state: "submitting",
    formMethod: u.formMethod,
    formAction: u.formAction,
    formEncType: u.formEncType,
    formData: u.formData,
    json: u.json,
    text: u.text,
    data: r ? r.data : void 0,
  };
}
function ua(u) {
  return {
    state: "idle",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: u,
  };
}
function $b(u, r) {
  try {
    let o = u.sessionStorage.getItem(c0);
    if (o) {
      let c = JSON.parse(o);
      for (let [s, d] of Object.entries(c || {}))
        d && Array.isArray(d) && r.set(s, new Set(d || []));
    }
  } catch {}
}
function kb(u, r) {
  if (r.size > 0) {
    let o = {};
    for (let [c, s] of r) o[c] = [...s];
    try {
      u.sessionStorage.setItem(c0, JSON.stringify(o));
    } catch (c) {
      St(
        !1,
        `Failed to save applied view transitions in sessionStorage (${c}).`,
      );
    }
  }
}
function jy() {
  let u,
    r,
    o = new Promise((c, s) => {
      ((u = async (d) => {
        c(d);
        try {
          await o;
        } catch {}
      }),
        (r = async (d) => {
          s(d);
          try {
            await o;
          } catch {}
        }));
    });
  return { promise: o, resolve: u, reject: r };
}
var jn = C.createContext(null);
jn.displayName = "DataRouter";
var Vi = C.createContext(null);
Vi.displayName = "DataRouterState";
var p0 = C.createContext(!1);
function b0() {
  return C.useContext(p0);
}
var Ls = C.createContext({ isTransitioning: !1 });
Ls.displayName = "ViewTransition";
var S0 = C.createContext(new Map());
S0.displayName = "Fetchers";
var Fb = C.createContext(null);
Fb.displayName = "Await";
var Ol = C.createContext(null);
Ol.displayName = "Navigation";
var Oc = C.createContext(null);
Oc.displayName = "Location";
var Bl = C.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Bl.displayName = "Route";
var Bs = C.createContext(null);
Bs.displayName = "RouteError";
var E0 = "REACT_ROUTER_ERROR",
  Wb = "REDIRECT",
  Ib = "ROUTE_ERROR_RESPONSE";
function Pb(u) {
  if (u.startsWith(`${E0}:${Wb}:{`))
    try {
      let r = JSON.parse(u.slice(28));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string" &&
        typeof r.location == "string" &&
        typeof r.reloadDocument == "boolean" &&
        typeof r.replace == "boolean"
      )
        return r;
    } catch {}
}
function eS(u) {
  if (u.startsWith(`${E0}:${Ib}:{`))
    try {
      let r = JSON.parse(u.slice(40));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string"
      )
        return new qi(r.status, r.statusText, r.data);
    } catch {}
}
function tS(u, { relative: r } = {}) {
  xe(
    Xi(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: o, navigator: c } = C.useContext(Ol),
    { hash: s, pathname: d, search: m } = Qi(u, { relative: r }),
    y = d;
  return (
    o !== "/" && (y = d === "/" ? o : xl([o, d])),
    c.createHref({ pathname: y, search: m, hash: s })
  );
}
function Xi() {
  return C.useContext(Oc) != null;
}
function ca() {
  return (
    xe(
      Xi(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    C.useContext(Oc).location
  );
}
var _0 =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function T0(u) {
  C.useContext(Ol).static || C.useLayoutEffect(u);
}
function lS() {
  let { isDataRoute: u } = C.useContext(Bl);
  return u ? pS() : aS();
}
function aS() {
  xe(
    Xi(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let u = C.useContext(jn),
    { basename: r, navigator: o } = C.useContext(Ol),
    { matches: c } = C.useContext(Bl),
    { pathname: s } = ca(),
    d = JSON.stringify(As(c)),
    m = C.useRef(!1);
  return (
    T0(() => {
      m.current = !0;
    }),
    C.useCallback(
      (g, T = {}) => {
        if ((St(m.current, _0), !m.current)) return;
        if (typeof g == "number") {
          o.go(g);
          return;
        }
        let R = zc(g, JSON.parse(d), s, T.relative === "path");
        (u == null &&
          r !== "/" &&
          (R.pathname = R.pathname === "/" ? r : xl([r, R.pathname])),
          Cn(
            typeof g == "string" ? g : tl(g),
            o.createHref(R),
            $y(o),
            "reject",
          ),
          (T.replace ? o.replace : o.push)(R, T.state, T));
      },
      [r, o, d, s, u],
    )
  );
}
var nS = C.createContext(null);
function uS(u) {
  let r = C.useContext(Bl).outlet;
  return C.useMemo(
    () => r && C.createElement(nS.Provider, { value: u }, r),
    [r, u],
  );
}
function iS() {
  let { matches: u } = C.useContext(Bl);
  return u[u.length - 1]?.params ?? {};
}
function Qi(u, { relative: r } = {}) {
  let { matches: o } = C.useContext(Bl),
    { pathname: c } = ca(),
    s = JSON.stringify(As(o));
  return C.useMemo(() => zc(u, JSON.parse(s), c, r === "path"), [u, s, c, r]);
}
function rS(u, r, o) {
  xe(
    Xi(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: c } = C.useContext(Ol),
    { matches: s } = C.useContext(Bl),
    d = s[s.length - 1],
    m = d ? d.params : {},
    y = d ? d.pathname : "/",
    g = d ? d.pathnameBase : "/",
    T = d && d.route;
  {
    let L = (T && T.path) || "";
    N0(
      y,
      !T || L.endsWith("*") || L.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${L}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${L}"> to <Route path="${L === "/" ? "*" : `${L}/*`}">.`,
    );
  }
  let R = ca(),
    v;
  v = R;
  let A = v.pathname || "/",
    H = A;
  if (g !== "/") {
    let L = g.replace(/^\//, "").split("/");
    H = "/" + A.replace(/^\//, "").split("/").slice(L.length).join("/");
  }
  let X =
    o && o.state.matches.length
      ? o.state.matches.map((L) =>
          Object.assign(L, { route: o.manifest[L.route.id] || L.route }),
        )
      : Wy(u, { pathname: H });
  return (
    St(
      T || X != null,
      `No routes matched location "${v.pathname}${v.search}${v.hash}" `,
    ),
    St(
      X == null ||
        X[X.length - 1].route.element !== void 0 ||
        X[X.length - 1].route.Component !== void 0 ||
        X[X.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${v.pathname}${v.search}${v.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ),
    dS(
      X &&
        X.map((L) =>
          Object.assign({}, L, {
            params: Object.assign({}, m, L.params),
            pathname: xl([
              g,
              c.encodeLocation
                ? c.encodeLocation(
                    L.pathname
                      .replace(/%/g, "%25")
                      .replace(/\?/g, "%3F")
                      .replace(/#/g, "%23"),
                  ).pathname
                : L.pathname,
            ]),
            pathnameBase:
              L.pathnameBase === "/"
                ? g
                : xl([
                    g,
                    c.encodeLocation
                      ? c.encodeLocation(
                          L.pathnameBase
                            .replace(/%/g, "%25")
                            .replace(/\?/g, "%3F")
                            .replace(/#/g, "%23"),
                        ).pathname
                      : L.pathnameBase,
                  ]),
          }),
        ),
      s,
      o,
    )
  );
}
function cS() {
  let u = gS(),
    r = Bi(u)
      ? `${u.status} ${u.statusText}`
      : u instanceof Error
        ? u.message
        : JSON.stringify(u),
    o = u instanceof Error ? u.stack : null,
    c = "rgba(200,200,200, 0.5)",
    s = { padding: "0.5rem", backgroundColor: c },
    d = { padding: "2px 4px", backgroundColor: c },
    m = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", u),
    (m = C.createElement(
      C.Fragment,
      null,
      C.createElement("p", null, "💿 Hey developer 👋"),
      C.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        C.createElement("code", { style: d }, "ErrorBoundary"),
        " or",
        " ",
        C.createElement("code", { style: d }, "errorElement"),
        " prop on your route.",
      ),
    )),
    C.createElement(
      C.Fragment,
      null,
      C.createElement("h2", null, "Unexpected Application Error!"),
      C.createElement("h3", { style: { fontStyle: "italic" } }, r),
      o ? C.createElement("pre", { style: s }, o) : null,
      m,
    )
  );
}
var oS = C.createElement(cS, null),
  R0 = class extends C.Component {
    constructor(u) {
      (super(u),
        (this.state = {
          location: u.location,
          revalidation: u.revalidation,
          error: u.error,
        }));
    }
    static getDerivedStateFromError(u) {
      return { error: u };
    }
    static getDerivedStateFromProps(u, r) {
      return r.location !== u.location ||
        (r.revalidation !== "idle" && u.revalidation === "idle")
        ? { error: u.error, location: u.location, revalidation: u.revalidation }
        : {
            error: u.error !== void 0 ? u.error : r.error,
            location: r.location,
            revalidation: u.revalidation || r.revalidation,
          };
    }
    componentDidCatch(u, r) {
      this.props.onError
        ? this.props.onError(u, r)
        : console.error(
            "React Router caught the following error during render",
            u,
          );
    }
    render() {
      let u = this.state.error;
      if (
        this.context &&
        typeof u == "object" &&
        u &&
        "digest" in u &&
        typeof u.digest == "string"
      ) {
        const o = eS(u.digest);
        o && (u = o);
      }
      let r =
        u !== void 0
          ? C.createElement(
              Bl.Provider,
              { value: this.props.routeContext },
              C.createElement(Bs.Provider, {
                value: u,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? C.createElement(fS, { error: u }, r) : r;
    }
  };
R0.contextType = p0;
var Ss = new WeakMap();
function fS({ children: u, error: r }) {
  let { basename: o, navigator: c } = C.useContext(Ol);
  if (
    typeof r == "object" &&
    r &&
    "digest" in r &&
    typeof r.digest == "string"
  ) {
    let s = Pb(r.digest);
    if (s) {
      let d = Ss.get(r);
      if (d) throw d;
      let m = n0(s.location, o),
        y = m.absoluteURL || m.to;
      if ((Cn(s.location, y, $y(c), "allow-explicit"), xs(y)))
        throw new Error("Invalid redirect location");
      if (a0 && !Ss.get(r))
        if (m.isExternal || s.reloadDocument) window.location.href = y;
        else {
          const g = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(m.to, {
              replace: s.replace,
            }),
          );
          throw (Ss.set(r, g), g);
        }
      return C.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${y}`,
      });
    }
  }
  return u;
}
function sS({ routeContext: u, match: r, children: o }) {
  let c = C.useContext(jn);
  return (
    c &&
      c.static &&
      c.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (c.staticContext._deepestRenderedBoundaryId = r.route.id),
    C.createElement(Bl.Provider, { value: u }, o)
  );
}
function dS(u, r = [], o) {
  let c = o?.state;
  if (u == null) {
    if (!c) return null;
    if (c.errors) u = c.matches;
    else if (r.length === 0 && !c.initialized && c.matches.length > 0)
      u = c.matches;
    else return null;
  }
  let s = u,
    d = c?.errors;
  if (d != null) {
    let R = s.findIndex((v) => v.route.id && d?.[v.route.id] !== void 0);
    (xe(
      R >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`,
    ),
      (s = s.slice(0, Math.min(s.length, R + 1))));
  }
  let m = !1,
    y = -1;
  if (o && c) {
    m = c.renderFallback;
    for (let R = 0; R < s.length; R++) {
      let v = s[R];
      if (
        ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (y = R),
        v.route.id)
      ) {
        let { loaderData: A, errors: H } = c,
          X =
            v.route.loader &&
            !A.hasOwnProperty(v.route.id) &&
            (!H || H[v.route.id] === void 0);
        if (v.route.lazy || X) {
          (o.isStatic && (m = !0),
            y >= 0 ? (s = s.slice(0, y + 1)) : (s = [s[0]]));
          break;
        }
      }
    }
  }
  let g = o?.onError,
    T =
      c && g
        ? (R, v) => {
            g(R, {
              location: c.location,
              params: c.matches?.[0]?.params ?? {},
              pattern: Gi(c.matches),
              errorInfo: v,
            });
          }
        : void 0;
  return s.reduceRight((R, v, A) => {
    let H,
      X = !1,
      Z = null,
      L = null;
    c &&
      ((H = d && v.route.id ? d[v.route.id] : void 0),
      (Z = v.route.errorElement || oS),
      m &&
        (y < 0 && A === 0
          ? (N0(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (X = !0),
            (L = null))
          : y === A &&
            ((X = !0), (L = v.route.hydrateFallbackElement || null))));
    let ee = r.concat(s.slice(0, A + 1)),
      J = () => {
        let fe;
        return (
          H
            ? (fe = Z)
            : X
              ? (fe = L)
              : v.route.Component
                ? (fe = C.createElement(v.route.Component, null))
                : v.route.element
                  ? (fe = v.route.element)
                  : (fe = R),
          C.createElement(sS, {
            match: v,
            routeContext: { outlet: R, matches: ee, isDataRoute: c != null },
            children: fe,
          })
        );
      };
    return c && (v.route.ErrorBoundary || v.route.errorElement || A === 0)
      ? C.createElement(R0, {
          location: c.location,
          revalidation: c.revalidation,
          component: Z,
          error: H,
          children: J(),
          routeContext: { outlet: null, matches: ee, isDataRoute: !0 },
          onError: T,
        })
      : J();
  }, null);
}
function Ys(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function hS(u) {
  let r = C.useContext(jn);
  return (xe(r, Ys(u)), r);
}
function mS(u) {
  let r = C.useContext(Vi);
  return (xe(r, Ys(u)), r);
}
function vS(u) {
  let r = C.useContext(Bl);
  return (xe(r, Ys(u)), r);
}
function qs(u) {
  let r = vS(u),
    o = r.matches[r.matches.length - 1];
  return (
    xe(
      o.route.id,
      `${u} can only be used on routes that contain a unique "id"`,
    ),
    o.route.id
  );
}
function yS() {
  return qs("useRouteId");
}
function gS() {
  let u = C.useContext(Bs),
    r = mS("useRouteError"),
    o = qs("useRouteError");
  return u !== void 0 ? u : r.errors?.[o];
}
function pS() {
  let { router: u } = hS("useNavigate"),
    r = qs("useNavigate"),
    o = C.useRef(!1);
  return (
    T0(() => {
      o.current = !0;
    }),
    C.useCallback(
      async (s, d = {}) => {
        (St(o.current, _0),
          o.current &&
            (typeof s == "number"
              ? await u.navigate(s)
              : await u.navigate(s, { fromRouteId: r, ...d })));
      },
      [u, r],
    )
  );
}
var wy = {};
function N0(u, r, o) {
  !r && !wy[u] && ((wy[u] = !0), St(!1, o));
}
var Uy = {};
function Hy(u, r) {
  !u && !Uy[r] && ((Uy[r] = !0), console.warn(r));
}
var bS = "useOptimistic",
  Ly = Mp[bS],
  SS = () => {};
function ES(u) {
  return Ly ? Ly(u) : [u, SS];
}
function _S(u) {
  let r = {
    hasErrorBoundary:
      u.hasErrorBoundary || u.ErrorBoundary != null || u.errorElement != null,
  };
  return (
    u.Component &&
      (u.element &&
        St(
          !1,
          "You should not include both `Component` and `element` on your route - `Component` will be used.",
        ),
      Object.assign(r, {
        element: C.createElement(u.Component),
        Component: void 0,
      })),
    u.HydrateFallback &&
      (u.hydrateFallbackElement &&
        St(
          !1,
          "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used.",
        ),
      Object.assign(r, {
        hydrateFallbackElement: C.createElement(u.HydrateFallback),
        HydrateFallback: void 0,
      })),
    u.ErrorBoundary &&
      (u.errorElement &&
        St(
          !1,
          "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used.",
        ),
      Object.assign(r, {
        errorElement: C.createElement(u.ErrorBoundary),
        ErrorBoundary: void 0,
      })),
    r
  );
}
var TS = ["HydrateFallback", "hydrateFallbackElement"],
  RS = class {
    constructor() {
      ((this.status = "pending"),
        (this.promise = new Promise((u, r) => {
          ((this.resolve = (o) => {
            this.status === "pending" && ((this.status = "resolved"), u(o));
          }),
            (this.reject = (o) => {
              this.status === "pending" && ((this.status = "rejected"), r(o));
            }));
        })));
    }
  };
function NS({ router: u, flushSync: r, onError: o, useTransitions: c }) {
  c = b0() || c;
  let [d, m] = C.useState(u.state),
    [y, g] = ES(d),
    [T, R] = C.useState(),
    [v, A] = C.useState({ isTransitioning: !1 }),
    [H, X] = C.useState(),
    [Z, L] = C.useState(),
    [ee, J] = C.useState(),
    fe = C.useRef(new Map()),
    Re = C.useCallback(
      (
        M,
        {
          deletedFetchers: Ne,
          newErrors: Ee,
          flushSync: Je,
          viewTransitionOpts: be,
        },
      ) => {
        (Ee &&
          o &&
          Object.values(Ee).forEach((Ve) =>
            o(Ve, {
              location: M.location,
              params: M.matches[0]?.params ?? {},
              pattern: Gi(M.matches),
            }),
          ),
          M.fetchers.forEach((Ve, Xe) => {
            Ve.data !== void 0 && fe.current.set(Xe, Ve.data);
          }),
          Ne.forEach((Ve) => fe.current.delete(Ve)),
          Hy(
            Je === !1 || r != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.',
          ));
        let ut =
          u.window != null &&
          u.window.document != null &&
          typeof u.window.document.startViewTransition == "function";
        if (
          (Hy(
            be == null || ut,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available.",
          ),
          !be || !ut)
        ) {
          r && Je
            ? r(() => m(M))
            : c === !1
              ? m(M)
              : C.startTransition(() => {
                  (c === !0 && g((Ve) => By(Ve, M)), m(M));
                });
          return;
        }
        if (r && Je) {
          r(() => {
            (Z && (H?.resolve(), Z.skipTransition()),
              A({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: be.currentLocation,
                nextLocation: be.nextLocation,
              }));
          });
          let Ve = u.window.document.startViewTransition(() => {
            r(() => m(M));
          });
          (Ve.finished.finally(() => {
            r(() => {
              (X(void 0), L(void 0), R(void 0), A({ isTransitioning: !1 }));
            });
          }),
            r(() => L(Ve)));
          return;
        }
        Z
          ? (H?.resolve(),
            Z.skipTransition(),
            J({
              state: M,
              currentLocation: be.currentLocation,
              nextLocation: be.nextLocation,
            }))
          : (R(M),
            A({
              isTransitioning: !0,
              flushSync: !1,
              currentLocation: be.currentLocation,
              nextLocation: be.nextLocation,
            }));
      },
      [u.window, r, Z, H, c, g, o],
    );
  (C.useLayoutEffect(() => u.subscribe(Re), [u, Re]),
    C.useEffect(() => {
      v.isTransitioning && !v.flushSync && X(new RS());
    }, [v]),
    C.useEffect(() => {
      if (H && T && u.window) {
        let M = T,
          Ne = H.promise,
          Ee = u.window.document.startViewTransition(async () => {
            (c === !1
              ? m(M)
              : C.startTransition(() => {
                  (c === !0 && g((Je) => By(Je, M)), m(M));
                }),
              await Ne);
          });
        (Ee.finished.finally(() => {
          (X(void 0), L(void 0), R(void 0), A({ isTransitioning: !1 }));
        }),
          L(Ee));
      }
    }, [T, H, u.window, c, g]),
    C.useEffect(() => {
      H && T && y.location.key === T.location.key && H.resolve();
    }, [H, Z, y.location, T]),
    C.useEffect(() => {
      !v.isTransitioning &&
        ee &&
        (R(ee.state),
        A({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: ee.currentLocation,
          nextLocation: ee.nextLocation,
        }),
        J(void 0));
    }, [v.isTransitioning, ee]));
  let he = C.useMemo(
      () => ({
        createHref: u.createHref,
        createURL: u.createURL,
        encodeLocation: u.encodeLocation,
        go: (M) => u.navigate(M),
        push: (M, Ne, Ee) =>
          u.navigate(M, {
            state: Ne,
            preventScrollReset: Ee?.preventScrollReset,
          }),
        replace: (M, Ne, Ee) =>
          u.navigate(M, {
            replace: !0,
            state: Ne,
            preventScrollReset: Ee?.preventScrollReset,
          }),
      }),
      [u],
    ),
    Ce = u.basename || "/",
    ie = C.useMemo(
      () => ({
        router: u,
        navigator: he,
        static: !1,
        basename: Ce,
        onError: o,
      }),
      [u, he, Ce, o],
    );
  return C.createElement(
    C.Fragment,
    null,
    C.createElement(
      jn.Provider,
      { value: ie },
      C.createElement(
        Vi.Provider,
        { value: y },
        C.createElement(
          S0.Provider,
          { value: fe.current },
          C.createElement(
            Ls.Provider,
            { value: v },
            C.createElement(
              MS,
              {
                basename: Ce,
                location: y.location,
                navigationType: y.historyAction,
                navigator: he,
                useTransitions: c,
              },
              C.createElement(xS, {
                routes: u.routes,
                manifest: u.manifest,
                future: u.future,
                state: y,
                isStatic: !1,
                onError: o,
              }),
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
function By(u, r) {
  return {
    ...u,
    navigation: r.navigation.state !== "idle" ? r.navigation : u.navigation,
    revalidation: r.revalidation !== "idle" ? r.revalidation : u.revalidation,
    actionData:
      r.navigation.state !== "submitting" ? r.actionData : u.actionData,
    fetchers: r.fetchers,
  };
}
var xS = C.memo(zS);
function zS({
  routes: u,
  manifest: r,
  future: o,
  state: c,
  isStatic: s,
  onError: d,
}) {
  return rS(u, void 0, { manifest: r, state: c, isStatic: s, onError: d });
}
function OS(u) {
  return uS(u.context);
}
function MS({
  basename: u = "/",
  children: r = null,
  location: o,
  navigationType: c = "POP",
  navigator: s,
  static: d = !1,
  useTransitions: m,
}) {
  xe(
    !Xi(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let y = u.replace(/^\/*/, "/"),
    g = C.useMemo(
      () => ({
        basename: y,
        navigator: s,
        static: d,
        useTransitions: m,
        future: {},
      }),
      [y, s, d, m],
    );
  typeof o == "string" && (o = ra(o));
  let {
      pathname: T = "/",
      search: R = "",
      hash: v = "",
      state: A = null,
      key: H = "default",
      mask: X,
    } = o,
    Z = C.useMemo(() => {
      let L = zl(T, y);
      return L == null
        ? null
        : {
            location: {
              pathname: L,
              search: R,
              hash: v,
              state: A,
              key: H,
              mask: X,
            },
            navigationType: c,
          };
    }, [y, T, R, v, A, H, c, X]);
  return (
    St(
      Z != null,
      `<Router basename="${y}"> is not able to match the URL "${T}${R}${v}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    Z == null
      ? null
      : C.createElement(
          Ol.Provider,
          { value: g },
          C.createElement(Oc.Provider, { children: r, value: Z }),
        )
  );
}
var _c = "get",
  Tc = "application/x-www-form-urlencoded";
function Mc(u) {
  return typeof HTMLElement < "u" && u instanceof HTMLElement;
}
function DS(u) {
  return Mc(u) && u.tagName.toLowerCase() === "button";
}
function CS(u) {
  return Mc(u) && u.tagName.toLowerCase() === "form";
}
function AS(u) {
  return Mc(u) && u.tagName.toLowerCase() === "input";
}
function jS(u) {
  return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey);
}
function wS(u, r) {
  return u.button === 0 && (!r || r === "_self") && !jS(u);
}
var bc = null;
function US() {
  if (bc === null)
    try {
      (new FormData(document.createElement("form"), 0), (bc = !1));
    } catch {
      bc = !0;
    }
  return bc;
}
var HS = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Es(u) {
  return u != null && !HS.has(u)
    ? (St(
        !1,
        `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Tc}"`,
      ),
      null)
    : u;
}
function LS(u, r) {
  let o, c, s, d, m;
  if (CS(u)) {
    let y = u.getAttribute("action");
    ((c = y ? zl(y, r) : null),
      (o = u.getAttribute("method") || _c),
      (s = Es(u.getAttribute("enctype")) || Tc),
      (d = new FormData(u)));
  } else if (DS(u) || (AS(u) && (u.type === "submit" || u.type === "image"))) {
    let y = u.form;
    if (y == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let g = u.getAttribute("formaction") || y.getAttribute("action");
    if (
      ((c = g ? zl(g, r) : null),
      (o = u.getAttribute("formmethod") || y.getAttribute("method") || _c),
      (s =
        Es(u.getAttribute("formenctype")) ||
        Es(y.getAttribute("enctype")) ||
        Tc),
      (d = new FormData(y, u)),
      !US())
    ) {
      let { name: T, type: R, value: v } = u;
      if (R === "image") {
        let A = T ? `${T}.` : "";
        (d.append(`${A}x`, "0"), d.append(`${A}y`, "0"));
      } else T && d.append(T, v);
    }
  } else {
    if (Mc(u))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((o = _c), (c = null), (s = Tc), (m = u));
  }
  return (
    d && s === "text/plain" && ((m = d), (d = void 0)),
    { action: c, method: o.toLowerCase(), encType: s, formData: d, body: m }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Gs(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function x0(u, r, o, c) {
  let s =
    typeof u == "string"
      ? new URL(
          u,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : u;
  return (
    o
      ? s.pathname.endsWith("/")
        ? (s.pathname = `${s.pathname}_.${c}`)
        : (s.pathname = `${s.pathname}.${c}`)
      : s.pathname === "/"
        ? (s.pathname = `_root.${c}`)
        : r && zl(s.pathname, r) === "/"
          ? (s.pathname = `${wu(r)}/_root.${c}`)
          : (s.pathname = `${wu(s.pathname)}.${c}`),
    s
  );
}
async function BS(u, r) {
  if (u.id in r) return r[u.id];
  try {
    let o = await import(u.module);
    return ((r[u.id] = o), o);
  } catch (o) {
    return (
      console.error(
        `Error loading route module \`${u.module}\`, reloading page...`,
      ),
      console.error(o),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function YS(u) {
  return u == null
    ? !1
    : u.href == null
      ? u.rel === "preload" &&
        typeof u.imageSrcSet == "string" &&
        typeof u.imageSizes == "string"
      : typeof u.rel == "string" && typeof u.href == "string";
}
async function qS(u, r, o) {
  let c = await Promise.all(
    u.map(async (s) => {
      let d = r.routes[s.route.id];
      if (d) {
        let m = await BS(d, o);
        return m.links ? m.links() : [];
      }
      return [];
    }),
  );
  return QS(
    c
      .flat(1)
      .filter(YS)
      .filter((s) => s.rel === "stylesheet" || s.rel === "preload")
      .map((s) =>
        s.rel === "stylesheet"
          ? { ...s, rel: "prefetch", as: "style" }
          : { ...s, rel: "prefetch" },
      ),
  );
}
function Yy(u, r, o, c, s, d) {
  let m = (g, T) => (o[T] ? g.route.id !== o[T].route.id : !0),
    y = (g, T) =>
      o[T].pathname !== g.pathname ||
      (o[T].route.path?.endsWith("*") && o[T].params["*"] !== g.params["*"]);
  return d === "assets"
    ? r.filter((g, T) => m(g, T) || y(g, T))
    : d === "data"
      ? r.filter((g, T) => {
          let R = c.routes[g.route.id];
          if (!R || !R.hasLoader) return !1;
          if (m(g, T) || y(g, T)) return !0;
          if (g.route.shouldRevalidate) {
            let v = g.route.shouldRevalidate({
              currentUrl: new URL(
                s.pathname + s.search + s.hash,
                window.origin,
              ),
              currentParams: o[0]?.params || {},
              nextUrl: new URL(u, window.origin),
              nextParams: g.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof v == "boolean") return v;
          }
          return !0;
        })
      : [];
}
function GS(u, r, { includeHydrateFallback: o } = {}) {
  return VS(
    u
      .map((c) => {
        let s = r.routes[c.route.id];
        if (!s) return [];
        let d = [s.module];
        return (
          s.clientActionModule && (d = d.concat(s.clientActionModule)),
          s.clientLoaderModule && (d = d.concat(s.clientLoaderModule)),
          o &&
            s.hydrateFallbackModule &&
            (d = d.concat(s.hydrateFallbackModule)),
          s.imports && (d = d.concat(s.imports)),
          d
        );
      })
      .flat(1),
  );
}
function VS(u) {
  return [...new Set(u)];
}
function XS(u) {
  let r = {},
    o = Object.keys(u).sort();
  for (let c of o) r[c] = u[c];
  return r;
}
function QS(u, r) {
  let o = new Set();
  return (
    new Set(r),
    u.reduce((c, s) => {
      let d = JSON.stringify(XS(s));
      return (o.has(d) || (o.add(d), c.push({ key: d, link: s })), c);
    }, [])
  );
}
function Vs() {
  let u = C.useContext(jn);
  return (
    Gs(
      u,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    u
  );
}
function ZS() {
  let u = C.useContext(Vi);
  return (
    Gs(
      u,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    u
  );
}
var Xs = C.createContext(void 0);
Xs.displayName = "FrameworkContext";
function Dc() {
  let u = C.useContext(Xs);
  return (
    Gs(u, "You must render this element inside a <HydratedRouter> element"),
    u
  );
}
function KS(u, r) {
  let o = C.useContext(Xs),
    [c, s] = C.useState(!1),
    [d, m] = C.useState(!1),
    {
      onFocus: y,
      onBlur: g,
      onMouseEnter: T,
      onMouseLeave: R,
      onTouchStart: v,
    } = r,
    A = C.useRef(null);
  (C.useEffect(() => {
    if ((u === "render" && m(!0), u === "viewport")) {
      let Z = (ee) => {
          ee.forEach((J) => {
            m(J.isIntersecting);
          });
        },
        L = new IntersectionObserver(Z, { threshold: 0.5 });
      return (
        A.current && L.observe(A.current),
        () => {
          L.disconnect();
        }
      );
    }
  }, [u]),
    C.useEffect(() => {
      if (c) {
        let Z = setTimeout(() => {
          m(!0);
        }, 100);
        return () => {
          clearTimeout(Z);
        };
      }
    }, [c]));
  let H = () => {
      s(!0);
    },
    X = () => {
      (s(!1), m(!1));
    };
  return o
    ? u !== "intent"
      ? [d, A, {}]
      : [
          d,
          A,
          {
            onFocus: Ai(y, H),
            onBlur: Ai(g, X),
            onMouseEnter: Ai(T, H),
            onMouseLeave: Ai(R, X),
            onTouchStart: Ai(v, H),
          },
        ]
    : [!1, A, {}];
}
function Ai(u, r) {
  return (o) => {
    (u && u(o), o.defaultPrevented || r(o));
  };
}
function JS({ page: u, ...r }) {
  let o = b0(),
    { nonce: c } = Dc(),
    { router: s } = Vs(),
    d = C.useMemo(() => Wy(s.routes, u, s.basename), [s.routes, u, s.basename]);
  return d
    ? (r.nonce == null && c && (r = { ...r, nonce: c }),
      o
        ? C.createElement(kS, { page: u, matches: d, ...r })
        : C.createElement(FS, { page: u, matches: d, ...r }))
    : null;
}
function $S(u) {
  let { manifest: r, routeModules: o } = Dc(),
    [c, s] = C.useState([]);
  return (
    C.useEffect(() => {
      let d = !1;
      return (
        qS(u, r, o).then((m) => {
          d || s(m);
        }),
        () => {
          d = !0;
        }
      );
    }, [u, r, o]),
    c
  );
}
function kS({ page: u, matches: r, ...o }) {
  let c = ca(),
    { future: s } = Dc(),
    { basename: d } = Vs(),
    m = C.useMemo(() => {
      if (u === c.pathname + c.search + c.hash) return [];
      let y = x0(u, d, s.v8_trailingSlashAwareDataRequests, "rsc"),
        g = !1,
        T = [];
      for (let R of r)
        typeof R.route.shouldRevalidate == "function"
          ? (g = !0)
          : T.push(R.route.id);
      return (
        g && T.length > 0 && y.searchParams.set("_routes", T.join(",")),
        [y.pathname + y.search]
      );
    }, [d, s.v8_trailingSlashAwareDataRequests, u, c, r]);
  return C.createElement(
    C.Fragment,
    null,
    m.map((y) =>
      C.createElement("link", {
        key: y,
        rel: "prefetch",
        as: "fetch",
        href: y,
        ...o,
      }),
    ),
  );
}
function FS({ page: u, matches: r, ...o }) {
  let c = ca(),
    { future: s, manifest: d, routeModules: m } = Dc(),
    { basename: y } = Vs(),
    { loaderData: g, matches: T } = ZS(),
    R = C.useMemo(() => Yy(u, r, T, d, c, "data"), [u, r, T, d, c]),
    v = C.useMemo(() => Yy(u, r, T, d, c, "assets"), [u, r, T, d, c]),
    A = C.useMemo(() => {
      if (u === c.pathname + c.search + c.hash) return [];
      let Z = new Set(),
        L = !1;
      if (
        (r.forEach((J) => {
          let fe = d.routes[J.route.id];
          !fe ||
            !fe.hasLoader ||
            ((!R.some((Re) => Re.route.id === J.route.id) &&
              J.route.id in g &&
              m[J.route.id]?.shouldRevalidate) ||
            fe.hasClientLoader
              ? (L = !0)
              : Z.add(J.route.id));
        }),
        Z.size === 0)
      )
        return [];
      let ee = x0(u, y, s.v8_trailingSlashAwareDataRequests, "data");
      return (
        L &&
          Z.size > 0 &&
          ee.searchParams.set(
            "_routes",
            r
              .filter((J) => Z.has(J.route.id))
              .map((J) => J.route.id)
              .join(","),
          ),
        [ee.pathname + ee.search]
      );
    }, [y, s.v8_trailingSlashAwareDataRequests, g, c, d, R, r, u, m]),
    H = C.useMemo(() => GS(v, d), [v, d]),
    X = $S(v);
  return C.createElement(
    C.Fragment,
    null,
    A.map((Z) =>
      C.createElement("link", {
        key: Z,
        rel: "prefetch",
        as: "fetch",
        href: Z,
        ...o,
      }),
    ),
    H.map((Z) =>
      C.createElement("link", { key: Z, rel: "modulepreload", href: Z, ...o }),
    ),
    X.map(({ key: Z, link: L }) =>
      C.createElement("link", {
        key: Z,
        nonce: o.nonce,
        ...L,
        crossOrigin: L.crossOrigin ?? o.crossOrigin,
      }),
    ),
  );
}
function WS(...u) {
  return (r) => {
    u.forEach((o) => {
      typeof o == "function" ? o(r) : o != null && (o.current = r);
    });
  };
}
var IS =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  IS && (window.__reactRouterVersion = "7.18.8");
} catch {}
function PS(u, r) {
  return Rb({
    basename: r?.basename,
    getContext: r?.getContext,
    future: r?.future,
    history: Lp({ window: r?.window }),
    hydrationData: r?.hydrationData || eE(),
    routes: u,
    mapRouteProperties: _S,
    hydrationRouteProperties: TS,
    dataStrategy: r?.dataStrategy,
    patchRoutesOnNavigation: r?.patchRoutesOnNavigation,
    window: r?.window,
    instrumentations: r?.instrumentations,
  }).initialize();
}
function eE() {
  let u = window?.__staticRouterHydrationData;
  return (u && u.errors && (u = { ...u, errors: tE(u.errors) }), u);
}
function tE(u) {
  if (!u) return null;
  let r = Object.entries(u),
    o = {};
  for (let [c, s] of r)
    if (s && s.__type === "RouteErrorResponse")
      o[c] = new qi(s.status, s.statusText, s.data, s.internal === !0);
    else if (s && s.__type === "Error") {
      if (typeof s.__subType == "string" && fb.includes(s.__subType)) {
        let d = window[s.__subType];
        if (typeof d == "function")
          try {
            let m = new d(s.message);
            ((m.stack = ""), (o[c] = m));
          } catch {}
      }
      if (o[c] == null) {
        let d = new Error(s.message);
        ((d.stack = ""), (o[c] = d));
      }
    } else o[c] = s;
  return o;
}
var un = C.forwardRef(function (
  {
    onClick: r,
    discover: o = "render",
    prefetch: c = "none",
    relative: s,
    reloadDocument: d,
    replace: m,
    mask: y,
    state: g,
    target: T,
    to: R,
    preventScrollReset: v,
    viewTransition: A,
    defaultShouldRevalidate: H,
    ...X
  },
  Z,
) {
  let { basename: L, navigator: ee, useTransitions: J } = C.useContext(Ol),
    fe = typeof R == "string" && Yi.test(R),
    Re = n0(R, L);
  R = Re.to;
  let he = tS(R, { relative: s }),
    Ce = ca(),
    ie = null;
  if (y) {
    let q = zc(y, [], Ce.mask ? Ce.mask.pathname : "/", !0);
    (L !== "/" && (q.pathname = q.pathname === "/" ? L : xl([L, q.pathname])),
      (ie = ee.createHref(q)));
  }
  let [M, Ne, Ee] = KS(c, X),
    Je = uE(R, {
      replace: m,
      mask: y,
      state: g,
      target: T,
      preventScrollReset: v,
      relative: s,
      viewTransition: A,
      defaultShouldRevalidate: H,
      useTransitions: J,
    });
  function be(q) {
    (r && r(q), q.defaultPrevented || Je(q));
  }
  let ut = !(Re.isExternal || d),
    Ve = (ut ? ie : void 0) || Re.absoluteURL || he;
  Fy(Ve);
  let Xe = C.createElement("a", {
    ...X,
    ...Ee,
    href: Ve,
    onClick: ut ? be : r,
    ref: WS(Z, Ne),
    target: T,
    "data-discover": !fe && o === "render" ? "true" : void 0,
  });
  return M && !fe
    ? C.createElement(C.Fragment, null, Xe, C.createElement(JS, { page: he }))
    : Xe;
});
un.displayName = "Link";
var lE = C.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: o = !1,
    className: c = "",
    end: s = !1,
    style: d,
    to: m,
    viewTransition: y,
    children: g,
    ...T
  },
  R,
) {
  let v = Qi(m, { relative: T.relative }),
    A = ca(),
    H = C.useContext(Vi),
    { navigator: X, basename: Z } = C.useContext(Ol),
    L = H != null && fE(v) && y === !0,
    ee = X.encodeLocation ? X.encodeLocation(v).pathname : v.pathname,
    J = A.pathname,
    fe =
      H && H.navigation && H.navigation.location
        ? H.navigation.location.pathname
        : null;
  (o ||
    ((J = J.toLowerCase()),
    (fe = fe ? fe.toLowerCase() : null),
    (ee = ee.toLowerCase())),
    fe && Z && (fe = zl(fe, Z) || fe));
  const Re = ee !== "/" && ee.endsWith("/") ? ee.length - 1 : ee.length;
  let he = J === ee || (!s && J.startsWith(ee) && J.charAt(Re) === "/"),
    Ce =
      fe != null &&
      (fe === ee || (!s && fe.startsWith(ee) && fe.charAt(ee.length) === "/")),
    ie = { isActive: he, isPending: Ce, isTransitioning: L },
    M = he ? r : void 0,
    Ne;
  typeof c == "function"
    ? (Ne = c(ie))
    : (Ne = [
        c,
        he ? "active" : null,
        Ce ? "pending" : null,
        L ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let Ee = typeof d == "function" ? d(ie) : d;
  return C.createElement(
    un,
    {
      ...T,
      "aria-current": M,
      className: Ne,
      ref: R,
      style: Ee,
      to: m,
      viewTransition: y,
    },
    typeof g == "function" ? g(ie) : g,
  );
});
lE.displayName = "NavLink";
var aE = C.forwardRef(
  (
    {
      discover: u = "render",
      fetcherKey: r,
      navigate: o,
      reloadDocument: c,
      replace: s,
      state: d,
      method: m = _c,
      action: y,
      onSubmit: g,
      relative: T,
      preventScrollReset: R,
      viewTransition: v,
      defaultShouldRevalidate: A,
      ...H
    },
    X,
  ) => {
    let { useTransitions: Z } = C.useContext(Ol),
      L = cE(),
      ee = oE(y, { relative: T }),
      J = m.toLowerCase() === "get" ? "get" : "post",
      fe = typeof y == "string" && Yi.test(y),
      Re = (he) => {
        if ((g && g(he), he.defaultPrevented)) return;
        he.preventDefault();
        let Ce = he.nativeEvent.submitter,
          ie = Ce?.getAttribute("formmethod") || m,
          M = () =>
            L(Ce || he.currentTarget, {
              fetcherKey: r,
              method: ie,
              navigate: o,
              replace: s,
              state: d,
              relative: T,
              preventScrollReset: R,
              viewTransition: v,
              defaultShouldRevalidate: A,
            });
        Z && o !== !1 ? C.startTransition(() => M()) : M();
      };
    return C.createElement("form", {
      ref: X,
      method: J,
      action: ee,
      onSubmit: c ? g : Re,
      ...H,
      "data-discover": !fe && u === "render" ? "true" : void 0,
    });
  },
);
aE.displayName = "Form";
function nE(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function z0(u) {
  let r = C.useContext(jn);
  return (xe(r, nE(u)), r);
}
function uE(
  u,
  {
    target: r,
    replace: o,
    mask: c,
    state: s,
    preventScrollReset: d,
    relative: m,
    viewTransition: y,
    defaultShouldRevalidate: g,
    useTransitions: T,
  } = {},
) {
  let R = lS(),
    v = ca(),
    A = Qi(u, { relative: m });
  return C.useCallback(
    (H) => {
      if (wS(H, r)) {
        H.preventDefault();
        let X = o !== void 0 ? o : tl(v) === tl(A),
          Z = () =>
            R(u, {
              replace: X,
              mask: c,
              state: s,
              preventScrollReset: d,
              relative: m,
              viewTransition: y,
              defaultShouldRevalidate: g,
            });
        T ? C.startTransition(() => Z()) : Z();
      }
    },
    [v, R, A, o, c, s, r, u, d, m, y, g, T],
  );
}
var iE = 0,
  rE = () => `__${String(++iE)}__`;
function cE() {
  let { router: u } = z0("useSubmit"),
    { basename: r } = C.useContext(Ol),
    o = yS(),
    c = u.fetch,
    s = u.navigate;
  return C.useCallback(
    async (d, m = {}) => {
      let { action: y, method: g, encType: T, formData: R, body: v } = LS(d, r);
      if (m.navigate === !1) {
        let A = m.fetcherKey || rE();
        await c(A, o, m.action || y, {
          defaultShouldRevalidate: m.defaultShouldRevalidate,
          preventScrollReset: m.preventScrollReset,
          formData: R,
          body: v,
          formMethod: m.method || g,
          formEncType: m.encType || T,
          flushSync: m.flushSync,
        });
      } else
        await s(m.action || y, {
          defaultShouldRevalidate: m.defaultShouldRevalidate,
          preventScrollReset: m.preventScrollReset,
          formData: R,
          body: v,
          formMethod: m.method || g,
          formEncType: m.encType || T,
          replace: m.replace,
          state: m.state,
          fromRouteId: o,
          flushSync: m.flushSync,
          viewTransition: m.viewTransition,
        });
    },
    [c, s, r, o],
  );
}
function oE(u, { relative: r } = {}) {
  let { basename: o } = C.useContext(Ol),
    c = C.useContext(Bl);
  xe(c, "useFormAction must be used inside a RouteContext");
  let [s] = c.matches.slice(-1),
    d = { ...Qi(u || ".", { relative: r }) },
    m = ca();
  if (u == null) {
    d.search = m.search;
    let g = new URLSearchParams(d.search),
      T = g.getAll("index");
    if (T.some((v) => v === "")) {
      (g.delete("index"),
        T.filter((A) => A).forEach((A) => g.append("index", A)));
      let v = g.toString();
      d.search = v ? `?${v}` : "";
    }
  }
  ((!u || u === ".") &&
    s.route.index &&
    (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"),
    o !== "/" && (d.pathname = d.pathname === "/" ? o : xl([o, d.pathname])));
  let y = tl(d);
  return (Fy(y), y);
}
function fE(u, { relative: r } = {}) {
  let o = C.useContext(Ls);
  xe(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: c } = z0("useViewTransitionState"),
    s = Qi(u, { relative: r });
  if (!o.isTransitioning) return !1;
  let d = zl(o.currentLocation.pathname, c) || o.currentLocation.pathname,
    m = zl(o.nextLocation.pathname, c) || o.nextLocation.pathname;
  return Nc(s.pathname, m) != null || Nc(s.pathname, d) != null;
}
function Os({ children: u, ...r }) {
  return b.jsxs("a", {
    target: "_blank",
    rel: "noopener noreferrer",
    ...r,
    children: [
      u,
      b.jsx("span", {
        className: "visually-hidden",
        children: " (opens in a new tab)",
      }),
    ],
  });
}
const qt = {
    fullName: "Mazen Sharaf",
    firstName: "Mazen",
    logoText: "MS",
    title: "Fullstack Software Engineer",
    dateOfBirth: "2003-04-02",
    educationStatus: "Software Engineering student at VIA University College",
    expectedGraduation: "January 2028",
    location: "Denmark",
  },
  sE = [
    "I was born and raised in Syria and moved to Denmark when I was 13. Starting over in a new country taught me early on how to learn quickly, adapt and keep going — habits that shape how I approach software today.",
    "I am passionate about software engineering, technology and continuous personal development. I enjoy picking up new technologies, sharpening my skills and challenging myself with projects that push me a little further than the last one.",
    "My experience spans frontend development, backend development, databases and DevOps-related tools and workflows, which lets me follow a feature all the way from the interface to the infrastructure behind it.",
  ];
function Qs({ to: u = "/#top", onNavigate: r }) {
  return b.jsx(un, {
    to: u,
    className: "logo",
    onClick: r,
    "aria-label": `${qt.fullName} — back to top`,
    children: b.jsx("span", {
      className: "logo__mark",
      "aria-hidden": "true",
      children: qt.logoText,
    }),
  });
}
const dE = {
  BASE_URL: "/my_portfolio/",
  DEV: !1,
  MODE: "production",
  PROD: !0,
  SSR: !1,
};
function qy(u, r) {
  const o = dE[u]?.trim();
  if (!o)
    throw new Error(
      `Missing required environment variable ${u}. See .env.example.`,
    );
  try {
    const c = new URL(o);
    if (c.protocol !== "http:" && c.protocol !== "https:")
      throw new Error("unsupported protocol");
    return c.toString().replace(/\/$/, "");
  } catch {
    throw new Error(
      `Environment variable ${u} must be an absolute http(s) URL. Received "${o}".`,
    );
  }
}
const Zi = { msstackUrl: qy("VITE_MSSTACK_URL"), siteUrl: qy("VITE_SITE_URL") };
const hE = (u) => u.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  mE = (u) =>
    u.replace(/^([A-Z])|[\s-_]+(\w)/g, (r, o, c) =>
      c ? c.toUpperCase() : o.toLowerCase(),
    ),
  Gy = (u) => {
    const r = mE(u);
    return r.charAt(0).toUpperCase() + r.slice(1);
  },
  O0 = (...u) =>
    u
      .filter((r, o, c) => !!r && r.trim() !== "" && c.indexOf(r) === o)
      .join(" ")
      .trim(),
  vE = (u) => {
    for (const r in u)
      if (r.startsWith("aria-") || r === "role" || r === "title") return !0;
  };
var yE = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const gE = C.forwardRef(
  (
    {
      color: u = "currentColor",
      size: r = 24,
      strokeWidth: o = 2,
      absoluteStrokeWidth: c,
      className: s = "",
      children: d,
      iconNode: m,
      ...y
    },
    g,
  ) =>
    C.createElement(
      "svg",
      {
        ref: g,
        ...yE,
        width: r,
        height: r,
        stroke: u,
        strokeWidth: c ? (Number(o) * 24) / Number(r) : o,
        className: O0("lucide", s),
        ...(!d && !vE(y) && { "aria-hidden": "true" }),
        ...y,
      },
      [
        ...m.map(([T, R]) => C.createElement(T, R)),
        ...(Array.isArray(d) ? d : [d]),
      ],
    ),
);
const Ct = (u, r) => {
  const o = C.forwardRef(({ className: c, ...s }, d) =>
    C.createElement(gE, {
      ref: d,
      iconNode: r,
      className: O0(`lucide-${hE(Gy(u))}`, `lucide-${u}`, c),
      ...s,
    }),
  );
  return ((o.displayName = Gy(u)), o);
};
const pE = [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
  ],
  bE = Ct("arrow-down", pE);
const SE = [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }],
  ],
  EE = Ct("arrow-left", SE);
const _E = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }],
  ],
  Cc = Ct("arrow-up-right", _E);
const TE = [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
    ],
  ],
  RE = Ct("briefcase", TE);
const NE = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
    ],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M16 14h.01", key: "1gbofw" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M16 18h.01", key: "kzsmim" }],
  ],
  xE = Ct("calendar-days", NE);
const zE = [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
  ],
  OE = Ct("database", zE);
const ME = [
    [
      "path",
      {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef",
      },
    ],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }],
  ],
  M0 = Ct("github", ME);
const DE = [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0",
      },
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
  ],
  D0 = Ct("graduation-cap", DE);
const CE = [
    ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
    ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
    ["path", { d: "M2 5h12", key: "or177f" }],
    ["path", { d: "M7 2h1", key: "1t2jsx" }],
    ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
    ["path", { d: "M14 18h6", key: "1m8k6r" }],
  ],
  AE = Ct("languages", CE);
const jE = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  wE = Ct("linkedin", jE);
const UE = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
  ],
  C0 = Ct("mail", UE);
const HE = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  LE = Ct("map-pin", HE);
const BE = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  YE = Ct("menu", BE);
const qE = [
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
    ],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M9 21V9", key: "1oto5p" }],
  ],
  GE = Ct("panels-top-left", qE);
const VE = [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
        key: "9njp5v",
      },
    ],
  ],
  XE = Ct("phone", VE);
const QE = [
    [
      "rect",
      {
        width: "20",
        height: "8",
        x: "2",
        y: "2",
        rx: "2",
        ry: "2",
        key: "ngkwjq",
      },
    ],
    [
      "rect",
      {
        width: "20",
        height: "8",
        x: "2",
        y: "14",
        rx: "2",
        ry: "2",
        key: "iecqi9",
      },
    ],
    ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
    ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }],
  ],
  ZE = Ct("server", QE);
const KE = [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
        key: "1ngwbx",
      },
    ],
  ],
  JE = Ct("wrench", KE);
const $E = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  kE = Ct("x", $E),
  A0 = [
    {
      id: "email",
      label: "Email",
      value: "mazen.sharaf03@gmail.com",
      href: "mailto:mazen.sharaf03@gmail.com",
      icon: C0,
      external: !1,
    },
    {
      id: "phone",
      label: "Phone",
      value: "+45 42 49 98 81",
      href: "tel:+4542499881",
      icon: XE,
      external: !1,
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/Mazen-Sharaf",
      href: "https://github.com/Mazen-Sharaf",
      icon: M0,
      external: !0,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/mazensharaf03",
      href: "https://www.linkedin.com/in/mazensharaf03/",
      icon: wE,
      external: !0,
    },
  ],
  FE = A0.filter((u) => u.external);
function WE() {
  const u = new Date().getFullYear();
  return b.jsx("footer", {
    className: "footer",
    children: b.jsxs("div", {
      className: "footer__inner container",
      children: [
        b.jsxs("div", {
          className: "footer__brand",
          children: [
            b.jsx(Qs, {}),
            b.jsxs("p", {
              className: "footer__tagline",
              children: [qt.fullName, " · ", qt.title],
            }),
          ],
        }),
        b.jsxs("ul", {
          className: "footer__links",
          role: "list",
          children: [
            FE.map(({ id: r, label: o, href: c, icon: s }) =>
              b.jsx(
                "li",
                {
                  children: b.jsx(Os, {
                    href: c,
                    className: "footer__icon-link",
                    "aria-label": o,
                    children: b.jsx(s, { size: 18, "aria-hidden": "true" }),
                  }),
                },
                r,
              ),
            ),
            b.jsx("li", {
              children: b.jsx(Os, {
                href: Zi.msstackUrl,
                className: "footer__text-link",
                children: "MSStack",
              }),
            }),
          ],
        }),
        b.jsxs("p", {
          className: "footer__copyright",
          children: ["© ", u, " ", qt.fullName],
        }),
      ],
    }),
  });
}
const Zs = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
function IE(u) {
  C.useEffect(() => {
    if (!u) return;
    const r = document.body.style.overflow;
    return (
      (document.body.style.overflow = "hidden"),
      () => {
        document.body.style.overflow = r;
      }
    );
  }, [u]);
}
function PE({ id: u, isOpen: r, onClose: o, activeId: c }) {
  const s = C.useRef(null);
  return (
    IE(r),
    C.useEffect(() => {
      const d = s.current;
      d && (r && !d.open ? d.showModal() : !r && d.open && d.close());
    }, [r]),
    b.jsxs("dialog", {
      ref: s,
      id: u,
      className: "mobile-menu",
      "aria-label": "Menu",
      onClose: o,
      children: [
        b.jsxs("div", {
          className: "mobile-menu__header",
          children: [
            b.jsx(Qs, { onNavigate: o }),
            b.jsxs("button", {
              type: "button",
              className: "mobile-menu__close",
              onClick: o,
              children: [
                b.jsx(kE, { size: 22, "aria-hidden": "true" }),
                b.jsx("span", {
                  className: "visually-hidden",
                  children: "Close menu",
                }),
              ],
            }),
          ],
        }),
        b.jsx("nav", {
          "aria-label": "Mobile",
          children: b.jsx("ul", {
            className: "mobile-menu__links",
            role: "list",
            children: Zs.map(({ id: d, label: m }) =>
              b.jsx(
                "li",
                {
                  children: b.jsx(un, {
                    to: `/#${d}`,
                    className: "mobile-menu__link",
                    "aria-current": c === d ? "location" : void 0,
                    onClick: o,
                    children: m,
                  }),
                },
                d,
              ),
            ),
          }),
        }),
        b.jsxs("a", {
          className: "mobile-menu__cta",
          href: Zi.msstackUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: o,
          children: [
            "Visit MSStack ",
            b.jsx(Cc, { size: 18, "aria-hidden": "true" }),
            b.jsx("span", {
              className: "visually-hidden",
              children: " (opens in a new tab)",
            }),
          ],
        }),
      ],
    })
  );
}
function e2(u) {
  const [r, o] = C.useState(null);
  return (
    C.useEffect(() => {
      if (!("IntersectionObserver" in window)) return;
      const c = new Set(),
        s = new IntersectionObserver(
          (d) => {
            for (const m of d)
              m.isIntersecting ? c.add(m.target.id) : c.delete(m.target.id);
            o(u.find((m) => c.has(m)) ?? null);
          },
          { rootMargin: "-20% 0px -70% 0px" },
        );
      return (
        u
          .map((d) => document.getElementById(d))
          .filter((d) => d !== null)
          .forEach((d) => s.observe(d)),
        () => s.disconnect()
      );
    }, [u]),
    r
  );
}
function t2(u) {
  const [r, o] = C.useState(!1);
  return (
    C.useEffect(() => {
      const c = () => o(window.scrollY > u);
      return (
        c(),
        window.addEventListener("scroll", c, { passive: !0 }),
        () => window.removeEventListener("scroll", c)
      );
    }, [u]),
    r
  );
}
const l2 = 8,
  a2 = Zs.map((u) => u.id);
function n2() {
  const [u, r] = C.useState(!1),
    o = e2(a2),
    c = t2(l2);
  return b.jsxs("header", {
    className: `navbar ${c ? "navbar--scrolled" : ""}`,
    children: [
      b.jsxs("nav", {
        className: "navbar__inner container",
        "aria-label": "Main",
        children: [
          b.jsx(Qs, {}),
          b.jsx("ul", {
            className: "navbar__links",
            role: "list",
            children: Zs.map(({ id: s, label: d }) =>
              b.jsx(
                "li",
                {
                  children: b.jsx(un, {
                    to: `/#${s}`,
                    className: "navbar__link",
                    "aria-current": o === s ? "location" : void 0,
                    children: d,
                  }),
                },
                s,
              ),
            ),
          }),
          b.jsxs("a", {
            className: "navbar__cta",
            href: Zi.msstackUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            children: [
              "MSStack ",
              b.jsx(Cc, { size: 16, "aria-hidden": "true" }),
              b.jsx("span", {
                className: "visually-hidden",
                children: " (opens in a new tab)",
              }),
            ],
          }),
          b.jsxs("button", {
            type: "button",
            className: "navbar__menu-button",
            "aria-expanded": u,
            "aria-controls": "mobile-menu",
            onClick: () => r(!0),
            children: [
              b.jsx(YE, { size: 22, "aria-hidden": "true" }),
              b.jsx("span", {
                className: "visually-hidden",
                children: "Open menu",
              }),
            ],
          }),
        ],
      }),
      b.jsx(PE, {
        id: "mobile-menu",
        isOpen: u,
        onClose: () => r(!1),
        activeId: o,
      }),
    ],
  });
}
function u2() {
  const { pathname: u, hash: r } = ca();
  return (
    C.useEffect(() => {
      if (r) {
        const o = document.getElementById(decodeURIComponent(r.slice(1)));
        if (o) {
          o.scrollIntoView();
          return;
        }
      }
      window.scrollTo({ top: 0 });
    }, [u, r]),
    null
  );
}
function i2() {
  return b.jsxs("div", {
    className: "main-layout",
    children: [
      b.jsx("a", {
        className: "skip-link",
        href: "#main-content",
        children: "Skip to content",
      }),
      b.jsx(u2, {}),
      b.jsx(n2, {}),
      b.jsx("main", {
        id: "main-content",
        className: "main-layout__content",
        tabIndex: -1,
        children: b.jsx(OS, {}),
      }),
      b.jsx(WE, {}),
    ],
  });
}
function Ks({ title: u, description: r, path: o }) {
  const c = `${Zi.siteUrl}${o}`;
  return b.jsxs(b.Fragment, {
    children: [
      b.jsx("title", { children: u }),
      b.jsx("meta", { name: "description", content: r }),
      b.jsx("link", { rel: "canonical", href: c }),
      b.jsx("meta", { property: "og:title", content: u }),
      b.jsx("meta", { property: "og:description", content: r }),
      b.jsx("meta", { property: "og:url", content: c }),
    ],
  });
}
const j0 = "(prefers-reduced-motion: reduce)";
function r2(u) {
  const r = window.matchMedia(j0);
  return (
    r.addEventListener("change", u),
    () => r.removeEventListener("change", u)
  );
}
function c2() {
  return C.useSyncExternalStore(
    r2,
    () => window.matchMedia(j0).matches,
    () => !1,
  );
}
const o2 = 0.15;
function w0() {
  const u = C.useRef(null),
    r = c2(),
    [o, c] = C.useState(!1);
  C.useEffect(() => {
    const d = u.current;
    if (!d || o || r || !("IntersectionObserver" in window)) return;
    const m = new IntersectionObserver(
      ([y]) => {
        y?.isIntersecting && (c(!0), m.disconnect());
      },
      { threshold: o2 },
    );
    return (m.observe(d), () => m.disconnect());
  }, [o, r]);
  const s = o || r || !("IntersectionObserver" in window);
  return { ref: u, isVisible: s };
}
function nn({ children: u, as: r = "div", className: o = "", delayMs: c = 0 }) {
  const { ref: s, isVisible: d } = w0();
  return b.jsx(r, {
    ref: s,
    className: `reveal ${d ? "is-visible" : ""} ${o}`.trim(),
    style: c ? { transitionDelay: `${c}ms` } : void 0,
    children: u,
  });
}
function f2({ id: u, eyebrow: r, title: o, intro: c }) {
  return b.jsxs("header", {
    className: "section-heading",
    children: [
      b.jsx("p", {
        className: "section-heading__eyebrow mono-label",
        children: r,
      }),
      b.jsx("h2", { id: u, className: "section-heading__title", children: o }),
      c && b.jsx("p", { className: "section-heading__intro", children: c }),
    ],
  });
}
function wn({
  id: u,
  eyebrow: r,
  title: o,
  intro: c,
  children: s,
  tone: d = "default",
}) {
  const m = `${u}-heading`;
  return b.jsx("section", {
    id: u,
    className: `section section--${d}`,
    "aria-labelledby": m,
    children: b.jsxs("div", {
      className: "container",
      children: [
        b.jsx(nn, {
          children: b.jsx(f2, { id: m, eyebrow: r, title: o, intro: c }),
        }),
        s,
      ],
    }),
  });
}
const U0 = [
  { name: "Danish", level: "Fluent" },
  { name: "English", level: "Fluent" },
  { name: "Arabic", level: "Fluent" },
];
function s2(u) {
  return (
    new Date(u.getFullYear(), u.getMonth(), u.getDate() + 1).getTime() -
    u.getTime()
  );
}
function d2() {
  const [u, r] = C.useState(() => new Date());
  return (
    C.useEffect(() => {
      const o = window.setTimeout(() => r(new Date()), s2(u));
      return () => window.clearTimeout(o);
    }, [u]),
    u
  );
}
function h2(u, r = new Date()) {
  const o = /^(\d{4})-(\d{2})-(\d{2})$/.exec(u);
  if (!o) throw new Error(`Invalid ISO date: ${u}`);
  const [, c, s, d] = o.map(Number);
  let m = r.getFullYear() - c;
  const y = r.getMonth() + 1;
  return ((y < s || (y === s && r.getDate() < d)) && (m -= 1), m);
}
function m2() {
  const u = d2(),
    r = h2(qt.dateOfBirth, u),
    o = [
      { icon: xE, label: "Age", value: `${r} years` },
      { icon: LE, label: "Based in", value: qt.location },
      { icon: D0, label: "Graduating", value: qt.expectedGraduation },
      { icon: AE, label: "Languages", value: U0.map((c) => c.name).join(", ") },
    ];
  return b.jsx(wn, {
    id: "about",
    eyebrow: "About me",
    title: "Simplicity is beauty!",
    children: b.jsxs("div", {
      className: "about",
      children: [
        b.jsx(nn, {
          className: "about__text",
          children: sE.map((c) => b.jsx("p", { children: c }, c.slice(0, 24))),
        }),
        b.jsx(nn, {
          as: "dl",
          className: "about__facts",
          delayMs: 120,
          children: o.map(({ icon: c, label: s, value: d }) =>
            b.jsxs(
              "div",
              {
                className: "about__fact",
                children: [
                  b.jsxs("dt", {
                    className: "about__fact-label mono-label",
                    children: [
                      b.jsx(c, { size: 16, "aria-hidden": "true" }),
                      s,
                    ],
                  }),
                  b.jsx("dd", { className: "about__fact-value", children: d }),
                ],
              },
              s,
            ),
          ),
        }),
      ],
    }),
  });
}
function v2({ channel: u }) {
  const { label: r, value: o, href: c, icon: s, external: d } = u,
    m = d ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return b.jsxs("a", {
    href: c,
    className: "contact-card",
    ...m,
    children: [
      b.jsx("span", {
        className: "contact-card__icon",
        "aria-hidden": "true",
        children: b.jsx(s, { size: 20 }),
      }),
      b.jsxs("span", {
        className: "contact-card__text",
        children: [
          b.jsx("span", {
            className: "contact-card__label mono-label",
            children: r,
          }),
          b.jsx("span", { className: "contact-card__value", children: o }),
        ],
      }),
      d &&
        b.jsx("span", {
          className: "visually-hidden",
          children: " (opens in a new tab)",
        }),
    ],
  });
}
function y2() {
  return b.jsx(wn, {
    id: "contact",
    eyebrow: "Contact",
    title: "Let's talk.",
    intro:
      "Whether it is an opportunity, a project or just a question — I would be happy to hear from you.",
    children: b.jsx("ul", {
      className: "contact__grid",
      role: "list",
      children: A0.map((u, r) =>
        b.jsx(
          nn,
          { as: "li", delayMs: r * 60, children: b.jsx(v2, { channel: u }) },
          u.id,
        ),
      ),
    }),
  });
}
const g2 = new Intl.DateTimeFormat("en-GB", { month: "short" });
function Vy({ year: u, month: r }) {
  return r === void 0 ? String(u) : `${g2.format(new Date(u, r - 1, 1))} ${u}`;
}
function Xy({ year: u, month: r }) {
  return r === void 0 ? String(u) : `${u}-${String(r).padStart(2, "0")}`;
}
const p2 = 80;
function b2({ entry: u, icon: r, index: o }) {
  const { ref: c, isVisible: s } = w0(),
    {
      title: d,
      organisation: m,
      subtitle: y,
      start: g,
      end: T,
      endIsExpected: R,
      description: v,
    } = u;
  return b.jsxs("li", {
    ref: c,
    className: `timeline__item ${s ? "is-visible" : ""}`,
    style: { transitionDelay: `${o * p2}ms` },
    children: [
      b.jsx("span", {
        className: "timeline__marker",
        "aria-hidden": "true",
        children: b.jsx(r, { size: 16, strokeWidth: 2 }),
      }),
      b.jsxs("article", {
        className: "timeline__card",
        children: [
          b.jsxs("p", {
            className: "timeline__date mono-label",
            children: [
              b.jsx("time", { dateTime: Xy(g), children: Vy(g) }),
              " – ",
              T
                ? b.jsx("time", { dateTime: Xy(T), children: Vy(T) })
                : "Present",
              R && " (expected)",
            ],
          }),
          b.jsx("h3", { className: "timeline__title", children: d }),
          m && b.jsx("p", { className: "timeline__organisation", children: m }),
          y && b.jsx("p", { className: "timeline__subtitle", children: y }),
          v && b.jsx("p", { className: "timeline__description", children: v }),
        ],
      }),
    ],
  });
}
function H0({ entries: u, icon: r, label: o }) {
  return b.jsx("ol", {
    className: "timeline",
    "aria-label": o,
    children: u.map((c, s) => b.jsx(b2, { entry: c, icon: r, index: s }, c.id)),
  });
}
const S2 = [
  {
    id: "via",
    title: "Software Engineering",
    organisation: "VIA University College",
    start: { year: 2024 },
    end: { year: 2028, month: 1 },
    endIsExpected: !0,
    description:
      "Software Engineering programme. Expected graduation: January 2028.",
  },
  {
    id: "htx",
    title: "HTX – Communication and IT",
    organisation: "Learnmark Horsens",
    start: { year: 2020 },
    end: { year: 2023 },
    description:
      "Higher technical examination with the study direction Communication and IT.",
  },
];
function E2() {
  return b.jsx(wn, {
    id: "education",
    tone: "raised",
    eyebrow: "Education",
    title: "Where I have studied.",
    children: b.jsx(H0, { entries: S2, icon: D0, label: "Education" }),
  });
}
const _2 = [
  {
    id: "nullcarbon-intern",
    title: "Fullstack Software Engineer Intern",
    organisation: "NullCarbon",
    start: { year: 2026, month: 8 },
    end: { year: 2026, month: 12 },
    description: "Worked on full-stack software development at NullCarbon.",
  },
  {
    id: "nullcarbon-student",
    title: "Student Software Engineer",
    organisation: "NullCarbon",
    subtitle: "Student Assistant – Fullstack Software Engineer",
    start: { year: 2026, month: 6 },
    end: { year: 2026, month: 8 },
    description: "Worked with the NullCarbon CO2 calculator.",
  },
  {
    id: "lifeguard",
    title: "Lifeguard",
    start: { year: 2019 },
    end: { year: 2021 },
    description: "Worked as a lifeguard at a swimming pool.",
  },
  {
    id: "swimming-instructor",
    title: "Swimming Instructor",
    start: { year: 2017 },
    end: { year: 2021 },
    description: "Worked as a swimming instructor.",
  },
];
function T2() {
  return b.jsx(wn, {
    id: "experience",
    eyebrow: "Professional experience",
    title: "Where I have worked.",
    children: b.jsx(H0, {
      entries: _2,
      icon: RE,
      label: "Professional experience",
    }),
  });
}
function Ms({
  href: u,
  variant: r = "primary",
  size: o = "md",
  icon: c,
  external: s = !1,
  className: d = "",
  children: m,
  ...y
}) {
  const g = s ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return b.jsxs("a", {
    href: u,
    className: `button button--${r} button--${o} ${d}`.trim(),
    ...g,
    ...y,
    children: [
      b.jsx("span", { children: m }),
      c &&
        b.jsx("span", {
          className: "button__icon",
          "aria-hidden": "true",
          children: c,
        }),
      s &&
        b.jsx("span", {
          className: "visually-hidden",
          children: " (opens in a new tab)",
        }),
    ],
  });
}
function R2() {
  return b.jsxs("section", {
    id: "top",
    className: "hero",
    "aria-labelledby": "hero-heading",
    children: [
      b.jsx("div", { className: "hero__backdrop", "aria-hidden": "true" }),
      b.jsxs("div", {
        className: "hero__inner container",
        children: [
          b.jsxs("p", {
            className: "hero__status mono-label",
            children: [
              b.jsx("span", {
                className: "hero__status-dot",
                "aria-hidden": "true",
              }),
              qt.educationStatus,
            ],
          }),
          b.jsxs("h1", {
            id: "hero-heading",
            className: "hero__title",
            children: [
              "Hi, I'm ",
              qt.firstName,
              ".",
              b.jsxs("span", {
                className: "hero__title-accent",
                children: [" ", qt.title, "."],
              }),
            ],
          }),
          b.jsx("p", {
            className: "hero__lead",
            children:
              "I build software across the whole stack — from user interfaces to APIs, databases and the tooling that ships them.",
          }),
          b.jsxs("div", {
            className: "hero__actions",
            children: [
              b.jsx(Ms, {
                href: "#projects",
                size: "lg",
                icon: b.jsx(bE, { size: 18 }),
                children: "View my projects",
              }),
              b.jsx(Ms, {
                href: "#contact",
                size: "lg",
                variant: "secondary",
                icon: b.jsx(C0, { size: 18 }),
                children: "Get in touch",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function N2({ language: u }) {
  return b.jsxs("div", {
    className: "language-card",
    children: [
      b.jsx("span", { className: "language-card__name", children: u.name }),
      b.jsx("span", { className: "language-card__level", children: u.level }),
    ],
  });
}
function x2() {
  return b.jsx(wn, {
    id: "languages",
    tone: "raised",
    eyebrow: "Languages",
    title: "I speak three languages fluently.",
    children: b.jsx("ul", {
      className: "languages__list",
      role: "list",
      children: U0.map((u, r) =>
        b.jsx(
          nn,
          { as: "li", delayMs: r * 80, children: b.jsx(N2, { language: u }) },
          u.name,
        ),
      ),
    }),
  });
}
function z2() {
  return b.jsx("section", {
    className: "msstack-promo",
    "aria-labelledby": "msstack-promo-heading",
    children: b.jsx("div", {
      className: "container",
      children: b.jsxs(nn, {
        className: "msstack-promo__card",
        children: [
          b.jsxs("div", {
            className: "msstack-promo__text",
            children: [
              b.jsx("p", {
                className: "mono-label msstack-promo__eyebrow",
                children: "MSStack · Teknologi gjort enkelt",
              }),
              b.jsx("h2", {
                id: "msstack-promo-heading",
                className: "msstack-promo__title",
                children:
                  "Need professional IT assistance or a modern website?",
              }),
              b.jsx("p", {
                className: "msstack-promo__lead",
                children:
                  "Explore MSStack and discover how I can help you with technology.",
              }),
            ],
          }),
          b.jsx(Ms, {
            href: Zi.msstackUrl,
            external: !0,
            size: "lg",
            icon: b.jsx(Cc, { size: 18 }),
            children: "Visit MSStack",
          }),
        ],
      }),
    }),
  });
}
const ia = "project-illustration__node",
  Ac = "project-illustration__node project-illustration__node--accent",
  jc = "project-illustration__link";
function O2() {
  return b.jsxs(b.Fragment, {
    children: [
      b.jsx("rect", {
        className: Ac,
        x: "110",
        y: "40",
        width: "100",
        height: "70",
        rx: "10",
      }),
      b.jsx("rect", {
        className: ia,
        x: "128",
        y: "58",
        width: "64",
        height: "8",
        rx: "4",
      }),
      b.jsx("rect", {
        className: ia,
        x: "128",
        y: "74",
        width: "44",
        height: "8",
        rx: "4",
      }),
      b.jsx("circle", { className: ia, cx: "160", cy: "138", r: "12" }),
      b.jsx("line", {
        className: jc,
        x1: "160",
        y1: "110",
        x2: "160",
        y2: "126",
      }),
    ],
  });
}
function M2() {
  return b.jsxs(b.Fragment, {
    children: [
      b.jsx("rect", {
        className: Ac,
        x: "200",
        y: "45",
        width: "70",
        height: "90",
        rx: "10",
      }),
      b.jsx("line", {
        className: ia,
        x1: "214",
        y1: "70",
        x2: "256",
        y2: "70",
      }),
      b.jsx("line", {
        className: ia,
        x1: "214",
        y1: "90",
        x2: "256",
        y2: "90",
      }),
      b.jsx("line", {
        className: ia,
        x1: "214",
        y1: "110",
        x2: "256",
        y2: "110",
      }),
      [45, 90, 135].map((u) =>
        b.jsxs(
          "g",
          {
            children: [
              b.jsx("rect", {
                className: ia,
                x: "50",
                y: u - 15,
                width: "56",
                height: "30",
                rx: "8",
              }),
              b.jsx("line", {
                className: jc,
                x1: "106",
                y1: u,
                x2: "200",
                y2: "90",
              }),
            ],
          },
          u,
        ),
      ),
    ],
  });
}
function D2() {
  const u = [
    [160, 40],
    [80, 80],
    [240, 80],
    [110, 140],
    [210, 140],
  ];
  return b.jsxs(b.Fragment, {
    children: [
      u.flatMap(([r, o], c) =>
        u
          .slice(c + 1)
          .map(([s, d]) =>
            b.jsx(
              "line",
              { className: jc, x1: r, y1: o, x2: s, y2: d },
              `${r}-${o}-${s}-${d}`,
            ),
          ),
      ),
      u.map(([r, o], c) =>
        b.jsx(
          "circle",
          { className: c === 0 ? Ac : ia, cx: r, cy: o, r: "14" },
          `${r}-${o}`,
        ),
      ),
    ],
  });
}
function C2() {
  const u = [
    [80, 60],
    [240, 60],
    [80, 130],
    [240, 130],
  ];
  return b.jsxs(b.Fragment, {
    children: [
      u.map(([r, o]) =>
        b.jsx(
          "line",
          { className: jc, x1: r, y1: o, x2: "160", y2: "95" },
          `l-${r}-${o}`,
        ),
      ),
      b.jsx("rect", {
        className: Ac,
        x: "120",
        y: "70",
        width: "80",
        height: "50",
        rx: "10",
      }),
      u.map(([r, o]) =>
        b.jsxs(
          "g",
          {
            children: [
              b.jsx("circle", { className: ia, cx: r, cy: o - 6, r: "8" }),
              b.jsx("path", {
                className: ia,
                d: `M ${r - 14} ${o + 14} q 14 -16 28 0`,
              }),
            ],
          },
          `p-${r}-${o}`,
        ),
      ),
    ],
  });
}
const A2 = {
  "single-user": O2,
  "client-server": M2,
  distributed: D2,
  collaborative: C2,
};
function L0({ variant: u }) {
  const r = A2[u];
  return b.jsx("div", {
    className: "project-illustration",
    children: b.jsx("svg", {
      viewBox: "0 0 320 180",
      role: "presentation",
      focusable: "false",
      children: b.jsx(r, {}),
    }),
  });
}
function j2({ project: u }) {
  const {
    slug: r,
    title: o,
    category: c,
    summary: s,
    illustration: d,
    technologies: m,
  } = u;
  return b.jsxs("article", {
    className: "project-card",
    children: [
      b.jsx(L0, { variant: d }),
      b.jsxs("div", {
        className: "project-card__body",
        children: [
          b.jsx("p", {
            className: "project-card__category mono-label",
            children: c,
          }),
          b.jsx("h3", {
            className: "project-card__title",
            children: b.jsx(un, {
              to: `/projects/${r}`,
              className: "project-card__link",
              children: o,
            }),
          }),
          b.jsx("p", { className: "project-card__summary", children: s }),
          m.length > 0 &&
            b.jsx("ul", {
              className: "project-card__tags",
              role: "list",
              "aria-label": "Technologies",
              children: m.map((y) => b.jsx("li", { children: y }, y)),
            }),
          b.jsxs("span", {
            className: "project-card__cta",
            "aria-hidden": "true",
            children: ["View project ", b.jsx(Cc, { size: 16 })],
          }),
        ],
      }),
    ],
  });
}
const B0 = [
  {
    slug: "single-user-system",
    title: "Project 1",
    category: "Single-user system",
    summary:
      "A semester project focused on designing and building a single-user software system. Full case study coming soon.",
    illustration: "single-user",
    technologies: [],
    details: {
      overview:
        "A semester project focused on designing and building a single-user software system.",
      sections: [],
      repositoryUrl: "https://github.com/B4lck/SEP1-eksamen",
    },
  },
  {
    slug: "client-server-system",
    title: "Project 2",
    category: "Client/Server system",
    summary:
      "A semester project focused on a client/server architecture. Full case study coming soon.",
    illustration: "client-server",
    technologies: [],
    details: {
      overview: "A semester project focused on a client/server architecture.",
      sections: [],
      repositoryUrl: "https://github.com/B4lck/SEP2-Eksamen",
    },
  },
  {
    slug: "distributed-system",
    title: "Project 3",
    category: "Distributed system",
    summary:
      "A semester project focused on a distributed system. Full case study coming soon.",
    illustration: "distributed",
    technologies: [],
  },
  {
    slug: "collaborative-system",
    title: "Project 4",
    category: "Collaborative system",
    summary:
      "A semester project focused on a collaborative system. Full case study coming soon.",
    illustration: "collaborative",
    technologies: [],
    details: {
      overview: "A semester project focused on a collaborative system.",
      sections: [],
      repositoryUrl: "https://github.com/YounasSaid/Sep4",
    },
  },
];
function w2(u) {
  return B0.find((r) => r.slug === u);
}
const U2 = 80;
function H2() {
  return b.jsx(wn, {
    id: "projects",
    eyebrow: "Projects",
    title: "Software engineering projects.",
    intro:
      "Semester projects from my Software Engineering education, each exploring a different kind of system.",
    children: b.jsx("ul", {
      className: "projects__grid",
      role: "list",
      children: B0.map((u, r) =>
        b.jsx(
          nn,
          { as: "li", delayMs: r * U2, children: b.jsx(j2, { project: u }) },
          u.slug,
        ),
      ),
    }),
  });
}
function L2({ category: u }) {
  const { id: r, title: o, icon: c, skills: s } = u,
    d = `skills-${r}`;
  return b.jsxs("article", {
    className: "skill-card",
    "aria-labelledby": d,
    children: [
      b.jsxs("div", {
        className: "skill-card__header",
        children: [
          b.jsx("span", {
            className: "skill-card__icon",
            "aria-hidden": "true",
            children: b.jsx(c, { size: 20 }),
          }),
          b.jsx("h3", { id: d, className: "skill-card__title", children: o }),
        ],
      }),
      b.jsx("ul", {
        className: "skill-card__list",
        role: "list",
        children: s.map((m) =>
          b.jsx("li", { className: "skill-card__chip", children: m }, m),
        ),
      }),
    ],
  });
}
const B2 = [
    {
      id: "frontend",
      title: "Frontend",
      icon: GE,
      skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      id: "backend",
      title: "Backend",
      icon: ZE,
      skills: ["Node.js", "Java", "C#", "Python", "REST APIs"],
    },
    { id: "databases", title: "Databases", icon: OE, skills: ["PostgreSQL"] },
    {
      id: "tools",
      title: "Tools & DevOps",
      icon: JE,
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "Visual Studio Code",
        "Figma",
        "Astah",
      ],
    },
  ],
  Y2 = 80;
function q2() {
  return b.jsx(wn, {
    id: "skills",
    tone: "raised",
    eyebrow: "Technical skills",
    title: "Tools I build with.",
    intro:
      "Technologies I have worked with across frontend, backend, data and delivery.",
    children: b.jsx("div", {
      className: "skills__grid",
      children: B2.map((u, r) =>
        b.jsx(
          nn,
          { delayMs: r * Y2, children: b.jsx(L2, { category: u }) },
          u.id,
        ),
      ),
    }),
  });
}
function G2() {
  return b.jsxs(b.Fragment, {
    children: [
      b.jsx(Ks, {
        title: `${qt.fullName} — ${qt.title}`,
        description: `Portfolio of ${qt.fullName}, ${qt.title} and ${qt.educationStatus}.`,
        path: "/",
      }),
      b.jsx(R2, {}),
      b.jsx(m2, {}),
      b.jsx(q2, {}),
      b.jsx(T2, {}),
      b.jsx(E2, {}),
      b.jsx(H2, {}),
      b.jsx(x2, {}),
      b.jsx(y2, {}),
      b.jsx(z2, {}),
    ],
  });
}
function Y0() {
  return b.jsxs("section", {
    className: "not-found container",
    "aria-labelledby": "not-found-heading",
    children: [
      b.jsx(Ks, {
        title: "Page not found — Mazen Sharaf",
        description: "The requested page could not be found.",
        path: "/404",
      }),
      b.jsx("p", { className: "mono-label", children: "Error 404" }),
      b.jsx("h1", {
        id: "not-found-heading",
        className: "not-found__title",
        children: "This page does not exist.",
      }),
      b.jsx(un, {
        to: "/",
        className: "not-found__link",
        children: "Back to the homepage",
      }),
    ],
  });
}
function V2() {
  const { slug: u } = iS(),
    r = w2(u);
  if (!r) return b.jsx(Y0, {});
  const {
    title: o,
    category: c,
    summary: s,
    illustration: d,
    technologies: m,
    details: y,
  } = r;
  return b.jsxs("article", {
    className: "project-detail container",
    children: [
      b.jsx(Ks, {
        title: `${o} — ${c} | ${qt.fullName}`,
        description: s,
        path: `/projects/${r.slug}`,
      }),
      b.jsxs(un, {
        to: "/#projects",
        className: "project-detail__back",
        children: [
          b.jsx(EE, { size: 16, "aria-hidden": "true" }),
          " All projects",
        ],
      }),
      b.jsxs("header", {
        className: "project-detail__header",
        children: [
          b.jsx("p", {
            className: "mono-label project-detail__category",
            children: c,
          }),
          b.jsx("h1", { className: "project-detail__title", children: o }),
          b.jsx("p", {
            className: "project-detail__summary",
            children: y?.overview ?? s,
          }),
          m.length > 0 &&
            b.jsx("ul", {
              className: "project-detail__tags",
              role: "list",
              "aria-label": "Technologies",
              children: m.map((g) => b.jsx("li", { children: g }, g)),
            }),
        ],
      }),
      b.jsx("div", {
        className: "project-detail__visual",
        children: b.jsx(L0, { variant: d }),
      }),
      y
        ? b.jsxs("div", {
            className: "project-detail__content",
            children: [
              y.sections.map((g) =>
                b.jsxs(
                  "section",
                  {
                    children: [
                      b.jsx("h2", { children: g.heading }),
                      b.jsx("p", { children: g.body }),
                    ],
                  },
                  g.heading,
                ),
              ),
              y.repositoryUrl &&
                b.jsxs(Os, {
                  href: y.repositoryUrl,
                  className: "project-detail__repo",
                  children: [
                    b.jsx(M0, { size: 18, "aria-hidden": "true" }),
                    " View repository",
                  ],
                }),
            ],
          })
        : b.jsx("p", {
            className: "project-detail__pending",
            role: "status",
            children:
              "A detailed case study for this project is being written and will be published here soon.",
          }),
    ],
  });
}
const X2 = PS(
  [
    {
      element: b.jsx(i2, {}),
      children: [
        { index: !0, element: b.jsx(G2, {}) },
        { path: "projects/:slug", element: b.jsx(V2, {}) },
        { path: "*", element: b.jsx(Y0, {}) },
      ],
    },
  ],
  { basename: "/my_portfolio/" },
);
document.head.querySelectorAll("[data-static-meta]").forEach((u) => u.remove());
const q0 = document.getElementById("root");
if (!q0) throw new Error("Root element #root not found in index.html");
Hp.createRoot(q0).render(
  b.jsx(C.StrictMode, { children: b.jsx(NS, { router: X2 }) }),
);
