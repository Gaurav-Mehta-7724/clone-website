"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6452],
  {
    12394: function (e, t, i) {
      var n = i(59499),
        a = i(4730),
        o = i(11163),
        r = (i(67294), i(19521)),
        d = i(98261),
        p = i(85893),
        s = [
          "text",
          "arrow",
          "arrowColor",
          "textColor",
          "link",
          "linkTarget",
          "event",
          "textStyles",
        ];
      function l(e, t) {
        var i = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          (t &&
            (n = n.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            i.push.apply(i, n));
        }
        return i;
      }
      function c(e) {
        for (var t = 1; t < arguments.length; t++) {
          var i = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? l(Object(i), !0).forEach(function (t) {
                (0, n.Z)(e, t, i[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
              : l(Object(i)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(i, t),
                  );
                });
        }
        return e;
      }
      var x = r.default.div.withConfig({ componentId: "sc-v83a7g-0" })([
          "position:relative;display:flex;box-align:center;align-items:center;box-pack:center;justify-content:center;margin-top:100px;text-align:center;color:#0d0d0d;background-color:#ffffff;padding:22px 45px;width:fit-content;border:1px solid #0d0d0d;text-decoration:none;outline:none;cursor:pointer;@media screen and (max-width:900px){padding:15px 30px;float:none;margin-top:53px;}@media only screen and (min-width:901px) and (max-width:1279px){height:47px;width:230px;padding:12px 15px;}",
        ]),
        g = r.default.div.withConfig({ componentId: "sc-v83a7g-1" })(
          [
            'font-family:"gilroy-semibold";font-size:24px;line-height:28px;text-align:center;letter-spacing:3px;color:',
            ";@media screen and (max-width:900px){font-size:13px;line-height:16px;}@media only screen and (min-width:901px) and (max-width:1279px){font-size:16px;line-height:24px;}",
          ],
          function (e) {
            return e.textColor;
          },
        ),
        f = r.default.svg.withConfig({ componentId: "sc-v83a7g-2" })([
          "margin-left:18px;@media screen and (max-width:1279px){width:20px;height:8px;margin-left:10px;}",
        ]);
      t.Z = function (e) {
        var t = e.text,
          i = e.arrow,
          n = void 0 !== i && i,
          r = e.arrowColor,
          l = void 0 === r ? "#000" : r,
          h = e.textColor,
          m = void 0 === h ? "#000" : h,
          u = e.link,
          b = e.linkTarget,
          w = void 0 === b ? "_self" : b,
          y = e.event,
          v = void 0 === y ? "" : y,
          j = e.textStyles,
          k = void 0 === j ? {} : j,
          C = (0, a.Z)(e, s);
        (0, o.useRouter)().push;
        return (0, p.jsxs)(
          x,
          c(
            c(
              {
                onClick: function (e) {
                  (e.stopPropagation(), e.preventDefault(), (0, d.L9)(v));
                  var t = navigator.userAgent,
                    i =
                      t.match(/iPad/i) || t.match(/iPhone/i) || !1
                        ? "unload"
                        : "beforeunload";
                  (window.removeEventListener(i, window.scrollUp),
                    window.open(u || "/", w, "noopener,noreferrer"));
                },
              },
              C,
            ),
            {},
            {
              children: [
                (0, p.jsx)(g, { textColor: m, style: k, children: t }),
                n
                  ? (0, p.jsx)(f, {
                      width: "32",
                      height: "12",
                      viewBox: "0 0 32 12",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      children: (0, p.jsx)("path", {
                        d: "M2 4.87494H0.875L0.875 7.12494H2L2 4.87494ZM2 7.12494L30.5 7.12494V4.87494L2 4.87494L2 7.12494ZM25.0685 4.7589e-08C25.0685 3.89997 28.1374 7.125 32 7.125L32 4.875C29.449 4.875 27.3185 2.72744 27.3185 -4.7589e-08L25.0685 4.7589e-08ZM32 4.875C28.1374 4.875 25.0684 8.09999 25.0684 12H27.3184C27.3184 9.27259 29.4489 7.125 32 7.125V4.875Z",
                        fill: l,
                      }),
                    })
                  : null,
              ],
            },
          ),
        );
      };
    },
    46452: function (e, t, i) {
      (i.r(t),
        i.d(t, {
          default: function () {
            return B;
          },
        }));
      var n = i(91575),
        a = i(67294),
        o = i(19521),
        r = i(12394),
        d = i(59499),
        p = i(16835),
        s = i(4730),
        l = i(7059),
        c = i.n(l),
        x = i(29257),
        g = i(85893),
        f = ["video", "poster", "loop", "autoPlay", "device"];
      function h(e, t) {
        var i = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          (t &&
            (n = n.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            i.push.apply(i, n));
        }
        return i;
      }
      function m(e) {
        for (var t = 1; t < arguments.length; t++) {
          var i = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? h(Object(i), !0).forEach(function (t) {
                (0, d.Z)(e, t, i[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i))
              : h(Object(i)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(i, t),
                  );
                });
        }
        return e;
      }
      var u = o.default.div.withConfig({ componentId: "sc-16li1ow-0" })([
          "position:relative;width:100%;height:100%;&.video[poster]{object-fit:cover;height:100%;width:100%;}> img{position:absolute;top:0;left:0;height:100%;width:100%;}video::-internal-media-controls-overlay-cast-button{display:none;}",
        ]),
        b = o.default.video.withConfig({ componentId: "sc-16li1ow-1" })(
          [
            "width:100%;height:100%;object-fit:cover;background-image:",
            ";background-size:cover;background-repeat:no-repeat;background-position:center;",
          ],
          function (e) {
            return e.background;
          },
        ),
        w = o.default.div.withConfig({ componentId: "sc-16li1ow-2" })([
          "margin-top:-150vh;position:absolute;",
        ]),
        y = function (e) {
          var t = e.video,
            i = e.poster,
            o = (e.loop, e.autoPlay, e.device),
            r = (0, s.Z)(e, f),
            d = (0, a.useRef)(null),
            l = (0, a.useRef)(null),
            h = (0, x.R)(l, 0.1, !0),
            y = (0, p.Z)(h, 1)[0],
            v = (0, a.useState)(!0),
            j = v[0],
            k = v[1];
          ((0, a.useEffect)(
            function () {
              if (y) {
                var e = c()();
                (e.observe(),
                  d.current &&
                    e.triggerLoad(
                      null === d || void 0 === d ? void 0 : d.current,
                    ));
              }
            },
            [y],
          ),
            (0, a.useEffect)(function () {
              d.current &&
                (d.current.onloadeddata = function () {
                  var e;
                  null === (e = d.current) ||
                    void 0 === e ||
                    e
                      .play()
                      .then(function () {
                        k(!1);
                      })
                      .catch(function () {
                        k(!0);
                      });
                });
            }, []));
          var C = function () {
            return "mobile" == o ? i.mobile : "tab" == o ? i.tab : i.desktop;
          };
          return (0, g.jsxs)(u, {
            children: [
              (0, g.jsx)(w, { ref: l }),
              j
                ? (0, g.jsx)("img", {
                    src: (0, n.Yf)(C()),
                    alt: "fallback image",
                  })
                : null,
              (0, g.jsx)(
                b,
                m(
                  m({ className: "lozad" }, r),
                  {},
                  {
                    ref: d,
                    muted: !0,
                    loop: !0,
                    playsInline: !0,
                    disablePictureInPicture: !0,
                    disableRemotePlayback: !0,
                    "data-poster": (0, n.Yf)(C()),
                    background: "url(".concat((0, n.Yf)(C()), ")"),
                    children: (0, g.jsx)("source", {
                      "data-src": (0, n.Yf)(
                        "mobile" == o
                          ? t.mobile
                          : "tab" == o
                            ? t.tab
                            : t.desktop,
                      ),
                      type: "video/mp4",
                    }),
                  },
                ),
              ),
            ],
          });
        },
        v = o.default.div.withConfig({ componentId: "sc-yoipb3-0" })([
          "margin-top:100px;padding:185px;z-index:1;@media screen and (max-width:767px){padding:30px;}@media only screen and (min-width:768px) and (max-width:1279px){padding:40px;}@media only screen and (min-width:1280px) and (max-width:1430px){padding:120px;}position:relative;",
        ]),
        j = o.default.div.withConfig({ componentId: "sc-yoipb3-1" })([
          "display:flex;@media screen and (max-width:767px){flex-direction:column;}video{width:100%;height:100%;}img{width:100%;}",
        ]),
        k = o.default.div.withConfig({ componentId: "sc-yoipb3-2" })([
          "display:flex;flex-direction:column;justify-content:space-between;.right-1{@media screen and (max-width:767px){margin:0 0 16px 0;}}.right-2{margin:28px 0;@media screen and (max-width:767px){margin:0 0 16px 0;}}.right-3{position:relative;min-height:80vh;height:100%;}.left-1{flex:1;background:#f3f3f3;display:flex;align-items:center;justify-content:center;margin:0 32px 36px 0;@media screen and (max-width:767px){margin:0 0 16px 0;}}.left-2{flex:1;background:#f3f3f3;display:flex;align-items:center;justify-content:center;margin:0 32px 0 0;@media screen and (max-width:767px){margin:0 0 16px 0;}}",
        ]),
        C = o.default.div.withConfig({ componentId: "sc-yoipb3-3" })([
          "padding:170px 25px 100px 25px;background:#f3f3f3;@media screen and (max-width:767px){padding:50px 30px 55px 30px;}@media only screen and (min-width:768px) and (max-width:1279px){padding:75px 20px 95px 20px;}",
        ]),
        O = o.default.div.withConfig({ componentId: "sc-yoipb3-4" })([
          'font-family:"gilroy-bold";font-size:22px;line-height:32px;padding-top:50px;max-width:385px;text-align:center;letter-spacing:5px;text-transform:uppercase;margin:auto;background:radial-gradient(376.92% 376.92% at 50% 0%,#000000 0%,rgba(0,0,0,0) 100%);background-clip:text;text-fill-color:transparent;-webkit-background-clip:text;-webkit-text-fill-color:transparent;@media screen and (max-width:1279px){font-size:14px;line-height:20px;letter-spacing:2.5px;padding-top:25px;}',
        ]),
        I = o.default.div.withConfig({ componentId: "sc-yoipb3-5" })([
          'font-family:"gilroy-semibold";font-size:22px;font-style:normal;line-height:36px;padding-top:40px;max-width:438px;margin:auto;leading-trim:both;text-edge:cap;text-align:center;letter-spacing:0.2px;color:rgba(0,0,0,0.8);@media screen and (max-width:1279px){font-size:14px;line-height:20px;letter-spacing:0.1px;max-width:274px;padding-top:18px;}',
        ]),
        P = o.default.div.withConfig({ componentId: "sc-yoipb3-6" })([
          "padding-top:86px;background:#f3f3f3;@media screen and (max-width:767px){padding-top:37px;}@media only screen and (min-width:768px) and (max-width:1279px){padding-top:44px;}> img{max-width:780px;}",
        ]),
        z = (0, o.default)(O).withConfig({ componentId: "sc-yoipb3-7" })([
          "padding:0;",
        ]),
        E = o.default.div.withConfig({ componentId: "sc-yoipb3-8" })([
          'font-family:"denton";font-style:normal;font-weight:800;font-size:104px;line-height:85px;leading-trim:both;text-edge:cap;text-align:center;letter-spacing:-2px;padding-top:10px;background:radial-gradient(404.98% 404.98% at 22.7% 19.24%,#000000 0%,rgba(0,0,0,0) 100%);-webkit-background-clip:text;background-clip:text;text-fill-color:transparent;margin-bottom:30px;@media screen and (max-width:767px){font-size:54px;line-height:42px;letter-spacing:-0.9px;}@media only screen and (min-width:768px) and (max-width:1024px){font-size:70px;line-height:60px;letter-spacing:-0.9px;}@media only screen and (min-width:1025px) and (max-width:1279px){font-size:95px;line-height:85px;letter-spacing:-1.2px;}',
        ]),
        D = o.default.div.withConfig({ componentId: "sc-yoipb3-9" })([
          "display:block;@media screen and (max-width:767px){display:none;}",
        ]),
        R = o.default.div.withConfig({ componentId: "sc-yoipb3-10" })([
          "display:none;@media screen and (max-width:767px){display:block;}",
        ]),
        Y = o.default.div.withConfig({ componentId: "sc-yoipb3-11" })([
          "padding:107px 105px 105px 120px;background:#f3f3f3;@media screen and (max-width:767px){padding:65px;}",
        ]),
        Z = o.default.div.withConfig({ componentId: "sc-yoipb3-12" })([
          'margin-bottom:20px;font-family:"gilroy-bold";font-size:22px;line-height:32px;text-align:center;letter-spacing:5px;text-transform:uppercase;background:radial-gradient(376.92% 376.92% at 50% 0%,#000000 0%,rgba(0,0,0,0) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-fill-color:transparent;@media screen and (max-width:767px){font-size:14px;line-height:18px;}',
        ]),
        L = o.default.div.withConfig({ componentId: "sc-yoipb3-13" })([
          "padding:85px 55px;background:#f3f3f3;overflow:hidden;> img{width:calc(100% + 55px);max-width:555px;max-height:106px;margin-bottom:55px;}@media screen and (max-width:767px){padding:52px 25px;> img{width:calc(100% + 25px);}}@media only screen and (min-width:768px) and (max-width:1279px){padding:40px 42px;> img{width:calc(100% + 42px);}}",
        ]),
        N = o.default.div.withConfig({ componentId: "sc-yoipb3-14" })([
          'font-family:"denton";font-style:normal;font-weight:800;font-size:104px;line-height:85px;leading-trim:both;text-edge:cap;letter-spacing:-2px;padding-top:10px;background:radial-gradient(404.98% 404.98% at 22.7% 19.24%,#000000 0%,rgba(0,0,0,0) 100%);-webkit-background-clip:text;background-clip:text;text-fill-color:transparent;margin-bottom:55px;@media screen and (max-width:767px){font-size:54px;line-height:42px;letter-spacing:-0.9px;}@media only screen and (min-width:768px) and (max-width:1024px){font-size:70px;line-height:60px;letter-spacing:-0.9px;}@media only screen and (min-width:1025px) and (max-width:1279px){font-size:95px;line-height:85px;letter-spacing:-1.2px;}',
        ]),
        S = (0, o.default)(I).withConfig({ componentId: "sc-yoipb3-15" })([
          "text-align:left;margin:0;@media screen and (max-width:767px){padding-top:30px;}",
        ]),
        _ = o.default.div.withConfig({ componentId: "sc-yoipb3-16" })([
          "position:absolute;top:12%;left:10%;",
        ]),
        T = o.default.div.withConfig({ componentId: "sc-yoipb3-17" })([
          'font-family:"denton";font-style:normal;font-weight:800;font-size:116px;line-height:94px;letter-spacing:-2px;color:#ffffff;@media only screen and (min-width:1280px) and (max-width:1500px){font-size:80px;line-height:80px;letter-spacing:-2px;}@media screen and (max-width:1279px){font-size:68px;line-height:60px;letter-spacing:-1.8px;}@media only screen and (min-width:768px) and (max-width:1279px){font-size:80px;line-height:67px;letter-spacing:-1.8px;}',
        ]),
        M = o.default.span.withConfig({ componentId: "sc-yoipb3-18" })([
          'font-family:"gilroy-semibold";font-style:normal;',
        ]),
        A = (0, o.default)(O).withConfig({ componentId: "sc-yoipb3-19" })([
          "background:radial-gradient(376.92% 376.92% at 50% 0%,#ffffff 0%,rgba(255,255,255,0) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-fill-color:transparent;text-align:left;",
        ]),
        B = function (e) {
          var t = e.device;
          return (0, g.jsx)(v, {
            children: (0, g.jsxs)(j, {
              children: [
                (0, g.jsxs)(k, {
                  children: [
                    (0, g.jsx)("div", {
                      className: "left-1",
                      children: (0, g.jsxs)(C, {
                        children: [
                          (0, g.jsx)("img", {
                            src: (0, n.Yf)(
                              "/assets/images/p2p-10/win-win-logo.svg",
                            ),
                            alt: "win logo image",
                          }),
                          (0, g.jsxs)(O, {
                            children: [
                              "INVITE FRIENDS.",
                              (0, g.jsx)("br", {}),
                              " MULTIPLY YOUR REWARD.",
                            ],
                          }),
                          (0, g.jsx)(I, {
                            children:
                              "send money to eligible contacts & unlock additional rewards for the both of you.\xa0",
                          }),
                        ],
                      }),
                    }),
                    (0, g.jsx)(R, {
                      className: "right-1",
                      children: (0, g.jsxs)(Y, {
                        children: [
                          (0, g.jsx)(Z, { children: "POWERED BY" }),
                          (0, g.jsx)("img", {
                            src: (0, n.Yf)(
                              "/assets/images/p2p-10/upi-black.svg",
                            ),
                            alt: "upi logo image",
                          }),
                        ],
                      }),
                    }),
                    (0, g.jsx)("div", {
                      className: "left-2",
                      children: (0, g.jsxs)(P, {
                        children: [
                          (0, g.jsxs)(z, {
                            children: [
                              "announce your ",
                              (0, g.jsx)("br", {}),
                              "status with SHAREABLE",
                              " ",
                            ],
                          }),
                          (0, g.jsxs)(E, {
                            children: [
                              "payment ",
                              (0, g.jsx)("br", {}),
                              " receipts",
                            ],
                          }),
                          (0, g.jsx)("img", {
                            src: (0, n.Yf)("/assets/images/p2p-10/phone.png"),
                            alt: "phone upi image",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, g.jsxs)(k, {
                  children: [
                    (0, g.jsx)(D, {
                      className: "right-1",
                      children: (0, g.jsxs)(Y, {
                        children: [
                          (0, g.jsx)(Z, { children: "POWERED BY" }),
                          (0, g.jsx)("img", {
                            src: (0, n.Yf)(
                              "/assets/images/p2p-10/upi-black.svg",
                            ),
                            alt: "upi logo image",
                          }),
                        ],
                      }),
                    }),
                    (0, g.jsx)("div", {
                      className: "right-2",
                      children: (0, g.jsxs)(L, {
                        children: [
                          (0, g.jsxs)(N, {
                            children: [
                              "pay with ",
                              (0, g.jsx)("br", {}),
                              "an alias",
                            ],
                          }),
                          (0, g.jsx)("img", {
                            src: (0, n.Yf)("/assets/images/p2p-10/upi-id.png"),
                            alt: "upi id image",
                          }),
                          (0, g.jsxs)(S, {
                            children: [
                              "keep sensitive details secure on all payments by generating your own alias",
                              (0, g.jsx)(M, { children: " UPI ID" }),
                              " on CRED.",
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, g.jsxs)("div", {
                      className: "right-3",
                      children: [
                        (0, g.jsx)(y, {
                          device: t,
                          video: {
                            mobile: "/assets/videos/p2p-10/desktop/ray.mp4",
                            tab: "/assets/videos/p2p-10/desktop/ray.mp4",
                            desktop: "/assets/videos/p2p-10/desktop/ray.mp4",
                          },
                          poster: {
                            mobile:
                              "/assets/images/p2p-10/thumbnail/mobile/ray.png",
                            tab: "/assets/images/p2p-10/thumbnail/tab/ray.png",
                            desktop:
                              "/assets/images/p2p-10/thumbnail/desktop/ray.png",
                          },
                        }),
                        (0, g.jsxs)(_, {
                          children: [
                            (0, g.jsxs)(T, {
                              children: [
                                "start",
                                (0, g.jsx)("br", {}),
                                "sending",
                                (0, g.jsx)("br", {}),
                                " money.",
                              ],
                            }),
                            (0, g.jsxs)(A, {
                              children: [
                                "when the occasion ",
                                (0, g.jsx)("br", {}),
                                "calls for more.",
                              ],
                            }),
                            (0, g.jsx)(r.Z, {
                              arrow: !0,
                              text: "TRY IT NOW",
                              link: "https://app.cred.club/k63y/ifse5jlv",
                              event: "p2p_cta_click",
                              style: { border: "none" },
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          });
        };
    },
    29257: function (e, t, i) {
      i.d(t, {
        R: function () {
          return o;
        },
      });
      var n = i(16835),
        a = i(67294),
        o = function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 1,
            i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            o = a.useState(!1),
            r = (0, n.Z)(o, 2),
            d = r[0],
            p = r[1],
            s = a.useState(null),
            l = (0, n.Z)(s, 2),
            c = l[0],
            x = l[1],
            g =
              "undefined" !== typeof IntersectionObserver
                ? new IntersectionObserver(
                    function (e) {
                      var t = (0, n.Z)(e, 1)[0];
                      (p(t.isIntersecting),
                        t.isIntersecting && i && f(t.target));
                    },
                    { root: c, threshold: t },
                  )
                : null;
          a.useEffect(
            function () {
              if (g && e.current)
                return (
                  g.observe(e.current),
                  function () {
                    g.disconnect();
                  }
                );
            },
            [c, e.current],
          );
          var f = function (e) {
            null === g || void 0 === g || g.unobserve(e);
          };
          return [d, x];
        };
    },
  },
]);
