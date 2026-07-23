"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1774],
  {
    71774: function (e, t, i) {
      i.r(t);
      var n = i(67294),
        d = i(19521),
        o = i(10990),
        l = i(56546),
        r = i(85893),
        s = d.default.div.withConfig({ componentId: "sc-1pdj28x-0" })([
          "position:relative;width:100%;display:flex;flex-direction:column;align-items:center;height:50vh;z-index:1;color:black;@media screen and (max-width:767px){height:30vh;margin-top:-20vh;}",
        ]),
        a = d.default.div.withConfig({ componentId: "sc-1pdj28x-1" })([
          "width:100%;height:50vh;position:absolute;top:0;left:50%;transform:translate(-50%,0);display:flex;justify-content:center;align-items:center;",
        ]),
        h = d.default.div.withConfig({ componentId: "sc-1pdj28x-2" })([
          'font-family:"gilroy-semibold";font-style:normal;font-size:36px;line-height:160%;text-align:center;letter-spacing:-0.2px;opacity:0;max-width:1020px;width:100%;> i{font-family:"denton";font-weight:600;font-style:italic;}@media screen and (max-width:350px){font-size:14px;line-height:20px;width:100%;padding:0 10px;}@media screen and (min-width:351px) and (max-width:767px){font-size:18px;line-height:32px;max-width:325px;width:100%;}@media screen and (min-width:768px) and (max-width:1024px){max-width:575px;font-size:26px;line-height:160%;}',
        ]),
        p = d.default.div.withConfig({ componentId: "sc-1pdj28x-3" })([
          "position:relative;width:100%;height:50vh;z-index:1;",
        ]),
        c = d.default.div.withConfig({ componentId: "sc-1pdj28x-4" })([
          "width:100%;position:absolute;height:200px;bottom:0;",
        ]);
      t.default = function (e) {
        e.device;
        var t = (0, n.useRef)(null),
          i = (0, n.useRef)(null),
          d = (0, n.useRef)(null),
          f = (0, n.useRef)(null);
        return (
          (0, n.useEffect)(function () {
            (o.p8.registerPlugin(l.ScrollTrigger),
              o.p8.to([null === d || void 0 === d ? void 0 : d.current], {
                scrollTrigger: {
                  trigger: null === t || void 0 === t ? void 0 : t.current,
                  start: "top 70%",
                  end: "top 40%",
                  scrub: 0.7,
                },
                opacity: 1,
                y: -100,
                duration: 0.2,
              }),
              o.p8.from([null === d || void 0 === d ? void 0 : d.current], {
                scrollTrigger: {
                  trigger: null === f || void 0 === f ? void 0 : f.current,
                  start: "top 50%",
                  end: "top 30%",
                  scrub: 0.7,
                },
                opacity: 1,
                duration: 1,
              }));
          }, []),
          (0, r.jsxs)(p, {
            ref: t,
            children: [
              (0, r.jsx)(s, {
                ref: i,
                children: (0, r.jsx)(a, {
                  children: (0, r.jsxs)(h, {
                    ref: d,
                    children: [
                      "every payment has a story. some of which deserve to be celebrated: the payments made to special people. these deserve a UPI experience, ",
                      (0, r.jsx)("i", { children: "designed tastefully." }),
                    ],
                  }),
                }),
              }),
              (0, r.jsx)(c, { ref: f }),
            ],
          })
        );
      };
    },
  },
]);
