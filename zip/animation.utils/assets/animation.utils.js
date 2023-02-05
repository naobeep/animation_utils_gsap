(function () {
  const e = document.createElement('link').relList;
  if (e && e.supports && e.supports('modulepreload')) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) t(i);
  new MutationObserver(i => {
    for (const n of i)
      if (n.type === 'childList')
        for (const s of n.addedNodes)
          s.tagName === 'LINK' && s.rel === 'modulepreload' && t(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(i) {
    const n = {};
    return (
      i.integrity && (n.integrity = i.integrity),
      i.referrerpolicy && (n.referrerPolicy = i.referrerpolicy),
      i.crossorigin === 'use-credentials'
        ? (n.credentials = 'include')
        : i.crossorigin === 'anonymous'
        ? (n.credentials = 'omit')
        : (n.credentials = 'same-origin'),
      n
    );
  }
  function t(i) {
    if (i.ep) return;
    i.ep = !0;
    const n = r(i);
    fetch(i.href, n);
  }
})();
class du {
  constructor(e) {
    (this.target = document.querySelectorAll(e)), this._splitText();
  }
  _removeBlank(e) {
    let r;
    const t = [];
    for (const i of e)
      i ===
        `
` ||
        (i === ' ' && i === r) ||
        (t.push(i), (r = i));
    return t;
  }
  _splitText() {
    this.target.forEach(e => {
      var r;
      const t =
        (r = e.textContent) === null || r === void 0
          ? void 0
          : r.trim().split('');
      e.innerHTML = this._removeBlank(t).reduce(
        (i, n) => (
          (n = n === ' ' ? '&nbsp;' : n), `${i}<span class="char">${n}</span>`
        ),
        ''
      );
    });
  }
}
const pu = async () => {
    try {
      return await fetch('/anim.config.json').then(e => e.json());
    } catch {
      console.log('anim.config.jsonをルート直下に格納してください');
    }
  },
  gu = await pu(),
  mu = {
    backConfig: 4,
    effectDuration: 0.3,
    elasticConfig: [1, 0.2],
    initialTransparency: 0,
    rootMargin: 'top 80%',
    scaleDownFrom: 5,
    slowMoConfig: [0.7, 0.7],
    textAmountTime: 2,
    textDelayTime: 0.03,
    markers: !1,
    coverColor: '#6785c1',
    itemMarkers: !1,
  },
  Es = { ...mu, ...gu };
function jt(a) {
  if (a === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return a;
}
function Vo(a, e) {
  (a.prototype = Object.create(e.prototype)),
    (a.prototype.constructor = a),
    (a.__proto__ = e);
}
/*!
 * GSAP 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var _t = {
    autoSleep: 120,
    force3D: 'auto',
    nullTargetWarn: 1,
    units: { lineHeight: '' },
  },
  ui = { duration: 0.5, overwrite: !1, delay: 0 },
  As,
  Ye,
  ve,
  xt = 1e8,
  ee = 1 / xt,
  os = Math.PI * 2,
  yu = os / 4,
  vu = 0,
  $o = Math.sqrt,
  xu = Math.cos,
  bu = Math.sin,
  Me = function (e) {
    return typeof e == 'string';
  },
  _e = function (e) {
    return typeof e == 'function';
  },
  tr = function (e) {
    return typeof e == 'number';
  },
  Rs = function (e) {
    return typeof e > 'u';
  },
  qt = function (e) {
    return typeof e == 'object';
  },
  tt = function (e) {
    return e !== !1;
  },
  Uo = function () {
    return typeof window < 'u';
  },
  Qi = function (e) {
    return _e(e) || Me(e);
  },
  qo =
    (typeof ArrayBuffer == 'function' && ArrayBuffer.isView) || function () {},
  Xe = Array.isArray,
  as = /(?:-?\.?\d|\.)+/gi,
  Wo = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  Jr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  $n = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  Go = /[+-]=-?[.\d]+/,
  Ho = /[^,'"\[\]\s]+/gi,
  wu = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  oe,
  yt,
  us,
  Fs,
  dt = {},
  Tn = {},
  Ko,
  jo = function (e) {
    return (Tn = Br(e, dt)) && pt;
  },
  zs = function (e, r) {
    return console.warn(
      'Invalid property',
      e,
      'set to',
      r,
      'Missing plugin? gsap.registerPlugin()'
    );
  },
  kn = function (e, r) {
    return !r && console.warn(e);
  },
  Zo = function (e, r) {
    return (e && (dt[e] = r) && Tn && (Tn[e] = r)) || dt;
  },
  $i = function () {
    return 0;
  },
  Tu = { suppressEvents: !0, isStart: !0, kill: !1 },
  _n = { suppressEvents: !0, kill: !1 },
  ku = { suppressEvents: !0 },
  Ls = {},
  dr = [],
  ls = {},
  Qo,
  lt = {},
  Un = {},
  ro = 30,
  dn = [],
  Is = '',
  Bs = function (e) {
    var r = e[0],
      t,
      i;
    if ((qt(r) || _e(r) || (e = [e]), !(t = (r._gsap || {}).harness))) {
      for (i = dn.length; i-- && !dn[i].targetTest(r); );
      t = dn[i];
    }
    for (i = e.length; i--; )
      (e[i] && (e[i]._gsap || (e[i]._gsap = new xa(e[i], t)))) ||
        e.splice(i, 1);
    return e;
  },
  Ar = function (e) {
    return e._gsap || Bs(bt(e))[0]._gsap;
  },
  Jo = function (e, r, t) {
    return (t = e[r]) && _e(t)
      ? e[r]()
      : (Rs(t) && e.getAttribute && e.getAttribute(r)) || t;
  },
  rt = function (e, r) {
    return (e = e.split(',')).forEach(r) || e;
  },
  ge = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  Ae = function (e) {
    return Math.round(e * 1e7) / 1e7 || 0;
  },
  ii = function (e, r) {
    var t = r.charAt(0),
      i = parseFloat(r.substr(2));
    return (
      (e = parseFloat(e)),
      t === '+' ? e + i : t === '-' ? e - i : t === '*' ? e * i : e / i
    );
  },
  Su = function (e, r) {
    for (var t = r.length, i = 0; e.indexOf(r[i]) < 0 && ++i < t; );
    return i < t;
  },
  Sn = function () {
    var e = dr.length,
      r = dr.slice(0),
      t,
      i;
    for (ls = {}, dr.length = 0, t = 0; t < e; t++)
      (i = r[t]),
        i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0);
  },
  ea = function (e, r, t, i) {
    dr.length && !Ye && Sn(),
      e.render(r, t, i || (Ye && r < 0 && (e._initted || e._startAt))),
      dr.length && !Ye && Sn();
  },
  ta = function (e) {
    var r = parseFloat(e);
    return (r || r === 0) && (e + '').match(Ho).length < 2
      ? r
      : Me(e)
      ? e.trim()
      : e;
  },
  ra = function (e) {
    return e;
  },
  kt = function (e, r) {
    for (var t in r) t in e || (e[t] = r[t]);
    return e;
  },
  Pu = function (e) {
    return function (r, t) {
      for (var i in t)
        i in r || (i === 'duration' && e) || i === 'ease' || (r[i] = t[i]);
    };
  },
  Br = function (e, r) {
    for (var t in r) e[t] = r[t];
    return e;
  },
  io = function a(e, r) {
    for (var t in r)
      t !== '__proto__' &&
        t !== 'constructor' &&
        t !== 'prototype' &&
        (e[t] = qt(r[t]) ? a(e[t] || (e[t] = {}), r[t]) : r[t]);
    return e;
  },
  Pn = function (e, r) {
    var t = {},
      i;
    for (i in e) i in r || (t[i] = e[i]);
    return t;
  },
  Ei = function (e) {
    var r = e.parent || oe,
      t = e.keyframes ? Pu(Xe(e.keyframes)) : kt;
    if (tt(e.inherit))
      for (; r; ) t(e, r.vars.defaults), (r = r.parent || r._dp);
    return e;
  },
  Cu = function (e, r) {
    for (var t = e.length, i = t === r.length; i && t-- && e[t] === r[t]; );
    return t < 0;
  },
  ia = function (e, r, t, i, n) {
    t === void 0 && (t = '_first'), i === void 0 && (i = '_last');
    var s = e[i],
      o;
    if (n) for (o = r[n]; s && s[n] > o; ) s = s._prev;
    return (
      s ? ((r._next = s._next), (s._next = r)) : ((r._next = e[t]), (e[t] = r)),
      r._next ? (r._next._prev = r) : (e[i] = r),
      (r._prev = s),
      (r.parent = r._dp = e),
      r
    );
  },
  In = function (e, r, t, i) {
    t === void 0 && (t = '_first'), i === void 0 && (i = '_last');
    var n = r._prev,
      s = r._next;
    n ? (n._next = s) : e[t] === r && (e[t] = s),
      s ? (s._prev = n) : e[i] === r && (e[i] = n),
      (r._next = r._prev = r.parent = null);
  },
  mr = function (e, r) {
    e.parent && (!r || e.parent.autoRemoveChildren) && e.parent.remove(e),
      (e._act = 0);
  },
  Rr = function (e, r) {
    if (e && (!r || r._end > e._dur || r._start < 0))
      for (var t = e; t; ) (t._dirty = 1), (t = t.parent);
    return e;
  },
  Ou = function (e) {
    for (var r = e.parent; r && r.parent; )
      (r._dirty = 1), r.totalDuration(), (r = r.parent);
    return e;
  },
  fs = function (e, r, t, i) {
    return (
      e._startAt &&
      (Ye
        ? e._startAt.revert(_n)
        : (e.vars.immediateRender && !e.vars.autoRevert) ||
          e._startAt.render(r, !0, i))
    );
  },
  Mu = function a(e) {
    return !e || (e._ts && a(e.parent));
  },
  no = function (e) {
    return e._repeat ? li(e._tTime, (e = e.duration() + e._rDelay)) * e : 0;
  },
  li = function (e, r) {
    var t = Math.floor((e /= r));
    return e && t === e ? t - 1 : t;
  },
  Cn = function (e, r) {
    return (
      (e - r._start) * r._ts +
      (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur)
    );
  },
  Bn = function (e) {
    return (e._end = Ae(
      e._start + (e._tDur / Math.abs(e._ts || e._rts || ee) || 0)
    ));
  },
  Nn = function (e, r) {
    var t = e._dp;
    return (
      t &&
        t.smoothChildTiming &&
        e._ts &&
        ((e._start = Ae(
          t._time -
            (e._ts > 0
              ? r / e._ts
              : ((e._dirty ? e.totalDuration() : e._tDur) - r) / -e._ts)
        )),
        Bn(e),
        t._dirty || Rr(t, e)),
      e
    );
  },
  na = function (e, r) {
    var t;
    if (
      ((r._time || (r._initted && !r._dur)) &&
        ((t = Cn(e.rawTime(), r)),
        (!r._dur || Zi(0, r.totalDuration(), t) - r._tTime > ee) &&
          r.render(t, !0)),
      Rr(e, r)._dp && e._initted && e._time >= e._dur && e._ts)
    ) {
      if (e._dur < e.duration())
        for (t = e; t._dp; )
          t.rawTime() >= 0 && t.totalTime(t._tTime), (t = t._dp);
      e._zTime = -ee;
    }
  },
  Vt = function (e, r, t, i) {
    return (
      r.parent && mr(r),
      (r._start = Ae(
        (tr(t) ? t : t || e !== oe ? mt(e, t, r) : e._time) + r._delay
      )),
      (r._end = Ae(
        r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0)
      )),
      ia(e, r, '_first', '_last', e._sort ? '_start' : 0),
      cs(r) || (e._recent = r),
      i || na(e, r),
      e._ts < 0 && Nn(e, e._tTime),
      e
    );
  },
  sa = function (e, r) {
    return (
      (dt.ScrollTrigger || zs('scrollTrigger', r)) &&
      dt.ScrollTrigger.create(r, e)
    );
  },
  oa = function (e, r, t, i, n) {
    if ((Ys(e, r, n), !e._initted)) return 1;
    if (
      !t &&
      e._pt &&
      !Ye &&
      ((e._dur && e.vars.lazy !== !1) || (!e._dur && e.vars.lazy)) &&
      Qo !== ft.frame
    )
      return dr.push(e), (e._lazy = [n, i]), 1;
  },
  Du = function a(e) {
    var r = e.parent;
    return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || a(r));
  },
  cs = function (e) {
    var r = e.data;
    return r === 'isFromStart' || r === 'isStart';
  },
  Eu = function (e, r, t, i) {
    var n = e.ratio,
      s =
        r < 0 ||
        (!r &&
          ((!e._start && Du(e) && !(!e._initted && cs(e))) ||
            ((e._ts < 0 || e._dp._ts < 0) && !cs(e))))
          ? 0
          : 1,
      o = e._rDelay,
      u = 0,
      l,
      f,
      _;
    if (
      (o &&
        e._repeat &&
        ((u = Zi(0, e._tDur, r)),
        (f = li(u, o)),
        e._yoyo && f & 1 && (s = 1 - s),
        f !== li(e._tTime, o) &&
          ((n = 1 - s), e.vars.repeatRefresh && e._initted && e.invalidate())),
      s !== n || Ye || i || e._zTime === ee || (!r && e._zTime))
    ) {
      if (!e._initted && oa(e, r, i, t, u)) return;
      for (
        _ = e._zTime,
          e._zTime = r || (t ? ee : 0),
          t || (t = r && !_),
          e.ratio = s,
          e._from && (s = 1 - s),
          e._time = 0,
          e._tTime = u,
          l = e._pt;
        l;

      )
        l.r(s, l.d), (l = l._next);
      r < 0 && fs(e, r, t, !0),
        e._onUpdate && !t && wt(e, 'onUpdate'),
        u && e._repeat && !t && e.parent && wt(e, 'onRepeat'),
        (r >= e._tDur || r < 0) &&
          e.ratio === s &&
          (s && mr(e, 1),
          !t &&
            !Ye &&
            (wt(e, s ? 'onComplete' : 'onReverseComplete', !0),
            e._prom && e._prom()));
    } else e._zTime || (e._zTime = r);
  },
  Au = function (e, r, t) {
    var i;
    if (t > r)
      for (i = e._first; i && i._start <= t; ) {
        if (i.data === 'isPause' && i._start > r) return i;
        i = i._next;
      }
    else
      for (i = e._last; i && i._start >= t; ) {
        if (i.data === 'isPause' && i._start < r) return i;
        i = i._prev;
      }
  },
  fi = function (e, r, t, i) {
    var n = e._repeat,
      s = Ae(r) || 0,
      o = e._tTime / e._tDur;
    return (
      o && !i && (e._time *= s / e._dur),
      (e._dur = s),
      (e._tDur = n ? (n < 0 ? 1e10 : Ae(s * (n + 1) + e._rDelay * n)) : s),
      o > 0 && !i && Nn(e, (e._tTime = e._tDur * o)),
      e.parent && Bn(e),
      t || Rr(e.parent, e),
      e
    );
  },
  so = function (e) {
    return e instanceof et ? Rr(e) : fi(e, e._dur);
  },
  Ru = { _start: 0, endTime: $i, totalDuration: $i },
  mt = function a(e, r, t) {
    var i = e.labels,
      n = e._recent || Ru,
      s = e.duration() >= xt ? n.endTime(!1) : e._dur,
      o,
      u,
      l;
    return Me(r) && (isNaN(r) || r in i)
      ? ((u = r.charAt(0)),
        (l = r.substr(-1) === '%'),
        (o = r.indexOf('=')),
        u === '<' || u === '>'
          ? (o >= 0 && (r = r.replace(/=/, '')),
            (u === '<' ? n._start : n.endTime(n._repeat >= 0)) +
              (parseFloat(r.substr(1)) || 0) *
                (l ? (o < 0 ? n : t).totalDuration() / 100 : 1))
          : o < 0
          ? (r in i || (i[r] = s), i[r])
          : ((u = parseFloat(r.charAt(o - 1) + r.substr(o + 1))),
            l && t && (u = (u / 100) * (Xe(t) ? t[0] : t).totalDuration()),
            o > 1 ? a(e, r.substr(0, o - 1), t) + u : s + u))
      : r == null
      ? s
      : +r;
  },
  Ai = function (e, r, t) {
    var i = tr(r[1]),
      n = (i ? 2 : 1) + (e < 2 ? 0 : 1),
      s = r[n],
      o,
      u;
    if ((i && (s.duration = r[1]), (s.parent = t), e)) {
      for (o = s, u = t; u && !('immediateRender' in o); )
        (o = u.vars.defaults || {}), (u = tt(u.vars.inherit) && u.parent);
      (s.immediateRender = tt(o.immediateRender)),
        e < 2 ? (s.runBackwards = 1) : (s.startAt = r[n - 1]);
    }
    return new we(r[0], s, r[n + 1]);
  },
  br = function (e, r) {
    return e || e === 0 ? r(e) : r;
  },
  Zi = function (e, r, t) {
    return t < e ? e : t > r ? r : t;
  },
  Ne = function (e, r) {
    return !Me(e) || !(r = wu.exec(e)) ? '' : r[1];
  },
  Fu = function (e, r, t) {
    return br(t, function (i) {
      return Zi(e, r, i);
    });
  },
  hs = [].slice,
  aa = function (e, r) {
    return (
      e &&
      qt(e) &&
      'length' in e &&
      ((!r && !e.length) || (e.length - 1 in e && qt(e[0]))) &&
      !e.nodeType &&
      e !== yt
    );
  },
  zu = function (e, r, t) {
    return (
      t === void 0 && (t = []),
      e.forEach(function (i) {
        var n;
        return (Me(i) && !r) || aa(i, 1)
          ? (n = t).push.apply(n, bt(i))
          : t.push(i);
      }) || t
    );
  },
  bt = function (e, r, t) {
    return ve && !r && ve.selector
      ? ve.selector(e)
      : Me(e) && !t && (us || !ci())
      ? hs.call((r || Fs).querySelectorAll(e), 0)
      : Xe(e)
      ? zu(e, t)
      : aa(e)
      ? hs.call(e, 0)
      : e
      ? [e]
      : [];
  },
  _s = function (e) {
    return (
      (e = bt(e)[0] || kn('Invalid scope') || {}),
      function (r) {
        var t = e.current || e.nativeElement || e;
        return bt(
          r,
          t.querySelectorAll
            ? t
            : t === e
            ? kn('Invalid scope') || Fs.createElement('div')
            : e
        );
      }
    );
  },
  ua = function (e) {
    return e.sort(function () {
      return 0.5 - Math.random();
    });
  },
  la = function (e) {
    if (_e(e)) return e;
    var r = qt(e) ? e : { each: e },
      t = Fr(r.ease),
      i = r.from || 0,
      n = parseFloat(r.base) || 0,
      s = {},
      o = i > 0 && i < 1,
      u = isNaN(i) || o,
      l = r.axis,
      f = i,
      _ = i;
    return (
      Me(i)
        ? (f = _ = { center: 0.5, edges: 0.5, end: 1 }[i] || 0)
        : !o && u && ((f = i[0]), (_ = i[1])),
      function (h, c, p) {
        var d = (p || r).length,
          g = s[d],
          y,
          w,
          v,
          b,
          k,
          P,
          T,
          C,
          S;
        if (!g) {
          if (((S = r.grid === 'auto' ? 0 : (r.grid || [1, xt])[1]), !S)) {
            for (
              T = -xt;
              T < (T = p[S++].getBoundingClientRect().left) && S < d;

            );
            S--;
          }
          for (
            g = s[d] = [],
              y = u ? Math.min(S, d) * f - 0.5 : i % S,
              w = S === xt ? 0 : u ? (d * _) / S - 0.5 : (i / S) | 0,
              T = 0,
              C = xt,
              P = 0;
            P < d;
            P++
          )
            (v = (P % S) - y),
              (b = w - ((P / S) | 0)),
              (g[P] = k = l ? Math.abs(l === 'y' ? b : v) : $o(v * v + b * b)),
              k > T && (T = k),
              k < C && (C = k);
          i === 'random' && ua(g),
            (g.max = T - C),
            (g.min = C),
            (g.v = d =
              (parseFloat(r.amount) ||
                parseFloat(r.each) *
                  (S > d
                    ? d - 1
                    : l
                    ? l === 'y'
                      ? d / S
                      : S
                    : Math.max(S, d / S)) ||
                0) * (i === 'edges' ? -1 : 1)),
            (g.b = d < 0 ? n - d : n),
            (g.u = Ne(r.amount || r.each) || 0),
            (t = t && d < 0 ? ma(t) : t);
        }
        return (
          (d = (g[h] - g.min) / g.max || 0),
          Ae(g.b + (t ? t(d) : d) * g.v) + g.u
        );
      }
    );
  },
  ds = function (e) {
    var r = Math.pow(10, ((e + '').split('.')[1] || '').length);
    return function (t) {
      var i = Ae(Math.round(parseFloat(t) / e) * e * r);
      return (i - (i % 1)) / r + (tr(t) ? 0 : Ne(t));
    };
  },
  fa = function (e, r) {
    var t = Xe(e),
      i,
      n;
    return (
      !t &&
        qt(e) &&
        ((i = t = e.radius || xt),
        e.values
          ? ((e = bt(e.values)), (n = !tr(e[0])) && (i *= i))
          : (e = ds(e.increment))),
      br(
        r,
        t
          ? _e(e)
            ? function (s) {
                return (n = e(s)), Math.abs(n - s) <= i ? n : s;
              }
            : function (s) {
                for (
                  var o = parseFloat(n ? s.x : s),
                    u = parseFloat(n ? s.y : 0),
                    l = xt,
                    f = 0,
                    _ = e.length,
                    h,
                    c;
                  _--;

                )
                  n
                    ? ((h = e[_].x - o), (c = e[_].y - u), (h = h * h + c * c))
                    : (h = Math.abs(e[_] - o)),
                    h < l && ((l = h), (f = _));
                return (
                  (f = !i || l <= i ? e[f] : s),
                  n || f === s || tr(s) ? f : f + Ne(s)
                );
              }
          : ds(e)
      )
    );
  },
  ca = function (e, r, t, i) {
    return br(Xe(e) ? !r : t === !0 ? !!(t = 0) : !i, function () {
      return Xe(e)
        ? e[~~(Math.random() * e.length)]
        : (t = t || 1e-5) &&
            (i = t < 1 ? Math.pow(10, (t + '').length - 2) : 1) &&
            Math.floor(
              Math.round((e - t / 2 + Math.random() * (r - e + t * 0.99)) / t) *
                t *
                i
            ) / i;
    });
  },
  Lu = function () {
    for (var e = arguments.length, r = new Array(e), t = 0; t < e; t++)
      r[t] = arguments[t];
    return function (i) {
      return r.reduce(function (n, s) {
        return s(n);
      }, i);
    };
  },
  Iu = function (e, r) {
    return function (t) {
      return e(parseFloat(t)) + (r || Ne(t));
    };
  },
  Bu = function (e, r, t) {
    return _a(e, r, 0, 1, t);
  },
  ha = function (e, r, t) {
    return br(t, function (i) {
      return e[~~r(i)];
    });
  },
  Nu = function a(e, r, t) {
    var i = r - e;
    return Xe(e)
      ? ha(e, a(0, e.length), r)
      : br(t, function (n) {
          return ((i + ((n - e) % i)) % i) + e;
        });
  },
  Yu = function a(e, r, t) {
    var i = r - e,
      n = i * 2;
    return Xe(e)
      ? ha(e, a(0, e.length - 1), r)
      : br(t, function (s) {
          return (s = (n + ((s - e) % n)) % n || 0), e + (s > i ? n - s : s);
        });
  },
  Ui = function (e) {
    for (var r = 0, t = '', i, n, s, o; ~(i = e.indexOf('random(', r)); )
      (s = e.indexOf(')', i)),
        (o = e.charAt(i + 7) === '['),
        (n = e.substr(i + 7, s - i - 7).match(o ? Ho : as)),
        (t +=
          e.substr(r, i - r) + ca(o ? n : +n[0], o ? 0 : +n[1], +n[2] || 1e-5)),
        (r = s + 1);
    return t + e.substr(r, e.length - r);
  },
  _a = function (e, r, t, i, n) {
    var s = r - e,
      o = i - t;
    return br(n, function (u) {
      return t + (((u - e) / s) * o || 0);
    });
  },
  Xu = function a(e, r, t, i) {
    var n = isNaN(e + r)
      ? 0
      : function (c) {
          return (1 - c) * e + c * r;
        };
    if (!n) {
      var s = Me(e),
        o = {},
        u,
        l,
        f,
        _,
        h;
      if ((t === !0 && (i = 1) && (t = null), s))
        (e = { p: e }), (r = { p: r });
      else if (Xe(e) && !Xe(r)) {
        for (f = [], _ = e.length, h = _ - 2, l = 1; l < _; l++)
          f.push(a(e[l - 1], e[l]));
        _--,
          (n = function (p) {
            p *= _;
            var d = Math.min(h, ~~p);
            return f[d](p - d);
          }),
          (t = r);
      } else i || (e = Br(Xe(e) ? [] : {}, e));
      if (!f) {
        for (u in r) Ns.call(o, e, u, 'get', r[u]);
        n = function (p) {
          return $s(p, o) || (s ? e.p : e);
        };
      }
    }
    return br(t, n);
  },
  oo = function (e, r, t) {
    var i = e.labels,
      n = xt,
      s,
      o,
      u;
    for (s in i)
      (o = i[s] - r),
        o < 0 == !!t && o && n > (o = Math.abs(o)) && ((u = s), (n = o));
    return u;
  },
  wt = function (e, r, t) {
    var i = e.vars,
      n = i[r],
      s = ve,
      o = e._ctx,
      u,
      l,
      f;
    if (n)
      return (
        (u = i[r + 'Params']),
        (l = i.callbackScope || e),
        t && dr.length && Sn(),
        o && (ve = o),
        (f = u ? n.apply(l, u) : n.call(l)),
        (ve = s),
        f
      );
  },
  Pi = function (e) {
    return (
      mr(e),
      e.scrollTrigger && e.scrollTrigger.kill(!!Ye),
      e.progress() < 1 && wt(e, 'onInterrupt'),
      e
    );
  },
  ei,
  Vu = function (e) {
    e = (!e.name && e.default) || e;
    var r = e.name,
      t = _e(e),
      i =
        r && !t && e.init
          ? function () {
              this._props = [];
            }
          : e,
      n = { init: $i, render: $s, add: Ns, kill: nl, modifier: il, rawVars: 0 },
      s = { targetTest: 0, get: 0, getSetter: Vs, aliases: {}, register: 0 };
    if ((ci(), e !== i)) {
      if (lt[r]) return;
      kt(i, kt(Pn(e, n), s)),
        Br(i.prototype, Br(n, Pn(e, s))),
        (lt[(i.prop = r)] = i),
        e.targetTest && (dn.push(i), (Ls[r] = 1)),
        (r =
          (r === 'css' ? 'CSS' : r.charAt(0).toUpperCase() + r.substr(1)) +
          'Plugin');
    }
    Zo(r, i), e.register && e.register(pt, i, it);
  },
  J = 255,
  Ci = {
    aqua: [0, J, J],
    lime: [0, J, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, J],
    navy: [0, 0, 128],
    white: [J, J, J],
    olive: [128, 128, 0],
    yellow: [J, J, 0],
    orange: [J, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [J, 0, 0],
    pink: [J, 192, 203],
    cyan: [0, J, J],
    transparent: [J, J, J, 0],
  },
  qn = function (e, r, t) {
    return (
      (e += e < 0 ? 1 : e > 1 ? -1 : 0),
      ((e * 6 < 1
        ? r + (t - r) * e * 6
        : e < 0.5
        ? t
        : e * 3 < 2
        ? r + (t - r) * (2 / 3 - e) * 6
        : r) *
        J +
        0.5) |
        0
    );
  },
  da = function (e, r, t) {
    var i = e ? (tr(e) ? [e >> 16, (e >> 8) & J, e & J] : 0) : Ci.black,
      n,
      s,
      o,
      u,
      l,
      f,
      _,
      h,
      c,
      p;
    if (!i) {
      if ((e.substr(-1) === ',' && (e = e.substr(0, e.length - 1)), Ci[e]))
        i = Ci[e];
      else if (e.charAt(0) === '#') {
        if (
          (e.length < 6 &&
            ((n = e.charAt(1)),
            (s = e.charAt(2)),
            (o = e.charAt(3)),
            (e =
              '#' +
              n +
              n +
              s +
              s +
              o +
              o +
              (e.length === 5 ? e.charAt(4) + e.charAt(4) : ''))),
          e.length === 9)
        )
          return (
            (i = parseInt(e.substr(1, 6), 16)),
            [i >> 16, (i >> 8) & J, i & J, parseInt(e.substr(7), 16) / 255]
          );
        (e = parseInt(e.substr(1), 16)), (i = [e >> 16, (e >> 8) & J, e & J]);
      } else if (e.substr(0, 3) === 'hsl') {
        if (((i = p = e.match(as)), !r))
          (u = (+i[0] % 360) / 360),
            (l = +i[1] / 100),
            (f = +i[2] / 100),
            (s = f <= 0.5 ? f * (l + 1) : f + l - f * l),
            (n = f * 2 - s),
            i.length > 3 && (i[3] *= 1),
            (i[0] = qn(u + 1 / 3, n, s)),
            (i[1] = qn(u, n, s)),
            (i[2] = qn(u - 1 / 3, n, s));
        else if (~e.indexOf('='))
          return (i = e.match(Wo)), t && i.length < 4 && (i[3] = 1), i;
      } else i = e.match(as) || Ci.transparent;
      i = i.map(Number);
    }
    return (
      r &&
        !p &&
        ((n = i[0] / J),
        (s = i[1] / J),
        (o = i[2] / J),
        (_ = Math.max(n, s, o)),
        (h = Math.min(n, s, o)),
        (f = (_ + h) / 2),
        _ === h
          ? (u = l = 0)
          : ((c = _ - h),
            (l = f > 0.5 ? c / (2 - _ - h) : c / (_ + h)),
            (u =
              _ === n
                ? (s - o) / c + (s < o ? 6 : 0)
                : _ === s
                ? (o - n) / c + 2
                : (n - s) / c + 4),
            (u *= 60)),
        (i[0] = ~~(u + 0.5)),
        (i[1] = ~~(l * 100 + 0.5)),
        (i[2] = ~~(f * 100 + 0.5))),
      t && i.length < 4 && (i[3] = 1),
      i
    );
  },
  pa = function (e) {
    var r = [],
      t = [],
      i = -1;
    return (
      e.split(pr).forEach(function (n) {
        var s = n.match(Jr) || [];
        r.push.apply(r, s), t.push((i += s.length + 1));
      }),
      (r.c = t),
      r
    );
  },
  ao = function (e, r, t) {
    var i = '',
      n = (e + i).match(pr),
      s = r ? 'hsla(' : 'rgba(',
      o = 0,
      u,
      l,
      f,
      _;
    if (!n) return e;
    if (
      ((n = n.map(function (h) {
        return (
          (h = da(h, r, 1)) &&
          s +
            (r ? h[0] + ',' + h[1] + '%,' + h[2] + '%,' + h[3] : h.join(',')) +
            ')'
        );
      })),
      t && ((f = pa(e)), (u = t.c), u.join(i) !== f.c.join(i)))
    )
      for (l = e.replace(pr, '1').split(Jr), _ = l.length - 1; o < _; o++)
        i +=
          l[o] +
          (~u.indexOf(o)
            ? n.shift() || s + '0,0,0,0)'
            : (f.length ? f : n.length ? n : t).shift());
    if (!l)
      for (l = e.split(pr), _ = l.length - 1; o < _; o++) i += l[o] + n[o];
    return i + l[_];
  },
  pr = (function () {
    var a =
        '(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b',
      e;
    for (e in Ci) a += '|' + e + '\\b';
    return new RegExp(a + ')', 'gi');
  })(),
  $u = /hsl[a]?\(/,
  ga = function (e) {
    var r = e.join(' '),
      t;
    if (((pr.lastIndex = 0), pr.test(r)))
      return (
        (t = $u.test(r)),
        (e[1] = ao(e[1], t)),
        (e[0] = ao(e[0], t, pa(e[1]))),
        !0
      );
  },
  qi,
  ft = (function () {
    var a = Date.now,
      e = 500,
      r = 33,
      t = a(),
      i = t,
      n = 1e3 / 240,
      s = n,
      o = [],
      u,
      l,
      f,
      _,
      h,
      c,
      p = function d(g) {
        var y = a() - i,
          w = g === !0,
          v,
          b,
          k,
          P;
        if (
          (y > e && (t += y - r),
          (i += y),
          (k = i - t),
          (v = k - s),
          (v > 0 || w) &&
            ((P = ++_.frame),
            (h = k - _.time * 1e3),
            (_.time = k = k / 1e3),
            (s += v + (v >= n ? 4 : n - v)),
            (b = 1)),
          w || (u = l(d)),
          b)
        )
          for (c = 0; c < o.length; c++) o[c](k, h, P, g);
      };
    return (
      (_ = {
        time: 0,
        frame: 0,
        tick: function () {
          p(!0);
        },
        deltaRatio: function (g) {
          return h / (1e3 / (g || 60));
        },
        wake: function () {
          Ko &&
            (!us &&
              Uo() &&
              ((yt = us = window),
              (Fs = yt.document || {}),
              (dt.gsap = pt),
              (yt.gsapVersions || (yt.gsapVersions = [])).push(pt.version),
              jo(Tn || yt.GreenSockGlobals || (!yt.gsap && yt) || {}),
              (f = yt.requestAnimationFrame)),
            u && _.sleep(),
            (l =
              f ||
              function (g) {
                return setTimeout(g, (s - _.time * 1e3 + 1) | 0);
              }),
            (qi = 1),
            p(2));
        },
        sleep: function () {
          (f ? yt.cancelAnimationFrame : clearTimeout)(u), (qi = 0), (l = $i);
        },
        lagSmoothing: function (g, y) {
          (e = g || 1 / 0), (r = Math.min(y || 33, e));
        },
        fps: function (g) {
          (n = 1e3 / (g || 240)), (s = _.time * 1e3 + n);
        },
        add: function (g, y, w) {
          var v = y
            ? function (b, k, P, T) {
                g(b, k, P, T), _.remove(v);
              }
            : g;
          return _.remove(g), o[w ? 'unshift' : 'push'](v), ci(), v;
        },
        remove: function (g, y) {
          ~(y = o.indexOf(g)) && o.splice(y, 1) && c >= y && c--;
        },
        _listeners: o,
      }),
      _
    );
  })(),
  ci = function () {
    return !qi && ft.wake();
  },
  W = {},
  Uu = /^[\d.\-M][\d.\-,\s]/,
  qu = /["']/g,
  Wu = function (e) {
    for (
      var r = {},
        t = e.substr(1, e.length - 3).split(':'),
        i = t[0],
        n = 1,
        s = t.length,
        o,
        u,
        l;
      n < s;
      n++
    )
      (u = t[n]),
        (o = n !== s - 1 ? u.lastIndexOf(',') : u.length),
        (l = u.substr(0, o)),
        (r[i] = isNaN(l) ? l.replace(qu, '').trim() : +l),
        (i = u.substr(o + 1).trim());
    return r;
  },
  Gu = function (e) {
    var r = e.indexOf('(') + 1,
      t = e.indexOf(')'),
      i = e.indexOf('(', r);
    return e.substring(r, ~i && i < t ? e.indexOf(')', t + 1) : t);
  },
  Hu = function (e) {
    var r = (e + '').split('('),
      t = W[r[0]];
    return t && r.length > 1 && t.config
      ? t.config.apply(
          null,
          ~e.indexOf('{') ? [Wu(r[1])] : Gu(e).split(',').map(ta)
        )
      : W._CE && Uu.test(e)
      ? W._CE('', e)
      : t;
  },
  ma = function (e) {
    return function (r) {
      return 1 - e(1 - r);
    };
  },
  ya = function a(e, r) {
    for (var t = e._first, i; t; )
      t instanceof et
        ? a(t, r)
        : t.vars.yoyoEase &&
          (!t._yoyo || !t._repeat) &&
          t._yoyo !== r &&
          (t.timeline
            ? a(t.timeline, r)
            : ((i = t._ease),
              (t._ease = t._yEase),
              (t._yEase = i),
              (t._yoyo = r))),
        (t = t._next);
  },
  Fr = function (e, r) {
    return (e && (_e(e) ? e : W[e] || Hu(e))) || r;
  },
  $r = function (e, r, t, i) {
    t === void 0 &&
      (t = function (u) {
        return 1 - r(1 - u);
      }),
      i === void 0 &&
        (i = function (u) {
          return u < 0.5 ? r(u * 2) / 2 : 1 - r((1 - u) * 2) / 2;
        });
    var n = { easeIn: r, easeOut: t, easeInOut: i },
      s;
    return (
      rt(e, function (o) {
        (W[o] = dt[o] = n), (W[(s = o.toLowerCase())] = t);
        for (var u in n)
          W[
            s + (u === 'easeIn' ? '.in' : u === 'easeOut' ? '.out' : '.inOut')
          ] = W[o + '.' + u] = n[u];
      }),
      n
    );
  },
  va = function (e) {
    return function (r) {
      return r < 0.5 ? (1 - e(1 - r * 2)) / 2 : 0.5 + e((r - 0.5) * 2) / 2;
    };
  },
  Wn = function a(e, r, t) {
    var i = r >= 1 ? r : 1,
      n = (t || (e ? 0.3 : 0.45)) / (r < 1 ? r : 1),
      s = (n / os) * (Math.asin(1 / i) || 0),
      o = function (f) {
        return f === 1 ? 1 : i * Math.pow(2, -10 * f) * bu((f - s) * n) + 1;
      },
      u =
        e === 'out'
          ? o
          : e === 'in'
          ? function (l) {
              return 1 - o(1 - l);
            }
          : va(o);
    return (
      (n = os / n),
      (u.config = function (l, f) {
        return a(e, l, f);
      }),
      u
    );
  },
  Gn = function a(e, r) {
    r === void 0 && (r = 1.70158);
    var t = function (s) {
        return s ? --s * s * ((r + 1) * s + r) + 1 : 0;
      },
      i =
        e === 'out'
          ? t
          : e === 'in'
          ? function (n) {
              return 1 - t(1 - n);
            }
          : va(t);
    return (
      (i.config = function (n) {
        return a(e, n);
      }),
      i
    );
  };
rt('Linear,Quad,Cubic,Quart,Quint,Strong', function (a, e) {
  var r = e < 5 ? e + 1 : e;
  $r(
    a + ',Power' + (r - 1),
    e
      ? function (t) {
          return Math.pow(t, r);
        }
      : function (t) {
          return t;
        },
    function (t) {
      return 1 - Math.pow(1 - t, r);
    },
    function (t) {
      return t < 0.5
        ? Math.pow(t * 2, r) / 2
        : 1 - Math.pow((1 - t) * 2, r) / 2;
    }
  );
});
W.Linear.easeNone = W.none = W.Linear.easeIn;
$r('Elastic', Wn('in'), Wn('out'), Wn());
(function (a, e) {
  var r = 1 / e,
    t = 2 * r,
    i = 2.5 * r,
    n = function (o) {
      return o < r
        ? a * o * o
        : o < t
        ? a * Math.pow(o - 1.5 / e, 2) + 0.75
        : o < i
        ? a * (o -= 2.25 / e) * o + 0.9375
        : a * Math.pow(o - 2.625 / e, 2) + 0.984375;
    };
  $r(
    'Bounce',
    function (s) {
      return 1 - n(1 - s);
    },
    n
  );
})(7.5625, 2.75);
$r('Expo', function (a) {
  return a ? Math.pow(2, 10 * (a - 1)) : 0;
});
$r('Circ', function (a) {
  return -($o(1 - a * a) - 1);
});
$r('Sine', function (a) {
  return a === 1 ? 1 : -xu(a * yu) + 1;
});
$r('Back', Gn('in'), Gn('out'), Gn());
W.SteppedEase =
  W.steps =
  dt.SteppedEase =
    {
      config: function (e, r) {
        e === void 0 && (e = 1);
        var t = 1 / e,
          i = e + (r ? 0 : 1),
          n = r ? 1 : 0,
          s = 1 - ee;
        return function (o) {
          return (((i * Zi(0, s, o)) | 0) + n) * t;
        };
      },
    };
ui.ease = W['quad.out'];
rt(
  'onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt',
  function (a) {
    return (Is += a + ',' + a + 'Params,');
  }
);
var xa = function (e, r) {
    (this.id = vu++),
      (e._gsap = this),
      (this.target = e),
      (this.harness = r),
      (this.get = r ? r.get : Jo),
      (this.set = r ? r.getSetter : Vs);
  },
  hi = (function () {
    function a(r) {
      (this.vars = r),
        (this._delay = +r.delay || 0),
        (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) &&
          ((this._rDelay = r.repeatDelay || 0),
          (this._yoyo = !!r.yoyo || !!r.yoyoEase)),
        (this._ts = 1),
        fi(this, +r.duration, 1, 1),
        (this.data = r.data),
        ve && ((this._ctx = ve), ve.data.push(this)),
        qi || ft.wake();
    }
    var e = a.prototype;
    return (
      (e.delay = function (t) {
        return t || t === 0
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + t - this._delay),
            (this._delay = t),
            this)
          : this._delay;
      }),
      (e.duration = function (t) {
        return arguments.length
          ? this.totalDuration(
              this._repeat > 0 ? t + (t + this._rDelay) * this._repeat : t
            )
          : this.totalDuration() && this._dur;
      }),
      (e.totalDuration = function (t) {
        return arguments.length
          ? ((this._dirty = 0),
            fi(
              this,
              this._repeat < 0
                ? t
                : (t - this._repeat * this._rDelay) / (this._repeat + 1)
            ))
          : this._tDur;
      }),
      (e.totalTime = function (t, i) {
        if ((ci(), !arguments.length)) return this._tTime;
        var n = this._dp;
        if (n && n.smoothChildTiming && this._ts) {
          for (Nn(this, t), !n._dp || n.parent || na(n, this); n && n.parent; )
            n.parent._time !==
              n._start +
                (n._ts >= 0
                  ? n._tTime / n._ts
                  : (n.totalDuration() - n._tTime) / -n._ts) &&
              n.totalTime(n._tTime, !0),
              (n = n.parent);
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && t < this._tDur) ||
              (this._ts < 0 && t > 0) ||
              (!this._tDur && !t)) &&
            Vt(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== t ||
            (!this._dur && !i) ||
            (this._initted && Math.abs(this._zTime) === ee) ||
            (!t && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = t), ea(this, t, i)),
          this
        );
      }),
      (e.time = function (t, i) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), t + no(this)) %
                (this._dur + this._rDelay) || (t ? this._dur : 0),
              i
            )
          : this._time;
      }),
      (e.totalProgress = function (t, i) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * t, i)
          : this.totalDuration()
          ? Math.min(1, this._tTime / this._tDur)
          : this.ratio;
      }),
      (e.progress = function (t, i) {
        return arguments.length
          ? this.totalTime(
              this.duration() *
                (this._yoyo && !(this.iteration() & 1) ? 1 - t : t) +
                no(this),
              i
            )
          : this.duration()
          ? Math.min(1, this._time / this._dur)
          : this.ratio;
      }),
      (e.iteration = function (t, i) {
        var n = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (t - 1) * n, i)
          : this._repeat
          ? li(this._tTime, n) + 1
          : 1;
      }),
      (e.timeScale = function (t) {
        if (!arguments.length) return this._rts === -ee ? 0 : this._rts;
        if (this._rts === t) return this;
        var i =
          this.parent && this._ts ? Cn(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +t || 0),
          (this._ts = this._ps || t === -ee ? 0 : this._rts),
          this.totalTime(Zi(-this._delay, this._tDur, i), !0),
          Bn(this),
          Ou(this)
        );
      }),
      (e.paused = function (t) {
        return arguments.length
          ? (this._ps !== t &&
              ((this._ps = t),
              t
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (ci(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    this.progress() === 1 &&
                      Math.abs(this._zTime) !== ee &&
                      (this._tTime -= ee)
                  ))),
            this)
          : this._ps;
      }),
      (e.startTime = function (t) {
        if (arguments.length) {
          this._start = t;
          var i = this.parent || this._dp;
          return (
            i && (i._sort || !this.parent) && Vt(i, this, t - this._delay), this
          );
        }
        return this._start;
      }),
      (e.endTime = function (t) {
        return (
          this._start +
          (tt(t) ? this.totalDuration() : this.duration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (e.rawTime = function (t) {
        var i = this.parent || this._dp;
        return i
          ? t &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
            ? Cn(i.rawTime(t), this)
            : this._tTime
          : this._tTime;
      }),
      (e.revert = function (t) {
        t === void 0 && (t = ku);
        var i = Ye;
        return (
          (Ye = t),
          (this._initted || this._startAt) &&
            (this.timeline && this.timeline.revert(t),
            this.totalTime(-0.01, t.suppressEvents)),
          this.data !== 'nested' && t.kill !== !1 && this.kill(),
          (Ye = i),
          this
        );
      }),
      (e.globalTime = function (t) {
        for (var i = this, n = arguments.length ? t : i.rawTime(); i; )
          (n = i._start + n / (i._ts || 1)), (i = i._dp);
        return !this.parent && this._sat
          ? this._sat.vars.immediateRender
            ? -1
            : this._sat.globalTime(t)
          : n;
      }),
      (e.repeat = function (t) {
        return arguments.length
          ? ((this._repeat = t === 1 / 0 ? -2 : t), so(this))
          : this._repeat === -2
          ? 1 / 0
          : this._repeat;
      }),
      (e.repeatDelay = function (t) {
        if (arguments.length) {
          var i = this._time;
          return (this._rDelay = t), so(this), i ? this.time(i) : this;
        }
        return this._rDelay;
      }),
      (e.yoyo = function (t) {
        return arguments.length ? ((this._yoyo = t), this) : this._yoyo;
      }),
      (e.seek = function (t, i) {
        return this.totalTime(mt(this, t), tt(i));
      }),
      (e.restart = function (t, i) {
        return this.play().totalTime(t ? -this._delay : 0, tt(i));
      }),
      (e.play = function (t, i) {
        return t != null && this.seek(t, i), this.reversed(!1).paused(!1);
      }),
      (e.reverse = function (t, i) {
        return (
          t != null && this.seek(t || this.totalDuration(), i),
          this.reversed(!0).paused(!1)
        );
      }),
      (e.pause = function (t, i) {
        return t != null && this.seek(t, i), this.paused(!0);
      }),
      (e.resume = function () {
        return this.paused(!1);
      }),
      (e.reversed = function (t) {
        return arguments.length
          ? (!!t !== this.reversed() &&
              this.timeScale(-this._rts || (t ? -ee : 0)),
            this)
          : this._rts < 0;
      }),
      (e.invalidate = function () {
        return (this._initted = this._act = 0), (this._zTime = -ee), this;
      }),
      (e.isActive = function () {
        var t = this.parent || this._dp,
          i = this._start,
          n;
        return !!(
          !t ||
          (this._ts &&
            this._initted &&
            t.isActive() &&
            (n = t.rawTime(!0)) >= i &&
            n < this.endTime(!0) - ee)
        );
      }),
      (e.eventCallback = function (t, i, n) {
        var s = this.vars;
        return arguments.length > 1
          ? (i
              ? ((s[t] = i),
                n && (s[t + 'Params'] = n),
                t === 'onUpdate' && (this._onUpdate = i))
              : delete s[t],
            this)
          : s[t];
      }),
      (e.then = function (t) {
        var i = this;
        return new Promise(function (n) {
          var s = _e(t) ? t : ra,
            o = function () {
              var l = i.then;
              (i.then = null),
                _e(s) && (s = s(i)) && (s.then || s === i) && (i.then = l),
                n(s),
                (i.then = l);
            };
          (i._initted && i.totalProgress() === 1 && i._ts >= 0) ||
          (!i._tTime && i._ts < 0)
            ? o()
            : (i._prom = o);
        });
      }),
      (e.kill = function () {
        Pi(this);
      }),
      a
    );
  })();
kt(hi.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -ee,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var et = (function (a) {
  Vo(e, a);
  function e(t, i) {
    var n;
    return (
      t === void 0 && (t = {}),
      (n = a.call(this, t) || this),
      (n.labels = {}),
      (n.smoothChildTiming = !!t.smoothChildTiming),
      (n.autoRemoveChildren = !!t.autoRemoveChildren),
      (n._sort = tt(t.sortChildren)),
      oe && Vt(t.parent || oe, jt(n), i),
      t.reversed && n.reverse(),
      t.paused && n.paused(!0),
      t.scrollTrigger && sa(jt(n), t.scrollTrigger),
      n
    );
  }
  var r = e.prototype;
  return (
    (r.to = function (i, n, s) {
      return Ai(0, arguments, this), this;
    }),
    (r.from = function (i, n, s) {
      return Ai(1, arguments, this), this;
    }),
    (r.fromTo = function (i, n, s, o) {
      return Ai(2, arguments, this), this;
    }),
    (r.set = function (i, n, s) {
      return (
        (n.duration = 0),
        (n.parent = this),
        Ei(n).repeatDelay || (n.repeat = 0),
        (n.immediateRender = !!n.immediateRender),
        new we(i, n, mt(this, s), 1),
        this
      );
    }),
    (r.call = function (i, n, s) {
      return Vt(this, we.delayedCall(0, i, n), s);
    }),
    (r.staggerTo = function (i, n, s, o, u, l, f) {
      return (
        (s.duration = n),
        (s.stagger = s.stagger || o),
        (s.onComplete = l),
        (s.onCompleteParams = f),
        (s.parent = this),
        new we(i, s, mt(this, u)),
        this
      );
    }),
    (r.staggerFrom = function (i, n, s, o, u, l, f) {
      return (
        (s.runBackwards = 1),
        (Ei(s).immediateRender = tt(s.immediateRender)),
        this.staggerTo(i, n, s, o, u, l, f)
      );
    }),
    (r.staggerFromTo = function (i, n, s, o, u, l, f, _) {
      return (
        (o.startAt = s),
        (Ei(o).immediateRender = tt(o.immediateRender)),
        this.staggerTo(i, n, o, u, l, f, _)
      );
    }),
    (r.render = function (i, n, s) {
      var o = this._time,
        u = this._dirty ? this.totalDuration() : this._tDur,
        l = this._dur,
        f = i <= 0 ? 0 : Ae(i),
        _ = this._zTime < 0 != i < 0 && (this._initted || !l),
        h,
        c,
        p,
        d,
        g,
        y,
        w,
        v,
        b,
        k,
        P,
        T;
      if (
        (this !== oe && f > u && i >= 0 && (f = u), f !== this._tTime || s || _)
      ) {
        if (
          (o !== this._time &&
            l &&
            ((f += this._time - o), (i += this._time - o)),
          (h = f),
          (b = this._start),
          (v = this._ts),
          (y = !v),
          _ && (l || (o = this._zTime), (i || !n) && (this._zTime = i)),
          this._repeat)
        ) {
          if (
            ((P = this._yoyo),
            (g = l + this._rDelay),
            this._repeat < -1 && i < 0)
          )
            return this.totalTime(g * 100 + i, n, s);
          if (
            ((h = Ae(f % g)),
            f === u
              ? ((d = this._repeat), (h = l))
              : ((d = ~~(f / g)),
                d && d === f / g && ((h = l), d--),
                h > l && (h = l)),
            (k = li(this._tTime, g)),
            !o && this._tTime && k !== d && (k = d),
            P && d & 1 && ((h = l - h), (T = 1)),
            d !== k && !this._lock)
          ) {
            var C = P && k & 1,
              S = C === (P && d & 1);
            if (
              (d < k && (C = !C),
              (o = C ? 0 : l),
              (this._lock = 1),
              (this.render(o || (T ? 0 : Ae(d * g)), n, !l)._lock = 0),
              (this._tTime = f),
              !n && this.parent && wt(this, 'onRepeat'),
              this.vars.repeatRefresh && !T && (this.invalidate()._lock = 1),
              (o && o !== this._time) ||
                y !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((l = this._dur),
              (u = this._tDur),
              S &&
                ((this._lock = 2),
                (o = C ? l : -1e-4),
                this.render(o, !0),
                this.vars.repeatRefresh && !T && this.invalidate()),
              (this._lock = 0),
              !this._ts && !y)
            )
              return this;
            ya(this, T);
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((w = Au(this, Ae(o), Ae(h))), w && (f -= h - (h = w._start))),
          (this._tTime = f),
          (this._time = h),
          (this._act = !v),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = i),
            (o = 0)),
          !o && h && !n && (wt(this, 'onStart'), this._tTime !== f))
        )
          return this;
        if (h >= o && i >= 0)
          for (c = this._first; c; ) {
            if (
              ((p = c._next), (c._act || h >= c._start) && c._ts && w !== c)
            ) {
              if (c.parent !== this) return this.render(i, n, s);
              if (
                (c.render(
                  c._ts > 0
                    ? (h - c._start) * c._ts
                    : (c._dirty ? c.totalDuration() : c._tDur) +
                        (h - c._start) * c._ts,
                  n,
                  s
                ),
                h !== this._time || (!this._ts && !y))
              ) {
                (w = 0), p && (f += this._zTime = -ee);
                break;
              }
            }
            c = p;
          }
        else {
          c = this._last;
          for (var M = i < 0 ? i : h; c; ) {
            if (((p = c._prev), (c._act || M <= c._end) && c._ts && w !== c)) {
              if (c.parent !== this) return this.render(i, n, s);
              if (
                (c.render(
                  c._ts > 0
                    ? (M - c._start) * c._ts
                    : (c._dirty ? c.totalDuration() : c._tDur) +
                        (M - c._start) * c._ts,
                  n,
                  s || (Ye && (c._initted || c._startAt))
                ),
                h !== this._time || (!this._ts && !y))
              ) {
                (w = 0), p && (f += this._zTime = M ? -ee : ee);
                break;
              }
            }
            c = p;
          }
        }
        if (
          w &&
          !n &&
          (this.pause(),
          (w.render(h >= o ? 0 : -ee)._zTime = h >= o ? 1 : -1),
          this._ts)
        )
          return (this._start = b), Bn(this), this.render(i, n, s);
        this._onUpdate && !n && wt(this, 'onUpdate', !0),
          ((f === u && this._tTime >= this.totalDuration()) || (!f && o)) &&
            (b === this._start || Math.abs(v) !== Math.abs(this._ts)) &&
            (this._lock ||
              ((i || !l) &&
                ((f === u && this._ts > 0) || (!f && this._ts < 0)) &&
                mr(this, 1),
              !n &&
                !(i < 0 && !o) &&
                (f || o || !u) &&
                (wt(
                  this,
                  f === u && i >= 0 ? 'onComplete' : 'onReverseComplete',
                  !0
                ),
                this._prom &&
                  !(f < u && this.timeScale() > 0) &&
                  this._prom())));
      }
      return this;
    }),
    (r.add = function (i, n) {
      var s = this;
      if ((tr(n) || (n = mt(this, n, i)), !(i instanceof hi))) {
        if (Xe(i))
          return (
            i.forEach(function (o) {
              return s.add(o, n);
            }),
            this
          );
        if (Me(i)) return this.addLabel(i, n);
        if (_e(i)) i = we.delayedCall(0, i);
        else return this;
      }
      return this !== i ? Vt(this, i, n) : this;
    }),
    (r.getChildren = function (i, n, s, o) {
      i === void 0 && (i = !0),
        n === void 0 && (n = !0),
        s === void 0 && (s = !0),
        o === void 0 && (o = -xt);
      for (var u = [], l = this._first; l; )
        l._start >= o &&
          (l instanceof we
            ? n && u.push(l)
            : (s && u.push(l), i && u.push.apply(u, l.getChildren(!0, n, s)))),
          (l = l._next);
      return u;
    }),
    (r.getById = function (i) {
      for (var n = this.getChildren(1, 1, 1), s = n.length; s--; )
        if (n[s].vars.id === i) return n[s];
    }),
    (r.remove = function (i) {
      return Me(i)
        ? this.removeLabel(i)
        : _e(i)
        ? this.killTweensOf(i)
        : (In(this, i),
          i === this._recent && (this._recent = this._last),
          Rr(this));
    }),
    (r.totalTime = function (i, n) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = Ae(
              ft.time -
                (this._ts > 0
                  ? i / this._ts
                  : (this.totalDuration() - i) / -this._ts)
            )),
          a.prototype.totalTime.call(this, i, n),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (r.addLabel = function (i, n) {
      return (this.labels[i] = mt(this, n)), this;
    }),
    (r.removeLabel = function (i) {
      return delete this.labels[i], this;
    }),
    (r.addPause = function (i, n, s) {
      var o = we.delayedCall(0, n || $i, s);
      return (
        (o.data = 'isPause'), (this._hasPause = 1), Vt(this, o, mt(this, i))
      );
    }),
    (r.removePause = function (i) {
      var n = this._first;
      for (i = mt(this, i); n; )
        n._start === i && n.data === 'isPause' && mr(n), (n = n._next);
    }),
    (r.killTweensOf = function (i, n, s) {
      for (var o = this.getTweensOf(i, s), u = o.length; u--; )
        ur !== o[u] && o[u].kill(i, n);
      return this;
    }),
    (r.getTweensOf = function (i, n) {
      for (var s = [], o = bt(i), u = this._first, l = tr(n), f; u; )
        u instanceof we
          ? Su(u._targets, o) &&
            (l
              ? (!ur || (u._initted && u._ts)) &&
                u.globalTime(0) <= n &&
                u.globalTime(u.totalDuration()) > n
              : !n || u.isActive()) &&
            s.push(u)
          : (f = u.getTweensOf(o, n)).length && s.push.apply(s, f),
          (u = u._next);
      return s;
    }),
    (r.tweenTo = function (i, n) {
      n = n || {};
      var s = this,
        o = mt(s, i),
        u = n,
        l = u.startAt,
        f = u.onStart,
        _ = u.onStartParams,
        h = u.immediateRender,
        c,
        p = we.to(
          s,
          kt(
            {
              ease: n.ease || 'none',
              lazy: !1,
              immediateRender: !1,
              time: o,
              overwrite: 'auto',
              duration:
                n.duration ||
                Math.abs(
                  (o - (l && 'time' in l ? l.time : s._time)) / s.timeScale()
                ) ||
                ee,
              onStart: function () {
                if ((s.pause(), !c)) {
                  var g =
                    n.duration ||
                    Math.abs(
                      (o - (l && 'time' in l ? l.time : s._time)) /
                        s.timeScale()
                    );
                  p._dur !== g && fi(p, g, 0, 1).render(p._time, !0, !0),
                    (c = 1);
                }
                f && f.apply(p, _ || []);
              },
            },
            n
          )
        );
      return h ? p.render(0) : p;
    }),
    (r.tweenFromTo = function (i, n, s) {
      return this.tweenTo(n, kt({ startAt: { time: mt(this, i) } }, s));
    }),
    (r.recent = function () {
      return this._recent;
    }),
    (r.nextLabel = function (i) {
      return i === void 0 && (i = this._time), oo(this, mt(this, i));
    }),
    (r.previousLabel = function (i) {
      return i === void 0 && (i = this._time), oo(this, mt(this, i), 1);
    }),
    (r.currentLabel = function (i) {
      return arguments.length
        ? this.seek(i, !0)
        : this.previousLabel(this._time + ee);
    }),
    (r.shiftChildren = function (i, n, s) {
      s === void 0 && (s = 0);
      for (var o = this._first, u = this.labels, l; o; )
        o._start >= s && ((o._start += i), (o._end += i)), (o = o._next);
      if (n) for (l in u) u[l] >= s && (u[l] += i);
      return Rr(this);
    }),
    (r.invalidate = function (i) {
      var n = this._first;
      for (this._lock = 0; n; ) n.invalidate(i), (n = n._next);
      return a.prototype.invalidate.call(this, i);
    }),
    (r.clear = function (i) {
      i === void 0 && (i = !0);
      for (var n = this._first, s; n; ) (s = n._next), this.remove(n), (n = s);
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        i && (this.labels = {}),
        Rr(this)
      );
    }),
    (r.totalDuration = function (i) {
      var n = 0,
        s = this,
        o = s._last,
        u = xt,
        l,
        f,
        _;
      if (arguments.length)
        return s.timeScale(
          (s._repeat < 0 ? s.duration() : s.totalDuration()) /
            (s.reversed() ? -i : i)
        );
      if (s._dirty) {
        for (_ = s.parent; o; )
          (l = o._prev),
            o._dirty && o.totalDuration(),
            (f = o._start),
            f > u && s._sort && o._ts && !s._lock
              ? ((s._lock = 1), (Vt(s, o, f - o._delay, 1)._lock = 0))
              : (u = f),
            f < 0 &&
              o._ts &&
              ((n -= f),
              ((!_ && !s._dp) || (_ && _.smoothChildTiming)) &&
                ((s._start += f / s._ts), (s._time -= f), (s._tTime -= f)),
              s.shiftChildren(-f, !1, -1 / 0),
              (u = 0)),
            o._end > n && o._ts && (n = o._end),
            (o = l);
        fi(s, s === oe && s._time > n ? s._time : n, 1, 1), (s._dirty = 0);
      }
      return s._tDur;
    }),
    (e.updateRoot = function (i) {
      if ((oe._ts && (ea(oe, Cn(i, oe)), (Qo = ft.frame)), ft.frame >= ro)) {
        ro += _t.autoSleep || 120;
        var n = oe._first;
        if ((!n || !n._ts) && _t.autoSleep && ft._listeners.length < 2) {
          for (; n && !n._ts; ) n = n._next;
          n || ft.sleep();
        }
      }
    }),
    e
  );
})(hi);
kt(et.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var Ku = function (e, r, t, i, n, s, o) {
    var u = new it(this._pt, e, r, 0, 1, Pa, null, n),
      l = 0,
      f = 0,
      _,
      h,
      c,
      p,
      d,
      g,
      y,
      w;
    for (
      u.b = t,
        u.e = i,
        t += '',
        i += '',
        (y = ~i.indexOf('random(')) && (i = Ui(i)),
        s && ((w = [t, i]), s(w, e, r), (t = w[0]), (i = w[1])),
        h = t.match($n) || [];
      (_ = $n.exec(i));

    )
      (p = _[0]),
        (d = i.substring(l, _.index)),
        c ? (c = (c + 1) % 5) : d.substr(-5) === 'rgba(' && (c = 1),
        p !== h[f++] &&
          ((g = parseFloat(h[f - 1]) || 0),
          (u._pt = {
            _next: u._pt,
            p: d || f === 1 ? d : ',',
            s: g,
            c: p.charAt(1) === '=' ? ii(g, p) - g : parseFloat(p) - g,
            m: c && c < 4 ? Math.round : 0,
          }),
          (l = $n.lastIndex));
    return (
      (u.c = l < i.length ? i.substring(l, i.length) : ''),
      (u.fp = o),
      (Go.test(i) || y) && (u.e = 0),
      (this._pt = u),
      u
    );
  },
  Ns = function (e, r, t, i, n, s, o, u, l, f) {
    _e(i) && (i = i(n || 0, e, s));
    var _ = e[r],
      h =
        t !== 'get'
          ? t
          : _e(_)
          ? l
            ? e[
                r.indexOf('set') || !_e(e['get' + r.substr(3)])
                  ? r
                  : 'get' + r.substr(3)
              ](l)
            : e[r]()
          : _,
      c = _e(_) ? (l ? el : ka) : Xs,
      p;
    if (
      (Me(i) &&
        (~i.indexOf('random(') && (i = Ui(i)),
        i.charAt(1) === '=' &&
          ((p = ii(h, i) + (Ne(h) || 0)), (p || p === 0) && (i = p))),
      !f || h !== i || ps)
    )
      return !isNaN(h * i) && i !== ''
        ? ((p = new it(
            this._pt,
            e,
            r,
            +h || 0,
            i - (h || 0),
            typeof _ == 'boolean' ? rl : Sa,
            0,
            c
          )),
          l && (p.fp = l),
          o && p.modifier(o, this, e),
          (this._pt = p))
        : (!_ && !(r in e) && zs(r, i),
          Ku.call(this, e, r, h, i, c, u || _t.stringFilter, l));
  },
  ju = function (e, r, t, i, n) {
    if (
      (_e(e) && (e = Ri(e, n, r, t, i)),
      !qt(e) || (e.style && e.nodeType) || Xe(e) || qo(e))
    )
      return Me(e) ? Ri(e, n, r, t, i) : e;
    var s = {},
      o;
    for (o in e) s[o] = Ri(e[o], n, r, t, i);
    return s;
  },
  ba = function (e, r, t, i, n, s) {
    var o, u, l, f;
    if (
      lt[e] &&
      (o = new lt[e]()).init(
        n,
        o.rawVars ? r[e] : ju(r[e], i, n, s, t),
        t,
        i,
        s
      ) !== !1 &&
      ((t._pt = u = new it(t._pt, n, e, 0, 1, o.render, o, 0, o.priority)),
      t !== ei)
    )
      for (l = t._ptLookup[t._targets.indexOf(n)], f = o._props.length; f--; )
        l[o._props[f]] = u;
    return o;
  },
  ur,
  ps,
  Ys = function a(e, r, t) {
    var i = e.vars,
      n = i.ease,
      s = i.startAt,
      o = i.immediateRender,
      u = i.lazy,
      l = i.onUpdate,
      f = i.onUpdateParams,
      _ = i.callbackScope,
      h = i.runBackwards,
      c = i.yoyoEase,
      p = i.keyframes,
      d = i.autoRevert,
      g = e._dur,
      y = e._startAt,
      w = e._targets,
      v = e.parent,
      b = v && v.data === 'nested' ? v.vars.targets : w,
      k = e._overwrite === 'auto' && !As,
      P = e.timeline,
      T,
      C,
      S,
      M,
      D,
      E,
      Z,
      Y,
      B,
      L,
      U,
      N,
      Q;
    if (
      (P && (!p || !n) && (n = 'none'),
      (e._ease = Fr(n, ui.ease)),
      (e._yEase = c ? ma(Fr(c === !0 ? n : c, ui.ease)) : 0),
      c &&
        e._yoyo &&
        !e._repeat &&
        ((c = e._yEase), (e._yEase = e._ease), (e._ease = c)),
      (e._from = !P && !!i.runBackwards),
      !P || (p && !i.stagger))
    ) {
      if (
        ((Y = w[0] ? Ar(w[0]).harness : 0),
        (N = Y && i[Y.prop]),
        (T = Pn(i, Ls)),
        y &&
          (y._zTime < 0 && y.progress(1),
          r < 0 && h && o && !d ? y.render(-1, !0) : y.revert(h && g ? _n : Tu),
          (y._lazy = 0)),
        s)
      ) {
        if (
          (mr(
            (e._startAt = we.set(
              w,
              kt(
                {
                  data: 'isStart',
                  overwrite: !1,
                  parent: v,
                  immediateRender: !0,
                  lazy: !y && tt(u),
                  startAt: null,
                  delay: 0,
                  onUpdate: l,
                  onUpdateParams: f,
                  callbackScope: _,
                  stagger: 0,
                },
                s
              )
            ))
          ),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          r < 0 && (Ye || (!o && !d)) && e._startAt.revert(_n),
          o && g && r <= 0 && t <= 0)
        ) {
          r && (e._zTime = r);
          return;
        }
      } else if (h && g && !y) {
        if (
          (r && (o = !1),
          (S = kt(
            {
              overwrite: !1,
              data: 'isFromStart',
              lazy: o && !y && tt(u),
              immediateRender: o,
              stagger: 0,
              parent: v,
            },
            T
          )),
          N && (S[Y.prop] = N),
          mr((e._startAt = we.set(w, S))),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          r < 0 && (Ye ? e._startAt.revert(_n) : e._startAt.render(-1, !0)),
          (e._zTime = r),
          !o)
        )
          a(e._startAt, ee, ee);
        else if (!r) return;
      }
      for (
        e._pt = e._ptCache = 0, u = (g && tt(u)) || (u && !g), C = 0;
        C < w.length;
        C++
      ) {
        if (
          ((D = w[C]),
          (Z = D._gsap || Bs(w)[C]._gsap),
          (e._ptLookup[C] = L = {}),
          ls[Z.id] && dr.length && Sn(),
          (U = b === w ? C : b.indexOf(D)),
          Y &&
            (B = new Y()).init(D, N || T, e, U, b) !== !1 &&
            ((e._pt = M =
              new it(e._pt, D, B.name, 0, 1, B.render, B, 0, B.priority)),
            B._props.forEach(function (m) {
              L[m] = M;
            }),
            B.priority && (E = 1)),
          !Y || N)
        )
          for (S in T)
            lt[S] && (B = ba(S, T, e, U, D, b))
              ? B.priority && (E = 1)
              : (L[S] = M =
                  Ns.call(e, D, S, 'get', T[S], U, b, 0, i.stringFilter));
        e._op && e._op[C] && e.kill(D, e._op[C]),
          k &&
            e._pt &&
            ((ur = e),
            oe.killTweensOf(D, L, e.globalTime(r)),
            (Q = !e.parent),
            (ur = 0)),
          e._pt && u && (ls[Z.id] = 1);
      }
      E && Ca(e), e._onInit && e._onInit(e);
    }
    (e._onUpdate = l),
      (e._initted = (!e._op || e._pt) && !Q),
      p && r <= 0 && P.render(xt, !0, !0);
  },
  Zu = function (e, r, t, i, n, s, o) {
    var u = ((e._pt && e._ptCache) || (e._ptCache = {}))[r],
      l,
      f,
      _,
      h;
    if (!u)
      for (
        u = e._ptCache[r] = [], _ = e._ptLookup, h = e._targets.length;
        h--;

      ) {
        if (((l = _[h][r]), l && l.d && l.d._pt))
          for (l = l.d._pt; l && l.p !== r && l.fp !== r; ) l = l._next;
        if (!l) return (ps = 1), (e.vars[r] = '+=0'), Ys(e, o), (ps = 0), 1;
        u.push(l);
      }
    for (h = u.length; h--; )
      (f = u[h]),
        (l = f._pt || f),
        (l.s = (i || i === 0) && !n ? i : l.s + (i || 0) + s * l.c),
        (l.c = t - l.s),
        f.e && (f.e = ge(t) + Ne(f.e)),
        f.b && (f.b = l.s + Ne(f.b));
  },
  Qu = function (e, r) {
    var t = e[0] ? Ar(e[0]).harness : 0,
      i = t && t.aliases,
      n,
      s,
      o,
      u;
    if (!i) return r;
    n = Br({}, r);
    for (s in i)
      if (s in n) for (u = i[s].split(','), o = u.length; o--; ) n[u[o]] = n[s];
    return n;
  },
  Ju = function (e, r, t, i) {
    var n = r.ease || i || 'power1.inOut',
      s,
      o;
    if (Xe(r))
      (o = t[e] || (t[e] = [])),
        r.forEach(function (u, l) {
          return o.push({ t: (l / (r.length - 1)) * 100, v: u, e: n });
        });
    else
      for (s in r)
        (o = t[s] || (t[s] = [])),
          s === 'ease' || o.push({ t: parseFloat(e), v: r[s], e: n });
  },
  Ri = function (e, r, t, i, n) {
    return _e(e)
      ? e.call(r, t, i, n)
      : Me(e) && ~e.indexOf('random(')
      ? Ui(e)
      : e;
  },
  wa = Is + 'repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert',
  Ta = {};
rt(wa + ',id,stagger,delay,duration,paused,scrollTrigger', function (a) {
  return (Ta[a] = 1);
});
var we = (function (a) {
  Vo(e, a);
  function e(t, i, n, s) {
    var o;
    typeof i == 'number' && ((n.duration = i), (i = n), (n = null)),
      (o = a.call(this, s ? i : Ei(i)) || this);
    var u = o.vars,
      l = u.duration,
      f = u.delay,
      _ = u.immediateRender,
      h = u.stagger,
      c = u.overwrite,
      p = u.keyframes,
      d = u.defaults,
      g = u.scrollTrigger,
      y = u.yoyoEase,
      w = i.parent || oe,
      v = (Xe(t) || qo(t) ? tr(t[0]) : 'length' in i) ? [t] : bt(t),
      b,
      k,
      P,
      T,
      C,
      S,
      M,
      D;
    if (
      ((o._targets = v.length
        ? Bs(v)
        : kn(
            'GSAP target ' + t + ' not found. https://greensock.com',
            !_t.nullTargetWarn
          ) || []),
      (o._ptLookup = []),
      (o._overwrite = c),
      p || h || Qi(l) || Qi(f))
    ) {
      if (
        ((i = o.vars),
        (b = o.timeline =
          new et({
            data: 'nested',
            defaults: d || {},
            targets: w && w.data === 'nested' ? w.vars.targets : v,
          })),
        b.kill(),
        (b.parent = b._dp = jt(o)),
        (b._start = 0),
        h || Qi(l) || Qi(f))
      ) {
        if (((T = v.length), (M = h && la(h)), qt(h)))
          for (C in h) ~wa.indexOf(C) && (D || (D = {}), (D[C] = h[C]));
        for (k = 0; k < T; k++)
          (P = Pn(i, Ta)),
            (P.stagger = 0),
            y && (P.yoyoEase = y),
            D && Br(P, D),
            (S = v[k]),
            (P.duration = +Ri(l, jt(o), k, S, v)),
            (P.delay = (+Ri(f, jt(o), k, S, v) || 0) - o._delay),
            !h &&
              T === 1 &&
              P.delay &&
              ((o._delay = f = P.delay), (o._start += f), (P.delay = 0)),
            b.to(S, P, M ? M(k, S, v) : 0),
            (b._ease = W.none);
        b.duration() ? (l = f = 0) : (o.timeline = 0);
      } else if (p) {
        Ei(kt(b.vars.defaults, { ease: 'none' })),
          (b._ease = Fr(p.ease || i.ease || 'none'));
        var E = 0,
          Z,
          Y,
          B;
        if (Xe(p))
          p.forEach(function (L) {
            return b.to(v, L, '>');
          }),
            b.duration();
        else {
          P = {};
          for (C in p)
            C === 'ease' || C === 'easeEach' || Ju(C, p[C], P, p.easeEach);
          for (C in P)
            for (
              Z = P[C].sort(function (L, U) {
                return L.t - U.t;
              }),
                E = 0,
                k = 0;
              k < Z.length;
              k++
            )
              (Y = Z[k]),
                (B = {
                  ease: Y.e,
                  duration: ((Y.t - (k ? Z[k - 1].t : 0)) / 100) * l,
                }),
                (B[C] = Y.v),
                b.to(v, B, E),
                (E += B.duration);
          b.duration() < l && b.to({}, { duration: l - b.duration() });
        }
      }
      l || o.duration((l = b.duration()));
    } else o.timeline = 0;
    return (
      c === !0 && !As && ((ur = jt(o)), oe.killTweensOf(v), (ur = 0)),
      Vt(w, jt(o), n),
      i.reversed && o.reverse(),
      i.paused && o.paused(!0),
      (_ ||
        (!l &&
          !p &&
          o._start === Ae(w._time) &&
          tt(_) &&
          Mu(jt(o)) &&
          w.data !== 'nested')) &&
        ((o._tTime = -ee), o.render(Math.max(0, -f) || 0)),
      g && sa(jt(o), g),
      o
    );
  }
  var r = e.prototype;
  return (
    (r.render = function (i, n, s) {
      var o = this._time,
        u = this._tDur,
        l = this._dur,
        f = i < 0,
        _ = i > u - ee && !f ? u : i < ee ? 0 : i,
        h,
        c,
        p,
        d,
        g,
        y,
        w,
        v,
        b;
      if (!l) Eu(this, i, n, s);
      else if (
        _ !== this._tTime ||
        !i ||
        s ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== f)
      ) {
        if (((h = _), (v = this.timeline), this._repeat)) {
          if (((d = l + this._rDelay), this._repeat < -1 && f))
            return this.totalTime(d * 100 + i, n, s);
          if (
            ((h = Ae(_ % d)),
            _ === u
              ? ((p = this._repeat), (h = l))
              : ((p = ~~(_ / d)),
                p && p === _ / d && ((h = l), p--),
                h > l && (h = l)),
            (y = this._yoyo && p & 1),
            y && ((b = this._yEase), (h = l - h)),
            (g = li(this._tTime, d)),
            h === o && !s && this._initted)
          )
            return (this._tTime = _), this;
          p !== g &&
            (v && this._yEase && ya(v, y),
            this.vars.repeatRefresh &&
              !y &&
              !this._lock &&
              ((this._lock = s = 1),
              (this.render(Ae(d * p), !0).invalidate()._lock = 0)));
        }
        if (!this._initted) {
          if (oa(this, f ? i : h, s, n, _)) return (this._tTime = 0), this;
          if (o !== this._time) return this;
          if (l !== this._dur) return this.render(i, n, s);
        }
        if (
          ((this._tTime = _),
          (this._time = h),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          (this.ratio = w = (b || this._ease)(h / l)),
          this._from && (this.ratio = w = 1 - w),
          h && !o && !n && (wt(this, 'onStart'), this._tTime !== _))
        )
          return this;
        for (c = this._pt; c; ) c.r(w, c.d), (c = c._next);
        (v &&
          v.render(
            i < 0 ? i : !h && y ? -ee : v._dur * v._ease(h / this._dur),
            n,
            s
          )) ||
          (this._startAt && (this._zTime = i)),
          this._onUpdate &&
            !n &&
            (f && fs(this, i, n, s), wt(this, 'onUpdate')),
          this._repeat &&
            p !== g &&
            this.vars.onRepeat &&
            !n &&
            this.parent &&
            wt(this, 'onRepeat'),
          (_ === this._tDur || !_) &&
            this._tTime === _ &&
            (f && !this._onUpdate && fs(this, i, !0, !0),
            (i || !l) &&
              ((_ === this._tDur && this._ts > 0) || (!_ && this._ts < 0)) &&
              mr(this, 1),
            !n &&
              !(f && !o) &&
              (_ || o || y) &&
              (wt(this, _ === u ? 'onComplete' : 'onReverseComplete', !0),
              this._prom && !(_ < u && this.timeScale() > 0) && this._prom()));
      }
      return this;
    }),
    (r.targets = function () {
      return this._targets;
    }),
    (r.invalidate = function (i) {
      return (
        (!i || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(i),
        a.prototype.invalidate.call(this, i)
      );
    }),
    (r.resetTo = function (i, n, s, o) {
      qi || ft.wake(), this._ts || this.play();
      var u = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        l;
      return (
        this._initted || Ys(this, u),
        (l = this._ease(u / this._dur)),
        Zu(this, i, n, s, o, l, u)
          ? this.resetTo(i, n, s, o)
          : (Nn(this, 0),
            this.parent ||
              ia(
                this._dp,
                this,
                '_first',
                '_last',
                this._dp._sort ? '_start' : 0
              ),
            this.render(0))
      );
    }),
    (r.kill = function (i, n) {
      if ((n === void 0 && (n = 'all'), !i && (!n || n === 'all')))
        return (this._lazy = this._pt = 0), this.parent ? Pi(this) : this;
      if (this.timeline) {
        var s = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(i, n, ur && ur.vars.overwrite !== !0)
            ._first || Pi(this),
          this.parent &&
            s !== this.timeline.totalDuration() &&
            fi(this, (this._dur * this.timeline._tDur) / s, 0, 1),
          this
        );
      }
      var o = this._targets,
        u = i ? bt(i) : o,
        l = this._ptLookup,
        f = this._pt,
        _,
        h,
        c,
        p,
        d,
        g,
        y;
      if ((!n || n === 'all') && Cu(o, u))
        return n === 'all' && (this._pt = 0), Pi(this);
      for (
        _ = this._op = this._op || [],
          n !== 'all' &&
            (Me(n) &&
              ((d = {}),
              rt(n, function (w) {
                return (d[w] = 1);
              }),
              (n = d)),
            (n = Qu(o, n))),
          y = o.length;
        y--;

      )
        if (~u.indexOf(o[y])) {
          (h = l[y]),
            n === 'all'
              ? ((_[y] = n), (p = h), (c = {}))
              : ((c = _[y] = _[y] || {}), (p = n));
          for (d in p)
            (g = h && h[d]),
              g &&
                ((!('kill' in g.d) || g.d.kill(d) === !0) && In(this, g, '_pt'),
                delete h[d]),
              c !== 'all' && (c[d] = 1);
        }
      return this._initted && !this._pt && f && Pi(this), this;
    }),
    (e.to = function (i, n) {
      return new e(i, n, arguments[2]);
    }),
    (e.from = function (i, n) {
      return Ai(1, arguments);
    }),
    (e.delayedCall = function (i, n, s, o) {
      return new e(n, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: i,
        onComplete: n,
        onReverseComplete: n,
        onCompleteParams: s,
        onReverseCompleteParams: s,
        callbackScope: o,
      });
    }),
    (e.fromTo = function (i, n, s) {
      return Ai(2, arguments);
    }),
    (e.set = function (i, n) {
      return (n.duration = 0), n.repeatDelay || (n.repeat = 0), new e(i, n);
    }),
    (e.killTweensOf = function (i, n, s) {
      return oe.killTweensOf(i, n, s);
    }),
    e
  );
})(hi);
kt(we.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
rt('staggerTo,staggerFrom,staggerFromTo', function (a) {
  we[a] = function () {
    var e = new et(),
      r = hs.call(arguments, 0);
    return r.splice(a === 'staggerFromTo' ? 5 : 4, 0, 0), e[a].apply(e, r);
  };
});
var Xs = function (e, r, t) {
    return (e[r] = t);
  },
  ka = function (e, r, t) {
    return e[r](t);
  },
  el = function (e, r, t, i) {
    return e[r](i.fp, t);
  },
  tl = function (e, r, t) {
    return e.setAttribute(r, t);
  },
  Vs = function (e, r) {
    return _e(e[r]) ? ka : Rs(e[r]) && e.setAttribute ? tl : Xs;
  },
  Sa = function (e, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * e) * 1e6) / 1e6, r);
  },
  rl = function (e, r) {
    return r.set(r.t, r.p, !!(r.s + r.c * e), r);
  },
  Pa = function (e, r) {
    var t = r._pt,
      i = '';
    if (!e && r.b) i = r.b;
    else if (e === 1 && r.e) i = r.e;
    else {
      for (; t; )
        (i =
          t.p +
          (t.m ? t.m(t.s + t.c * e) : Math.round((t.s + t.c * e) * 1e4) / 1e4) +
          i),
          (t = t._next);
      i += r.c;
    }
    r.set(r.t, r.p, i, r);
  },
  $s = function (e, r) {
    for (var t = r._pt; t; ) t.r(e, t.d), (t = t._next);
  },
  il = function (e, r, t, i) {
    for (var n = this._pt, s; n; )
      (s = n._next), n.p === i && n.modifier(e, r, t), (n = s);
  },
  nl = function (e) {
    for (var r = this._pt, t, i; r; )
      (i = r._next),
        (r.p === e && !r.op) || r.op === e
          ? In(this, r, '_pt')
          : r.dep || (t = 1),
        (r = i);
    return !t;
  },
  sl = function (e, r, t, i) {
    i.mSet(e, r, i.m.call(i.tween, t, i.mt), i);
  },
  Ca = function (e) {
    for (var r = e._pt, t, i, n, s; r; ) {
      for (t = r._next, i = n; i && i.pr > r.pr; ) i = i._next;
      (r._prev = i ? i._prev : s) ? (r._prev._next = r) : (n = r),
        (r._next = i) ? (i._prev = r) : (s = r),
        (r = t);
    }
    e._pt = n;
  },
  it = (function () {
    function a(r, t, i, n, s, o, u, l, f) {
      (this.t = t),
        (this.s = n),
        (this.c = s),
        (this.p = i),
        (this.r = o || Sa),
        (this.d = u || this),
        (this.set = l || Xs),
        (this.pr = f || 0),
        (this._next = r),
        r && (r._prev = this);
    }
    var e = a.prototype;
    return (
      (e.modifier = function (t, i, n) {
        (this.mSet = this.mSet || this.set),
          (this.set = sl),
          (this.m = t),
          (this.mt = n),
          (this.tween = i);
      }),
      a
    );
  })();
rt(
  Is +
    'parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger',
  function (a) {
    return (Ls[a] = 1);
  }
);
dt.TweenMax = dt.TweenLite = we;
dt.TimelineLite = dt.TimelineMax = et;
oe = new et({
  sortChildren: !1,
  defaults: ui,
  autoRemoveChildren: !0,
  id: 'root',
  smoothChildTiming: !0,
});
_t.stringFilter = ga;
var _i = [],
  pn = {},
  ol = [],
  uo = 0,
  Hn = function (e) {
    return (pn[e] || ol).map(function (r) {
      return r();
    });
  },
  gs = function () {
    var e = Date.now(),
      r = [];
    e - uo > 2 &&
      (Hn('matchMediaInit'),
      _i.forEach(function (t) {
        var i = t.queries,
          n = t.conditions,
          s,
          o,
          u,
          l;
        for (o in i)
          (s = yt.matchMedia(i[o]).matches),
            s && (u = 1),
            s !== n[o] && ((n[o] = s), (l = 1));
        l && (t.revert(), u && r.push(t));
      }),
      Hn('matchMediaRevert'),
      r.forEach(function (t) {
        return t.onMatch(t);
      }),
      (uo = e),
      Hn('matchMedia'));
  },
  Oa = (function () {
    function a(r, t) {
      (this.selector = t && _s(t)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        r && this.add(r);
    }
    var e = a.prototype;
    return (
      (e.add = function (t, i, n) {
        _e(t) && ((n = i), (i = t), (t = _e));
        var s = this,
          o = function () {
            var l = ve,
              f = s.selector,
              _;
            return (
              l && l !== s && l.data.push(s),
              n && (s.selector = _s(n)),
              (ve = s),
              (_ = i.apply(s, arguments)),
              _e(_) && s._r.push(_),
              (ve = l),
              (s.selector = f),
              (s.isReverted = !1),
              _
            );
          };
        return (s.last = o), t === _e ? o(s) : t ? (s[t] = o) : o;
      }),
      (e.ignore = function (t) {
        var i = ve;
        (ve = null), t(this), (ve = i);
      }),
      (e.getTweens = function () {
        var t = [];
        return (
          this.data.forEach(function (i) {
            return i instanceof a
              ? t.push.apply(t, i.getTweens())
              : i instanceof we &&
                  !(i.parent && i.parent.data === 'nested') &&
                  t.push(i);
          }),
          t
        );
      }),
      (e.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (e.kill = function (t, i) {
        var n = this;
        if (t) {
          var s = this.getTweens();
          this.data.forEach(function (u) {
            u.data === 'isFlip' &&
              (u.revert(),
              u.getChildren(!0, !0, !1).forEach(function (l) {
                return s.splice(s.indexOf(l), 1);
              }));
          }),
            s
              .map(function (u) {
                return { g: u.globalTime(0), t: u };
              })
              .sort(function (u, l) {
                return l.g - u.g || -1;
              })
              .forEach(function (u) {
                return u.t.revert(t);
              }),
            this.data.forEach(function (u) {
              return !(u instanceof hi) && u.revert && u.revert(t);
            }),
            this._r.forEach(function (u) {
              return u(t, n);
            }),
            (this.isReverted = !0);
        } else
          this.data.forEach(function (u) {
            return u.kill && u.kill();
          });
        if ((this.clear(), i)) {
          var o = _i.indexOf(this);
          ~o && _i.splice(o, 1);
        }
      }),
      (e.revert = function (t) {
        this.kill(t || {});
      }),
      a
    );
  })(),
  al = (function () {
    function a(r) {
      (this.contexts = []), (this.scope = r);
    }
    var e = a.prototype;
    return (
      (e.add = function (t, i, n) {
        qt(t) || (t = { matches: t });
        var s = new Oa(0, n || this.scope),
          o = (s.conditions = {}),
          u,
          l,
          f;
        this.contexts.push(s), (i = s.add('onMatch', i)), (s.queries = t);
        for (l in t)
          l === 'all'
            ? (f = 1)
            : ((u = yt.matchMedia(t[l])),
              u &&
                (_i.indexOf(s) < 0 && _i.push(s),
                (o[l] = u.matches) && (f = 1),
                u.addListener
                  ? u.addListener(gs)
                  : u.addEventListener('change', gs)));
        return f && i(s), this;
      }),
      (e.revert = function (t) {
        this.kill(t || {});
      }),
      (e.kill = function (t) {
        this.contexts.forEach(function (i) {
          return i.kill(t, !0);
        });
      }),
      a
    );
  })(),
  On = {
    registerPlugin: function () {
      for (var e = arguments.length, r = new Array(e), t = 0; t < e; t++)
        r[t] = arguments[t];
      r.forEach(function (i) {
        return Vu(i);
      });
    },
    timeline: function (e) {
      return new et(e);
    },
    getTweensOf: function (e, r) {
      return oe.getTweensOf(e, r);
    },
    getProperty: function (e, r, t, i) {
      Me(e) && (e = bt(e)[0]);
      var n = Ar(e || {}).get,
        s = t ? ra : ta;
      return (
        t === 'native' && (t = ''),
        e &&
          (r
            ? s(((lt[r] && lt[r].get) || n)(e, r, t, i))
            : function (o, u, l) {
                return s(((lt[o] && lt[o].get) || n)(e, o, u, l));
              })
      );
    },
    quickSetter: function (e, r, t) {
      if (((e = bt(e)), e.length > 1)) {
        var i = e.map(function (f) {
            return pt.quickSetter(f, r, t);
          }),
          n = i.length;
        return function (f) {
          for (var _ = n; _--; ) i[_](f);
        };
      }
      e = e[0] || {};
      var s = lt[r],
        o = Ar(e),
        u = (o.harness && (o.harness.aliases || {})[r]) || r,
        l = s
          ? function (f) {
              var _ = new s();
              (ei._pt = 0),
                _.init(e, t ? f + t : f, ei, 0, [e]),
                _.render(1, _),
                ei._pt && $s(1, ei);
            }
          : o.set(e, u);
      return s
        ? l
        : function (f) {
            return l(e, u, t ? f + t : f, o, 1);
          };
    },
    quickTo: function (e, r, t) {
      var i,
        n = pt.to(
          e,
          Br(((i = {}), (i[r] = '+=0.1'), (i.paused = !0), i), t || {})
        ),
        s = function (u, l, f) {
          return n.resetTo(r, u, l, f);
        };
      return (s.tween = n), s;
    },
    isTweening: function (e) {
      return oe.getTweensOf(e, !0).length > 0;
    },
    defaults: function (e) {
      return e && e.ease && (e.ease = Fr(e.ease, ui.ease)), io(ui, e || {});
    },
    config: function (e) {
      return io(_t, e || {});
    },
    registerEffect: function (e) {
      var r = e.name,
        t = e.effect,
        i = e.plugins,
        n = e.defaults,
        s = e.extendTimeline;
      (i || '').split(',').forEach(function (o) {
        return (
          o && !lt[o] && !dt[o] && kn(r + ' effect requires ' + o + ' plugin.')
        );
      }),
        (Un[r] = function (o, u, l) {
          return t(bt(o), kt(u || {}, n), l);
        }),
        s &&
          (et.prototype[r] = function (o, u, l) {
            return this.add(Un[r](o, qt(u) ? u : (l = u) && {}, this), l);
          });
    },
    registerEase: function (e, r) {
      W[e] = Fr(r);
    },
    parseEase: function (e, r) {
      return arguments.length ? Fr(e, r) : W;
    },
    getById: function (e) {
      return oe.getById(e);
    },
    exportRoot: function (e, r) {
      e === void 0 && (e = {});
      var t = new et(e),
        i,
        n;
      for (
        t.smoothChildTiming = tt(e.smoothChildTiming),
          oe.remove(t),
          t._dp = 0,
          t._time = t._tTime = oe._time,
          i = oe._first;
        i;

      )
        (n = i._next),
          (r ||
            !(
              !i._dur &&
              i instanceof we &&
              i.vars.onComplete === i._targets[0]
            )) &&
            Vt(t, i, i._start - i._delay),
          (i = n);
      return Vt(oe, t, 0), t;
    },
    context: function (e, r) {
      return e ? new Oa(e, r) : ve;
    },
    matchMedia: function (e) {
      return new al(e);
    },
    matchMediaRefresh: function () {
      return (
        _i.forEach(function (e) {
          var r = e.conditions,
            t,
            i;
          for (i in r) r[i] && ((r[i] = !1), (t = 1));
          t && e.revert();
        }) || gs()
      );
    },
    addEventListener: function (e, r) {
      var t = pn[e] || (pn[e] = []);
      ~t.indexOf(r) || t.push(r);
    },
    removeEventListener: function (e, r) {
      var t = pn[e],
        i = t && t.indexOf(r);
      i >= 0 && t.splice(i, 1);
    },
    utils: {
      wrap: Nu,
      wrapYoyo: Yu,
      distribute: la,
      random: ca,
      snap: fa,
      normalize: Bu,
      getUnit: Ne,
      clamp: Fu,
      splitColor: da,
      toArray: bt,
      selector: _s,
      mapRange: _a,
      pipe: Lu,
      unitize: Iu,
      interpolate: Xu,
      shuffle: ua,
    },
    install: jo,
    effects: Un,
    ticker: ft,
    updateRoot: et.updateRoot,
    plugins: lt,
    globalTimeline: oe,
    core: {
      PropTween: it,
      globals: Zo,
      Tween: we,
      Timeline: et,
      Animation: hi,
      getCache: Ar,
      _removeLinkedListItem: In,
      reverting: function () {
        return Ye;
      },
      context: function (e) {
        return e && ve && (ve.data.push(e), (e._ctx = ve)), ve;
      },
      suppressOverwrites: function (e) {
        return (As = e);
      },
    },
  };
rt('to,from,fromTo,delayedCall,set,killTweensOf', function (a) {
  return (On[a] = we[a]);
});
ft.add(et.updateRoot);
ei = On.to({}, { duration: 0 });
var ul = function (e, r) {
    for (var t = e._pt; t && t.p !== r && t.op !== r && t.fp !== r; )
      t = t._next;
    return t;
  },
  ll = function (e, r) {
    var t = e._targets,
      i,
      n,
      s;
    for (i in r)
      for (n = t.length; n--; )
        (s = e._ptLookup[n][i]),
          s &&
            (s = s.d) &&
            (s._pt && (s = ul(s, i)),
            s && s.modifier && s.modifier(r[i], e, t[n], i));
  },
  Kn = function (e, r) {
    return {
      name: e,
      rawVars: 1,
      init: function (i, n, s) {
        s._onInit = function (o) {
          var u, l;
          if (
            (Me(n) &&
              ((u = {}),
              rt(n, function (f) {
                return (u[f] = 1);
              }),
              (n = u)),
            r)
          ) {
            u = {};
            for (l in n) u[l] = r(n[l]);
            n = u;
          }
          ll(o, n);
        };
      },
    };
  },
  pt =
    On.registerPlugin(
      {
        name: 'attr',
        init: function (e, r, t, i, n) {
          var s, o, u;
          this.tween = t;
          for (s in r)
            (u = e.getAttribute(s) || ''),
              (o = this.add(
                e,
                'setAttribute',
                (u || 0) + '',
                r[s],
                i,
                n,
                0,
                0,
                s
              )),
              (o.op = s),
              (o.b = u),
              this._props.push(s);
        },
        render: function (e, r) {
          for (var t = r._pt; t; )
            Ye ? t.set(t.t, t.p, t.b, t) : t.r(e, t.d), (t = t._next);
        },
      },
      {
        name: 'endArray',
        init: function (e, r) {
          for (var t = r.length; t--; )
            this.add(e, t, e[t] || 0, r[t], 0, 0, 0, 0, 0, 1);
        },
      },
      Kn('roundProps', ds),
      Kn('modifiers'),
      Kn('snap', fa)
    ) || On;
we.version = et.version = pt.version = '3.11.4';
Ko = 1;
Uo() && ci();
var lo = W.Power0;
W.Power1;
W.Power2;
W.Power3;
W.Power4;
W.Linear;
W.Quad;
W.Cubic;
W.Quart;
W.Quint;
W.Strong;
var fl = W.Elastic,
  cl = W.Back,
  fo = W.SteppedEase,
  hl = W.Bounce;
W.Sine;
W.Expo;
W.Circ;
/*!
 * CSSPlugin 3.11.4
 * https://greensock.com
 *
 * Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var co,
  lr,
  ni,
  Us,
  Dr,
  ho,
  qs,
  _l = function () {
    return typeof window < 'u';
  },
  rr = {},
  Or = 180 / Math.PI,
  si = Math.PI / 180,
  Hr = Math.atan2,
  _o = 1e8,
  Ws = /([A-Z])/g,
  dl = /(left|right|width|margin|padding|x)/i,
  pl = /[\s,\(]\S/,
  Jt = {
    autoAlpha: 'opacity,visibility',
    scale: 'scaleX,scaleY',
    alpha: 'opacity',
  },
  ms = function (e, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u, r);
  },
  gl = function (e, r) {
    return r.set(
      r.t,
      r.p,
      e === 1 ? r.e : Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u,
      r
    );
  },
  ml = function (e, r) {
    return r.set(
      r.t,
      r.p,
      e ? Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u : r.b,
      r
    );
  },
  yl = function (e, r) {
    var t = r.s + r.c * e;
    r.set(r.t, r.p, ~~(t + (t < 0 ? -0.5 : 0.5)) + r.u, r);
  },
  Ma = function (e, r) {
    return r.set(r.t, r.p, e ? r.e : r.b, r);
  },
  Da = function (e, r) {
    return r.set(r.t, r.p, e !== 1 ? r.b : r.e, r);
  },
  vl = function (e, r, t) {
    return (e.style[r] = t);
  },
  xl = function (e, r, t) {
    return e.style.setProperty(r, t);
  },
  bl = function (e, r, t) {
    return (e._gsap[r] = t);
  },
  wl = function (e, r, t) {
    return (e._gsap.scaleX = e._gsap.scaleY = t);
  },
  Tl = function (e, r, t, i, n) {
    var s = e._gsap;
    (s.scaleX = s.scaleY = t), s.renderTransform(n, s);
  },
  kl = function (e, r, t, i, n) {
    var s = e._gsap;
    (s[r] = t), s.renderTransform(n, s);
  },
  ae = 'transform',
  Ft = ae + 'Origin',
  Sl = function (e, r) {
    var t = this,
      i = this.target,
      n = i.style;
    if (e in rr) {
      if (
        ((this.tfm = this.tfm || {}),
        e !== 'transform' &&
          ((e = Jt[e] || e),
          ~e.indexOf(',')
            ? e.split(',').forEach(function (s) {
                return (t.tfm[s] = Zt(i, s));
              })
            : (this.tfm[e] = i._gsap.x ? i._gsap[e] : Zt(i, e))),
        this.props.indexOf(ae) >= 0)
      )
        return;
      i._gsap.svg &&
        ((this.svgo = i.getAttribute('data-svg-origin')),
        this.props.push(Ft, r, '')),
        (e = ae);
    }
    (n || r) && this.props.push(e, r, n[e]);
  },
  Ea = function (e) {
    e.translate &&
      (e.removeProperty('translate'),
      e.removeProperty('scale'),
      e.removeProperty('rotate'));
  },
  Pl = function () {
    var e = this.props,
      r = this.target,
      t = r.style,
      i = r._gsap,
      n,
      s;
    for (n = 0; n < e.length; n += 3)
      e[n + 1]
        ? (r[e[n]] = e[n + 2])
        : e[n + 2]
        ? (t[e[n]] = e[n + 2])
        : t.removeProperty(e[n].replace(Ws, '-$1').toLowerCase());
    if (this.tfm) {
      for (s in this.tfm) i[s] = this.tfm[s];
      i.svg &&
        (i.renderTransform(),
        r.setAttribute('data-svg-origin', this.svgo || '')),
        (n = qs()),
        n && !n.isStart && !t[ae] && (Ea(t), (i.uncache = 1));
    }
  },
  Aa = function (e, r) {
    var t = { target: e, props: [], revert: Pl, save: Sl };
    return (
      r &&
        r.split(',').forEach(function (i) {
          return t.save(i);
        }),
      t
    );
  },
  Ra,
  ys = function (e, r) {
    var t = lr.createElementNS
      ? lr.createElementNS(
          (r || 'http://www.w3.org/1999/xhtml').replace(/^https/, 'http'),
          e
        )
      : lr.createElement(e);
    return t.style ? t : lr.createElement(e);
  },
  $t = function a(e, r, t) {
    var i = getComputedStyle(e);
    return (
      i[r] ||
      i.getPropertyValue(r.replace(Ws, '-$1').toLowerCase()) ||
      i.getPropertyValue(r) ||
      (!t && a(e, di(r) || r, 1)) ||
      ''
    );
  },
  po = 'O,Moz,ms,Ms,Webkit'.split(','),
  di = function (e, r, t) {
    var i = r || Dr,
      n = i.style,
      s = 5;
    if (e in n && !t) return e;
    for (
      e = e.charAt(0).toUpperCase() + e.substr(1);
      s-- && !(po[s] + e in n);

    );
    return s < 0 ? null : (s === 3 ? 'ms' : s >= 0 ? po[s] : '') + e;
  },
  vs = function () {
    _l() &&
      window.document &&
      ((co = window),
      (lr = co.document),
      (ni = lr.documentElement),
      (Dr = ys('div') || { style: {} }),
      ys('div'),
      (ae = di(ae)),
      (Ft = ae + 'Origin'),
      (Dr.style.cssText =
        'border-width:0;line-height:0;position:absolute;padding:0'),
      (Ra = !!di('perspective')),
      (qs = pt.core.reverting),
      (Us = 1));
  },
  jn = function a(e) {
    var r = ys(
        'svg',
        (this.ownerSVGElement && this.ownerSVGElement.getAttribute('xmlns')) ||
          'http://www.w3.org/2000/svg'
      ),
      t = this.parentNode,
      i = this.nextSibling,
      n = this.style.cssText,
      s;
    if (
      (ni.appendChild(r),
      r.appendChild(this),
      (this.style.display = 'block'),
      e)
    )
      try {
        (s = this.getBBox()),
          (this._gsapBBox = this.getBBox),
          (this.getBBox = a);
      } catch {}
    else this._gsapBBox && (s = this._gsapBBox());
    return (
      t && (i ? t.insertBefore(this, i) : t.appendChild(this)),
      ni.removeChild(r),
      (this.style.cssText = n),
      s
    );
  },
  go = function (e, r) {
    for (var t = r.length; t--; )
      if (e.hasAttribute(r[t])) return e.getAttribute(r[t]);
  },
  Fa = function (e) {
    var r;
    try {
      r = e.getBBox();
    } catch {
      r = jn.call(e, !0);
    }
    return (
      (r && (r.width || r.height)) || e.getBBox === jn || (r = jn.call(e, !0)),
      r && !r.width && !r.x && !r.y
        ? {
            x: +go(e, ['x', 'cx', 'x1']) || 0,
            y: +go(e, ['y', 'cy', 'y1']) || 0,
            width: 0,
            height: 0,
          }
        : r
    );
  },
  za = function (e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Fa(e));
  },
  Wi = function (e, r) {
    if (r) {
      var t = e.style;
      r in rr && r !== Ft && (r = ae),
        t.removeProperty
          ? ((r.substr(0, 2) === 'ms' || r.substr(0, 6) === 'webkit') &&
              (r = '-' + r),
            t.removeProperty(r.replace(Ws, '-$1').toLowerCase()))
          : t.removeAttribute(r);
    }
  },
  fr = function (e, r, t, i, n, s) {
    var o = new it(e._pt, r, t, 0, 1, s ? Da : Ma);
    return (e._pt = o), (o.b = i), (o.e = n), e._props.push(t), o;
  },
  mo = { deg: 1, rad: 1, turn: 1 },
  Cl = { grid: 1, flex: 1 },
  yr = function a(e, r, t, i) {
    var n = parseFloat(t) || 0,
      s = (t + '').trim().substr((n + '').length) || 'px',
      o = Dr.style,
      u = dl.test(r),
      l = e.tagName.toLowerCase() === 'svg',
      f = (l ? 'client' : 'offset') + (u ? 'Width' : 'Height'),
      _ = 100,
      h = i === 'px',
      c = i === '%',
      p,
      d,
      g,
      y;
    return i === s || !n || mo[i] || mo[s]
      ? n
      : (s !== 'px' && !h && (n = a(e, r, t, 'px')),
        (y = e.getCTM && za(e)),
        (c || s === '%') && (rr[r] || ~r.indexOf('adius'))
          ? ((p = y ? e.getBBox()[u ? 'width' : 'height'] : e[f]),
            ge(c ? (n / p) * _ : (n / 100) * p))
          : ((o[u ? 'width' : 'height'] = _ + (h ? s : i)),
            (d =
              ~r.indexOf('adius') || (i === 'em' && e.appendChild && !l)
                ? e
                : e.parentNode),
            y && (d = (e.ownerSVGElement || {}).parentNode),
            (!d || d === lr || !d.appendChild) && (d = lr.body),
            (g = d._gsap),
            g && c && g.width && u && g.time === ft.time && !g.uncache
              ? ge((n / g.width) * _)
              : ((c || s === '%') &&
                  !Cl[$t(d, 'display')] &&
                  (o.position = $t(e, 'position')),
                d === e && (o.position = 'static'),
                d.appendChild(Dr),
                (p = Dr[f]),
                d.removeChild(Dr),
                (o.position = 'absolute'),
                u && c && ((g = Ar(d)), (g.time = ft.time), (g.width = d[f])),
                ge(h ? (p * n) / _ : p && n ? (_ / p) * n : 0))));
  },
  Zt = function (e, r, t, i) {
    var n;
    return (
      Us || vs(),
      r in Jt &&
        r !== 'transform' &&
        ((r = Jt[r]), ~r.indexOf(',') && (r = r.split(',')[0])),
      rr[r] && r !== 'transform'
        ? ((n = Hi(e, i)),
          (n =
            r !== 'transformOrigin'
              ? n[r]
              : n.svg
              ? n.origin
              : Dn($t(e, Ft)) + ' ' + n.zOrigin + 'px'))
        : ((n = e.style[r]),
          (!n || n === 'auto' || i || ~(n + '').indexOf('calc(')) &&
            (n =
              (Mn[r] && Mn[r](e, r, t)) ||
              $t(e, r) ||
              Jo(e, r) ||
              (r === 'opacity' ? 1 : 0))),
      t && !~(n + '').trim().indexOf(' ') ? yr(e, r, n, t) + t : n
    );
  },
  Ol = function (e, r, t, i) {
    if (!t || t === 'none') {
      var n = di(r, e, 1),
        s = n && $t(e, n, 1);
      s && s !== t
        ? ((r = n), (t = s))
        : r === 'borderColor' && (t = $t(e, 'borderTopColor'));
    }
    var o = new it(this._pt, e.style, r, 0, 1, Pa),
      u = 0,
      l = 0,
      f,
      _,
      h,
      c,
      p,
      d,
      g,
      y,
      w,
      v,
      b,
      k;
    if (
      ((o.b = t),
      (o.e = i),
      (t += ''),
      (i += ''),
      i === 'auto' && ((e.style[r] = i), (i = $t(e, r) || i), (e.style[r] = t)),
      (f = [t, i]),
      ga(f),
      (t = f[0]),
      (i = f[1]),
      (h = t.match(Jr) || []),
      (k = i.match(Jr) || []),
      k.length)
    ) {
      for (; (_ = Jr.exec(i)); )
        (g = _[0]),
          (w = i.substring(u, _.index)),
          p
            ? (p = (p + 1) % 5)
            : (w.substr(-5) === 'rgba(' || w.substr(-5) === 'hsla(') && (p = 1),
          g !== (d = h[l++] || '') &&
            ((c = parseFloat(d) || 0),
            (b = d.substr((c + '').length)),
            g.charAt(1) === '=' && (g = ii(c, g) + b),
            (y = parseFloat(g)),
            (v = g.substr((y + '').length)),
            (u = Jr.lastIndex - v.length),
            v ||
              ((v = v || _t.units[r] || b),
              u === i.length && ((i += v), (o.e += v))),
            b !== v && (c = yr(e, r, d, v) || 0),
            (o._pt = {
              _next: o._pt,
              p: w || l === 1 ? w : ',',
              s: c,
              c: y - c,
              m: (p && p < 4) || r === 'zIndex' ? Math.round : 0,
            }));
      o.c = u < i.length ? i.substring(u, i.length) : '';
    } else o.r = r === 'display' && i === 'none' ? Da : Ma;
    return Go.test(i) && (o.e = 0), (this._pt = o), o;
  },
  yo = { top: '0%', bottom: '100%', left: '0%', right: '100%', center: '50%' },
  Ml = function (e) {
    var r = e.split(' '),
      t = r[0],
      i = r[1] || '50%';
    return (
      (t === 'top' || t === 'bottom' || i === 'left' || i === 'right') &&
        ((e = t), (t = i), (i = e)),
      (r[0] = yo[t] || t),
      (r[1] = yo[i] || i),
      r.join(' ')
    );
  },
  Dl = function (e, r) {
    if (r.tween && r.tween._time === r.tween._dur) {
      var t = r.t,
        i = t.style,
        n = r.u,
        s = t._gsap,
        o,
        u,
        l;
      if (n === 'all' || n === !0) (i.cssText = ''), (u = 1);
      else
        for (n = n.split(','), l = n.length; --l > -1; )
          (o = n[l]),
            rr[o] && ((u = 1), (o = o === 'transformOrigin' ? Ft : ae)),
            Wi(t, o);
      u &&
        (Wi(t, ae),
        s &&
          (s.svg && t.removeAttribute('transform'),
          Hi(t, 1),
          (s.uncache = 1),
          Ea(i)));
    }
  },
  Mn = {
    clearProps: function (e, r, t, i, n) {
      if (n.data !== 'isFromStart') {
        var s = (e._pt = new it(e._pt, r, t, 0, 0, Dl));
        return (s.u = i), (s.pr = -10), (s.tween = n), e._props.push(t), 1;
      }
    },
  },
  Gi = [1, 0, 0, 1, 0, 0],
  La = {},
  Ia = function (e) {
    return e === 'matrix(1, 0, 0, 1, 0, 0)' || e === 'none' || !e;
  },
  vo = function (e) {
    var r = $t(e, ae);
    return Ia(r) ? Gi : r.substr(7).match(Wo).map(ge);
  },
  Gs = function (e, r) {
    var t = e._gsap || Ar(e),
      i = e.style,
      n = vo(e),
      s,
      o,
      u,
      l;
    return t.svg && e.getAttribute('transform')
      ? ((u = e.transform.baseVal.consolidate().matrix),
        (n = [u.a, u.b, u.c, u.d, u.e, u.f]),
        n.join(',') === '1,0,0,1,0,0' ? Gi : n)
      : (n === Gi &&
          !e.offsetParent &&
          e !== ni &&
          !t.svg &&
          ((u = i.display),
          (i.display = 'block'),
          (s = e.parentNode),
          (!s || !e.offsetParent) &&
            ((l = 1), (o = e.nextElementSibling), ni.appendChild(e)),
          (n = vo(e)),
          u ? (i.display = u) : Wi(e, 'display'),
          l &&
            (o
              ? s.insertBefore(e, o)
              : s
              ? s.appendChild(e)
              : ni.removeChild(e))),
        r && n.length > 6 ? [n[0], n[1], n[4], n[5], n[12], n[13]] : n);
  },
  xs = function (e, r, t, i, n, s) {
    var o = e._gsap,
      u = n || Gs(e, !0),
      l = o.xOrigin || 0,
      f = o.yOrigin || 0,
      _ = o.xOffset || 0,
      h = o.yOffset || 0,
      c = u[0],
      p = u[1],
      d = u[2],
      g = u[3],
      y = u[4],
      w = u[5],
      v = r.split(' '),
      b = parseFloat(v[0]) || 0,
      k = parseFloat(v[1]) || 0,
      P,
      T,
      C,
      S;
    t
      ? u !== Gi &&
        (T = c * g - p * d) &&
        ((C = b * (g / T) + k * (-d / T) + (d * w - g * y) / T),
        (S = b * (-p / T) + k * (c / T) - (c * w - p * y) / T),
        (b = C),
        (k = S))
      : ((P = Fa(e)),
        (b = P.x + (~v[0].indexOf('%') ? (b / 100) * P.width : b)),
        (k = P.y + (~(v[1] || v[0]).indexOf('%') ? (k / 100) * P.height : k))),
      i || (i !== !1 && o.smooth)
        ? ((y = b - l),
          (w = k - f),
          (o.xOffset = _ + (y * c + w * d) - y),
          (o.yOffset = h + (y * p + w * g) - w))
        : (o.xOffset = o.yOffset = 0),
      (o.xOrigin = b),
      (o.yOrigin = k),
      (o.smooth = !!i),
      (o.origin = r),
      (o.originIsAbsolute = !!t),
      (e.style[Ft] = '0px 0px'),
      s &&
        (fr(s, o, 'xOrigin', l, b),
        fr(s, o, 'yOrigin', f, k),
        fr(s, o, 'xOffset', _, o.xOffset),
        fr(s, o, 'yOffset', h, o.yOffset)),
      e.setAttribute('data-svg-origin', b + ' ' + k);
  },
  Hi = function (e, r) {
    var t = e._gsap || new xa(e);
    if ('x' in t && !r && !t.uncache) return t;
    var i = e.style,
      n = t.scaleX < 0,
      s = 'px',
      o = 'deg',
      u = getComputedStyle(e),
      l = $t(e, Ft) || '0',
      f,
      _,
      h,
      c,
      p,
      d,
      g,
      y,
      w,
      v,
      b,
      k,
      P,
      T,
      C,
      S,
      M,
      D,
      E,
      Z,
      Y,
      B,
      L,
      U,
      N,
      Q,
      m,
      ke,
      Fe,
      St,
      Se,
      ze;
    return (
      (f = _ = h = d = g = y = w = v = b = 0),
      (c = p = 1),
      (t.svg = !!(e.getCTM && za(e))),
      u.translate &&
        ((u.translate !== 'none' ||
          u.scale !== 'none' ||
          u.rotate !== 'none') &&
          (i[ae] =
            (u.translate !== 'none'
              ? 'translate3d(' +
                (u.translate + ' 0 0').split(' ').slice(0, 3).join(', ') +
                ') '
              : '') +
            (u.rotate !== 'none' ? 'rotate(' + u.rotate + ') ' : '') +
            (u.scale !== 'none'
              ? 'scale(' + u.scale.split(' ').join(',') + ') '
              : '') +
            (u[ae] !== 'none' ? u[ae] : '')),
        (i.scale = i.rotate = i.translate = 'none')),
      (T = Gs(e, t.svg)),
      t.svg &&
        (t.uncache
          ? ((N = e.getBBox()),
            (l = t.xOrigin - N.x + 'px ' + (t.yOrigin - N.y) + 'px'),
            (U = ''))
          : (U = !r && e.getAttribute('data-svg-origin')),
        xs(e, U || l, !!U || t.originIsAbsolute, t.smooth !== !1, T)),
      (k = t.xOrigin || 0),
      (P = t.yOrigin || 0),
      T !== Gi &&
        ((D = T[0]),
        (E = T[1]),
        (Z = T[2]),
        (Y = T[3]),
        (f = B = T[4]),
        (_ = L = T[5]),
        T.length === 6
          ? ((c = Math.sqrt(D * D + E * E)),
            (p = Math.sqrt(Y * Y + Z * Z)),
            (d = D || E ? Hr(E, D) * Or : 0),
            (w = Z || Y ? Hr(Z, Y) * Or + d : 0),
            w && (p *= Math.abs(Math.cos(w * si))),
            t.svg && ((f -= k - (k * D + P * Z)), (_ -= P - (k * E + P * Y))))
          : ((ze = T[6]),
            (St = T[7]),
            (m = T[8]),
            (ke = T[9]),
            (Fe = T[10]),
            (Se = T[11]),
            (f = T[12]),
            (_ = T[13]),
            (h = T[14]),
            (C = Hr(ze, Fe)),
            (g = C * Or),
            C &&
              ((S = Math.cos(-C)),
              (M = Math.sin(-C)),
              (U = B * S + m * M),
              (N = L * S + ke * M),
              (Q = ze * S + Fe * M),
              (m = B * -M + m * S),
              (ke = L * -M + ke * S),
              (Fe = ze * -M + Fe * S),
              (Se = St * -M + Se * S),
              (B = U),
              (L = N),
              (ze = Q)),
            (C = Hr(-Z, Fe)),
            (y = C * Or),
            C &&
              ((S = Math.cos(-C)),
              (M = Math.sin(-C)),
              (U = D * S - m * M),
              (N = E * S - ke * M),
              (Q = Z * S - Fe * M),
              (Se = Y * M + Se * S),
              (D = U),
              (E = N),
              (Z = Q)),
            (C = Hr(E, D)),
            (d = C * Or),
            C &&
              ((S = Math.cos(C)),
              (M = Math.sin(C)),
              (U = D * S + E * M),
              (N = B * S + L * M),
              (E = E * S - D * M),
              (L = L * S - B * M),
              (D = U),
              (B = N)),
            g &&
              Math.abs(g) + Math.abs(d) > 359.9 &&
              ((g = d = 0), (y = 180 - y)),
            (c = ge(Math.sqrt(D * D + E * E + Z * Z))),
            (p = ge(Math.sqrt(L * L + ze * ze))),
            (C = Hr(B, L)),
            (w = Math.abs(C) > 2e-4 ? C * Or : 0),
            (b = Se ? 1 / (Se < 0 ? -Se : Se) : 0)),
        t.svg &&
          ((U = e.getAttribute('transform')),
          (t.forceCSS = e.setAttribute('transform', '') || !Ia($t(e, ae))),
          U && e.setAttribute('transform', U))),
      Math.abs(w) > 90 &&
        Math.abs(w) < 270 &&
        (n
          ? ((c *= -1), (w += d <= 0 ? 180 : -180), (d += d <= 0 ? 180 : -180))
          : ((p *= -1), (w += w <= 0 ? 180 : -180))),
      (r = r || t.uncache),
      (t.x =
        f -
        ((t.xPercent =
          f &&
          ((!r && t.xPercent) ||
            (Math.round(e.offsetWidth / 2) === Math.round(-f) ? -50 : 0)))
          ? (e.offsetWidth * t.xPercent) / 100
          : 0) +
        s),
      (t.y =
        _ -
        ((t.yPercent =
          _ &&
          ((!r && t.yPercent) ||
            (Math.round(e.offsetHeight / 2) === Math.round(-_) ? -50 : 0)))
          ? (e.offsetHeight * t.yPercent) / 100
          : 0) +
        s),
      (t.z = h + s),
      (t.scaleX = ge(c)),
      (t.scaleY = ge(p)),
      (t.rotation = ge(d) + o),
      (t.rotationX = ge(g) + o),
      (t.rotationY = ge(y) + o),
      (t.skewX = w + o),
      (t.skewY = v + o),
      (t.transformPerspective = b + s),
      (t.zOrigin = parseFloat(l.split(' ')[2]) || 0) && (i[Ft] = Dn(l)),
      (t.xOffset = t.yOffset = 0),
      (t.force3D = _t.force3D),
      (t.renderTransform = t.svg ? Al : Ra ? Ba : El),
      (t.uncache = 0),
      t
    );
  },
  Dn = function (e) {
    return (e = e.split(' '))[0] + ' ' + e[1];
  },
  Zn = function (e, r, t) {
    var i = Ne(r);
    return ge(parseFloat(r) + parseFloat(yr(e, 'x', t + 'px', i))) + i;
  },
  El = function (e, r) {
    (r.z = '0px'),
      (r.rotationY = r.rotationX = '0deg'),
      (r.force3D = 0),
      Ba(e, r);
  },
  Pr = '0deg',
  Ti = '0px',
  Cr = ') ',
  Ba = function (e, r) {
    var t = r || this,
      i = t.xPercent,
      n = t.yPercent,
      s = t.x,
      o = t.y,
      u = t.z,
      l = t.rotation,
      f = t.rotationY,
      _ = t.rotationX,
      h = t.skewX,
      c = t.skewY,
      p = t.scaleX,
      d = t.scaleY,
      g = t.transformPerspective,
      y = t.force3D,
      w = t.target,
      v = t.zOrigin,
      b = '',
      k = (y === 'auto' && e && e !== 1) || y === !0;
    if (v && (_ !== Pr || f !== Pr)) {
      var P = parseFloat(f) * si,
        T = Math.sin(P),
        C = Math.cos(P),
        S;
      (P = parseFloat(_) * si),
        (S = Math.cos(P)),
        (s = Zn(w, s, T * S * -v)),
        (o = Zn(w, o, -Math.sin(P) * -v)),
        (u = Zn(w, u, C * S * -v + v));
    }
    g !== Ti && (b += 'perspective(' + g + Cr),
      (i || n) && (b += 'translate(' + i + '%, ' + n + '%) '),
      (k || s !== Ti || o !== Ti || u !== Ti) &&
        (b +=
          u !== Ti || k
            ? 'translate3d(' + s + ', ' + o + ', ' + u + ') '
            : 'translate(' + s + ', ' + o + Cr),
      l !== Pr && (b += 'rotate(' + l + Cr),
      f !== Pr && (b += 'rotateY(' + f + Cr),
      _ !== Pr && (b += 'rotateX(' + _ + Cr),
      (h !== Pr || c !== Pr) && (b += 'skew(' + h + ', ' + c + Cr),
      (p !== 1 || d !== 1) && (b += 'scale(' + p + ', ' + d + Cr),
      (w.style[ae] = b || 'translate(0, 0)');
  },
  Al = function (e, r) {
    var t = r || this,
      i = t.xPercent,
      n = t.yPercent,
      s = t.x,
      o = t.y,
      u = t.rotation,
      l = t.skewX,
      f = t.skewY,
      _ = t.scaleX,
      h = t.scaleY,
      c = t.target,
      p = t.xOrigin,
      d = t.yOrigin,
      g = t.xOffset,
      y = t.yOffset,
      w = t.forceCSS,
      v = parseFloat(s),
      b = parseFloat(o),
      k,
      P,
      T,
      C,
      S;
    (u = parseFloat(u)),
      (l = parseFloat(l)),
      (f = parseFloat(f)),
      f && ((f = parseFloat(f)), (l += f), (u += f)),
      u || l
        ? ((u *= si),
          (l *= si),
          (k = Math.cos(u) * _),
          (P = Math.sin(u) * _),
          (T = Math.sin(u - l) * -h),
          (C = Math.cos(u - l) * h),
          l &&
            ((f *= si),
            (S = Math.tan(l - f)),
            (S = Math.sqrt(1 + S * S)),
            (T *= S),
            (C *= S),
            f &&
              ((S = Math.tan(f)),
              (S = Math.sqrt(1 + S * S)),
              (k *= S),
              (P *= S))),
          (k = ge(k)),
          (P = ge(P)),
          (T = ge(T)),
          (C = ge(C)))
        : ((k = _), (C = h), (P = T = 0)),
      ((v && !~(s + '').indexOf('px')) || (b && !~(o + '').indexOf('px'))) &&
        ((v = yr(c, 'x', s, 'px')), (b = yr(c, 'y', o, 'px'))),
      (p || d || g || y) &&
        ((v = ge(v + p - (p * k + d * T) + g)),
        (b = ge(b + d - (p * P + d * C) + y))),
      (i || n) &&
        ((S = c.getBBox()),
        (v = ge(v + (i / 100) * S.width)),
        (b = ge(b + (n / 100) * S.height))),
      (S =
        'matrix(' + k + ',' + P + ',' + T + ',' + C + ',' + v + ',' + b + ')'),
      c.setAttribute('transform', S),
      w && (c.style[ae] = S);
  },
  Rl = function (e, r, t, i, n) {
    var s = 360,
      o = Me(n),
      u = parseFloat(n) * (o && ~n.indexOf('rad') ? Or : 1),
      l = u - i,
      f = i + l + 'deg',
      _,
      h;
    return (
      o &&
        ((_ = n.split('_')[1]),
        _ === 'short' && ((l %= s), l !== l % (s / 2) && (l += l < 0 ? s : -s)),
        _ === 'cw' && l < 0
          ? (l = ((l + s * _o) % s) - ~~(l / s) * s)
          : _ === 'ccw' && l > 0 && (l = ((l - s * _o) % s) - ~~(l / s) * s)),
      (e._pt = h = new it(e._pt, r, t, i, l, gl)),
      (h.e = f),
      (h.u = 'deg'),
      e._props.push(t),
      h
    );
  },
  xo = function (e, r) {
    for (var t in r) e[t] = r[t];
    return e;
  },
  Fl = function (e, r, t) {
    var i = xo({}, t._gsap),
      n = 'perspective,force3D,transformOrigin,svgOrigin',
      s = t.style,
      o,
      u,
      l,
      f,
      _,
      h,
      c,
      p;
    i.svg
      ? ((l = t.getAttribute('transform')),
        t.setAttribute('transform', ''),
        (s[ae] = r),
        (o = Hi(t, 1)),
        Wi(t, ae),
        t.setAttribute('transform', l))
      : ((l = getComputedStyle(t)[ae]),
        (s[ae] = r),
        (o = Hi(t, 1)),
        (s[ae] = l));
    for (u in rr)
      (l = i[u]),
        (f = o[u]),
        l !== f &&
          n.indexOf(u) < 0 &&
          ((c = Ne(l)),
          (p = Ne(f)),
          (_ = c !== p ? yr(t, u, l, p) : parseFloat(l)),
          (h = parseFloat(f)),
          (e._pt = new it(e._pt, o, u, _, h - _, ms)),
          (e._pt.u = p || 0),
          e._props.push(u));
    xo(o, i);
  };
rt('padding,margin,Width,Radius', function (a, e) {
  var r = 'Top',
    t = 'Right',
    i = 'Bottom',
    n = 'Left',
    s = (e < 3 ? [r, t, i, n] : [r + n, r + t, i + t, i + n]).map(function (o) {
      return e < 2 ? a + o : 'border' + o + a;
    });
  Mn[e > 1 ? 'border' + a : a] = function (o, u, l, f, _) {
    var h, c;
    if (arguments.length < 4)
      return (
        (h = s.map(function (p) {
          return Zt(o, p, l);
        })),
        (c = h.join(' ')),
        c.split(h[0]).length === 5 ? h[0] : c
      );
    (h = (f + '').split(' ')),
      (c = {}),
      s.forEach(function (p, d) {
        return (c[p] = h[d] = h[d] || h[((d - 1) / 2) | 0]);
      }),
      o.init(u, c, _);
  };
});
var Na = {
  name: 'css',
  register: vs,
  targetTest: function (e) {
    return e.style && e.nodeType;
  },
  init: function (e, r, t, i, n) {
    var s = this._props,
      o = e.style,
      u = t.vars.startAt,
      l,
      f,
      _,
      h,
      c,
      p,
      d,
      g,
      y,
      w,
      v,
      b,
      k,
      P,
      T,
      C;
    Us || vs(),
      (this.styles = this.styles || Aa(e)),
      (C = this.styles.props),
      (this.tween = t);
    for (d in r)
      if (d !== 'autoRound' && ((f = r[d]), !(lt[d] && ba(d, r, t, i, e, n)))) {
        if (
          ((c = typeof f),
          (p = Mn[d]),
          c === 'function' && ((f = f.call(t, i, e, n)), (c = typeof f)),
          c === 'string' && ~f.indexOf('random(') && (f = Ui(f)),
          p)
        )
          p(this, e, d, f, t) && (T = 1);
        else if (d.substr(0, 2) === '--')
          (l = (getComputedStyle(e).getPropertyValue(d) + '').trim()),
            (f += ''),
            (pr.lastIndex = 0),
            pr.test(l) || ((g = Ne(l)), (y = Ne(f))),
            y ? g !== y && (l = yr(e, d, l, y) + y) : g && (f += g),
            this.add(o, 'setProperty', l, f, i, n, 0, 0, d),
            s.push(d),
            C.push(d, 0, o[d]);
        else if (c !== 'undefined') {
          if (
            (u && d in u
              ? ((l = typeof u[d] == 'function' ? u[d].call(t, i, e, n) : u[d]),
                Me(l) && ~l.indexOf('random(') && (l = Ui(l)),
                Ne(l + '') || (l += _t.units[d] || Ne(Zt(e, d)) || ''),
                (l + '').charAt(1) === '=' && (l = Zt(e, d)))
              : (l = Zt(e, d)),
            (h = parseFloat(l)),
            (w = c === 'string' && f.charAt(1) === '=' && f.substr(0, 2)),
            w && (f = f.substr(2)),
            (_ = parseFloat(f)),
            d in Jt &&
              (d === 'autoAlpha' &&
                (h === 1 && Zt(e, 'visibility') === 'hidden' && _ && (h = 0),
                C.push('visibility', 0, o.visibility),
                fr(
                  this,
                  o,
                  'visibility',
                  h ? 'inherit' : 'hidden',
                  _ ? 'inherit' : 'hidden',
                  !_
                )),
              d !== 'scale' &&
                d !== 'transform' &&
                ((d = Jt[d]), ~d.indexOf(',') && (d = d.split(',')[0]))),
            (v = d in rr),
            v)
          ) {
            if (
              (this.styles.save(d),
              b ||
                ((k = e._gsap),
                (k.renderTransform && !r.parseTransform) ||
                  Hi(e, r.parseTransform),
                (P = r.smoothOrigin !== !1 && k.smooth),
                (b = this._pt =
                  new it(this._pt, o, ae, 0, 1, k.renderTransform, k, 0, -1)),
                (b.dep = 1)),
              d === 'scale')
            )
              (this._pt = new it(
                this._pt,
                k,
                'scaleY',
                k.scaleY,
                (w ? ii(k.scaleY, w + _) : _) - k.scaleY || 0,
                ms
              )),
                (this._pt.u = 0),
                s.push('scaleY', d),
                (d += 'X');
            else if (d === 'transformOrigin') {
              C.push(Ft, 0, o[Ft]),
                (f = Ml(f)),
                k.svg
                  ? xs(e, f, 0, P, 0, this)
                  : ((y = parseFloat(f.split(' ')[2]) || 0),
                    y !== k.zOrigin && fr(this, k, 'zOrigin', k.zOrigin, y),
                    fr(this, o, d, Dn(l), Dn(f)));
              continue;
            } else if (d === 'svgOrigin') {
              xs(e, f, 1, P, 0, this);
              continue;
            } else if (d in La) {
              Rl(this, k, d, h, w ? ii(h, w + f) : f);
              continue;
            } else if (d === 'smoothOrigin') {
              fr(this, k, 'smooth', k.smooth, f);
              continue;
            } else if (d === 'force3D') {
              k[d] = f;
              continue;
            } else if (d === 'transform') {
              Fl(this, f, e);
              continue;
            }
          } else d in o || (d = di(d) || d);
          if (v || ((_ || _ === 0) && (h || h === 0) && !pl.test(f) && d in o))
            (g = (l + '').substr((h + '').length)),
              _ || (_ = 0),
              (y = Ne(f) || (d in _t.units ? _t.units[d] : g)),
              g !== y && (h = yr(e, d, l, y)),
              (this._pt = new it(
                this._pt,
                v ? k : o,
                d,
                h,
                (w ? ii(h, w + _) : _) - h,
                !v && (y === 'px' || d === 'zIndex') && r.autoRound !== !1
                  ? yl
                  : ms
              )),
              (this._pt.u = y || 0),
              g !== y && y !== '%' && ((this._pt.b = l), (this._pt.r = ml));
          else if (d in o) Ol.call(this, e, d, l, w ? w + f : f);
          else if (d in e) this.add(e, d, l || e[d], w ? w + f : f, i, n);
          else if (d !== 'parseTransform') {
            zs(d, f);
            continue;
          }
          v || (d in o ? C.push(d, 0, o[d]) : C.push(d, 1, l || e[d])),
            s.push(d);
        }
      }
    T && Ca(this);
  },
  render: function (e, r) {
    if (r.tween._time || !qs())
      for (var t = r._pt; t; ) t.r(e, t.d), (t = t._next);
    else r.styles.revert();
  },
  get: Zt,
  aliases: Jt,
  getSetter: function (e, r, t) {
    var i = Jt[r];
    return (
      i && i.indexOf(',') < 0 && (r = i),
      r in rr && r !== Ft && (e._gsap.x || Zt(e, 'x'))
        ? t && ho === t
          ? r === 'scale'
            ? wl
            : bl
          : (ho = t || {}) && (r === 'scale' ? Tl : kl)
        : e.style && !Rs(e.style[r])
        ? vl
        : ~r.indexOf('-')
        ? xl
        : Vs(e, r)
    );
  },
  core: { _removeProperty: Wi, _getMatrix: Gs },
};
pt.utils.checkPrefix = di;
pt.core.getStyleSaver = Aa;
(function (a, e, r, t) {
  var i = rt(a + ',' + e + ',' + r, function (n) {
    rr[n] = 1;
  });
  rt(e, function (n) {
    (_t.units[n] = 'deg'), (La[n] = 1);
  }),
    (Jt[i[13]] = a + ',' + e),
    rt(t, function (n) {
      var s = n.split(':');
      Jt[s[1]] = i[s[0]];
    });
})(
  'x,y,z,scale,scaleX,scaleY,xPercent,yPercent',
  'rotation,rotationX,rotationY,skewX,skewY',
  'transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective',
  '0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY'
);
rt(
  'x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective',
  function (a) {
    _t.units[a] = 'px';
  }
);
pt.registerPlugin(Na);
var Yn = pt.registerPlugin(Na) || pt;
Yn.core.Tween;
/*!
 * EasePack 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var ct,
  Ji,
  Ya = function () {
    return (
      ct ||
      (typeof window < 'u' && (ct = window.gsap) && ct.registerPlugin && ct)
    );
  },
  bs = function (e, r) {
    return !!(typeof e > 'u' ? r : e && !~(e + '').indexOf('false'));
  },
  zl = function (e) {
    if (((ct = e || Ya()), ct)) {
      Ji = ct.registerEase;
      var r = ct.parseEase(),
        t = function (s) {
          return function (o) {
            var u = 0.5 + o / 2;
            s.config = function (l) {
              return s(2 * (1 - l) * l * u + l * l);
            };
          };
        },
        i;
      for (i in r) r[i].config || t(r[i]);
      Ji('slow', Nr), Ji('expoScale', Hs), Ji('rough', Ki);
      for (i in Fi) i !== 'version' && ct.core.globals(i, Fi[i]);
    }
  },
  Xa = function (e, r, t) {
    e = Math.min(1, e || 0.7);
    var i = e < 1 ? (r || r === 0 ? r : 0.7) : 0,
      n = (1 - e) / 2,
      s = n + e,
      o = bs(t);
    return function (u) {
      var l = u + (0.5 - u) * i;
      return u < n
        ? o
          ? 1 - (u = 1 - u / n) * u
          : l - (u = 1 - u / n) * u * u * u * l
        : u > s
        ? o
          ? u === 1
            ? 0
            : 1 - (u = (u - s) / n) * u
          : l + (u - l) * (u = (u - s) / n) * u * u * u
        : o
        ? 1
        : l;
    };
  },
  Va = function (e, r, t) {
    var i = Math.log(r / e),
      n = r - e;
    return (
      t && (t = ct.parseEase(t)),
      function (s) {
        return (e * Math.exp(i * (t ? t(s) : s)) - e) / n;
      }
    );
  },
  Qn = function (e, r, t) {
    (this.t = e),
      (this.v = r),
      t &&
        ((this.next = t),
        (t.prev = this),
        (this.c = t.v - r),
        (this.gap = t.t - e));
  },
  $a = function (e) {
    typeof e != 'object' && (e = { points: +e || 20 });
    for (
      var r = e.taper || 'none',
        t = [],
        i = 0,
        n = (+e.points || 20) | 0,
        s = n,
        o = bs(e.randomize, !0),
        u = bs(e.clamp),
        l = ct ? ct.parseEase(e.template) : 0,
        f = (+e.strength || 1) * 0.4,
        _,
        h,
        c,
        p,
        d,
        g,
        y;
      --s > -1;

    )
      (_ = o ? Math.random() : (1 / n) * s),
        (h = l ? l(_) : _),
        r === 'none'
          ? (c = f)
          : r === 'out'
          ? ((p = 1 - _), (c = p * p * f))
          : r === 'in'
          ? (c = _ * _ * f)
          : _ < 0.5
          ? ((p = _ * 2), (c = p * p * 0.5 * f))
          : ((p = (1 - _) * 2), (c = p * p * 0.5 * f)),
        o
          ? (h += Math.random() * c - c * 0.5)
          : s % 2
          ? (h += c * 0.5)
          : (h -= c * 0.5),
        u && (h > 1 ? (h = 1) : h < 0 && (h = 0)),
        (t[i++] = { x: _, y: h });
    for (
      t.sort(function (w, v) {
        return w.x - v.x;
      }),
        g = new Qn(1, 1, null),
        s = n;
      s--;

    )
      (d = t[s]), (g = new Qn(d.x, d.y, g));
    return (
      (y = new Qn(0, 0, g.t ? g : g.next)),
      function (w) {
        var v = y;
        if (w > v.t) {
          for (; v.next && w >= v.t; ) v = v.next;
          v = v.prev;
        } else for (; v.prev && w <= v.t; ) v = v.prev;
        return (y = v), v.v + ((w - v.t) / v.gap) * v.c;
      }
    );
  },
  Nr = Xa(0.7);
Nr.ease = Nr;
Nr.config = Xa;
var Hs = Va(1, 2);
Hs.config = Va;
var Ki = $a();
Ki.ease = Ki;
Ki.config = $a;
var Fi = { SlowMo: Nr, RoughEase: Ki, ExpoScaleEase: Hs };
for (var bo in Fi) (Fi[bo].register = zl), (Fi[bo].version = '3.11.4');
Ya() && ct.registerPlugin(Nr);
const {
    textAmountTime: Ll,
    backConfig: Il,
    elasticConfig: wo,
    slowMoConfig: To,
    scaleDownFrom: ko,
    coverColor: Bl,
    effectDuration: ie,
    textDelayTime: Nl,
  } = Es,
  Yl = a => {
    const e = {},
      r = {},
      t = {},
      i = {};
    switch (a) {
      case 'root-margin100':
        i.start = 'top 100%';
        break;
      case 'root-margin90':
        i.start = 'top 90%';
        break;
      case 'root-margin80':
        i.start = 'top 80%';
        break;
      case 'root-margin70':
        i.start = 'top 70%';
        break;
      case 'root-margin60':
        i.start = 'top 60%';
        break;
      case 'root-margin50':
        i.start = 'top 50%';
        break;
      case 'root-margin40':
        i.start = 'top 40%';
        break;
      case 'root-margin30':
        i.start = 'top 30%';
        break;
      case 'root-margin20':
        i.start = 'top 20%';
        break;
      case 'root-margin10':
        i.start = 'top 10%';
        break;
      case 'alpha100':
        e.autoAlpha = 1;
        break;
      case 'alpha50':
        e.autoAlpha = 0.5;
        break;
      case 'alpha70':
        e.autoAlpha = 0.7;
        break;
      case 'alpha30':
        e.autoAlpha = 0.3;
        break;
      case 'alpha0':
        e.autoAlpha = 0;
        break;
      case 'duration2':
        r.duration = ie * 2;
        break;
      case 'duration3':
        r.duration = ie * 3;
        break;
      case 'duration4':
        r.duration = ie * 4;
        break;
      case 'duration5':
        r.duration = ie * 5;
        break;
      case 'duration6':
        r.duration = ie * 6;
        break;
      case 'duration7':
        r.duration = ie * 7;
        break;
      case 'duration8':
        r.duration = ie * 8;
        break;
      case 'duration9':
        r.duration = ie * 9;
        break;
      case 'duration10':
        r.duration = ie * 10;
        break;
      case 'duration11':
        r.duration = ie * 11;
        break;
      case 'duration12':
        r.duration = ie * 12;
        break;
      case 'shuffle':
        t.from = 'random';
        break;
      case 'center':
        t.from = 'center';
        break;
      case 'end':
        t.from = 'end';
        break;
      case 'edges':
        t.from = 'edges';
        break;
      case 'amount':
        t.amount = Ll;
        break;
      case 'delay1':
        r.delay = ie;
        break;
      case 'delay2':
        r.delay = ie * 2;
        break;
      case 'delay3':
        r.delay = ie * 3;
        break;
      case 'delay4':
        r.delay = ie * 4;
        break;
      case 'delay5':
        r.delay = ie * 5;
        break;
      case 'delay6':
        r.delay = ie * 6;
        break;
      case 'delay7':
        r.delay = ie * 7;
        break;
      case 'delay8':
        r.delay = ie * 8;
        break;
      case 'delay9':
        r.delay = ie * 9;
        break;
      case 'delay10':
        r.delay = ie * 10;
        break;
      case 'delay11':
        r.delay = ie * 11;
        break;
      case 'delay12':
        r.delay = ie * 12;
        break;
      case 'vertical':
        e.y = '-100vh';
        break;
      case 'vertical-down':
        e.y = '-100vh';
        break;
      case 'vertical-up':
        e.y = '100vh';
        break;
      case 'horizontal':
        e.x = '100vw';
        break;
      case 'fall':
        e.y = -100;
        break;
      case 'rise':
        e.y = 100;
        break;
      case 'item-left':
        e.x = '100%';
        break;
      case 'item-right':
        e.x = '-100%';
        break;
      case 'item-fall':
        e.y = '-100%';
        break;
      case 'item-rise':
        e.y = '100%';
        break;
      case 'linear':
        r.ease = lo.easeNone;
        break;
      case 'back':
        r.ease = cl.easeOut.config(Il);
        break;
      case 'bounce':
        r.ease = hl.easeOut;
        break;
      case 'elastic':
        r.ease = fl.easeOut.config(wo[0], wo[1]);
        break;
      case 'stepped':
        r.ease = fo.config(2);
        break;
      case 'slowMo':
        r.ease = Nr.ease.config(To[0], To[1], !1);
        break;
      case 'scale-down':
        e.scale = ko;
        break;
      case 'scale-up':
        e.scale = 0;
        break;
      case 'rotate':
        e.rotation = 360;
        break;
      case 'rotate2':
        e.rotation = 720;
        break;
      case 'rotateX':
        e.rotationX = 360;
        break;
      case 'rotateY':
        e.rotationY = 360;
        break;
      case 'rotate-radius05':
        e.transformOrigin = '50px center';
        break;
      case 'rotate-radius10':
        e.transformOrigin = '100px center';
        break;
      case 'rotate-radius15':
        e.transformOrigin = '150px center';
        break;
      case 'rotate-radius20':
        e.transformOrigin = '200px center';
        break;
      case 'rotate-radius25':
        e.transformOrigin = '250px center';
        break;
      case 'rotate-radius30':
        e.transformOrigin = '300px center';
        break;
      case 'whirl-wind':
        (e.transformOrigin = '150px center'),
          (e.rotation = 360),
          (r.duration = 1);
        break;
      case 'whirl-wind2':
        (e.transformOrigin = '150px center'),
          (e.rotation = 720),
          (r.duration = 1);
        break;
      case 'standup':
        (e.rotationX = 90), (e.transformOrigin = 'bottom'), (r.rotationX = 0);
        break;
      case 'hang-down':
        (e.rotationX = 90), (e.transformOrigin = 'top'), (r.rotationX = 0);
        break;
      case 'typewriter':
        (e.scale = 5), (r.ease = fo.config(2)), (t.each = Nl * 7);
        break;
      case 'blur':
        (e.autoAlpha = 100), (e.filter = 'blur(4px)'), (r.filter = 'blur(0)');
        break;
      case 'marker':
        i.markers = !0;
        break;
      case 'repeat':
        (r.repeat = -1), (r.repeatDelay = 1), (r.yoyo = !0);
        break;
      case 'cover':
        (e.autoAlpha = 1),
          (e.backgroundColor = Bl),
          (r.x = '100%'),
          (r.autoAlpha = 1),
          (r.duration = ie),
          (r.ease = lo.easeNone);
        break;
      case 'thumbnail-animation':
        (e.scale = ko), (e.autoAlpha = 1);
        break;
    }
    return { fromProps: e, toProps: r, staggerProps: t, triggerProps: i };
  },
  { textDelayTime: Xl, rootMargin: Vl, initialTransparency: $l } = Es,
  En = a => {
    let e = { autoAlpha: $l },
      r,
      t = { each: Xl },
      i = { start: Vl };
    return (
      a.classList.forEach(n => {
        const s = Yl(n);
        return (
          (e = { ...e, ...s.fromProps }),
          (r = { ...r, ...s.toProps }),
          (t = { ...t, ...s.staggerProps }),
          (i = { ...i, ...s.triggerProps }),
          s
        );
      }),
      { fromProps: e, toProps: r, staggerProps: t, triggerProps: i }
    );
  };
function So(a, e) {
  for (var r = 0; r < e.length; r++) {
    var t = e[r];
    (t.enumerable = t.enumerable || !1),
      (t.configurable = !0),
      'value' in t && (t.writable = !0),
      Object.defineProperty(a, t.key, t);
  }
}
function Ul(a, e, r) {
  return e && So(a.prototype, e), r && So(a, r), a;
}
/*!
 * Observer 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var Re,
  ws,
  ht,
  cr,
  hr,
  oi,
  Ua,
  Mr,
  zi,
  qa,
  er,
  Mt,
  Wa,
  Ga = function () {
    return (
      Re ||
      (typeof window < 'u' && (Re = window.gsap) && Re.registerPlugin && Re)
    );
  },
  Ha = 1,
  ti = [],
  $ = [],
  Ut = [],
  Li = Date.now,
  Ts = function (e, r) {
    return r;
  },
  ql = function () {
    var e = zi.core,
      r = e.bridge || {},
      t = e._scrollers,
      i = e._proxies;
    t.push.apply(t, $),
      i.push.apply(i, Ut),
      ($ = t),
      (Ut = i),
      (Ts = function (s, o) {
        return r[s](o);
      });
  },
  gr = function (e, r) {
    return ~Ut.indexOf(e) && Ut[Ut.indexOf(e) + 1][r];
  },
  Ii = function (e) {
    return !!~qa.indexOf(e);
  },
  Qe = function (e, r, t, i, n) {
    return e.addEventListener(r, t, { passive: !i, capture: !!n });
  },
  Ge = function (e, r, t, i) {
    return e.removeEventListener(r, t, !!i);
  },
  en = 'scrollLeft',
  tn = 'scrollTop',
  ks = function () {
    return (er && er.isPressed) || $.cache++;
  },
  An = function (e, r) {
    var t = function i(n) {
      if (n || n === 0) {
        Ha && (ht.history.scrollRestoration = 'manual');
        var s = er && er.isPressed;
        (n = i.v = Math.round(n) || (er && er.iOS ? 1 : 0)),
          e(n),
          (i.cacheID = $.cache),
          s && Ts('ss', n);
      } else
        (r || $.cache !== i.cacheID || Ts('ref')) &&
          ((i.cacheID = $.cache), (i.v = e()));
      return i.v + i.offset;
    };
    return (t.offset = 0), e && t;
  },
  je = {
    s: en,
    p: 'left',
    p2: 'Left',
    os: 'right',
    os2: 'Right',
    d: 'width',
    d2: 'Width',
    a: 'x',
    sc: An(function (a) {
      return arguments.length
        ? ht.scrollTo(a, Te.sc())
        : ht.pageXOffset || cr[en] || hr[en] || oi[en] || 0;
    }),
  },
  Te = {
    s: tn,
    p: 'top',
    p2: 'Top',
    os: 'bottom',
    os2: 'Bottom',
    d: 'height',
    d2: 'Height',
    a: 'y',
    op: je,
    sc: An(function (a) {
      return arguments.length
        ? ht.scrollTo(je.sc(), a)
        : ht.pageYOffset || cr[tn] || hr[tn] || oi[tn] || 0;
    }),
  },
  Je = function (e) {
    return (
      Re.utils.toArray(e)[0] ||
      (typeof e == 'string' && Re.config().nullTargetWarn !== !1
        ? console.warn('Element not found:', e)
        : null)
    );
  },
  vr = function (e, r) {
    var t = r.s,
      i = r.sc;
    Ii(e) && (e = cr.scrollingElement || hr);
    var n = $.indexOf(e),
      s = i === Te.sc ? 1 : 2;
    !~n && (n = $.push(e) - 1), $[n + s] || e.addEventListener('scroll', ks);
    var o = $[n + s],
      u =
        o ||
        ($[n + s] =
          An(gr(e, t), !0) ||
          (Ii(e)
            ? i
            : An(function (l) {
                return arguments.length ? (e[t] = l) : e[t];
              })));
    return (
      (u.target = e),
      o || (u.smooth = Re.getProperty(e, 'scrollBehavior') === 'smooth'),
      u
    );
  },
  Ss = function (e, r, t) {
    var i = e,
      n = e,
      s = Li(),
      o = s,
      u = r || 50,
      l = Math.max(500, u * 3),
      f = function (p, d) {
        var g = Li();
        d || g - s > u
          ? ((n = i), (i = p), (o = s), (s = g))
          : t
          ? (i += p)
          : (i = n + ((p - n) / (g - o)) * (s - o));
      },
      _ = function () {
        (n = i = t ? 0 : i), (o = s = 0);
      },
      h = function (p) {
        var d = o,
          g = n,
          y = Li();
        return (
          (p || p === 0) && p !== i && f(p),
          s === o || y - o > l
            ? 0
            : ((i + (t ? g : -g)) / ((t ? y : s) - d)) * 1e3
        );
      };
    return { update: f, reset: _, getVelocity: h };
  },
  ki = function (e, r) {
    return (
      r && !e._gsapAllow && e.preventDefault(),
      e.changedTouches ? e.changedTouches[0] : e
    );
  },
  Po = function (e) {
    var r = Math.max.apply(Math, e),
      t = Math.min.apply(Math, e);
    return Math.abs(r) >= Math.abs(t) ? r : t;
  },
  Ka = function () {
    (zi = Re.core.globals().ScrollTrigger), zi && zi.core && ql();
  },
  ja = function (e) {
    return (
      (Re = e || Ga()),
      Re &&
        typeof document < 'u' &&
        document.body &&
        ((ht = window),
        (cr = document),
        (hr = cr.documentElement),
        (oi = cr.body),
        (qa = [ht, cr, hr, oi]),
        Re.utils.clamp,
        (Wa = Re.core.context || function () {}),
        (Mr = 'onpointerenter' in oi ? 'pointer' : 'mouse'),
        (Ua = xe.isTouch =
          ht.matchMedia &&
          ht.matchMedia('(hover: none), (pointer: coarse)').matches
            ? 1
            : 'ontouchstart' in ht ||
              navigator.maxTouchPoints > 0 ||
              navigator.msMaxTouchPoints > 0
            ? 2
            : 0),
        (Mt = xe.eventTypes =
          (
            'ontouchstart' in hr
              ? 'touchstart,touchmove,touchcancel,touchend'
              : 'onpointerdown' in hr
              ? 'pointerdown,pointermove,pointercancel,pointerup'
              : 'mousedown,mousemove,mouseup,mouseup'
          ).split(',')),
        setTimeout(function () {
          return (Ha = 0);
        }, 500),
        Ka(),
        (ws = 1)),
      ws
    );
  };
je.op = Te;
$.cache = 0;
var xe = (function () {
  function a(r) {
    this.init(r);
  }
  var e = a.prototype;
  return (
    (e.init = function (t) {
      ws || ja(Re) || console.warn('Please gsap.registerPlugin(Observer)'),
        zi || Ka();
      var i = t.tolerance,
        n = t.dragMinimum,
        s = t.type,
        o = t.target,
        u = t.lineHeight,
        l = t.debounce,
        f = t.preventDefault,
        _ = t.onStop,
        h = t.onStopDelay,
        c = t.ignore,
        p = t.wheelSpeed,
        d = t.event,
        g = t.onDragStart,
        y = t.onDragEnd,
        w = t.onDrag,
        v = t.onPress,
        b = t.onRelease,
        k = t.onRight,
        P = t.onLeft,
        T = t.onUp,
        C = t.onDown,
        S = t.onChangeX,
        M = t.onChangeY,
        D = t.onChange,
        E = t.onToggleX,
        Z = t.onToggleY,
        Y = t.onHover,
        B = t.onHoverEnd,
        L = t.onMove,
        U = t.ignoreCheck,
        N = t.isNormalizer,
        Q = t.onGestureStart,
        m = t.onGestureEnd,
        ke = t.onWheel,
        Fe = t.onEnable,
        St = t.onDisable,
        Se = t.onClick,
        ze = t.scrollSpeed,
        re = t.capture,
        Le = t.allowClicks,
        Ve = t.lockAxis,
        gi = t.onLockAxis;
      (this.target = o = Je(o) || hr),
        (this.vars = t),
        c && (c = Re.utils.toArray(c)),
        (i = i || 1e-9),
        (n = n || 0),
        (p = p || 1),
        (ze = ze || 1),
        (s = s || 'wheel,touch,pointer'),
        (l = l !== !1),
        u || (u = parseFloat(ht.getComputedStyle(oi).lineHeight) || 22);
      var nt,
        gt,
        K,
        Ie,
        st,
        zt,
        $e,
        x = this,
        Wt = 0,
        se = 0,
        ir = vr(o, je),
        nr = vr(o, Te),
        Ur = ir(),
        Ue = nr(),
        mi =
          ~s.indexOf('touch') &&
          !~s.indexOf('pointer') &&
          Mt[0] === 'pointerdown',
        sr = Ii(o),
        de = o.ownerDocument || cr,
        ot = [0, 0, 0],
        qe = [0, 0, 0],
        yi = 0,
        We = function () {
          return (yi = Li());
        },
        Lt = function (R, O) {
          return (
            ((x.event = R) && c && ~c.indexOf(R.target)) ||
            (O && mi && R.pointerType !== 'touch') ||
            (U && U(R, O))
          );
        },
        vi = function () {
          x._vx.reset(), x._vy.reset(), gt.pause(), _ && _(x);
        },
        or = function () {
          var R = (x.deltaX = Po(ot)),
            O = (x.deltaY = Po(qe)),
            F = Math.abs(R) >= i,
            z = Math.abs(O) >= i;
          D && (F || z) && D(x, R, O, ot, qe),
            F &&
              (k && x.deltaX > 0 && k(x),
              P && x.deltaX < 0 && P(x),
              S && S(x),
              E && x.deltaX < 0 != Wt < 0 && E(x),
              (Wt = x.deltaX),
              (ot[0] = ot[1] = ot[2] = 0)),
            z &&
              (C && x.deltaY > 0 && C(x),
              T && x.deltaY < 0 && T(x),
              M && M(x),
              Z && x.deltaY < 0 != se < 0 && Z(x),
              (se = x.deltaY),
              (qe[0] = qe[1] = qe[2] = 0)),
            (Ie || K) && (L && L(x), K && (w(x), (K = !1)), (Ie = !1)),
            zt && !(zt = !1) && gi && gi(x),
            st && (ke(x), (st = !1)),
            (nt = 0);
        },
        qr = function (R, O, F) {
          (ot[F] += R),
            (qe[F] += O),
            x._vx.update(R),
            x._vy.update(O),
            l ? nt || (nt = requestAnimationFrame(or)) : or();
        },
        wr = function (R, O) {
          Ve &&
            !$e &&
            ((x.axis = $e = Math.abs(R) > Math.abs(O) ? 'x' : 'y'), (zt = !0)),
            $e !== 'y' && ((ot[2] += R), x._vx.update(R, !0)),
            $e !== 'x' && ((qe[2] += O), x._vy.update(O, !0)),
            l ? nt || (nt = requestAnimationFrame(or)) : or();
        },
        Tr = function (R) {
          if (!Lt(R, 1)) {
            R = ki(R, f);
            var O = R.clientX,
              F = R.clientY,
              z = O - x.x,
              I = F - x.y,
              Pe = x.isDragging;
            (x.x = O),
              (x.y = F),
              (Pe ||
                Math.abs(x.startX - O) >= n ||
                Math.abs(x.startY - F) >= n) &&
                (w && (K = !0),
                Pe || (x.isDragging = !0),
                wr(z, I),
                Pe || (g && g(x)));
          }
        },
        j = (x.onPress = function (H) {
          Lt(H, 1) ||
            ((x.axis = $e = null),
            gt.pause(),
            (x.isPressed = !0),
            (H = ki(H)),
            (Wt = se = 0),
            (x.startX = x.x = H.clientX),
            (x.startY = x.y = H.clientY),
            x._vx.reset(),
            x._vy.reset(),
            Qe(N ? o : de, Mt[1], Tr, f, !0),
            (x.deltaX = x.deltaY = 0),
            v && v(x));
        }),
        Gt = function (R) {
          if (!Lt(R, 1)) {
            Ge(N ? o : de, Mt[1], Tr, !0);
            var O = !isNaN(x.y - x.startY),
              F =
                x.isDragging &&
                (Math.abs(x.x - x.startX) > 3 || Math.abs(x.y - x.startY) > 3),
              z = ki(R);
            !F &&
              O &&
              (x._vx.reset(),
              x._vy.reset(),
              f &&
                Le &&
                Re.delayedCall(0.08, function () {
                  if (Li() - yi > 300 && !R.defaultPrevented) {
                    if (R.target.click) R.target.click();
                    else if (de.createEvent) {
                      var I = de.createEvent('MouseEvents');
                      I.initMouseEvent(
                        'click',
                        !0,
                        !0,
                        ht,
                        1,
                        z.screenX,
                        z.screenY,
                        z.clientX,
                        z.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null
                      ),
                        R.target.dispatchEvent(I);
                    }
                  }
                })),
              (x.isDragging = x.isGesturing = x.isPressed = !1),
              _ && !N && gt.restart(!0),
              y && F && y(x),
              b && b(x, F);
          }
        },
        Pt = function (R) {
          return (
            R.touches &&
            R.touches.length > 1 &&
            (x.isGesturing = !0) &&
            Q(R, x.isDragging)
          );
        },
        Ct = function () {
          return (x.isGesturing = !1) || m(x);
        },
        It = function (R) {
          if (!Lt(R)) {
            var O = ir(),
              F = nr();
            qr((O - Ur) * ze, (F - Ue) * ze, 1),
              (Ur = O),
              (Ue = F),
              _ && gt.restart(!0);
          }
        },
        Bt = function (R) {
          if (!Lt(R)) {
            (R = ki(R, f)), ke && (st = !0);
            var O =
              (R.deltaMode === 1 ? u : R.deltaMode === 2 ? ht.innerHeight : 1) *
              p;
            qr(R.deltaX * O, R.deltaY * O, 0), _ && !N && gt.restart(!0);
          }
        },
        kr = function (R) {
          if (!Lt(R)) {
            var O = R.clientX,
              F = R.clientY,
              z = O - x.x,
              I = F - x.y;
            (x.x = O), (x.y = F), (Ie = !0), (z || I) && wr(z, I);
          }
        },
        Wr = function (R) {
          (x.event = R), Y(x);
        },
        Ht = function (R) {
          (x.event = R), B(x);
        },
        xi = function (R) {
          return Lt(R) || (ki(R, f) && Se(x));
        };
      (gt = x._dc = Re.delayedCall(h || 0.25, vi).pause()),
        (x.deltaX = x.deltaY = 0),
        (x._vx = Ss(0, 50, !0)),
        (x._vy = Ss(0, 50, !0)),
        (x.scrollX = ir),
        (x.scrollY = nr),
        (x.isDragging = x.isGesturing = x.isPressed = !1),
        Wa(this),
        (x.enable = function (H) {
          return (
            x.isEnabled ||
              (Qe(sr ? de : o, 'scroll', ks),
              s.indexOf('scroll') >= 0 && Qe(sr ? de : o, 'scroll', It, f, re),
              s.indexOf('wheel') >= 0 && Qe(o, 'wheel', Bt, f, re),
              ((s.indexOf('touch') >= 0 && Ua) || s.indexOf('pointer') >= 0) &&
                (Qe(o, Mt[0], j, f, re),
                Qe(de, Mt[2], Gt),
                Qe(de, Mt[3], Gt),
                Le && Qe(o, 'click', We, !1, !0),
                Se && Qe(o, 'click', xi),
                Q && Qe(de, 'gesturestart', Pt),
                m && Qe(de, 'gestureend', Ct),
                Y && Qe(o, Mr + 'enter', Wr),
                B && Qe(o, Mr + 'leave', Ht),
                L && Qe(o, Mr + 'move', kr)),
              (x.isEnabled = !0),
              H && H.type && j(H),
              Fe && Fe(x)),
            x
          );
        }),
        (x.disable = function () {
          x.isEnabled &&
            (ti.filter(function (H) {
              return H !== x && Ii(H.target);
            }).length || Ge(sr ? de : o, 'scroll', ks),
            x.isPressed &&
              (x._vx.reset(), x._vy.reset(), Ge(N ? o : de, Mt[1], Tr, !0)),
            Ge(sr ? de : o, 'scroll', It, re),
            Ge(o, 'wheel', Bt, re),
            Ge(o, Mt[0], j, re),
            Ge(de, Mt[2], Gt),
            Ge(de, Mt[3], Gt),
            Ge(o, 'click', We, !0),
            Ge(o, 'click', xi),
            Ge(de, 'gesturestart', Pt),
            Ge(de, 'gestureend', Ct),
            Ge(o, Mr + 'enter', Wr),
            Ge(o, Mr + 'leave', Ht),
            Ge(o, Mr + 'move', kr),
            (x.isEnabled = x.isPressed = x.isDragging = !1),
            St && St(x));
        }),
        (x.kill = x.revert =
          function () {
            x.disable();
            var H = ti.indexOf(x);
            H >= 0 && ti.splice(H, 1), er === x && (er = 0);
          }),
        ti.push(x),
        N && Ii(o) && (er = x),
        x.enable(d);
    }),
    Ul(a, [
      {
        key: 'velocityX',
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: 'velocityY',
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    a
  );
})();
xe.version = '3.11.4';
xe.create = function (a) {
  return new xe(a);
};
xe.register = ja;
xe.getAll = function () {
  return ti.slice();
};
xe.getById = function (a) {
  return ti.filter(function (e) {
    return e.vars.id === a;
  })[0];
};
Ga() && Re.registerPlugin(xe);
/*!
 * ScrollTrigger 3.11.4
 * https://greensock.com
 *
 * @license Copyright 2008-2022, GreenSock. All rights reserved.
 * Subject to the terms at https://greensock.com/standard-license or for
 * Club GreenSock members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var A,
  Zr,
  q,
  ne,
  At,
  he,
  Za,
  Rn,
  Fn,
  ri,
  gn,
  rn,
  Be,
  Xn,
  Ps,
  He,
  Co,
  Oo,
  Qr,
  Qa,
  Jn,
  Ja,
  at,
  eu,
  tu,
  ru,
  ar,
  Cs,
  Ks,
  es,
  nn = 1,
  Ke = Date.now,
  ts = Ke(),
  Tt = 0,
  sn = 0,
  Mo = function () {
    return (Xn = 1);
  },
  Do = function () {
    return (Xn = 0);
  },
  Xt = function (e) {
    return e;
  },
  Oi = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  iu = function () {
    return typeof window < 'u';
  },
  nu = function () {
    return A || (iu() && (A = window.gsap) && A.registerPlugin && A);
  },
  Yr = function (e) {
    return !!~Za.indexOf(e);
  },
  su = function (e) {
    return (
      gr(e, 'getBoundingClientRect') ||
      (Yr(e)
        ? function () {
            return (wn.width = q.innerWidth), (wn.height = q.innerHeight), wn;
          }
        : function () {
            return Qt(e);
          })
    );
  },
  Wl = function (e, r, t) {
    var i = t.d,
      n = t.d2,
      s = t.a;
    return (s = gr(e, 'getBoundingClientRect'))
      ? function () {
          return s()[i];
        }
      : function () {
          return (r ? q['inner' + n] : e['client' + n]) || 0;
        };
  },
  Gl = function (e, r) {
    return !r || ~Ut.indexOf(e)
      ? su(e)
      : function () {
          return wn;
        };
  },
  _r = function (e, r) {
    var t = r.s,
      i = r.d2,
      n = r.d,
      s = r.a;
    return (t = 'scroll' + i) && (s = gr(e, t))
      ? s() - su(e)()[n]
      : Yr(e)
      ? (At[t] || he[t]) -
        (q['inner' + i] || At['client' + i] || he['client' + i])
      : e[t] - e['offset' + i];
  },
  on = function (e, r) {
    for (var t = 0; t < Qr.length; t += 3)
      (!r || ~r.indexOf(Qr[t + 1])) && e(Qr[t], Qr[t + 1], Qr[t + 2]);
  },
  Dt = function (e) {
    return typeof e == 'string';
  },
  Ze = function (e) {
    return typeof e == 'function';
  },
  Mi = function (e) {
    return typeof e == 'number';
  },
  mn = function (e) {
    return typeof e == 'object';
  },
  Si = function (e, r, t) {
    return e && e.progress(r ? 0 : 1) && t && e.pause();
  },
  rs = function (e, r) {
    if (e.enabled) {
      var t = r(e);
      t && t.totalTime && (e.callbackAnimation = t);
    }
  },
  Kr = Math.abs,
  ou = 'left',
  au = 'top',
  js = 'right',
  Zs = 'bottom',
  zr = 'width',
  Lr = 'height',
  Bi = 'Right',
  Ni = 'Left',
  Yi = 'Top',
  Xi = 'Bottom',
  pe = 'padding',
  vt = 'margin',
  pi = 'Width',
  Qs = 'Height',
  De = 'px',
  Rt = function (e) {
    return q.getComputedStyle(e);
  },
  Hl = function (e) {
    var r = Rt(e).position;
    e.style.position = r === 'absolute' || r === 'fixed' ? r : 'relative';
  },
  Eo = function (e, r) {
    for (var t in r) t in e || (e[t] = r[t]);
    return e;
  },
  Qt = function (e, r) {
    var t =
        r &&
        Rt(e)[Ps] !== 'matrix(1, 0, 0, 1, 0, 0)' &&
        A.to(e, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
        }).progress(1),
      i = e.getBoundingClientRect();
    return t && t.progress(0).kill(), i;
  },
  Os = function (e, r) {
    var t = r.d2;
    return e['offset' + t] || e['client' + t] || 0;
  },
  uu = function (e) {
    var r = [],
      t = e.labels,
      i = e.duration(),
      n;
    for (n in t) r.push(t[n] / i);
    return r;
  },
  Kl = function (e) {
    return function (r) {
      return A.utils.snap(uu(e), r);
    };
  },
  Js = function (e) {
    var r = A.utils.snap(e),
      t =
        Array.isArray(e) &&
        e.slice(0).sort(function (i, n) {
          return i - n;
        });
    return t
      ? function (i, n, s) {
          s === void 0 && (s = 0.001);
          var o;
          if (!n) return r(i);
          if (n > 0) {
            for (i -= s, o = 0; o < t.length; o++) if (t[o] >= i) return t[o];
            return t[o - 1];
          } else for (o = t.length, i += s; o--; ) if (t[o] <= i) return t[o];
          return t[0];
        }
      : function (i, n, s) {
          s === void 0 && (s = 0.001);
          var o = r(i);
          return !n || Math.abs(o - i) < s || o - i < 0 == n < 0
            ? o
            : r(n < 0 ? i - e : i + e);
        };
  },
  jl = function (e) {
    return function (r, t) {
      return Js(uu(e))(r, t.direction);
    };
  },
  an = function (e, r, t, i) {
    return t.split(',').forEach(function (n) {
      return e(r, n, i);
    });
  },
  Ee = function (e, r, t, i, n) {
    return e.addEventListener(r, t, { passive: !i, capture: !!n });
  },
  Oe = function (e, r, t, i) {
    return e.removeEventListener(r, t, !!i);
  },
  un = function (e, r, t) {
    return t && t.wheelHandler && e(r, 'wheel', t);
  },
  Ao = {
    startColor: 'green',
    endColor: 'red',
    indent: 0,
    fontSize: '16px',
    fontWeight: 'normal',
  },
  ln = { toggleActions: 'play', anticipatePin: 0 },
  zn = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  yn = function (e, r) {
    if (Dt(e)) {
      var t = e.indexOf('='),
        i = ~t ? +(e.charAt(t - 1) + 1) * parseFloat(e.substr(t + 1)) : 0;
      ~t && (e.indexOf('%') > t && (i *= r / 100), (e = e.substr(0, t - 1))),
        (e =
          i +
          (e in zn
            ? zn[e] * r
            : ~e.indexOf('%')
            ? (parseFloat(e) * r) / 100
            : parseFloat(e) || 0));
    }
    return e;
  },
  fn = function (e, r, t, i, n, s, o, u) {
    var l = n.startColor,
      f = n.endColor,
      _ = n.fontSize,
      h = n.indent,
      c = n.fontWeight,
      p = ne.createElement('div'),
      d = Yr(t) || gr(t, 'pinType') === 'fixed',
      g = e.indexOf('scroller') !== -1,
      y = d ? he : t,
      w = e.indexOf('start') !== -1,
      v = w ? l : f,
      b =
        'border-color:' +
        v +
        ';font-size:' +
        _ +
        ';color:' +
        v +
        ';font-weight:' +
        c +
        ';pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;';
    return (
      (b += 'position:' + ((g || u) && d ? 'fixed;' : 'absolute;')),
      (g || u || !d) &&
        (b += (i === Te ? js : Zs) + ':' + (s + parseFloat(h)) + 'px;'),
      o &&
        (b +=
          'box-sizing:border-box;text-align:left;width:' +
          o.offsetWidth +
          'px;'),
      (p._isStart = w),
      p.setAttribute('class', 'gsap-marker-' + e + (r ? ' marker-' + r : '')),
      (p.style.cssText = b),
      (p.innerText = r || r === 0 ? e + '-' + r : e),
      y.children[0] ? y.insertBefore(p, y.children[0]) : y.appendChild(p),
      (p._offset = p['offset' + i.op.d2]),
      vn(p, 0, i, w),
      p
    );
  },
  vn = function (e, r, t, i) {
    var n = { display: 'block' },
      s = t[i ? 'os2' : 'p2'],
      o = t[i ? 'p2' : 'os2'];
    (e._isFlipped = i),
      (n[t.a + 'Percent'] = i ? -100 : 0),
      (n[t.a] = i ? '1px' : 0),
      (n['border' + s + pi] = 1),
      (n['border' + o + pi] = 0),
      (n[t.p] = r + 'px'),
      A.set(e, n);
  },
  X = [],
  Ms = {},
  ji,
  Ro = function () {
    return Ke() - Tt > 34 && (ji || (ji = requestAnimationFrame(xr)));
  },
  jr = function () {
    (!at || !at.isPressed || at.startX > he.clientWidth) &&
      ($.cache++,
      at ? ji || (ji = requestAnimationFrame(xr)) : xr(),
      Tt || Vr('scrollStart'),
      (Tt = Ke()));
  },
  is = function () {
    (ru = q.innerWidth), (tu = q.innerHeight);
  },
  Di = function () {
    $.cache++,
      !Be &&
        !Ja &&
        !ne.fullscreenElement &&
        !ne.webkitFullscreenElement &&
        (!eu ||
          ru !== q.innerWidth ||
          Math.abs(q.innerHeight - tu) > q.innerHeight * 0.25) &&
        Rn.restart(!0);
  },
  Xr = {},
  Zl = [],
  lu = function a() {
    return Oe(G, 'scrollEnd', a) || Er(!0);
  },
  Vr = function (e) {
    return (
      (Xr[e] &&
        Xr[e].map(function (r) {
          return r();
        })) ||
      Zl
    );
  },
  ut = [],
  fu = function (e) {
    for (var r = 0; r < ut.length; r += 5)
      (!e || (ut[r + 4] && ut[r + 4].query === e)) &&
        ((ut[r].style.cssText = ut[r + 1]),
        ut[r].getBBox && ut[r].setAttribute('transform', ut[r + 2] || ''),
        (ut[r + 3].uncache = 1));
  },
  eo = function (e, r) {
    var t;
    for (He = 0; He < X.length; He++)
      (t = X[He]),
        t && (!r || t._ctx === r) && (e ? t.kill(1) : t.revert(!0, !0));
    r && fu(r), r || Vr('revert');
  },
  cu = function (e, r) {
    $.cache++,
      (r || !Et) &&
        $.forEach(function (t) {
          return Ze(t) && t.cacheID++ && (t.rec = 0);
        }),
      Dt(e) && (q.history.scrollRestoration = Ks = e);
  },
  Et,
  Ir = 0,
  Fo,
  Ql = function () {
    if (Fo !== Ir) {
      var e = (Fo = Ir);
      requestAnimationFrame(function () {
        return e === Ir && Er(!0);
      });
    }
  },
  Er = function (e, r) {
    if (Tt && !e) {
      Ee(G, 'scrollEnd', lu);
      return;
    }
    (Et = G.isRefreshing = !0),
      $.forEach(function (i) {
        return Ze(i) && i.cacheID++ && (i.rec = i());
      });
    var t = Vr('refreshInit');
    Qa && G.sort(),
      r || eo(),
      $.forEach(function (i) {
        Ze(i) && (i.smooth && (i.target.style.scrollBehavior = 'auto'), i(0));
      }),
      X.slice(0).forEach(function (i) {
        return i.refresh();
      }),
      X.forEach(function (i, n) {
        if (i._subPinOffset && i.pin) {
          var s = i.vars.horizontal ? 'offsetWidth' : 'offsetHeight',
            o = i.pin[s];
          i.revert(!0, 1), i.adjustPinSpacing(i.pin[s] - o), i.revert(!1, 1);
        }
      }),
      X.forEach(function (i) {
        return (
          i.vars.end === 'max' &&
          i.setPositions(i.start, Math.max(i.start + 1, _r(i.scroller, i._dir)))
        );
      }),
      t.forEach(function (i) {
        return i && i.render && i.render(-1);
      }),
      $.forEach(function (i) {
        Ze(i) &&
          (i.smooth &&
            requestAnimationFrame(function () {
              return (i.target.style.scrollBehavior = 'smooth');
            }),
          i.rec && i(i.rec));
      }),
      cu(Ks, 1),
      Rn.pause(),
      Ir++,
      xr(2),
      X.forEach(function (i) {
        return Ze(i.vars.onRefresh) && i.vars.onRefresh(i);
      }),
      (Et = G.isRefreshing = !1),
      Vr('refresh');
  },
  zo = 0,
  xn = 1,
  Vi,
  xr = function (e) {
    if (!Et || e === 2) {
      (G.isUpdating = !0), Vi && Vi.update(0);
      var r = X.length,
        t = Ke(),
        i = t - ts >= 50,
        n = r && X[0].scroll();
      if (
        ((xn = zo > n ? -1 : 1),
        (zo = n),
        i &&
          (Tt && !Xn && t - Tt > 200 && ((Tt = 0), Vr('scrollEnd')),
          (gn = ts),
          (ts = t)),
        xn < 0)
      ) {
        for (He = r; He-- > 0; ) X[He] && X[He].update(0, i);
        xn = 1;
      } else for (He = 0; He < r; He++) X[He] && X[He].update(0, i);
      G.isUpdating = !1;
    }
    ji = 0;
  },
  Ds = [
    ou,
    au,
    Zs,
    js,
    vt + Xi,
    vt + Bi,
    vt + Yi,
    vt + Ni,
    'display',
    'flexShrink',
    'float',
    'zIndex',
    'gridColumnStart',
    'gridColumnEnd',
    'gridRowStart',
    'gridRowEnd',
    'gridArea',
    'justifySelf',
    'alignSelf',
    'placeSelf',
    'order',
  ],
  bn = Ds.concat([
    zr,
    Lr,
    'boxSizing',
    'max' + pi,
    'max' + Qs,
    'position',
    vt,
    pe,
    pe + Yi,
    pe + Bi,
    pe + Xi,
    pe + Ni,
  ]),
  Jl = function (e, r, t) {
    ai(t);
    var i = e._gsap;
    if (i.spacerIsNative) ai(i.spacerState);
    else if (e._gsap.swappedIn) {
      var n = r.parentNode;
      n && (n.insertBefore(e, r), n.removeChild(r));
    }
    e._gsap.swappedIn = !1;
  },
  ns = function (e, r, t, i) {
    if (!e._gsap.swappedIn) {
      for (var n = Ds.length, s = r.style, o = e.style, u; n--; )
        (u = Ds[n]), (s[u] = t[u]);
      (s.position = t.position === 'absolute' ? 'absolute' : 'relative'),
        t.display === 'inline' && (s.display = 'inline-block'),
        (o[Zs] = o[js] = 'auto'),
        (s.flexBasis = t.flexBasis || 'auto'),
        (s.overflow = 'visible'),
        (s.boxSizing = 'border-box'),
        (s[zr] = Os(e, je) + De),
        (s[Lr] = Os(e, Te) + De),
        (s[pe] = o[vt] = o[au] = o[ou] = '0'),
        ai(i),
        (o[zr] = o['max' + pi] = t[zr]),
        (o[Lr] = o['max' + Qs] = t[Lr]),
        (o[pe] = t[pe]),
        e.parentNode !== r &&
          (e.parentNode.insertBefore(r, e), r.appendChild(e)),
        (e._gsap.swappedIn = !0);
    }
  },
  ef = /([A-Z])/g,
  ai = function (e) {
    if (e) {
      var r = e.t.style,
        t = e.length,
        i = 0,
        n,
        s;
      for ((e.t._gsap || A.core.getCache(e.t)).uncache = 1; i < t; i += 2)
        (s = e[i + 1]),
          (n = e[i]),
          s
            ? (r[n] = s)
            : r[n] && r.removeProperty(n.replace(ef, '-$1').toLowerCase());
    }
  },
  cn = function (e) {
    for (var r = bn.length, t = e.style, i = [], n = 0; n < r; n++)
      i.push(bn[n], t[bn[n]]);
    return (i.t = e), i;
  },
  tf = function (e, r, t) {
    for (var i = [], n = e.length, s = t ? 8 : 0, o; s < n; s += 2)
      (o = e[s]), i.push(o, o in r ? r[o] : e[s + 1]);
    return (i.t = e.t), i;
  },
  wn = { left: 0, top: 0 },
  Lo = function (e, r, t, i, n, s, o, u, l, f, _, h, c) {
    Ze(e) && (e = e(u)),
      Dt(e) &&
        e.substr(0, 3) === 'max' &&
        (e = h + (e.charAt(4) === '=' ? yn('0' + e.substr(3), t) : 0));
    var p = c ? c.time() : 0,
      d,
      g,
      y;
    if ((c && c.seek(0), Mi(e))) o && vn(o, t, i, !0);
    else {
      Ze(r) && (r = r(u));
      var w = (e || '0').split(' '),
        v,
        b,
        k,
        P;
      (y = Je(r) || he),
        (v = Qt(y) || {}),
        (!v || (!v.left && !v.top)) &&
          Rt(y).display === 'none' &&
          ((P = y.style.display),
          (y.style.display = 'block'),
          (v = Qt(y)),
          P ? (y.style.display = P) : y.style.removeProperty('display')),
        (b = yn(w[0], v[i.d])),
        (k = yn(w[1] || '0', t)),
        (e = v[i.p] - l[i.p] - f + b + n - k),
        o && vn(o, k, i, t - k < 20 || (o._isStart && k > 20)),
        (t -= t - k);
    }
    if (s) {
      var T = e + t,
        C = s._isStart;
      (d = 'scroll' + i.d2),
        vn(
          s,
          T,
          i,
          (C && T > 20) ||
            (!C && (_ ? Math.max(he[d], At[d]) : s.parentNode[d]) <= T + 1)
        ),
        _ &&
          ((l = Qt(o)),
          _ && (s.style[i.op.p] = l[i.op.p] - i.op.m - s._offset + De));
    }
    return (
      c &&
        y &&
        ((d = Qt(y)),
        c.seek(h),
        (g = Qt(y)),
        (c._caScrollDist = d[i.p] - g[i.p]),
        (e = (e / c._caScrollDist) * h)),
      c && c.seek(p),
      c ? e : Math.round(e)
    );
  },
  rf = /(webkit|moz|length|cssText|inset)/i,
  Io = function (e, r, t, i) {
    if (e.parentNode !== r) {
      var n = e.style,
        s,
        o;
      if (r === he) {
        (e._stOrig = n.cssText), (o = Rt(e));
        for (s in o)
          !+s &&
            !rf.test(s) &&
            o[s] &&
            typeof n[s] == 'string' &&
            s !== '0' &&
            (n[s] = o[s]);
        (n.top = t), (n.left = i);
      } else n.cssText = e._stOrig;
      (A.core.getCache(e).uncache = 1), r.appendChild(e);
    }
  },
  Bo = function (e, r) {
    var t = vr(e, r),
      i = '_scroll' + r.p2,
      n,
      s,
      o = function u(l, f, _, h, c) {
        var p = u.tween,
          d = f.onComplete,
          g = {};
        return (
          (_ = _ || t()),
          (c = (h && c) || 0),
          (h = h || l - _),
          p && p.kill(),
          (n = Math.round(_)),
          (f[i] = l),
          (f.modifiers = g),
          (g[i] = function (y) {
            return (
              (y = Math.round(t())),
              y !== n && y !== s && Math.abs(y - n) > 3 && Math.abs(y - s) > 3
                ? (p.kill(), (u.tween = 0))
                : (y = _ + h * p.ratio + c * p.ratio * p.ratio),
              (s = n),
              (n = Math.round(y))
            );
          }),
          (f.onUpdate = function () {
            $.cache++, xr();
          }),
          (f.onComplete = function () {
            (u.tween = 0), d && d.call(p);
          }),
          (p = u.tween = A.to(e, f)),
          p
        );
      };
    return (
      (e[i] = t),
      (t.wheelHandler = function () {
        return o.tween && o.tween.kill() && (o.tween = 0);
      }),
      Ee(e, 'wheel', t.wheelHandler),
      o
    );
  },
  G = (function () {
    function a(r, t) {
      Zr ||
        a.register(A) ||
        console.warn('Please gsap.registerPlugin(ScrollTrigger)'),
        this.init(r, t);
    }
    var e = a.prototype;
    return (
      (e.init = function (t, i) {
        if (
          ((this.progress = this.start = 0),
          this.vars && this.kill(!0, !0),
          !sn)
        ) {
          this.update = this.refresh = this.kill = Xt;
          return;
        }
        t = Eo(Dt(t) || Mi(t) || t.nodeType ? { trigger: t } : t, ln);
        var n = t,
          s = n.onUpdate,
          o = n.toggleClass,
          u = n.id,
          l = n.onToggle,
          f = n.onRefresh,
          _ = n.scrub,
          h = n.trigger,
          c = n.pin,
          p = n.pinSpacing,
          d = n.invalidateOnRefresh,
          g = n.anticipatePin,
          y = n.onScrubComplete,
          w = n.onSnapComplete,
          v = n.once,
          b = n.snap,
          k = n.pinReparent,
          P = n.pinSpacer,
          T = n.containerAnimation,
          C = n.fastScrollEnd,
          S = n.preventOverlaps,
          M =
            t.horizontal || (t.containerAnimation && t.horizontal !== !1)
              ? je
              : Te,
          D = !_ && _ !== 0,
          E = Je(t.scroller || q),
          Z = A.core.getCache(E),
          Y = Yr(E),
          B =
            ('pinType' in t
              ? t.pinType
              : gr(E, 'pinType') || (Y && 'fixed')) === 'fixed',
          L = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack],
          U = D && t.toggleActions.split(' '),
          N = 'markers' in t ? t.markers : ln.markers,
          Q = Y ? 0 : parseFloat(Rt(E)['border' + M.p2 + pi]) || 0,
          m = this,
          ke =
            t.onRefreshInit &&
            function () {
              return t.onRefreshInit(m);
            },
          Fe = Wl(E, Y, M),
          St = Gl(E, Y),
          Se = 0,
          ze = 0,
          re = vr(E, M),
          Le,
          Ve,
          gi,
          nt,
          gt,
          K,
          Ie,
          st,
          zt,
          $e,
          x,
          Wt,
          se,
          ir,
          nr,
          Ur,
          Ue,
          mi,
          sr,
          de,
          ot,
          qe,
          yi,
          We,
          Lt,
          vi,
          or,
          qr,
          wr,
          Tr,
          j,
          Gt,
          Pt,
          Ct,
          It,
          Bt,
          kr,
          Wr,
          Ht;
        if (
          (Cs(m),
          (m._dir = M),
          (g *= 45),
          (m.scroller = E),
          (m.scroll = T ? T.time.bind(T) : re),
          (nt = re()),
          (m.vars = t),
          (i = i || t.animation),
          'refreshPriority' in t &&
            ((Qa = 1), t.refreshPriority === -9999 && (Vi = m)),
          (Z.tweenScroll = Z.tweenScroll || {
            top: Bo(E, Te),
            left: Bo(E, je),
          }),
          (m.tweenTo = Le = Z.tweenScroll[M.p]),
          (m.scrubDuration = function (O) {
            (Gt = Mi(O) && O),
              Gt
                ? j
                  ? j.duration(O)
                  : (j = A.to(i, {
                      ease: 'expo',
                      totalProgress: '+=0.001',
                      duration: Gt,
                      paused: !0,
                      onComplete: function () {
                        return y && y(m);
                      },
                    }))
                : (j && j.progress(1).kill(), (j = 0));
          }),
          i &&
            ((i.vars.lazy = !1),
            i._initted ||
              (i.vars.immediateRender !== !1 &&
                t.immediateRender !== !1 &&
                i.duration() &&
                i.render(0, !0, !0)),
            (m.animation = i.pause()),
            (i.scrollTrigger = m),
            m.scrubDuration(_),
            (wr = 0),
            u || (u = i.vars.id)),
          X.push(m),
          b &&
            ((!mn(b) || b.push) && (b = { snapTo: b }),
            'scrollBehavior' in he.style &&
              A.set(Y ? [he, At] : E, { scrollBehavior: 'auto' }),
            $.forEach(function (O) {
              return (
                Ze(O) &&
                O.target === (Y ? ne.scrollingElement || At : E) &&
                (O.smooth = !1)
              );
            }),
            (gi = Ze(b.snapTo)
              ? b.snapTo
              : b.snapTo === 'labels'
              ? Kl(i)
              : b.snapTo === 'labelsDirectional'
              ? jl(i)
              : b.directional !== !1
              ? function (O, F) {
                  return Js(b.snapTo)(O, Ke() - ze < 500 ? 0 : F.direction);
                }
              : A.utils.snap(b.snapTo)),
            (Pt = b.duration || { min: 0.1, max: 2 }),
            (Pt = mn(Pt) ? ri(Pt.min, Pt.max) : ri(Pt, Pt)),
            (Ct = A.delayedCall(b.delay || Gt / 2 || 0.1, function () {
              var O = re(),
                F = Ke() - ze < 500,
                z = Le.tween;
              if (
                (F || Math.abs(m.getVelocity()) < 10) &&
                !z &&
                !Xn &&
                Se !== O
              ) {
                var I = (O - K) / se,
                  Pe = i && !D ? i.totalProgress() : I,
                  V = F ? 0 : ((Pe - Tr) / (Ke() - gn)) * 1e3 || 0,
                  me = A.utils.clamp(-I, 1 - I, (Kr(V / 2) * V) / 0.185),
                  ue = I + (b.inertia === !1 ? 0 : me),
                  Nt = ri(0, 1, gi(ue, m)),
                  te = Math.round(K + Nt * se),
                  Ce = b,
                  Ot = Ce.onStart,
                  le = Ce.onInterrupt,
                  fe = Ce.onComplete;
                if (O <= Ie && O >= K && te !== O) {
                  if (z && !z._initted && z.data <= Kr(te - O)) return;
                  b.inertia === !1 && (me = Nt - I),
                    Le(
                      te,
                      {
                        duration: Pt(
                          Kr(
                            (Math.max(Kr(ue - Pe), Kr(Nt - Pe)) * 0.185) /
                              V /
                              0.05 || 0
                          )
                        ),
                        ease: b.ease || 'power3',
                        data: Kr(te - O),
                        onInterrupt: function () {
                          return Ct.restart(!0) && le && le(m);
                        },
                        onComplete: function () {
                          m.update(),
                            (Se = re()),
                            (wr = Tr =
                              i && !D ? i.totalProgress() : m.progress),
                            w && w(m),
                            fe && fe(m);
                        },
                      },
                      O,
                      me * se,
                      te - O - me * se
                    ),
                    Ot && Ot(m, Le.tween);
                }
              } else m.isActive && Se !== O && Ct.restart(!0);
            }).pause())),
          u && (Ms[u] = m),
          (h = m.trigger = Je(h || c)),
          (Ht = h && h._gsap && h._gsap.stRevert),
          Ht && (Ht = Ht(m)),
          (c = c === !0 ? h : Je(c)),
          Dt(o) && (o = { targets: h, className: o }),
          c &&
            (p === !1 ||
              p === vt ||
              (p =
                !p &&
                c.parentNode &&
                c.parentNode.style &&
                Rt(c.parentNode).display === 'flex'
                  ? !1
                  : pe),
            (m.pin = c),
            (Ve = A.core.getCache(c)),
            Ve.spacer
              ? (ir = Ve.pinState)
              : (P &&
                  ((P = Je(P)),
                  P && !P.nodeType && (P = P.current || P.nativeElement),
                  (Ve.spacerIsNative = !!P),
                  P && (Ve.spacerState = cn(P))),
                (Ve.spacer = Ue = P || ne.createElement('div')),
                Ue.classList.add('pin-spacer'),
                u && Ue.classList.add('pin-spacer-' + u),
                (Ve.pinState = ir = cn(c))),
            t.force3D !== !1 && A.set(c, { force3D: !0 }),
            (m.spacer = Ue = Ve.spacer),
            (qr = Rt(c)),
            (yi = qr[p + M.os2]),
            (sr = A.getProperty(c)),
            (de = A.quickSetter(c, M.a, De)),
            ns(c, Ue, qr),
            (Ur = cn(c))),
          N)
        ) {
          (Wt = mn(N) ? Eo(N, Ao) : Ao),
            ($e = fn('scroller-start', u, E, M, Wt, 0)),
            (x = fn('scroller-end', u, E, M, Wt, 0, $e)),
            (mi = $e['offset' + M.op.d2]);
          var xi = Je(gr(E, 'content') || E);
          (st = this.markerStart = fn('start', u, xi, M, Wt, mi, 0, T)),
            (zt = this.markerEnd = fn('end', u, xi, M, Wt, mi, 0, T)),
            T && (Wr = A.quickSetter([st, zt], M.a, De)),
            !B &&
              !(Ut.length && gr(E, 'fixedMarkers') === !0) &&
              (Hl(Y ? he : E),
              A.set([$e, x], { force3D: !0 }),
              (Lt = A.quickSetter($e, M.a, De)),
              (or = A.quickSetter(x, M.a, De)));
        }
        if (T) {
          var H = T.vars.onUpdate,
            R = T.vars.onUpdateParams;
          T.eventCallback('onUpdate', function () {
            m.update(0, 0, 1), H && H.apply(R || []);
          });
        }
        (m.previous = function () {
          return X[X.indexOf(m) - 1];
        }),
          (m.next = function () {
            return X[X.indexOf(m) + 1];
          }),
          (m.revert = function (O, F) {
            if (!F) return m.kill(!0);
            var z = O !== !1 || !m.enabled,
              I = Be;
            z !== m.isReverted &&
              (z &&
                ((Bt = Math.max(re(), m.scroll.rec || 0)),
                (It = m.progress),
                (kr = i && i.progress())),
              st &&
                [st, zt, $e, x].forEach(function (Pe) {
                  return (Pe.style.display = z ? 'none' : 'block');
                }),
              z && ((Be = 1), m.update(z)),
              c &&
                (!k || !m.isActive) &&
                (z ? Jl(c, Ue, ir) : ns(c, Ue, Rt(c), We)),
              z || m.update(z),
              (Be = I),
              (m.isReverted = z));
          }),
          (m.refresh = function (O, F) {
            if (!((Be || !m.enabled) && !F)) {
              if (c && O && Tt) {
                Ee(a, 'scrollEnd', lu);
                return;
              }
              !Et && ke && ke(m),
                (Be = 1),
                (ze = Ke()),
                Le.tween && (Le.tween.kill(), (Le.tween = 0)),
                j && j.pause(),
                d && i && i.revert({ kill: !1 }).invalidate(),
                m.isReverted || m.revert(!0, !0),
                (m._subPinOffset = !1);
              for (
                var z = Fe(),
                  I = St(),
                  Pe = T ? T.duration() : _r(E, M),
                  V = 0,
                  me = 0,
                  ue = t.end,
                  Nt = t.endTrigger || h,
                  te =
                    t.start || (t.start === 0 || !h ? 0 : c ? '0 0' : '0 100%'),
                  Ce = (m.pinnedContainer =
                    t.pinnedContainer && Je(t.pinnedContainer)),
                  Ot = (h && Math.max(0, X.indexOf(m))) || 0,
                  le = Ot,
                  fe,
                  ye,
                  Gr,
                  Sr,
                  be,
                  ce,
                  Kt,
                  Vn,
                  to,
                  bi,
                  Yt;
                le--;

              )
                (ce = X[le]),
                  ce.end || ce.refresh(0, 1) || (Be = 1),
                  (Kt = ce.pin),
                  Kt &&
                    (Kt === h || Kt === c) &&
                    !ce.isReverted &&
                    (bi || (bi = []), bi.unshift(ce), ce.revert(!0, !0)),
                  ce !== X[le] && (Ot--, le--);
              for (
                Ze(te) && (te = te(m)),
                  K =
                    Lo(te, h, z, M, re(), st, $e, m, I, Q, B, Pe, T) ||
                    (c ? -0.001 : 0),
                  Ze(ue) && (ue = ue(m)),
                  Dt(ue) &&
                    !ue.indexOf('+=') &&
                    (~ue.indexOf(' ')
                      ? (ue = (Dt(te) ? te.split(' ')[0] : '') + ue)
                      : ((V = yn(ue.substr(2), z)),
                        (ue = Dt(te) ? te : K + V),
                        (Nt = h))),
                  Ie =
                    Math.max(
                      K,
                      Lo(
                        ue || (Nt ? '100% 0' : Pe),
                        Nt,
                        z,
                        M,
                        re() + V,
                        zt,
                        x,
                        m,
                        I,
                        Q,
                        B,
                        Pe,
                        T
                      )
                    ) || -0.001,
                  se = Ie - K || ((K -= 0.01) && 0.001),
                  V = 0,
                  le = Ot;
                le--;

              )
                (ce = X[le]),
                  (Kt = ce.pin),
                  Kt &&
                    ce.start - ce._pinPush <= K &&
                    !T &&
                    ce.end > 0 &&
                    ((fe = ce.end - ce.start),
                    ((Kt === h && ce.start - ce._pinPush < K) || Kt === Ce) &&
                      !Mi(te) &&
                      (V += fe * (1 - ce.progress)),
                    Kt === c && (me += fe));
              if (
                ((K += V),
                (Ie += V),
                (m._pinPush = me),
                st &&
                  V &&
                  ((fe = {}),
                  (fe[M.a] = '+=' + V),
                  Ce && (fe[M.p] = '-=' + re()),
                  A.set([st, zt], fe)),
                c)
              )
                (fe = Rt(c)),
                  (Sr = M === Te),
                  (Gr = re()),
                  (ot = parseFloat(sr(M.a)) + me),
                  !Pe &&
                    Ie > 1 &&
                    ((Yt = (Y ? ne.scrollingElement || At : E).style),
                    (Yt = {
                      style: Yt,
                      value: Yt['overflow' + M.a.toUpperCase()],
                    }),
                    (Yt['overflow' + M.a.toUpperCase()] = 'scroll')),
                  ns(c, Ue, fe),
                  (Ur = cn(c)),
                  (ye = Qt(c, !0)),
                  (Vn = B && vr(E, Sr ? je : Te)()),
                  p &&
                    ((We = [p + M.os2, se + me + De]),
                    (We.t = Ue),
                    (le = p === pe ? Os(c, M) + se + me : 0),
                    le && We.push(M.d, le + De),
                    ai(We),
                    Ce &&
                      X.forEach(function (wi) {
                        wi.pin === Ce &&
                          wi.vars.pinSpacing !== !1 &&
                          (wi._subPinOffset = !0);
                      }),
                    B && re(Bt)),
                  B &&
                    ((be = {
                      top: ye.top + (Sr ? Gr - K : Vn) + De,
                      left: ye.left + (Sr ? Vn : Gr - K) + De,
                      boxSizing: 'border-box',
                      position: 'fixed',
                    }),
                    (be[zr] = be['max' + pi] = Math.ceil(ye.width) + De),
                    (be[Lr] = be['max' + Qs] = Math.ceil(ye.height) + De),
                    (be[vt] =
                      be[vt + Yi] =
                      be[vt + Bi] =
                      be[vt + Xi] =
                      be[vt + Ni] =
                        '0'),
                    (be[pe] = fe[pe]),
                    (be[pe + Yi] = fe[pe + Yi]),
                    (be[pe + Bi] = fe[pe + Bi]),
                    (be[pe + Xi] = fe[pe + Xi]),
                    (be[pe + Ni] = fe[pe + Ni]),
                    (nr = tf(ir, be, k)),
                    Et && re(0)),
                  i
                    ? ((to = i._initted),
                      Jn(1),
                      i.render(i.duration(), !0, !0),
                      (qe = sr(M.a) - ot + se + me),
                      (vi = Math.abs(se - qe) > 1),
                      B && vi && nr.splice(nr.length - 2, 2),
                      i.render(0, !0, !0),
                      to || i.invalidate(!0),
                      i.parent || i.totalTime(i.totalTime()),
                      Jn(0))
                    : (qe = se),
                  Yt &&
                    (Yt.value
                      ? (Yt.style['overflow' + M.a.toUpperCase()] = Yt.value)
                      : Yt.style.removeProperty('overflow-' + M.a));
              else if (h && re() && !T)
                for (ye = h.parentNode; ye && ye !== he; )
                  ye._pinOffset &&
                    ((K -= ye._pinOffset), (Ie -= ye._pinOffset)),
                    (ye = ye.parentNode);
              bi &&
                bi.forEach(function (wi) {
                  return wi.revert(!1, !0);
                }),
                (m.start = K),
                (m.end = Ie),
                (nt = gt = Et ? Bt : re()),
                !T && !Et && (nt < Bt && re(Bt), (m.scroll.rec = 0)),
                m.revert(!1, !0),
                Ct &&
                  ((Se = -1), m.isActive && re(K + se * It), Ct.restart(!0)),
                (Be = 0),
                i &&
                  D &&
                  (i._initted || kr) &&
                  i.progress() !== kr &&
                  i.progress(kr, !0).render(i.time(), !0, !0),
                (It !== m.progress || T) &&
                  (i && !D && i.totalProgress(It, !0),
                  (m.progress = (nt - K) / se === It ? 0 : It)),
                c && p && (Ue._pinOffset = Math.round(m.progress * qe)),
                f && !Et && f(m);
            }
          }),
          (m.getVelocity = function () {
            return ((re() - gt) / (Ke() - gn)) * 1e3 || 0;
          }),
          (m.endAnimation = function () {
            Si(m.callbackAnimation),
              i &&
                (j
                  ? j.progress(1)
                  : i.paused()
                  ? D || Si(i, m.direction < 0, 1)
                  : Si(i, i.reversed()));
          }),
          (m.labelToScroll = function (O) {
            return (
              (i &&
                i.labels &&
                (K || m.refresh() || K) + (i.labels[O] / i.duration()) * se) ||
              0
            );
          }),
          (m.getTrailing = function (O) {
            var F = X.indexOf(m),
              z = m.direction > 0 ? X.slice(0, F).reverse() : X.slice(F + 1);
            return (
              Dt(O)
                ? z.filter(function (I) {
                    return I.vars.preventOverlaps === O;
                  })
                : z
            ).filter(function (I) {
              return m.direction > 0 ? I.end <= K : I.start >= Ie;
            });
          }),
          (m.update = function (O, F, z) {
            if (!(T && !z && !O)) {
              var I = Et ? Bt : m.scroll(),
                Pe = O ? 0 : (I - K) / se,
                V = Pe < 0 ? 0 : Pe > 1 ? 1 : Pe || 0,
                me = m.progress,
                ue,
                Nt,
                te,
                Ce,
                Ot,
                le,
                fe,
                ye;
              if (
                (F &&
                  ((gt = nt),
                  (nt = T ? re() : I),
                  b && ((Tr = wr), (wr = i && !D ? i.totalProgress() : V))),
                g &&
                  !V &&
                  c &&
                  !Be &&
                  !nn &&
                  Tt &&
                  K < I + ((I - gt) / (Ke() - gn)) * g &&
                  (V = 1e-4),
                V !== me && m.enabled)
              ) {
                if (
                  ((ue = m.isActive = !!V && V < 1),
                  (Nt = !!me && me < 1),
                  (le = ue !== Nt),
                  (Ot = le || !!V != !!me),
                  (m.direction = V > me ? 1 : -1),
                  (m.progress = V),
                  Ot &&
                    !Be &&
                    ((te = V && !me ? 0 : V === 1 ? 1 : me === 1 ? 2 : 3),
                    D &&
                      ((Ce =
                        (!le && U[te + 1] !== 'none' && U[te + 1]) || U[te]),
                      (ye =
                        i &&
                        (Ce === 'complete' || Ce === 'reset' || Ce in i)))),
                  S &&
                    (le || ye) &&
                    (ye || _ || !i) &&
                    (Ze(S)
                      ? S(m)
                      : m.getTrailing(S).forEach(function (ce) {
                          return ce.endAnimation();
                        })),
                  D ||
                    (j && !Be && !nn
                      ? (j._dp._time - j._start !== j._time &&
                          j.render(j._dp._time - j._start),
                        j.resetTo
                          ? j.resetTo('totalProgress', V, i._tTime / i._tDur)
                          : ((j.vars.totalProgress = V),
                            j.invalidate().restart()))
                      : i && i.totalProgress(V, !!Be)),
                  c)
                ) {
                  if ((O && p && (Ue.style[p + M.os2] = yi), !B))
                    de(Oi(ot + qe * V));
                  else if (Ot) {
                    if (
                      ((fe = !O && V > me && Ie + 1 > I && I + 1 >= _r(E, M)),
                      k)
                    )
                      if (!O && (ue || fe)) {
                        var Gr = Qt(c, !0),
                          Sr = I - K;
                        Io(
                          c,
                          he,
                          Gr.top + (M === Te ? Sr : 0) + De,
                          Gr.left + (M === Te ? 0 : Sr) + De
                        );
                      } else Io(c, Ue);
                    ai(ue || fe ? nr : Ur),
                      (vi && V < 1 && ue) || de(ot + (V === 1 && !fe ? qe : 0));
                  }
                }
                b && !Le.tween && !Be && !nn && Ct.restart(!0),
                  o &&
                    (le || (v && V && (V < 1 || !es))) &&
                    Fn(o.targets).forEach(function (ce) {
                      return ce.classList[ue || v ? 'add' : 'remove'](
                        o.className
                      );
                    }),
                  s && !D && !O && s(m),
                  Ot && !Be
                    ? (D &&
                        (ye &&
                          (Ce === 'complete'
                            ? i.pause().totalProgress(1)
                            : Ce === 'reset'
                            ? i.restart(!0).pause()
                            : Ce === 'restart'
                            ? i.restart(!0)
                            : i[Ce]()),
                        s && s(m)),
                      (le || !es) &&
                        (l && le && rs(m, l),
                        L[te] && rs(m, L[te]),
                        v && (V === 1 ? m.kill(!1, 1) : (L[te] = 0)),
                        le || ((te = V === 1 ? 1 : 3), L[te] && rs(m, L[te]))),
                      C &&
                        !ue &&
                        Math.abs(m.getVelocity()) > (Mi(C) ? C : 2500) &&
                        (Si(m.callbackAnimation),
                        j
                          ? j.progress(1)
                          : Si(i, Ce === 'reverse' ? 1 : !V, 1)))
                    : D && s && !Be && s(m);
              }
              if (or) {
                var be = T ? (I / T.duration()) * (T._caScrollDist || 0) : I;
                Lt(be + ($e._isFlipped ? 1 : 0)), or(be);
              }
              Wr && Wr((-I / T.duration()) * (T._caScrollDist || 0));
            }
          }),
          (m.enable = function (O, F) {
            m.enabled ||
              ((m.enabled = !0),
              Ee(E, 'resize', Di),
              Ee(Y ? ne : E, 'scroll', jr),
              ke && Ee(a, 'refreshInit', ke),
              O !== !1 && ((m.progress = It = 0), (nt = gt = Se = re())),
              F !== !1 && m.refresh());
          }),
          (m.getTween = function (O) {
            return O && Le ? Le.tween : j;
          }),
          (m.setPositions = function (O, F) {
            c &&
              ((ot += O - K),
              (qe += F - O - se),
              p === pe && m.adjustPinSpacing(F - O - se)),
              (m.start = K = O),
              (m.end = Ie = F),
              (se = F - O),
              m.update();
          }),
          (m.adjustPinSpacing = function (O) {
            if (We) {
              var F = We.indexOf(M.d) + 1;
              (We[F] = parseFloat(We[F]) + O + De),
                (We[1] = parseFloat(We[1]) + O + De),
                ai(We);
            }
          }),
          (m.disable = function (O, F) {
            if (
              m.enabled &&
              (O !== !1 && m.revert(!0, !0),
              (m.enabled = m.isActive = !1),
              F || (j && j.pause()),
              (Bt = 0),
              Ve && (Ve.uncache = 1),
              ke && Oe(a, 'refreshInit', ke),
              Ct && (Ct.pause(), Le.tween && Le.tween.kill() && (Le.tween = 0)),
              !Y)
            ) {
              for (var z = X.length; z--; )
                if (X[z].scroller === E && X[z] !== m) return;
              Oe(E, 'resize', Di), Oe(E, 'scroll', jr);
            }
          }),
          (m.kill = function (O, F) {
            m.disable(O, F), j && !F && j.kill(), u && delete Ms[u];
            var z = X.indexOf(m);
            z >= 0 && X.splice(z, 1),
              z === He && xn > 0 && He--,
              (z = 0),
              X.forEach(function (I) {
                return I.scroller === m.scroller && (z = 1);
              }),
              z || Et || (m.scroll.rec = 0),
              i &&
                ((i.scrollTrigger = null),
                O && i.revert({ kill: !1 }),
                F || i.kill()),
              st &&
                [st, zt, $e, x].forEach(function (I) {
                  return I.parentNode && I.parentNode.removeChild(I);
                }),
              Vi === m && (Vi = 0),
              c &&
                (Ve && (Ve.uncache = 1),
                (z = 0),
                X.forEach(function (I) {
                  return I.pin === c && z++;
                }),
                z || (Ve.spacer = 0)),
              t.onKill && t.onKill(m);
          }),
          m.enable(!1, !1),
          Ht && Ht(m),
          !i || !i.add || se
            ? m.refresh()
            : A.delayedCall(0.01, function () {
                return K || Ie || m.refresh();
              }) &&
              (se = 0.01) &&
              (K = Ie = 0),
          c && Ql();
      }),
      (a.register = function (t) {
        return (
          Zr ||
            ((A = t || nu()), iu() && window.document && a.enable(), (Zr = sn)),
          Zr
        );
      }),
      (a.defaults = function (t) {
        if (t) for (var i in t) ln[i] = t[i];
        return ln;
      }),
      (a.disable = function (t, i) {
        (sn = 0),
          X.forEach(function (s) {
            return s[i ? 'kill' : 'disable'](t);
          }),
          Oe(q, 'wheel', jr),
          Oe(ne, 'scroll', jr),
          clearInterval(rn),
          Oe(ne, 'touchcancel', Xt),
          Oe(he, 'touchstart', Xt),
          an(Oe, ne, 'pointerdown,touchstart,mousedown', Mo),
          an(Oe, ne, 'pointerup,touchend,mouseup', Do),
          Rn.kill(),
          on(Oe);
        for (var n = 0; n < $.length; n += 3)
          un(Oe, $[n], $[n + 1]), un(Oe, $[n], $[n + 2]);
      }),
      (a.enable = function () {
        if (
          ((q = window),
          (ne = document),
          (At = ne.documentElement),
          (he = ne.body),
          A &&
            ((Fn = A.utils.toArray),
            (ri = A.utils.clamp),
            (Cs = A.core.context || Xt),
            (Jn = A.core.suppressOverwrites || Xt),
            (Ks = q.history.scrollRestoration || 'auto'),
            A.core.globals('ScrollTrigger', a),
            he))
        ) {
          (sn = 1),
            xe.register(A),
            (a.isTouch = xe.isTouch),
            (ar =
              xe.isTouch &&
              /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
            Ee(q, 'wheel', jr),
            (Za = [q, ne, At, he]),
            A.matchMedia
              ? ((a.matchMedia = function (u) {
                  var l = A.matchMedia(),
                    f;
                  for (f in u) l.add(f, u[f]);
                  return l;
                }),
                A.addEventListener('matchMediaInit', function () {
                  return eo();
                }),
                A.addEventListener('matchMediaRevert', function () {
                  return fu();
                }),
                A.addEventListener('matchMedia', function () {
                  Er(0, 1), Vr('matchMedia');
                }),
                A.matchMedia('(orientation: portrait)', function () {
                  return is(), is;
                }))
              : console.warn('Requires GSAP 3.11.0 or later'),
            is(),
            Ee(ne, 'scroll', jr);
          var t = he.style,
            i = t.borderTopStyle,
            n = A.core.Animation.prototype,
            s,
            o;
          for (
            n.revert ||
              Object.defineProperty(n, 'revert', {
                value: function () {
                  return this.time(-0.01, !0);
                },
              }),
              t.borderTopStyle = 'solid',
              s = Qt(he),
              Te.m = Math.round(s.top + Te.sc()) || 0,
              je.m = Math.round(s.left + je.sc()) || 0,
              i ? (t.borderTopStyle = i) : t.removeProperty('border-top-style'),
              rn = setInterval(Ro, 250),
              A.delayedCall(0.5, function () {
                return (nn = 0);
              }),
              Ee(ne, 'touchcancel', Xt),
              Ee(he, 'touchstart', Xt),
              an(Ee, ne, 'pointerdown,touchstart,mousedown', Mo),
              an(Ee, ne, 'pointerup,touchend,mouseup', Do),
              Ps = A.utils.checkPrefix('transform'),
              bn.push(Ps),
              Zr = Ke(),
              Rn = A.delayedCall(0.2, Er).pause(),
              Qr = [
                ne,
                'visibilitychange',
                function () {
                  var u = q.innerWidth,
                    l = q.innerHeight;
                  ne.hidden
                    ? ((Co = u), (Oo = l))
                    : (Co !== u || Oo !== l) && Di();
                },
                ne,
                'DOMContentLoaded',
                Er,
                q,
                'load',
                Er,
                q,
                'resize',
                Di,
              ],
              on(Ee),
              X.forEach(function (u) {
                return u.enable(0, 1);
              }),
              o = 0;
            o < $.length;
            o += 3
          )
            un(Oe, $[o], $[o + 1]), un(Oe, $[o], $[o + 2]);
        }
      }),
      (a.config = function (t) {
        'limitCallbacks' in t && (es = !!t.limitCallbacks);
        var i = t.syncInterval;
        (i && clearInterval(rn)) || ((rn = i) && setInterval(Ro, i)),
          'ignoreMobileResize' in t &&
            (eu = a.isTouch === 1 && t.ignoreMobileResize),
          'autoRefreshEvents' in t &&
            (on(Oe) || on(Ee, t.autoRefreshEvents || 'none'),
            (Ja = (t.autoRefreshEvents + '').indexOf('resize') === -1));
      }),
      (a.scrollerProxy = function (t, i) {
        var n = Je(t),
          s = $.indexOf(n),
          o = Yr(n);
        ~s && $.splice(s, o ? 6 : 2),
          i && (o ? Ut.unshift(q, i, he, i, At, i) : Ut.unshift(n, i));
      }),
      (a.clearMatchMedia = function (t) {
        X.forEach(function (i) {
          return i._ctx && i._ctx.query === t && i._ctx.kill(!0, !0);
        });
      }),
      (a.isInViewport = function (t, i, n) {
        var s = (Dt(t) ? Je(t) : t).getBoundingClientRect(),
          o = s[n ? zr : Lr] * i || 0;
        return n
          ? s.right - o > 0 && s.left + o < q.innerWidth
          : s.bottom - o > 0 && s.top + o < q.innerHeight;
      }),
      (a.positionInViewport = function (t, i, n) {
        Dt(t) && (t = Je(t));
        var s = t.getBoundingClientRect(),
          o = s[n ? zr : Lr],
          u =
            i == null
              ? o / 2
              : i in zn
              ? zn[i] * o
              : ~i.indexOf('%')
              ? (parseFloat(i) * o) / 100
              : parseFloat(i) || 0;
        return n ? (s.left + u) / q.innerWidth : (s.top + u) / q.innerHeight;
      }),
      (a.killAll = function (t) {
        if (
          (X.slice(0).forEach(function (n) {
            return n.vars.id !== 'ScrollSmoother' && n.kill();
          }),
          t !== !0)
        ) {
          var i = Xr.killAll || [];
          (Xr = {}),
            i.forEach(function (n) {
              return n();
            });
        }
      }),
      a
    );
  })();
G.version = '3.11.4';
G.saveStyles = function (a) {
  return a
    ? Fn(a).forEach(function (e) {
        if (e && e.style) {
          var r = ut.indexOf(e);
          r >= 0 && ut.splice(r, 5),
            ut.push(
              e,
              e.style.cssText,
              e.getBBox && e.getAttribute('transform'),
              A.core.getCache(e),
              Cs()
            );
        }
      })
    : ut;
};
G.revert = function (a, e) {
  return eo(!a, e);
};
G.create = function (a, e) {
  return new G(a, e);
};
G.refresh = function (a) {
  return a ? Di() : (Zr || G.register()) && Er(!0);
};
G.update = function (a) {
  return ++$.cache && xr(a === !0 ? 2 : 0);
};
G.clearScrollMemory = cu;
G.maxScroll = function (a, e) {
  return _r(a, e ? je : Te);
};
G.getScrollFunc = function (a, e) {
  return vr(Je(a), e ? je : Te);
};
G.getById = function (a) {
  return Ms[a];
};
G.getAll = function () {
  return X.filter(function (a) {
    return a.vars.id !== 'ScrollSmoother';
  });
};
G.isScrolling = function () {
  return !!Tt;
};
G.snapDirectional = Js;
G.addEventListener = function (a, e) {
  var r = Xr[a] || (Xr[a] = []);
  ~r.indexOf(e) || r.push(e);
};
G.removeEventListener = function (a, e) {
  var r = Xr[a],
    t = r && r.indexOf(e);
  t >= 0 && r.splice(t, 1);
};
G.batch = function (a, e) {
  var r = [],
    t = {},
    i = e.interval || 0.016,
    n = e.batchMax || 1e9,
    s = function (l, f) {
      var _ = [],
        h = [],
        c = A.delayedCall(i, function () {
          f(_, h), (_ = []), (h = []);
        }).pause();
      return function (p) {
        _.length || c.restart(!0),
          _.push(p.trigger),
          h.push(p),
          n <= _.length && c.progress(1);
      };
    },
    o;
  for (o in e)
    t[o] =
      o.substr(0, 2) === 'on' && Ze(e[o]) && o !== 'onRefreshInit'
        ? s(o, e[o])
        : e[o];
  return (
    Ze(n) &&
      ((n = n()),
      Ee(G, 'refresh', function () {
        return (n = e.batchMax());
      })),
    Fn(a).forEach(function (u) {
      var l = {};
      for (o in t) l[o] = t[o];
      (l.trigger = u), r.push(G.create(l));
    }),
    r
  );
};
var No = function (e, r, t, i) {
    return (
      r > i ? e(i) : r < 0 && e(0),
      t > i ? (i - r) / (t - r) : t < 0 ? r / (r - t) : 1
    );
  },
  ss = function a(e, r) {
    r === !0
      ? e.style.removeProperty('touch-action')
      : (e.style.touchAction =
          r === !0
            ? 'auto'
            : r
            ? 'pan-' + r + (xe.isTouch ? ' pinch-zoom' : '')
            : 'none'),
      e === At && a(he, r);
  },
  hn = { auto: 1, scroll: 1 },
  nf = function (e) {
    var r = e.event,
      t = e.target,
      i = e.axis,
      n = (r.changedTouches ? r.changedTouches[0] : r).target,
      s = n._gsap || A.core.getCache(n),
      o = Ke(),
      u;
    if (!s._isScrollT || o - s._isScrollT > 2e3) {
      for (
        ;
        n &&
        n !== he &&
        ((n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth) ||
          !(hn[(u = Rt(n)).overflowY] || hn[u.overflowX]));

      )
        n = n.parentNode;
      (s._isScroll =
        n &&
        n !== t &&
        !Yr(n) &&
        (hn[(u = Rt(n)).overflowY] || hn[u.overflowX])),
        (s._isScrollT = o);
    }
    (s._isScroll || i === 'x') && (r.stopPropagation(), (r._gsapAllow = !0));
  },
  hu = function (e, r, t, i) {
    return xe.create({
      target: e,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: r,
      onWheel: (i = i && nf),
      onPress: i,
      onDrag: i,
      onScroll: i,
      onEnable: function () {
        return t && Ee(ne, xe.eventTypes[0], Xo, !1, !0);
      },
      onDisable: function () {
        return Oe(ne, xe.eventTypes[0], Xo, !0);
      },
    });
  },
  sf = /(input|label|select|textarea)/i,
  Yo,
  Xo = function (e) {
    var r = sf.test(e.target.tagName);
    (r || Yo) && ((e._gsapAllow = !0), (Yo = r));
  },
  of = function (e) {
    mn(e) || (e = {}),
      (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
      e.type || (e.type = 'wheel,touch'),
      (e.debounce = !!e.debounce),
      (e.id = e.id || 'normalizer');
    var r = e,
      t = r.normalizeScrollX,
      i = r.momentum,
      n = r.allowNestedScroll,
      s,
      o,
      u = Je(e.target) || At,
      l = A.core.globals().ScrollSmoother,
      f = l && l.get(),
      _ =
        ar &&
        ((e.content && Je(e.content)) ||
          (f && e.content !== !1 && !f.smooth() && f.content())),
      h = vr(u, Te),
      c = vr(u, je),
      p = 1,
      d =
        (xe.isTouch && q.visualViewport
          ? q.visualViewport.scale * q.visualViewport.width
          : q.outerWidth) / q.innerWidth,
      g = 0,
      y = Ze(i)
        ? function () {
            return i(s);
          }
        : function () {
            return i || 2.8;
          },
      w,
      v,
      b = hu(u, e.type, !0, n),
      k = function () {
        return (v = !1);
      },
      P = Xt,
      T = Xt,
      C = function () {
        (o = _r(u, Te)),
          (T = ri(ar ? 1 : 0, o)),
          t && (P = ri(0, _r(u, je))),
          (w = Ir);
      },
      S = function () {
        (_._gsap.y = Oi(parseFloat(_._gsap.y) + h.offset) + 'px'),
          (_.style.transform =
            'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
            parseFloat(_._gsap.y) +
            ', 0, 1)'),
          (h.offset = h.cacheID = 0);
      },
      M = function () {
        if (v) {
          requestAnimationFrame(k);
          var U = Oi(s.deltaY / 2),
            N = T(h.v - U);
          if (_ && N !== h.v + h.offset) {
            h.offset = N - h.v;
            var Q = Oi((parseFloat(_ && _._gsap.y) || 0) - h.offset);
            (_.style.transform =
              'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
              Q +
              ', 0, 1)'),
              (_._gsap.y = Q + 'px'),
              (h.cacheID = $.cache),
              xr();
          }
          return !0;
        }
        h.offset && S(), (v = !0);
      },
      D,
      E,
      Z,
      Y,
      B = function () {
        C(),
          D.isActive() &&
            D.vars.scrollY > o &&
            (h() > o ? D.progress(1) && h(o) : D.resetTo('scrollY', o));
      };
    return (
      _ && A.set(_, { y: '+=0' }),
      (e.ignoreCheck = function (L) {
        return (
          (ar && L.type === 'touchmove' && M()) ||
          (p > 1.05 && L.type !== 'touchstart') ||
          s.isGesturing ||
          (L.touches && L.touches.length > 1)
        );
      }),
      (e.onPress = function () {
        var L = p;
        (p = Oi(((q.visualViewport && q.visualViewport.scale) || 1) / d)),
          D.pause(),
          L !== p && ss(u, p > 1.01 ? !0 : t ? !1 : 'x'),
          (E = c()),
          (Z = h()),
          C(),
          (w = Ir);
      }),
      (e.onRelease = e.onGestureStart =
        function (L, U) {
          if ((h.offset && S(), !U)) Y.restart(!0);
          else {
            $.cache++;
            var N = y(),
              Q,
              m;
            t &&
              ((Q = c()),
              (m = Q + (N * 0.05 * -L.velocityX) / 0.227),
              (N *= No(c, Q, m, _r(u, je))),
              (D.vars.scrollX = P(m))),
              (Q = h()),
              (m = Q + (N * 0.05 * -L.velocityY) / 0.227),
              (N *= No(h, Q, m, _r(u, Te))),
              (D.vars.scrollY = T(m)),
              D.invalidate().duration(N).play(0.01),
              ((ar && D.vars.scrollY >= o) || Q >= o - 1) &&
                A.to({}, { onUpdate: B, duration: N });
          }
        }),
      (e.onWheel = function () {
        D._ts && D.pause(), Ke() - g > 1e3 && ((w = 0), (g = Ke()));
      }),
      (e.onChange = function (L, U, N, Q, m) {
        if (
          (Ir !== w && C(),
          U && t && c(P(Q[2] === U ? E + (L.startX - L.x) : c() + U - Q[1])),
          N)
        ) {
          h.offset && S();
          var ke = m[2] === N,
            Fe = ke ? Z + L.startY - L.y : h() + N - m[1],
            St = T(Fe);
          ke && Fe !== St && (Z += St - Fe), h(St);
        }
        (N || U) && xr();
      }),
      (e.onEnable = function () {
        ss(u, t ? !1 : 'x'),
          G.addEventListener('refresh', B),
          Ee(q, 'resize', B),
          h.smooth &&
            ((h.target.style.scrollBehavior = 'auto'),
            (h.smooth = c.smooth = !1)),
          b.enable();
      }),
      (e.onDisable = function () {
        ss(u, !0),
          Oe(q, 'resize', B),
          G.removeEventListener('refresh', B),
          b.kill();
      }),
      (e.lockAxis = e.lockAxis !== !1),
      (s = new xe(e)),
      (s.iOS = ar),
      ar && !h() && h(1),
      ar && A.ticker.add(Xt),
      (Y = s._dc),
      (D = A.to(s, {
        ease: 'power4',
        paused: !0,
        scrollX: t ? '+=0.1' : '+=0',
        scrollY: '+=0.1',
        onComplete: Y.vars.onComplete,
      })),
      s
    );
  };
G.sort = function (a) {
  return X.sort(
    a ||
      function (e, r) {
        return (
          (e.vars.refreshPriority || 0) * -1e6 +
          e.start -
          (r.start + (r.vars.refreshPriority || 0) * -1e6)
        );
      }
  );
};
G.observe = function (a) {
  return new xe(a);
};
G.normalizeScroll = function (a) {
  if (typeof a > 'u') return at;
  if (a === !0 && at) return at.enable();
  if (a === !1) return at && at.kill();
  var e = a instanceof xe ? a : of(a);
  return at && at.target === e.target && at.kill(), Yr(e.target) && (at = e), e;
};
G.core = {
  _getVelocityProp: Ss,
  _inputObserver: hu,
  _scrollers: $,
  _proxies: Ut,
  bridge: {
    ss: function () {
      Tt || Vr('scrollStart'), (Tt = Ke());
    },
    ref: function () {
      return Be;
    },
  },
};
nu() && A.registerPlugin(G);
Yn.registerPlugin(G);
Yn.config({ nullTargetWarn: !1 });
const { effectDuration: af, markers: uf, itemMarkers: lf } = Es,
  Ln = (a, e, r, t = !0) => {
    Yn.fromTo(
      a,
      { ...r.fromProps },
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        duration: af,
        ...r.toProps,
        stagger: { ...r.staggerProps },
        scrollTrigger: { trigger: e, ...r.triggerProps, markers: t ? uf : lf },
      }
    );
  },
  ff = async () => {
    await new du('.text-animation'),
      document.querySelectorAll('.text-animation').forEach(a => {
        a.style.opacity = 1;
        const e = a.querySelectorAll('.char'),
          r = En(a);
        Ln(e, a, r);
      });
  };
document.querySelectorAll('.box-animation').forEach(a => {
  a.outerHTML = `<div class="animation-target">${a.outerHTML}</div>`;
});
const cf = () => {
  document.querySelectorAll('.animation-target').forEach(a => {
    a.querySelectorAll('.box-animation').forEach(r => {
      const t = En(r);
      Ln(r, a, t, !1);
    });
  });
};
const hf = a => {
    a.forEach(e => {
      const r = document.createElement('div');
      r.classList.add('cover'), e.append(r);
    });
  },
  _u = document.querySelectorAll('.thumbnail-animation');
hf(_u);
_u.forEach(a => {
  a.outerHTML = `<div class="thumbnail-target">${a.outerHTML}</div>`;
});
const _f = () => {
  document.querySelectorAll('.thumbnail-target').forEach(a => {
    a.style.opacity = 1;
    const e = a.querySelector('.thumbnail-animation'),
      r = a.querySelector('.cover'),
      t = a.querySelector('.thumbnail-animation img'),
      i = En(e),
      n = En(r);
    (n.toProps.delay = i.toProps.delay), Ln(r, a, n, !1), Ln(t, a, i, !1);
  });
};
class df {
  constructor() {
    this._runAll();
  }
  _text() {
    ff();
  }
  _object() {
    cf();
  }
  _thumbnail() {
    _f();
  }
  _runAll() {
    this._text(), this._object(), this._thumbnail();
  }
}
new df();
