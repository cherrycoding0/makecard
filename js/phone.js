!(function a(o, i, r) {
  function s(e, t) {
    if (!i[e]) {
      if (!o[e]) {
        var n = "function" == typeof require && require;
        if (!t && n) return n(e, !0);
        if (c) return c(e, !0);
        throw (
          (((t = new Error("Cannot find module '" + e + "'")).code =
            "MODULE_NOT_FOUND"),
          t)
        );
      }
      (n = i[e] =
        {
          exports: {},
        }),
        o[e][0].call(
          n.exports,
          function (t) {
            return s(o[e][1][t] || t);
          },
          n,
          n.exports,
          a,
          o,
          i,
          r
        );
    }
    return i[e].exports;
  }
  for (
    var c = "function" == typeof require && require, t = 0;
    t < r.length;
    t++
  )
    s(r[t]);
  return s;
})(
  {
    1: [function (t, e, n) {}, {}],
    2: [
      function (t, e, n) {
        "use strict";
        var a = 4;
        setInterval(function () {
          1 == a
            ? $(".header__icon.battery img:nth-child(".concat(a, ")")).addClass(
                "js-animation"
              )
            : ($(
                ".header__icon.battery img:nth-child(".concat(a, ")")
              ).removeClass("js-show"),
              a--);
        }, 1e5);
      },
      {},
    ],
    3: [
      function (t, e, n) {
        "use strict";
        for (
          var l = t("../list/mail.js"),
            a = (t("../list/news.js"), t("./se.js")),
            u = t("./createMail.js"),
            m = t("../mail/mailDetailMake.js"),
            o = t("./createNews.js"),
            d = t("../news/newsDetailMake.js"),
            f = t("./tvPlay.js"),
            h = t("./voicePlay.js"),
            i = t("./setConcierge.js"),
            p = t("../concierge/changeConcierge.js"),
            v = ($.cookie.json = !0),
            g = !1,
            y = !1,
            j = -1,
            w = -1,
            _ = -1,
            b = !0,
            C = [],
            x = "ts",
            r = a.SE_LIST.select,
            k = a.SE_LIST.bibe,
            T = [],
            s = 0;
          s < l.mailList.length;
          s++
        )
          T.push(!0);
        function L() {
          var t = T.every(function (t) {
            return !0 === t;
          });
          $.cookie("readingFlag", T, {
            expires: 365,
          }),
            t
              ? $("#mailIcon").removeClass("js-show")
              : $("#mailIcon").addClass("js-show");
        }
        function M(t) {
          $("#menuInfo").removeClass("js-show"),
            (t = t
              .split("")
              .map(function (t) {
                return "<span>".concat(t, "</span>");
              })
              .join("")),
            $("#menuInfo").html(t),
            setTimeout(function () {
              $("#menuInfo").addClass("js-show");
            }, 10);
        }
        function S(t) {
          var i,
            e = 1 < arguments.length && void 0 !== arguments[1] && arguments[1],
            n =
              ($(".common__outer").scrollTop(0),
              (0, p.changeConcierge)(T, x),
              L(),
              $("#".concat(t)).data("current")),
            a = $("#".concat(t)).data("first"),
            o = $("#".concat(t)).data("prev"),
            r = j,
            s = w,
            c = _,
            e =
              ("mailTem" == t && !1 === e
                ? ((j = $(".js-active").data("id")),
                  (T[j] = !0),
                  (l.mailList[j].flag = "read"),
                  (0, u.createMail)(),
                  L())
                : e || 0 === e
                ? ((T[(j = e)] = !0),
                  (l.mailList[j].flag = "read"),
                  (0, u.createMail)(),
                  L())
                : (j = -1),
              (w = "newsTem" == t ? $(".js-active").data("id") : -1),
              (_ = "folderTem" == t ? $(".js-active").data("id") : -1),
              v
                ? ((g = !(v = !1)),
                  $.cookie("mailReceived", !0, {
                    expires: 365,
                  }),
                  setTimeout(function () {
                    S("mailReceiving"), $("#uiMenu").addClass("js-first");
                    $("#mailReceivingText").html(
                      '<span>확인중</span><span class="dot"><span>・</span><span>・</span><span>・</span></span>'
                    ),
                      setTimeout(function () {
                        $("#mailReceivingText").html(
                          "<span>새 글이 있습니다</span>"
                        ),
                          $("#mailReceivingBtn").addClass("js-active"),
                          $("#mailReceivingBtn").html("새 글 확인"),
                          $("#mailReceivingBtn").data("target", "mailTem"),
                          $("#mailReceivingBtn").data("id", 0),
                          $(".mail-receive__box").removeClass("js-show"),
                          $(".common__light").addClass("js-show"),
                          setTimeout(function () {
                            $(".common__light").removeClass("js-show");
                          }, 2e3),
                          (l.mailList[0].condition = !0),
                          (T[0] = !1),
                          L(),
                          (0, u.createMail)(),
                          (g = !1),
                          b && k.play(),
                          $("#uiMenu").removeClass("js-first");
                      }, 2e3);
                  }, 5e3))
                : "mailReceiving" != t ||
                  g ||
                  ($("#mailReceivingTitle").html("새 글"),
                  $("#mailReceivingText").html(
                    '<span>새 글 확인중</span><span class="dot"><span>・</span><span>・</span><span>・</span></span>'
                  ),
                  $("#uiMenu").addClass("js-first"),
                  setTimeout(function () {
                    y
                      ? ($("#mailReceivingText").html(
                          "<span>새 글이 없습니다</span>"
                        ),
                        $("#mailReceivingBtn").addClass("js-active"),
                        $("#mailReceivingBtn").html("홈으로 돌아가기"),
                        $("#mailReceivingBtn").data("target", "menu"),
                        $(".mail-receive__box").removeClass("js-show"),
                        (0, u.createMail)())
                      : ((y = !0),
                        $.cookie("mailCenter", !0, {
                          expires: 365,
                        }),
                        $("#mailReceivingText").html(
                          "<span>확인했습니다</span>"
                        ),
                        $("#mailReceivingBtn").addClass("js-active"),
                        $("#mailReceivingBtn").html("새 글 확인"),
                        $("#mailReceivingBtn").data("target", "mailTem"),
                        $("#mailReceivingBtn").data("id", 1),
                        $(".mail-receive__box").removeClass("js-show"),
                        $(".common__light").addClass("js-show"),
                        setTimeout(function () {
                          $(".common__light").removeClass("js-show");
                        }, 2e3),
                        (l.mailList[1].condition = !0),
                        (T[1] = !1),
                        L(),
                        (0, u.createMail)(),
                        b && k.play()),
                      $("#uiMenu").removeClass("js-first");
                  }, 2e3)),
              $("#uiMenu").hasClass("js-first") &&
                !$("#uiMenu").hasClass("js-firstChange") &&
                ($("#uiMenu").removeClass("js-first"),
                $("#uiMenu").addClass("js-firstChange")),
              $(".common__item").removeClass("js-show"),
              $("#".concat(t)).addClass("js-show"),
              "none" == o || "mailReceiving" == t
                ? ($("#uiPrev").data("target", ""),
                  $("#uiPrev").addClass("js-first"))
                : ($("#uiPrev").data("target", o),
                  $("#uiPrev").removeClass("js-first")),
              "none" == a
                ? ($("#uiNext").data("target", ""),
                  $("#uiNext").addClass("js-first"))
                : ($("#uiNext").data("target", a),
                  $("#uiNext").removeClass("js-first")),
              "mailTem" == t &&
                ((0, m.mailDetailMake)(j),
                (e = l.mailList[j].status),
                $("#uiPrev").data(
                  "target",
                  "".concat(
                    {
                      received: "receivingBox",
                      info: "infoBox",
                      sended: "sendingBox",
                    }[e]
                  )
                )),
              "newsTem" == t && (0, d.newsDetailMake)(w),
              "folderTem" == t &&
                ((o = '<img src="images/common/wall_'.concat(
                  _,
                  '.jpg" alt="">'
                )),
                $("#photoImg").html(o),
                $("#photoTitle").html("태산성호".concat(_, ".jpg")),
                $("#photoBtn").data("id", _)),
              "tv" == t
                ? ((a = Math.floor(Math.random() * f.tvList.length)),
                  (0, f.tvPlay)(a, b))
                : $("#tvMain").html(""),
              $(".mail-receive__box").addClass("js-show"),
              $(".js-active").removeClass("js-active"),
              $(".common__modal").removeClass("js-show"),
              C.length);
          C[e - 2] == n
            ? ((i = C[e - 1]),
              $("#".concat(t, " .js-doubleTouch")).each(function (t, e) {
                var n = $(e).data("target"),
                  a = $(e).data("id"),
                  o = "newsTem" == i && a == s;
                ((i == n && !a) ||
                  ("mailTem" == i && a == r) ||
                  o ||
                  ("folderTem" == i && a == c)) &&
                  ($(".js-active").removeClass("js-active"),
                  $(e).addClass("js-active"),
                  $("#uiNext").data("target", n),
                  (o = $(e).position()),
                  $(".common__outer").scrollTop(o.top));
              }),
              C.pop())
            : ($("#".concat(t, " .js-firstActive")).addClass("js-active"),
              ("mailReceiving" != C[e - 1] && "mailCenter" != C[e - 1]) ||
                "mailTem" != n ||
                (C.push("menu"), C.push("mail"), C.push("infoBox")),
              C.push(n)),
            "menu" == n
              ? ((o = $("#".concat(t, " .js-active")).data("info-text")),
                M(o),
                $("#uiMenu").data("target", ""))
              : $("#uiMenu").data("target", "menu"),
            (0, h.playVoice)(-1, b);
        }
        $(window).on("load", function () {
          //닫힌화면

          setInterval(function () {
            // 닫혀있다 열리는 부분
            $(".common__frame").removeClass("js-close");
            $(".common__box").removeClass("hidden");
          }, 1000),
            $(".common__item.js-show .js-firstActive").addClass("js-active");
          var t = $.cookie("readingFlag"),
            t =
              (t &&
                t.length == T.length &&
                ($.cookie("mailReceived") &&
                  ((v = !1), (l.mailList[0].condition = !0)),
                $.cookie("mailCenter") &&
                  ((y = !0), (l.mailList[1].condition = !0)),
                $.cookie("readingFlag") &&
                  t.forEach(function (t, e) {
                    (T[e] = t) && (l.mailList[e].flag = "read");
                  })),
              $.cookie("topConcierge") && (x = $.cookie("topConcierge")),
              L(),
              (0, u.createMail)(),
              (0, o.createNews)(),
              $(".common__loading").addClass("js-hide"),
              $("#barOn").addClass("js-first"),
              setTimeout(function () {
                $("#barOn").addClass("js-last"),
                  setTimeout(function () {
                    $(".on__inner").addClass("js-hide");
                  }, 1200);
              }, 1000),
              $(".common__item.js-show").data("first")),
            e = $(".common__item.js-show").data("prev"),
            n = $(".common__item.js-show").data("current");
          $("#uiPrev").data("target", e),
            $("#uiNext").data("target", t),
            "sound" != n &&
              ($("#uiMenu").hasClass("js-first") &&
                $("#uiMenu").removeClass("js-first"),
              "none" == e
                ? ($("#uiPrev").data("target", ""),
                  $("#uiPrev").addClass("js-first"))
                : ($("#uiPrev").data("target", e),
                  $("#uiPrev").removeClass("js-first")));
        }),
          $(document).on("click", ".js-movePage", function (t) {
            t.preventDefault(),
              b && (k.play().catch(function () {}), k.pause(), r.play());
            var t = $(".common__item.js-show").data("current"),
              e = $(this).data("target");
            ("voiceGojo" != t && "voiceGeto" != t) ||
            "uiNext" != $(this).attr("id")
              ? "concierge" == t && "uiNext" == $(this).attr("id")
                ? ((0, i.setConcierge)(e), (x = e))
                : "deco" == t && "uiNext" == $(this).attr("id")
                ? window.open("./assets/data/deco/deco_".concat(e, ".png"))
                : e && S(e)
              : (0, h.playVoice)(e, b);
          }),
          $(document).on("click", ".js-soundSelect", function (t) {
            t.preventDefault(),
              b && (k.play().catch(function () {}), k.pause());
            var t = $(this).data("target"),
              e = $(this).data("sound");
            e
              ? $("#mannersIcon").removeClass("js-show")
              : $("#mannersIcon").addClass("js-show"),
              $(this).hasClass("js-active")
                ? (b && r.play(), S(t))
                : ((b = e),
                  $(".js-soundSelect").removeClass("js-active"),
                  $(this).addClass("js-active"),
                  $("#uiNext").data("target", t));
          }),
          $(document).on("click", ".js-doubleTouch", function (t) {
            t.preventDefault();
            var t = $(".common__item.js-show").data("current"),
              e = $(this).data("target"),
              n = $(this).data("info-text");
            b && (k.play().catch(function () {}), k.pause(), r.play()),
              "voiceGojo" == t || "voiceGeto" == t
                ? $(this).hasClass("js-active")
                  ? (0, h.playVoice)(e, b)
                  : ($(".js-doubleTouch").removeClass("js-active"),
                    $(this).addClass("js-active"),
                    $("#uiNext").data("target", e))
                : "concierge" == t
                ? $(this).hasClass("js-active")
                  ? ((0, i.setConcierge)(e), (x = e))
                  : ($(".js-doubleTouch").removeClass("js-active"),
                    $(this).addClass("js-active"),
                    $("#uiNext").data("target", e))
                : "deco" == t
                ? $(this).hasClass("js-active")
                  ? window.open("./assets/data/deco/deco_".concat(e, ".png"))
                  : ($(".js-doubleTouch").removeClass("js-active"),
                    $(this).addClass("js-active"),
                    $("#uiNext").data("target", e))
                : $(this).hasClass("js-active")
                ? S(e)
                : ($(".js-doubleTouch").removeClass("js-active"),
                  $(".js-doubleTouch").removeClass("js-scroll"),
                  $(this).addClass("js-active"),
                  $("#uiNext").data("target", e),
                  "menu" == t && M(n));
          }),
          $(".js-tvBtn").on("click", function (t) {
            t.preventDefault();
            t = $(this).data("id");
            b && r.play(), (0, f.tvPlay)(t, b);
          }),
          $(".js-concierge").on("click", function (t) {
            t.preventDefault(), b && r.play();
            var e,
              t = $(this).data("target");
            "mailTem" == t ? ((e = $(this).data("id")), S(t, e)) : t && S(t);
          }),
          $(".common__modal-btn").on("click", function (t) {
            t.preventDefault(),
              b && r.play(),
              $(".common__modal").removeClass("js-show");
          }),
          $(".folder__btn").on("click", function (t) {
            b && r.play();
          }),
          $(".js-sound-btn,.wall-select__item input[type='radio']").on(
            "click",
            function (t) {
              b && r.play();
            }
          );
      },
      {
        "../concierge/changeConcierge.js": 15,
        "../list/mail.js": 16,
        "../list/news.js": 17,
        "../mail/mailDetailMake.js": 18,
        "../news/newsDetailMake.js": 19,
        "./createMail.js": 4,
        "./createNews.js": 5,
        "./se.js": 9,
        "./setConcierge.js": 10,
        "./tvPlay.js": 13,
        "./voicePlay.js": 14,
      },
    ],
    4: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.createMail = void 0);
        var o = t("../list/mail.js");
        function i(t, e) {
          var n,
            a,
            o,
            i,
            r =
              ("undefined" != typeof Symbol && t[Symbol.iterator]) ||
              t["@@iterator"];
          if (r)
            return (
              (a = !(n = !0)),
              {
                s: function () {
                  r = r.call(t);
                },
                n: function () {
                  var t = r.next();
                  return (n = t.done), t;
                },
                e: function (t) {
                  (a = !0), (o = t);
                },
                f: function () {
                  try {
                    n || null == r.return || r.return();
                  } finally {
                    if (a) throw o;
                  }
                },
              }
            );
          if (
            Array.isArray(t) ||
            (r = (function (t, e) {
              var n;
              if (t)
                return "string" == typeof t
                  ? s(t, e)
                  : "Map" ===
                      (n =
                        "Object" ===
                          (n = Object.prototype.toString
                            .call(t)
                            .slice(8, -1)) && t.constructor
                          ? t.constructor.name
                          : n) || "Set" === n
                  ? Array.from(t)
                  : "Arguments" === n ||
                    /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                  ? s(t, e)
                  : void 0;
            })(t)) ||
            (e && t && "number" == typeof t.length)
          )
            return (
              r && (t = r),
              (i = 0),
              {
                s: (e = function () {}),
                n: function () {
                  return i >= t.length
                    ? {
                        done: !0,
                      }
                    : {
                        done: !1,
                        value: t[i++],
                      };
                },
                e: function (t) {
                  throw t;
                },
                f: e,
              }
            );
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
          );
        }
        function s(t, e) {
          (null == e || e > t.length) && (e = t.length);
          for (var n = 0, a = new Array(e); n < e; n++) a[n] = t[n];
          return a;
        }
        n.createMail = function () {
          $("#received").empty(), $("#sended").empty(), $("#info").empty();
          var t,
            e = i(o.mailList);
          try {
            for (e.s(); !(t = e.n()).done; ) {
              var n = t.value,
                a =
                  '\n    <li class="mail__item">\n      <a href="#" class="mail__btn js-doubleTouch" data-target="mailTem" data-btn-text="메일 확인" data-id="'
                    .concat(n.id, '">\n        <p class="mail__icon icon-')
                    .concat(
                      n.flag,
                      '"></p>\n        <div class="mail__box">\n          <p class="mail__name">'
                    )
                    .concat(
                      n.from,
                      '</p>\n          <p class="mail__title"><span><span>'
                    )
                    .concat(
                      n.title,
                      "</span></span></p>\n        </div>\n     </a>\n    </li>\n    "
                    );
              n.condition &&
                ($("#".concat(n.status)).append(a),
                1 == $("#".concat(n.status, " .mail__item")).length &&
                  $("#".concat(n.status, " .mail__btn")).addClass(
                    "js-firstActive"
                  ));
            }
          } catch (t) {
            e.e(t);
          } finally {
            e.f();
          }
        };
      },
      {
        "../list/mail.js": 16,
      },
    ],
    5: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.createNews = void 0);
        var o = t("../list/news.js");
        function i(t, e) {
          var n,
            a,
            o,
            i,
            r =
              ("undefined" != typeof Symbol && t[Symbol.iterator]) ||
              t["@@iterator"];
          if (r)
            return (
              (a = !(n = !0)),
              {
                s: function () {
                  r = r.call(t);
                },
                n: function () {
                  var t = r.next();
                  return (n = t.done), t;
                },
                e: function (t) {
                  (a = !0), (o = t);
                },
                f: function () {
                  try {
                    n || null == r.return || r.return();
                  } finally {
                    if (a) throw o;
                  }
                },
              }
            );
          if (
            Array.isArray(t) ||
            (r = (function (t, e) {
              var n;
              if (t)
                return "string" == typeof t
                  ? s(t, e)
                  : "Map" ===
                      (n =
                        "Object" ===
                          (n = Object.prototype.toString
                            .call(t)
                            .slice(8, -1)) && t.constructor
                          ? t.constructor.name
                          : n) || "Set" === n
                  ? Array.from(t)
                  : "Arguments" === n ||
                    /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                  ? s(t, e)
                  : void 0;
            })(t)) ||
            (e && t && "number" == typeof t.length)
          )
            return (
              r && (t = r),
              (i = 0),
              {
                s: (e = function () {}),
                n: function () {
                  return i >= t.length
                    ? {
                        done: !0,
                      }
                    : {
                        done: !1,
                        value: t[i++],
                      };
                },
                e: function (t) {
                  throw t;
                },
                f: e,
              }
            );
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
          );
        }
        function s(t, e) {
          (null == e || e > t.length) && (e = t.length);
          for (var n = 0, a = new Array(e); n < e; n++) a[n] = t[n];
          return a;
        }
        n.createNews = function () {
          var t,
            e = i(o.newsList);
          try {
            for (e.s(); !(t = e.n()).done; ) {
              var n = t.value,
                a =
                  '\n    <li class="news__item">\n    <a href="#" class="news__link js-doubleTouch" data-id="'
                    .concat(n.id, '" data-target="newsTem"><span><span>')
                    .concat(n.title, "</span></span></a>\n    </li>\n    ");
              $("#".concat(n.genre, "_news")).append(a),
                n.first &&
                  $("#".concat(n.genre, "_news .news__link")).addClass(
                    "js-firstActive"
                  );
            }
          } catch (t) {
            e.e(t);
          } finally {
            e.f();
          }
        };
      },
      {
        "../list/news.js": 17,
      },
    ],
    6: [function (t, e, n) {}, {}],
    7: [
      function (t, e, n) {
        "use strict";
        var a = 3;
        setInterval(function () {
          var t, e;
          (t = Math.floor(100 * Math.random()) + 1),
            (e = 11 <= t && t <= 20),
            1 <= t && t <= 10
              ? 3 != a &&
                (a++,
                $(".header__icon.radio img:nth-child(".concat(a, ")")).addClass(
                  "js-show"
                ))
              : e &&
                1 != a &&
                ($(
                  ".header__icon.radio img:nth-child(".concat(a, ")")
                ).removeClass("js-show"),
                a--);
        }, 1e3);
      },
      {},
    ],
    8: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.root = void 0),
          (n.root = a);
        for (
          var a, o = document.getElementsByTagName("script"), i = o.length;
          i--;

        ) {
          var r = o[i].src.match(/(^|.*\/)project\.js$/);
          if (r) {
            n.root = a = r[1];
            break;
          }
        }
        //n.root = a = a.replace("js/", "") + "data/";
      },
      {},
    ],
    9: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.SE_LIST = void 0);
        t = t("./root.js");
        function a(t, e) {
          var n,
            a,
            o,
            i,
            r =
              ("undefined" != typeof Symbol && t[Symbol.iterator]) ||
              t["@@iterator"];
          if (r)
            return (
              (a = !(n = !0)),
              {
                s: function () {
                  r = r.call(t);
                },
                n: function () {
                  var t = r.next();
                  return (n = t.done), t;
                },
                e: function (t) {
                  (a = !0), (o = t);
                },
                f: function () {
                  try {
                    n || null == r.return || r.return();
                  } finally {
                    if (a) throw o;
                  }
                },
              }
            );
          if (
            Array.isArray(t) ||
            (r = (function (t, e) {
              var n;
              if (t)
                return "string" == typeof t
                  ? s(t, e)
                  : "Map" ===
                      (n =
                        "Object" ===
                          (n = Object.prototype.toString
                            .call(t)
                            .slice(8, -1)) && t.constructor
                          ? t.constructor.name
                          : n) || "Set" === n
                  ? Array.from(t)
                  : "Arguments" === n ||
                    /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                  ? s(t, e)
                  : void 0;
            })(t)) ||
            (e && t && "number" == typeof t.length)
          )
            return (
              r && (t = r),
              (i = 0),
              {
                s: (e = function () {}),
                n: function () {
                  return i >= t.length
                    ? {
                        done: !0,
                      }
                    : {
                        done: !1,
                        value: t[i++],
                      };
                },
                e: function (t) {
                  throw t;
                },
                f: e,
              }
            );
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
          );
        }
        function s(t, e) {
          (null == e || e > t.length) && (e = t.length);
          for (var n = 0, a = new Array(e); n < e; n++) a[n] = t[n];
          return a;
        }
        function o(t, e) {
          for (var n = 0; n < e.length; n++) {
            var a = e[n];
            (a.enumerable = a.enumerable || !1),
              (a.configurable = !0),
              "value" in a && (a.writable = !0),
              Object.defineProperty(t, a.key, a);
          }
        }
        var i = (function () {
            function u(t, e) {
              var n =
                  2 < arguments.length && void 0 !== arguments[2]
                    ? arguments[2]
                    : 1,
                a = 3 < arguments.length ? arguments[3] : void 0,
                o = 4 < arguments.length ? arguments[4] : void 0,
                i = this,
                r = u;
              if (!(i instanceof r))
                throw new TypeError("Cannot call a class as a function");
              for (var s = [], c = 0; c < n; c++) {
                t.append(
                  '<audio id="' +
                    a +
                    '" preload="none" src="' +
                    e +
                    '" type="audio/mp3" data-type="' +
                    o +
                    '"></audio>'
                );
                var l = t.children("audio:last-child")[0];
                l.load(), s.push(l);
              }
              (this._tags = s), (this._channel = 0);
            }
            var t, e, n;
            return (
              (t = u),
              (e = [
                {
                  key: "play",
                  value: function () {
                    this._channel = (this._channel + 1) % this._tags.length;
                    var t = this._tags[this._channel];
                    0 == t.currentTime || t.ended
                      ? ("se" == t.dataset.type
                          ? (t.volume = 0.2)
                          : (t.volume = 0.7),
                        t.play())
                      : (t.currentTime = 0);
                  },
                },
                {
                  key: "stop",
                  value: function () {
                    var t,
                      e = a(this._tags);
                    try {
                      for (e.s(); !(t = e.n()).done; ) {
                        var n = t.value;
                        n.ended || (n.pause(), (n.currentTime = 0));
                      }
                    } catch (t) {
                      e.e(t);
                    } finally {
                      e.f();
                    }
                  },
                },
              ]) && o(t.prototype, e),
              n && o(t, n),
              Object.defineProperty(t, "prototype", {
                writable: !1,
              }),
              u
            );
          })(),
          r = new Audio("".concat(t.root, "se/bibe.mp3")),
          i =
            ((r.volume = 0.7),
            new i(
              $("body"),
              "".concat(t.root, "se/select.mp3"),
              3,
              "se_select",
              "se"
            ));
        (n.SE_LIST = {
          select: i,
          bibe: r,
        }),
          r.addEventListener("play", function () {}),
          r.addEventListener("pause", function () {});
      },
      {
        "./root.js": 8,
      },
    ],
    10: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.setConcierge = void 0);
        var a = {
          ts: "짜이언트",
          sh: "치즈치즈",
        };
        (n.setConcierge = function (t) {
          var e = '<img src="../images/concierge/'.concat(t, '.png" alt="">');
          return (
            $("#topConcierge").html(e),
            $("#modalText").html("캐릭터를 ".concat(a[t], "로 선택했습니다.")),
            $(".common__modal").addClass("js-show"),
            $.cookie("topConcierge", t, {
              expires: 365,
            }),
            t
          );
        }),
          $(window).on("load", function () {
            var t;
            $.cookie("topConcierge") &&
              ((t = $.cookie("topConcierge")),
              (t = '<img src="../images/concierge/'.concat(t, '.png" alt="">')),
              $("#topConcierge").html(t));
          });
      },
      {},
    ],
    11: [
      function (t, e, n) {
        "use strict";
        $(".folder__btn").on("click", function (t) {
          var e = $(this).data("id"),
            n = '<img src="images/common/wall_'.concat(e, '.jpg" alt="">');
          $("#topImg").html(n),
            $("#modalText").html("설정 완료"),
            $(".common__modal").addClass("js-show"),
            $.cookie("topImg", e, {
              expires: 365,
            });
        }),
          $(window).on("load", function () {
            var t;
            $.cookie("topImg") &&
              ((t = $.cookie("topImg")),
              (t = '<img src="images/common/wall_'.concat(t, '.jpg" alt="">')),
              $("#topImg").html(t));
          });
      },
      {},
    ],
    12: [
      function (t, e, n) {
        "use strict";
        function a() {
          var t = new Date(),
            e = t.getFullYear(),
            n = String(t.getMonth() + 1).padStart(2, "0"),
            a = String(t.getDate()).padStart(2, "0"),
            t = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][t.getDay()],
            e = "".concat(e, ".").concat(n, ".").concat(a, "(").concat(t, ")");
          $("#topDate").html(e);
        }
        function o() {
          var t = new Date(),
            e = String(t.getHours()).padStart(2, "0"),
            t = String(t.getMinutes()).padStart(2, "0");
          "".concat(e, ":").concat(t);
          $("#headerHour").html(e),
            $("#headerMin").html(t),
            $("#topHour").html(e),
            $("#topMin").html(t);
        }
        o(), a(), setInterval(o, 1e3), setInterval(a, 1e3);
      },
      {},
    ],
    13: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.tvPlay = n.tvList = void 0);
        var a = [
          {
            station: "MCOUNTDOWN",
            title: "[입덕직캠] MAESTRO",
            caption:
              "<a href='https://www.youtube.com/watch?v=J2M5gzDnLC8' target='_blank'>풀버전 보러가기</a>",
            num: "CH 1",
          },
          {
            station: "MBCkpop",
            title: "[최애직캠] MAESTRO",
            caption:
              "<a href='https://www.youtube.com/watch?v=hWEbQwhyDnM' target='_blank'>풀버전 보러가기</a>",
            num: "CH 2",
          },
          {
            station: "MCOUNTDOWN",
            title: "[입덕직캠] 어젯밤",
            caption:
              "<a href='https://www.youtube.com/watch?v=hWEbQwhyDnM' target='_blank'>풀버전 보러가기</a>",
            num: "CH 3",
          },
          {
            station: "KPOP",
            title: "[페이스캠4K] '_WORLD'",
            caption:
              "<a href='https://www.youtube.com/watch?v=5ZWFtpM2whI' target='_blank'>풀버전 보러가기</a>",
            num: "CH 4",
          },
          {
            station: "KPOP",
            title: "[페이스캠4K] '_WORLD'",
            caption:
              "<a href='https://www.youtube.com/watch?v=5ZWFtpM2whI' target='_blank'>풀버전 보러가기</a>",
            num: "CH 5",
          },
          {
            station: "KPOP",
            title: "[페이스캠4K] '_WORLD'",
            caption:
              "<a href='https://www.youtube.com/watch?v=5ZWFtpM2whI' target='_blank'>풀버전 보러가기</a>",
            num: "CH 6",
          },
        ];
        n.tvList = a;
        n.tvPlay = function (t, e) {
          var n = '<video playsinline loop src="../movie/0'.concat(
              t + 1,
              '.mp4" id="tvVideo"></video>'
            ),
            n =
              ($("#tvMain").html(n),
              $("#tvStation").html(a[t].station),
              $("#tvTitle").html(a[t].title),
              $("#tvCaption").html(a[t].caption),
              $("#tvNum").html(a[t].num),
              0 == t
                ? $("#tvPrev").data("id", a.length - 1)
                : $("#tvPrev").data("id", t - 1),
              t == a.length - 1
                ? $("#tvNext").data("id", 0)
                : $("#tvNext").data("id", t + 1),
              document.getElementById("tvVideo"));
          e || (n.muted = !0), n.play();
        };
      },
      {},
    ],
    14: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.playVoice = function (t, e) {
            !o.paused && ($(".js-active").hasClass("js-nowPlay") || t < 0)
              ? (a(!0),
                $(".common-under__btn").removeClass("js-nowPlay"),
                o.pause(),
                (o.currentTime = 0))
              : 0 <= t &&
                (o.paused ||
                  (a(!0),
                  $(".common-under__btn").removeClass("js-nowPlay"),
                  o.pause(),
                  (o.currentTime = 0)),
                (o = new Audio("../voice/".concat(t, ".mp3"))),
                e || (o.muted = !0),
                $(".common-under__btn").removeClass("js-nowPlay"),
                $(".common-under__btn.js-active").addClass("js-nowPlay"),
                o.play(),
                a(!1),
                o.addEventListener("ended", function () {
                  a(!0);
                }));
          });
        var a = function (t) {
            t
              ? ($(".js-nowPlay .common-under__icon").removeClass("icon-stop"),
                $(".js-nowPlay .common-under__icon").addClass("icon-play"))
              : ($(".js-nowPlay .common-under__icon").addClass("icon-stop"),
                $(".js-nowPlay .common-under__icon").removeClass("icon-play"));
          },
          o = new Audio("../voice/1.mp3");
      },
      {},
    ],
    15: [
      function (t, e, n) {
        "use strict";
        function b(t) {
          return (b =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (t) {
                  return typeof t;
                }
              : function (t) {
                  return t &&
                    "function" == typeof Symbol &&
                    t.constructor === Symbol &&
                    t !== Symbol.prototype
                    ? "symbol"
                    : typeof t;
                })(t);
        }
        function C() {
          /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
          C = function () {
            return r;
          };
          var r = {},
            t = Object.prototype,
            c = t.hasOwnProperty,
            e = "function" == typeof Symbol ? Symbol : {},
            a = e.iterator || "@@iterator",
            n = e.asyncIterator || "@@asyncIterator",
            o = e.toStringTag || "@@toStringTag";
          function i(t, e, n) {
            return (
              Object.defineProperty(t, e, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              }),
              t[e]
            );
          }
          try {
            i({}, "");
          } catch (t) {
            i = function (t, e, n) {
              return (t[e] = n);
            };
          }
          function s(t, e, n, a) {
            var o,
              i,
              r,
              s,
              e = e && e.prototype instanceof m ? e : m,
              e = Object.create(e.prototype),
              a = new j(a || []);
            return (
              (e._invoke =
                ((o = t),
                (i = n),
                (r = a),
                (s = "suspendedStart"),
                function (t, e) {
                  if ("executing" === s)
                    throw new Error("Generator is already running");
                  if ("completed" === s) {
                    if ("throw" === t) throw e;
                    return _();
                  }
                  for (r.method = t, r.arg = e; ; ) {
                    var n = r.delegate;
                    if (n) {
                      n = (function t(e, n) {
                        var a = e.iterator[n.method];
                        if (void 0 === a) {
                          if (((n.delegate = null), "throw" === n.method)) {
                            if (
                              e.iterator.return &&
                              ((n.method = "return"),
                              (n.arg = void 0),
                              t(e, n),
                              "throw" === n.method)
                            )
                              return u;
                            (n.method = "throw"),
                              (n.arg = new TypeError(
                                "The iterator does not provide a 'throw' method"
                              ));
                          }
                          return u;
                        }
                        a = l(a, e.iterator, n.arg);
                        if ("throw" === a.type)
                          return (
                            (n.method = "throw"),
                            (n.arg = a.arg),
                            (n.delegate = null),
                            u
                          );
                        a = a.arg;
                        return a
                          ? a.done
                            ? ((n[e.resultName] = a.value),
                              (n.next = e.nextLoc),
                              "return" !== n.method &&
                                ((n.method = "next"), (n.arg = void 0)),
                              (n.delegate = null),
                              u)
                            : a
                          : ((n.method = "throw"),
                            (n.arg = new TypeError(
                              "iterator result is not an object"
                            )),
                            (n.delegate = null),
                            u);
                      })(n, r);
                      if (n) {
                        if (n === u) continue;
                        return n;
                      }
                    }
                    if ("next" === r.method) r.sent = r._sent = r.arg;
                    else if ("throw" === r.method) {
                      if ("suspendedStart" === s)
                        throw ((s = "completed"), r.arg);
                      r.dispatchException(r.arg);
                    } else "return" === r.method && r.abrupt("return", r.arg);
                    s = "executing";
                    n = l(o, i, r);
                    if ("normal" === n.type) {
                      if (
                        ((s = r.done ? "completed" : "suspendedYield"),
                        n.arg === u)
                      )
                        continue;
                      return {
                        value: n.arg,
                        done: r.done,
                      };
                    }
                    "throw" === n.type &&
                      ((s = "completed"),
                      (r.method = "throw"),
                      (r.arg = n.arg));
                  }
                })),
              e
            );
          }
          function l(t, e, n) {
            try {
              return {
                type: "normal",
                arg: t.call(e, n),
              };
            } catch (t) {
              return {
                type: "throw",
                arg: t,
              };
            }
          }
          r.wrap = s;
          var u = {};
          function m() {}
          function d() {}
          function f() {}
          var e = {},
            h =
              (i(e, a, function () {
                return this;
              }),
              Object.getPrototypeOf),
            h = h && h(h(w([]))),
            p =
              (h && h !== t && c.call(h, a) && (e = h),
              (f.prototype = m.prototype = Object.create(e)));
          function v(t) {
            ["next", "throw", "return"].forEach(function (e) {
              i(t, e, function (t) {
                return this._invoke(e, t);
              });
            });
          }
          function g(r, s) {
            var e;
            this._invoke = function (n, a) {
              function t() {
                return new s(function (t, e) {
                  !(function e(t, n, a, o) {
                    var i,
                      t = l(r[t], r, n);
                    if ("throw" !== t.type)
                      return (n = (i = t.arg).value) &&
                        "object" == b(n) &&
                        c.call(n, "__await")
                        ? s.resolve(n.__await).then(
                            function (t) {
                              e("next", t, a, o);
                            },
                            function (t) {
                              e("throw", t, a, o);
                            }
                          )
                        : s.resolve(n).then(
                            function (t) {
                              (i.value = t), a(i);
                            },
                            function (t) {
                              return e("throw", t, a, o);
                            }
                          );
                    o(t.arg);
                  })(n, a, t, e);
                });
              }
              return (e = e ? e.then(t, t) : t());
            };
          }
          function $(t) {
            var e = {
              tryLoc: t[0],
            };
            1 in t && (e.catchLoc = t[1]),
              2 in t && ((e.finallyLoc = t[2]), (e.afterLoc = t[3])),
              this.tryEntries.push(e);
          }
          function y(t) {
            var e = t.completion || {};
            (e.type = "normal"), delete e.arg, (t.completion = e);
          }
          function j(t) {
            (this.tryEntries = [
              {
                tryLoc: "root",
              },
            ]),
              t.forEach($, this),
              this.reset(!0);
          }
          function w(e) {
            if (e) {
              var n,
                t = e[a];
              if (t) return t.call(e);
              if ("function" == typeof e.next) return e;
              if (!isNaN(e.length))
                return (
                  (n = -1),
                  ((t = function t() {
                    for (; ++n < e.length; )
                      if (c.call(e, n))
                        return (t.value = e[n]), (t.done = !1), t;
                    return (t.value = void 0), (t.done = !0), t;
                  }).next = t)
                );
            }
            return {
              next: _,
            };
          }
          function _() {
            return {
              value: void 0,
              done: !0,
            };
          }
          return (
            i(p, "constructor", (d.prototype = f)),
            i(f, "constructor", d),
            (d.displayName = i(f, o, "GeneratorFunction")),
            (r.isGeneratorFunction = function (t) {
              t = "function" == typeof t && t.constructor;
              return (
                !!t &&
                (t === d || "GeneratorFunction" === (t.displayName || t.name))
              );
            }),
            (r.mark = function (t) {
              return (
                Object.setPrototypeOf
                  ? Object.setPrototypeOf(t, f)
                  : ((t.__proto__ = f), i(t, o, "GeneratorFunction")),
                (t.prototype = Object.create(p)),
                t
              );
            }),
            (r.awrap = function (t) {
              return {
                __await: t,
              };
            }),
            v(g.prototype),
            i(g.prototype, n, function () {
              return this;
            }),
            (r.AsyncIterator = g),
            (r.async = function (t, e, n, a, o) {
              void 0 === o && (o = Promise);
              var i = new g(s(t, e, n, a), o);
              return r.isGeneratorFunction(e)
                ? i
                : i.next().then(function (t) {
                    return t.done ? t.value : i.next();
                  });
            }),
            v(p),
            i(p, o, "Generator"),
            i(p, a, function () {
              return this;
            }),
            i(p, "toString", function () {
              return "[object Generator]";
            }),
            (r.keys = function (n) {
              var t,
                a = [];
              for (t in n) a.push(t);
              return (
                a.reverse(),
                function t() {
                  for (; a.length; ) {
                    var e = a.pop();
                    if (e in n) return (t.value = e), (t.done = !1), t;
                  }
                  return (t.done = !0), t;
                }
              );
            }),
            (r.values = w),
            (j.prototype = {
              constructor: j,
              reset: function (t) {
                if (
                  ((this.prev = 0),
                  (this.next = 0),
                  (this.sent = this._sent = void 0),
                  (this.done = !1),
                  (this.delegate = null),
                  (this.method = "next"),
                  (this.arg = void 0),
                  this.tryEntries.forEach(y),
                  !t)
                )
                  for (var e in this)
                    "t" === e.charAt(0) &&
                      c.call(this, e) &&
                      !isNaN(+e.slice(1)) &&
                      (this[e] = void 0);
              },
              stop: function () {
                this.done = !0;
                var t = this.tryEntries[0].completion;
                if ("throw" === t.type) throw t.arg;
                return this.rval;
              },
              dispatchException: function (n) {
                if (this.done) throw n;
                var a = this;
                function t(t, e) {
                  return (
                    (i.type = "throw"),
                    (i.arg = n),
                    (a.next = t),
                    e && ((a.method = "next"), (a.arg = void 0)),
                    !!e
                  );
                }
                for (var e = this.tryEntries.length - 1; 0 <= e; --e) {
                  var o = this.tryEntries[e],
                    i = o.completion;
                  if ("root" === o.tryLoc) return t("end");
                  if (o.tryLoc <= this.prev) {
                    var r = c.call(o, "catchLoc"),
                      s = c.call(o, "finallyLoc");
                    if (r && s) {
                      if (this.prev < o.catchLoc) return t(o.catchLoc, !0);
                      if (this.prev < o.finallyLoc) return t(o.finallyLoc);
                    } else if (r) {
                      if (this.prev < o.catchLoc) return t(o.catchLoc, !0);
                    } else {
                      if (!s)
                        throw new Error(
                          "try statement without catch or finally"
                        );
                      if (this.prev < o.finallyLoc) return t(o.finallyLoc);
                    }
                  }
                }
              },
              abrupt: function (t, e) {
                for (var n = this.tryEntries.length - 1; 0 <= n; --n) {
                  var a = this.tryEntries[n];
                  if (
                    a.tryLoc <= this.prev &&
                    c.call(a, "finallyLoc") &&
                    this.prev < a.finallyLoc
                  ) {
                    var o = a;
                    break;
                  }
                }
                var i = (o =
                  o &&
                  ("break" === t || "continue" === t) &&
                  o.tryLoc <= e &&
                  e <= o.finallyLoc
                    ? null
                    : o)
                  ? o.completion
                  : {};
                return (
                  (i.type = t),
                  (i.arg = e),
                  o
                    ? ((this.method = "next"), (this.next = o.finallyLoc), u)
                    : this.complete(i)
                );
              },
              complete: function (t, e) {
                if ("throw" === t.type) throw t.arg;
                return (
                  "break" === t.type || "continue" === t.type
                    ? (this.next = t.arg)
                    : "return" === t.type
                    ? ((this.rval = this.arg = t.arg),
                      (this.method = "return"),
                      (this.next = "end"))
                    : "normal" === t.type && e && (this.next = e),
                  u
                );
              },
              finish: function (t) {
                for (var e = this.tryEntries.length - 1; 0 <= e; --e) {
                  var n = this.tryEntries[e];
                  if (n.finallyLoc === t)
                    return this.complete(n.completion, n.afterLoc), y(n), u;
                }
              },
              catch: function (t) {
                for (var e = this.tryEntries.length - 1; 0 <= e; --e) {
                  var n,
                    a,
                    o = this.tryEntries[e];
                  if (o.tryLoc === t)
                    return (
                      "throw" === (n = o.completion).type &&
                        ((a = n.arg), y(o)),
                      a
                    );
                }
                throw new Error("illegal catch attempt");
              },
              delegateYield: function (t, e, n) {
                return (
                  (this.delegate = {
                    iterator: w(t),
                    resultName: e,
                    nextLoc: n,
                  }),
                  "next" === this.method && (this.arg = void 0),
                  u
                );
              },
            }),
            r
          );
        }
        function c(t, e, n, a, o, i, r) {
          try {
            var s = t[i](r),
              c = s.value;
          } catch (t) {
            return void n(t);
          }
          s.done ? e(c) : Promise.resolve(c).then(a, o);
        }
        function a() {
          var s;
          return (
            (s = C().mark(function t(e, n) {
              var a, o, i;
              return C().wrap(function (t) {
                for (;;)
                  switch ((t.prev = t.next)) {
                    case 0:
                      return (
                        (t.next = 2),
                        fetch(
                          "https://www.jma.go.jp/bosai/forecast/data/forecast/".concat(
                            e,
                            ".json"
                          )
                        )
                      );
                    case 2:
                      return (a = t.sent), (t.next = 5), a.json();
                    case 5:
                      (a = t.sent),
                        (o = {
                          100: "맑음",
                          101: "맑음, 가끔 흐림",
                          102: "화창하지만 한때 비",
                          103: "맑지만 가끔 비",
                          104: "맑지만 가끔 눈",
                          105: "맑지만 한때 눈",
                          106: "화창하지만 한때 비 또는 눈",
                          107: "맑은 시간 비나 눈",
                          108: "맑은 시간 비나 뇌우",
                          110: "맑은 후 가끔 흐림",
                          111: "맑은 후 흐림",
                          112: "맑은 후 일시 비",
                          113: "맑은 후 가끔 비",
                          114: "맑은 후 비",
                          115: "맑은 후 일시 눈",
                          116: "맑은 뒤 가끔 눈",
                          117: "맑은 뒤 눈",
                          118: "맑은 뒤 비나 눈",
                          119: "맑은 뒤 비나 뇌우",
                          120: "맑은 아침 저녁 일시 비 ",
                          121: "맑은 아침 중 일시 비 ",
                          122: "맑은 저녁 일시 비 ",
                          123: "맑은 산을 따라 뇌우 ",
                          124: "맑은 산을 따라 눈 ",
                          125: "맑은 오후는 뇌우 ",
                          126: "맑은 낮부터 비 ",
                          127: "맑은 저녁부터 비 ",
                          128: "맑은 밤은 비 ",
                          130: "아침 내 안개 후 맑음 ",
                          131: "맑은 새벽 안개 ",
                          132: "맑은 아침 저녁 흐림 ",
                          140: "맑음 가끔 비로 천둥번개를 동반",
                          160: "맑음 한때 눈인가 비 ",
                          170: "맑음 가끔 눈인가 비 ",
                          181: "맑음 후 눈인가 비 ",
                          200: "흐림 ",
                          201: "흐림 때때로 맑음 ",
                          202: "흐림 일시 비 ",
                          203: "흐림 일시 눈 ",
                          204: "흐림 일시 눈 ",
                          205: "흐린 때때로 눈 ",
                          206: "흐린 일시 비나 눈 ",
                          207: "흐린 일시 비나 눈 ",
                          208: "흐린 일시 비나 뇌우 ",
                          209: "안개 ",
                          210: "흐린 후 가끔 맑음 ",
                          211: "흐린 후 맑음 ",
                          212: "흐린 후 일시 비 ",
                          213: "흐린 후 가끔 비 ",
                          214: "흐린 뒤 비 ",
                          215: "흐린 뒤 일시 눈 ",
                          216: "흐린 뒤 가끔 눈 ",
                          217: "흐린 뒤 눈 ",
                          218: "흐린 뒤 비나 눈 ",
                          219: "흐린 뒤 비나 뇌우 ",
                          220: "흐린 아침 저녁 일시 비 ",
                          221: "흐린 아침 중 일시 비 ",
                          222: "흐린 저녁 한때 비 ",
                          223: "흐린 낮에 가끔 맑음 ",
                          224: "흐린 낮부터 비 ",
                          225: "흐린 저녁부터 비 ",
                          226: "흐린 밤에는 비 ",
                          228: "흐린 낮부터 눈 ",
                          229: "흐린 저녁부터 눈 ",
                          230: "흐린 밤에는 눈 ",
                          231: "흐림해상해안은 안개나 이슬비 ",
                          240: "흐림 때때로 비로 천둥번개를 동반 ",
                          250: "흐림 때때로 눈으로 천둥번개를 동반 ",
                          260: "흐림 일시 눈인가 비 ",
                          270: "흐림 때때로 눈인가 비 ",
                          281: "흐림 후 눈인가 비 ",
                          300: "비 ",
                          301: "흐림 때때로 맑음 ",
                          302: "비가 가끔 그침 ",
                          303: "비가 가끔 눈 ",
                          304: "비가 오거나 눈 ",
                        }),
                        (i = a[0].timeSeries[0].areas[0].weatherCodes[0]),
                        "ts" == n
                          ? $("#conciergeText").html("날씨 ".concat(o[i], ""))
                          : "sh" == n &&
                            $("#conciergeText").html("날씨 ".concat(o[i], ""));
                    case 9:
                    case "end":
                      return t.stop();
                  }
              }, t);
            })),
            (a = function () {
              var t = this,
                r = arguments;
              return new Promise(function (e, n) {
                var a = s.apply(t, r);
                function o(t) {
                  c(a, e, n, o, i, "next", t);
                }
                function i(t) {
                  c(a, e, n, o, i, "throw", t);
                }
                o(void 0);
              });
            }).apply(this, arguments)
          );
        }
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.changeConcierge = void 0);
        n.changeConcierge = function (t, n) {
          var e = t.every(function (t) {
            return !0 === t;
          });
          if (
            ($("#conciergeText").html(""),
            $("#conciergeLink").removeClass("js-off"),
            e)
          )
            switch (Math.floor(4 * Math.random())) {
              case 0:
                $("#conciergeLink").data("id", 0),
                  $("#conciergeLink").data("target", "menu"),
                  $("#conciergeLink").addClass("js-off"),
                  "ts" == n
                    ? $("#conciergeText").html("성호형을 안을래")
                    : "sh" == n &&
                      $("#conciergeText").html("고양이한테 선택받은 기분?");
                break;
              case 1:
                // $("#conciergeLink").data("id", 0),
                //   $("#conciergeLink").data("target", "menu"),
                //   $("#conciergeLink").addClass("js-off"),
                //   !(function () {
                //     a.apply(this, arguments);
                //   })("130000", n);
                // break;
                $("#conciergeLink").data("id", 0),
                  $("#conciergeLink").data("target", "tv"),
                  "ts" == n
                    ? $("#conciergeText").html("방송 보러가기")
                    : "sh" == n && $("#conciergeText").html("방송 보러가기");
                break;
              case 2:
                $("#conciergeLink").data("id", 0),
                  $("#conciergeLink").data("target", "folder"),
                  "ts" == n
                    ? $("#conciergeText").html("배경 화면 변경하기")
                    : "sh" == n &&
                      $("#conciergeText").html("배경 화면 변경하기");
                break;
              case 3:
                $("#conciergeLink").data("id", 0),
                  $("#conciergeLink").data("target", "voice"),
                  "ts" == n
                    ? $("#conciergeText").html("MP3 들으러가기")
                    : "sh" == n && $("#conciergeText").html("MP3 들으러가기");
                break;
              default:
                $("#conciergeLink").data("id", 0),
                  $("#conciergeLink").data("target", "menu"),
                  $("#conciergeLink").addClass("js-off"),
                  "ts" == n
                    ? $("#conciergeText").html("중심을 잘 잡아줘서 땡큐입니다")
                    : "sh" == n &&
                      $("#conciergeText").html("고양이한테 선택받은 기분?");
            }
          else
            t.forEach(function (t, e) {
              t ||
                ($("#conciergeLink").data("id", e),
                $("#conciergeLink").data("target", "mailTem"),
                "ts" == n
                  ? $("#conciergeText").html("메일이 왔습니다")
                  : "sh" == n && $("#conciergeText").html("메일이 왔습니다"));
            });
        };
      },
      {},
    ],
    16: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.mailList = void 0);
        n.mailList = [
          {
            id: 0,
            condition: !1,
            status: "info",
            date: "9/4",
            from: "태산",
            title: "To. 성호",
            flag: "unread",
            text: " 의문도 모른 채 가위바위보에 참여해서 6명의 식사를 정리하는 큰 형님의 모습.. <img src='/mail/ts_01.jpg' /> <img src='/mail/ts_02.jpg' />",
          },
          {
            id: 1,
            condition: !1,
            status: "info",
            date: "8/10",
            from: "성호",
            title: "To. 태산",
            flag: "unread",
            text: "커밍홈 촬영하다 찍은 태산이 <img src='/mail/sh_01.jpg' />",
          },
        ];
      },
      {},
    ],
    17: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.newsList = void 0);
        n.newsList = [
          {
            id: 0,
            first: !0,
            genre: "top",
            title: "TITLE1",
            text: "TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1",
          },
          {
            id: 1,
            first: !1,
            genre: "top",
            title: "TITLE2",
            text: "TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1",
          },
          {
            id: 2,
            first: !1,
            genre: "game",
            title: "TITLE3",
            text: "TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1TEXT1",
          },
        ];
      },
      {},
    ],
    18: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.mailDetailMake = void 0);
        var a = t("../list/mail.js");
        n.mailDetailMake = function (t) {
          t = a.mailList[t];
          $("#detailTit span").html(t.title),
            t.cc ? $("#detailCC").html(t.cc) : $("#detailCC").html(""),
            ("sended" == t.status
              ? ($("#detailTo").html(t.from), $("#detailFrom"))
              : ($("#detailFrom").html(t.from), $("#detailTo"))
            ).html(""),
            $("#detailSub").html(t.title),
            $("#detailText").html(t.text);
        };
      },
      {
        "../list/mail.js": 16,
      },
    ],
    19: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.newsDetailMake = void 0);
        var a = t("../list/news.js");
        n.newsDetailMake = function (t) {
          t = a.newsList[t];
          $("#newsTit").html(t.title),
            $("#newsThumb").html(
              '<img src="./assets/img/news/thumb/thumb_'.concat(
                t.id,
                '.png" alt="">'
              )
            ),
            $("#newsText").html(t.text);
        };
      },
      {
        "../list/news.js": 17,
      },
    ],
    20: [
      function (t, e, n) {
        "use strict";
        t("./common/time.js"),
          t("./common/radio.js"),
          t("./common/battery.js"),
          t("./common/bar.js"),
          t("./common/changePage.js"),
          t("./common/createMail.js"),
          t("./common/setTopImg.js"),
          t("./common/setConcierge.js"),
          t("./common/modal.js"),
          t("./wallpaper/change.js");
      },
      {
        "./common/bar.js": 1,
        "./common/battery.js": 2,
        "./common/changePage.js": 3,
        "./common/createMail.js": 4,
        "./common/modal.js": 6,
        "./common/radio.js": 7,
        "./common/setConcierge.js": 10,
        "./common/setTopImg.js": 11,
        "./common/time.js": 12,
        "./wallpaper/change.js": 21,
      },
    ],
    21: [
      function (t, e, n) {
        "use strict";
        var i = t("./checkName.js");
        t("./createImg.js");
        $("#wall_make_btn").on("click", function (t) {
          var e = $('input[name="main"]:checked').val(),
            n = $('input[name="frame"]:checked').val(),
            a = $('input[name="stamp"]:checked').val(),
            o = ($('input[name="bg"]:checked').val(), ""),
            o =
              15 == a
                ? "./assets/data/wall/nostamp/"
                    .concat(e, "-")
                    .concat(n, "-1.png")
                : "./assets/data/wall/"
                    .concat(e, "/")
                    .concat(e, "-")
                    .concat(n, "-")
                    .concat(a, ".png"),
            e =
              ($("#wall_mini").html('<img src="'.concat(o, '" alt="">')),
              $('input[name="name"]').val());
          (0, i.checkName)(e),
            (0, i.checkName)(e)
              ? ($(".wall__box").removeClass("js-show"),
                $("#wall_load").addClass("js-show"),
                setTimeout(function () {
                  $(".wall__box").removeClass("js-show"),
                    $("#wall_finish").addClass("js-show");
                }, 2e3))
              : ((n = $("#wall_name_input").position()),
                $(".common__outer").scrollTop(n.top));
        }),
          $(".wall-finish__link").on("click", function (t) {
            t.preventDefault();
            t = $("#wall_cam").position();
            $(".common__outer").scrollTop(t.top);
          }),
          $(".wall-finish__share-text a").on("click", function (t) {
            t.preventDefault();
            t = $("#wall_term").position();
            $(".common__outer").scrollTop(t.top);
          }),
          $(".wall-finish__btn-retry").on("click", function (t) {
            t.preventDefault(),
              $(".wall__box").removeClass("js-show"),
              $("#wall_select").addClass("js-show");
            t = $("#wallpaper").position();
            $(".common__outer").scrollTop(t.top);
          }),
          $('input[type="radio"]').on("click", function (t) {
            var e,
              n = $(this).attr("name");
            "main" == n
              ? ((e = $("#wall_select_2").position()),
                $(".common__outer").animate(
                  {
                    scrollTop: e.top,
                  },
                  500
                ))
              : "frame" == n
              ? ((e = $("#wall_select_3").position()),
                $(".common__outer").animate(
                  {
                    scrollTop: e.top,
                  },
                  500
                ))
              : "stamp" == n
              ? ((e = $("#wall_name_input").position()),
                $(".common__outer").animate(
                  {
                    scrollTop: e.top,
                  },
                  500
                ))
              : "bg" == n &&
                ((e = $("#wall_make_btn").position()),
                $(".common__outer").animate(
                  {
                    scrollTop: e.top,
                  },
                  500
                ));
          });
      },
      {
        "./checkName.js": 22,
        "./createImg.js": 23,
      },
    ],
    22: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.checkName = void 0);
        var o = t("./ngList.js");
        n.checkName = function (e) {
          $("#wall_error").html("");
          var t = e.length,
            n =
              1 <
              o.ngList.filter(function (t) {
                return e.includes(t);
              }).length,
            a = 0 !== t && !n;
          return (
            0 === t
              ? $("#wall_error").html("※필수 항목")
              : n &&
                $("#wall_error").html(
                  "이름에 사용할 수 없는 문자가 포함되어 있습니다."
                ),
            a
          );
        };
      },
      {
        "./ngList.js": 24,
      },
    ],
    23: [],
    24: [
      function (t, e, n) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
          value: !0,
        }),
          (n.ngList = void 0);
        n.ngList = [""];
      },
      {},
    ],
  },
  {},
  [20]
);
