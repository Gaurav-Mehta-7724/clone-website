"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [702],
  {
    50702: function (e, n, i) {
      i.r(n);
      var t = i(16835),
        o = i(67294),
        a = i(98261),
        r = i(91575),
        c = i(17424),
        d = i(11163),
        l = i(7059),
        p = i.n(l),
        s = i(38861),
        x = i(85893),
        m = "https://cred.club",
        f = [
          { label: "privacy policy", link: "".concat(m, "/privacy") },
          { label: "terms and conditions", link: "".concat(m, "/terms") },
          { label: "returns and refund", link: "".concat(m, "/return-policy") },
        ],
        g = [
          {
            title: "products",
            links: [
              {
                label: "CRED pay",
                link: "".concat(m, "/cred-pay?source=footer"),
              },
              {
                label: "credit score check",
                link: "".concat(m, "/check-your-credit-score"),
              },
            ],
          },
          {
            title: "CRED",
            links: [
              { label: "about", link: "".concat(m, "/about") },
              { label: "careers", link: "https://careers.cred.club" },
              { label: "IPL", link: "".concat(m, "/ipl?source=footer") },
              { label: "customer care", link: "".concat(m, "/customer-care") },
            ],
          },
          {
            title: "resources",
            links: [
              { label: "articles", link: "".concat(m, "/articles") },
              { label: "tech blogs", link: "https://engineering.cred.club" },
              { label: "calculators", link: "".concat(m, "/calculators") },
              {
                label: "credit card payment guide",
                link: "".concat(m, "/credit-card-bill-payment-online/articles"),
              },
              {
                label: "credit score guide",
                link: "".concat(m, "/check-your-credit-score/articles"),
              },
              {
                label: "Dreampurse (HipBar) wallet refund form",
                link: "https://zfrmz.in/10ASsFdqjAnCiBMpakMX",
              },
            ],
          },
          {
            title: "policy",
            links: [
              { label: "security", link: "".concat(m, "/security") },
              {
                label: "transaction & user verification",
                link: "".concat(m, "/transaction-and-user-verification-policy"),
              },
              {
                label: "Google API disclosure",
                link: "".concat(
                  m,
                  "/privacy#compliance-with-google-oauth-api-scopes",
                ),
              },
              {
                label: "UPI faq & grievances",
                link: "".concat(m, "/upi-faqs"),
              },
              {
                label: "equal opportunity policy",
                link: "".concat(m, "/equal-opportunity"),
              },
              {
                label: "other disclosures",
                link: "".concat(m, "/legal/other-disclosures"),
              },
            ],
          },
        ];
      n.default = function () {
        var e = (0, d.useRouter)(),
          n = o.useState(0),
          i = (0, t.Z)(n, 2),
          l = i[0],
          m = i[1];
        return (
          o.useEffect(function () {
            p()().observe();
            var n = e.pathname;
            ([
              "/mint",
              "/customer-care",
              "/partner",
              "/partner/join",
              "/partner/[...slug]",
            ].includes(e.pathname),
              [
                "/credit-card-bill-payment-online",
                "/credit-card-bill-payment-online/[banks]",
                "/check-your-credit-score",
              ].includes(n));
          }, []),
          (0, x.jsx)(s.jg, {
            children: (0, x.jsxs)(s.mT, {
              children: [
                (0, x.jsxs)(s.YB, {
                  children: [
                    (0, x.jsx)(s.HA, {
                      className: "lozad",
                      src: "".concat(
                        (0, r.Yf)("/assets/images/cred-logo-horizontal.png"),
                      ),
                      alt: "cred logo",
                    }),
                    (0, x.jsx)(s.QP, {
                      className: "lozad",
                      "data-src": r.jM,
                      alt: "security logo",
                    }),
                    (0, x.jsx)(s.Ai, {
                      children: "complete security. no asterisks.",
                    }),
                    (0, x.jsx)(s.ov, {
                      children:
                        "CRED encrypts all data and transactions to ensure a completely secure experience for our members.",
                    }),
                  ],
                }),
                (0, x.jsx)(s.Ks, {
                  children: g.map(function (e, n) {
                    var i = e.title,
                      t = e.links;
                    return (0, x.jsxs)(
                      s.I8,
                      {
                        children: [
                          (0, x.jsxs)(s.MA, {
                            onClick: function () {
                              return (function (e, n) {
                                (window.innerWidth < 480 &&
                                  (0, a.L9)("footer_category_click", {
                                    category: e,
                                    state: l == n ? "close" : "open",
                                  }),
                                  m(l == n ? -1 : n));
                              })(i, n);
                            },
                            children: [
                              (0, x.jsx)("div", { children: i }),
                              (0, x.jsx)("div", {
                                children: (0, x.jsx)(s.pO, {
                                  isOpen: l === n,
                                  className: "lozad",
                                  "data-src": "".concat(
                                    (0, r.Yf)("/assets/images/plus-icon.png"),
                                  ),
                                }),
                              }),
                            ],
                          }),
                          (0, x.jsx)(s.Qd, {
                            isOpen: l === n,
                            children: t.map(function (e, n) {
                              var i = e.label,
                                t = e.link;
                              return (0, x.jsx)(
                                s.u6,
                                { href: t, target: "_blank", children: i },
                                i,
                              );
                            }),
                          }),
                        ],
                      },
                      i,
                    );
                  }),
                }),
                (0, x.jsx)(s.wZ, {
                  children: (0, x.jsxs)(s.mr, {
                    children: [
                      "copyright \xa9 ",
                      (0, c.F)(),
                      " Dreamplug Technologies Pvt Ltd.",
                    ],
                  }),
                }),
                (0, x.jsx)(s.$B, {
                  children: (0, x.jsx)(s.jn, {
                    children: f.map(function (e) {
                      var n = e.link,
                        i = e.label;
                      return (0, x.jsx)(
                        s.MO,
                        { href: n, target: "_blank", children: i },
                        i,
                      );
                    }),
                  }),
                }),
              ],
            }),
          })
        );
      };
    },
    38861: function (e, n, i) {
      i.d(n, {
        $B: function () {
          return k;
        },
        Ai: function () {
          return m;
        },
        HA: function () {
          return b;
        },
        I8: function () {
          return s;
        },
        Ks: function () {
          return p;
        },
        MA: function () {
          return h;
        },
        MO: function () {
          return y;
        },
        QP: function () {
          return w;
        },
        Qd: function () {
          return g;
        },
        YB: function () {
          return l;
        },
        jg: function () {
          return c;
        },
        jn: function () {
          return C;
        },
        mT: function () {
          return d;
        },
        mr: function () {
          return x;
        },
        ov: function () {
          return f;
        },
        pO: function () {
          return j;
        },
        u6: function () {
          return u;
        },
        wZ: function () {
          return v;
        },
      });
      var t = i(19521),
        o =
          (t.default.div.withConfig({ componentId: "sc-1w6wjoe-0" })([
            '.wrappercontent{h2{font-family:"gilroy-bold";font-size:18px;letter-spacing:0.75px;line-height:22px;margin-bottom:24px;color:#fff;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;margin-bottom:16px;}opacity:0.9;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;}}p{font-family:"gilroy-regular";font-size:18px;letter-spacing:0.75px;line-height:33px;margin-bottom:0px !important;color:#fff;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;}opacity:0.7;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;}}a{text-decoration:underline !important;color:#fff !important;}}',
          ]),
          t.default.div.withConfig({ componentId: "sc-1w6wjoe-1" })([
            'padding:40px 0 40px 0;max-width:1350px;margin:0 auto;background-color:#242424;a,div{font-family:"gilroy-medium";font-size:18px;color:#ffffff;letter-spacing:0.75px;opacity:0.7;@media screen and (max-width:1280px){font-size:12px;}svg ~ svg{+ div{@media screen and (max-width:320px){max-width:60px;min-width:60px;}@media screen and (min-width:321px) and (max-width:400px){max-width:40px !important;min-width:40px !important;}@media screen and (max-width:600px){max-width:90px;min-width:90px;}}}}@media only screen and (min-width:1281px) and (max-width:1440px){max-width:1024px;}@media only screen and (min-width:992px) and (max-width:1280px){max-width:940px;}@media screen and (max-width:991px){min-height:auto;padding:20px 40px 20px 40px;}',
          ]),
          t.default.div.withConfig({ componentId: "sc-1w6wjoe-2" })([
            'word-break:break-word;span{font-family:"gilroy-bold";font-size:12px;opacity:0.6;}',
          ])),
        a =
          (t.default.a.withConfig({ componentId: "sc-1w6wjoe-3" })([
            'font-family:"gilroy-regular";font-size:18px;letter-spacing:0.75px;line-height:34px;color:#fff;margin-bottom:20px;opacity:0.7;padding:0 12px;border-right:1px solid #f6f6f6;&:first-child{font-family:"gilroy-bold";padding:0;border-right:none;}&:last-child{border-right:none;}@media screen and (max-width:1280px){font-size:12px;letter-spacing:0.5px;line-height:23px;}',
          ]),
          t.default.div.withConfig({ componentId: "sc-1w6wjoe-4" })([
            'font-family:"gilroy-bold";font-size:18px;letter-spacing:0.75px;line-height:22px;margin-bottom:24px;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;margin-bottom:16px;}opacity:0.9;',
          ])),
        r = t.default.div.withConfig({ componentId: "sc-1w6wjoe-5" })([
          'font-family:"gilroy-regular";font-size:18px;letter-spacing:0.75px;line-height:33px;margin-bottom:75px;@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;margin-bottom:50px;}opacity:0.7;',
        ]),
        c =
          (t.default.hr.withConfig({ componentId: "sc-1w6wjoe-6" })([
            "border:1px solid #bbbbbb;opacity:0.4;margin-bottom:50px;",
          ]),
          t.default.footer.withConfig({ componentId: "sc-1w6wjoe-7" })([
            "background-color:#161517;color:#fff;z-index:20;@media screen and (max-width:767px){display:block;}",
          ])),
        d = t.default.div.withConfig({ componentId: "sc-1w6wjoe-8" })([
          "padding:100px 200px;display:grid;grid-template-columns:1fr 1fr;grid-row-gap:70px;@media screen and (max-width:767px){padding:70px 30px;display:block;}@media only screen and (min-width:481px) and (max-width:1279px){padding:100px 60px;}",
        ]),
        l = t.default.div.withConfig({ componentId: "sc-1w6wjoe-9" })([
          "display:flex;flex-direction:column;@media screen and (max-width:1919px){margin-right:50px;}",
        ]),
        p = t.default.div.withConfig({ componentId: "sc-1w6wjoe-10" })([
          "display:grid;grid-template-columns:1fr 1fr;grid-column-gap:150px;@media screen and (max-width:480px){grid-template-columns:1fr;}",
        ]),
        s = t.default.div.withConfig({ componentId: "sc-1w6wjoe-11" })([
          "margin-bottom:30px;@media screen and (max-width:480px){margin-bottom:5px;border-top:0.5px solid #ffffff;padding-top:15px;&:last-child{border-bottom:0.5px solid #ffffff;padding-bottom:5px;}}",
        ]),
        x = t.default.div.withConfig({ componentId: "sc-1w6wjoe-12" })([
          "display:flex;justify-content:space-between;opacity:0.4;@media screen and (max-width:1279px){font-size:12px;margin-top:30px;margin-bottom:30px;flex-direction:column;justify-content:unset;> p{padding-bottom:16px;}}",
        ]),
        m = (0, t.default)(a).withConfig({ componentId: "sc-1w6wjoe-13" })([
          "font-size:21px;",
        ]),
        f = (0, t.default)(r).withConfig({ componentId: "sc-1w6wjoe-14" })([
          "max-width:500px;",
        ]),
        g = t.default.div.withConfig({ componentId: "sc-1w6wjoe-15" })(
          ["@media screen and (max-width:480px){display:", ";}"],
          function (e) {
            return e.isOpen ? "block" : "none";
          },
        ),
        h = (0, t.default)(a).withConfig({ componentId: "sc-1w6wjoe-16" })([
          "line-height:32px;margin-bottom:20px;display:flex;justify-content:space-between;",
        ]),
        u = t.default.a.withConfig({ componentId: "sc-1w6wjoe-17" })([
          'color:inherit;font-family:"gilroy-regular";font-size:18px;letter-spacing:0.75px;line-height:33px;margin-bottom:10px;display:block;@media screen and (max-width:480px){padding-left:15px;}@media screen and (max-width:1279px){font-size:12px;line-height:22px;letter-spacing:0.5px;margin-bottom:10px;}opacity:0.7;',
        ]),
        w = t.default.img.withConfig({ componentId: "sc-1w6wjoe-18" })([
          "margin-top:100px;margin-bottom:40px;width:405px;@media screen and (max-width:480px){margin-top:50px;margin-bottom:20px;width:250px;}@media screen and (min-width:481px) and (max-width:1279px){margin-top:70px;margin-bottom:25px;width:290px;}",
        ]),
        b = t.default.img.withConfig({ componentId: "sc-1w6wjoe-19" })([
          "width:168px;@media screen and (max-width:480px){width:70px;}",
        ]),
        y = t.default.a.withConfig({ componentId: "sc-1w6wjoe-20" })([
          'font-family:"gilroy-regular";font-size:18px;letter-spacing:0.75px;line-height:34px;color:#fff;margin-bottom:20px;opacity:0.7;padding:0 15px;border-right:1px solid #f6f6f6;&:first-child{padding:0;padding-right:15px;}&:last-child{border-right:none;}@media screen and (max-width:1279px){font-size:12px;letter-spacing:0.5px;line-height:23px;}',
        ]),
        j = t.default.img.withConfig({ componentId: "sc-1w6wjoe-21" })(
          [
            "width:12px;transform:",
            ";transition:0.3s ease-in-out;@media screen and (min-width:481px){display:none;}",
          ],
          function (e) {
            return e.isOpen ? "rotate(45deg)" : "rotate(0deg)";
          },
        ),
        k = t.default.div.withConfig({ componentId: "sc-1w6wjoe-22" })([
          "align-self:baseline;",
        ]),
        v = t.default.div.withConfig({ componentId: "sc-1w6wjoe-23" })([
          "align-self:baseline;",
        ]),
        C = (0, t.default)(o).withConfig({ componentId: "sc-1w6wjoe-24" })([
          "",
        ]);
    },
    17424: function (e, n, i) {
      i.d(n, {
        F: function () {
          return t;
        },
      });
      var t = function () {
        var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : 2020,
          n = new Date().getFullYear(),
          i = n % 100,
          t = i.toString().padStart(2, "0");
        return "".concat(e, "-").concat(t);
      };
    },
  },
]);
