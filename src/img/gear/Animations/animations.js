window.OnlineWebFonts_Animations =
  window.OnlineWebFonts_Animations ||
  function (t) {
    return 'object' != typeof t
      ? this
      : {
          Config: {},
          Index: {
            Key: 'www.onlinewebfonts.com',
            Id: null,
            Data: { Config: { Width: 3, Opacity: 1, StrokeDot: !0, Sequential: !0, Display: !0, Reverse: !1, Color: '#000000', Animate: 'Linear' } },
            Svg: {},
            Path: [],
            Div: null,
            An: null,
            Dom: null,
            Pause: !1,
            Complete: null,
            Status: null,
          },
          Run: function (t) {
            this.Config = this.Index;
            var n = this.Config,
              e = n.Data;
            for (var i in e.Config) null != t.Data.Config[i] && (e.Config[i] = t.Data.Config[i]);
            return (
              (n.Id = t.Id),
              (n.Data.Line = t.Data.Line),
              (n.Data.Box = t.Data.Box),
              'function' == typeof t.Complete && (n.Complete = t.Complete),
              'function' == typeof t.Status && (n.Status = t.Status),
              this.Append().PathAppend(),
              this
            );
          },
          Play: function () {
            var t = this;
            return (
              t.Stop(),
              (t.Config.An = requestAnimationFrame(function (n) {
                t.Update(n);
              })),
              this
            );
          },
          Pause: function () {
            return this.Config.Pause || ((this.Config.Pause = !0), cancelAnimationFrame(this.Config.An)), this;
          },
          Resume: function () {
            var t = this;
            return (
              t.Config.Pause &&
                ((t.Config.Pause = !1),
                requestAnimationFrame(function (n) {
                  t.ResumeUpdate(n);
                })),
              this
            );
          },
          Stop: function () {
            return (this.Config.Div.innerHTML = ''), this.Append().PathAppend(), cancelAnimationFrame(this.Config.An), this;
          },
          ResumeUpdate: function (t) {
            var n = this,
              e = n.Config.Svg.Time.Data;
            (e.Start = t - e.Elapsed),
              requestAnimationFrame(function (t) {
                n.Update(t);
              });
          },
          Update: function (t) {
            var n = this,
              e = n.Config,
              i = e.Data,
              r = e.Svg.Time.Data;
            if (
              (0 == r.Start && (r.Start = t),
              (r.Elapsed = t - r.Start),
              (r.Progress = n.Progress(r.Total, r.Start, r.Elapsed, i.Config.Animate)),
              n.UpdatePath(),
              r.Progress < 1)
            ) {
              if (null !== e.Status) {
                var a = Math.round(100 * r.Progress);
                e.Status(99 == a ? 100 : a, e.Id);
              }
              n.Config.An = requestAnimationFrame(function (t) {
                n.Update(t);
              });
            } else null !== e.Complete && e.Complete();
          },
          UpdatePath: function () {
            for (var t = this.Config.Svg.Time.Path, n = 0; n < this.Config.Dom.length; n++) {
              var e = this.PathElapsed(n);
              (t[n].Progress = this.Progress(1, 0, e, this.Config.Data.Config.Animate)), this.SetLine(n);
            }
          },
          SetLine: function (t) {
            var n = this.Config.Svg,
              e = n.Time.Path,
              i = this.Config.Dom,
              r = e[t].Progress * n.Path.Length[t];
            if (this.Config.Data.Config.Reverse) var a = -n.Path.Length[t] + r;
            else a = n.Path.Length[t] - r;
            i[t].style.strokeDashoffset = a;
          },
          PathElapsed: function (t) {
            var n,
              e = this.Config.Svg.Time,
              i = e.Path[t];
            return (
              e.Data.Progress > i.StartPro && e.Data.Progress < i.StartPro + i.Duration
                ? (n = (e.Data.Progress - i.StartPro) / i.Duration)
                : e.Data.Progress >= i.StartPro + i.Duration
                ? (n = 1)
                : e.Data.Progress <= i.StartPro && (n = 0),
              n
            );
          },
          Progress: function (t, n, e, i) {
            var r;
            return e > 0 && e < t ? (r = i ? this.Ease[i](e, 0, 1, t) : e / t) : e >= t ? (r = 1) : e <= n && (r = 0), r;
          },
          PathAppend: function () {
            var t = this.Config,
              n = t.Data,
              e = t.Svg.Time;
            e.Path = [];
            var i = n.Config.Reverse ? e.Data.Total : 0;
            for (var r in n.Line) {
              var a = parseInt(n.Line[r].Duration),
                o = a / e.Data.Total;
              n.Config.Reverse ? (i -= a) : (i = n.Config.Sequential ? e.Data.Delay : 0);
              var u = i / e.Data.Total;
              (e.Data.Delay += a), (e.Path[r] = { Start: i, Duration: o, StartPro: u });
            }
          },
          Append: function () {
            var t = this.Config,
              n = t.Data,
              e = t.Svg,
              i = this.SVGElement();
            (e.Path = {}), (e.Time = {}), (e.Time.Data = { Start: 0, Elapsed: 0, Total: 0, Duration: 0, Progress: 0, Delay: 0 }), (e.Path.Length = []);
            var r = 0;
            for (var a in n.Line) {
              var o = {
                  'fill-opacity': '0',
                  'stroke-linecap': n.Config.StrokeDot ? 'round' : 'butt',
                  'stroke-linejoin': 'round',
                  stroke: n.Line[a].Color ? n.Line[a].Color : n.Config.Color,
                  'stroke-opacity': n.Config.StrokeDot ? n.Config.Opacity : '0',
                  'stroke-width': n.Line[a].Width ? n.Line[a].Width : n.Config.Width,
                  d: n.Line[a].Path,
                },
                u = document.createElementNS('http://www.w3.org/2000/svg', 'path');
              for (var s in o) u.setAttribute(s, o[s]);
              var f = Math.ceil(u.getTotalLength());
              (e.Path.Length[a] = f),
                u.setAttribute('style', 'stroke-dasharray:' + f + ',' + f + ';stroke-dashoffset:' + (n.Config.Display ? '0' : f) + ';'),
                i.appendChild(u),
                t.Path.push(u),
                0 == n.Line[a].Duration && (n.Line[a].Duration = this.GetPathDuration(n.Line[a].Path)),
                n.Config.Sequential ? (r += parseInt(n.Line[a].Duration)) : parseInt(n.Line[a].Duration) > r && (r = parseInt(n.Line[a].Duration));
            }
            return (e.Time.Data.Total = r), (t.Div = document.querySelector(t.Id)), t.Div.appendChild(i), (t.Dom = t.Div.children[0].childNodes), this;
          },
          GetPathDuration: function (t) {
            var n = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            return n.setAttribute('d', t), Math.ceil(n.getTotalLength());
          },
          SVGElement: function (t) {
            var n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            n.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            var e = this.Config.Data.Box.Width,
              i = this.Config.Data.Box.Height;
            return n.setAttribute('viewBox', '0 0 ' + e + ' ' + i), n;
          },
          Ease: {
            Linear: function (t, n, e, i) {
              return (e * t) / i + n;
            },
            InQuad: function (t, n, e, i) {
              return e * (t /= i) * t + n;
            },
            OutQuad: function (t, n, e, i) {
              return -e * (t /= i) * (t - 2) + n;
            },
            InOutQuad: function (t, n, e, i) {
              return (t /= i / 2) < 1 ? (e / 2) * t * t + n : (-e / 2) * (--t * (t - 2) - 1) + n;
            },
            InCubic: function (t, n, e, i) {
              return e * (t /= i) * t * t + n;
            },
            OutCubic: function (t, n, e, i) {
              return e * ((t = t / i - 1) * t * t + 1) + n;
            },
            InOutCubic: function (t, n, e, i) {
              return (t /= i / 2) < 1 ? (e / 2) * t * t * t + n : (e / 2) * ((t -= 2) * t * t + 2) + n;
            },
            InQuart: function (t, n, e, i) {
              return e * (t /= i) * t * t * t + n;
            },
            OutQuart: function (t, n, e, i) {
              return -e * ((t = t / i - 1) * t * t * t - 1) + n;
            },
            InOutQuart: function (t, n, e, i) {
              return (t /= i / 2) < 1 ? (e / 2) * t * t * t * t + n : (-e / 2) * ((t -= 2) * t * t * t - 2) + n;
            },
            InQuint: function (t, n, e, i) {
              return e * (t /= i) * t * t * t * t + n;
            },
            OutQuint: function (t, n, e, i) {
              return e * ((t = t / i - 1) * t * t * t * t + 1) + n;
            },
            InOutQuint: function (t, n, e, i) {
              return (t /= i / 2) < 1 ? (e / 2) * t * t * t * t * t + n : (e / 2) * ((t -= 2) * t * t * t * t + 2) + n;
            },
            InSine: function (t, n, e, i) {
              return -e * Math.cos((t / i) * (Math.PI / 2)) + e + n;
            },
            OutSine: function (t, n, e, i) {
              return e * Math.sin((t / i) * (Math.PI / 2)) + n;
            },
            InOutSine: function (t, n, e, i) {
              return (-e / 2) * (Math.cos((Math.PI * t) / i) - 1) + n;
            },
            InExpo: function (t, n, e, i) {
              return 0 == t ? n : e * Math.pow(2, 10 * (t / i - 1)) + n;
            },
            OutExpo: function (t, n, e, i) {
              return t == i ? n + e : e * (1 - Math.pow(2, (-10 * t) / i)) + n;
            },
            InOutExpo: function (t, n, e, i) {
              return 0 == t ? n : t == i ? n + e : (t /= i / 2) < 1 ? (e / 2) * Math.pow(2, 10 * (t - 1)) + n : (e / 2) * (2 - Math.pow(2, -10 * --t)) + n;
            },
            InCirc: function (t, n, e, i) {
              return -e * (Math.sqrt(1 - (t /= i) * t) - 1) + n;
            },
            OutCirc: function (t, n, e, i) {
              return e * Math.sqrt(1 - (t = t / i - 1) * t) + n;
            },
            InOutCirc: function (t, n, e, i) {
              return (t /= i / 2) < 1 ? (-e / 2) * (Math.sqrt(1 - t * t) - 1) + n : (e / 2) * (Math.sqrt(1 - (t -= 2) * t) + 1) + n;
            },
            InElastic: function (t, n, e, i) {
              var r = 1.70158,
                a = 0,
                o = e;
              if (0 == t) return n;
              if (1 == (t /= i)) return n + e;
              if ((a || (a = 0.3 * i), o < Math.abs(e))) {
                o = e;
                r = a / 4;
              } else r = (a / (2 * Math.PI)) * Math.asin(e / o);
              return -o * Math.pow(2, 10 * (t -= 1)) * Math.sin(((t * i - r) * (2 * Math.PI)) / a) + n;
            },
            OutElastic: function (t, n, e, i) {
              var r = 1.70158,
                a = 0,
                o = e;
              if (0 == t) return n;
              if (1 == (t /= i)) return n + e;
              if ((a || (a = 0.3 * i), o < Math.abs(e))) {
                o = e;
                r = a / 4;
              } else r = (a / (2 * Math.PI)) * Math.asin(e / o);
              return o * Math.pow(2, -10 * t) * Math.sin(((t * i - r) * (2 * Math.PI)) / a) + e + n;
            },
            InOutElastic: function (t, n, e, i) {
              var r = 1.70158,
                a = 0,
                o = e;
              if (0 == t) return n;
              if (2 == (t /= i / 2)) return n + e;
              if ((a || (a = i * (0.3 * 1.5)), o < Math.abs(e))) {
                o = e;
                r = a / 4;
              } else r = (a / (2 * Math.PI)) * Math.asin(e / o);
              return t < 1
                ? o * Math.pow(2, 10 * (t -= 1)) * Math.sin(((t * i - r) * (2 * Math.PI)) / a) * -0.5 + n
                : o * Math.pow(2, -10 * (t -= 1)) * Math.sin(((t * i - r) * (2 * Math.PI)) / a) * 0.5 + e + n;
            },
            InBack: function (t, n, e, i, r) {
              return null == r && (r = 1.70158), e * (t /= i) * t * ((r + 1) * t - r) + n;
            },
            OutBack: function (t, n, e, i, r) {
              return null == r && (r = 1.70158), e * ((t = t / i - 1) * t * ((r + 1) * t + r) + 1) + n;
            },
            InOutBack: function (t, n, e, i, r) {
              return (
                null == r && (r = 1.70158),
                (t /= i / 2) < 1 ? (e / 2) * (t * t * ((1 + (r *= 1.525)) * t - r)) + n : (e / 2) * ((t -= 2) * t * ((1 + (r *= 1.525)) * t + r) + 2) + n
              );
            },
            InBounce: function (t, n, e, i) {
              return e - this.OutBounce(i - t, 0, e, i) + n;
            },
            OutBounce: function (t, n, e, i) {
              return (t /= i) < 1 / 2.75
                ? e * (7.5625 * t * t) + n
                : t < 2 / 2.75
                ? e * (7.5625 * (t -= 1.5 / 2.75) * t + 0.75) + n
                : t < 2.5 / 2.75
                ? e * (7.5625 * (t -= 2.25 / 2.75) * t + 0.9375) + n
                : e * (7.5625 * (t -= 2.625 / 2.75) * t + 0.984375) + n;
            },
            InOutBounce: function (t, n, e, i) {
              return t < i / 2 ? 0.5 * this.InBounce(2 * t, 0, e, i) + n : 0.5 * this.OutBounce(2 * t - i, 0, e, i) + 0.5 * e + n;
            },
          },
        }.Run(t);
  };
