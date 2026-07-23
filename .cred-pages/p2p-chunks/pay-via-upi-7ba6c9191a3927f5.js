(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8289],
  {
    7059: function (e) {
      e.exports = (function () {
        "use strict";
        var e = "undefined" != typeof document && document.documentMode,
          t = {
            rootMargin: "0px",
            threshold: 0,
            load: function (t) {
              if ("picture" === t.nodeName.toLowerCase()) {
                var n = t.querySelector("img"),
                  i = !1;
                (null === n && ((n = document.createElement("img")), (i = !0)),
                  e &&
                    t.getAttribute("data-iesrc") &&
                    (n.src = t.getAttribute("data-iesrc")),
                  t.getAttribute("data-alt") &&
                    (n.alt = t.getAttribute("data-alt")),
                  i && t.append(n));
              }
              if (
                "video" === t.nodeName.toLowerCase() &&
                !t.getAttribute("data-src") &&
                t.children
              ) {
                for (
                  var a = t.children, r = void 0, o = 0;
                  o <= a.length - 1;
                  o++
                )
                  (r = a[o].getAttribute("data-src")) && (a[o].src = r);
                t.load();
              }
              (t.getAttribute("data-poster") &&
                (t.poster = t.getAttribute("data-poster")),
                t.getAttribute("data-src") &&
                  (t.src = t.getAttribute("data-src")),
                t.getAttribute("data-srcset") &&
                  t.setAttribute("srcset", t.getAttribute("data-srcset")));
              var s = ",";
              if (
                (t.getAttribute("data-background-delimiter") &&
                  (s = t.getAttribute("data-background-delimiter")),
                t.getAttribute("data-background-image"))
              )
                t.style.backgroundImage =
                  "url('" +
                  t
                    .getAttribute("data-background-image")
                    .split(s)
                    .join("'),url('") +
                  "')";
              else if (t.getAttribute("data-background-image-set")) {
                var d = t.getAttribute("data-background-image-set").split(s),
                  l = d[0].substr(0, d[0].indexOf(" ")) || d[0];
                ((l = -1 === l.indexOf("url(") ? "url(" + l + ")" : l),
                  1 === d.length
                    ? (t.style.backgroundImage = l)
                    : t.setAttribute(
                        "style",
                        (t.getAttribute("style") || "") +
                          "background-image: " +
                          l +
                          "; background-image: -webkit-image-set(" +
                          d +
                          "); background-image: image-set(" +
                          d +
                          ")",
                      ));
              }
              t.getAttribute("data-toggle-class") &&
                t.classList.toggle(t.getAttribute("data-toggle-class"));
            },
            loaded: function () {},
          };
        function n(e) {
          e.setAttribute("data-loaded", !0);
        }
        var i = function (e) {
            return "true" === e.getAttribute("data-loaded");
          },
          a = function (e) {
            var t =
              1 < arguments.length && void 0 !== arguments[1]
                ? arguments[1]
                : document;
            return e instanceof Element
              ? [e]
              : e instanceof NodeList
                ? e
                : t.querySelectorAll(e);
          };
        return function () {
          var e,
            r,
            o =
              0 < arguments.length && void 0 !== arguments[0]
                ? arguments[0]
                : ".lozad",
            s =
              1 < arguments.length && void 0 !== arguments[1]
                ? arguments[1]
                : {},
            d = Object.assign({}, t, s),
            l = d.root,
            c = d.rootMargin,
            p = d.threshold,
            u = d.load,
            f = d.loaded,
            m = void 0;
          "undefined" != typeof window &&
            window.IntersectionObserver &&
            (m = new IntersectionObserver(
              ((e = u),
              (r = f),
              function (t, a) {
                t.forEach(function (t) {
                  (0 < t.intersectionRatio || t.isIntersecting) &&
                    (a.unobserve(t.target),
                    i(t.target) || (e(t.target), n(t.target), r(t.target)));
                });
              }),
              { root: l, rootMargin: c, threshold: p },
            ));
          for (var g, h = a(o, l), b = 0; b < h.length; b++)
            (g = h[b]).getAttribute("data-placeholder-background") &&
              (g.style.background = g.getAttribute(
                "data-placeholder-background",
              ));
          return {
            observe: function () {
              for (var e = a(o, l), t = 0; t < e.length; t++)
                i(e[t]) || (m ? m.observe(e[t]) : (u(e[t]), n(e[t]), f(e[t])));
            },
            triggerLoad: function (e) {
              i(e) || (u(e), n(e), f(e));
            },
            observer: m,
          };
        };
      })();
    },
    62050: function (e, t, n) {
      "use strict";
      n.d(t, {
        n: function () {
          return i;
        },
      });
      var i = function (e) {
        return e <= 767 ? "mobile" : e < 1024 ? "tab" : "desktop";
      };
    },
    73579: function (e, t, n) {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.default = function (e, t) {
          var n = r.default,
            a = (null == t ? void 0 : t.suspense)
              ? {}
              : {
                  loading: function (e) {
                    (e.error, e.isLoading);
                    return (e.pastDelay, null);
                  },
                };
          e instanceof Promise
            ? (a.loader = function () {
                return e;
              })
            : "function" === typeof e
              ? (a.loader = e)
              : "object" === typeof e && (a = i({}, a, e));
          !1;
          (a = i({}, a, t)).suspense && (delete a.ssr, delete a.loading);
          a.loadableGenerated &&
            delete (a = i({}, a, a.loadableGenerated)).loadableGenerated;
          if ("boolean" === typeof a.ssr && !a.suspense) {
            if (!a.ssr) return (delete a.ssr, o(n, a));
            delete a.ssr;
          }
          return n(a);
        }),
        (t.noSSR = o));
      var i = n(6495).Z,
        a = n(92648).Z,
        r = (a(n(67294)), a(n(23668)));
      function o(e, t) {
        return (delete t.webpack, delete t.modules, e(t));
      }
      ("function" === typeof t.default ||
        ("object" === typeof t.default && null !== t.default)) &&
        "undefined" === typeof t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    3982: function (e, t, n) {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.LoadableContext = void 0));
      var i = (0, n(92648).Z)(n(67294)).default.createContext(null);
      t.LoadableContext = i;
    },
    23668: function (e, t, n) {
      "use strict";
      var i = n(33227),
        a = n(88361);
      function r(e, t) {
        var n =
          ("undefined" !== typeof Symbol && e[Symbol.iterator]) ||
          e["@@iterator"];
        if (!n) {
          if (
            Array.isArray(e) ||
            (n = (function (e, t) {
              if (!e) return;
              if ("string" === typeof e) return o(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              "Object" === n && e.constructor && (n = e.constructor.name);
              if ("Map" === n || "Set" === n) return Array.from(e);
              if (
                "Arguments" === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              )
                return o(e, t);
            })(e)) ||
            (t && e && "number" === typeof e.length)
          ) {
            n && (e = n);
            var i = 0,
              a = function () {};
            return {
              s: a,
              n: function () {
                return i >= e.length
                  ? { done: !0 }
                  : { done: !1, value: e[i++] };
              },
              e: function (e) {
                throw e;
              },
              f: a,
            };
          }
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        }
        var r,
          s = !0,
          d = !1;
        return {
          s: function () {
            n = n.call(e);
          },
          n: function () {
            var e = n.next();
            return ((s = e.done), e);
          },
          e: function (e) {
            ((d = !0), (r = e));
          },
          f: function () {
            try {
              s || null == n.return || n.return();
            } finally {
              if (d) throw r;
            }
          },
        };
      }
      function o(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, i = new Array(t); n < t; n++) i[n] = e[n];
        return i;
      }
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.default = void 0));
      var s = n(6495).Z,
        d = (0, n(92648).Z)(n(67294)),
        l = n(3982),
        c = n(67294).useSyncExternalStore,
        p = [],
        u = [],
        f = !1;
      function m(e) {
        var t = e(),
          n = { loading: !0, loaded: null, error: null };
        return (
          (n.promise = t
            .then(function (e) {
              return ((n.loading = !1), (n.loaded = e), e);
            })
            .catch(function (e) {
              throw ((n.loading = !1), (n.error = e), e);
            })),
          n
        );
      }
      var g = (function () {
        function e(t, n) {
          (i(this, e),
            (this._loadFn = t),
            (this._opts = n),
            (this._callbacks = new Set()),
            (this._delay = null),
            (this._timeout = null),
            this.retry());
        }
        return (
          a(e, [
            {
              key: "promise",
              value: function () {
                return this._res.promise;
              },
            },
            {
              key: "retry",
              value: function () {
                var e = this;
                (this._clearTimeouts(),
                  (this._res = this._loadFn(this._opts.loader)),
                  (this._state = { pastDelay: !1, timedOut: !1 }));
                var t = this._res,
                  n = this._opts;
                (t.loading &&
                  ("number" === typeof n.delay &&
                    (0 === n.delay
                      ? (this._state.pastDelay = !0)
                      : (this._delay = setTimeout(function () {
                          e._update({ pastDelay: !0 });
                        }, n.delay))),
                  "number" === typeof n.timeout &&
                    (this._timeout = setTimeout(function () {
                      e._update({ timedOut: !0 });
                    }, n.timeout))),
                  this._res.promise
                    .then(function () {
                      (e._update({}), e._clearTimeouts());
                    })
                    .catch(function (t) {
                      (e._update({}), e._clearTimeouts());
                    }),
                  this._update({}));
              },
            },
            {
              key: "_update",
              value: function (e) {
                ((this._state = s(
                  {},
                  this._state,
                  {
                    error: this._res.error,
                    loaded: this._res.loaded,
                    loading: this._res.loading,
                  },
                  e,
                )),
                  this._callbacks.forEach(function (e) {
                    return e();
                  }));
              },
            },
            {
              key: "_clearTimeouts",
              value: function () {
                (clearTimeout(this._delay), clearTimeout(this._timeout));
              },
            },
            {
              key: "getCurrentValue",
              value: function () {
                return this._state;
              },
            },
            {
              key: "subscribe",
              value: function (e) {
                var t = this;
                return (
                  this._callbacks.add(e),
                  function () {
                    t._callbacks.delete(e);
                  }
                );
              },
            },
          ]),
          e
        );
      })();
      function h(e) {
        return (function (e, t) {
          var n = Object.assign(
            {
              loader: null,
              loading: null,
              delay: 200,
              timeout: null,
              webpack: null,
              modules: null,
              suspense: !1,
            },
            t,
          );
          n.suspense && (n.lazy = d.default.lazy(n.loader));
          var i = null;
          function a() {
            if (!i) {
              var t = new g(e, n);
              i = {
                getCurrentValue: t.getCurrentValue.bind(t),
                subscribe: t.subscribe.bind(t),
                retry: t.retry.bind(t),
                promise: t.promise.bind(t),
              };
            }
            return i.promise();
          }
          if (!f) {
            var o = n.webpack ? n.webpack() : n.modules;
            o &&
              u.push(function (e) {
                var t,
                  n = r(o);
                try {
                  for (n.s(); !(t = n.n()).done;) {
                    var i = t.value;
                    if (-1 !== e.indexOf(i)) return a();
                  }
                } catch (s) {
                  n.e(s);
                } finally {
                  n.f();
                }
              });
          }
          function p() {
            a();
            var e = d.default.useContext(l.LoadableContext);
            e &&
              Array.isArray(n.modules) &&
              n.modules.forEach(function (t) {
                e(t);
              });
          }
          var m = n.suspense
            ? function (e, t) {
                return (
                  p(),
                  d.default.createElement(n.lazy, s({}, e, { ref: t }))
                );
              }
            : function (e, t) {
                p();
                var a = c(i.subscribe, i.getCurrentValue, i.getCurrentValue);
                return (
                  d.default.useImperativeHandle(
                    t,
                    function () {
                      return { retry: i.retry };
                    },
                    [],
                  ),
                  d.default.useMemo(
                    function () {
                      return a.loading || a.error
                        ? d.default.createElement(n.loading, {
                            isLoading: a.loading,
                            pastDelay: a.pastDelay,
                            timedOut: a.timedOut,
                            error: a.error,
                            retry: i.retry,
                          })
                        : a.loaded
                          ? d.default.createElement(
                              (t = a.loaded) && t.__esModule ? t.default : t,
                              e,
                            )
                          : null;
                      var t;
                    },
                    [e, a],
                  )
                );
              };
          return (
            (m.preload = function () {
              return a();
            }),
            (m.displayName = "LoadableComponent"),
            d.default.forwardRef(m)
          );
        })(m, e);
      }
      function b(e, t) {
        for (var n = []; e.length;) {
          var i = e.pop();
          n.push(i(t));
        }
        return Promise.all(n).then(function () {
          if (e.length) return b(e, t);
        });
      }
      ((h.preloadAll = function () {
        return new Promise(function (e, t) {
          b(p).then(e, t);
        });
      }),
        (h.preloadReady = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          return new Promise(function (t) {
            var n = function () {
              return ((f = !0), t());
            };
            b(u, e).then(n, n);
          });
        }),
        (window.__NEXT_PRELOADREADY = h.preloadReady));
      var x = h;
      t.default = x;
    },
    66949: function (e, t, n) {
      "use strict";
      (n.r(t),
        n.d(t, {
          default: function () {
            return F;
          },
        }));
      var i = n(9008),
        a = n.n(i),
        r = n(19521),
        o = n(67294),
        s = n(91575),
        d = n(5152),
        l = n.n(d),
        c = n(98261),
        p = n(62050),
        u = n(59499),
        f = n(4730),
        m = n(7059),
        g = n.n(m),
        h = n(85893),
        b = ["video", "poster", "loop", "autoPlay", "device"];
      function x(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var i = Object.getOwnPropertySymbols(e);
          (t &&
            (i = i.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, i));
        }
        return n;
      }
      function v(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? x(Object(n), !0).forEach(function (t) {
                (0, u.Z)(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : x(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      var w = r.default.div.withConfig({ componentId: "sc-15wpz45-0" })([
          "top:0;left:0;min-height:100vh;&.video[poster]{object-fit:cover;width:100%;}> img{height:100vh;width:100%;}video::-internal-media-controls-overlay-cast-button{display:none;}",
        ]),
        y = r.default.video.withConfig({ componentId: "sc-15wpz45-1" })(
          [
            "min-height:100vh;width:100%;background-image:",
            ";background-size:cover;background-repeat:no-repeat;background-position:center;height:100vh;object-fit:cover;",
          ],
          function (e) {
            return e.background;
          },
        ),
        k = function (e) {
          var t = e.video,
            n = e.poster,
            i = e.loop,
            a = void 0 === i || i,
            r = (e.autoPlay, e.device),
            d = (0, f.Z)(e, b),
            l = (0, o.useRef)(null),
            c = (0, o.useState)(!0),
            p = (c[0], c[1]);
          (0, o.useEffect)(function () {
            (g()().observe(),
              null !== l &&
                void 0 !== l &&
                l.current &&
                (l.current.onloadeddata = function () {
                  var e;
                  null === l ||
                    void 0 === l ||
                    null === (e = l.current) ||
                    void 0 === e ||
                    e
                      .play()
                      .then(function () {
                        p(!1);
                      })
                      .catch(function () {
                        p(!0);
                      });
                }));
          }, []);
          var u = function () {
            return "mobile" == r ? n.mobile : "tab" == r ? n.tab : n.desktop;
          };
          return (0, h.jsx)(w, {
            children: (0, h.jsx)(
              y,
              v(
                v({ className: "lozad" }, d),
                {},
                {
                  ref: l,
                  loop: a,
                  muted: !0,
                  autoPlay: !1,
                  playsInline: !0,
                  disablePictureInPicture: !0,
                  disableRemotePlayback: !0,
                  "data-poster": (0, s.Yf)(u()),
                  background: "url(".concat((0, s.Yf)(u()), ")"),
                  children: (0, h.jsx)("source", {
                    "data-src": (0, s.Yf)(
                      "mobile" == r ? t.mobile : "tab" == r ? t.tab : t.desktop,
                    ),
                    type: "video/mp4",
                  }),
                },
              ),
            ),
          });
        },
        j = n(10990),
        _ = n(56546),
        O = r.default.div.withConfig({ componentId: "sc-1a4odzn-0" })([
          "min-height:100vh;width:100%;",
        ]),
        I = r.default.div.withConfig({ componentId: "sc-1a4odzn-1" })([
          "position:absolute;width:100%;top:0;left:0;height:100vh;display:flex;flex-direction:column;align-items:center;z-index:3;color:white;",
        ]),
        Y = r.default.div.withConfig({ componentId: "sc-1a4odzn-2" })([
          "position:absolute;width:100%;top:0;left:0;height:100vh;display:flex;flex-direction:column;align-items:center;z-index:1;color:black;",
        ]),
        P = r.default.img.withConfig({ componentId: "sc-1a4odzn-3" })([
          "width:90px;height:auto;position:absolute;top:70px;left:50%;z-index:1;transform:translateX(-50%);@media (max-width:767px){width:52px;}",
        ]),
        A = r.default.div.withConfig({ componentId: "sc-1a4odzn-4" })([
          "width:100%;height:100vh;position:absolute;top:calc(50% + 100px);left:50%;transform:translate(-50%,-50%);display:flex;justify-content:center;align-items:center;",
        ]),
        C = r.default.div.withConfig({ componentId: "sc-1a4odzn-5" })([
          'font-family:"denton";font-size:136px;line-height:1;text-align:center;letter-spacing:-4px;line-height:106px;font-weight:800;opacity:0;max-width:1043px;width:100%;span{line-height:120px;}@media screen and (min-width:1025px) and (max-height:700px){font-size:80px;line-height:60px;max-width:800px;span{line-height:80px;}}@media screen and (max-width:375px){font-size:50px;line-height:42px;letter-spacing:-2px;max-width:270px;span{line-height:50px;}}@media screen and (min-width:376px) and (max-width:767px){font-size:64px;line-height:52px;letter-spacing:-2px;max-width:320px;span{line-height:60px;}}@media (min-width:768px) and (max-width:1024px){font-size:102px;line-height:90px;max-width:500px;}',
        ]),
        S = r.default.div.withConfig({ componentId: "sc-1a4odzn-6" })([
          "min-height:100vh;",
        ]),
        z = r.default.div.withConfig({ componentId: "sc-1a4odzn-7" })([
          "position:relative;min-height:100vh;width:100%;height:150vh;z-index:1;@media screen and (max-width:767px){}",
        ]),
        E = r.default.div.withConfig({ componentId: "sc-1a4odzn-8" })([
          "z-index:2;width:100%;height:100%;min-height:100vh;position:relative;-webkit-clip-path:inset(0%);clip-path:inset(0%);",
        ]),
        D = r.default.div.withConfig({ componentId: "sc-1a4odzn-9" })([
          "height:100vh;min-height:100vh;position:sticky;top:0;left:0;",
        ]),
        R = r.default.div.withConfig({ componentId: "sc-1a4odzn-10" })([
          "position:relative;overflow:hidden;width:100%;z-index:2;height:100vh;",
        ]),
        T = r.default.div.withConfig({ componentId: "sc-1a4odzn-11" })([
          "width:100%;height:1px;position:absolute;top:100vh;z-index:99;@media screen and (max-width:767px){bottom:-4%;position:absolute;top:101vh;}",
        ]),
        L = r.default.div.withConfig({ componentId: "sc-1a4odzn-12" })([
          "width:100%;height:100px;top:100vh;position:absolute;",
        ]),
        q =
          (r.default.div.withConfig({ componentId: "sc-1a4odzn-13" })([
            "width:100%;height:100px;",
          ]),
          function (e) {
            var t = e.device,
              n = (0, o.useRef)(null),
              i = (0, o.useRef)(null),
              a = (0, o.useRef)(null),
              r = (0, o.useRef)(null),
              d = (0, o.useRef)(null),
              l = (0, o.useRef)(null),
              c = (0, o.useRef)(null),
              p = (0, o.useRef)(null),
              u = (0, o.useRef)(null);
            return (
              (0, o.useEffect)(function () {
                var e = /^((?!chrome|android).)*safari/i.test(
                  navigator.userAgent,
                );
                (j.p8.registerPlugin(_.ScrollTrigger),
                  j.p8
                    .timeline()
                    .to(
                      [
                        null === d || void 0 === d ? void 0 : d.current,
                        null === l || void 0 === l ? void 0 : l.current,
                      ],
                      { opacity: 1, y: -100, duration: 0.2 },
                    ),
                  j.p8.to([null === a || void 0 === a ? void 0 : a.current], {
                    scrollTrigger: {
                      trigger: null === r || void 0 === r ? void 0 : r.current,
                      start: "top 100%",
                      end: "top 50%",
                      scrub: 0.7,
                    },
                    clipPath: "inset(50%)",
                    rotation: "desktop" != t || e ? 0 : -12,
                    transformOrigin: "center",
                  }),
                  j.p8.to([null === u || void 0 === u ? void 0 : u.current], {
                    scrollTrigger: {
                      trigger: null === r || void 0 === r ? void 0 : r.current,
                      start: "top 100%",
                      end: "top 50%",
                      scrub: 0.7,
                    },
                    rotation: "desktop" != t || e ? 0 : 12,
                    transformOrigin: "center",
                  }),
                  j.p8.to([null === c || void 0 === c ? void 0 : c.current], {
                    scrollTrigger: {
                      trigger: null === p || void 0 === p ? void 0 : p.current,
                      start: "top 50%",
                      end: "top 0%",
                      scrub: 0.7,
                    },
                    opacity: 0,
                  }));
              }, []),
              (0, h.jsx)(O, {
                children: (0, h.jsxs)(z, {
                  ref: i,
                  children: [
                    (0, h.jsx)(T, { ref: r }),
                    (0, h.jsxs)(D, {
                      children: [
                        (0, h.jsxs)(E, {
                          ref: a,
                          children: [
                            (0, h.jsx)(R, {
                              children: (0, h.jsx)(S, {
                                ref: n,
                                children: (0, h.jsx)(k, {
                                  device: t,
                                  video: {
                                    mobile:
                                      "/assets/videos/p2p-10/mobile/hero.mp4?q-95",
                                    desktop:
                                      "/assets/videos/p2p-10/desktop/hero.mp4",
                                    tab: "/assets/videos/p2p-10/tab/hero.mp4",
                                  },
                                  poster: {
                                    mobile:
                                      "/assets/images/p2p-10/thumbnail/mobile/hero.png",
                                    tab: "/assets/images/p2p-10/thumbnail/tab/hero.jpg",
                                    desktop:
                                      "/assets/images/p2p-10/thumbnail/desktop/hero.jpg",
                                  },
                                }),
                              }),
                            }),
                            (0, h.jsxs)(I, {
                              ref: u,
                              children: [
                                (0, h.jsx)(P, {
                                  src: (0, s.Yf)(
                                    "/assets/images/p2p-10/cred-logo.png",
                                  ),
                                  alt: "cred-pay-logo",
                                }),
                                (0, h.jsx)(A, {
                                  children: (0, h.jsx)(C, {
                                    ref: d,
                                    children:
                                      "payments, for the ones with taste.",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, h.jsxs)(Y, {
                          ref: c,
                          children: [
                            (0, h.jsx)(P, {
                              src: (0, s.Yf)(
                                "/assets/images/p2p-10/cred-logo-dark.png",
                              ),
                              alt: "cred-pay-logo",
                            }),
                            (0, h.jsx)(A, {
                              children: (0, h.jsx)(C, {
                                ref: l,
                                children: "payments, for the ones with taste.",
                              }),
                            }),
                          ],
                        }),
                        (0, h.jsx)(L, { ref: p }),
                      ],
                    }),
                  ],
                }),
              })
            );
          }),
        M = l()(
          function () {
            return n.e(972).then(n.bind(n, 60972));
          },
          {
            ssr: !1,
            loadableGenerated: {
              webpack: function () {
                return [60972];
              },
            },
          },
        ),
        N = l()(
          function () {
            return n.e(6452).then(n.bind(n, 46452));
          },
          {
            ssr: !1,
            loadableGenerated: {
              webpack: function () {
                return [46452];
              },
            },
          },
        ),
        U = l()(
          function () {
            return n.e(4274).then(n.bind(n, 94274));
          },
          {
            ssr: !1,
            loadableGenerated: {
              webpack: function () {
                return [94274];
              },
            },
          },
        ),
        G = l()(
          function () {
            return n.e(1774).then(n.bind(n, 71774));
          },
          {
            ssr: !1,
            loadableGenerated: {
              webpack: function () {
                return [71774];
              },
            },
          },
        ),
        Z = l()(
          function () {
            return n.e(702).then(n.bind(n, 50702));
          },
          {
            ssr: !1,
            loadableGenerated: {
              webpack: function () {
                return [50702];
              },
            },
          },
        ),
        J =
          (l()(
            function () {
              return n.e(1990).then(n.bind(n, 41990));
            },
            {
              ssr: !1,
              loadableGenerated: {
                webpack: function () {
                  return [41990];
                },
              },
            },
          ),
          r.default.div.withConfig({ componentId: "sc-i0pi30-0" })([
            "min-height:100vh;width:100%;",
          ])),
        V = (0, r.createGlobalStyle)([
          "body{margin:0;background-color:#fff;}html{font-size:16px;@media (min-width:1025px){font-size:14px;}@media (max-width:680px){font-size:12px;}}",
        ]),
        F =
          (r.default.div.withConfig({ componentId: "sc-i0pi30-1" })([
            "position:relative;",
          ]),
          function () {
            var e = (0, o.useState)(""),
              t = e[0],
              n = e[1];
            return (
              (0, o.useEffect)(function () {
                try {
                  var e;
                  (0, c.L9)("page_view", {
                    path: window.location.pathname,
                    source:
                      null !==
                        (e = new URLSearchParams(window.location.search).get(
                          "source",
                        )) && void 0 !== e
                        ? e
                        : "",
                  });
                } catch (r) {
                  console.error("Page view microsite failed for p2p gtm");
                }
                var t = navigator.userAgent,
                  i = t.match(/iPad/i) || t.match(/iPhone/i) || !1;
                n((0, p.n)(window.innerWidth));
                var a = i ? "unload" : "beforeunload";
                return (
                  (window.scrollUp = function () {
                    window.scrollTo(0, 0);
                  }),
                  window.addEventListener(a, window.scrollUp),
                  function () {
                    window.removeEventListener(a, window.scrollUp);
                  }
                );
              }, []),
              (0, h.jsxs)(h.Fragment, {
                children: [
                  (0, h.jsx)(V, {}),
                  (0, h.jsxs)(J, {
                    children: [
                      (0, h.jsxs)(a(), {
                        children: [
                          (0, h.jsx)("title", {
                            children: "switch to CRED UPI",
                          }),
                          (0, h.jsx)("meta", {
                            name: "description",
                            content:
                              "send money to any number or UPI ID. earn cashback.",
                          }),
                          (0, h.jsx)(
                            "meta",
                            {
                              property: "og:title",
                              content: "send money to anyone.",
                            },
                            "og:title",
                          ),
                          (0, h.jsx)(
                            "meta",
                            {
                              property: "og:description",
                              content:
                                "the UPI experience, redesigned for payments that matter.",
                            },
                            "og:description",
                          ),
                          (0, h.jsx)("meta", {
                            name: "twitter:card",
                            content: "summary_large_image",
                          }),
                          (0, h.jsx)("meta", {
                            name: "twitter:site",
                            content: "@CRED_club",
                          }),
                          (0, h.jsx)(
                            "meta",
                            {
                              name: "twitter:title",
                              content: "send money to anyone",
                            },
                            "twitter:title",
                          ),
                          (0, h.jsx)("meta", {
                            name: "viewport",
                            content:
                              "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
                          }),
                          (0, h.jsx)(
                            "meta",
                            {
                              name: "twitter:description",
                              content:
                                "the UPI experience, redesigned for payments that matter.",
                            },
                            "twitter:description",
                          ),
                          (0, h.jsx)(
                            "meta",
                            {
                              property: "og:image",
                              content: (0, s.Yf)(
                                "/assets/images/p2p-10/og-image-final.jpg",
                              ),
                            },
                            "og:image",
                          ),
                          (0, h.jsx)(
                            "meta",
                            {
                              name: "twitter:image",
                              content: (0, s.Yf)(
                                "/assets/images/p2p-10/og-image-final.jpg",
                              ),
                            },
                            "twitter:image",
                          ),
                          (0, h.jsx)("meta", {
                            name: "viewport",
                            content:
                              "width=device-width, initial-scale=1.0, viewport-fit=cover",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)("/assets/icons/logo.png"),
                            media: "screen and (min-width: 200px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo-dark.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/mobile/hero.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/bg-lines-mobile.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/mobile/phone.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/mobile/phoneSeq/1000.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/mobile/coin.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/mobile/coinSeq/1000.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/mobile/ray.png",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)("/assets/images/p2p-10/phone.png"),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/upi-black.svg",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/win-win-logo.svg",
                            ),
                            media: "screen and (max-width: 767px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo-dark.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/tab/hero.jpg",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/bg-lines-desktop.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/tab/phone.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/tab/phoneSeq/1000.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/tab/coin.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/tab/coinSeq/1000.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/tab/ray.png",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)("/assets/images/p2p-10/phone.png"),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/upi-black.svg",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/win-win-logo.svg",
                            ),
                            media:
                              "screen and (min-width: 768px) and (max-width: 1024px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/cred-logo-dark.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/desktop/hero.jpg",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/bg-lines-desktop.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/desktop/phone.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/desktop/phoneSeq/1000.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/fallbackImage/desktop/coin.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/pngSeq/desktop/coinSeq/1000.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/thumbnail/desktop/ray.png",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)("/assets/images/p2p-10/phone.png"),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/upi-black.svg",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                          (0, h.jsx)("link", {
                            rel: "preload",
                            href: (0, s.Yf)(
                              "/assets/images/p2p-10/win-win-logo.svg",
                            ),
                            media: "screen and (min-width: 1025px)",
                            as: "image",
                          }),
                        ],
                      }),
                      "" !== t
                        ? (0, h.jsxs)(h.Fragment, {
                            children: [
                              (0, h.jsx)(q, { device: t }),
                              (0, h.jsx)(G, { device: t }),
                              (0, h.jsx)(M, { device: t }),
                              (0, h.jsx)(U, { device: t }),
                              (0, h.jsx)(N, { device: t }),
                              (0, h.jsx)(Z, {}),
                            ],
                          })
                        : null,
                    ],
                  }),
                ],
              })
            );
          });
    },
    98261: function (e, t, n) {
      "use strict";
      n.d(t, {
        DU: function () {
          return x;
        },
        kO: function () {
          return b;
        },
        I: function () {
          return v;
        },
        L9: function () {
          return m;
        },
        Z0: function () {
          return h;
        },
      });
      var i = n(59499),
        a = n(50029),
        r = n(87794),
        o = n.n(r),
        s = n(8891),
        d = n.n(s),
        l = "7f21b0f2fb608279feacb54986fd1354",
        c = n(8102);
      function p(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var i = Object.getOwnPropertySymbols(e);
          (t &&
            (i = i.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, i));
        }
        return n;
      }
      function u(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? p(Object(n), !0).forEach(function (t) {
                (0, i.Z)(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : p(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      (d().init(l), d().init("7ded3e25fcffe328da9bb4fc96ab2d5c", {}, "app"));
      var f = (function () {
          var e = (0, a.Z)(
            o().mark(function e(t, n) {
              var i, a, r, s;
              return o().wrap(
                function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (
                          ((a = "analytics/v1/mp-events/track/"),
                          (r = "2298040"),
                          (i = "https://api-web.dpspl.co.in") && a && r)
                        ) {
                          e.next = 6;
                          break;
                        }
                        return (
                          console.warn("Mixpanel proxy config missing"),
                          e.abrupt("return")
                        );
                      case 6:
                        return (
                          (s = [
                            {
                              event: t,
                              properties: u(
                                u({}, n),
                                {},
                                {
                                  token: l,
                                  project_id: r,
                                  time: Date.now(),
                                  timestamp: Date.now(),
                                  url: window.location.href,
                                  user_agent:
                                    "undefined" !== typeof navigator
                                      ? navigator.userAgent
                                      : "",
                                  mp_lib: "web",
                                  $insert_id: crypto.randomUUID
                                    ? crypto.randomUUID()
                                    : ""
                                        .concat(Date.now(), "-")
                                        .concat(
                                          Math.random()
                                            .toString(36)
                                            .substr(2, 9),
                                        ),
                                },
                              ),
                            },
                          ]),
                          (e.prev = 7),
                          (e.next = 10),
                          fetch("".concat(i, "/").concat(a), {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json",
                              "x-mp-id": r,
                            },
                            body: JSON.stringify(s),
                          })
                        );
                      case 10:
                        e.next = 15;
                        break;
                      case 12:
                        ((e.prev = 12),
                          (e.t0 = e.catch(7)),
                          console.error(
                            "Mixpanel proxy tracking error:",
                            e.t0,
                          ));
                      case 15:
                      case "end":
                        return e.stop();
                    }
                },
                e,
                null,
                [[7, 12]],
              );
            }),
          );
          return function (t, n) {
            return e.apply(this, arguments);
          };
        })(),
        m = function (e, t, n) {
          var i = {};
          if (
            (t &&
              ((i = u({}, t)),
              (t.landing_source = (0, c.vB)() ? "app" : "web"),
              sessionStorage.getItem("user_id") &&
                (t.user_id = sessionStorage.getItem("user_id"))),
            (i.landing_source = (0, c.vB)() ? "app" : "web"),
            sessionStorage.getItem("user_id") &&
              (i.user_id = sessionStorage.getItem("user_id")),
            n || (0, c.vB)())
          )
            if (window.mobileClient)
              (window.mobileClient.trackEvent &&
                window.mobileClient.trackEvent(e, t || {}),
                window.mobileClient.trackEventJson &&
                  window.mobileClient.trackEventJson(
                    e,
                    t ? JSON.stringify(t) : JSON.stringify({}),
                  ));
            else {
              var a = d().app;
              null === a || void 0 === a || a.track(e, i);
            }
          else (d().track(e, i), f(e, i));
        },
        g = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = "",
            n = "";
          try {
            ((t = e
              ? window.document.referrer
              : window.document.referrer.split("?")[0]),
              (n = e ? window.location.href : window.location.pathname));
          } catch (i) {
            ((t = window.location.pathname), (n = window.location.pathname));
          }
          return { $referrer: t, $current_url: n };
        },
        h = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          m("page_view", u(u({ path: window.location.pathname }, g(t)), e));
        },
        b = function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : {},
            n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          m(
            "button_click",
            u(u({ event_name: e, path: window.location.pathname }, g(n)), t),
          );
        },
        x = {
          init: function (e) {
            var t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : {},
              n =
                arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            m("api_call_init", u(u({ endpoint: e }, t), g(n)));
          },
          error: function (e) {
            var t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : {},
              n =
                arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            m("api_call_error", u(u({ endpoint: e }, t), g(n)));
          },
          success: function (e) {
            var t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : {},
              n =
                arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            m("api_call_success", u(u({ endpoint: e }, t), g(n)));
          },
        },
        v = function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : {},
            n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          m(e, u(u({}, t), g(n)));
        };
    },
    86049: function (e, t, n) {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/pay-via-upi",
        function () {
          return n(66949);
        },
      ]);
    },
    5152: function (e, t, n) {
      e.exports = n(73579);
    },
  },
  function (e) {
    e.O(0, [806, 8802, 990, 6546, 9774, 2888, 179], function () {
      return ((t = 86049), e((e.s = t)));
      var t;
    });
    var t = e.O();
    _N_E = t;
  },
]);
