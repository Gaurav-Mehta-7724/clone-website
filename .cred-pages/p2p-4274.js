"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4274],
  {
    94274: function (t, e, i) {
      i.r(e);
      var n = i(16835),
        h = i(67294),
        a = i(10990),
        d = i(91575),
        o = i(19521),
        r = i(29257),
        s = i(85893),
        c = o.default.div.withConfig({ componentId: "sc-16phrnt-0" })([
          "position:relative;height:330vh;margin-top:-80vh;z-index:0;@media screen and (max-width:767px){margin-top:-60vh;}",
        ]),
        l = o.default.div.withConfig({ componentId: "sc-16phrnt-1" })([""]),
        p = o.default.div.withConfig({ componentId: "sc-16phrnt-2" })([
          "height:100vh;position:sticky;top:0;left:0;",
        ]),
        u = o.default.div.withConfig({ componentId: "sc-16phrnt-3" })([
          "width:100vw;text-align:center;position:absolute;overflow-x:hidden;> img{width:100%;height:auto;@media screen and (max-width:767px){width:100%;height:auto;}@media screen and (max-width:430px) and (max-height:668px){max-width:100vw;height:100vh;width:auto;}@media screen and (min-width:1025px) and (max-height:800px){width:auto;height:100vh;}}",
        ]),
        g = o.default.div.withConfig({ componentId: "sc-16phrnt-4" })([
          "width:100vw;text-align:center;position:absolute;overflow-x:hidden;> img{width:100%;height:auto;@media screen and (max-width:767px){width:100%;height:auto;}@media screen and (max-width:430px) and (max-height:668px){max-width:100vw;height:100vh;width:auto;}@media screen and (min-width:1025px) and (max-height:800px){width:auto;height:100%;}}",
        ]),
        f = o.default.div.withConfig({ componentId: "sc-16phrnt-5" })([
          "width:100%;height:100%;display:flex;justify-content:center;align-items:center;pointer-events:none;position:absolute;bottom:0;right:0;",
        ]),
        w = o.default.canvas.withConfig({ componentId: "sc-16phrnt-6" })([
          "z-index:0;width:100%;height:auto;@media screen and (max-width:767px){width:100%;height:auto;}@media screen and (min-width:1025px) and (max-height:800px){width:auto;height:100vh;}@media screen and (max-width:430px) and (max-height:668px){max-width:100vw;height:100vh;width:auto;}",
        ]),
        m = o.default.div.withConfig({ componentId: "sc-16phrnt-7" })([
          "position:absolute;top:-100vh;",
        ]);
      e.default = function (t) {
        var e = t.device,
          i = (0, h.useRef)(null),
          o = (0, h.useRef)(null),
          x = (0, h.useRef)(null),
          v = (0, h.useRef)(null),
          b = (0, h.useState)(!0),
          I = b[0],
          S = b[1],
          k = (0, h.useState)(!0),
          j = k[0],
          C = k[1],
          q = (0, h.useState)({ width: "100%", height: "100%", left: "0" }),
          R = q[0],
          y = q[1],
          E = (0, r.R)(v, 0.1, !0),
          W = (0, n.Z)(E, 1)[0];
        (0, h.useEffect)(
          function () {
            (Y(), W && Z());
          },
          [W],
        );
        var Y = function () {
            var t = new Image(),
              i = (0, d.Yf)(
                "/assets/images/p2p-10/fallbackImage/".concat(e, "/coin.png"),
              );
            ((t.src = i),
              (t.onload = function () {
                var i = window.innerWidth / t.width,
                  n = window.innerHeight / t.height;
                "desktop" === e || "tab" === e
                  ? window.innerWidth > 1240
                    ? y({
                        width: t.width + "px",
                        height: t.height + "px",
                        left: window.innerWidth / 2 - t.width / 2 + "px",
                      })
                    : y({
                        width: t.width * n + "px",
                        height: t.height * n + "px",
                        left: window.innerWidth / 2 - (t.width * n) / 2 + "px",
                      })
                  : y({
                      width: t.width * i + "px",
                      height: t.height * i + "px",
                      left: "0",
                    });
              }));
          },
          Z = function () {
            var t = i.current;
            if (!t) return null;
            for (
              var n,
                h = t.getContext("2d"),
                r =
                  "mobile" == e
                    ? "/assets/images/p2p-10/pngSeq/mobile/coinSeq/"
                    : "tab" == e
                      ? "/assets/images/p2p-10/pngSeq/tab/coinSeq/"
                      : "/assets/images/p2p-10/pngSeq/desktop/coinSeq/",
                s = 186,
                c = [],
                l = { frame: 0 },
                p = 1,
                u = !1,
                g = 0;
              g < s;
              g++
            ) {
              var f = new Image();
              ((f.src =
                ((n = g),
                ""
                  .concat((0, d.Yf)(r))
                  .concat((n + 1001).toString().padStart(4, "0"), ".png"))),
                (f.onload = function () {
                  (p += 1) === s && (C(!0), S(!1), (u = !1));
                }),
                (f.onerror = function () {
                  (S(!0), (u = !0));
                }),
                c.push(f));
            }
            var w = function () {
              var e = l.frame;
              ((t.width = c[e].width),
                (t.height = c[e].height),
                null === h ||
                  void 0 === h ||
                  h.clearRect(0, 0, t.width, t.height),
                p == s
                  ? (j && C(!1),
                    I && S(!1),
                    c[e].complete &&
                      !u &&
                      (null === h ||
                        void 0 === h ||
                        h.drawImage(c[e], 0, 0, c[e].width, c[e].height)))
                  : S(!0));
            };
            (a.p8
              .timeline()
              .to(l, {
                frame: 185,
                snap: "frame",
                ease: "none",
                scrollTrigger: {
                  scrub: 0.7,
                  trigger: null === o || void 0 === o ? void 0 : o.current,
                  start: "top 100%",
                  end: "top -100%",
                  markers: !1,
                },
                onUpdate: w,
              }),
              (c[0].onload = w));
          };
        return e
          ? (0, s.jsxs)(c, {
              ref: x,
              children: [
                (0, s.jsx)(m, { ref: v }),
                (0, s.jsx)(p, {
                  children: (0, s.jsxs)(f, {
                    children: [
                      !I && j
                        ? (0, s.jsx)(g, {
                            fallbackStyle: R,
                            children: (0, s.jsx)("img", {
                              src: (0, d.Yf)(
                                "/assets/images/p2p-10/pngSeq/".concat(
                                  e,
                                  "/coinSeq/1001.png",
                                ),
                              ),
                              alt: "coin fallback image",
                            }),
                          })
                        : null,
                      (0, s.jsx)(w, { ref: i }),
                    ],
                  }),
                }),
                (0, s.jsx)(l, { ref: o }),
                I
                  ? (0, s.jsx)(p, {
                      children: (0, s.jsx)(u, {
                        fallbackStyle: R,
                        children: (0, s.jsx)("img", {
                          src: (0, d.Yf)(
                            "/assets/images/p2p-10/fallbackImage/".concat(
                              e,
                              "/coin.png",
                            ),
                          ),
                          alt: "coin fallback image",
                        }),
                      }),
                    })
                  : null,
              ],
            })
          : null;
      };
    },
    29257: function (t, e, i) {
      i.d(e, {
        R: function () {
          return a;
        },
      });
      var n = i(16835),
        h = i(67294),
        a = function (t) {
          var e =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 1,
            i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            a = h.useState(!1),
            d = (0, n.Z)(a, 2),
            o = d[0],
            r = d[1],
            s = h.useState(null),
            c = (0, n.Z)(s, 2),
            l = c[0],
            p = c[1],
            u =
              "undefined" !== typeof IntersectionObserver
                ? new IntersectionObserver(
                    function (t) {
                      var e = (0, n.Z)(t, 1)[0];
                      (r(e.isIntersecting),
                        e.isIntersecting && i && g(e.target));
                    },
                    { root: l, threshold: e },
                  )
                : null;
          h.useEffect(
            function () {
              if (u && t.current)
                return (
                  u.observe(t.current),
                  function () {
                    u.disconnect();
                  }
                );
            },
            [l, t.current],
          );
          var g = function (t) {
            null === u || void 0 === u || u.unobserve(t);
          };
          return [o, p];
        };
    },
  },
]);