window.OnlineWebFonts_Com =
  window.OnlineWebFonts_Com ||
  function (t) {
    return new OnlineWebFonts_Animations(t);
  };
if (typeof Object.assign != 'function') {
  Object.assign = function (e) {
    e = Object(e);
    for (var i = 1; i < arguments.length; i++) {
      var s = arguments[i];
      if (s != null) {
        for (var k in s) {
          if (Object.prototype.hasOwnProperty.call(s, k)) {
            e[k] = s[k];
          }
        }
      }
    }
    return e;
  };
}
window.__Animations = Object.assign(window.__Animations || {}, {
  524071: {
    Line: [
      {
        Path: 'M161.3,4.8c-6.6,2.4-12.1,8.5-13.1,14.7c-0.2,1.3-0.6,2.2-1.1,2.3c-0.4,0.1-2.5,1-4.6,1.9l-3.8,1.6l-1.8-1.2c-8-5-18.8-3.6-25.2,3.3c-6.2,6.6-7.1,17.3-2.1,24.5l1,1.3l-1.9,4.6l-1.8,4.6l-3.2,0.8c-14.8,4.1-19.5,22.3-8.5,33.3c2.3,2.3,6.9,4.8,9.9,5.3c1.8,0.3,1.9,0.4,3.6,4.8l1.8,4.5l-1.7,3.1c-3.1,5.9-3.3,12.4-0.4,18.4c3.5,7,11.3,11.4,19.2,10.7c3.5-0.3,8-1.8,10-3.3l1.2-1l2,1c1.1,0.5,3.1,1.4,4.6,2c2.5,0.9,2.7,1.1,2.9,3c0.6,4.4,4,9.5,8.3,12.3c4,2.6,7,3.4,12,3.2c3.6-0.1,4.8-0.4,7.6-1.7c5.6-2.6,10.3-8.5,10.9-13.8c0.2-1.9,0.4-2.1,2.9-3c1.5-0.5,3.5-1.4,4.6-2l2-1l1.2,1c2,1.5,6.4,3,10,3.3c10.2,0.9,19.2-6.3,21-16.5c0.7-4.2,0-8.4-2.2-12.6l-1.7-3.1l1.8-4.5c1.8-4.3,1.9-4.5,3.6-4.8c3.1-0.5,7.7-3,10.2-5.6c10.5-10.7,5.9-28.6-8.5-32.8l-3.6-1l-1.8-4.5l-1.8-4.5l1-1.4c3.8-5.3,4.3-13,1.4-19.5c-4.8-10.4-19.1-14.6-28.7-8.3l-1.8,1.2l-4.5-1.9l-4.5-1.9l-0.5-2.4c-1.3-5.7-5.4-10.7-10.9-13.4c-2.7-1.4-3.8-1.6-7.6-1.7C164.9,4,163.3,4.2,161.3,4.8z M170.9,15c2,0.8,4.2,2.8,5.1,4.3c0.3,0.5,0.6,2.7,0.8,4.8c0.4,4.8,1.2,5.7,6.5,7.4c2.2,0.7,6.1,2.2,8.5,3.5c6,2.9,7.4,2.9,10.1,0c1.1-1.2,2.6-2.4,3.4-2.7c2.1-0.8,6.3-0.6,8.1,0.4c4.4,2.2,6.2,7.9,4,12.5c-0.6,1.2-1.2,2.2-1.5,2.2c-0.8,0-2.9,2.6-3.2,4c-0.2,1.1,0.1,2.4,2,6c1.2,2.4,2.9,6.5,3.8,9.1c1.9,5.7,2.8,6.4,7.3,6.6c3.4,0.1,4.7,0.6,6.9,2.6c2.1,1.9,2.8,3.6,2.8,6.7c0,5.8-4.1,9.4-10.5,9.4c-3.7,0-4.8,1-6.3,6.1c-0.7,2.2-2.4,6.3-3.8,9.1c-2.3,4.7-2.5,5.1-2,6.8c0.3,1.1,1.2,2.3,2.3,3.2c2.1,1.6,3.1,3.8,3.1,6.8c0,4.4-2.5,7.7-6.7,8.8c-3.8,1-7.3,0-9.4-2.5c-2.5-3.2-4.5-3.3-10-0.4c-2.3,1.2-6.1,2.7-8.4,3.5c-5.8,1.8-7,3.1-7,7.1c0,3.7-0.8,5.7-3.1,7.7c-4.4,3.9-10.7,3.2-14-1.7c-0.8-1.2-1.2-2.7-1.5-5.6c-0.4-4.9-1-5.6-6.9-7.4c-2.2-0.7-6.1-2.3-8.4-3.5c-5.5-2.8-6.6-2.8-9.2-0.2c-2.8,2.8-4.5,3.6-7.7,3.6c-4.9,0-8.8-3.5-9.2-8.2c-0.3-3.6,0.6-5.9,2.9-7.7c1.2-0.9,2.1-2.2,2.4-3.4c0.5-1.7,0.4-2.1-1.9-6.8c-1.4-2.8-3.1-6.9-3.8-9.1c-0.7-2.1-1.7-4.3-2.2-4.8c-0.7-0.6-2.2-1-4.9-1.2c-3.1-0.3-4.3-0.6-5.8-1.6c-2.5-1.8-4-4.5-4-7.5c0-3,0.6-4.8,2.3-6.6c2-2.1,3.9-2.9,7.6-3c4.3-0.2,5.3-1,7-6.3c0.7-2.2,2.3-6.2,3.7-8.9c2.9-5.9,2.8-7-0.2-9.8c-2.4-2.2-3.3-4.2-3.3-7.2c0-5.2,4-9,9.2-9c3.3,0,4.8,0.7,7.3,3.2c2.8,2.9,4.3,2.9,10,0c2.3-1.2,6.1-2.7,8.4-3.5c5.4-1.7,6.6-2.9,6.6-7.1c0-4.6,2.2-8,6.2-9.4C166.9,14,168.7,14.1,170.9,15z',
        Duration: 0,
        Width: '3',
        Color: '#000000',
      },
      {
        Path: 'M162.7,59.4c-4.6,1-8.2,2.9-11.6,6.3c-11.6,11.5-8.4,30.7,6.2,37.8c15.5,7.5,33.5-3.9,33.6-21.2c0-6.3-2.3-11.9-7-16.5c-3.4-3.4-6.9-5.3-11.8-6.3C168.1,58.5,166.8,58.5,162.7,59.4z M171.6,69.9c2.7,0.8,5.9,3.4,7.4,6.2c4.8,8.9-1.3,19.2-11.4,19.2c-14.2,0-18.1-19.1-5.2-24.9C164.6,69.3,168.8,69.1,171.6,69.9z',
        Duration: 0,
        Width: '3',
        Color: '#000000',
      },
      {
        Path: 'M78.5,132c-4.4,1.5-8.8,4.9-10,7.6c-0.5,1.3-0.8,1.5-3.9,1.8c-3.2,0.3-3.3,0.3-5.1-1.4c-5.1-4.6-12.9-5.8-18.8-2.7c-6.4,3.3-10.1,10.5-8.8,17.5c0.6,3.2,0.5,3.3-1.6,6c-1.3,1.6-1.7,1.8-4.5,2c-3.6,0.3-7.5,2-10.2,4.3c-5.5,4.8-7.1,12.8-4,19.3c1.3,2.7,4.5,6.2,6.6,7.3c1.1,0.6,1.4,1.1,1.8,3.7l0.4,3.1l-1.8,2c-7.6,8.1-5.4,21.1,4.5,26.1c3.5,1.8,7.3,2.3,10.7,1.6c2.5-0.5,2.6-0.5,4.9,1.2c2.2,1.7,2.3,1.9,2.6,4.8c0.5,5,1.7,7.5,4.9,10.8c2.2,2.2,3.7,3.3,5.8,4.1c7.1,2.6,15.4,0,19.5-6.2c1.6-2.4,1.6-2.4,4.7-2.7c3.1-0.3,3.2-0.3,4.9,1.4c1,0.9,3.1,2.3,4.7,3.1c4.1,1.9,9.5,1.9,13.5,0c7-3.2,11.1-11.5,9.3-18.7c-0.5-2.2-0.5-2.3,1.2-4.2c0.9-1.1,1.7-2.2,1.7-2.3c0-0.2,1.5-0.5,3.3-0.6c8.7-0.6,15.2-7,15.6-15.3c0.3-6.3-2.3-11.9-7.2-14.9c-2.3-1.4-2.3-1.5-2.6-4.4c-0.2-2.9-0.2-3.1,1.4-4.8c0.9-1,2.3-3,3-4.4c1.2-2.3,1.4-3.1,1.4-7c0-5.2-0.9-7.7-4.2-11.2c-3.9-4.2-9.8-6.2-15.2-5.1l-2.8,0.5l-2.4-1.9l-2.4-1.9l-0.2-3.4c-0.6-8.3-7.1-14.7-15.5-15.2C81.8,131.5,79.6,131.7,78.5,132z M84.8,142.3c0.9,0.3,2.1,1.3,2.7,2.1c1,1.3,1.1,1.7,0.8,5.5c-0.4,4.9,0,5.6,3.9,8.2c1.5,0.9,4.2,3,5.9,4.6c2.8,2.6,3.4,2.9,5.2,2.9c1.2,0,2.7-0.4,3.7-1c3.6-2.2,8.4-0.1,9.2,4.2c0.4,2.4-1,5.2-3.3,6.3c-2.1,1-3.8,3-3.8,4.5c0,0.5,0.3,2.6,0.7,4.4c0.4,1.9,0.7,5,0.7,6.9c0,4.3,0.9,5.6,5.1,7.5c2.3,1.1,3.2,1.7,3.8,3.1c1.1,2.2,1,4.2-0.1,6.1c-1.4,2.3-4,3.3-6.7,2.6c-4.6-1.2-5.6-0.7-8.8,4c-1.3,2-3.2,4.3-4.2,5.2c-3.5,3.3-3.9,5.3-1.9,9.2c1.2,2.3,1.2,2.7,0.7,4.4c-0.8,2.8-3,4.4-5.9,4.4c-2.7,0-4.3-1.1-5.8-3.9c-1.5-2.9-2.6-3.3-8.5-2.3c-2.8,0.5-6.1,0.8-7.5,0.8c-3.1,0-5.2,1.2-6.3,3.7c-1.5,3.4-2.1,4.3-3.8,5.2c-1.9,1.1-3.4,1.1-5.2,0.2c-3.1-1.6-4.1-4.4-3-8.3c0.8-3-0.1-4.9-3.8-7.2c-1.5-1-4.3-3.1-6.1-4.8c-2.8-2.5-3.6-2.9-5.2-2.9c-1.2,0-2.3,0.4-3.2,1c-2.5,2-7.3,0.9-8.8-2c-1.6-3.1-0.2-7.2,2.8-8.5c3.1-1.3,4-4,2.8-8.8c-0.2-1.1-0.6-4-0.8-6.3c-0.4-5.1-1-6.1-4.9-7.9c-3.4-1.5-4.6-3.1-4.6-6.1c0-4.1,3.6-6.9,7.5-5.8c2.4,0.7,4.9,0.5,6-0.4c0.5-0.4,1.8-2.1,2.8-3.6c1-1.5,3-4.1,4.4-5.6c3.3-3.7,3.7-5.1,2-8.2c-2-3.8-1.3-7.3,1.7-8.9c3.4-1.8,7.2-0.5,8.7,2.8c1.4,3,3,3.6,7.9,2.8c2.1-0.3,5.5-0.8,7.8-1c3.5-0.3,4.2-0.5,5.5-1.8c0.8-0.7,1.7-2.1,1.9-3.1c0.5-2.1,2.2-3.8,4.2-4.4C82.9,141.5,83,141.5,84.8,142.3z',
        Duration: 0,
        Width: '3',
        Color: '#000000',
      },
      {
        Path: 'M64.7,173.1c-6.3,2-11,6.7-13.1,12.9c-1.3,3.9-0.9,10.1,0.9,13.8c2.9,6,8.2,10,14.8,11.2c10.1,1.8,20.3-5.7,22.2-16.3c1.4-8.2-3.4-17.1-11.2-20.8c-2.2-1.1-3.6-1.3-7.2-1.4C68.5,172.4,66,172.7,64.7,173.1z M74.2,183.6c3.6,1.8,5,4.2,5,8.5c0,4.7-3.4,8.2-8.3,8.5c-3.6,0.2-6.3-1-8.2-3.9c-1.9-2.9-2-7.2,0-10C65.1,183,70.4,181.6,74.2,183.6z',
        Duration: 0,
        Width: '3',
        Color: '#000000',
      },
    ],
    Box: { Width: '256', Height: '256' },
    Config: { Width: '3', Opacity: 1, Sequential: true, Color: '#000000', Animate: 'Linear', Reverse: false },
  },
});
