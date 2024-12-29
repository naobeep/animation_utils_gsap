!(function () {
  const t = document.createElement('link').relList;
  if (!(t && t.supports && t.supports('modulepreload'))) {
    for (const t of document.querySelectorAll('link[rel="modulepreload"]'))
      processPreload(t);
    new MutationObserver(t => {
      for (const e of t)
        if ('childList' === e.type)
          for (const t of e.addedNodes)
            'LINK' === t.tagName &&
              'modulepreload' === t.rel &&
              processPreload(t);
    }).observe(document, { childList: !0, subtree: !0 });
  }
  function processPreload(t) {
    if (t.ep) return;
    t.ep = !0;
    const e = (function (t) {
      const e = {};
      return (
        t.integrity && (e.integrity = t.integrity),
        t.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
        'use-credentials' === t.crossOrigin
          ? (e.credentials = 'include')
          : 'anonymous' === t.crossOrigin
          ? (e.credentials = 'omit')
          : (e.credentials = 'same-origin'),
        e
      );
    })(t);
    fetch(t.href, e);
  }
})();
class t {
  constructor(t) {
    (this.targets = document.querySelectorAll(t)), this._splittingTextHandler();
  }
  _splittingTextHandler() {
    this.targets.forEach(t => {
      this._addAriaLabel(t);
      const e = this._splitText(t.textContent),
        r = this._textReduce(e);
      t.innerHTML = this._addAriaHidden(r);
    });
  }
  _addAriaLabel(t) {
    t.setAttribute('aria-label', t.innerText);
  }
  _splitText(t) {
    return t.replace(/\r?\n/g, '').replace(/ {2,}/g, ' ').trim().split('');
  }
  _textReduce(t) {
    return t.reduce(
      (t, e) =>
        `${t}<span class="char">${(e = ' ' === e ? '&nbsp;' : e)}</span>`,
      ''
    );
  }
  _addAriaHidden(t) {
    return `<span aria-hidden="true">\n        ${t}\n      </span>`;
  }
}
function _assertThisInitialized(t) {
  if (void 0 === t)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return t;
}
function _inheritsLoose(t, e) {
  (t.prototype = Object.create(e.prototype)),
    (t.prototype.constructor = t),
    (t.__proto__ = e);
}
/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var e,
  r,
  n,
  i,
  s,
  o,
  a,
  u,
  l,
  c,
  h,
  p,
  d,
  g,
  m,
  _,
  v,
  y = {
    autoSleep: 120,
    force3D: 'auto',
    nullTargetWarn: 1,
    units: { lineHeight: '' },
  },
  b = { duration: 0.5, overwrite: !1, delay: 0 },
  x = 1e8,
  w = 1e-8,
  T = 2 * Math.PI,
  k = T / 4,
  M = 0,
  S = Math.sqrt,
  P = Math.cos,
  E = Math.sin,
  _isString$1 = function (t) {
    return 'string' == typeof t;
  },
  _isFunction$1 = function (t) {
    return 'function' == typeof t;
  },
  _isNumber$1 = function (t) {
    return 'number' == typeof t;
  },
  _isUndefined = function (t) {
    return void 0 === t;
  },
  _isObject$1 = function (t) {
    return 'object' == typeof t;
  },
  _isNotFalse = function (t) {
    return !1 !== t;
  },
  _windowExists$2 = function () {
    return 'undefined' != typeof window;
  },
  _isFuncOrString = function (t) {
    return _isFunction$1(t) || _isString$1(t);
  },
  O =
    ('function' == typeof ArrayBuffer && ArrayBuffer.isView) || function () {},
  C = Array.isArray,
  A = /(?:-?\.?\d|\.)+/gi,
  D = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  R = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  z = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  F = /[+-]=-?[.\d]+/,
  L = /[^,'"\[\]\s]+/gi,
  I = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  B = {},
  q = {},
  _install = function (t) {
    return (q = _merge(t, B)) && Dt;
  },
  _warn = function (t, e) {
    return !e && void 0;
  },
  _addGlobal = function (t, e) {
    return (t && (B[t] = e) && q && (q[t] = e)) || B;
  },
  _emptyFunc = function () {
    return 0;
  },
  N = { suppressEvents: !0, isStart: !0, kill: !1 },
  Y = { suppressEvents: !0, kill: !1 },
  X = { suppressEvents: !0 },
  H = {},
  U = [],
  $ = {},
  j = {},
  W = {},
  V = 30,
  G = [],
  Q = '',
  _harness = function (t) {
    var e,
      r,
      n = t[0];
    if (
      (_isObject$1(n) || _isFunction$1(n) || (t = [t]),
      !(e = (n._gsap || {}).harness))
    ) {
      for (r = G.length; r-- && !G[r].targetTest(n); );
      e = G[r];
    }
    for (r = t.length; r--; )
      (t[r] && (t[r]._gsap || (t[r]._gsap = new GSCache(t[r], e)))) ||
        t.splice(r, 1);
    return t;
  },
  _getCache = function (t) {
    return t._gsap || _harness(toArray(t))[0]._gsap;
  },
  _getProperty = function (t, e, r) {
    return (r = t[e]) && _isFunction$1(r)
      ? t[e]()
      : (_isUndefined(r) && t.getAttribute && t.getAttribute(e)) || r;
  },
  _forEachName = function (t, e) {
    return (t = t.split(',')).forEach(e) || t;
  },
  _round$1 = function (t) {
    return Math.round(1e5 * t) / 1e5 || 0;
  },
  _roundPrecise = function (t) {
    return Math.round(1e7 * t) / 1e7 || 0;
  },
  _parseRelative = function (t, e) {
    var r = e.charAt(0),
      n = parseFloat(e.substr(2));
    return (
      (t = parseFloat(t)),
      '+' === r ? t + n : '-' === r ? t - n : '*' === r ? t * n : t / n
    );
  },
  _arrayContainsAny = function (t, e) {
    for (var r = e.length, n = 0; t.indexOf(e[n]) < 0 && ++n < r; );
    return n < r;
  },
  _lazyRender = function () {
    var t,
      e,
      r = U.length,
      n = U.slice(0);
    for ($ = {}, U.length = 0, t = 0; t < r; t++)
      (e = n[t]) && e._lazy && (e.render(e._lazy[0], e._lazy[1], !0)._lazy = 0);
  },
  _lazySafeRender = function (t, e, n, i) {
    U.length && !r && _lazyRender(),
      t.render(e, n, r && e < 0 && (t._initted || t._startAt)),
      U.length && !r && _lazyRender();
  },
  _numericIfPossible = function (t) {
    var e = parseFloat(t);
    return (e || 0 === e) && (t + '').match(L).length < 2
      ? e
      : _isString$1(t)
      ? t.trim()
      : t;
  },
  _passThrough$1 = function (t) {
    return t;
  },
  _setDefaults$1 = function (t, e) {
    for (var r in e) r in t || (t[r] = e[r]);
    return t;
  },
  _merge = function (t, e) {
    for (var r in e) t[r] = e[r];
    return t;
  },
  Z = function _mergeDeep(t, e) {
    for (var r in e)
      '__proto__' !== r &&
        'constructor' !== r &&
        'prototype' !== r &&
        (t[r] = _isObject$1(e[r])
          ? _mergeDeep(t[r] || (t[r] = {}), e[r])
          : e[r]);
    return t;
  },
  _copyExcluding = function (t, e) {
    var r,
      n = {};
    for (r in t) r in e || (n[r] = t[r]);
    return n;
  },
  _inheritDefaults = function (t) {
    var e,
      r = t.parent || i,
      n = t.keyframes
        ? ((e = C(t.keyframes)),
          function (t, r) {
            for (var n in r)
              n in t ||
                ('duration' === n && e) ||
                'ease' === n ||
                (t[n] = r[n]);
          })
        : _setDefaults$1;
    if (_isNotFalse(t.inherit))
      for (; r; ) n(t, r.vars.defaults), (r = r.parent || r._dp);
    return t;
  },
  _addLinkedListItem = function (t, e, r, n, i) {
    var s,
      o = t[n];
    if (i) for (s = e[i]; o && o[i] > s; ) o = o._prev;
    return (
      o ? ((e._next = o._next), (o._next = e)) : ((e._next = t[r]), (t[r] = e)),
      e._next ? (e._next._prev = e) : (t[n] = e),
      (e._prev = o),
      (e.parent = e._dp = t),
      e
    );
  },
  _removeLinkedListItem = function (t, e, r, n) {
    void 0 === r && (r = '_first'), void 0 === n && (n = '_last');
    var i = e._prev,
      s = e._next;
    i ? (i._next = s) : t[r] === e && (t[r] = s),
      s ? (s._prev = i) : t[n] === e && (t[n] = i),
      (e._next = e._prev = e.parent = null);
  },
  _removeFromParent = function (t, e) {
    t.parent &&
      (!e || t.parent.autoRemoveChildren) &&
      t.parent.remove &&
      t.parent.remove(t),
      (t._act = 0);
  },
  _uncache = function (t, e) {
    if (t && (!e || e._end > t._dur || e._start < 0))
      for (var r = t; r; ) (r._dirty = 1), (r = r.parent);
    return t;
  },
  _rewindStartAt = function (t, e, n, i) {
    return (
      t._startAt &&
      (r
        ? t._startAt.revert(Y)
        : (t.vars.immediateRender && !t.vars.autoRevert) ||
          t._startAt.render(e, !0, i))
    );
  },
  K = function _hasNoPausedAncestors(t) {
    return !t || (t._ts && _hasNoPausedAncestors(t.parent));
  },
  _elapsedCycleDuration = function (t) {
    return t._repeat
      ? _animationCycle(t._tTime, (t = t.duration() + t._rDelay)) * t
      : 0;
  },
  _animationCycle = function (t, e) {
    var r = Math.floor((t /= e));
    return t && r === t ? r - 1 : r;
  },
  _parentToChildTotalTime = function (t, e) {
    return (
      (t - e._start) * e._ts +
      (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur)
    );
  },
  _setEnd = function (t) {
    return (t._end = _roundPrecise(
      t._start + (t._tDur / Math.abs(t._ts || t._rts || w) || 0)
    ));
  },
  _alignPlayhead = function (t, e) {
    var r = t._dp;
    return (
      r &&
        r.smoothChildTiming &&
        t._ts &&
        ((t._start = _roundPrecise(
          r._time -
            (t._ts > 0
              ? e / t._ts
              : ((t._dirty ? t.totalDuration() : t._tDur) - e) / -t._ts)
        )),
        _setEnd(t),
        r._dirty || _uncache(r, t)),
      t
    );
  },
  _postAddChecks = function (t, e) {
    var r;
    if (
      ((e._time ||
        (!e._dur && e._initted) ||
        (e._start < t._time && (e._dur || !e.add))) &&
        ((r = _parentToChildTotalTime(t.rawTime(), e)),
        (!e._dur || _clamp$1(0, e.totalDuration(), r) - e._tTime > w) &&
          e.render(r, !0)),
      _uncache(t, e)._dp && t._initted && t._time >= t._dur && t._ts)
    ) {
      if (t._dur < t.duration())
        for (r = t; r._dp; )
          r.rawTime() >= 0 && r.totalTime(r._tTime), (r = r._dp);
      t._zTime = -1e-8;
    }
  },
  _addToTimeline = function (t, e, r, n) {
    return (
      e.parent && _removeFromParent(e),
      (e._start = _roundPrecise(
        (_isNumber$1(r) ? r : r || t !== i ? et(t, r, e) : t._time) + e._delay
      )),
      (e._end = _roundPrecise(
        e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0)
      )),
      _addLinkedListItem(t, e, '_first', '_last', t._sort ? '_start' : 0),
      _isFromOrFromStart(e) || (t._recent = e),
      n || _postAddChecks(t, e),
      t._ts < 0 && _alignPlayhead(t, t._tTime),
      t
    );
  },
  _scrollTrigger = function (t, e) {
    return B.ScrollTrigger ? B.ScrollTrigger.create(e, t) : void 0;
  },
  _attemptInitTween = function (t, e, n, i, s) {
    return (
      yt(t, e, s),
      t._initted
        ? !n &&
          t._pt &&
          !r &&
          ((t._dur && !1 !== t.vars.lazy) || (!t._dur && t.vars.lazy)) &&
          l !== ut.frame
          ? (U.push(t), (t._lazy = [s, i]), 1)
          : void 0
        : 1
    );
  },
  J = function _parentPlayheadIsBeforeStart(t) {
    var e = t.parent;
    return (
      e &&
      e._ts &&
      e._initted &&
      !e._lock &&
      (e.rawTime() < 0 || _parentPlayheadIsBeforeStart(e))
    );
  },
  _isFromOrFromStart = function (t) {
    var e = t.data;
    return 'isFromStart' === e || 'isStart' === e;
  },
  _setDuration = function (t, e, r, n) {
    var i = t._repeat,
      s = _roundPrecise(e) || 0,
      o = t._tTime / t._tDur;
    return (
      o && !n && (t._time *= s / t._dur),
      (t._dur = s),
      (t._tDur = i
        ? i < 0
          ? 1e10
          : _roundPrecise(s * (i + 1) + t._rDelay * i)
        : s),
      o > 0 && !n && _alignPlayhead(t, (t._tTime = t._tDur * o)),
      t.parent && _setEnd(t),
      r || _uncache(t.parent, t),
      t
    );
  },
  _onUpdateTotalDuration = function (t) {
    return t instanceof mt ? _uncache(t) : _setDuration(t, t._dur);
  },
  tt = { _start: 0, endTime: _emptyFunc, totalDuration: _emptyFunc },
  et = function _parsePosition(t, e, r) {
    var n,
      i,
      s,
      o = t.labels,
      a = t._recent || tt,
      u = t.duration() >= x ? a.endTime(!1) : t._dur;
    return _isString$1(e) && (isNaN(e) || e in o)
      ? ((i = e.charAt(0)),
        (s = '%' === e.substr(-1)),
        (n = e.indexOf('=')),
        '<' === i || '>' === i
          ? (n >= 0 && (e = e.replace(/=/, '')),
            ('<' === i ? a._start : a.endTime(a._repeat >= 0)) +
              (parseFloat(e.substr(1)) || 0) *
                (s ? (n < 0 ? a : r).totalDuration() / 100 : 1))
          : n < 0
          ? (e in o || (o[e] = u), o[e])
          : ((i = parseFloat(e.charAt(n - 1) + e.substr(n + 1))),
            s && r && (i = (i / 100) * (C(r) ? r[0] : r).totalDuration()),
            n > 1 ? _parsePosition(t, e.substr(0, n - 1), r) + i : u + i))
      : null == e
      ? u
      : +e;
  },
  _createTweenType = function (t, e, r) {
    var n,
      i,
      s = _isNumber$1(e[1]),
      o = (s ? 2 : 1) + (t < 2 ? 0 : 1),
      a = e[o];
    if ((s && (a.duration = e[1]), (a.parent = r), t)) {
      for (n = a, i = r; i && !('immediateRender' in n); )
        (n = i.vars.defaults || {}),
          (i = _isNotFalse(i.vars.inherit) && i.parent);
      (a.immediateRender = _isNotFalse(n.immediateRender)),
        t < 2 ? (a.runBackwards = 1) : (a.startAt = e[o - 1]);
    }
    return new wt(e[0], a, e[o + 1]);
  },
  _conditionalReturn = function (t, e) {
    return t || 0 === t ? e(t) : e;
  },
  _clamp$1 = function (t, e, r) {
    return r < t ? t : r > e ? e : r;
  },
  getUnit = function (t, e) {
    return _isString$1(t) && (e = I.exec(t)) ? e[1] : '';
  },
  rt = [].slice,
  _isArrayLike = function (t, e) {
    return (
      t &&
      _isObject$1(t) &&
      'length' in t &&
      ((!e && !t.length) || (t.length - 1 in t && _isObject$1(t[0]))) &&
      !t.nodeType &&
      t !== s
    );
  },
  _flatten = function (t, e, r) {
    return (
      void 0 === r && (r = []),
      t.forEach(function (t) {
        var n;
        return (_isString$1(t) && !e) || _isArrayLike(t, 1)
          ? (n = r).push.apply(n, toArray(t))
          : r.push(t);
      }) || r
    );
  },
  toArray = function (t, e, r) {
    return n && !e && n.selector
      ? n.selector(t)
      : !_isString$1(t) || r || (!o && _wake())
      ? C(t)
        ? _flatten(t, r)
        : _isArrayLike(t)
        ? rt.call(t, 0)
        : t
        ? [t]
        : []
      : rt.call((e || a).querySelectorAll(t), 0);
  },
  selector = function (t) {
    return (
      (t = toArray(t)[0] || _warn() || {}),
      function (e) {
        var r = t.current || t.nativeElement || t;
        return toArray(
          e,
          r.querySelectorAll
            ? r
            : r === t
            ? _warn() || a.createElement('div')
            : t
        );
      }
    );
  },
  shuffle = function (t) {
    return t.sort(function () {
      return 0.5 - Math.random();
    });
  },
  distribute = function (t) {
    if (_isFunction$1(t)) return t;
    var e = _isObject$1(t) ? t : { each: t },
      r = _parseEase(e.ease),
      n = e.from || 0,
      i = parseFloat(e.base) || 0,
      s = {},
      o = n > 0 && n < 1,
      a = isNaN(n) || o,
      u = e.axis,
      l = n,
      c = n;
    return (
      _isString$1(n)
        ? (l = c = { center: 0.5, edges: 0.5, end: 1 }[n] || 0)
        : !o && a && ((l = n[0]), (c = n[1])),
      function (t, o, h) {
        var p,
          d,
          g,
          m,
          _,
          v,
          y,
          b,
          w,
          T = (h || e).length,
          k = s[T];
        if (!k) {
          if (!(w = 'auto' === e.grid ? 0 : (e.grid || [1, x])[1])) {
            for (
              y = -1e8;
              y < (y = h[w++].getBoundingClientRect().left) && w < T;

            );
            w < T && w--;
          }
          for (
            k = s[T] = [],
              p = a ? Math.min(w, T) * l - 0.5 : n % w,
              d = w === x ? 0 : a ? (T * c) / w - 0.5 : (n / w) | 0,
              y = 0,
              b = x,
              v = 0;
            v < T;
            v++
          )
            (g = (v % w) - p),
              (m = d - ((v / w) | 0)),
              (k[v] = _ = u ? Math.abs('y' === u ? m : g) : S(g * g + m * m)),
              _ > y && (y = _),
              _ < b && (b = _);
          'random' === n && shuffle(k),
            (k.max = y - b),
            (k.min = b),
            (k.v = T =
              (parseFloat(e.amount) ||
                parseFloat(e.each) *
                  (w > T
                    ? T - 1
                    : u
                    ? 'y' === u
                      ? T / w
                      : w
                    : Math.max(w, T / w)) ||
                0) * ('edges' === n ? -1 : 1)),
            (k.b = T < 0 ? i - T : i),
            (k.u = getUnit(e.amount || e.each) || 0),
            (r = r && T < 0 ? _invertEase(r) : r);
        }
        return (
          (T = (k[t] - k.min) / k.max || 0),
          _roundPrecise(k.b + (r ? r(T) : T) * k.v) + k.u
        );
      }
    );
  },
  _roundModifier = function (t) {
    var e = Math.pow(10, ((t + '').split('.')[1] || '').length);
    return function (r) {
      var n = _roundPrecise(Math.round(parseFloat(r) / t) * t * e);
      return (n - (n % 1)) / e + (_isNumber$1(r) ? 0 : getUnit(r));
    };
  },
  snap = function (t, e) {
    var r,
      n,
      i = C(t);
    return (
      !i &&
        _isObject$1(t) &&
        ((r = i = t.radius || x),
        t.values
          ? ((t = toArray(t.values)), (n = !_isNumber$1(t[0])) && (r *= r))
          : (t = _roundModifier(t.increment))),
      _conditionalReturn(
        e,
        i
          ? _isFunction$1(t)
            ? function (e) {
                return (n = t(e)), Math.abs(n - e) <= r ? n : e;
              }
            : function (e) {
                for (
                  var i,
                    s,
                    o = parseFloat(n ? e.x : e),
                    a = parseFloat(n ? e.y : 0),
                    u = x,
                    l = 0,
                    c = t.length;
                  c--;

                )
                  (i = n
                    ? (i = t[c].x - o) * i + (s = t[c].y - a) * s
                    : Math.abs(t[c] - o)) < u && ((u = i), (l = c));
                return (
                  (l = !r || u <= r ? t[l] : e),
                  n || l === e || _isNumber$1(e) ? l : l + getUnit(e)
                );
              }
          : _roundModifier(t)
      )
    );
  },
  random = function (t, e, r, n) {
    return _conditionalReturn(
      C(t) ? !e : !0 === r ? !!(r = 0) : !n,
      function () {
        return C(t)
          ? t[~~(Math.random() * t.length)]
          : (r = r || 1e-5) &&
              (n = r < 1 ? Math.pow(10, (r + '').length - 2) : 1) &&
              Math.floor(
                Math.round(
                  (t - r / 2 + Math.random() * (e - t + 0.99 * r)) / r
                ) *
                  r *
                  n
              ) / n;
      }
    );
  },
  _wrapArray = function (t, e, r) {
    return _conditionalReturn(r, function (r) {
      return t[~~e(r)];
    });
  },
  _replaceRandom = function (t) {
    for (var e, r, n, i, s = 0, o = ''; ~(e = t.indexOf('random(', s)); )
      (n = t.indexOf(')', e)),
        (i = '[' === t.charAt(e + 7)),
        (r = t.substr(e + 7, n - e - 7).match(i ? L : A)),
        (o +=
          t.substr(s, e - s) +
          random(i ? r : +r[0], i ? 0 : +r[1], +r[2] || 1e-5)),
        (s = n + 1);
    return o + t.substr(s, t.length - s);
  },
  mapRange = function (t, e, r, n, i) {
    var s = e - t,
      o = n - r;
    return _conditionalReturn(i, function (e) {
      return r + (((e - t) / s) * o || 0);
    });
  },
  _getLabelInDirection = function (t, e, r) {
    var n,
      i,
      s,
      o = t.labels,
      a = x;
    for (n in o)
      (i = o[n] - e) < 0 == !!r &&
        i &&
        a > (i = Math.abs(i)) &&
        ((s = n), (a = i));
    return s;
  },
  _callback$1 = function (t, e, r) {
    var i,
      s,
      o,
      a = t.vars,
      u = a[e],
      l = n,
      c = t._ctx;
    if (u)
      return (
        (i = a[e + 'Params']),
        (s = a.callbackScope || t),
        r && U.length && _lazyRender(),
        c && (n = c),
        (o = i ? u.apply(s, i) : u.call(s)),
        (n = l),
        o
      );
  },
  _interrupt = function (t) {
    return (
      _removeFromParent(t),
      t.scrollTrigger && t.scrollTrigger.kill(!!r),
      t.progress() < 1 && _callback$1(t, 'onInterrupt'),
      t
    );
  },
  nt = [],
  _createPlugin = function (t) {
    if (t)
      if (
        ((t = (!t.name && t.default) || t), _windowExists$2() || t.headless)
      ) {
        var e = t.name,
          r = _isFunction$1(t),
          n =
            e && !r && t.init
              ? function () {
                  this._props = [];
                }
              : t,
          i = {
            init: _emptyFunc,
            render: _renderPropTweens,
            add: _addPropTween,
            kill: _killPropTweensOf,
            modifier: _addPluginModifier,
            rawVars: 0,
          },
          s = {
            targetTest: 0,
            get: 0,
            getSetter: _getSetter,
            aliases: {},
            register: 0,
          };
        if ((_wake(), t !== n)) {
          if (j[e]) return;
          _setDefaults$1(n, _setDefaults$1(_copyExcluding(t, i), s)),
            _merge(n.prototype, _merge(i, _copyExcluding(t, s))),
            (j[(n.prop = e)] = n),
            t.targetTest && (G.push(n), (H[e] = 1)),
            (e =
              ('css' === e ? 'CSS' : e.charAt(0).toUpperCase() + e.substr(1)) +
              'Plugin');
        }
        _addGlobal(e, n), t.register && t.register(Dt, n, Tt);
      } else nt.push(t);
  },
  it = 255,
  st = {
    aqua: [0, it, it],
    lime: [0, it, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, it],
    navy: [0, 0, 128],
    white: [it, it, it],
    olive: [128, 128, 0],
    yellow: [it, it, 0],
    orange: [it, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [it, 0, 0],
    pink: [it, 192, 203],
    cyan: [0, it, it],
    transparent: [it, it, it, 0],
  },
  _hue = function (t, e, r) {
    return (
      ((6 * (t += t < 0 ? 1 : t > 1 ? -1 : 0) < 1
        ? e + (r - e) * t * 6
        : t < 0.5
        ? r
        : 3 * t < 2
        ? e + (r - e) * (2 / 3 - t) * 6
        : e) *
        it +
        0.5) |
      0
    );
  },
  splitColor = function (t, e, r) {
    var n,
      i,
      s,
      o,
      a,
      u,
      l,
      c,
      h,
      p,
      d = t
        ? _isNumber$1(t)
          ? [t >> 16, (t >> 8) & it, t & it]
          : 0
        : st.black;
    if (!d) {
      if ((',' === t.substr(-1) && (t = t.substr(0, t.length - 1)), st[t]))
        d = st[t];
      else if ('#' === t.charAt(0)) {
        if (
          (t.length < 6 &&
            ((n = t.charAt(1)),
            (i = t.charAt(2)),
            (s = t.charAt(3)),
            (t =
              '#' +
              n +
              n +
              i +
              i +
              s +
              s +
              (5 === t.length ? t.charAt(4) + t.charAt(4) : ''))),
          9 === t.length)
        )
          return [
            (d = parseInt(t.substr(1, 6), 16)) >> 16,
            (d >> 8) & it,
            d & it,
            parseInt(t.substr(7), 16) / 255,
          ];
        d = [(t = parseInt(t.substr(1), 16)) >> 16, (t >> 8) & it, t & it];
      } else if ('hsl' === t.substr(0, 3))
        if (((d = p = t.match(A)), e)) {
          if (~t.indexOf('='))
            return (d = t.match(D)), r && d.length < 4 && (d[3] = 1), d;
        } else
          (o = (+d[0] % 360) / 360),
            (a = +d[1] / 100),
            (n =
              2 * (u = +d[2] / 100) -
              (i = u <= 0.5 ? u * (a + 1) : u + a - u * a)),
            d.length > 3 && (d[3] *= 1),
            (d[0] = _hue(o + 1 / 3, n, i)),
            (d[1] = _hue(o, n, i)),
            (d[2] = _hue(o - 1 / 3, n, i));
      else d = t.match(A) || st.transparent;
      d = d.map(Number);
    }
    return (
      e &&
        !p &&
        ((n = d[0] / it),
        (i = d[1] / it),
        (s = d[2] / it),
        (u = ((l = Math.max(n, i, s)) + (c = Math.min(n, i, s))) / 2),
        l === c
          ? (o = a = 0)
          : ((h = l - c),
            (a = u > 0.5 ? h / (2 - l - c) : h / (l + c)),
            (o =
              l === n
                ? (i - s) / h + (i < s ? 6 : 0)
                : l === i
                ? (s - n) / h + 2
                : (n - i) / h + 4),
            (o *= 60)),
        (d[0] = ~~(o + 0.5)),
        (d[1] = ~~(100 * a + 0.5)),
        (d[2] = ~~(100 * u + 0.5))),
      r && d.length < 4 && (d[3] = 1),
      d
    );
  },
  _colorOrderData = function (t) {
    var e = [],
      r = [],
      n = -1;
    return (
      t.split(ot).forEach(function (t) {
        var i = t.match(R) || [];
        e.push.apply(e, i), r.push((n += i.length + 1));
      }),
      (e.c = r),
      e
    );
  },
  _formatColors = function (t, e, r) {
    var n,
      i,
      s,
      o,
      a = '',
      u = (t + a).match(ot),
      l = e ? 'hsla(' : 'rgba(',
      c = 0;
    if (!u) return t;
    if (
      ((u = u.map(function (t) {
        return (
          (t = splitColor(t, e, 1)) &&
          l +
            (e ? t[0] + ',' + t[1] + '%,' + t[2] + '%,' + t[3] : t.join(',')) +
            ')'
        );
      })),
      r && ((s = _colorOrderData(t)), (n = r.c).join(a) !== s.c.join(a)))
    )
      for (o = (i = t.replace(ot, '1').split(R)).length - 1; c < o; c++)
        a +=
          i[c] +
          (~n.indexOf(c)
            ? u.shift() || l + '0,0,0,0)'
            : (s.length ? s : u.length ? u : r).shift());
    if (!i) for (o = (i = t.split(ot)).length - 1; c < o; c++) a += i[c] + u[c];
    return a + i[o];
  },
  ot = (function () {
    var t,
      e =
        '(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b';
    for (t in st) e += '|' + t + '\\b';
    return new RegExp(e + ')', 'gi');
  })(),
  at = /hsl[a]?\(/,
  _colorStringFilter = function (t) {
    var e,
      r = t.join(' ');
    if (((ot.lastIndex = 0), ot.test(r)))
      return (
        (e = at.test(r)),
        (t[1] = _formatColors(t[1], e)),
        (t[0] = _formatColors(t[0], e, _colorOrderData(t[1]))),
        !0
      );
  },
  ut = (function () {
    var t,
      e,
      r,
      n,
      i,
      l,
      c = Date.now,
      p = 500,
      d = 33,
      g = c(),
      m = g,
      _ = 1e3 / 240,
      v = _,
      y = [],
      b = function _tick(r) {
        var s,
          o,
          a,
          u,
          h = c() - m,
          b = !0 === r;
        if (
          ((h > p || h < 0) && (g += h - d),
          ((s = (a = (m += h) - g) - v) > 0 || b) &&
            ((u = ++n.frame),
            (i = a - 1e3 * n.time),
            (n.time = a /= 1e3),
            (v += s + (s >= _ ? 4 : _ - s)),
            (o = 1)),
          b || (t = e(_tick)),
          o)
        )
          for (l = 0; l < y.length; l++) y[l](a, i, u, r);
      };
    return (n = {
      time: 0,
      frame: 0,
      tick: function () {
        b(!0);
      },
      deltaRatio: function (t) {
        return i / (1e3 / (t || 60));
      },
      wake: function () {
        u &&
          (!o &&
            _windowExists$2() &&
            ((s = o = window),
            (a = s.document || {}),
            (B.gsap = Dt),
            (s.gsapVersions || (s.gsapVersions = [])).push(Dt.version),
            _install(q || s.GreenSockGlobals || (!s.gsap && s) || {}),
            nt.forEach(_createPlugin)),
          (r =
            'undefined' != typeof requestAnimationFrame &&
            requestAnimationFrame),
          t && n.sleep(),
          (e =
            r ||
            function (t) {
              return setTimeout(t, (v - 1e3 * n.time + 1) | 0);
            }),
          (h = 1),
          b(2));
      },
      sleep: function () {
        (r ? cancelAnimationFrame : clearTimeout)(t), (h = 0), (e = _emptyFunc);
      },
      lagSmoothing: function (t, e) {
        (p = t || 1 / 0), (d = Math.min(e || 33, p));
      },
      fps: function (t) {
        (_ = 1e3 / (t || 240)), (v = 1e3 * n.time + _);
      },
      add: function (t, e, r) {
        var i = e
          ? function (e, r, s, o) {
              t(e, r, s, o), n.remove(i);
            }
          : t;
        return n.remove(t), y[r ? 'unshift' : 'push'](i), _wake(), i;
      },
      remove: function (t, e) {
        ~(e = y.indexOf(t)) && y.splice(e, 1) && l >= e && l--;
      },
      _listeners: y,
    });
  })(),
  _wake = function () {
    return !h && ut.wake();
  },
  lt = {},
  ct = /^[\d.\-M][\d.\-,\s]/,
  ft = /["']/g,
  _parseObjectInString = function (t) {
    for (
      var e,
        r,
        n,
        i = {},
        s = t.substr(1, t.length - 3).split(':'),
        o = s[0],
        a = 1,
        u = s.length;
      a < u;
      a++
    )
      (r = s[a]),
        (e = a !== u - 1 ? r.lastIndexOf(',') : r.length),
        (n = r.substr(0, e)),
        (i[o] = isNaN(n) ? n.replace(ft, '').trim() : +n),
        (o = r.substr(e + 1).trim());
    return i;
  },
  _invertEase = function (t) {
    return function (e) {
      return 1 - t(1 - e);
    };
  },
  ht = function _propagateYoyoEase(t, e) {
    for (var r, n = t._first; n; )
      n instanceof mt
        ? _propagateYoyoEase(n, e)
        : !n.vars.yoyoEase ||
          (n._yoyo && n._repeat) ||
          n._yoyo === e ||
          (n.timeline
            ? _propagateYoyoEase(n.timeline, e)
            : ((r = n._ease),
              (n._ease = n._yEase),
              (n._yEase = r),
              (n._yoyo = e))),
        (n = n._next);
  },
  _parseEase = function (t, e) {
    return (
      (t &&
        (_isFunction$1(t)
          ? t
          : lt[t] ||
            (function (t) {
              var e,
                r,
                n,
                i,
                s = (t + '').split('('),
                o = lt[s[0]];
              return o && s.length > 1 && o.config
                ? o.config.apply(
                    null,
                    ~t.indexOf('{')
                      ? [_parseObjectInString(s[1])]
                      : ((e = t),
                        (r = e.indexOf('(') + 1),
                        (n = e.indexOf(')')),
                        (i = e.indexOf('(', r)),
                        e.substring(r, ~i && i < n ? e.indexOf(')', n + 1) : n))
                          .split(',')
                          .map(_numericIfPossible)
                  )
                : lt._CE && ct.test(t)
                ? lt._CE('', t)
                : o;
            })(t))) ||
      e
    );
  },
  _insertEase = function (t, e, r, n) {
    void 0 === r &&
      (r = function (t) {
        return 1 - e(1 - t);
      }),
      void 0 === n &&
        (n = function (t) {
          return t < 0.5 ? e(2 * t) / 2 : 1 - e(2 * (1 - t)) / 2;
        });
    var i,
      s = { easeIn: e, easeOut: r, easeInOut: n };
    return (
      _forEachName(t, function (t) {
        for (var e in ((lt[t] = B[t] = s), (lt[(i = t.toLowerCase())] = r), s))
          lt[
            i + ('easeIn' === e ? '.in' : 'easeOut' === e ? '.out' : '.inOut')
          ] = lt[t + '.' + e] = s[e];
      }),
      s
    );
  },
  _easeInOutFromOut = function (t) {
    return function (e) {
      return e < 0.5 ? (1 - t(1 - 2 * e)) / 2 : 0.5 + t(2 * (e - 0.5)) / 2;
    };
  },
  pt = function _configElastic(t, e, r) {
    var n = e >= 1 ? e : 1,
      i = (r || (t ? 0.3 : 0.45)) / (e < 1 ? e : 1),
      s = (i / T) * (Math.asin(1 / n) || 0),
      easeOut = function (t) {
        return 1 === t ? 1 : n * Math.pow(2, -10 * t) * E((t - s) * i) + 1;
      },
      o =
        'out' === t
          ? easeOut
          : 'in' === t
          ? function (t) {
              return 1 - easeOut(1 - t);
            }
          : _easeInOutFromOut(easeOut);
    return (
      (i = T / i),
      (o.config = function (e, r) {
        return _configElastic(t, e, r);
      }),
      o
    );
  },
  dt = function _configBack(t, e) {
    void 0 === e && (e = 1.70158);
    var easeOut = function (t) {
        return t ? --t * t * ((e + 1) * t + e) + 1 : 0;
      },
      r =
        'out' === t
          ? easeOut
          : 'in' === t
          ? function (t) {
              return 1 - easeOut(1 - t);
            }
          : _easeInOutFromOut(easeOut);
    return (
      (r.config = function (e) {
        return _configBack(t, e);
      }),
      r
    );
  };
_forEachName('Linear,Quad,Cubic,Quart,Quint,Strong', function (t, e) {
  var r = e < 5 ? e + 1 : e;
  _insertEase(
    t + ',Power' + (r - 1),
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
        ? Math.pow(2 * t, r) / 2
        : 1 - Math.pow(2 * (1 - t), r) / 2;
    }
  );
}),
  (lt.Linear.easeNone = lt.none = lt.Linear.easeIn),
  _insertEase('Elastic', pt('in'), pt('out'), pt()),
  (p = 7.5625),
  (m = 2 * (g = 1 / (d = 2.75))),
  (_ = 2.5 * g),
  (v = function (t) {
    return t < g
      ? p * t * t
      : t < m
      ? p * Math.pow(t - 1.5 / d, 2) + 0.75
      : t < _
      ? p * (t -= 2.25 / d) * t + 0.9375
      : p * Math.pow(t - 2.625 / d, 2) + 0.984375;
  }),
  _insertEase(
    'Bounce',
    function (t) {
      return 1 - v(1 - t);
    },
    v
  ),
  _insertEase('Expo', function (t) {
    return t ? Math.pow(2, 10 * (t - 1)) : 0;
  }),
  _insertEase('Circ', function (t) {
    return -(S(1 - t * t) - 1);
  }),
  _insertEase('Sine', function (t) {
    return 1 === t ? 1 : 1 - P(t * k);
  }),
  _insertEase('Back', dt('in'), dt('out'), dt()),
  (lt.SteppedEase =
    lt.steps =
    B.SteppedEase =
      {
        config: function (t, e) {
          void 0 === t && (t = 1);
          var r = 1 / t,
            n = t + (e ? 0 : 1),
            i = e ? 1 : 0;
          return function (t) {
            return (((n * _clamp$1(0, 0.99999999, t)) | 0) + i) * r;
          };
        },
      }),
  (b.ease = lt['quad.out']),
  _forEachName(
    'onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt',
    function (t) {
      return (Q += t + ',' + t + 'Params,');
    }
  );
var GSCache = function (t, e) {
    (this.id = M++),
      (t._gsap = this),
      (this.target = t),
      (this.harness = e),
      (this.get = e ? e.get : _getProperty),
      (this.set = e ? e.getSetter : _getSetter);
  },
  gt = (function () {
    function Animation(t) {
      (this.vars = t),
        (this._delay = +t.delay || 0),
        (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) &&
          ((this._rDelay = t.repeatDelay || 0),
          (this._yoyo = !!t.yoyo || !!t.yoyoEase)),
        (this._ts = 1),
        _setDuration(this, +t.duration, 1, 1),
        (this.data = t.data),
        n && ((this._ctx = n), n.data.push(this)),
        h || ut.wake();
    }
    var t = Animation.prototype;
    return (
      (t.delay = function (t) {
        return t || 0 === t
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + t - this._delay),
            (this._delay = t),
            this)
          : this._delay;
      }),
      (t.duration = function (t) {
        return arguments.length
          ? this.totalDuration(
              this._repeat > 0 ? t + (t + this._rDelay) * this._repeat : t
            )
          : this.totalDuration() && this._dur;
      }),
      (t.totalDuration = function (t) {
        return arguments.length
          ? ((this._dirty = 0),
            _setDuration(
              this,
              this._repeat < 0
                ? t
                : (t - this._repeat * this._rDelay) / (this._repeat + 1)
            ))
          : this._tDur;
      }),
      (t.totalTime = function (t, e) {
        if ((_wake(), !arguments.length)) return this._tTime;
        var r = this._dp;
        if (r && r.smoothChildTiming && this._ts) {
          for (
            _alignPlayhead(this, t),
              !r._dp || r.parent || _postAddChecks(r, this);
            r && r.parent;

          )
            r.parent._time !==
              r._start +
                (r._ts >= 0
                  ? r._tTime / r._ts
                  : (r.totalDuration() - r._tTime) / -r._ts) &&
              r.totalTime(r._tTime, !0),
              (r = r.parent);
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && t < this._tDur) ||
              (this._ts < 0 && t > 0) ||
              (!this._tDur && !t)) &&
            _addToTimeline(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== t ||
            (!this._dur && !e) ||
            (this._initted && Math.abs(this._zTime) === w) ||
            (!t && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = t), _lazySafeRender(this, t, e)),
          this
        );
      }),
      (t.time = function (t, e) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), t + _elapsedCycleDuration(this)) %
                (this._dur + this._rDelay) || (t ? this._dur : 0),
              e
            )
          : this._time;
      }),
      (t.totalProgress = function (t, e) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * t, e)
          : this.totalDuration()
          ? Math.min(1, this._tTime / this._tDur)
          : this.rawTime() > 0
          ? 1
          : 0;
      }),
      (t.progress = function (t, e) {
        return arguments.length
          ? this.totalTime(
              this.duration() *
                (!this._yoyo || 1 & this.iteration() ? t : 1 - t) +
                _elapsedCycleDuration(this),
              e
            )
          : this.duration()
          ? Math.min(1, this._time / this._dur)
          : this.rawTime() > 0
          ? 1
          : 0;
      }),
      (t.iteration = function (t, e) {
        var r = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (t - 1) * r, e)
          : this._repeat
          ? _animationCycle(this._tTime, r) + 1
          : 1;
      }),
      (t.timeScale = function (t, e) {
        if (!arguments.length) return -1e-8 === this._rts ? 0 : this._rts;
        if (this._rts === t) return this;
        var r =
          this.parent && this._ts
            ? _parentToChildTotalTime(this.parent._time, this)
            : this._tTime;
        return (
          (this._rts = +t || 0),
          (this._ts = this._ps || -1e-8 === t ? 0 : this._rts),
          this.totalTime(
            _clamp$1(-Math.abs(this._delay), this._tDur, r),
            !1 !== e
          ),
          _setEnd(this),
          (function (t) {
            for (var e = t.parent; e && e.parent; )
              (e._dirty = 1), e.totalDuration(), (e = e.parent);
            return t;
          })(this)
        );
      }),
      (t.paused = function (t) {
        return arguments.length
          ? (this._ps !== t &&
              ((this._ps = t),
              t
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (_wake(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    1 === this.progress() &&
                      Math.abs(this._zTime) !== w &&
                      (this._tTime -= w)
                  ))),
            this)
          : this._ps;
      }),
      (t.startTime = function (t) {
        if (arguments.length) {
          this._start = t;
          var e = this.parent || this._dp;
          return (
            e &&
              (e._sort || !this.parent) &&
              _addToTimeline(e, this, t - this._delay),
            this
          );
        }
        return this._start;
      }),
      (t.endTime = function (t) {
        return (
          this._start +
          (_isNotFalse(t) ? this.totalDuration() : this.duration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (t.rawTime = function (t) {
        var e = this.parent || this._dp;
        return e
          ? t &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
            ? _parentToChildTotalTime(e.rawTime(t), this)
            : this._tTime
          : this._tTime;
      }),
      (t.revert = function (t) {
        void 0 === t && (t = X);
        var e = r;
        return (
          (r = t),
          (this._initted || this._startAt) &&
            (this.timeline && this.timeline.revert(t),
            this.totalTime(-0.01, t.suppressEvents)),
          'nested' !== this.data && !1 !== t.kill && this.kill(),
          (r = e),
          this
        );
      }),
      (t.globalTime = function (t) {
        for (var e = this, r = arguments.length ? t : e.rawTime(); e; )
          (r = e._start + r / (Math.abs(e._ts) || 1)), (e = e._dp);
        return !this.parent && this._sat ? this._sat.globalTime(t) : r;
      }),
      (t.repeat = function (t) {
        return arguments.length
          ? ((this._repeat = t === 1 / 0 ? -2 : t),
            _onUpdateTotalDuration(this))
          : -2 === this._repeat
          ? 1 / 0
          : this._repeat;
      }),
      (t.repeatDelay = function (t) {
        if (arguments.length) {
          var e = this._time;
          return (
            (this._rDelay = t),
            _onUpdateTotalDuration(this),
            e ? this.time(e) : this
          );
        }
        return this._rDelay;
      }),
      (t.yoyo = function (t) {
        return arguments.length ? ((this._yoyo = t), this) : this._yoyo;
      }),
      (t.seek = function (t, e) {
        return this.totalTime(et(this, t), _isNotFalse(e));
      }),
      (t.restart = function (t, e) {
        return this.play().totalTime(t ? -this._delay : 0, _isNotFalse(e));
      }),
      (t.play = function (t, e) {
        return null != t && this.seek(t, e), this.reversed(!1).paused(!1);
      }),
      (t.reverse = function (t, e) {
        return (
          null != t && this.seek(t || this.totalDuration(), e),
          this.reversed(!0).paused(!1)
        );
      }),
      (t.pause = function (t, e) {
        return null != t && this.seek(t, e), this.paused(!0);
      }),
      (t.resume = function () {
        return this.paused(!1);
      }),
      (t.reversed = function (t) {
        return arguments.length
          ? (!!t !== this.reversed() &&
              this.timeScale(-this._rts || (t ? -1e-8 : 0)),
            this)
          : this._rts < 0;
      }),
      (t.invalidate = function () {
        return (this._initted = this._act = 0), (this._zTime = -1e-8), this;
      }),
      (t.isActive = function () {
        var t,
          e = this.parent || this._dp,
          r = this._start;
        return !(
          e &&
          !(
            this._ts &&
            this._initted &&
            e.isActive() &&
            (t = e.rawTime(!0)) >= r &&
            t < this.endTime(!0) - w
          )
        );
      }),
      (t.eventCallback = function (t, e, r) {
        var n = this.vars;
        return arguments.length > 1
          ? (e
              ? ((n[t] = e),
                r && (n[t + 'Params'] = r),
                'onUpdate' === t && (this._onUpdate = e))
              : delete n[t],
            this)
          : n[t];
      }),
      (t.then = function (t) {
        var e = this;
        return new Promise(function (r) {
          var n = _isFunction$1(t) ? t : _passThrough$1,
            _resolve = function () {
              var t = e.then;
              (e.then = null),
                _isFunction$1(n) &&
                  (n = n(e)) &&
                  (n.then || n === e) &&
                  (e.then = t),
                r(n),
                (e.then = t);
            };
          (e._initted && 1 === e.totalProgress() && e._ts >= 0) ||
          (!e._tTime && e._ts < 0)
            ? _resolve()
            : (e._prom = _resolve);
        });
      }),
      (t.kill = function () {
        _interrupt(this);
      }),
      Animation
    );
  })();
_setDefaults$1(gt.prototype, {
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
  _zTime: -1e-8,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var mt = (function (t) {
  function Timeline(e, r) {
    var n;
    return (
      void 0 === e && (e = {}),
      ((n = t.call(this, e) || this).labels = {}),
      (n.smoothChildTiming = !!e.smoothChildTiming),
      (n.autoRemoveChildren = !!e.autoRemoveChildren),
      (n._sort = _isNotFalse(e.sortChildren)),
      i && _addToTimeline(e.parent || i, _assertThisInitialized(n), r),
      e.reversed && n.reverse(),
      e.paused && n.paused(!0),
      e.scrollTrigger &&
        _scrollTrigger(_assertThisInitialized(n), e.scrollTrigger),
      n
    );
  }
  _inheritsLoose(Timeline, t);
  var e = Timeline.prototype;
  return (
    (e.to = function (t, e, r) {
      return _createTweenType(0, arguments, this), this;
    }),
    (e.from = function (t, e, r) {
      return _createTweenType(1, arguments, this), this;
    }),
    (e.fromTo = function (t, e, r, n) {
      return _createTweenType(2, arguments, this), this;
    }),
    (e.set = function (t, e, r) {
      return (
        (e.duration = 0),
        (e.parent = this),
        _inheritDefaults(e).repeatDelay || (e.repeat = 0),
        (e.immediateRender = !!e.immediateRender),
        new wt(t, e, et(this, r), 1),
        this
      );
    }),
    (e.call = function (t, e, r) {
      return _addToTimeline(this, wt.delayedCall(0, t, e), r);
    }),
    (e.staggerTo = function (t, e, r, n, i, s, o) {
      return (
        (r.duration = e),
        (r.stagger = r.stagger || n),
        (r.onComplete = s),
        (r.onCompleteParams = o),
        (r.parent = this),
        new wt(t, r, et(this, i)),
        this
      );
    }),
    (e.staggerFrom = function (t, e, r, n, i, s, o) {
      return (
        (r.runBackwards = 1),
        (_inheritDefaults(r).immediateRender = _isNotFalse(r.immediateRender)),
        this.staggerTo(t, e, r, n, i, s, o)
      );
    }),
    (e.staggerFromTo = function (t, e, r, n, i, s, o, a) {
      return (
        (n.startAt = r),
        (_inheritDefaults(n).immediateRender = _isNotFalse(n.immediateRender)),
        this.staggerTo(t, e, n, i, s, o, a)
      );
    }),
    (e.render = function (t, e, n) {
      var s,
        o,
        a,
        u,
        l,
        c,
        h,
        p,
        d,
        g,
        m,
        _,
        v = this._time,
        y = this._dirty ? this.totalDuration() : this._tDur,
        b = this._dur,
        x = t <= 0 ? 0 : _roundPrecise(t),
        T = this._zTime < 0 != t < 0 && (this._initted || !b);
      if (
        (this !== i && x > y && t >= 0 && (x = y), x !== this._tTime || n || T)
      ) {
        if (
          (v !== this._time &&
            b &&
            ((x += this._time - v), (t += this._time - v)),
          (s = x),
          (d = this._start),
          (c = !(p = this._ts)),
          T && (b || (v = this._zTime), (t || !e) && (this._zTime = t)),
          this._repeat)
        ) {
          if (
            ((m = this._yoyo),
            (l = b + this._rDelay),
            this._repeat < -1 && t < 0)
          )
            return this.totalTime(100 * l + t, e, n);
          if (
            ((s = _roundPrecise(x % l)),
            x === y
              ? ((u = this._repeat), (s = b))
              : ((u = ~~(x / l)) && u === x / l && ((s = b), u--),
                s > b && (s = b)),
            (g = _animationCycle(this._tTime, l)),
            !v &&
              this._tTime &&
              g !== u &&
              this._tTime - g * l - this._dur <= 0 &&
              (g = u),
            m && 1 & u && ((s = b - s), (_ = 1)),
            u !== g && !this._lock)
          ) {
            var k = m && 1 & g,
              M = k === (m && 1 & u);
            if (
              (u < g && (k = !k),
              (v = k ? 0 : x % b ? b : x),
              (this._lock = 1),
              (this.render(
                v || (_ ? 0 : _roundPrecise(u * l)),
                e,
                !b
              )._lock = 0),
              (this._tTime = x),
              !e && this.parent && _callback$1(this, 'onRepeat'),
              this.vars.repeatRefresh && !_ && (this.invalidate()._lock = 1),
              (v && v !== this._time) ||
                c !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((b = this._dur),
              (y = this._tDur),
              M &&
                ((this._lock = 2),
                (v = k ? b : -1e-4),
                this.render(v, !0),
                this.vars.repeatRefresh && !_ && this.invalidate()),
              (this._lock = 0),
              !this._ts && !c)
            )
              return this;
            ht(this, _);
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((h = (function (t, e, r) {
              var n;
              if (r > e)
                for (n = t._first; n && n._start <= r; ) {
                  if ('isPause' === n.data && n._start > e) return n;
                  n = n._next;
                }
              else
                for (n = t._last; n && n._start >= r; ) {
                  if ('isPause' === n.data && n._start < e) return n;
                  n = n._prev;
                }
            })(this, _roundPrecise(v), _roundPrecise(s))),
            h && (x -= s - (s = h._start))),
          (this._tTime = x),
          (this._time = s),
          (this._act = !p),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = t),
            (v = 0)),
          !v &&
            s &&
            !e &&
            !u &&
            (_callback$1(this, 'onStart'), this._tTime !== x))
        )
          return this;
        if (s >= v && t >= 0)
          for (o = this._first; o; ) {
            if (
              ((a = o._next), (o._act || s >= o._start) && o._ts && h !== o)
            ) {
              if (o.parent !== this) return this.render(t, e, n);
              if (
                (o.render(
                  o._ts > 0
                    ? (s - o._start) * o._ts
                    : (o._dirty ? o.totalDuration() : o._tDur) +
                        (s - o._start) * o._ts,
                  e,
                  n
                ),
                s !== this._time || (!this._ts && !c))
              ) {
                (h = 0), a && (x += this._zTime = -1e-8);
                break;
              }
            }
            o = a;
          }
        else {
          o = this._last;
          for (var S = t < 0 ? t : s; o; ) {
            if (((a = o._prev), (o._act || S <= o._end) && o._ts && h !== o)) {
              if (o.parent !== this) return this.render(t, e, n);
              if (
                (o.render(
                  o._ts > 0
                    ? (S - o._start) * o._ts
                    : (o._dirty ? o.totalDuration() : o._tDur) +
                        (S - o._start) * o._ts,
                  e,
                  n || (r && (o._initted || o._startAt))
                ),
                s !== this._time || (!this._ts && !c))
              ) {
                (h = 0), a && (x += this._zTime = S ? -1e-8 : w);
                break;
              }
            }
            o = a;
          }
        }
        if (
          h &&
          !e &&
          (this.pause(),
          (h.render(s >= v ? 0 : -1e-8)._zTime = s >= v ? 1 : -1),
          this._ts)
        )
          return (this._start = d), _setEnd(this), this.render(t, e, n);
        this._onUpdate && !e && _callback$1(this, 'onUpdate', !0),
          ((x === y && this._tTime >= this.totalDuration()) || (!x && v)) &&
            ((d !== this._start && Math.abs(p) === Math.abs(this._ts)) ||
              this._lock ||
              ((t || !b) &&
                ((x === y && this._ts > 0) || (!x && this._ts < 0)) &&
                _removeFromParent(this, 1),
              e ||
                (t < 0 && !v) ||
                (!x && !v && y) ||
                (_callback$1(
                  this,
                  x === y && t >= 0 ? 'onComplete' : 'onReverseComplete',
                  !0
                ),
                this._prom &&
                  !(x < y && this.timeScale() > 0) &&
                  this._prom())));
      }
      return this;
    }),
    (e.add = function (t, e) {
      var r = this;
      if ((_isNumber$1(e) || (e = et(this, e, t)), !(t instanceof gt))) {
        if (C(t))
          return (
            t.forEach(function (t) {
              return r.add(t, e);
            }),
            this
          );
        if (_isString$1(t)) return this.addLabel(t, e);
        if (!_isFunction$1(t)) return this;
        t = wt.delayedCall(0, t);
      }
      return this !== t ? _addToTimeline(this, t, e) : this;
    }),
    (e.getChildren = function (t, e, r, n) {
      void 0 === t && (t = !0),
        void 0 === e && (e = !0),
        void 0 === r && (r = !0),
        void 0 === n && (n = -1e8);
      for (var i = [], s = this._first; s; )
        s._start >= n &&
          (s instanceof wt
            ? e && i.push(s)
            : (r && i.push(s), t && i.push.apply(i, s.getChildren(!0, e, r)))),
          (s = s._next);
      return i;
    }),
    (e.getById = function (t) {
      for (var e = this.getChildren(1, 1, 1), r = e.length; r--; )
        if (e[r].vars.id === t) return e[r];
    }),
    (e.remove = function (t) {
      return _isString$1(t)
        ? this.removeLabel(t)
        : _isFunction$1(t)
        ? this.killTweensOf(t)
        : (_removeLinkedListItem(this, t),
          t === this._recent && (this._recent = this._last),
          _uncache(this));
    }),
    (e.totalTime = function (e, r) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = _roundPrecise(
              ut.time -
                (this._ts > 0
                  ? e / this._ts
                  : (this.totalDuration() - e) / -this._ts)
            )),
          t.prototype.totalTime.call(this, e, r),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (e.addLabel = function (t, e) {
      return (this.labels[t] = et(this, e)), this;
    }),
    (e.removeLabel = function (t) {
      return delete this.labels[t], this;
    }),
    (e.addPause = function (t, e, r) {
      var n = wt.delayedCall(0, e || _emptyFunc, r);
      return (
        (n.data = 'isPause'),
        (this._hasPause = 1),
        _addToTimeline(this, n, et(this, t))
      );
    }),
    (e.removePause = function (t) {
      var e = this._first;
      for (t = et(this, t); e; )
        e._start === t && 'isPause' === e.data && _removeFromParent(e),
          (e = e._next);
    }),
    (e.killTweensOf = function (t, e, r) {
      for (var n = this.getTweensOf(t, r), i = n.length; i--; )
        _t !== n[i] && n[i].kill(t, e);
      return this;
    }),
    (e.getTweensOf = function (t, e) {
      for (
        var r, n = [], i = toArray(t), s = this._first, o = _isNumber$1(e);
        s;

      )
        s instanceof wt
          ? _arrayContainsAny(s._targets, i) &&
            (o
              ? (!_t || (s._initted && s._ts)) &&
                s.globalTime(0) <= e &&
                s.globalTime(s.totalDuration()) > e
              : !e || s.isActive()) &&
            n.push(s)
          : (r = s.getTweensOf(i, e)).length && n.push.apply(n, r),
          (s = s._next);
      return n;
    }),
    (e.tweenTo = function (t, e) {
      e = e || {};
      var r,
        n = this,
        i = et(n, t),
        s = e,
        o = s.startAt,
        a = s.onStart,
        u = s.onStartParams,
        l = s.immediateRender,
        c = wt.to(
          n,
          _setDefaults$1(
            {
              ease: e.ease || 'none',
              lazy: !1,
              immediateRender: !1,
              time: i,
              overwrite: 'auto',
              duration:
                e.duration ||
                Math.abs(
                  (i - (o && 'time' in o ? o.time : n._time)) / n.timeScale()
                ) ||
                w,
              onStart: function () {
                if ((n.pause(), !r)) {
                  var t =
                    e.duration ||
                    Math.abs(
                      (i - (o && 'time' in o ? o.time : n._time)) /
                        n.timeScale()
                    );
                  c._dur !== t &&
                    _setDuration(c, t, 0, 1).render(c._time, !0, !0),
                    (r = 1);
                }
                a && a.apply(c, u || []);
              },
            },
            e
          )
        );
      return l ? c.render(0) : c;
    }),
    (e.tweenFromTo = function (t, e, r) {
      return this.tweenTo(
        e,
        _setDefaults$1({ startAt: { time: et(this, t) } }, r)
      );
    }),
    (e.recent = function () {
      return this._recent;
    }),
    (e.nextLabel = function (t) {
      return (
        void 0 === t && (t = this._time),
        _getLabelInDirection(this, et(this, t))
      );
    }),
    (e.previousLabel = function (t) {
      return (
        void 0 === t && (t = this._time),
        _getLabelInDirection(this, et(this, t), 1)
      );
    }),
    (e.currentLabel = function (t) {
      return arguments.length
        ? this.seek(t, !0)
        : this.previousLabel(this._time + w);
    }),
    (e.shiftChildren = function (t, e, r) {
      void 0 === r && (r = 0);
      for (var n, i = this._first, s = this.labels; i; )
        i._start >= r && ((i._start += t), (i._end += t)), (i = i._next);
      if (e) for (n in s) s[n] >= r && (s[n] += t);
      return _uncache(this);
    }),
    (e.invalidate = function (e) {
      var r = this._first;
      for (this._lock = 0; r; ) r.invalidate(e), (r = r._next);
      return t.prototype.invalidate.call(this, e);
    }),
    (e.clear = function (t) {
      void 0 === t && (t = !0);
      for (var e, r = this._first; r; ) (e = r._next), this.remove(r), (r = e);
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        t && (this.labels = {}),
        _uncache(this)
      );
    }),
    (e.totalDuration = function (t) {
      var e,
        r,
        n,
        s = 0,
        o = this,
        a = o._last,
        u = x;
      if (arguments.length)
        return o.timeScale(
          (o._repeat < 0 ? o.duration() : o.totalDuration()) /
            (o.reversed() ? -t : t)
        );
      if (o._dirty) {
        for (n = o.parent; a; )
          (e = a._prev),
            a._dirty && a.totalDuration(),
            (r = a._start) > u && o._sort && a._ts && !o._lock
              ? ((o._lock = 1),
                (_addToTimeline(o, a, r - a._delay, 1)._lock = 0))
              : (u = r),
            r < 0 &&
              a._ts &&
              ((s -= r),
              ((!n && !o._dp) || (n && n.smoothChildTiming)) &&
                ((o._start += r / o._ts), (o._time -= r), (o._tTime -= r)),
              o.shiftChildren(-r, !1, -Infinity),
              (u = 0)),
            a._end > s && a._ts && (s = a._end),
            (a = e);
        _setDuration(o, o === i && o._time > s ? o._time : s, 1, 1),
          (o._dirty = 0);
      }
      return o._tDur;
    }),
    (Timeline.updateRoot = function (t) {
      if (
        (i._ts &&
          (_lazySafeRender(i, _parentToChildTotalTime(t, i)), (l = ut.frame)),
        ut.frame >= V)
      ) {
        V += y.autoSleep || 120;
        var e = i._first;
        if ((!e || !e._ts) && y.autoSleep && ut._listeners.length < 2) {
          for (; e && !e._ts; ) e = e._next;
          e || ut.sleep();
        }
      }
    }),
    Timeline
  );
})(gt);
_setDefaults$1(mt.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var _t,
  vt,
  _addComplexStringPropTween = function (t, e, r, n, i, s, o) {
    var a,
      u,
      l,
      c,
      h,
      p,
      d,
      g,
      m = new Tt(this._pt, t, e, 0, 1, _renderComplexString, null, i),
      _ = 0,
      v = 0;
    for (
      m.b = r,
        m.e = n,
        r += '',
        (d = ~(n += '').indexOf('random(')) && (n = _replaceRandom(n)),
        s && (s((g = [r, n]), t, e), (r = g[0]), (n = g[1])),
        u = r.match(z) || [];
      (a = z.exec(n));

    )
      (c = a[0]),
        (h = n.substring(_, a.index)),
        l ? (l = (l + 1) % 5) : 'rgba(' === h.substr(-5) && (l = 1),
        c !== u[v++] &&
          ((p = parseFloat(u[v - 1]) || 0),
          (m._pt = {
            _next: m._pt,
            p: h || 1 === v ? h : ',',
            s: p,
            c:
              '=' === c.charAt(1)
                ? _parseRelative(p, c) - p
                : parseFloat(c) - p,
            m: l && l < 4 ? Math.round : 0,
          }),
          (_ = z.lastIndex));
    return (
      (m.c = _ < n.length ? n.substring(_, n.length) : ''),
      (m.fp = o),
      (F.test(n) || d) && (m.e = 0),
      (this._pt = m),
      m
    );
  },
  _addPropTween = function (t, e, r, n, i, s, o, a, u, l) {
    _isFunction$1(n) && (n = n(i || 0, t, s));
    var c,
      h = t[e],
      p =
        'get' !== r
          ? r
          : _isFunction$1(h)
          ? u
            ? t[
                e.indexOf('set') || !_isFunction$1(t['get' + e.substr(3)])
                  ? e
                  : 'get' + e.substr(3)
              ](u)
            : t[e]()
          : h,
      d = _isFunction$1(h)
        ? u
          ? _setterFuncWithParam
          : _setterFunc
        : _setterPlain;
    if (
      (_isString$1(n) &&
        (~n.indexOf('random(') && (n = _replaceRandom(n)),
        '=' === n.charAt(1) &&
          ((c = _parseRelative(p, n) + (getUnit(p) || 0)) || 0 === c) &&
          (n = c)),
      !l || p !== n || vt)
    )
      return isNaN(p * n) || '' === n
        ? _addComplexStringPropTween.call(
            this,
            t,
            e,
            p,
            n,
            d,
            a || y.stringFilter,
            u
          )
        : ((c = new Tt(
            this._pt,
            t,
            e,
            +p || 0,
            n - (p || 0),
            'boolean' == typeof h ? _renderBoolean : _renderPlain,
            0,
            d
          )),
          u && (c.fp = u),
          o && c.modifier(o, this, t),
          (this._pt = c));
  },
  _checkPlugin = function (t, e, r, n, i, s) {
    var o, a, u, l;
    if (
      j[t] &&
      !1 !==
        (o = new j[t]()).init(
          i,
          o.rawVars
            ? e[t]
            : (function (t, e, r, n, i) {
                if (
                  (_isFunction$1(t) && (t = _parseFuncOrString(t, i, e, r, n)),
                  !_isObject$1(t) || (t.style && t.nodeType) || C(t) || O(t))
                )
                  return _isString$1(t) ? _parseFuncOrString(t, i, e, r, n) : t;
                var s,
                  o = {};
                for (s in t) o[s] = _parseFuncOrString(t[s], i, e, r, n);
                return o;
              })(e[t], n, i, s, r),
          r,
          n,
          s
        ) &&
      ((r._pt = a = new Tt(r._pt, i, t, 0, 1, o.render, o, 0, o.priority)),
      r !== c)
    )
      for (u = r._ptLookup[r._targets.indexOf(i)], l = o._props.length; l--; )
        u[o._props[l]] = a;
    return o;
  },
  yt = function _initTween(t, n, s) {
    var o,
      a,
      u,
      l,
      c,
      h,
      p,
      d,
      g,
      m,
      _,
      v,
      y,
      T = t.vars,
      k = T.ease,
      M = T.startAt,
      S = T.immediateRender,
      P = T.lazy,
      E = T.onUpdate,
      O = T.runBackwards,
      C = T.yoyoEase,
      A = T.keyframes,
      D = T.autoRevert,
      R = t._dur,
      z = t._startAt,
      F = t._targets,
      L = t.parent,
      I = L && 'nested' === L.data ? L.vars.targets : F,
      B = 'auto' === t._overwrite && !e,
      q = t.timeline;
    if (
      (q && (!A || !k) && (k = 'none'),
      (t._ease = _parseEase(k, b.ease)),
      (t._yEase = C ? _invertEase(_parseEase(!0 === C ? k : C, b.ease)) : 0),
      C &&
        t._yoyo &&
        !t._repeat &&
        ((C = t._yEase), (t._yEase = t._ease), (t._ease = C)),
      (t._from = !q && !!T.runBackwards),
      !q || (A && !T.stagger))
    ) {
      if (
        ((v = (d = F[0] ? _getCache(F[0]).harness : 0) && T[d.prop]),
        (o = _copyExcluding(T, H)),
        z &&
          (z._zTime < 0 && z.progress(1),
          n < 0 && O && S && !D ? z.render(-1, !0) : z.revert(O && R ? Y : N),
          (z._lazy = 0)),
        M)
      ) {
        if (
          (_removeFromParent(
            (t._startAt = wt.set(
              F,
              _setDefaults$1(
                {
                  data: 'isStart',
                  overwrite: !1,
                  parent: L,
                  immediateRender: !0,
                  lazy: !z && _isNotFalse(P),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    E &&
                    function () {
                      return _callback$1(t, 'onUpdate');
                    },
                  stagger: 0,
                },
                M
              )
            ))
          ),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          n < 0 && (r || (!S && !D)) && t._startAt.revert(Y),
          S && R && n <= 0 && s <= 0)
        )
          return void (n && (t._zTime = n));
      } else if (O && R && !z)
        if (
          (n && (S = !1),
          (u = _setDefaults$1(
            {
              overwrite: !1,
              data: 'isFromStart',
              lazy: S && !z && _isNotFalse(P),
              immediateRender: S,
              stagger: 0,
              parent: L,
            },
            o
          )),
          v && (u[d.prop] = v),
          _removeFromParent((t._startAt = wt.set(F, u))),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          n < 0 && (r ? t._startAt.revert(Y) : t._startAt.render(-1, !0)),
          (t._zTime = n),
          S)
        ) {
          if (!n) return;
        } else _initTween(t._startAt, w, w);
      for (
        t._pt = t._ptCache = 0, P = (R && _isNotFalse(P)) || (P && !R), a = 0;
        a < F.length;
        a++
      ) {
        if (
          ((p = (c = F[a])._gsap || _harness(F)[a]._gsap),
          (t._ptLookup[a] = m = {}),
          $[p.id] && U.length && _lazyRender(),
          (_ = I === F ? a : I.indexOf(c)),
          d &&
            !1 !== (g = new d()).init(c, v || o, t, _, I) &&
            ((t._pt = l =
              new Tt(t._pt, c, g.name, 0, 1, g.render, g, 0, g.priority)),
            g._props.forEach(function (t) {
              m[t] = l;
            }),
            g.priority && (h = 1)),
          !d || v)
        )
          for (u in o)
            j[u] && (g = _checkPlugin(u, o, t, _, c, I))
              ? g.priority && (h = 1)
              : (m[u] = l =
                  _addPropTween.call(
                    t,
                    c,
                    u,
                    'get',
                    o[u],
                    _,
                    I,
                    0,
                    T.stringFilter
                  ));
        t._op && t._op[a] && t.kill(c, t._op[a]),
          B &&
            t._pt &&
            ((_t = t),
            i.killTweensOf(c, m, t.globalTime(n)),
            (y = !t.parent),
            (_t = 0)),
          t._pt && P && ($[p.id] = 1);
      }
      h && _sortPropTweensByPriority(t), t._onInit && t._onInit(t);
    }
    (t._onUpdate = E),
      (t._initted = (!t._op || t._pt) && !y),
      A && n <= 0 && q.render(x, !0, !0);
  },
  _parseKeyframe = function (t, e, r, n) {
    var i,
      s,
      o = e.ease || n || 'power1.inOut';
    if (C(e))
      (s = r[t] || (r[t] = [])),
        e.forEach(function (t, r) {
          return s.push({ t: (r / (e.length - 1)) * 100, v: t, e: o });
        });
    else
      for (i in e)
        (s = r[i] || (r[i] = [])),
          'ease' === i || s.push({ t: parseFloat(t), v: e[i], e: o });
  },
  _parseFuncOrString = function (t, e, r, n, i) {
    return _isFunction$1(t)
      ? t.call(e, r, n, i)
      : _isString$1(t) && ~t.indexOf('random(')
      ? _replaceRandom(t)
      : t;
  },
  bt = Q + 'repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert',
  xt = {};
_forEachName(
  bt + ',id,stagger,delay,duration,paused,scrollTrigger',
  function (t) {
    return (xt[t] = 1);
  }
);
var wt = (function (t) {
  function Tween(r, n, s, o) {
    var a;
    'number' == typeof n && ((s.duration = n), (n = s), (s = null));
    var u,
      l,
      c,
      h,
      p,
      d,
      g,
      m,
      _ = (a = t.call(this, o ? n : _inheritDefaults(n)) || this).vars,
      v = _.duration,
      b = _.delay,
      x = _.immediateRender,
      w = _.stagger,
      T = _.overwrite,
      k = _.keyframes,
      M = _.defaults,
      S = _.scrollTrigger,
      P = _.yoyoEase,
      E = n.parent || i,
      A = (C(r) || O(r) ? _isNumber$1(r[0]) : 'length' in n) ? [r] : toArray(r);
    if (
      ((a._targets = A.length
        ? _harness(A)
        : _warn(0, !y.nullTargetWarn) || []),
      (a._ptLookup = []),
      (a._overwrite = T),
      k || w || _isFuncOrString(v) || _isFuncOrString(b))
    ) {
      if (
        ((n = a.vars),
        (u = a.timeline =
          new mt({
            data: 'nested',
            defaults: M || {},
            targets: E && 'nested' === E.data ? E.vars.targets : A,
          })).kill(),
        (u.parent = u._dp = _assertThisInitialized(a)),
        (u._start = 0),
        w || _isFuncOrString(v) || _isFuncOrString(b))
      ) {
        if (((h = A.length), (g = w && distribute(w)), _isObject$1(w)))
          for (p in w) ~bt.indexOf(p) && (m || (m = {}), (m[p] = w[p]));
        for (l = 0; l < h; l++)
          ((c = _copyExcluding(n, xt)).stagger = 0),
            P && (c.yoyoEase = P),
            m && _merge(c, m),
            (d = A[l]),
            (c.duration = +_parseFuncOrString(
              v,
              _assertThisInitialized(a),
              l,
              d,
              A
            )),
            (c.delay =
              (+_parseFuncOrString(b, _assertThisInitialized(a), l, d, A) ||
                0) - a._delay),
            !w &&
              1 === h &&
              c.delay &&
              ((a._delay = b = c.delay), (a._start += b), (c.delay = 0)),
            u.to(d, c, g ? g(l, d, A) : 0),
            (u._ease = lt.none);
        u.duration() ? (v = b = 0) : (a.timeline = 0);
      } else if (k) {
        _inheritDefaults(_setDefaults$1(u.vars.defaults, { ease: 'none' })),
          (u._ease = _parseEase(k.ease || n.ease || 'none'));
        var D,
          R,
          z,
          F = 0;
        if (C(k))
          k.forEach(function (t) {
            return u.to(A, t, '>');
          }),
            u.duration();
        else {
          for (p in ((c = {}), k))
            'ease' === p ||
              'easeEach' === p ||
              _parseKeyframe(p, k[p], c, k.easeEach);
          for (p in c)
            for (
              D = c[p].sort(function (t, e) {
                return t.t - e.t;
              }),
                F = 0,
                l = 0;
              l < D.length;
              l++
            )
              ((z = {
                ease: (R = D[l]).e,
                duration: ((R.t - (l ? D[l - 1].t : 0)) / 100) * v,
              })[p] = R.v),
                u.to(A, z, F),
                (F += z.duration);
          u.duration() < v && u.to({}, { duration: v - u.duration() });
        }
      }
      v || a.duration((v = u.duration()));
    } else a.timeline = 0;
    return (
      !0 !== T ||
        e ||
        ((_t = _assertThisInitialized(a)), i.killTweensOf(A), (_t = 0)),
      _addToTimeline(E, _assertThisInitialized(a), s),
      n.reversed && a.reverse(),
      n.paused && a.paused(!0),
      (x ||
        (!v &&
          !k &&
          a._start === _roundPrecise(E._time) &&
          _isNotFalse(x) &&
          K(_assertThisInitialized(a)) &&
          'nested' !== E.data)) &&
        ((a._tTime = -1e-8), a.render(Math.max(0, -b) || 0)),
      S && _scrollTrigger(_assertThisInitialized(a), S),
      a
    );
  }
  _inheritsLoose(Tween, t);
  var n = Tween.prototype;
  return (
    (n.render = function (t, e, n) {
      var i,
        s,
        o,
        a,
        u,
        l,
        c,
        h,
        p,
        d = this._time,
        g = this._tDur,
        m = this._dur,
        _ = t < 0,
        v = t > g - w && !_ ? g : t < w ? 0 : t;
      if (m) {
        if (
          v !== this._tTime ||
          !t ||
          n ||
          (!this._initted && this._tTime) ||
          (this._startAt && this._zTime < 0 !== _)
        ) {
          if (((i = v), (h = this.timeline), this._repeat)) {
            if (((a = m + this._rDelay), this._repeat < -1 && _))
              return this.totalTime(100 * a + t, e, n);
            if (
              ((i = _roundPrecise(v % a)),
              v === g
                ? ((o = this._repeat), (i = m))
                : ((o = ~~(v / a)) &&
                    o === _roundPrecise(v / a) &&
                    ((i = m), o--),
                  i > m && (i = m)),
              (l = this._yoyo && 1 & o) && ((p = this._yEase), (i = m - i)),
              (u = _animationCycle(this._tTime, a)),
              i === d && !n && this._initted && o === u)
            )
              return (this._tTime = v), this;
            o !== u &&
              (h && this._yEase && ht(h, l),
              this.vars.repeatRefresh &&
                !l &&
                !this._lock &&
                this._time !== a &&
                this._initted &&
                ((this._lock = n = 1),
                (this.render(
                  _roundPrecise(a * o),
                  !0
                ).invalidate()._lock = 0)));
          }
          if (!this._initted) {
            if (_attemptInitTween(this, _ ? t : i, n, e, v))
              return (this._tTime = 0), this;
            if (
              !(d === this._time || (n && this.vars.repeatRefresh && o !== u))
            )
              return this;
            if (m !== this._dur) return this.render(t, e, n);
          }
          if (
            ((this._tTime = v),
            (this._time = i),
            !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
            (this.ratio = c = (p || this._ease)(i / m)),
            this._from && (this.ratio = c = 1 - c),
            i &&
              !d &&
              !e &&
              !o &&
              (_callback$1(this, 'onStart'), this._tTime !== v))
          )
            return this;
          for (s = this._pt; s; ) s.r(c, s.d), (s = s._next);
          (h && h.render(t < 0 ? t : h._dur * h._ease(i / this._dur), e, n)) ||
            (this._startAt && (this._zTime = t)),
            this._onUpdate &&
              !e &&
              (_ && _rewindStartAt(this, t, 0, n),
              _callback$1(this, 'onUpdate')),
            this._repeat &&
              o !== u &&
              this.vars.onRepeat &&
              !e &&
              this.parent &&
              _callback$1(this, 'onRepeat'),
            (v !== this._tDur && v) ||
              this._tTime !== v ||
              (_ && !this._onUpdate && _rewindStartAt(this, t, 0, !0),
              (t || !m) &&
                ((v === this._tDur && this._ts > 0) || (!v && this._ts < 0)) &&
                _removeFromParent(this, 1),
              e ||
                (_ && !d) ||
                !(v || d || l) ||
                (_callback$1(
                  this,
                  v === g ? 'onComplete' : 'onReverseComplete',
                  !0
                ),
                this._prom &&
                  !(v < g && this.timeScale() > 0) &&
                  this._prom()));
        }
      } else
        !(function (t, e, n, i) {
          var s,
            o,
            a,
            u = t.ratio,
            l =
              e < 0 ||
              (!e &&
                ((!t._start &&
                  J(t) &&
                  (t._initted || !_isFromOrFromStart(t))) ||
                  ((t._ts < 0 || t._dp._ts < 0) && !_isFromOrFromStart(t))))
                ? 0
                : 1,
            c = t._rDelay,
            h = 0;
          if (
            (c &&
              t._repeat &&
              ((h = _clamp$1(0, t._tDur, e)),
              (o = _animationCycle(h, c)),
              t._yoyo && 1 & o && (l = 1 - l),
              o !== _animationCycle(t._tTime, c) &&
                ((u = 1 - l),
                t.vars.repeatRefresh && t._initted && t.invalidate())),
            l !== u || r || i || t._zTime === w || (!e && t._zTime))
          ) {
            if (!t._initted && _attemptInitTween(t, e, i, n, h)) return;
            for (
              a = t._zTime,
                t._zTime = e || (n ? w : 0),
                n || (n = e && !a),
                t.ratio = l,
                t._from && (l = 1 - l),
                t._time = 0,
                t._tTime = h,
                s = t._pt;
              s;

            )
              s.r(l, s.d), (s = s._next);
            e < 0 && _rewindStartAt(t, e, 0, !0),
              t._onUpdate && !n && _callback$1(t, 'onUpdate'),
              h && t._repeat && !n && t.parent && _callback$1(t, 'onRepeat'),
              (e >= t._tDur || e < 0) &&
                t.ratio === l &&
                (l && _removeFromParent(t, 1),
                n ||
                  r ||
                  (_callback$1(t, l ? 'onComplete' : 'onReverseComplete', !0),
                  t._prom && t._prom()));
          } else t._zTime || (t._zTime = e);
        })(this, t, e, n);
      return this;
    }),
    (n.targets = function () {
      return this._targets;
    }),
    (n.invalidate = function (e) {
      return (
        (!e || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(e),
        t.prototype.invalidate.call(this, e)
      );
    }),
    (n.resetTo = function (t, e, r, n, i) {
      h || ut.wake(), this._ts || this.play();
      var s = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
      return (
        this._initted || yt(this, s),
        (function (t, e, r, n, i, s, o, a) {
          var u,
            l,
            c,
            h,
            p = ((t._pt && t._ptCache) || (t._ptCache = {}))[e];
          if (!p)
            for (
              p = t._ptCache[e] = [], c = t._ptLookup, h = t._targets.length;
              h--;

            ) {
              if ((u = c[h][e]) && u.d && u.d._pt)
                for (u = u.d._pt; u && u.p !== e && u.fp !== e; ) u = u._next;
              if (!u)
                return (
                  (vt = 1),
                  (t.vars[e] = '+=0'),
                  yt(t, o),
                  (vt = 0),
                  a ? _warn() : 1
                );
              p.push(u);
            }
          for (h = p.length; h--; )
            ((u = (l = p[h])._pt || l).s =
              (!n && 0 !== n) || i ? u.s + (n || 0) + s * u.c : n),
              (u.c = r - u.s),
              l.e && (l.e = _round$1(r) + getUnit(l.e)),
              l.b && (l.b = u.s + getUnit(l.b));
        })(this, t, e, r, n, this._ease(s / this._dur), s, i)
          ? this.resetTo(t, e, r, n, 1)
          : (_alignPlayhead(this, 0),
            this.parent ||
              _addLinkedListItem(
                this._dp,
                this,
                '_first',
                '_last',
                this._dp._sort ? '_start' : 0
              ),
            this.render(0))
      );
    }),
    (n.kill = function (t, e) {
      if ((void 0 === e && (e = 'all'), !(t || (e && 'all' !== e))))
        return (
          (this._lazy = this._pt = 0), this.parent ? _interrupt(this) : this
        );
      if (this.timeline) {
        var r = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(t, e, _t && !0 !== _t.vars.overwrite)
            ._first || _interrupt(this),
          this.parent &&
            r !== this.timeline.totalDuration() &&
            _setDuration(this, (this._dur * this.timeline._tDur) / r, 0, 1),
          this
        );
      }
      var n,
        i,
        s,
        o,
        a,
        u,
        l,
        c = this._targets,
        h = t ? toArray(t) : c,
        p = this._ptLookup,
        d = this._pt;
      if (
        (!e || 'all' === e) &&
        (function (t, e) {
          for (
            var r = t.length, n = r === e.length;
            n && r-- && t[r] === e[r];

          );
          return r < 0;
        })(c, h)
      )
        return 'all' === e && (this._pt = 0), _interrupt(this);
      for (
        n = this._op = this._op || [],
          'all' !== e &&
            (_isString$1(e) &&
              ((a = {}),
              _forEachName(e, function (t) {
                return (a[t] = 1);
              }),
              (e = a)),
            (e = (function (t, e) {
              var r,
                n,
                i,
                s,
                o = t[0] ? _getCache(t[0]).harness : 0,
                a = o && o.aliases;
              if (!a) return e;
              for (n in ((r = _merge({}, e)), a))
                if ((n in r))
                  for (i = (s = a[n].split(',')).length; i--; ) r[s[i]] = r[n];
              return r;
            })(c, e))),
          l = c.length;
        l--;

      )
        if (~h.indexOf(c[l]))
          for (a in ((i = p[l]),
          'all' === e
            ? ((n[l] = e), (o = i), (s = {}))
            : ((s = n[l] = n[l] || {}), (o = e)),
          o))
            (u = i && i[a]) &&
              (('kill' in u.d && !0 !== u.d.kill(a)) ||
                _removeLinkedListItem(this, u, '_pt'),
              delete i[a]),
              'all' !== s && (s[a] = 1);
      return this._initted && !this._pt && d && _interrupt(this), this;
    }),
    (Tween.to = function (t, e) {
      return new Tween(t, e, arguments[2]);
    }),
    (Tween.from = function (t, e) {
      return _createTweenType(1, arguments);
    }),
    (Tween.delayedCall = function (t, e, r, n) {
      return new Tween(e, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: t,
        onComplete: e,
        onReverseComplete: e,
        onCompleteParams: r,
        onReverseCompleteParams: r,
        callbackScope: n,
      });
    }),
    (Tween.fromTo = function (t, e, r) {
      return _createTweenType(2, arguments);
    }),
    (Tween.set = function (t, e) {
      return (e.duration = 0), e.repeatDelay || (e.repeat = 0), new Tween(t, e);
    }),
    (Tween.killTweensOf = function (t, e, r) {
      return i.killTweensOf(t, e, r);
    }),
    Tween
  );
})(gt);
_setDefaults$1(wt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0,
}),
  _forEachName('staggerTo,staggerFrom,staggerFromTo', function (t) {
    wt[t] = function () {
      var e = new mt(),
        r = rt.call(arguments, 0);
      return r.splice('staggerFromTo' === t ? 5 : 4, 0, 0), e[t].apply(e, r);
    };
  });
var _setterPlain = function (t, e, r) {
    return (t[e] = r);
  },
  _setterFunc = function (t, e, r) {
    return t[e](r);
  },
  _setterFuncWithParam = function (t, e, r, n) {
    return t[e](n.fp, r);
  },
  _setterAttribute = function (t, e, r) {
    return t.setAttribute(e, r);
  },
  _getSetter = function (t, e) {
    return _isFunction$1(t[e])
      ? _setterFunc
      : _isUndefined(t[e]) && t.setAttribute
      ? _setterAttribute
      : _setterPlain;
  },
  _renderPlain = function (t, e) {
    return e.set(e.t, e.p, Math.round(1e6 * (e.s + e.c * t)) / 1e6, e);
  },
  _renderBoolean = function (t, e) {
    return e.set(e.t, e.p, !!(e.s + e.c * t), e);
  },
  _renderComplexString = function (t, e) {
    var r = e._pt,
      n = '';
    if (!t && e.b) n = e.b;
    else if (1 === t && e.e) n = e.e;
    else {
      for (; r; )
        (n =
          r.p +
          (r.m ? r.m(r.s + r.c * t) : Math.round(1e4 * (r.s + r.c * t)) / 1e4) +
          n),
          (r = r._next);
      n += e.c;
    }
    e.set(e.t, e.p, n, e);
  },
  _renderPropTweens = function (t, e) {
    for (var r = e._pt; r; ) r.r(t, r.d), (r = r._next);
  },
  _addPluginModifier = function (t, e, r, n) {
    for (var i, s = this._pt; s; )
      (i = s._next), s.p === n && s.modifier(t, e, r), (s = i);
  },
  _killPropTweensOf = function (t) {
    for (var e, r, n = this._pt; n; )
      (r = n._next),
        (n.p === t && !n.op) || n.op === t
          ? _removeLinkedListItem(this, n, '_pt')
          : n.dep || (e = 1),
        (n = r);
    return !e;
  },
  _setterWithModifier = function (t, e, r, n) {
    n.mSet(t, e, n.m.call(n.tween, r, n.mt), n);
  },
  _sortPropTweensByPriority = function (t) {
    for (var e, r, n, i, s = t._pt; s; ) {
      for (e = s._next, r = n; r && r.pr > s.pr; ) r = r._next;
      (s._prev = r ? r._prev : i) ? (s._prev._next = s) : (n = s),
        (s._next = r) ? (r._prev = s) : (i = s),
        (s = e);
    }
    t._pt = n;
  },
  Tt = (function () {
    function PropTween(t, e, r, n, i, s, o, a, u) {
      (this.t = e),
        (this.s = n),
        (this.c = i),
        (this.p = r),
        (this.r = s || _renderPlain),
        (this.d = o || this),
        (this.set = a || _setterPlain),
        (this.pr = u || 0),
        (this._next = t),
        t && (t._prev = this);
    }
    return (
      (PropTween.prototype.modifier = function (t, e, r) {
        (this.mSet = this.mSet || this.set),
          (this.set = _setterWithModifier),
          (this.m = t),
          (this.mt = r),
          (this.tween = e);
      }),
      PropTween
    );
  })();
_forEachName(
  Q +
    'parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger',
  function (t) {
    return (H[t] = 1);
  }
),
  (B.TweenMax = B.TweenLite = wt),
  (B.TimelineLite = B.TimelineMax = mt),
  (i = new mt({
    sortChildren: !1,
    defaults: b,
    autoRemoveChildren: !0,
    id: 'root',
    smoothChildTiming: !0,
  })),
  (y.stringFilter = _colorStringFilter);
var kt = [],
  Mt = {},
  St = [],
  Pt = 0,
  Et = 0,
  _dispatch$1 = function (t) {
    return (Mt[t] || St).map(function (t) {
      return t();
    });
  },
  _onMediaChange = function () {
    var t = Date.now(),
      e = [];
    t - Pt > 2 &&
      (_dispatch$1('matchMediaInit'),
      kt.forEach(function (t) {
        var r,
          n,
          i,
          o,
          a = t.queries,
          u = t.conditions;
        for (n in a)
          (r = s.matchMedia(a[n]).matches) && (i = 1),
            r !== u[n] && ((u[n] = r), (o = 1));
        o && (t.revert(), i && e.push(t));
      }),
      _dispatch$1('matchMediaRevert'),
      e.forEach(function (t) {
        return t.onMatch(t, function (e) {
          return t.add(null, e);
        });
      }),
      (Pt = t),
      _dispatch$1('matchMedia'));
  },
  Ot = (function () {
    function Context(t, e) {
      (this.selector = e && selector(e)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = Et++),
        t && this.add(t);
    }
    var t = Context.prototype;
    return (
      (t.add = function (t, e, r) {
        _isFunction$1(t) && ((r = e), (e = t), (t = _isFunction$1));
        var i = this,
          f = function () {
            var t,
              s = n,
              o = i.selector;
            return (
              s && s !== i && s.data.push(i),
              r && (i.selector = selector(r)),
              (n = i),
              (t = e.apply(i, arguments)),
              _isFunction$1(t) && i._r.push(t),
              (n = s),
              (i.selector = o),
              (i.isReverted = !1),
              t
            );
          };
        return (
          (i.last = f),
          t === _isFunction$1
            ? f(i, function (t) {
                return i.add(null, t);
              })
            : t
            ? (i[t] = f)
            : f
        );
      }),
      (t.ignore = function (t) {
        var e = n;
        (n = null), t(this), (n = e);
      }),
      (t.getTweens = function () {
        var t = [];
        return (
          this.data.forEach(function (e) {
            return e instanceof Context
              ? t.push.apply(t, e.getTweens())
              : e instanceof wt &&
                  !(e.parent && 'nested' === e.parent.data) &&
                  t.push(e);
          }),
          t
        );
      }),
      (t.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (t.kill = function (t, e) {
        var r = this;
        if (
          (t
            ? (function () {
                for (var e, n = r.getTweens(), i = r.data.length; i--; )
                  'isFlip' === (e = r.data[i]).data &&
                    (e.revert(),
                    e.getChildren(!0, !0, !1).forEach(function (t) {
                      return n.splice(n.indexOf(t), 1);
                    }));
                for (
                  n
                    .map(function (t) {
                      return {
                        g:
                          t._dur ||
                          t._delay ||
                          (t._sat && !t._sat.vars.immediateRender)
                            ? t.globalTime(0)
                            : -1 / 0,
                        t: t,
                      };
                    })
                    .sort(function (t, e) {
                      return e.g - t.g || -1 / 0;
                    })
                    .forEach(function (e) {
                      return e.t.revert(t);
                    }),
                    i = r.data.length;
                  i--;

                )
                  (e = r.data[i]) instanceof mt
                    ? 'nested' !== e.data &&
                      (e.scrollTrigger && e.scrollTrigger.revert(), e.kill())
                    : !(e instanceof wt) && e.revert && e.revert(t);
                r._r.forEach(function (e) {
                  return e(t, r);
                }),
                  (r.isReverted = !0);
              })()
            : this.data.forEach(function (t) {
                return t.kill && t.kill();
              }),
          this.clear(),
          e)
        )
          for (var n = kt.length; n--; )
            kt[n].id === this.id && kt.splice(n, 1);
      }),
      (t.revert = function (t) {
        this.kill(t || {});
      }),
      Context
    );
  })(),
  Ct = (function () {
    function MatchMedia(t) {
      (this.contexts = []), (this.scope = t), n && n.data.push(this);
    }
    var t = MatchMedia.prototype;
    return (
      (t.add = function (t, e, r) {
        _isObject$1(t) || (t = { matches: t });
        var i,
          o,
          a,
          u = new Ot(0, r || this.scope),
          l = (u.conditions = {});
        for (o in (n && !u.selector && (u.selector = n.selector),
        this.contexts.push(u),
        (e = u.add('onMatch', e)),
        (u.queries = t),
        t))
          'all' === o
            ? (a = 1)
            : (i = s.matchMedia(t[o])) &&
              (kt.indexOf(u) < 0 && kt.push(u),
              (l[o] = i.matches) && (a = 1),
              i.addListener
                ? i.addListener(_onMediaChange)
                : i.addEventListener('change', _onMediaChange));
        return (
          a &&
            e(u, function (t) {
              return u.add(null, t);
            }),
          this
        );
      }),
      (t.revert = function (t) {
        this.kill(t || {});
      }),
      (t.kill = function (t) {
        this.contexts.forEach(function (e) {
          return e.kill(t, !0);
        });
      }),
      MatchMedia
    );
  })(),
  At = {
    registerPlugin: function () {
      for (var t = arguments.length, e = new Array(t), r = 0; r < t; r++)
        e[r] = arguments[r];
      e.forEach(function (t) {
        return _createPlugin(t);
      });
    },
    timeline: function (t) {
      return new mt(t);
    },
    getTweensOf: function (t, e) {
      return i.getTweensOf(t, e);
    },
    getProperty: function (t, e, r, n) {
      _isString$1(t) && (t = toArray(t)[0]);
      var i = _getCache(t || {}).get,
        s = r ? _passThrough$1 : _numericIfPossible;
      return (
        'native' === r && (r = ''),
        t
          ? e
            ? s(((j[e] && j[e].get) || i)(t, e, r, n))
            : function (e, r, n) {
                return s(((j[e] && j[e].get) || i)(t, e, r, n));
              }
          : t
      );
    },
    quickSetter: function (t, e, r) {
      if ((t = toArray(t)).length > 1) {
        var n = t.map(function (t) {
            return Dt.quickSetter(t, e, r);
          }),
          i = n.length;
        return function (t) {
          for (var e = i; e--; ) n[e](t);
        };
      }
      t = t[0] || {};
      var s = j[e],
        o = _getCache(t),
        a = (o.harness && (o.harness.aliases || {})[e]) || e,
        u = s
          ? function (e) {
              var n = new s();
              (c._pt = 0),
                n.init(t, r ? e + r : e, c, 0, [t]),
                n.render(1, n),
                c._pt && _renderPropTweens(1, c);
            }
          : o.set(t, a);
      return s
        ? u
        : function (e) {
            return u(t, a, r ? e + r : e, o, 1);
          };
    },
    quickTo: function (t, e, r) {
      var n,
        i = Dt.to(
          t,
          _merge((((n = {})[e] = '+=0.1'), (n.paused = !0), n), r || {})
        ),
        func = function (t, r, n) {
          return i.resetTo(e, t, r, n);
        };
      return (func.tween = i), func;
    },
    isTweening: function (t) {
      return i.getTweensOf(t, !0).length > 0;
    },
    defaults: function (t) {
      return (
        t && t.ease && (t.ease = _parseEase(t.ease, b.ease)), Z(b, t || {})
      );
    },
    config: function (t) {
      return Z(y, t || {});
    },
    registerEffect: function (t) {
      var e = t.name,
        r = t.effect,
        n = t.plugins,
        i = t.defaults,
        s = t.extendTimeline;
      (n || '').split(',').forEach(function (t) {
        return t && !j[t] && !B[t] && _warn();
      }),
        (W[e] = function (t, e, n) {
          return r(toArray(t), _setDefaults$1(e || {}, i), n);
        }),
        s &&
          (mt.prototype[e] = function (t, r, n) {
            return this.add(
              W[e](t, _isObject$1(r) ? r : (n = r) && {}, this),
              n
            );
          });
    },
    registerEase: function (t, e) {
      lt[t] = _parseEase(e);
    },
    parseEase: function (t, e) {
      return arguments.length ? _parseEase(t, e) : lt;
    },
    getById: function (t) {
      return i.getById(t);
    },
    exportRoot: function (t, e) {
      void 0 === t && (t = {});
      var r,
        n,
        s = new mt(t);
      for (
        s.smoothChildTiming = _isNotFalse(t.smoothChildTiming),
          i.remove(s),
          s._dp = 0,
          s._time = s._tTime = i._time,
          r = i._first;
        r;

      )
        (n = r._next),
          (!e &&
            !r._dur &&
            r instanceof wt &&
            r.vars.onComplete === r._targets[0]) ||
            _addToTimeline(s, r, r._start - r._delay),
          (r = n);
      return _addToTimeline(i, s, 0), s;
    },
    context: function (t, e) {
      return t ? new Ot(t, e) : n;
    },
    matchMedia: function (t) {
      return new Ct(t);
    },
    matchMediaRefresh: function () {
      return (
        kt.forEach(function (t) {
          var e,
            r,
            n = t.conditions;
          for (r in n) n[r] && ((n[r] = !1), (e = 1));
          e && t.revert();
        }) || _onMediaChange()
      );
    },
    addEventListener: function (t, e) {
      var r = Mt[t] || (Mt[t] = []);
      ~r.indexOf(e) || r.push(e);
    },
    removeEventListener: function (t, e) {
      var r = Mt[t],
        n = r && r.indexOf(e);
      n >= 0 && r.splice(n, 1);
    },
    utils: {
      wrap: function wrap(t, e, r) {
        var n = e - t;
        return C(t)
          ? _wrapArray(t, wrap(0, t.length), e)
          : _conditionalReturn(r, function (e) {
              return ((n + ((e - t) % n)) % n) + t;
            });
      },
      wrapYoyo: function wrapYoyo(t, e, r) {
        var n = e - t,
          i = 2 * n;
        return C(t)
          ? _wrapArray(t, wrapYoyo(0, t.length - 1), e)
          : _conditionalReturn(r, function (e) {
              return t + ((e = (i + ((e - t) % i)) % i || 0) > n ? i - e : e);
            });
      },
      distribute: distribute,
      random: random,
      snap: snap,
      normalize: function (t, e, r) {
        return mapRange(t, e, 0, 1, r);
      },
      getUnit: getUnit,
      clamp: function (t, e, r) {
        return _conditionalReturn(r, function (r) {
          return _clamp$1(t, e, r);
        });
      },
      splitColor: splitColor,
      toArray: toArray,
      selector: selector,
      mapRange: mapRange,
      pipe: function () {
        for (var t = arguments.length, e = new Array(t), r = 0; r < t; r++)
          e[r] = arguments[r];
        return function (t) {
          return e.reduce(function (t, e) {
            return e(t);
          }, t);
        };
      },
      unitize: function (t, e) {
        return function (r) {
          return t(parseFloat(r)) + (e || getUnit(r));
        };
      },
      interpolate: function interpolate(t, e, r, n) {
        var i = isNaN(t + e)
          ? 0
          : function (r) {
              return (1 - r) * t + r * e;
            };
        if (!i) {
          var s,
            o,
            a,
            u,
            l,
            c = _isString$1(t),
            h = {};
          if ((!0 === r && (n = 1) && (r = null), c))
            (t = { p: t }), (e = { p: e });
          else if (C(t) && !C(e)) {
            for (a = [], u = t.length, l = u - 2, o = 1; o < u; o++)
              a.push(interpolate(t[o - 1], t[o]));
            u--,
              (i = function (t) {
                t *= u;
                var e = Math.min(l, ~~t);
                return a[e](t - e);
              }),
              (r = e);
          } else n || (t = _merge(C(t) ? [] : {}, t));
          if (!a) {
            for (s in e) _addPropTween.call(h, t, s, 'get', e[s]);
            i = function (e) {
              return _renderPropTweens(e, h) || (c ? t.p : t);
            };
          }
        }
        return _conditionalReturn(r, i);
      },
      shuffle: shuffle,
    },
    install: _install,
    effects: W,
    ticker: ut,
    updateRoot: mt.updateRoot,
    plugins: j,
    globalTimeline: i,
    core: {
      PropTween: Tt,
      globals: _addGlobal,
      Tween: wt,
      Timeline: mt,
      Animation: gt,
      getCache: _getCache,
      _removeLinkedListItem: _removeLinkedListItem,
      reverting: function () {
        return r;
      },
      context: function (t) {
        return t && n && (n.data.push(t), (t._ctx = n)), n;
      },
      suppressOverwrites: function (t) {
        return (e = t);
      },
    },
  };
_forEachName('to,from,fromTo,delayedCall,set,killTweensOf', function (t) {
  return (At[t] = wt[t]);
}),
  ut.add(mt.updateRoot),
  (c = At.to({}, { duration: 0 }));
var _getPluginPropTween = function (t, e) {
    for (var r = t._pt; r && r.p !== e && r.op !== e && r.fp !== e; )
      r = r._next;
    return r;
  },
  _buildModifierPlugin = function (t, e) {
    return {
      name: t,
      rawVars: 1,
      init: function (t, r, n) {
        n._onInit = function (t) {
          var n, i;
          if (
            (_isString$1(r) &&
              ((n = {}),
              _forEachName(r, function (t) {
                return (n[t] = 1);
              }),
              (r = n)),
            e)
          ) {
            for (i in ((n = {}), r)) n[i] = e(r[i]);
            r = n;
          }
          !(function (t, e) {
            var r,
              n,
              i,
              s = t._targets;
            for (r in e)
              for (n = s.length; n--; )
                (i = t._ptLookup[n][r]) &&
                  (i = i.d) &&
                  (i._pt && (i = _getPluginPropTween(i, r)),
                  i && i.modifier && i.modifier(e[r], t, s[n], r));
          })(t, r);
        };
      },
    };
  },
  Dt =
    At.registerPlugin(
      {
        name: 'attr',
        init: function (t, e, r, n, i) {
          var s, o, a;
          for (s in ((this.tween = r), e))
            (a = t.getAttribute(s) || ''),
              ((o = this.add(
                t,
                'setAttribute',
                (a || 0) + '',
                e[s],
                n,
                i,
                0,
                0,
                s
              )).op = s),
              (o.b = a),
              this._props.push(s);
        },
        render: function (t, e) {
          for (var n = e._pt; n; )
            r ? n.set(n.t, n.p, n.b, n) : n.r(t, n.d), (n = n._next);
        },
      },
      {
        name: 'endArray',
        init: function (t, e) {
          for (var r = e.length; r--; )
            this.add(t, r, t[r] || 0, e[r], 0, 0, 0, 0, 0, 1);
        },
      },
      _buildModifierPlugin('roundProps', _roundModifier),
      _buildModifierPlugin('modifiers'),
      _buildModifierPlugin('snap', snap)
    ) || At;
(wt.version = mt.version = Dt.version = '3.12.5'),
  (u = 1),
  _windowExists$2() && _wake();
var Rt = lt.Power0;
lt.Power1,
  lt.Power2,
  lt.Power3,
  lt.Power4,
  lt.Linear,
  lt.Quad,
  lt.Cubic,
  lt.Quart,
  lt.Quint,
  lt.Strong;
var zt = lt.Elastic,
  Ft = lt.Back,
  Lt = lt.SteppedEase,
  It = lt.Bounce;
lt.Sine, lt.Expo, lt.Circ;
/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var Bt,
  qt,
  Nt,
  Yt,
  Xt,
  Ht,
  Ut,
  $t,
  jt = {},
  Wt = 180 / Math.PI,
  Vt = Math.PI / 180,
  Gt = Math.atan2,
  Qt = /([A-Z])/g,
  Zt = /(left|right|width|margin|padding|x)/i,
  Kt = /[\s,\(]\S/,
  Jt = {
    autoAlpha: 'opacity,visibility',
    scale: 'scaleX,scaleY',
    alpha: 'opacity',
  },
  _renderCSSProp = function (t, e) {
    return e.set(e.t, e.p, Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
  },
  _renderPropWithEnd = function (t, e) {
    return e.set(
      e.t,
      e.p,
      1 === t ? e.e : Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u,
      e
    );
  },
  _renderCSSPropWithBeginning = function (t, e) {
    return e.set(
      e.t,
      e.p,
      t ? Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u : e.b,
      e
    );
  },
  _renderRoundedCSSProp = function (t, e) {
    var r = e.s + e.c * t;
    e.set(e.t, e.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + e.u, e);
  },
  _renderNonTweeningValue = function (t, e) {
    return e.set(e.t, e.p, t ? e.e : e.b, e);
  },
  _renderNonTweeningValueOnlyAtEnd = function (t, e) {
    return e.set(e.t, e.p, 1 !== t ? e.b : e.e, e);
  },
  _setterCSSStyle = function (t, e, r) {
    return (t.style[e] = r);
  },
  _setterCSSProp = function (t, e, r) {
    return t.style.setProperty(e, r);
  },
  _setterTransform = function (t, e, r) {
    return (t._gsap[e] = r);
  },
  _setterScale = function (t, e, r) {
    return (t._gsap.scaleX = t._gsap.scaleY = r);
  },
  _setterScaleWithRender = function (t, e, r, n, i) {
    var s = t._gsap;
    (s.scaleX = s.scaleY = r), s.renderTransform(i, s);
  },
  _setterTransformWithRender = function (t, e, r, n, i) {
    var s = t._gsap;
    (s[e] = r), s.renderTransform(i, s);
  },
  te = 'transform',
  ee = te + 'Origin',
  re = function _saveStyle(t, e) {
    var r = this,
      n = this.target,
      i = n.style,
      s = n._gsap;
    if (t in jt && i) {
      if (((this.tfm = this.tfm || {}), 'transform' === t))
        return Jt.transform.split(',').forEach(function (t) {
          return _saveStyle.call(r, t, e);
        });
      if (
        (~(t = Jt[t] || t).indexOf(',')
          ? t.split(',').forEach(function (t) {
              return (r.tfm[t] = _get(n, t));
            })
          : (this.tfm[t] = s.x ? s[t] : _get(n, t)),
        t === ee && (this.tfm.zOrigin = s.zOrigin),
        this.props.indexOf(te) >= 0)
      )
        return;
      s.svg &&
        ((this.svgo = n.getAttribute('data-svg-origin')),
        this.props.push(ee, e, '')),
        (t = te);
    }
    (i || e) && this.props.push(t, e, i[t]);
  },
  _removeIndependentTransforms = function (t) {
    t.translate &&
      (t.removeProperty('translate'),
      t.removeProperty('scale'),
      t.removeProperty('rotate'));
  },
  _revertStyle = function () {
    var t,
      e,
      r = this.props,
      n = this.target,
      i = n.style,
      s = n._gsap;
    for (t = 0; t < r.length; t += 3)
      r[t + 1]
        ? (n[r[t]] = r[t + 2])
        : r[t + 2]
        ? (i[r[t]] = r[t + 2])
        : i.removeProperty(
            '--' === r[t].substr(0, 2)
              ? r[t]
              : r[t].replace(Qt, '-$1').toLowerCase()
          );
    if (this.tfm) {
      for (e in this.tfm) s[e] = this.tfm[e];
      s.svg &&
        (s.renderTransform(),
        n.setAttribute('data-svg-origin', this.svgo || '')),
        ((t = Ut()) && t.isStart) ||
          i[te] ||
          (_removeIndependentTransforms(i),
          s.zOrigin &&
            i[ee] &&
            ((i[ee] += ' ' + s.zOrigin + 'px'),
            (s.zOrigin = 0),
            s.renderTransform()),
          (s.uncache = 1));
    }
  },
  _getStyleSaver = function (t, e) {
    var r = { target: t, props: [], revert: _revertStyle, save: re };
    return (
      t._gsap || Dt.core.getCache(t),
      e &&
        e.split(',').forEach(function (t) {
          return r.save(t);
        }),
      r
    );
  },
  _createElement = function (t, e) {
    var r = qt.createElementNS
      ? qt.createElementNS(
          (e || 'http://www.w3.org/1999/xhtml').replace(/^https/, 'http'),
          t
        )
      : qt.createElement(t);
    return r && r.style ? r : qt.createElement(t);
  },
  ne = function _getComputedProperty(t, e, r) {
    var n = getComputedStyle(t);
    return (
      n[e] ||
      n.getPropertyValue(e.replace(Qt, '-$1').toLowerCase()) ||
      n.getPropertyValue(e) ||
      (!r && _getComputedProperty(t, _checkPropPrefix(e) || e, 1)) ||
      ''
    );
  },
  ie = 'O,Moz,ms,Ms,Webkit'.split(','),
  _checkPropPrefix = function (t, e, r) {
    var n = (e || Xt).style,
      i = 5;
    if (t in n && !r) return t;
    for (
      t = t.charAt(0).toUpperCase() + t.substr(1);
      i-- && !(ie[i] + t in n);

    );
    return i < 0 ? null : (3 === i ? 'ms' : i >= 0 ? ie[i] : '') + t;
  },
  _initCore$2 = function () {
    'undefined' != typeof window &&
      window.document &&
      ((Bt = window),
      (qt = Bt.document),
      (Nt = qt.documentElement),
      (Xt = _createElement('div') || { style: {} }),
      _createElement('div'),
      (te = _checkPropPrefix(te)),
      (ee = te + 'Origin'),
      (Xt.style.cssText =
        'border-width:0;line-height:0;position:absolute;padding:0'),
      ($t = !!_checkPropPrefix('perspective')),
      (Ut = Dt.core.reverting),
      (Yt = 1));
  },
  se = function _getBBoxHack(t) {
    var e,
      r = _createElement(
        'svg',
        (this.ownerSVGElement && this.ownerSVGElement.getAttribute('xmlns')) ||
          'http://www.w3.org/2000/svg'
      ),
      n = this.parentNode,
      i = this.nextSibling,
      s = this.style.cssText;
    if (
      (Nt.appendChild(r),
      r.appendChild(this),
      (this.style.display = 'block'),
      t)
    )
      try {
        (e = this.getBBox()),
          (this._gsapBBox = this.getBBox),
          (this.getBBox = _getBBoxHack);
      } catch (o) {}
    else this._gsapBBox && (e = this._gsapBBox());
    return (
      n && (i ? n.insertBefore(this, i) : n.appendChild(this)),
      Nt.removeChild(r),
      (this.style.cssText = s),
      e
    );
  },
  _getAttributeFallbacks = function (t, e) {
    for (var r = e.length; r--; )
      if (t.hasAttribute(e[r])) return t.getAttribute(e[r]);
  },
  _getBBox = function (t) {
    var e;
    try {
      e = t.getBBox();
    } catch (r) {
      e = se.call(t, !0);
    }
    return (
      (e && (e.width || e.height)) || t.getBBox === se || (e = se.call(t, !0)),
      !e || e.width || e.x || e.y
        ? e
        : {
            x: +_getAttributeFallbacks(t, ['x', 'cx', 'x1']) || 0,
            y: +_getAttributeFallbacks(t, ['y', 'cy', 'y1']) || 0,
            width: 0,
            height: 0,
          }
    );
  },
  _isSVG = function (t) {
    return !(!t.getCTM || (t.parentNode && !t.ownerSVGElement) || !_getBBox(t));
  },
  _removeProperty = function (t, e) {
    if (e) {
      var r,
        n = t.style;
      e in jt && e !== ee && (e = te),
        n.removeProperty
          ? (('ms' !== (r = e.substr(0, 2)) && 'webkit' !== e.substr(0, 6)) ||
              (e = '-' + e),
            n.removeProperty(
              '--' === r ? e : e.replace(Qt, '-$1').toLowerCase()
            ))
          : n.removeAttribute(e);
    }
  },
  _addNonTweeningPT = function (t, e, r, n, i, s) {
    var o = new Tt(
      t._pt,
      e,
      r,
      0,
      1,
      s ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue
    );
    return (t._pt = o), (o.b = n), (o.e = i), t._props.push(r), o;
  },
  oe = { deg: 1, rad: 1, turn: 1 },
  ae = { grid: 1, flex: 1 },
  ue = function _convertToUnit(t, e, r, n) {
    var i,
      s,
      o,
      a,
      u = parseFloat(r) || 0,
      l = (r + '').trim().substr((u + '').length) || 'px',
      c = Xt.style,
      h = Zt.test(e),
      p = 'svg' === t.tagName.toLowerCase(),
      d = (p ? 'client' : 'offset') + (h ? 'Width' : 'Height'),
      g = 100,
      m = 'px' === n,
      _ = '%' === n;
    if (n === l || !u || oe[n] || oe[l]) return u;
    if (
      ('px' !== l && !m && (u = _convertToUnit(t, e, r, 'px')),
      (a = t.getCTM && _isSVG(t)),
      (_ || '%' === l) && (jt[e] || ~e.indexOf('adius')))
    )
      return (
        (i = a ? t.getBBox()[h ? 'width' : 'height'] : t[d]),
        _round$1(_ ? (u / i) * g : (u / 100) * i)
      );
    if (
      ((c[h ? 'width' : 'height'] = g + (m ? l : n)),
      (s =
        ~e.indexOf('adius') || ('em' === n && t.appendChild && !p)
          ? t
          : t.parentNode),
      a && (s = (t.ownerSVGElement || {}).parentNode),
      (s && s !== qt && s.appendChild) || (s = qt.body),
      (o = s._gsap) && _ && o.width && h && o.time === ut.time && !o.uncache)
    )
      return _round$1((u / o.width) * g);
    if (!_ || ('height' !== e && 'width' !== e))
      (_ || '%' === l) &&
        !ae[ne(s, 'display')] &&
        (c.position = ne(t, 'position')),
        s === t && (c.position = 'static'),
        s.appendChild(Xt),
        (i = Xt[d]),
        s.removeChild(Xt),
        (c.position = 'absolute');
    else {
      var v = t.style[e];
      (t.style[e] = g + n),
        (i = t[d]),
        v ? (t.style[e] = v) : _removeProperty(t, e);
    }
    return (
      h && _ && (((o = _getCache(s)).time = ut.time), (o.width = s[d])),
      _round$1(m ? (i * u) / g : i && u ? (g / i) * u : 0)
    );
  },
  _get = function (t, e, r, n) {
    var i;
    return (
      Yt || _initCore$2(),
      e in Jt &&
        'transform' !== e &&
        ~(e = Jt[e]).indexOf(',') &&
        (e = e.split(',')[0]),
      jt[e] && 'transform' !== e
        ? ((i = _parseTransform(t, n)),
          (i =
            'transformOrigin' !== e
              ? i[e]
              : i.svg
              ? i.origin
              : _firstTwoOnly(ne(t, ee)) + ' ' + i.zOrigin + 'px'))
        : (!(i = t.style[e]) ||
            'auto' === i ||
            n ||
            ~(i + '').indexOf('calc(')) &&
          (i =
            (ce[e] && ce[e](t, e, r)) ||
            ne(t, e) ||
            _getProperty(t, e) ||
            ('opacity' === e ? 1 : 0)),
      r && !~(i + '').trim().indexOf(' ') ? ue(t, e, i, r) + r : i
    );
  },
  _tweenComplexCSSString = function (t, e, r, n) {
    if (!r || 'none' === r) {
      var i = _checkPropPrefix(e, t, 1),
        s = i && ne(t, i, 1);
      s && s !== r
        ? ((e = i), (r = s))
        : 'borderColor' === e && (r = ne(t, 'borderTopColor'));
    }
    var o,
      a,
      u,
      l,
      c,
      h,
      p,
      d,
      g,
      m,
      _,
      v = new Tt(this._pt, t.style, e, 0, 1, _renderComplexString),
      b = 0,
      x = 0;
    if (
      ((v.b = r),
      (v.e = n),
      (r += ''),
      'auto' === (n += '') &&
        ((h = t.style[e]),
        (t.style[e] = n),
        (n = ne(t, e) || n),
        h ? (t.style[e] = h) : _removeProperty(t, e)),
      _colorStringFilter((o = [r, n])),
      (n = o[1]),
      (u = (r = o[0]).match(R) || []),
      (n.match(R) || []).length)
    ) {
      for (; (a = R.exec(n)); )
        (p = a[0]),
          (g = n.substring(b, a.index)),
          c
            ? (c = (c + 1) % 5)
            : ('rgba(' !== g.substr(-5) && 'hsla(' !== g.substr(-5)) || (c = 1),
          p !== (h = u[x++] || '') &&
            ((l = parseFloat(h) || 0),
            (_ = h.substr((l + '').length)),
            '=' === p.charAt(1) && (p = _parseRelative(l, p) + _),
            (d = parseFloat(p)),
            (m = p.substr((d + '').length)),
            (b = R.lastIndex - m.length),
            m ||
              ((m = m || y.units[e] || _),
              b === n.length && ((n += m), (v.e += m))),
            _ !== m && (l = ue(t, e, h, m) || 0),
            (v._pt = {
              _next: v._pt,
              p: g || 1 === x ? g : ',',
              s: l,
              c: d - l,
              m: (c && c < 4) || 'zIndex' === e ? Math.round : 0,
            }));
      v.c = b < n.length ? n.substring(b, n.length) : '';
    } else
      v.r =
        'display' === e && 'none' === n
          ? _renderNonTweeningValueOnlyAtEnd
          : _renderNonTweeningValue;
    return F.test(n) && (v.e = 0), (this._pt = v), v;
  },
  le = { top: '0%', bottom: '100%', left: '0%', right: '100%', center: '50%' },
  _renderClearProps = function (t, e) {
    if (e.tween && e.tween._time === e.tween._dur) {
      var r,
        n,
        i,
        s = e.t,
        o = s.style,
        a = e.u,
        u = s._gsap;
      if ('all' === a || !0 === a) (o.cssText = ''), (n = 1);
      else
        for (i = (a = a.split(',')).length; --i > -1; )
          (r = a[i]),
            jt[r] && ((n = 1), (r = 'transformOrigin' === r ? ee : te)),
            _removeProperty(s, r);
      n &&
        (_removeProperty(s, te),
        u &&
          (u.svg && s.removeAttribute('transform'),
          _parseTransform(s, 1),
          (u.uncache = 1),
          _removeIndependentTransforms(o)));
    }
  },
  ce = {
    clearProps: function (t, e, r, n, i) {
      if ('isFromStart' !== i.data) {
        var s = (t._pt = new Tt(t._pt, e, r, 0, 0, _renderClearProps));
        return (s.u = n), (s.pr = -10), (s.tween = i), t._props.push(r), 1;
      }
    },
  },
  fe = [1, 0, 0, 1, 0, 0],
  he = {},
  _isNullTransform = function (t) {
    return 'matrix(1, 0, 0, 1, 0, 0)' === t || 'none' === t || !t;
  },
  _getComputedTransformMatrixAsArray = function (t) {
    var e = ne(t, te);
    return _isNullTransform(e) ? fe : e.substr(7).match(D).map(_round$1);
  },
  _getMatrix = function (t, e) {
    var r,
      n,
      i,
      s,
      o = t._gsap || _getCache(t),
      a = t.style,
      u = _getComputedTransformMatrixAsArray(t);
    return o.svg && t.getAttribute('transform')
      ? '1,0,0,1,0,0' ===
        (u = [
          (i = t.transform.baseVal.consolidate().matrix).a,
          i.b,
          i.c,
          i.d,
          i.e,
          i.f,
        ]).join(',')
        ? fe
        : u
      : (u !== fe ||
          t.offsetParent ||
          t === Nt ||
          o.svg ||
          ((i = a.display),
          (a.display = 'block'),
          ((r = t.parentNode) && t.offsetParent) ||
            ((s = 1), (n = t.nextElementSibling), Nt.appendChild(t)),
          (u = _getComputedTransformMatrixAsArray(t)),
          i ? (a.display = i) : _removeProperty(t, 'display'),
          s &&
            (n
              ? r.insertBefore(t, n)
              : r
              ? r.appendChild(t)
              : Nt.removeChild(t))),
        e && u.length > 6 ? [u[0], u[1], u[4], u[5], u[12], u[13]] : u);
  },
  _applySVGOrigin = function (t, e, r, n, i, s) {
    var o,
      a,
      u,
      l = t._gsap,
      c = i || _getMatrix(t, !0),
      h = l.xOrigin || 0,
      p = l.yOrigin || 0,
      d = l.xOffset || 0,
      g = l.yOffset || 0,
      m = c[0],
      _ = c[1],
      v = c[2],
      y = c[3],
      b = c[4],
      x = c[5],
      w = e.split(' '),
      T = parseFloat(w[0]) || 0,
      k = parseFloat(w[1]) || 0;
    r
      ? c !== fe &&
        (a = m * y - _ * v) &&
        ((u = T * (-_ / a) + k * (m / a) - (m * x - _ * b) / a),
        (T = T * (y / a) + k * (-v / a) + (v * x - y * b) / a),
        (k = u))
      : ((T =
          (o = _getBBox(t)).x + (~w[0].indexOf('%') ? (T / 100) * o.width : T)),
        (k = o.y + (~(w[1] || w[0]).indexOf('%') ? (k / 100) * o.height : k))),
      n || (!1 !== n && l.smooth)
        ? ((b = T - h),
          (x = k - p),
          (l.xOffset = d + (b * m + x * v) - b),
          (l.yOffset = g + (b * _ + x * y) - x))
        : (l.xOffset = l.yOffset = 0),
      (l.xOrigin = T),
      (l.yOrigin = k),
      (l.smooth = !!n),
      (l.origin = e),
      (l.originIsAbsolute = !!r),
      (t.style[ee] = '0px 0px'),
      s &&
        (_addNonTweeningPT(s, l, 'xOrigin', h, T),
        _addNonTweeningPT(s, l, 'yOrigin', p, k),
        _addNonTweeningPT(s, l, 'xOffset', d, l.xOffset),
        _addNonTweeningPT(s, l, 'yOffset', g, l.yOffset)),
      t.setAttribute('data-svg-origin', T + ' ' + k);
  },
  _parseTransform = function (t, e) {
    var r = t._gsap || new GSCache(t);
    if ('x' in r && !e && !r.uncache) return r;
    var n,
      i,
      s,
      o,
      a,
      u,
      l,
      c,
      h,
      p,
      d,
      g,
      m,
      _,
      v,
      b,
      x,
      w,
      T,
      k,
      M,
      S,
      P,
      E,
      O,
      C,
      A,
      D,
      R,
      z,
      F,
      L,
      I = t.style,
      B = r.scaleX < 0,
      q = 'px',
      N = 'deg',
      Y = getComputedStyle(t),
      X = ne(t, ee) || '0';
    return (
      (n = i = s = u = l = c = h = p = d = 0),
      (o = a = 1),
      (r.svg = !(!t.getCTM || !_isSVG(t))),
      Y.translate &&
        (('none' === Y.translate &&
          'none' === Y.scale &&
          'none' === Y.rotate) ||
          (I[te] =
            ('none' !== Y.translate
              ? 'translate3d(' +
                (Y.translate + ' 0 0').split(' ').slice(0, 3).join(', ') +
                ') '
              : '') +
            ('none' !== Y.rotate ? 'rotate(' + Y.rotate + ') ' : '') +
            ('none' !== Y.scale
              ? 'scale(' + Y.scale.split(' ').join(',') + ') '
              : '') +
            ('none' !== Y[te] ? Y[te] : '')),
        (I.scale = I.rotate = I.translate = 'none')),
      (_ = _getMatrix(t, r.svg)),
      r.svg &&
        (r.uncache
          ? ((O = t.getBBox()),
            (X = r.xOrigin - O.x + 'px ' + (r.yOrigin - O.y) + 'px'),
            (E = ''))
          : (E = !e && t.getAttribute('data-svg-origin')),
        _applySVGOrigin(
          t,
          E || X,
          !!E || r.originIsAbsolute,
          !1 !== r.smooth,
          _
        )),
      (g = r.xOrigin || 0),
      (m = r.yOrigin || 0),
      _ !== fe &&
        ((w = _[0]),
        (T = _[1]),
        (k = _[2]),
        (M = _[3]),
        (n = S = _[4]),
        (i = P = _[5]),
        6 === _.length
          ? ((o = Math.sqrt(w * w + T * T)),
            (a = Math.sqrt(M * M + k * k)),
            (u = w || T ? Gt(T, w) * Wt : 0),
            (h = k || M ? Gt(k, M) * Wt + u : 0) &&
              (a *= Math.abs(Math.cos(h * Vt))),
            r.svg && ((n -= g - (g * w + m * k)), (i -= m - (g * T + m * M))))
          : ((L = _[6]),
            (z = _[7]),
            (A = _[8]),
            (D = _[9]),
            (R = _[10]),
            (F = _[11]),
            (n = _[12]),
            (i = _[13]),
            (s = _[14]),
            (l = (v = Gt(L, R)) * Wt),
            v &&
              ((E = S * (b = Math.cos(-v)) + A * (x = Math.sin(-v))),
              (O = P * b + D * x),
              (C = L * b + R * x),
              (A = S * -x + A * b),
              (D = P * -x + D * b),
              (R = L * -x + R * b),
              (F = z * -x + F * b),
              (S = E),
              (P = O),
              (L = C)),
            (c = (v = Gt(-k, R)) * Wt),
            v &&
              ((b = Math.cos(-v)),
              (F = M * (x = Math.sin(-v)) + F * b),
              (w = E = w * b - A * x),
              (T = O = T * b - D * x),
              (k = C = k * b - R * x)),
            (u = (v = Gt(T, w)) * Wt),
            v &&
              ((E = w * (b = Math.cos(v)) + T * (x = Math.sin(v))),
              (O = S * b + P * x),
              (T = T * b - w * x),
              (P = P * b - S * x),
              (w = E),
              (S = O)),
            l &&
              Math.abs(l) + Math.abs(u) > 359.9 &&
              ((l = u = 0), (c = 180 - c)),
            (o = _round$1(Math.sqrt(w * w + T * T + k * k))),
            (a = _round$1(Math.sqrt(P * P + L * L))),
            (v = Gt(S, P)),
            (h = Math.abs(v) > 2e-4 ? v * Wt : 0),
            (d = F ? 1 / (F < 0 ? -F : F) : 0)),
        r.svg &&
          ((E = t.getAttribute('transform')),
          (r.forceCSS =
            t.setAttribute('transform', '') || !_isNullTransform(ne(t, te))),
          E && t.setAttribute('transform', E))),
      Math.abs(h) > 90 &&
        Math.abs(h) < 270 &&
        (B
          ? ((o *= -1), (h += u <= 0 ? 180 : -180), (u += u <= 0 ? 180 : -180))
          : ((a *= -1), (h += h <= 0 ? 180 : -180))),
      (e = e || r.uncache),
      (r.x =
        n -
        ((r.xPercent =
          n &&
          ((!e && r.xPercent) ||
            (Math.round(t.offsetWidth / 2) === Math.round(-n) ? -50 : 0)))
          ? (t.offsetWidth * r.xPercent) / 100
          : 0) +
        q),
      (r.y =
        i -
        ((r.yPercent =
          i &&
          ((!e && r.yPercent) ||
            (Math.round(t.offsetHeight / 2) === Math.round(-i) ? -50 : 0)))
          ? (t.offsetHeight * r.yPercent) / 100
          : 0) +
        q),
      (r.z = s + q),
      (r.scaleX = _round$1(o)),
      (r.scaleY = _round$1(a)),
      (r.rotation = _round$1(u) + N),
      (r.rotationX = _round$1(l) + N),
      (r.rotationY = _round$1(c) + N),
      (r.skewX = h + N),
      (r.skewY = p + N),
      (r.transformPerspective = d + q),
      (r.zOrigin = parseFloat(X.split(' ')[2]) || (!e && r.zOrigin) || 0) &&
        (I[ee] = _firstTwoOnly(X)),
      (r.xOffset = r.yOffset = 0),
      (r.force3D = y.force3D),
      (r.renderTransform = r.svg
        ? _renderSVGTransforms
        : $t
        ? _renderCSSTransforms
        : _renderNon3DTransforms),
      (r.uncache = 0),
      r
    );
  },
  _firstTwoOnly = function (t) {
    return (t = t.split(' '))[0] + ' ' + t[1];
  },
  _addPxTranslate = function (t, e, r) {
    var n = getUnit(e);
    return _round$1(parseFloat(e) + parseFloat(ue(t, 'x', r + 'px', n))) + n;
  },
  _renderNon3DTransforms = function (t, e) {
    (e.z = '0px'),
      (e.rotationY = e.rotationX = '0deg'),
      (e.force3D = 0),
      _renderCSSTransforms(t, e);
  },
  pe = '0deg',
  de = '0px',
  ge = ') ',
  _renderCSSTransforms = function (t, e) {
    var r = e || this,
      n = r.xPercent,
      i = r.yPercent,
      s = r.x,
      o = r.y,
      a = r.z,
      u = r.rotation,
      l = r.rotationY,
      c = r.rotationX,
      h = r.skewX,
      p = r.skewY,
      d = r.scaleX,
      g = r.scaleY,
      m = r.transformPerspective,
      _ = r.force3D,
      v = r.target,
      y = r.zOrigin,
      b = '',
      x = ('auto' === _ && t && 1 !== t) || !0 === _;
    if (y && (c !== pe || l !== pe)) {
      var w,
        T = parseFloat(l) * Vt,
        k = Math.sin(T),
        M = Math.cos(T);
      (T = parseFloat(c) * Vt),
        (w = Math.cos(T)),
        (s = _addPxTranslate(v, s, k * w * -y)),
        (o = _addPxTranslate(v, o, -Math.sin(T) * -y)),
        (a = _addPxTranslate(v, a, M * w * -y + y));
    }
    m !== de && (b += 'perspective(' + m + ge),
      (n || i) && (b += 'translate(' + n + '%, ' + i + '%) '),
      (x || s !== de || o !== de || a !== de) &&
        (b +=
          a !== de || x
            ? 'translate3d(' + s + ', ' + o + ', ' + a + ') '
            : 'translate(' + s + ', ' + o + ge),
      u !== pe && (b += 'rotate(' + u + ge),
      l !== pe && (b += 'rotateY(' + l + ge),
      c !== pe && (b += 'rotateX(' + c + ge),
      (h === pe && p === pe) || (b += 'skew(' + h + ', ' + p + ge),
      (1 === d && 1 === g) || (b += 'scale(' + d + ', ' + g + ge),
      (v.style[te] = b || 'translate(0, 0)');
  },
  _renderSVGTransforms = function (t, e) {
    var r,
      n,
      i,
      s,
      o,
      a = e || this,
      u = a.xPercent,
      l = a.yPercent,
      c = a.x,
      h = a.y,
      p = a.rotation,
      d = a.skewX,
      g = a.skewY,
      m = a.scaleX,
      _ = a.scaleY,
      v = a.target,
      y = a.xOrigin,
      b = a.yOrigin,
      x = a.xOffset,
      w = a.yOffset,
      T = a.forceCSS,
      k = parseFloat(c),
      M = parseFloat(h);
    (p = parseFloat(p)),
      (d = parseFloat(d)),
      (g = parseFloat(g)) && ((d += g = parseFloat(g)), (p += g)),
      p || d
        ? ((p *= Vt),
          (d *= Vt),
          (r = Math.cos(p) * m),
          (n = Math.sin(p) * m),
          (i = Math.sin(p - d) * -_),
          (s = Math.cos(p - d) * _),
          d &&
            ((g *= Vt),
            (o = Math.tan(d - g)),
            (i *= o = Math.sqrt(1 + o * o)),
            (s *= o),
            g &&
              ((o = Math.tan(g)), (r *= o = Math.sqrt(1 + o * o)), (n *= o))),
          (r = _round$1(r)),
          (n = _round$1(n)),
          (i = _round$1(i)),
          (s = _round$1(s)))
        : ((r = m), (s = _), (n = i = 0)),
      ((k && !~(c + '').indexOf('px')) || (M && !~(h + '').indexOf('px'))) &&
        ((k = ue(v, 'x', c, 'px')), (M = ue(v, 'y', h, 'px'))),
      (y || b || x || w) &&
        ((k = _round$1(k + y - (y * r + b * i) + x)),
        (M = _round$1(M + b - (y * n + b * s) + w))),
      (u || l) &&
        ((o = v.getBBox()),
        (k = _round$1(k + (u / 100) * o.width)),
        (M = _round$1(M + (l / 100) * o.height))),
      (o =
        'matrix(' + r + ',' + n + ',' + i + ',' + s + ',' + k + ',' + M + ')'),
      v.setAttribute('transform', o),
      T && (v.style[te] = o);
  },
  _addRotationalPropTween = function (t, e, r, n, i) {
    var s,
      o,
      a = 360,
      u = _isString$1(i),
      l = parseFloat(i) * (u && ~i.indexOf('rad') ? Wt : 1) - n,
      c = n + l + 'deg';
    return (
      u &&
        ('short' === (s = i.split('_')[1]) &&
          (l %= a) !== l % 180 &&
          (l += l < 0 ? a : -360),
        'cw' === s && l < 0
          ? (l = ((l + 36e9) % a) - ~~(l / a) * a)
          : 'ccw' === s && l > 0 && (l = ((l - 36e9) % a) - ~~(l / a) * a)),
      (t._pt = o = new Tt(t._pt, e, r, n, l, _renderPropWithEnd)),
      (o.e = c),
      (o.u = 'deg'),
      t._props.push(r),
      o
    );
  },
  _assign = function (t, e) {
    for (var r in e) t[r] = e[r];
    return t;
  },
  _addRawTransformPTs = function (t, e, r) {
    var n,
      i,
      s,
      o,
      a,
      u,
      l,
      c = _assign({}, r._gsap),
      h = r.style;
    for (i in (c.svg
      ? ((s = r.getAttribute('transform')),
        r.setAttribute('transform', ''),
        (h[te] = e),
        (n = _parseTransform(r, 1)),
        _removeProperty(r, te),
        r.setAttribute('transform', s))
      : ((s = getComputedStyle(r)[te]),
        (h[te] = e),
        (n = _parseTransform(r, 1)),
        (h[te] = s)),
    jt))
      (s = c[i]) !== (o = n[i]) &&
        'perspective,force3D,transformOrigin,svgOrigin'.indexOf(i) < 0 &&
        ((a = getUnit(s) !== (l = getUnit(o)) ? ue(r, i, s, l) : parseFloat(s)),
        (u = parseFloat(o)),
        (t._pt = new Tt(t._pt, n, i, a, u - a, _renderCSSProp)),
        (t._pt.u = l || 0),
        t._props.push(i));
    _assign(n, c);
  };
_forEachName('padding,margin,Width,Radius', function (t, e) {
  var r = 'Top',
    n = 'Right',
    i = 'Bottom',
    s = 'Left',
    o = (e < 3 ? [r, n, i, s] : [r + s, r + n, i + n, i + s]).map(function (r) {
      return e < 2 ? t + r : 'border' + r + t;
    });
  ce[e > 1 ? 'border' + t : t] = function (t, e, r, n, i) {
    var s, a;
    if (arguments.length < 4)
      return (
        (s = o.map(function (e) {
          return _get(t, e, r);
        })),
        5 === (a = s.join(' ')).split(s[0]).length ? s[0] : a
      );
    (s = (n + '').split(' ')),
      (a = {}),
      o.forEach(function (t, e) {
        return (a[t] = s[e] = s[e] || s[((e - 1) / 2) | 0]);
      }),
      t.init(e, a, i);
  };
});
var me,
  _e,
  ve,
  ye = {
    name: 'css',
    register: _initCore$2,
    targetTest: function (t) {
      return t.style && t.nodeType;
    },
    init: function (t, e, r, n, i) {
      var s,
        o,
        a,
        u,
        l,
        c,
        h,
        p,
        d,
        g,
        m,
        _,
        v,
        b,
        x,
        w,
        T,
        k,
        M,
        S,
        P = this._props,
        E = t.style,
        O = r.vars.startAt;
      for (h in (Yt || _initCore$2(),
      (this.styles = this.styles || _getStyleSaver(t)),
      (w = this.styles.props),
      (this.tween = r),
      e))
        if (
          'autoRound' !== h &&
          ((o = e[h]), !j[h] || !_checkPlugin(h, e, r, n, t, i))
        )
          if (
            ((l = typeof o),
            (c = ce[h]),
            'function' === l && (l = typeof (o = o.call(r, n, t, i))),
            'string' === l && ~o.indexOf('random(') && (o = _replaceRandom(o)),
            c)
          )
            c(this, t, h, o, r) && (x = 1);
          else if ('--' === h.substr(0, 2))
            (s = (getComputedStyle(t).getPropertyValue(h) + '').trim()),
              (o += ''),
              (ot.lastIndex = 0),
              ot.test(s) || ((p = getUnit(s)), (d = getUnit(o))),
              d ? p !== d && (s = ue(t, h, s, d) + d) : p && (o += p),
              this.add(E, 'setProperty', s, o, n, i, 0, 0, h),
              P.push(h),
              w.push(h, 0, E[h]);
          else if ('undefined' !== l) {
            if (
              (O && h in O
                ? ((s =
                    'function' == typeof O[h] ? O[h].call(r, n, t, i) : O[h]),
                  _isString$1(s) &&
                    ~s.indexOf('random(') &&
                    (s = _replaceRandom(s)),
                  getUnit(s + '') ||
                    'auto' === s ||
                    (s += y.units[h] || getUnit(_get(t, h)) || ''),
                  '=' === (s + '').charAt(1) && (s = _get(t, h)))
                : (s = _get(t, h)),
              (u = parseFloat(s)),
              (g = 'string' === l && '=' === o.charAt(1) && o.substr(0, 2)) &&
                (o = o.substr(2)),
              (a = parseFloat(o)),
              h in Jt &&
                ('autoAlpha' === h &&
                  (1 === u &&
                    'hidden' === _get(t, 'visibility') &&
                    a &&
                    (u = 0),
                  w.push('visibility', 0, E.visibility),
                  _addNonTweeningPT(
                    this,
                    E,
                    'visibility',
                    u ? 'inherit' : 'hidden',
                    a ? 'inherit' : 'hidden',
                    !a
                  )),
                'scale' !== h &&
                  'transform' !== h &&
                  ~(h = Jt[h]).indexOf(',') &&
                  (h = h.split(',')[0])),
              (m = h in jt))
            )
              if (
                (this.styles.save(h),
                _ ||
                  (((v = t._gsap).renderTransform && !e.parseTransform) ||
                    _parseTransform(t, e.parseTransform),
                  (b = !1 !== e.smoothOrigin && v.smooth),
                  ((_ = this._pt =
                    new Tt(
                      this._pt,
                      E,
                      te,
                      0,
                      1,
                      v.renderTransform,
                      v,
                      0,
                      -1
                    )).dep = 1)),
                'scale' === h)
              )
                (this._pt = new Tt(
                  this._pt,
                  v,
                  'scaleY',
                  v.scaleY,
                  (g ? _parseRelative(v.scaleY, g + a) : a) - v.scaleY || 0,
                  _renderCSSProp
                )),
                  (this._pt.u = 0),
                  P.push('scaleY', h),
                  (h += 'X');
              else {
                if ('transformOrigin' === h) {
                  w.push(ee, 0, E[ee]),
                    (k = void 0),
                    (M = void 0),
                    (S = void 0),
                    (k = (T = o).split(' ')),
                    (M = k[0]),
                    (S = k[1] || '50%'),
                    ('top' !== M &&
                      'bottom' !== M &&
                      'left' !== S &&
                      'right' !== S) ||
                      ((T = M), (M = S), (S = T)),
                    (k[0] = le[M] || M),
                    (k[1] = le[S] || S),
                    (o = k.join(' ')),
                    v.svg
                      ? _applySVGOrigin(t, o, 0, b, 0, this)
                      : ((d = parseFloat(o.split(' ')[2]) || 0) !== v.zOrigin &&
                          _addNonTweeningPT(this, v, 'zOrigin', v.zOrigin, d),
                        _addNonTweeningPT(
                          this,
                          E,
                          h,
                          _firstTwoOnly(s),
                          _firstTwoOnly(o)
                        ));
                  continue;
                }
                if ('svgOrigin' === h) {
                  _applySVGOrigin(t, o, 1, b, 0, this);
                  continue;
                }
                if (h in he) {
                  _addRotationalPropTween(
                    this,
                    v,
                    h,
                    u,
                    g ? _parseRelative(u, g + o) : o
                  );
                  continue;
                }
                if ('smoothOrigin' === h) {
                  _addNonTweeningPT(this, v, 'smooth', v.smooth, o);
                  continue;
                }
                if ('force3D' === h) {
                  v[h] = o;
                  continue;
                }
                if ('transform' === h) {
                  _addRawTransformPTs(this, o, t);
                  continue;
                }
              }
            else h in E || (h = _checkPropPrefix(h) || h);
            if (
              m ||
              ((a || 0 === a) && (u || 0 === u) && !Kt.test(o) && h in E)
            )
              a || (a = 0),
                (p = (s + '').substr((u + '').length)) !==
                  (d = getUnit(o) || (h in y.units ? y.units[h] : p)) &&
                  (u = ue(t, h, s, d)),
                (this._pt = new Tt(
                  this._pt,
                  m ? v : E,
                  h,
                  u,
                  (g ? _parseRelative(u, g + a) : a) - u,
                  m || ('px' !== d && 'zIndex' !== h) || !1 === e.autoRound
                    ? _renderCSSProp
                    : _renderRoundedCSSProp
                )),
                (this._pt.u = d || 0),
                p !== d &&
                  '%' !== d &&
                  ((this._pt.b = s),
                  (this._pt.r = _renderCSSPropWithBeginning));
            else if (h in E)
              _tweenComplexCSSString.call(this, t, h, s, g ? g + o : o);
            else if (h in t) this.add(t, h, s || t[h], g ? g + o : o, n, i);
            else if ('parseTransform' !== h) continue;
            m || (h in E ? w.push(h, 0, E[h]) : w.push(h, 1, s || t[h])),
              P.push(h);
          }
      x && _sortPropTweensByPriority(this);
    },
    render: function (t, e) {
      if (e.tween._time || !Ut())
        for (var r = e._pt; r; ) r.r(t, r.d), (r = r._next);
      else e.styles.revert();
    },
    get: _get,
    aliases: Jt,
    getSetter: function (t, e, r) {
      var n = Jt[e];
      return (
        n && n.indexOf(',') < 0 && (e = n),
        e in jt && e !== ee && (t._gsap.x || _get(t, 'x'))
          ? r && Ht === r
            ? 'scale' === e
              ? _setterScale
              : _setterTransform
            : (Ht = r || {}) &&
              ('scale' === e
                ? _setterScaleWithRender
                : _setterTransformWithRender)
          : t.style && !_isUndefined(t.style[e])
          ? _setterCSSStyle
          : ~e.indexOf('-')
          ? _setterCSSProp
          : _getSetter(t, e)
      );
    },
    core: { _removeProperty: _removeProperty, _getMatrix: _getMatrix },
  };
(Dt.utils.checkPrefix = _checkPropPrefix),
  (Dt.core.getStyleSaver = _getStyleSaver),
  (ve = _forEachName(
    (me = 'x,y,z,scale,scaleX,scaleY,xPercent,yPercent') +
      ',' +
      (_e = 'rotation,rotationX,rotationY,skewX,skewY') +
      ',transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective',
    function (t) {
      jt[t] = 1;
    }
  )),
  _forEachName(_e, function (t) {
    (y.units[t] = 'deg'), (he[t] = 1);
  }),
  (Jt[ve[13]] = me + ',' + _e),
  _forEachName(
    '0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY',
    function (t) {
      var e = t.split(':');
      Jt[e[1]] = ve[e[0]];
    }
  ),
  _forEachName(
    'x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective',
    function (t) {
      y.units[t] = 'px';
    }
  ),
  Dt.registerPlugin(ye);
var be = Dt.registerPlugin(ye) || Dt;
be.core.Tween;
/*!
 * EasePack 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var xe,
  we,
  _getGSAP$2 = function () {
    return (
      xe ||
      ('undefined' != typeof window &&
        (xe = window.gsap) &&
        xe.registerPlugin &&
        xe)
    );
  },
  _boolean = function (t, e) {
    return !!(void 0 === t ? e : t && !~(t + '').indexOf('false'));
  },
  _initCore$1 = function (t) {
    if ((xe = t || _getGSAP$2())) {
      we = xe.registerEase;
      var e,
        r = xe.parseEase(),
        createConfig = function (t) {
          return function (e) {
            var r = 0.5 + e / 2;
            t.config = function (e) {
              return t(2 * (1 - e) * e * r + e * e);
            };
          };
        };
      for (e in r) r[e].config || createConfig(r[e]);
      for (e in (we('slow', Te), we('expoScale', ke), we('rough', Me), Se))
        'version' !== e && xe.core.globals(e, Se[e]);
    }
  },
  _createSlowMo = function (t, e, r) {
    var n = (t = Math.min(1, t || 0.7)) < 1 ? (e || 0 === e ? e : 0.7) : 0,
      i = (1 - t) / 2,
      s = i + t,
      o = _boolean(r);
    return function (t) {
      var e = t + (0.5 - t) * n;
      return t < i
        ? o
          ? 1 - (t = 1 - t / i) * t
          : e - (t = 1 - t / i) * t * t * t * e
        : t > s
        ? o
          ? 1 === t
            ? 0
            : 1 - (t = (t - s) / i) * t
          : e + (t - e) * (t = (t - s) / i) * t * t * t
        : o
        ? 1
        : e;
    };
  },
  _createExpoScale = function (t, e, r) {
    var n = Math.log(e / t),
      i = e - t;
    return (
      r && (r = xe.parseEase(r)),
      function (e) {
        return (t * Math.exp(n * (r ? r(e) : e)) - t) / i;
      }
    );
  },
  EasePoint = function (t, e, r) {
    (this.t = t),
      (this.v = e),
      r &&
        ((this.next = r),
        (r.prev = this),
        (this.c = r.v - e),
        (this.gap = r.t - t));
  },
  _createRoughEase = function (t) {
    'object' != typeof t && (t = { points: +t || 20 });
    for (
      var e,
        r,
        n,
        i,
        s,
        o,
        a,
        u = t.taper || 'none',
        l = [],
        c = 0,
        h = 0 | (+t.points || 20),
        p = h,
        d = _boolean(t.randomize, !0),
        g = _boolean(t.clamp),
        m = xe ? xe.parseEase(t.template) : 0,
        _ = 0.4 * (+t.strength || 1);
      --p > -1;

    )
      (e = d ? Math.random() : (1 / h) * p),
        (r = m ? m(e) : e),
        (n =
          'none' === u
            ? _
            : 'out' === u
            ? (i = 1 - e) * i * _
            : 'in' === u
            ? e * e * _
            : e < 0.5
            ? (i = 2 * e) * i * 0.5 * _
            : (i = 2 * (1 - e)) * i * 0.5 * _),
        d
          ? (r += Math.random() * n - 0.5 * n)
          : p % 2
          ? (r += 0.5 * n)
          : (r -= 0.5 * n),
        g && (r > 1 ? (r = 1) : r < 0 && (r = 0)),
        (l[c++] = { x: e, y: r });
    for (
      l.sort(function (t, e) {
        return t.x - e.x;
      }),
        o = new EasePoint(1, 1, null),
        p = h;
      p--;

    )
      (s = l[p]), (o = new EasePoint(s.x, s.y, o));
    return (
      (a = new EasePoint(0, 0, o.t ? o : o.next)),
      function (t) {
        var e = a;
        if (t > e.t) {
          for (; e.next && t >= e.t; ) e = e.next;
          e = e.prev;
        } else for (; e.prev && t <= e.t; ) e = e.prev;
        return (a = e), e.v + ((t - e.t) / e.gap) * e.c;
      }
    );
  },
  Te = _createSlowMo(0.7);
(Te.ease = Te), (Te.config = _createSlowMo);
var ke = _createExpoScale(1, 2);
ke.config = _createExpoScale;
var Me = _createRoughEase();
(Me.ease = Me), (Me.config = _createRoughEase);
var Se = { SlowMo: Te, RoughEase: Me, ExpoScaleEase: ke };
for (var Pe in Se) (Se[Pe].register = _initCore$1), (Se[Pe].version = '3.12.5');
_getGSAP$2() && xe.registerPlugin(Te);
const _getInt$2 = (t, e) => parseInt(t.replace(e, '')),
  _getFloat$3 = (t, e) => parseFloat(t.replace(e, '')),
  _getInt$1 = (t, e) => parseInt(t.replace(e, '')),
  _getFloat$2 = (t, e) => parseFloat(t.replace(e, '')),
  _getInt = (t, e) => parseInt(t.replace(e, '')),
  _getFloat$1 = (t, e) => parseFloat(t.replace(e, '')),
  collectThumbnailProps = (t, e) => {
    const r = {},
      n = {},
      i = {},
      {
        backConfig: s,
        duration: o,
        elasticConfig: a,
        scaleDownFrom: u,
        scrub: l,
        scrubEnd: c,
        slowMoConfig: h,
        textAmountTime: p,
        textDelayTime: d,
        coverColor: g,
        moveDistance: m,
        thumbnailDelayTime: _,
        thumbnailDuration: v,
      } = e;
    switch (!0) {
      case /^root-margin.*$/.test(t): {
        const e = _getInt(t, 'root-margin');
        i.start = `top ${e}%`;
        break;
      }
      case /^alpha.*$/.test(t): {
        const e = _getInt(t, 'alpha') / 100;
        r.autoAlpha = 1 * e;
        break;
      }
      case /^duration.*$/.test(t): {
        const e = _getFloat$1(t, 'duration');
        n.duration = o * e;
        break;
      }
      case /^delay.*$/.test(t): {
        const e = _getFloat$1(t, 'delay');
        n.delay = o * e;
        break;
      }
      case /^thumbnail-duration.*$/.test(t): {
        const e = _getFloat$1(t, 'thumbnail-duration') || 1;
        n.duration = v * e;
        break;
      }
      case /^thumbnail-delay.*$/.test(t): {
        const e = _getFloat$1(t, 'thumbnail-delay') || 1;
        n.delay = _ * e;
        break;
      }
      case /.*/.test(t):
        switch (t) {
          case 'fade':
            (r.autoAlpha = 100), (n.autoAlpha = 0);
            break;
          case 'linear':
            n.ease = Rt.easeNone;
            break;
          case 'back':
            n.ease = Ft.easeOut.config(s);
            break;
          case 'bounce':
            n.ease = It.easeOut;
            break;
          case 'elastic':
            n.ease = zt.easeOut.config(a[0], a[1]);
            break;
          case 'stepped':
            n.ease = Lt.config(2);
            break;
          case 'slowMo':
            n.ease = Te.ease.config(h[0], h[1], !1);
            break;
          case 'scrub':
            (i.scrub = l), (i.end = c);
            break;
          case 'pin':
            (i.pin = !0), (i.pinSpacing = !1);
            break;
          case 'marker':
            i.markers = !0;
            break;
          case 'repeat':
            n.repeat = -1;
            break;
          case 'cover':
            (r.autoAlpha = 1),
              (r.backgroundColor = g),
              (n.x = '100%'),
              (n.autoAlpha = 1),
              (n.duration = v),
              (n.ease = Rt.easeNone);
        }
    }
    return { fromProps: r, toProps: n, staggerProps: {}, triggerProps: i };
  },
  mergeProps = (t, e) => {
    const r = ((t, e) => {
        const r = {},
          n = {},
          i = {},
          {
            backConfig: s,
            duration: o,
            elasticConfig: a,
            scrub: u,
            scrubEnd: l,
            slowMoConfig: c,
            textAmountTime: h,
            textDelayTime: p,
            thumbnailDelayTime: d,
            thumbnailDuration: g,
          } = e;
        switch (!0) {
          case /^root-margin.*$/.test(t): {
            const e = _getInt$2(t, 'root-margin');
            i.start = `top ${e}%`;
            break;
          }
          case /^alpha.*$/.test(t): {
            const e = _getInt$2(t, 'alpha') / 100;
            r.autoAlpha = 1 * e;
            break;
          }
          case /^duration.*$/.test(t): {
            const e = _getFloat$3(t, 'duration');
            n.duration = o * e;
            break;
          }
          case /^delay.*$/.test(t): {
            const e = _getFloat$3(t, 'delay');
            n.delay = o * e;
            break;
          }
          case /.*/.test(t):
            switch (t) {
              case 'fade':
                (r.autoAlpha = 100), (n.autoAlpha = 0);
                break;
              case 'linear':
                n.ease = Rt.easeNone;
                break;
              case 'back':
                n.ease = Ft.easeOut.config(s);
                break;
              case 'bounce':
                n.ease = It.easeOut;
                break;
              case 'elastic':
                n.ease = zt.easeOut.config(a[0], a[1]);
                break;
              case 'stepped':
                n.ease = Lt.config(2);
                break;
              case 'slowMo':
                n.ease = Te.ease.config(c[0], c[1], !1);
                break;
              case 'scrub':
                (i.scrub = u), (i.end = l);
                break;
              case 'pin':
                (i.pin = !0), (i.pinSpacing = !1);
                break;
              case 'marker':
                i.markers = !0;
                break;
              case 'repeat':
                n.repeat = -1;
            }
        }
        return { fromProps: r, toProps: n, staggerProps: {}, triggerProps: i };
      })(t, e),
      n = ((t, e) => {
        const r = {},
          n = {},
          i = {};
        switch (t) {
          case /^textDelayTime.*$/.test(t): {
            const e = _getFloat(t, 'textDelayTime');
            i.each = e / 1e3;
            break;
          }
          case 'shuffle':
            i.from = 'random';
            break;
          case 'center':
            i.from = 'center';
            break;
          case 'end':
            i.from = 'end';
            break;
          case 'edges':
            i.from = 'edges';
            break;
          case 'amount':
            i.amount = e.textAmountTime;
            break;
          case 'whirl-wind':
            (r.transformOrigin = '150px center'),
              (r.rotation = 360),
              (n.duration = 1);
            break;
          case 'whirl-wind2':
            (r.transformOrigin = '150px center'),
              (r.rotation = 720),
              (n.duration = 1);
            break;
          case 'typewriter':
            (r.scale = 5),
              (n.ease = Lt.config(2)),
              (i.each = 7 * e.textDelayTime);
        }
        return { fromProps: r, toProps: n, staggerProps: i, triggerProps: {} };
      })(t, e),
      i = ((t, e) => {
        const r = {},
          n = {},
          i = {},
          { moveDistance: s } = e;
        switch (!0) {
          case /^rotate-radius.*$/.test(t): {
            const e = _getInt$1(t, 'rotate-radius');
            r.transformOrigin = `${e}px center`;
            break;
          }
          case /^rotateX.*$/.test(t): {
            const e = _getInt$1(t, 'rotateX') || 360;
            r.rotationX = e;
            break;
          }
          case /^rotateY.*$/.test(t): {
            const e = _getInt$1(t, 'rotateY') || 360;
            r.rotationY = e;
            break;
          }
          case /^rotate.*$/.test(t): {
            const e = _getInt$1(t, 'rotate') || 360;
            r.rotation = e;
            break;
          }
          case /^move-y.*$/.test(t): {
            const e = _getInt$1(t, 'move-y') || s;
            r.y = e;
            break;
          }
          case /^move-x.*$/.test(t): {
            const e = _getInt$1(t, 'move-x') || s;
            r.x = e;
            break;
          }
          case /^box-move-y.*$/.test(t): {
            const e = _getFloat$2(t, 'box-move-y') || 1;
            r.y = 100 * e + '%';
            break;
          }
          case /^box-move-x.*$/.test(t): {
            const e = _getFloat$2(t, 'box-move-x') || 1;
            r.x = 100 * e + '%';
            break;
          }
          case /^leave-.*$/.test(t): {
            (r.autoAlpha = 100), (i.scrub = e.scrub);
            const o = t.replace('leave-', '');
            switch (!0) {
              case /^y.*$/.test(o): {
                const t = _getInt$1(o, 'y') || s;
                n.y = t;
                break;
              }
              case /^x.*$/.test(o): {
                const t = _getInt$1(o, 'x') || s;
                n.x = t;
                break;
              }
              case /^box-y.*$/.test(o): {
                const t = _getFloat$2(o, 'box-y') || 1;
                n.y = 100 * t + '%';
                break;
              }
              case /^box-x.*$/.test(o): {
                const t = _getFloat$2(o, 'box-x') || 1;
                n.x = 100 * t + '%';
                break;
              }
              case /^horizontal-left.*$/.test(o):
                n.x = '-100vw';
                break;
              case /^horizontal.*$/.test(o):
                n.x = '100vw';
                break;
              case /^vertical-down.*$/.test(o):
                n.y = '100vh';
                break;
              case /^vertical.*$/.test(o):
                n.y = '-100vh';
            }
            break;
          }
          case /^scale.*$/.test(t): {
            const n = _getFloat$2(t, 'scale') || e.scaleDownFrom;
            r.scale = n;
            break;
          }
          case /.*/.test(t):
            switch (t) {
              case 'vertical':
              case 'vertical-down':
                r.y = '-100vh';
                break;
              case 'vertical-up':
                r.y = '100vh';
                break;
              case 'horizontal':
              case 'horizontal-left':
                r.x = '100vw';
                break;
              case 'horizontal-right':
                r.x = '-100vw';
                break;
              case 'standup':
                (r.rotationX = 90),
                  (r.transformOrigin = 'bottom'),
                  (n.rotationX = 0);
                break;
              case 'hang-down':
                (r.rotationX = 90),
                  (r.transformOrigin = 'top'),
                  (n.rotationX = 0);
                break;
              case 'blur':
                (r.autoAlpha = 100),
                  (r.filter = 'blur(4px)'),
                  (n.filter = 'blur(0)');
            }
        }
        return { fromProps: r, toProps: n, staggerProps: {}, triggerProps: i };
      })(t, e),
      s = collectThumbnailProps(t, e);
    return {
      fromProps: {
        ...r.fromProps,
        ...n.fromProps,
        ...i.fromProps,
        ...s.fromProps,
      },
      toProps: { ...r.toProps, ...n.toProps, ...i.toProps, ...s.toProps },
      staggerProps: {
        ...r.staggerProps,
        ...n.staggerProps,
        ...i.staggerProps,
        ...s.staggerProps,
      },
      triggerProps: {
        ...r.triggerProps,
        ...n.triggerProps,
        ...i.triggerProps,
        ...s.triggerProps,
      },
    };
  },
  getProps = (t, e) => {
    const { textDelayTime: r, rootMargin: n, initialTransparency: i } = e,
      s = {
        fromProps: { autoAlpha: i },
        staggerProps: { each: r },
        triggerProps: { start: n },
      };
    return Array.from(t.classList).reduce((t, r) => {
      const n = mergeProps(r, e);
      return (
        Object.keys(n).forEach(e => {
          t[e] = { ...t[e], ...n[e] };
        }),
        t
      );
    }, s);
  };
function _createClass(t, e, r) {
  return (
    e &&
      (function (t, e) {
        for (var r = 0; r < e.length; r++) {
          var n = e[r];
          (n.enumerable = n.enumerable || !1),
            (n.configurable = !0),
            'value' in n && (n.writable = !0),
            Object.defineProperty(t, n.key, n);
        }
      })(t.prototype, e),
    t
  );
}
/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var Ee,
  Oe,
  Ce,
  Ae,
  De,
  Re,
  ze,
  Fe,
  Le,
  Ie,
  Be,
  qe,
  Ne,
  _getGSAP$1 = function () {
    return (
      Ee ||
      ('undefined' != typeof window &&
        (Ee = window.gsap) &&
        Ee.registerPlugin &&
        Ee)
    );
  },
  Ye = 1,
  Xe = [],
  He = [],
  Ue = [],
  $e = Date.now,
  _bridge = function (t, e) {
    return e;
  },
  _getProxyProp = function (t, e) {
    return ~Ue.indexOf(t) && Ue[Ue.indexOf(t) + 1][e];
  },
  _isViewport$1 = function (t) {
    return !!~Ie.indexOf(t);
  },
  _addListener$1 = function (t, e, r, n, i) {
    return t.addEventListener(e, r, { passive: !1 !== n, capture: !!i });
  },
  _removeListener$1 = function (t, e, r, n) {
    return t.removeEventListener(e, r, !!n);
  },
  je = 'scrollLeft',
  We = 'scrollTop',
  _onScroll$1 = function () {
    return (Be && Be.isPressed) || He.cache++;
  },
  _scrollCacheFunc = function (t, e) {
    var r = function cachingFunc(r) {
      if (r || 0 === r) {
        Ye && (Ce.history.scrollRestoration = 'manual');
        var n = Be && Be.isPressed;
        (r = cachingFunc.v = Math.round(r) || (Be && Be.iOS ? 1 : 0)),
          t(r),
          (cachingFunc.cacheID = He.cache),
          n && _bridge('ss', r);
      } else
        (e || He.cache !== cachingFunc.cacheID || _bridge('ref')) &&
          ((cachingFunc.cacheID = He.cache), (cachingFunc.v = t()));
      return cachingFunc.v + cachingFunc.offset;
    };
    return (r.offset = 0), t && r;
  },
  Ve = {
    s: je,
    p: 'left',
    p2: 'Left',
    os: 'right',
    os2: 'Right',
    d: 'width',
    d2: 'Width',
    a: 'x',
    sc: _scrollCacheFunc(function (t) {
      return arguments.length
        ? Ce.scrollTo(t, Ge.sc())
        : Ce.pageXOffset || Ae[je] || De[je] || Re[je] || 0;
    }),
  },
  Ge = {
    s: We,
    p: 'top',
    p2: 'Top',
    os: 'bottom',
    os2: 'Bottom',
    d: 'height',
    d2: 'Height',
    a: 'y',
    op: Ve,
    sc: _scrollCacheFunc(function (t) {
      return arguments.length
        ? Ce.scrollTo(Ve.sc(), t)
        : Ce.pageYOffset || Ae[We] || De[We] || Re[We] || 0;
    }),
  },
  _getTarget = function (t, e) {
    return (
      ((e && e._ctx && e._ctx.selector) || Ee.utils.toArray)(t)[0] ||
      ('string' == typeof t && !1 !== Ee.config().nullTargetWarn
        ? void 0
        : null)
    );
  },
  _getScrollFunc = function (t, e) {
    var r = e.s,
      n = e.sc;
    _isViewport$1(t) && (t = Ae.scrollingElement || De);
    var i = He.indexOf(t),
      s = n === Ge.sc ? 1 : 2;
    !~i && (i = He.push(t) - 1),
      He[i + s] || _addListener$1(t, 'scroll', _onScroll$1);
    var o = He[i + s],
      a =
        o ||
        (He[i + s] =
          _scrollCacheFunc(_getProxyProp(t, r), !0) ||
          (_isViewport$1(t)
            ? n
            : _scrollCacheFunc(function (e) {
                return arguments.length ? (t[r] = e) : t[r];
              })));
    return (
      (a.target = t),
      o || (a.smooth = 'smooth' === Ee.getProperty(t, 'scrollBehavior')),
      a
    );
  },
  _getVelocityProp = function (t, e, r) {
    var n = t,
      i = t,
      s = $e(),
      o = s,
      a = e || 50,
      u = Math.max(500, 3 * a),
      update = function (t, e) {
        var u = $e();
        e || u - s > a
          ? ((i = n), (n = t), (o = s), (s = u))
          : r
          ? (n += t)
          : (n = i + ((t - i) / (u - o)) * (s - o));
      };
    return {
      update: update,
      reset: function () {
        (i = n = r ? 0 : n), (o = s = 0);
      },
      getVelocity: function (t) {
        var e = o,
          a = i,
          l = $e();
        return (
          (t || 0 === t) && t !== n && update(t),
          s === o || l - o > u
            ? 0
            : ((n + (r ? a : -a)) / ((r ? l : s) - e)) * 1e3
        );
      },
    };
  },
  _getEvent = function (t, e) {
    return (
      e && !t._gsapAllow && t.preventDefault(),
      t.changedTouches ? t.changedTouches[0] : t
    );
  },
  _getAbsoluteMax = function (t) {
    var e = Math.max.apply(Math, t),
      r = Math.min.apply(Math, t);
    return Math.abs(e) >= Math.abs(r) ? e : r;
  },
  _setScrollTrigger = function () {
    var t, e, r, n;
    (Le = Ee.core.globals().ScrollTrigger) &&
      Le.core &&
      ((t = Le.core),
      (e = t.bridge || {}),
      (r = t._scrollers),
      (n = t._proxies),
      r.push.apply(r, He),
      n.push.apply(n, Ue),
      (He = r),
      (Ue = n),
      (_bridge = function (t, r) {
        return e[t](r);
      }));
  },
  _initCore = function (t) {
    return (
      (Ee = t || _getGSAP$1()),
      !Oe &&
        Ee &&
        'undefined' != typeof document &&
        document.body &&
        ((Ce = window),
        (Ae = document),
        (De = Ae.documentElement),
        (Re = Ae.body),
        (Ie = [Ce, Ae, De, Re]),
        Ee.utils.clamp,
        (Ne = Ee.core.context || function () {}),
        (Fe = 'onpointerenter' in Re ? 'pointer' : 'mouse'),
        (ze = Qe.isTouch =
          Ce.matchMedia &&
          Ce.matchMedia('(hover: none), (pointer: coarse)').matches
            ? 1
            : 'ontouchstart' in Ce ||
              navigator.maxTouchPoints > 0 ||
              navigator.msMaxTouchPoints > 0
            ? 2
            : 0),
        (qe = Qe.eventTypes =
          (
            'ontouchstart' in De
              ? 'touchstart,touchmove,touchcancel,touchend'
              : 'onpointerdown' in De
              ? 'pointerdown,pointermove,pointercancel,pointerup'
              : 'mousedown,mousemove,mouseup,mouseup'
          ).split(',')),
        setTimeout(function () {
          return (Ye = 0);
        }, 500),
        _setScrollTrigger(),
        (Oe = 1)),
      Oe
    );
  };
(Ve.op = Ge), (He.cache = 0);
var Qe = (function () {
  function Observer(t) {
    this.init(t);
  }
  return (
    (Observer.prototype.init = function (t) {
      Oe || _initCore(Ee), Le || _setScrollTrigger();
      var e = t.tolerance,
        r = t.dragMinimum,
        n = t.type,
        i = t.target,
        s = t.lineHeight,
        o = t.debounce,
        a = t.preventDefault,
        u = t.onStop,
        l = t.onStopDelay,
        c = t.ignore,
        h = t.wheelSpeed,
        p = t.event,
        d = t.onDragStart,
        g = t.onDragEnd,
        m = t.onDrag,
        _ = t.onPress,
        v = t.onRelease,
        y = t.onRight,
        b = t.onLeft,
        x = t.onUp,
        w = t.onDown,
        T = t.onChangeX,
        k = t.onChangeY,
        M = t.onChange,
        S = t.onToggleX,
        P = t.onToggleY,
        E = t.onHover,
        O = t.onHoverEnd,
        C = t.onMove,
        A = t.ignoreCheck,
        D = t.isNormalizer,
        R = t.onGestureStart,
        z = t.onGestureEnd,
        F = t.onWheel,
        L = t.onEnable,
        I = t.onDisable,
        B = t.onClick,
        q = t.scrollSpeed,
        N = t.capture,
        Y = t.allowClicks,
        X = t.lockAxis,
        H = t.onLockAxis;
      (this.target = i = _getTarget(i) || De),
        (this.vars = t),
        c && (c = Ee.utils.toArray(c)),
        (e = e || 1e-9),
        (r = r || 0),
        (h = h || 1),
        (q = q || 1),
        (n = n || 'wheel,touch,pointer'),
        (o = !1 !== o),
        s || (s = parseFloat(Ce.getComputedStyle(Re).lineHeight) || 22);
      var U,
        $,
        j,
        W,
        V,
        G,
        Q,
        Z = this,
        K = 0,
        J = 0,
        tt = t.passive || !a,
        et = _getScrollFunc(i, Ve),
        rt = _getScrollFunc(i, Ge),
        nt = et(),
        it = rt(),
        st =
          ~n.indexOf('touch') &&
          !~n.indexOf('pointer') &&
          'pointerdown' === qe[0],
        ot = _isViewport$1(i),
        at = i.ownerDocument || Ae,
        ut = [0, 0, 0],
        lt = [0, 0, 0],
        ct = 0,
        clickCapture = function () {
          return (ct = $e());
        },
        _ignoreCheck = function (t, e) {
          return (
            ((Z.event = t) && c && ~c.indexOf(t.target)) ||
            (e && st && 'touch' !== t.pointerType) ||
            (A && A(t, e))
          );
        },
        update = function () {
          var t = (Z.deltaX = _getAbsoluteMax(ut)),
            r = (Z.deltaY = _getAbsoluteMax(lt)),
            n = Math.abs(t) >= e,
            i = Math.abs(r) >= e;
          M && (n || i) && M(Z, t, r, ut, lt),
            n &&
              (y && Z.deltaX > 0 && y(Z),
              b && Z.deltaX < 0 && b(Z),
              T && T(Z),
              S && Z.deltaX < 0 != K < 0 && S(Z),
              (K = Z.deltaX),
              (ut[0] = ut[1] = ut[2] = 0)),
            i &&
              (w && Z.deltaY > 0 && w(Z),
              x && Z.deltaY < 0 && x(Z),
              k && k(Z),
              P && Z.deltaY < 0 != J < 0 && P(Z),
              (J = Z.deltaY),
              (lt[0] = lt[1] = lt[2] = 0)),
            (W || j) && (C && C(Z), j && (m(Z), (j = !1)), (W = !1)),
            G && !(G = !1) && H && H(Z),
            V && (F(Z), (V = !1)),
            (U = 0);
        },
        onDelta = function (t, e, r) {
          (ut[r] += t),
            (lt[r] += e),
            Z._vx.update(t),
            Z._vy.update(e),
            o ? U || (U = requestAnimationFrame(update)) : update();
        },
        onTouchOrPointerDelta = function (t, e) {
          X &&
            !Q &&
            ((Z.axis = Q = Math.abs(t) > Math.abs(e) ? 'x' : 'y'), (G = !0)),
            'y' !== Q && ((ut[2] += t), Z._vx.update(t, !0)),
            'x' !== Q && ((lt[2] += e), Z._vy.update(e, !0)),
            o ? U || (U = requestAnimationFrame(update)) : update();
        },
        _onDrag = function (t) {
          if (!_ignoreCheck(t, 1)) {
            var e = (t = _getEvent(t, a)).clientX,
              n = t.clientY,
              i = e - Z.x,
              s = n - Z.y,
              o = Z.isDragging;
            (Z.x = e),
              (Z.y = n),
              (o ||
                Math.abs(Z.startX - e) >= r ||
                Math.abs(Z.startY - n) >= r) &&
                (m && (j = !0),
                o || (Z.isDragging = !0),
                onTouchOrPointerDelta(i, s),
                o || (d && d(Z)));
          }
        },
        ft = (Z.onPress = function (t) {
          _ignoreCheck(t, 1) ||
            (t && t.button) ||
            ((Z.axis = Q = null),
            $.pause(),
            (Z.isPressed = !0),
            (t = _getEvent(t)),
            (K = J = 0),
            (Z.startX = Z.x = t.clientX),
            (Z.startY = Z.y = t.clientY),
            Z._vx.reset(),
            Z._vy.reset(),
            _addListener$1(D ? i : at, qe[1], _onDrag, tt, !0),
            (Z.deltaX = Z.deltaY = 0),
            _ && _(Z));
        }),
        ht = (Z.onRelease = function (t) {
          if (!_ignoreCheck(t, 1)) {
            _removeListener$1(D ? i : at, qe[1], _onDrag, !0);
            var e = !isNaN(Z.y - Z.startY),
              r = Z.isDragging,
              n =
                r &&
                (Math.abs(Z.x - Z.startX) > 3 || Math.abs(Z.y - Z.startY) > 3),
              s = _getEvent(t);
            !n &&
              e &&
              (Z._vx.reset(),
              Z._vy.reset(),
              a &&
                Y &&
                Ee.delayedCall(0.08, function () {
                  if ($e() - ct > 300 && !t.defaultPrevented)
                    if (t.target.click) t.target.click();
                    else if (at.createEvent) {
                      var e = at.createEvent('MouseEvents');
                      e.initMouseEvent(
                        'click',
                        !0,
                        !0,
                        Ce,
                        1,
                        s.screenX,
                        s.screenY,
                        s.clientX,
                        s.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null
                      ),
                        t.target.dispatchEvent(e);
                    }
                })),
              (Z.isDragging = Z.isGesturing = Z.isPressed = !1),
              u && r && !D && $.restart(!0),
              g && r && g(Z),
              v && v(Z, n);
          }
        }),
        _onGestureStart = function (t) {
          return (
            t.touches &&
            t.touches.length > 1 &&
            (Z.isGesturing = !0) &&
            R(t, Z.isDragging)
          );
        },
        _onGestureEnd = function () {
          return (Z.isGesturing = !1) || z(Z);
        },
        onScroll = function (t) {
          if (!_ignoreCheck(t)) {
            var e = et(),
              r = rt();
            onDelta((e - nt) * q, (r - it) * q, 1),
              (nt = e),
              (it = r),
              u && $.restart(!0);
          }
        },
        _onWheel = function (t) {
          if (!_ignoreCheck(t)) {
            (t = _getEvent(t, a)), F && (V = !0);
            var e =
              (1 === t.deltaMode ? s : 2 === t.deltaMode ? Ce.innerHeight : 1) *
              h;
            onDelta(t.deltaX * e, t.deltaY * e, 0), u && !D && $.restart(!0);
          }
        },
        _onMove = function (t) {
          if (!_ignoreCheck(t)) {
            var e = t.clientX,
              r = t.clientY,
              n = e - Z.x,
              i = r - Z.y;
            (Z.x = e),
              (Z.y = r),
              (W = !0),
              u && $.restart(!0),
              (n || i) && onTouchOrPointerDelta(n, i);
          }
        },
        _onHover = function (t) {
          (Z.event = t), E(Z);
        },
        _onHoverEnd = function (t) {
          (Z.event = t), O(Z);
        },
        _onClick = function (t) {
          return _ignoreCheck(t) || (_getEvent(t, a) && B(Z));
        };
      ($ = Z._dc =
        Ee.delayedCall(l || 0.25, function () {
          Z._vx.reset(), Z._vy.reset(), $.pause(), u && u(Z);
        }).pause()),
        (Z.deltaX = Z.deltaY = 0),
        (Z._vx = _getVelocityProp(0, 50, !0)),
        (Z._vy = _getVelocityProp(0, 50, !0)),
        (Z.scrollX = et),
        (Z.scrollY = rt),
        (Z.isDragging = Z.isGesturing = Z.isPressed = !1),
        Ne(this),
        (Z.enable = function (t) {
          return (
            Z.isEnabled ||
              (_addListener$1(ot ? at : i, 'scroll', _onScroll$1),
              n.indexOf('scroll') >= 0 &&
                _addListener$1(ot ? at : i, 'scroll', onScroll, tt, N),
              n.indexOf('wheel') >= 0 &&
                _addListener$1(i, 'wheel', _onWheel, tt, N),
              ((n.indexOf('touch') >= 0 && ze) || n.indexOf('pointer') >= 0) &&
                (_addListener$1(i, qe[0], ft, tt, N),
                _addListener$1(at, qe[2], ht),
                _addListener$1(at, qe[3], ht),
                Y && _addListener$1(i, 'click', clickCapture, !0, !0),
                B && _addListener$1(i, 'click', _onClick),
                R && _addListener$1(at, 'gesturestart', _onGestureStart),
                z && _addListener$1(at, 'gestureend', _onGestureEnd),
                E && _addListener$1(i, Fe + 'enter', _onHover),
                O && _addListener$1(i, Fe + 'leave', _onHoverEnd),
                C && _addListener$1(i, Fe + 'move', _onMove)),
              (Z.isEnabled = !0),
              t && t.type && ft(t),
              L && L(Z)),
            Z
          );
        }),
        (Z.disable = function () {
          Z.isEnabled &&
            (Xe.filter(function (t) {
              return t !== Z && _isViewport$1(t.target);
            }).length || _removeListener$1(ot ? at : i, 'scroll', _onScroll$1),
            Z.isPressed &&
              (Z._vx.reset(),
              Z._vy.reset(),
              _removeListener$1(D ? i : at, qe[1], _onDrag, !0)),
            _removeListener$1(ot ? at : i, 'scroll', onScroll, N),
            _removeListener$1(i, 'wheel', _onWheel, N),
            _removeListener$1(i, qe[0], ft, N),
            _removeListener$1(at, qe[2], ht),
            _removeListener$1(at, qe[3], ht),
            _removeListener$1(i, 'click', clickCapture, !0),
            _removeListener$1(i, 'click', _onClick),
            _removeListener$1(at, 'gesturestart', _onGestureStart),
            _removeListener$1(at, 'gestureend', _onGestureEnd),
            _removeListener$1(i, Fe + 'enter', _onHover),
            _removeListener$1(i, Fe + 'leave', _onHoverEnd),
            _removeListener$1(i, Fe + 'move', _onMove),
            (Z.isEnabled = Z.isPressed = Z.isDragging = !1),
            I && I(Z));
        }),
        (Z.kill = Z.revert =
          function () {
            Z.disable();
            var t = Xe.indexOf(Z);
            t >= 0 && Xe.splice(t, 1), Be === Z && (Be = 0);
          }),
        Xe.push(Z),
        D && _isViewport$1(i) && (Be = Z),
        Z.enable(p);
    }),
    _createClass(Observer, [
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
    Observer
  );
})();
(Qe.version = '3.12.5'),
  (Qe.create = function (t) {
    return new Qe(t);
  }),
  (Qe.register = _initCore),
  (Qe.getAll = function () {
    return Xe.slice();
  }),
  (Qe.getById = function (t) {
    return Xe.filter(function (e) {
      return e.vars.id === t;
    })[0];
  }),
  _getGSAP$1() && Ee.registerPlugin(Qe);
/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var Ze,
  Ke,
  Je,
  tr,
  er,
  rr,
  nr,
  ir,
  sr,
  or,
  ar,
  ur,
  lr,
  cr,
  fr,
  hr,
  pr,
  dr,
  gr,
  mr,
  _r,
  vr,
  yr,
  br,
  xr,
  wr,
  Tr,
  kr,
  Mr,
  Sr,
  Pr,
  Er,
  Or,
  Cr,
  Ar,
  Dr,
  Rr,
  zr,
  Fr = 1,
  Lr = Date.now,
  Ir = Lr(),
  Br = 0,
  qr = 0,
  _parseClamp = function (t, e, r) {
    var n =
      _isString(t) && ('clamp(' === t.substr(0, 6) || t.indexOf('max') > -1);
    return (r['_' + e + 'Clamp'] = n), n ? t.substr(6, t.length - 7) : t;
  },
  _keepClamp = function (t, e) {
    return !e || (_isString(t) && 'clamp(' === t.substr(0, 6))
      ? t
      : 'clamp(' + t + ')';
  },
  Nr = function _rafBugFix() {
    return qr && requestAnimationFrame(_rafBugFix);
  },
  _pointerDownHandler = function () {
    return (cr = 1);
  },
  _pointerUpHandler = function () {
    return (cr = 0);
  },
  _passThrough = function (t) {
    return t;
  },
  _round = function (t) {
    return Math.round(1e5 * t) / 1e5 || 0;
  },
  _windowExists = function () {
    return 'undefined' != typeof window;
  },
  _getGSAP = function () {
    return (
      Ze || (_windowExists() && (Ze = window.gsap) && Ze.registerPlugin && Ze)
    );
  },
  _isViewport = function (t) {
    return !!~nr.indexOf(t);
  },
  _getViewportDimension = function (t) {
    return (
      ('Height' === t ? Pr : Je['inner' + t]) ||
      er['client' + t] ||
      rr['client' + t]
    );
  },
  _getBoundsFunc = function (t) {
    return (
      _getProxyProp(t, 'getBoundingClientRect') ||
      (_isViewport(t)
        ? function () {
            return (vn.width = Je.innerWidth), (vn.height = Pr), vn;
          }
        : function () {
            return _getBounds(t);
          })
    );
  },
  _maxScroll = function (t, e) {
    var r = e.s,
      n = e.d2,
      i = e.d,
      s = e.a;
    return Math.max(
      0,
      (r = 'scroll' + n) && (s = _getProxyProp(t, r))
        ? s() - _getBoundsFunc(t)()[i]
        : _isViewport(t)
        ? (er[r] || rr[r]) - _getViewportDimension(n)
        : t[r] - t['offset' + n]
    );
  },
  _iterateAutoRefresh = function (t, e) {
    for (var r = 0; r < gr.length; r += 3)
      (!e || ~e.indexOf(gr[r + 1])) && t(gr[r], gr[r + 1], gr[r + 2]);
  },
  _isString = function (t) {
    return 'string' == typeof t;
  },
  _isFunction = function (t) {
    return 'function' == typeof t;
  },
  _isNumber = function (t) {
    return 'number' == typeof t;
  },
  _isObject = function (t) {
    return 'object' == typeof t;
  },
  _endAnimation = function (t, e, r) {
    return t && t.progress(e ? 0 : 1) && r && t.pause();
  },
  _callback = function (t, e) {
    if (t.enabled) {
      var r = t._ctx
        ? t._ctx.add(function () {
            return e(t);
          })
        : e(t);
      r && r.totalTime && (t.callbackAnimation = r);
    }
  },
  Yr = Math.abs,
  Xr = 'left',
  Hr = 'right',
  Ur = 'bottom',
  $r = 'width',
  jr = 'height',
  Wr = 'Right',
  Vr = 'Left',
  Gr = 'Top',
  Qr = 'Bottom',
  Zr = 'padding',
  Kr = 'margin',
  Jr = 'Width',
  tn = 'Height',
  en = 'px',
  _getComputedStyle = function (t) {
    return Je.getComputedStyle(t);
  },
  _setDefaults = function (t, e) {
    for (var r in e) r in t || (t[r] = e[r]);
    return t;
  },
  _getBounds = function (t, e) {
    var r =
        e &&
        'matrix(1, 0, 0, 1, 0, 0)' !== _getComputedStyle(t)[fr] &&
        Ze.to(t, {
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
      n = t.getBoundingClientRect();
    return r && r.progress(0).kill(), n;
  },
  _getSize = function (t, e) {
    var r = e.d2;
    return t['offset' + r] || t['client' + r] || 0;
  },
  _getLabelRatioArray = function (t) {
    var e,
      r = [],
      n = t.labels,
      i = t.duration();
    for (e in n) r.push(n[e] / i);
    return r;
  },
  _snapDirectional = function (t) {
    var e = Ze.utils.snap(t),
      r =
        Array.isArray(t) &&
        t.slice(0).sort(function (t, e) {
          return t - e;
        });
    return r
      ? function (t, n, i) {
          var s;
          if ((void 0 === i && (i = 0.001), !n)) return e(t);
          if (n > 0) {
            for (t -= i, s = 0; s < r.length; s++) if (r[s] >= t) return r[s];
            return r[s - 1];
          }
          for (s = r.length, t += i; s--; ) if (r[s] <= t) return r[s];
          return r[0];
        }
      : function (r, n, i) {
          void 0 === i && (i = 0.001);
          var s = e(r);
          return !n || Math.abs(s - r) < i || s - r < 0 == n < 0
            ? s
            : e(n < 0 ? r - t : r + t);
        };
  },
  _multiListener = function (t, e, r, n) {
    return r.split(',').forEach(function (r) {
      return t(e, r, n);
    });
  },
  _addListener = function (t, e, r, n, i) {
    return t.addEventListener(e, r, { passive: !n, capture: !!i });
  },
  _removeListener = function (t, e, r, n) {
    return t.removeEventListener(e, r, !!n);
  },
  _wheelListener = function (t, e, r) {
    (r = r && r.wheelHandler) && (t(e, 'wheel', r), t(e, 'touchmove', r));
  },
  rn = {
    startColor: 'green',
    endColor: 'red',
    indent: 0,
    fontSize: '16px',
    fontWeight: 'normal',
  },
  nn = { toggleActions: 'play', anticipatePin: 0 },
  sn = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  _offsetToPx = function (t, e) {
    if (_isString(t)) {
      var r = t.indexOf('='),
        n = ~r ? +(t.charAt(r - 1) + 1) * parseFloat(t.substr(r + 1)) : 0;
      ~r && (t.indexOf('%') > r && (n *= e / 100), (t = t.substr(0, r - 1))),
        (t =
          n +
          (t in sn
            ? sn[t] * e
            : ~t.indexOf('%')
            ? (parseFloat(t) * e) / 100
            : parseFloat(t) || 0));
    }
    return t;
  },
  _createMarker = function (t, e, r, n, i, s, o, a) {
    var u = i.startColor,
      l = i.endColor,
      c = i.fontSize,
      h = i.indent,
      p = i.fontWeight,
      d = tr.createElement('div'),
      g = _isViewport(r) || 'fixed' === _getProxyProp(r, 'pinType'),
      m = -1 !== t.indexOf('scroller'),
      _ = g ? rr : r,
      v = -1 !== t.indexOf('start'),
      y = v ? u : l,
      b =
        'border-color:' +
        y +
        ';font-size:' +
        c +
        ';color:' +
        y +
        ';font-weight:' +
        p +
        ';pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;';
    return (
      (b += 'position:' + ((m || a) && g ? 'fixed;' : 'absolute;')),
      (m || a || !g) &&
        (b += (n === Ge ? Hr : Ur) + ':' + (s + parseFloat(h)) + 'px;'),
      o &&
        (b +=
          'box-sizing:border-box;text-align:left;width:' +
          o.offsetWidth +
          'px;'),
      (d._isStart = v),
      d.setAttribute('class', 'gsap-marker-' + t + (e ? ' marker-' + e : '')),
      (d.style.cssText = b),
      (d.innerText = e || 0 === e ? t + '-' + e : t),
      _.children[0] ? _.insertBefore(d, _.children[0]) : _.appendChild(d),
      (d._offset = d['offset' + n.op.d2]),
      _positionMarker(d, 0, n, v),
      d
    );
  },
  _positionMarker = function (t, e, r, n) {
    var i = { display: 'block' },
      s = r[n ? 'os2' : 'p2'],
      o = r[n ? 'p2' : 'os2'];
    (t._isFlipped = n),
      (i[r.a + 'Percent'] = n ? -100 : 0),
      (i[r.a] = n ? '1px' : 0),
      (i['border' + s + Jr] = 1),
      (i['border' + o + Jr] = 0),
      (i[r.p] = e + 'px'),
      Ze.set(t, i);
  },
  on = [],
  an = {},
  _sync = function () {
    return Lr() - Br > 34 && (Ar || (Ar = requestAnimationFrame(_updateAll)));
  },
  _onScroll = function () {
    (!yr || !yr.isPressed || yr.startX > rr.clientWidth) &&
      (He.cache++,
      yr ? Ar || (Ar = requestAnimationFrame(_updateAll)) : _updateAll(),
      Br || _dispatch('scrollStart'),
      (Br = Lr()));
  },
  _setBaseDimensions = function () {
    (wr = Je.innerWidth), (xr = Je.innerHeight);
  },
  _onResize = function () {
    He.cache++,
      !lr &&
        !vr &&
        !tr.fullscreenElement &&
        !tr.webkitFullscreenElement &&
        (!br ||
          wr !== Je.innerWidth ||
          Math.abs(Je.innerHeight - xr) > 0.25 * Je.innerHeight) &&
        ir.restart(!0);
  },
  un = {},
  ln = [],
  cn = function _softRefresh() {
    return _removeListener(bn, 'scrollEnd', _softRefresh) || _refreshAll(!0);
  },
  _dispatch = function (t) {
    return (
      (un[t] &&
        un[t].map(function (t) {
          return t();
        })) ||
      ln
    );
  },
  fn = [],
  _revertRecorded = function (t) {
    for (var e = 0; e < fn.length; e += 5)
      (!t || (fn[e + 4] && fn[e + 4].query === t)) &&
        ((fn[e].style.cssText = fn[e + 1]),
        fn[e].getBBox && fn[e].setAttribute('transform', fn[e + 2] || ''),
        (fn[e + 3].uncache = 1));
  },
  _revertAll = function (t, e) {
    var r;
    for (hr = 0; hr < on.length; hr++)
      !(r = on[hr]) ||
        (e && r._ctx !== e) ||
        (t ? r.kill(1) : r.revert(!0, !0));
    (Er = !0), e && _revertRecorded(e), e || _dispatch('revert');
  },
  _clearScrollMemory = function (t, e) {
    He.cache++,
      (e || !Dr) &&
        He.forEach(function (t) {
          return _isFunction(t) && t.cacheID++ && (t.rec = 0);
        }),
      _isString(t) && (Je.history.scrollRestoration = Mr = t);
  },
  hn = 0,
  _refresh100vh = function () {
    rr.appendChild(Sr),
      (Pr = (!yr && Sr.offsetHeight) || Je.innerHeight),
      rr.removeChild(Sr);
  },
  _hideAllMarkers = function (t) {
    return sr(
      '.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end'
    ).forEach(function (e) {
      return (e.style.display = t ? 'none' : 'block');
    });
  },
  _refreshAll = function (t, e) {
    if (!Br || t || Er) {
      _refresh100vh(),
        (Dr = bn.isRefreshing = !0),
        He.forEach(function (t) {
          return _isFunction(t) && ++t.cacheID && (t.rec = t());
        });
      var r = _dispatch('refreshInit');
      mr && bn.sort(),
        e || _revertAll(),
        He.forEach(function (t) {
          _isFunction(t) &&
            (t.smooth && (t.target.style.scrollBehavior = 'auto'), t(0));
        }),
        on.slice(0).forEach(function (t) {
          return t.refresh();
        }),
        (Er = !1),
        on.forEach(function (t) {
          if (t._subPinOffset && t.pin) {
            var e = t.vars.horizontal ? 'offsetWidth' : 'offsetHeight',
              r = t.pin[e];
            t.revert(!0, 1), t.adjustPinSpacing(t.pin[e] - r), t.refresh();
          }
        }),
        (Or = 1),
        _hideAllMarkers(!0),
        on.forEach(function (t) {
          var e = _maxScroll(t.scroller, t._dir),
            r = 'max' === t.vars.end || (t._endClamp && t.end > e),
            n = t._startClamp && t.start >= e;
          (r || n) &&
            t.setPositions(
              n ? e - 1 : t.start,
              r ? Math.max(n ? e : t.start + 1, e) : t.end,
              !0
            );
        }),
        _hideAllMarkers(!1),
        (Or = 0),
        r.forEach(function (t) {
          return t && t.render && t.render(-1);
        }),
        He.forEach(function (t) {
          _isFunction(t) &&
            (t.smooth &&
              requestAnimationFrame(function () {
                return (t.target.style.scrollBehavior = 'smooth');
              }),
            t.rec && t(t.rec));
        }),
        _clearScrollMemory(Mr, 1),
        ir.pause(),
        hn++,
        (Dr = 2),
        _updateAll(2),
        on.forEach(function (t) {
          return _isFunction(t.vars.onRefresh) && t.vars.onRefresh(t);
        }),
        (Dr = bn.isRefreshing = !1),
        _dispatch('refresh');
    } else _addListener(bn, 'scrollEnd', cn);
  },
  pn = 0,
  dn = 1,
  _updateAll = function (t) {
    if (2 === t || (!Dr && !Er)) {
      (bn.isUpdating = !0), zr && zr.update(0);
      var e = on.length,
        r = Lr(),
        n = r - Ir >= 50,
        i = e && on[0].scroll();
      if (
        ((dn = pn > i ? -1 : 1),
        Dr || (pn = i),
        n &&
          (Br && !cr && r - Br > 200 && ((Br = 0), _dispatch('scrollEnd')),
          (ar = Ir),
          (Ir = r)),
        dn < 0)
      ) {
        for (hr = e; hr-- > 0; ) on[hr] && on[hr].update(0, n);
        dn = 1;
      } else for (hr = 0; hr < e; hr++) on[hr] && on[hr].update(0, n);
      bn.isUpdating = !1;
    }
    Ar = 0;
  },
  gn = [
    Xr,
    'top',
    Ur,
    Hr,
    Kr + Qr,
    Kr + Wr,
    Kr + Gr,
    Kr + Vr,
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
  mn = gn.concat([
    $r,
    jr,
    'boxSizing',
    'max' + Jr,
    'max' + tn,
    'position',
    Kr,
    Zr,
    Zr + Gr,
    Zr + Wr,
    Zr + Qr,
    Zr + Vr,
  ]),
  _swapPinIn = function (t, e, r, n) {
    if (!t._gsap.swappedIn) {
      for (var i, s = gn.length, o = e.style, a = t.style; s--; )
        o[(i = gn[s])] = r[i];
      (o.position = 'absolute' === r.position ? 'absolute' : 'relative'),
        'inline' === r.display && (o.display = 'inline-block'),
        (a[Ur] = a[Hr] = 'auto'),
        (o.flexBasis = r.flexBasis || 'auto'),
        (o.overflow = 'visible'),
        (o.boxSizing = 'border-box'),
        (o[$r] = _getSize(t, Ve) + en),
        (o[jr] = _getSize(t, Ge) + en),
        (o[Zr] = a[Kr] = a.top = a[Xr] = '0'),
        _setState(n),
        (a[$r] = a['max' + Jr] = r[$r]),
        (a[jr] = a['max' + tn] = r[jr]),
        (a[Zr] = r[Zr]),
        t.parentNode !== e &&
          (t.parentNode.insertBefore(e, t), e.appendChild(t)),
        (t._gsap.swappedIn = !0);
    }
  },
  _n = /([A-Z])/g,
  _setState = function (t) {
    if (t) {
      var e,
        r,
        n = t.t.style,
        i = t.length,
        s = 0;
      for ((t.t._gsap || Ze.core.getCache(t.t)).uncache = 1; s < i; s += 2)
        (r = t[s + 1]),
          (e = t[s]),
          r
            ? (n[e] = r)
            : n[e] && n.removeProperty(e.replace(_n, '-$1').toLowerCase());
    }
  },
  _getState = function (t) {
    for (var e = mn.length, r = t.style, n = [], i = 0; i < e; i++)
      n.push(mn[i], r[mn[i]]);
    return (n.t = t), n;
  },
  vn = { left: 0, top: 0 },
  _parsePosition = function (t, e, r, n, i, s, o, a, u, l, c, h, p, d) {
    _isFunction(t) && (t = t(a)),
      _isString(t) &&
        'max' === t.substr(0, 3) &&
        (t = h + ('=' === t.charAt(4) ? _offsetToPx('0' + t.substr(3), r) : 0));
    var g,
      m,
      _,
      v = p ? p.time() : 0;
    if ((p && p.seek(0), isNaN(t) || (t = +t), _isNumber(t)))
      p &&
        (t = Ze.utils.mapRange(
          p.scrollTrigger.start,
          p.scrollTrigger.end,
          0,
          h,
          t
        )),
        o && _positionMarker(o, r, n, !0);
    else {
      _isFunction(e) && (e = e(a));
      var y,
        b,
        x,
        w,
        T = (t || '0').split(' ');
      (_ = _getTarget(e, a) || rr),
        ((y = _getBounds(_) || {}) && (y.left || y.top)) ||
          'none' !== _getComputedStyle(_).display ||
          ((w = _.style.display),
          (_.style.display = 'block'),
          (y = _getBounds(_)),
          w ? (_.style.display = w) : _.style.removeProperty('display')),
        (b = _offsetToPx(T[0], y[n.d])),
        (x = _offsetToPx(T[1] || '0', r)),
        (t = y[n.p] - u[n.p] - l + b + i - x),
        o && _positionMarker(o, x, n, r - x < 20 || (o._isStart && x > 20)),
        (r -= r - x);
    }
    if ((d && ((a[d] = t || -0.001), t < 0 && (t = 0)), s)) {
      var k = t + r,
        M = s._isStart;
      (g = 'scroll' + n.d2),
        _positionMarker(
          s,
          k,
          n,
          (M && k > 20) ||
            (!M && (c ? Math.max(rr[g], er[g]) : s.parentNode[g]) <= k + 1)
        ),
        c &&
          ((u = _getBounds(o)),
          c && (s.style[n.op.p] = u[n.op.p] - n.op.m - s._offset + en));
    }
    return (
      p &&
        _ &&
        ((g = _getBounds(_)),
        p.seek(h),
        (m = _getBounds(_)),
        (p._caScrollDist = g[n.p] - m[n.p]),
        (t = (t / p._caScrollDist) * h)),
      p && p.seek(v),
      p ? t : Math.round(t)
    );
  },
  yn = /(webkit|moz|length|cssText|inset)/i,
  _reparent = function (t, e, r, n) {
    if (t.parentNode !== e) {
      var i,
        s,
        o = t.style;
      if (e === rr) {
        for (i in ((t._stOrig = o.cssText), (s = _getComputedStyle(t))))
          +i ||
            yn.test(i) ||
            !s[i] ||
            'string' != typeof o[i] ||
            '0' === i ||
            (o[i] = s[i]);
        (o.top = r), (o.left = n);
      } else o.cssText = t._stOrig;
      (Ze.core.getCache(t).uncache = 1), e.appendChild(t);
    }
  },
  _interruptionTracker = function (t, e, r) {
    var n = e,
      i = n;
    return function (e) {
      var s = Math.round(t());
      return (
        s !== n &&
          s !== i &&
          Math.abs(s - n) > 3 &&
          Math.abs(s - i) > 3 &&
          ((e = s), r && r()),
        (i = n),
        (n = e),
        e
      );
    };
  },
  _shiftMarker = function (t, e, r) {
    var n = {};
    (n[e.p] = '+=' + r), Ze.set(t, n);
  },
  _getTweenCreator = function (t, e) {
    var r = _getScrollFunc(t, e),
      n = '_scroll' + e.p2,
      i = function getTween(e, i, s, o, a) {
        var u = getTween.tween,
          l = i.onComplete,
          c = {};
        s = s || r();
        var h = _interruptionTracker(r, s, function () {
          u.kill(), (getTween.tween = 0);
        });
        return (
          (a = (o && a) || 0),
          (o = o || e - s),
          u && u.kill(),
          (i[n] = e),
          (i.inherit = !1),
          (i.modifiers = c),
          (c[n] = function () {
            return h(s + o * u.ratio + a * u.ratio * u.ratio);
          }),
          (i.onUpdate = function () {
            He.cache++, getTween.tween && _updateAll();
          }),
          (i.onComplete = function () {
            (getTween.tween = 0), l && l.call(u);
          }),
          (u = getTween.tween = Ze.to(t, i))
        );
      };
    return (
      (t[n] = r),
      (r.wheelHandler = function () {
        return i.tween && i.tween.kill() && (i.tween = 0);
      }),
      _addListener(t, 'wheel', r.wheelHandler),
      bn.isTouch && _addListener(t, 'touchmove', r.wheelHandler),
      i
    );
  },
  bn = (function () {
    function ScrollTrigger(t, e) {
      Ke || ScrollTrigger.register(Ze), kr(this), this.init(t, e);
    }
    return (
      (ScrollTrigger.prototype.init = function (t, e) {
        if (
          ((this.progress = this.start = 0), this.vars && this.kill(!0, !0), qr)
        ) {
          var r,
            n,
            i,
            s,
            o,
            a,
            u,
            l,
            c,
            h,
            p,
            d,
            g,
            m,
            _,
            v,
            y,
            b,
            x,
            w,
            T,
            k,
            M,
            S,
            P,
            E,
            O,
            C,
            A,
            D,
            R,
            z,
            F,
            L,
            I,
            B,
            q,
            N,
            Y,
            X,
            H,
            U,
            $ = (t = _setDefaults(
              _isString(t) || _isNumber(t) || t.nodeType ? { trigger: t } : t,
              nn
            )),
            j = $.onUpdate,
            W = $.toggleClass,
            V = $.id,
            G = $.onToggle,
            Q = $.onRefresh,
            Z = $.scrub,
            K = $.trigger,
            J = $.pin,
            tt = $.pinSpacing,
            et = $.invalidateOnRefresh,
            rt = $.anticipatePin,
            nt = $.onScrubComplete,
            it = $.onSnapComplete,
            st = $.once,
            ot = $.snap,
            at = $.pinReparent,
            ut = $.pinSpacer,
            lt = $.containerAnimation,
            ct = $.fastScrollEnd,
            ft = $.preventOverlaps,
            ht =
              t.horizontal || (t.containerAnimation && !1 !== t.horizontal)
                ? Ve
                : Ge,
            pt = !Z && 0 !== Z,
            dt = _getTarget(t.scroller || Je),
            gt = Ze.core.getCache(dt),
            mt = _isViewport(dt),
            _t =
              'fixed' ===
              ('pinType' in t
                ? t.pinType
                : _getProxyProp(dt, 'pinType') || (mt && 'fixed')),
            vt = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack],
            yt = pt && t.toggleActions.split(' '),
            bt = 'markers' in t ? t.markers : nn.markers,
            xt = mt
              ? 0
              : parseFloat(_getComputedStyle(dt)['border' + ht.p2 + Jr]) || 0,
            wt = this,
            Tt =
              t.onRefreshInit &&
              function () {
                return t.onRefreshInit(wt);
              },
            kt = (function (t, e, r) {
              var n = r.d,
                i = r.d2,
                s = r.a;
              return (s = _getProxyProp(t, 'getBoundingClientRect'))
                ? function () {
                    return s()[n];
                  }
                : function () {
                    return (
                      (e ? _getViewportDimension(i) : t['client' + i]) || 0
                    );
                  };
            })(dt, mt, ht),
            Mt = (function (t, e) {
              return !e || ~Ue.indexOf(t)
                ? _getBoundsFunc(t)
                : function () {
                    return vn;
                  };
            })(dt, mt),
            St = 0,
            Pt = 0,
            Et = 0,
            Ot = _getScrollFunc(dt, ht);
          if (
            ((wt._startClamp = wt._endClamp = !1),
            (wt._dir = ht),
            (rt *= 45),
            (wt.scroller = dt),
            (wt.scroll = lt ? lt.time.bind(lt) : Ot),
            (s = Ot()),
            (wt.vars = t),
            (e = e || t.animation),
            'refreshPriority' in t &&
              ((mr = 1), -9999 === t.refreshPriority && (zr = wt)),
            (gt.tweenScroll = gt.tweenScroll || {
              top: _getTweenCreator(dt, Ge),
              left: _getTweenCreator(dt, Ve),
            }),
            (wt.tweenTo = r = gt.tweenScroll[ht.p]),
            (wt.scrubDuration = function (t) {
              (F = _isNumber(t) && t)
                ? z
                  ? z.duration(t)
                  : (z = Ze.to(e, {
                      ease: 'expo',
                      totalProgress: '+=0',
                      inherit: !1,
                      duration: F,
                      paused: !0,
                      onComplete: function () {
                        return nt && nt(wt);
                      },
                    }))
                : (z && z.progress(1).kill(), (z = 0));
            }),
            e &&
              ((e.vars.lazy = !1),
              (e._initted && !wt.isReverted) ||
                (!1 !== e.vars.immediateRender &&
                  !1 !== t.immediateRender &&
                  e.duration() &&
                  e.render(0, !0, !0)),
              (wt.animation = e.pause()),
              (e.scrollTrigger = wt),
              wt.scrubDuration(Z),
              (D = 0),
              V || (V = e.vars.id)),
            ot &&
              ((_isObject(ot) && !ot.push) || (ot = { snapTo: ot }),
              'scrollBehavior' in rr.style &&
                Ze.set(mt ? [rr, er] : dt, { scrollBehavior: 'auto' }),
              He.forEach(function (t) {
                return (
                  _isFunction(t) &&
                  t.target === (mt ? tr.scrollingElement || er : dt) &&
                  (t.smooth = !1)
                );
              }),
              (i = _isFunction(ot.snapTo)
                ? ot.snapTo
                : 'labels' === ot.snapTo
                ? (function (t) {
                    return function (e) {
                      return Ze.utils.snap(_getLabelRatioArray(t), e);
                    };
                  })(e)
                : 'labelsDirectional' === ot.snapTo
                ? ((X = e),
                  function (t, e) {
                    return _snapDirectional(_getLabelRatioArray(X))(
                      t,
                      e.direction
                    );
                  })
                : !1 !== ot.directional
                ? function (t, e) {
                    return _snapDirectional(ot.snapTo)(
                      t,
                      Lr() - Pt < 500 ? 0 : e.direction
                    );
                  }
                : Ze.utils.snap(ot.snapTo)),
              (L = ot.duration || { min: 0.1, max: 2 }),
              (L = _isObject(L) ? or(L.min, L.max) : or(L, L)),
              (I = Ze.delayedCall(ot.delay || F / 2 || 0.1, function () {
                var t = Ot(),
                  n = Lr() - Pt < 500,
                  s = r.tween;
                if (
                  !(n || Math.abs(wt.getVelocity()) < 10) ||
                  s ||
                  cr ||
                  St === t
                )
                  wt.isActive && St !== t && I.restart(!0);
                else {
                  var o,
                    l,
                    c = (t - a) / m,
                    h = e && !pt ? e.totalProgress() : c,
                    p = n ? 0 : ((h - R) / (Lr() - ar)) * 1e3 || 0,
                    d = Ze.utils.clamp(-c, 1 - c, (Yr(p / 2) * p) / 0.185),
                    g = c + (!1 === ot.inertia ? 0 : d),
                    _ = ot,
                    v = _.onStart,
                    y = _.onInterrupt,
                    b = _.onComplete;
                  if (
                    ((o = i(g, wt)),
                    _isNumber(o) || (o = g),
                    (l = Math.round(a + o * m)),
                    t <= u && t >= a && l !== t)
                  ) {
                    if (s && !s._initted && s.data <= Yr(l - t)) return;
                    !1 === ot.inertia && (d = o - c),
                      r(
                        l,
                        {
                          duration: L(
                            Yr(
                              (0.185 * Math.max(Yr(g - h), Yr(o - h))) /
                                p /
                                0.05 || 0
                            )
                          ),
                          ease: ot.ease || 'power3',
                          data: Yr(l - t),
                          onInterrupt: function () {
                            return I.restart(!0) && y && y(wt);
                          },
                          onComplete: function () {
                            wt.update(),
                              (St = Ot()),
                              e &&
                                (z
                                  ? z.resetTo(
                                      'totalProgress',
                                      o,
                                      e._tTime / e._tDur
                                    )
                                  : e.progress(o)),
                              (D = R =
                                e && !pt ? e.totalProgress() : wt.progress),
                              it && it(wt),
                              b && b(wt);
                          },
                        },
                        t,
                        d * m,
                        l - t - d * m
                      ),
                      v && v(wt, r.tween);
                  }
                }
              }).pause())),
            V && (an[V] = wt),
            (Y =
              (K = wt.trigger = _getTarget(K || (!0 !== J && J))) &&
              K._gsap &&
              K._gsap.stRevert) && (Y = Y(wt)),
            (J = !0 === J ? K : _getTarget(J)),
            _isString(W) && (W = { targets: K, className: W }),
            J &&
              (!1 === tt ||
                tt === Kr ||
                (tt =
                  !(
                    !tt &&
                    J.parentNode &&
                    J.parentNode.style &&
                    'flex' === _getComputedStyle(J.parentNode).display
                  ) && Zr),
              (wt.pin = J),
              (n = Ze.core.getCache(J)).spacer
                ? (_ = n.pinState)
                : (ut &&
                    ((ut = _getTarget(ut)) &&
                      !ut.nodeType &&
                      (ut = ut.current || ut.nativeElement),
                    (n.spacerIsNative = !!ut),
                    ut && (n.spacerState = _getState(ut))),
                  (n.spacer = b = ut || tr.createElement('div')),
                  b.classList.add('pin-spacer'),
                  V && b.classList.add('pin-spacer-' + V),
                  (n.pinState = _ = _getState(J))),
              !1 !== t.force3D && Ze.set(J, { force3D: !0 }),
              (wt.spacer = b = n.spacer),
              (A = _getComputedStyle(J)),
              (S = A[tt + ht.os2]),
              (w = Ze.getProperty(J)),
              (T = Ze.quickSetter(J, ht.a, en)),
              _swapPinIn(J, b, A),
              (y = _getState(J))),
            bt)
          ) {
            (d = _isObject(bt) ? _setDefaults(bt, rn) : rn),
              (h = _createMarker('scroller-start', V, dt, ht, d, 0)),
              (p = _createMarker('scroller-end', V, dt, ht, d, 0, h)),
              (x = h['offset' + ht.op.d2]);
            var Ct = _getTarget(_getProxyProp(dt, 'content') || dt);
            (l = this.markerStart =
              _createMarker('start', V, Ct, ht, d, x, 0, lt)),
              (c = this.markerEnd =
                _createMarker('end', V, Ct, ht, d, x, 0, lt)),
              lt && (N = Ze.quickSetter([l, c], ht.a, en)),
              _t ||
                (Ue.length && !0 === _getProxyProp(dt, 'fixedMarkers')) ||
                ((U = _getComputedStyle((H = mt ? rr : dt)).position),
                (H.style.position =
                  'absolute' === U || 'fixed' === U ? U : 'relative'),
                Ze.set([h, p], { force3D: !0 }),
                (E = Ze.quickSetter(h, ht.a, en)),
                (C = Ze.quickSetter(p, ht.a, en)));
          }
          if (lt) {
            var At = lt.vars.onUpdate,
              Dt = lt.vars.onUpdateParams;
            lt.eventCallback('onUpdate', function () {
              wt.update(0, 0, 1), At && At.apply(lt, Dt || []);
            });
          }
          if (
            ((wt.previous = function () {
              return on[on.indexOf(wt) - 1];
            }),
            (wt.next = function () {
              return on[on.indexOf(wt) + 1];
            }),
            (wt.revert = function (t, r) {
              if (!r) return wt.kill(!0);
              var n = !1 !== t || !wt.enabled,
                i = lr;
              n !== wt.isReverted &&
                (n &&
                  ((B = Math.max(Ot(), wt.scroll.rec || 0)),
                  (Et = wt.progress),
                  (q = e && e.progress())),
                l &&
                  [l, c, h, p].forEach(function (t) {
                    return (t.style.display = n ? 'none' : 'block');
                  }),
                n && ((lr = wt), wt.update(n)),
                !J ||
                  (at && wt.isActive) ||
                  (n
                    ? (function (t, e, r) {
                        _setState(r);
                        var n = t._gsap;
                        if (n.spacerIsNative) _setState(n.spacerState);
                        else if (t._gsap.swappedIn) {
                          var i = e.parentNode;
                          i && (i.insertBefore(t, e), i.removeChild(e));
                        }
                        t._gsap.swappedIn = !1;
                      })(J, b, _)
                    : _swapPinIn(J, b, _getComputedStyle(J), P)),
                n || wt.update(n),
                (lr = i),
                (wt.isReverted = n));
            }),
            (wt.refresh = function (n, i, d, x) {
              if ((!lr && wt.enabled) || i)
                if (J && n && Br) _addListener(ScrollTrigger, 'scrollEnd', cn);
                else {
                  !Dr && Tt && Tt(wt),
                    (lr = wt),
                    r.tween && !d && (r.tween.kill(), (r.tween = 0)),
                    z && z.pause(),
                    et && e && e.revert({ kill: !1 }).invalidate(),
                    wt.isReverted || wt.revert(!0, !0),
                    (wt._subPinOffset = !1);
                  var T,
                    S,
                    E,
                    C,
                    A,
                    D,
                    R,
                    F,
                    L,
                    N,
                    Y,
                    X,
                    H,
                    U = kt(),
                    $ = Mt(),
                    j = lt ? lt.duration() : _maxScroll(dt, ht),
                    W = m <= 0.01,
                    V = 0,
                    G = x || 0,
                    Z = _isObject(d) ? d.end : t.end,
                    rt = t.endTrigger || K,
                    nt = _isObject(d)
                      ? d.start
                      : t.start ||
                        (0 !== t.start && K ? (J ? '0 0' : '0 100%') : 0),
                    it = (wt.pinnedContainer =
                      t.pinnedContainer && _getTarget(t.pinnedContainer, wt)),
                    st = (K && Math.max(0, on.indexOf(wt))) || 0,
                    ot = st;
                  for (
                    bt &&
                    _isObject(d) &&
                    ((X = Ze.getProperty(h, ht.p)),
                    (H = Ze.getProperty(p, ht.p)));
                    ot--;

                  )
                    (D = on[ot]).end || D.refresh(0, 1) || (lr = wt),
                      !(R = D.pin) ||
                        (R !== K && R !== J && R !== it) ||
                        D.isReverted ||
                        (N || (N = []), N.unshift(D), D.revert(!0, !0)),
                      D !== on[ot] && (st--, ot--);
                  for (
                    _isFunction(nt) && (nt = nt(wt)),
                      nt = _parseClamp(nt, 'start', wt),
                      a =
                        _parsePosition(
                          nt,
                          K,
                          U,
                          ht,
                          Ot(),
                          l,
                          h,
                          wt,
                          $,
                          xt,
                          _t,
                          j,
                          lt,
                          wt._startClamp && '_startClamp'
                        ) || (J ? -0.001 : 0),
                      _isFunction(Z) && (Z = Z(wt)),
                      _isString(Z) &&
                        !Z.indexOf('+=') &&
                        (~Z.indexOf(' ')
                          ? (Z = (_isString(nt) ? nt.split(' ')[0] : '') + Z)
                          : ((V = _offsetToPx(Z.substr(2), U)),
                            (Z = _isString(nt)
                              ? nt
                              : (lt
                                  ? Ze.utils.mapRange(
                                      0,
                                      lt.duration(),
                                      lt.scrollTrigger.start,
                                      lt.scrollTrigger.end,
                                      a
                                    )
                                  : a) + V),
                            (rt = K))),
                      Z = _parseClamp(Z, 'end', wt),
                      u =
                        Math.max(
                          a,
                          _parsePosition(
                            Z || (rt ? '100% 0' : j),
                            rt,
                            U,
                            ht,
                            Ot() + V,
                            c,
                            p,
                            wt,
                            $,
                            xt,
                            _t,
                            j,
                            lt,
                            wt._endClamp && '_endClamp'
                          )
                        ) || -0.001,
                      V = 0,
                      ot = st;
                    ot--;

                  )
                    (R = (D = on[ot]).pin) &&
                      D.start - D._pinPush <= a &&
                      !lt &&
                      D.end > 0 &&
                      ((T =
                        D.end -
                        (wt._startClamp ? Math.max(0, D.start) : D.start)),
                      ((R === K && D.start - D._pinPush < a) || R === it) &&
                        isNaN(nt) &&
                        (V += T * (1 - D.progress)),
                      R === J && (G += T));
                  if (
                    ((a += V),
                    (u += V),
                    wt._startClamp && (wt._startClamp += V),
                    wt._endClamp &&
                      !Dr &&
                      ((wt._endClamp = u || -0.001),
                      (u = Math.min(u, _maxScroll(dt, ht)))),
                    (m = u - a || ((a -= 0.01) && 0.001)),
                    W &&
                      (Et = Ze.utils.clamp(0, 1, Ze.utils.normalize(a, u, B))),
                    (wt._pinPush = G),
                    l &&
                      V &&
                      (((T = {})[ht.a] = '+=' + V),
                      it && (T[ht.p] = '-=' + Ot()),
                      Ze.set([l, c], T)),
                    !J || (Or && wt.end >= _maxScroll(dt, ht)))
                  ) {
                    if (K && Ot() && !lt)
                      for (S = K.parentNode; S && S !== rr; )
                        S._pinOffset &&
                          ((a -= S._pinOffset), (u -= S._pinOffset)),
                          (S = S.parentNode);
                  } else
                    (T = _getComputedStyle(J)),
                      (C = ht === Ge),
                      (E = Ot()),
                      (k = parseFloat(w(ht.a)) + G),
                      !j &&
                        u > 1 &&
                        ((Y = {
                          style: (Y = (mt ? tr.scrollingElement || er : dt)
                            .style),
                          value: Y['overflow' + ht.a.toUpperCase()],
                        }),
                        mt &&
                          'scroll' !==
                            _getComputedStyle(rr)[
                              'overflow' + ht.a.toUpperCase()
                            ] &&
                          (Y.style['overflow' + ht.a.toUpperCase()] =
                            'scroll')),
                      _swapPinIn(J, b, T),
                      (y = _getState(J)),
                      (S = _getBounds(J, !0)),
                      (F = _t && _getScrollFunc(dt, C ? Ve : Ge)()),
                      tt
                        ? (((P = [tt + ht.os2, m + G + en]).t = b),
                          (ot = tt === Zr ? _getSize(J, ht) + m + G : 0) &&
                            (P.push(ht.d, ot + en),
                            'auto' !== b.style.flexBasis &&
                              (b.style.flexBasis = ot + en)),
                          _setState(P),
                          it &&
                            on.forEach(function (t) {
                              t.pin === it &&
                                !1 !== t.vars.pinSpacing &&
                                (t._subPinOffset = !0);
                            }),
                          _t && Ot(B))
                        : (ot = _getSize(J, ht)) &&
                          'auto' !== b.style.flexBasis &&
                          (b.style.flexBasis = ot + en),
                      _t &&
                        (((A = {
                          top: S.top + (C ? E - a : F) + en,
                          left: S.left + (C ? F : E - a) + en,
                          boxSizing: 'border-box',
                          position: 'fixed',
                        })[$r] = A['max' + Jr] =
                          Math.ceil(S.width) + en),
                        (A[jr] = A['max' + tn] = Math.ceil(S.height) + en),
                        (A[Kr] =
                          A[Kr + Gr] =
                          A[Kr + Wr] =
                          A[Kr + Qr] =
                          A[Kr + Vr] =
                            '0'),
                        (A[Zr] = T[Zr]),
                        (A[Zr + Gr] = T[Zr + Gr]),
                        (A[Zr + Wr] = T[Zr + Wr]),
                        (A[Zr + Qr] = T[Zr + Qr]),
                        (A[Zr + Vr] = T[Zr + Vr]),
                        (v = (function (t, e, r) {
                          for (
                            var n, i = [], s = t.length, o = r ? 8 : 0;
                            o < s;
                            o += 2
                          )
                            (n = t[o]), i.push(n, n in e ? e[n] : t[o + 1]);
                          return (i.t = t.t), i;
                        })(_, A, at)),
                        Dr && Ot(0)),
                      e
                        ? ((L = e._initted),
                          _r(1),
                          e.render(e.duration(), !0, !0),
                          (M = w(ht.a) - k + m + G),
                          (O = Math.abs(m - M) > 1),
                          _t && O && v.splice(v.length - 2, 2),
                          e.render(0, !0, !0),
                          L || e.invalidate(!0),
                          e.parent || e.totalTime(e.totalTime()),
                          _r(0))
                        : (M = m),
                      Y &&
                        (Y.value
                          ? (Y.style['overflow' + ht.a.toUpperCase()] = Y.value)
                          : Y.style.removeProperty('overflow-' + ht.a));
                  N &&
                    N.forEach(function (t) {
                      return t.revert(!1, !0);
                    }),
                    (wt.start = a),
                    (wt.end = u),
                    (s = o = Dr ? B : Ot()),
                    lt || Dr || (s < B && Ot(B), (wt.scroll.rec = 0)),
                    wt.revert(!1, !0),
                    (Pt = Lr()),
                    I && ((St = -1), I.restart(!0)),
                    (lr = 0),
                    e &&
                      pt &&
                      (e._initted || q) &&
                      e.progress() !== q &&
                      e.progress(q || 0, !0).render(e.time(), !0, !0),
                    (W || Et !== wt.progress || lt || et) &&
                      (e &&
                        !pt &&
                        e.totalProgress(
                          lt && a < -0.001 && !Et
                            ? Ze.utils.normalize(a, u, 0)
                            : Et,
                          !0
                        ),
                      (wt.progress = W || (s - a) / m === Et ? 0 : Et)),
                    J && tt && (b._pinOffset = Math.round(wt.progress * M)),
                    z && z.invalidate(),
                    isNaN(X) ||
                      ((X -= Ze.getProperty(h, ht.p)),
                      (H -= Ze.getProperty(p, ht.p)),
                      _shiftMarker(h, ht, X),
                      _shiftMarker(l, ht, X - (x || 0)),
                      _shiftMarker(p, ht, H),
                      _shiftMarker(c, ht, H - (x || 0))),
                    W && !Dr && wt.update(),
                    !Q || Dr || g || ((g = !0), Q(wt), (g = !1));
                }
            }),
            (wt.getVelocity = function () {
              return ((Ot() - o) / (Lr() - ar)) * 1e3 || 0;
            }),
            (wt.endAnimation = function () {
              _endAnimation(wt.callbackAnimation),
                e &&
                  (z
                    ? z.progress(1)
                    : e.paused()
                    ? pt || _endAnimation(e, wt.direction < 0, 1)
                    : _endAnimation(e, e.reversed()));
            }),
            (wt.labelToScroll = function (t) {
              return (
                (e &&
                  e.labels &&
                  (a || wt.refresh() || a) +
                    (e.labels[t] / e.duration()) * m) ||
                0
              );
            }),
            (wt.getTrailing = function (t) {
              var e = on.indexOf(wt),
                r =
                  wt.direction > 0 ? on.slice(0, e).reverse() : on.slice(e + 1);
              return (
                _isString(t)
                  ? r.filter(function (e) {
                      return e.vars.preventOverlaps === t;
                    })
                  : r
              ).filter(function (t) {
                return wt.direction > 0 ? t.end <= a : t.start >= u;
              });
            }),
            (wt.update = function (t, n, i) {
              if (!lt || i || t) {
                var l,
                  c,
                  p,
                  d,
                  g,
                  _,
                  x,
                  w = !0 === Dr ? B : wt.scroll(),
                  P = t ? 0 : (w - a) / m,
                  A = P < 0 ? 0 : P > 1 ? 1 : P || 0,
                  F = wt.progress;
                if (
                  (n &&
                    ((o = s),
                    (s = lt ? Ot() : w),
                    ot && ((R = D), (D = e && !pt ? e.totalProgress() : A))),
                  rt &&
                    J &&
                    !lr &&
                    !Fr &&
                    Br &&
                    (!A && a < w + ((w - o) / (Lr() - ar)) * rt
                      ? (A = 1e-4)
                      : 1 === A &&
                        u > w + ((w - o) / (Lr() - ar)) * rt &&
                        (A = 0.9999)),
                  A !== F && wt.enabled)
                ) {
                  if (
                    ((d =
                      (g =
                        (l = wt.isActive = !!A && A < 1) !== (!!F && F < 1)) ||
                      !!A != !!F),
                    (wt.direction = A > F ? 1 : -1),
                    (wt.progress = A),
                    d &&
                      !lr &&
                      ((c = A && !F ? 0 : 1 === A ? 1 : 1 === F ? 2 : 3),
                      pt &&
                        ((p =
                          (!g && 'none' !== yt[c + 1] && yt[c + 1]) || yt[c]),
                        (x =
                          e && ('complete' === p || 'reset' === p || p in e)))),
                    ft &&
                      (g || x) &&
                      (x || Z || !e) &&
                      (_isFunction(ft)
                        ? ft(wt)
                        : wt.getTrailing(ft).forEach(function (t) {
                            return t.endAnimation();
                          })),
                    pt ||
                      (!z || lr || Fr
                        ? e && e.totalProgress(A, !(!lr || (!Pt && !t)))
                        : (z._dp._time - z._start !== z._time &&
                            z.render(z._dp._time - z._start),
                          z.resetTo
                            ? z.resetTo('totalProgress', A, e._tTime / e._tDur)
                            : ((z.vars.totalProgress = A),
                              z.invalidate().restart()))),
                    J)
                  )
                    if ((t && tt && (b.style[tt + ht.os2] = S), _t)) {
                      if (d) {
                        if (
                          ((_ =
                            !t &&
                            A > F &&
                            u + 1 > w &&
                            w + 1 >= _maxScroll(dt, ht)),
                          at)
                        )
                          if (t || (!l && !_)) _reparent(J, b);
                          else {
                            var L = _getBounds(J, !0),
                              q = w - a;
                            _reparent(
                              J,
                              rr,
                              L.top + (ht === Ge ? q : 0) + en,
                              L.left + (ht === Ge ? 0 : q) + en
                            );
                          }
                        _setState(l || _ ? v : y),
                          (O && A < 1 && l) || T(k + (1 !== A || _ ? 0 : M));
                      }
                    } else T(_round(k + M * A));
                  ot && !r.tween && !lr && !Fr && I.restart(!0),
                    W &&
                      (g || (st && A && (A < 1 || !Cr))) &&
                      sr(W.targets).forEach(function (t) {
                        return t.classList[l || st ? 'add' : 'remove'](
                          W.className
                        );
                      }),
                    j && !pt && !t && j(wt),
                    d && !lr
                      ? (pt &&
                          (x &&
                            ('complete' === p
                              ? e.pause().totalProgress(1)
                              : 'reset' === p
                              ? e.restart(!0).pause()
                              : 'restart' === p
                              ? e.restart(!0)
                              : e[p]()),
                          j && j(wt)),
                        (!g && Cr) ||
                          (G && g && _callback(wt, G),
                          vt[c] && _callback(wt, vt[c]),
                          st && (1 === A ? wt.kill(!1, 1) : (vt[c] = 0)),
                          g ||
                            (vt[(c = 1 === A ? 1 : 3)] &&
                              _callback(wt, vt[c]))),
                        ct &&
                          !l &&
                          Math.abs(wt.getVelocity()) >
                            (_isNumber(ct) ? ct : 2500) &&
                          (_endAnimation(wt.callbackAnimation),
                          z
                            ? z.progress(1)
                            : _endAnimation(e, 'reverse' === p ? 1 : !A, 1)))
                      : pt && j && !lr && j(wt);
                }
                if (C) {
                  var Y = lt
                    ? (w / lt.duration()) * (lt._caScrollDist || 0)
                    : w;
                  E(Y + (h._isFlipped ? 1 : 0)), C(Y);
                }
                N && N((-w / lt.duration()) * (lt._caScrollDist || 0));
              }
            }),
            (wt.enable = function (t, e) {
              wt.enabled ||
                ((wt.enabled = !0),
                _addListener(dt, 'resize', _onResize),
                mt || _addListener(dt, 'scroll', _onScroll),
                Tt && _addListener(ScrollTrigger, 'refreshInit', Tt),
                !1 !== t && ((wt.progress = Et = 0), (s = o = St = Ot())),
                !1 !== e && wt.refresh());
            }),
            (wt.getTween = function (t) {
              return t && r ? r.tween : z;
            }),
            (wt.setPositions = function (t, e, r, n) {
              if (lt) {
                var i = lt.scrollTrigger,
                  s = lt.duration(),
                  o = i.end - i.start;
                (t = i.start + (o * t) / s), (e = i.start + (o * e) / s);
              }
              wt.refresh(
                !1,
                !1,
                {
                  start: _keepClamp(t, r && !!wt._startClamp),
                  end: _keepClamp(e, r && !!wt._endClamp),
                },
                n
              ),
                wt.update();
            }),
            (wt.adjustPinSpacing = function (t) {
              if (P && t) {
                var e = P.indexOf(ht.d) + 1;
                (P[e] = parseFloat(P[e]) + t + en),
                  (P[1] = parseFloat(P[1]) + t + en),
                  _setState(P);
              }
            }),
            (wt.disable = function (t, e) {
              if (
                wt.enabled &&
                (!1 !== t && wt.revert(!0, !0),
                (wt.enabled = wt.isActive = !1),
                e || (z && z.pause()),
                (B = 0),
                n && (n.uncache = 1),
                Tt && _removeListener(ScrollTrigger, 'refreshInit', Tt),
                I && (I.pause(), r.tween && r.tween.kill() && (r.tween = 0)),
                !mt)
              ) {
                for (var i = on.length; i--; )
                  if (on[i].scroller === dt && on[i] !== wt) return;
                _removeListener(dt, 'resize', _onResize),
                  mt || _removeListener(dt, 'scroll', _onScroll);
              }
            }),
            (wt.kill = function (r, i) {
              wt.disable(r, i), z && !i && z.kill(), V && delete an[V];
              var s = on.indexOf(wt);
              s >= 0 && on.splice(s, 1),
                s === hr && dn > 0 && hr--,
                (s = 0),
                on.forEach(function (t) {
                  return t.scroller === wt.scroller && (s = 1);
                }),
                s || Dr || (wt.scroll.rec = 0),
                e &&
                  ((e.scrollTrigger = null),
                  r && e.revert({ kill: !1 }),
                  i || e.kill()),
                l &&
                  [l, c, h, p].forEach(function (t) {
                    return t.parentNode && t.parentNode.removeChild(t);
                  }),
                zr === wt && (zr = 0),
                J &&
                  (n && (n.uncache = 1),
                  (s = 0),
                  on.forEach(function (t) {
                    return t.pin === J && s++;
                  }),
                  s || (n.spacer = 0)),
                t.onKill && t.onKill(wt);
            }),
            on.push(wt),
            wt.enable(!1, !1),
            Y && Y(wt),
            e && e.add && !m)
          ) {
            var Rt = wt.update;
            (wt.update = function () {
              (wt.update = Rt), a || u || wt.refresh();
            }),
              Ze.delayedCall(0.01, wt.update),
              (m = 0.01),
              (a = u = 0);
          } else wt.refresh();
          J &&
            (function () {
              if (Rr !== hn) {
                var t = (Rr = hn);
                requestAnimationFrame(function () {
                  return t === hn && _refreshAll(!0);
                });
              }
            })();
        } else this.update = this.refresh = this.kill = _passThrough;
      }),
      (ScrollTrigger.register = function (t) {
        return (
          Ke ||
            ((Ze = t || _getGSAP()),
            _windowExists() && window.document && ScrollTrigger.enable(),
            (Ke = qr)),
          Ke
        );
      }),
      (ScrollTrigger.defaults = function (t) {
        if (t) for (var e in t) nn[e] = t[e];
        return nn;
      }),
      (ScrollTrigger.disable = function (t, e) {
        (qr = 0),
          on.forEach(function (r) {
            return r[e ? 'kill' : 'disable'](t);
          }),
          _removeListener(Je, 'wheel', _onScroll),
          _removeListener(tr, 'scroll', _onScroll),
          clearInterval(ur),
          _removeListener(tr, 'touchcancel', _passThrough),
          _removeListener(rr, 'touchstart', _passThrough),
          _multiListener(
            _removeListener,
            tr,
            'pointerdown,touchstart,mousedown',
            _pointerDownHandler
          ),
          _multiListener(
            _removeListener,
            tr,
            'pointerup,touchend,mouseup',
            _pointerUpHandler
          ),
          ir.kill(),
          _iterateAutoRefresh(_removeListener);
        for (var r = 0; r < He.length; r += 3)
          _wheelListener(_removeListener, He[r], He[r + 1]),
            _wheelListener(_removeListener, He[r], He[r + 2]);
      }),
      (ScrollTrigger.enable = function () {
        if (
          ((Je = window),
          (tr = document),
          (er = tr.documentElement),
          (rr = tr.body),
          Ze &&
            ((sr = Ze.utils.toArray),
            (or = Ze.utils.clamp),
            (kr = Ze.core.context || _passThrough),
            (_r = Ze.core.suppressOverwrites || _passThrough),
            (Mr = Je.history.scrollRestoration || 'auto'),
            (pn = Je.pageYOffset),
            Ze.core.globals('ScrollTrigger', ScrollTrigger),
            rr))
        ) {
          (qr = 1),
            ((Sr = document.createElement('div')).style.height = '100vh'),
            (Sr.style.position = 'absolute'),
            _refresh100vh(),
            Nr(),
            Qe.register(Ze),
            (ScrollTrigger.isTouch = Qe.isTouch),
            (Tr =
              Qe.isTouch &&
              /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
            (br = 1 === Qe.isTouch),
            _addListener(Je, 'wheel', _onScroll),
            (nr = [Je, tr, er, rr]),
            Ze.matchMedia &&
              ((ScrollTrigger.matchMedia = function (t) {
                var e,
                  r = Ze.matchMedia();
                for (e in t) r.add(e, t[e]);
                return r;
              }),
              Ze.addEventListener('matchMediaInit', function () {
                return _revertAll();
              }),
              Ze.addEventListener('matchMediaRevert', function () {
                return _revertRecorded();
              }),
              Ze.addEventListener('matchMedia', function () {
                _refreshAll(0, 1), _dispatch('matchMedia');
              }),
              Ze.matchMedia('(orientation: portrait)', function () {
                return _setBaseDimensions(), _setBaseDimensions;
              })),
            _setBaseDimensions(),
            _addListener(tr, 'scroll', _onScroll);
          var t,
            e,
            r = rr.style,
            n = r.borderTopStyle,
            i = Ze.core.Animation.prototype;
          for (
            i.revert ||
              Object.defineProperty(i, 'revert', {
                value: function () {
                  return this.time(-0.01, !0);
                },
              }),
              r.borderTopStyle = 'solid',
              t = _getBounds(rr),
              Ge.m = Math.round(t.top + Ge.sc()) || 0,
              Ve.m = Math.round(t.left + Ve.sc()) || 0,
              n ? (r.borderTopStyle = n) : r.removeProperty('border-top-style'),
              ur = setInterval(_sync, 250),
              Ze.delayedCall(0.5, function () {
                return (Fr = 0);
              }),
              _addListener(tr, 'touchcancel', _passThrough),
              _addListener(rr, 'touchstart', _passThrough),
              _multiListener(
                _addListener,
                tr,
                'pointerdown,touchstart,mousedown',
                _pointerDownHandler
              ),
              _multiListener(
                _addListener,
                tr,
                'pointerup,touchend,mouseup',
                _pointerUpHandler
              ),
              fr = Ze.utils.checkPrefix('transform'),
              mn.push(fr),
              Ke = Lr(),
              ir = Ze.delayedCall(0.2, _refreshAll).pause(),
              gr = [
                tr,
                'visibilitychange',
                function () {
                  var t = Je.innerWidth,
                    e = Je.innerHeight;
                  tr.hidden
                    ? ((pr = t), (dr = e))
                    : (pr === t && dr === e) || _onResize();
                },
                tr,
                'DOMContentLoaded',
                _refreshAll,
                Je,
                'load',
                _refreshAll,
                Je,
                'resize',
                _onResize,
              ],
              _iterateAutoRefresh(_addListener),
              on.forEach(function (t) {
                return t.enable(0, 1);
              }),
              e = 0;
            e < He.length;
            e += 3
          )
            _wheelListener(_removeListener, He[e], He[e + 1]),
              _wheelListener(_removeListener, He[e], He[e + 2]);
        }
      }),
      (ScrollTrigger.config = function (t) {
        'limitCallbacks' in t && (Cr = !!t.limitCallbacks);
        var e = t.syncInterval;
        (e && clearInterval(ur)) || ((ur = e) && setInterval(_sync, e)),
          'ignoreMobileResize' in t &&
            (br = 1 === ScrollTrigger.isTouch && t.ignoreMobileResize),
          'autoRefreshEvents' in t &&
            (_iterateAutoRefresh(_removeListener) ||
              _iterateAutoRefresh(_addListener, t.autoRefreshEvents || 'none'),
            (vr = -1 === (t.autoRefreshEvents + '').indexOf('resize')));
      }),
      (ScrollTrigger.scrollerProxy = function (t, e) {
        var r = _getTarget(t),
          n = He.indexOf(r),
          i = _isViewport(r);
        ~n && He.splice(n, i ? 6 : 2),
          e && (i ? Ue.unshift(Je, e, rr, e, er, e) : Ue.unshift(r, e));
      }),
      (ScrollTrigger.clearMatchMedia = function (t) {
        on.forEach(function (e) {
          return e._ctx && e._ctx.query === t && e._ctx.kill(!0, !0);
        });
      }),
      (ScrollTrigger.isInViewport = function (t, e, r) {
        var n = (_isString(t) ? _getTarget(t) : t).getBoundingClientRect(),
          i = n[r ? $r : jr] * e || 0;
        return r
          ? n.right - i > 0 && n.left + i < Je.innerWidth
          : n.bottom - i > 0 && n.top + i < Je.innerHeight;
      }),
      (ScrollTrigger.positionInViewport = function (t, e, r) {
        _isString(t) && (t = _getTarget(t));
        var n = t.getBoundingClientRect(),
          i = n[r ? $r : jr],
          s =
            null == e
              ? i / 2
              : e in sn
              ? sn[e] * i
              : ~e.indexOf('%')
              ? (parseFloat(e) * i) / 100
              : parseFloat(e) || 0;
        return r ? (n.left + s) / Je.innerWidth : (n.top + s) / Je.innerHeight;
      }),
      (ScrollTrigger.killAll = function (t) {
        if (
          (on.slice(0).forEach(function (t) {
            return 'ScrollSmoother' !== t.vars.id && t.kill();
          }),
          !0 !== t)
        ) {
          var e = un.killAll || [];
          (un = {}),
            e.forEach(function (t) {
              return t();
            });
        }
      }),
      ScrollTrigger
    );
  })();
(bn.version = '3.12.5'),
  (bn.saveStyles = function (t) {
    return t
      ? sr(t).forEach(function (t) {
          if (t && t.style) {
            var e = fn.indexOf(t);
            e >= 0 && fn.splice(e, 5),
              fn.push(
                t,
                t.style.cssText,
                t.getBBox && t.getAttribute('transform'),
                Ze.core.getCache(t),
                kr()
              );
          }
        })
      : fn;
  }),
  (bn.revert = function (t, e) {
    return _revertAll(!t, e);
  }),
  (bn.create = function (t, e) {
    return new bn(t, e);
  }),
  (bn.refresh = function (t) {
    return t ? _onResize() : (Ke || bn.register()) && _refreshAll(!0);
  }),
  (bn.update = function (t) {
    return ++He.cache && _updateAll(!0 === t ? 2 : 0);
  }),
  (bn.clearScrollMemory = _clearScrollMemory),
  (bn.maxScroll = function (t, e) {
    return _maxScroll(t, e ? Ve : Ge);
  }),
  (bn.getScrollFunc = function (t, e) {
    return _getScrollFunc(_getTarget(t), e ? Ve : Ge);
  }),
  (bn.getById = function (t) {
    return an[t];
  }),
  (bn.getAll = function () {
    return on.filter(function (t) {
      return 'ScrollSmoother' !== t.vars.id;
    });
  }),
  (bn.isScrolling = function () {
    return !!Br;
  }),
  (bn.snapDirectional = _snapDirectional),
  (bn.addEventListener = function (t, e) {
    var r = un[t] || (un[t] = []);
    ~r.indexOf(e) || r.push(e);
  }),
  (bn.removeEventListener = function (t, e) {
    var r = un[t],
      n = r && r.indexOf(e);
    n >= 0 && r.splice(n, 1);
  }),
  (bn.batch = function (t, e) {
    var r,
      n = [],
      i = {},
      s = e.interval || 0.016,
      o = e.batchMax || 1e9,
      proxyCallback = function (t, e) {
        var r = [],
          n = [],
          i = Ze.delayedCall(s, function () {
            e(r, n), (r = []), (n = []);
          }).pause();
        return function (t) {
          r.length || i.restart(!0),
            r.push(t.trigger),
            n.push(t),
            o <= r.length && i.progress(1);
        };
      };
    for (r in e)
      i[r] =
        'on' === r.substr(0, 2) && _isFunction(e[r]) && 'onRefreshInit' !== r
          ? proxyCallback(0, e[r])
          : e[r];
    return (
      _isFunction(o) &&
        ((o = o()),
        _addListener(bn, 'refresh', function () {
          return (o = e.batchMax());
        })),
      sr(t).forEach(function (t) {
        var e = {};
        for (r in i) e[r] = i[r];
        (e.trigger = t), n.push(bn.create(e));
      }),
      n
    );
  });
var xn,
  _clampScrollAndGetDurationMultiplier = function (t, e, r, n) {
    return (
      e > n ? t(n) : e < 0 && t(0),
      r > n ? (n - e) / (r - e) : r < 0 ? e / (e - r) : 1
    );
  },
  wn = function _allowNativePanning(t, e) {
    !0 === e
      ? t.style.removeProperty('touch-action')
      : (t.style.touchAction =
          !0 === e
            ? 'auto'
            : e
            ? 'pan-' + e + (Qe.isTouch ? ' pinch-zoom' : '')
            : 'none'),
      t === er && _allowNativePanning(rr, e);
  },
  Tn = { auto: 1, scroll: 1 },
  _nestedScroll = function (t) {
    var e,
      r = t.event,
      n = t.target,
      i = t.axis,
      s = (r.changedTouches ? r.changedTouches[0] : r).target,
      o = s._gsap || Ze.core.getCache(s),
      a = Lr();
    if (!o._isScrollT || a - o._isScrollT > 2e3) {
      for (
        ;
        s &&
        s !== rr &&
        ((s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth) ||
          (!Tn[(e = _getComputedStyle(s)).overflowY] && !Tn[e.overflowX]));

      )
        s = s.parentNode;
      (o._isScroll =
        s &&
        s !== n &&
        !_isViewport(s) &&
        (Tn[(e = _getComputedStyle(s)).overflowY] || Tn[e.overflowX])),
        (o._isScrollT = a);
    }
    (o._isScroll || 'x' === i) && (r.stopPropagation(), (r._gsapAllow = !0));
  },
  _inputObserver = function (t, e, r, n) {
    return Qe.create({
      target: t,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: e,
      onWheel: (n = n && _nestedScroll),
      onPress: n,
      onDrag: n,
      onScroll: n,
      onEnable: function () {
        return r && _addListener(tr, Qe.eventTypes[0], _captureInputs, !1, !0);
      },
      onDisable: function () {
        return _removeListener(tr, Qe.eventTypes[0], _captureInputs, !0);
      },
    });
  },
  kn = /(input|label|select|textarea)/i,
  _captureInputs = function (t) {
    var e = kn.test(t.target.tagName);
    (e || xn) && ((t._gsapAllow = !0), (xn = e));
  },
  _getScrollNormalizer = function (t) {
    _isObject(t) || (t = {}),
      (t.preventDefault = t.isNormalizer = t.allowClicks = !0),
      t.type || (t.type = 'wheel,touch'),
      (t.debounce = !!t.debounce),
      (t.id = t.id || 'normalizer');
    var e,
      r,
      n,
      i,
      s,
      o,
      a,
      u,
      l = t,
      c = l.normalizeScrollX,
      h = l.momentum,
      p = l.allowNestedScroll,
      d = l.onRelease,
      g = _getTarget(t.target) || er,
      m = Ze.core.globals().ScrollSmoother,
      _ = m && m.get(),
      v =
        Tr &&
        ((t.content && _getTarget(t.content)) ||
          (_ && !1 !== t.content && !_.smooth() && _.content())),
      y = _getScrollFunc(g, Ge),
      b = _getScrollFunc(g, Ve),
      x = 1,
      w =
        (Qe.isTouch && Je.visualViewport
          ? Je.visualViewport.scale * Je.visualViewport.width
          : Je.outerWidth) / Je.innerWidth,
      T = 0,
      k = _isFunction(h)
        ? function () {
            return h(e);
          }
        : function () {
            return h || 2.8;
          },
      M = _inputObserver(g, t.type, !0, p),
      resumeTouchMove = function () {
        return (i = !1);
      },
      S = _passThrough,
      P = _passThrough,
      updateClamps = function () {
        (r = _maxScroll(g, Ge)),
          (P = or(Tr ? 1 : 0, r)),
          c && (S = or(0, _maxScroll(g, Ve))),
          (n = hn);
      },
      removeContentOffset = function () {
        (v._gsap.y = _round(parseFloat(v._gsap.y) + y.offset) + 'px'),
          (v.style.transform =
            'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
            parseFloat(v._gsap.y) +
            ', 0, 1)'),
          (y.offset = y.cacheID = 0);
      },
      onResize = function () {
        updateClamps(),
          s.isActive() &&
            s.vars.scrollY > r &&
            (y() > r ? s.progress(1) && y(r) : s.resetTo('scrollY', r));
      };
    return (
      v && Ze.set(v, { y: '+=0' }),
      (t.ignoreCheck = function (t) {
        return (
          (Tr &&
            'touchmove' === t.type &&
            (function () {
              if (i) {
                requestAnimationFrame(resumeTouchMove);
                var t = _round(e.deltaY / 2),
                  r = P(y.v - t);
                if (v && r !== y.v + y.offset) {
                  y.offset = r - y.v;
                  var n = _round((parseFloat(v && v._gsap.y) || 0) - y.offset);
                  (v.style.transform =
                    'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
                    n +
                    ', 0, 1)'),
                    (v._gsap.y = n + 'px'),
                    (y.cacheID = He.cache),
                    _updateAll();
                }
                return !0;
              }
              y.offset && removeContentOffset(), (i = !0);
            })()) ||
          (x > 1.05 && 'touchstart' !== t.type) ||
          e.isGesturing ||
          (t.touches && t.touches.length > 1)
        );
      }),
      (t.onPress = function () {
        i = !1;
        var t = x;
        (x = _round(((Je.visualViewport && Je.visualViewport.scale) || 1) / w)),
          s.pause(),
          t !== x && wn(g, x > 1.01 || (!c && 'x')),
          (o = b()),
          (a = y()),
          updateClamps(),
          (n = hn);
      }),
      (t.onRelease = t.onGestureStart =
        function (t, e) {
          if ((y.offset && removeContentOffset(), e)) {
            He.cache++;
            var n,
              i,
              o = k();
            c &&
              ((i = (n = b()) + (0.05 * o * -t.velocityX) / 0.227),
              (o *= _clampScrollAndGetDurationMultiplier(
                b,
                n,
                i,
                _maxScroll(g, Ve)
              )),
              (s.vars.scrollX = S(i))),
              (i = (n = y()) + (0.05 * o * -t.velocityY) / 0.227),
              (o *= _clampScrollAndGetDurationMultiplier(
                y,
                n,
                i,
                _maxScroll(g, Ge)
              )),
              (s.vars.scrollY = P(i)),
              s.invalidate().duration(o).play(0.01),
              ((Tr && s.vars.scrollY >= r) || n >= r - 1) &&
                Ze.to({}, { onUpdate: onResize, duration: o });
          } else u.restart(!0);
          d && d(t);
        }),
      (t.onWheel = function () {
        s._ts && s.pause(), Lr() - T > 1e3 && ((n = 0), (T = Lr()));
      }),
      (t.onChange = function (t, e, r, i, s) {
        if (
          (hn !== n && updateClamps(),
          e && c && b(S(i[2] === e ? o + (t.startX - t.x) : b() + e - i[1])),
          r)
        ) {
          y.offset && removeContentOffset();
          var u = s[2] === r,
            l = u ? a + t.startY - t.y : y() + r - s[1],
            h = P(l);
          u && l !== h && (a += h - l), y(h);
        }
        (r || e) && _updateAll();
      }),
      (t.onEnable = function () {
        wn(g, !c && 'x'),
          bn.addEventListener('refresh', onResize),
          _addListener(Je, 'resize', onResize),
          y.smooth &&
            ((y.target.style.scrollBehavior = 'auto'),
            (y.smooth = b.smooth = !1)),
          M.enable();
      }),
      (t.onDisable = function () {
        wn(g, !0),
          _removeListener(Je, 'resize', onResize),
          bn.removeEventListener('refresh', onResize),
          M.kill();
      }),
      (t.lockAxis = !1 !== t.lockAxis),
      ((e = new Qe(t)).iOS = Tr),
      Tr && !y() && y(1),
      Tr && Ze.ticker.add(_passThrough),
      (u = e._dc),
      (s = Ze.to(e, {
        ease: 'power4',
        paused: !0,
        inherit: !1,
        scrollX: c ? '+=0.1' : '+=0',
        scrollY: '+=0.1',
        modifiers: {
          scrollY: _interruptionTracker(y, y(), function () {
            return s.pause();
          }),
        },
        onUpdate: _updateAll,
        onComplete: u.vars.onComplete,
      })),
      e
    );
  };
(bn.sort = function (t) {
  return on.sort(
    t ||
      function (t, e) {
        return (
          -1e6 * (t.vars.refreshPriority || 0) +
          t.start -
          (e.start + -1e6 * (e.vars.refreshPriority || 0))
        );
      }
  );
}),
  (bn.observe = function (t) {
    return new Qe(t);
  }),
  (bn.normalizeScroll = function (t) {
    if (void 0 === t) return yr;
    if (!0 === t && yr) return yr.enable();
    if (!1 === t) return yr && yr.kill(), void (yr = t);
    var e = t instanceof Qe ? t : _getScrollNormalizer(t);
    return (
      yr && yr.target === e.target && yr.kill(),
      _isViewport(e.target) && (yr = e),
      e
    );
  }),
  (bn.core = {
    _getVelocityProp: _getVelocityProp,
    _inputObserver: _inputObserver,
    _scrollers: He,
    _proxies: Ue,
    bridge: {
      ss: function () {
        Br || _dispatch('scrollStart'), (Br = Lr());
      },
      ref: function () {
        return lr;
      },
    },
  }),
  _getGSAP() && Ze.registerPlugin(bn),
  be.registerPlugin(bn),
  be.config({ nullTargetWarn: !1 });
const setProps = ({
  animationItems: t,
  triggerTarget: e,
  props: r,
  settings: n,
  isText: i = !0,
}) => {
  const { duration: s, markers: o, boxMarkers: a } = n;
  be.fromTo(
    t,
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
      duration: s,
      ...r.toProps,
      stagger: { ...r.staggerProps },
      scrollTrigger: { trigger: e, ...r.triggerProps, markers: i ? o : a },
    }
  );
};
document.querySelectorAll('.box-animation').forEach(t => {
  t.outerHTML = `<div class="animation-target">${t.outerHTML}</div>`;
});
const Mn = document.querySelectorAll('.thumbnail-animation');
(t => {
  t.forEach(t => {
    const e = t.classList.value
        .replace('thumbnail-animation', 'cover')
        .split(' '),
      r = document.createElement('div');
    r.classList.add(...e), t.append(r);
  });
})(Mn),
  Mn.forEach(t => {
    t.outerHTML = `<div class="thumbnail-target">${t.outerHTML}</div>`;
  });
const setThumbnailAnimation = t => {
    document.querySelectorAll('.thumbnail-target').forEach(e => {
      e.style.opacity = 1;
      const r = e.querySelector('.thumbnail-animation'),
        n = e.querySelector('.cover'),
        i = e.querySelector('.thumbnail-animation img'),
        s = getProps(r, t),
        o = ((t, e) => {
          const { textDelayTime: r, rootMargin: n, initialTransparency: i } = e,
            s = {
              fromProps: { autoAlpha: i },
              staggerProps: { each: r },
              triggerProps: { start: n },
            };
          return Array.from(t.classList).reduce((t, r) => {
            const n = collectThumbnailProps(r, e);
            return (
              Object.keys(n).forEach(e => {
                t[e] = { ...t[e], ...n[e] };
              }),
              t
            );
          }, s);
        })(n, t),
        a = {
          animationItems: i,
          triggerTarget: e,
          props: s,
          settings: t,
          isText: !1,
        };
      setProps({
        animationItems: n,
        triggerTarget: e,
        props: o,
        settings: t,
        isText: !1,
      }),
        setProps(a);
    });
  },
  Sn = {
    backConfig: 4,
    duration: 0.6,
    elasticConfig: [1, 0.2],
    initialTransparency: 0,
    rootMargin: 'top 80%',
    scaleDownFrom: 5,
    scrub: !0,
    slowMoConfig: [0.7, 0.7],
    textAmountTime: 2,
    textDelayTime: 0.03,
    markers: !1,
    moveDistance: 100,
    coverColor: '#0072bc',
    boxMarkers: !1,
    thumbnailDelayTime: 0.2,
    thumbnailDuration: 0.3,
  };
var Pn,
  En = { exports: {} };
/*!
 * pace.js v1.2.4
 * https://github.com/CodeByZach/pace/
 * Licensed MIT © HubSpot, Inc.
 */ var On,
  Cn =
    (Pn ||
      ((Pn = 1),
      (On = En),
      function () {
        var t,
          e,
          r,
          n,
          i,
          s,
          o,
          a,
          u,
          l,
          c,
          h,
          p,
          d,
          g,
          m,
          _,
          v,
          y,
          b,
          x,
          w,
          T,
          k,
          M,
          S,
          P,
          E,
          O,
          C,
          A,
          D,
          R,
          z,
          F,
          L,
          I,
          B,
          q,
          N,
          Y,
          X,
          H,
          U,
          $,
          j,
          W,
          V,
          G,
          Q = [].slice,
          Z = {}.hasOwnProperty,
          __extends = function (t, e) {
            for (var r in e) Z.call(e, r) && (t[r] = e[r]);
            function ctor() {
              this.constructor = t;
            }
            return (
              (ctor.prototype = e.prototype),
              (t.prototype = new ctor()),
              (t.__super__ = e.prototype),
              t
            );
          },
          K =
            [].indexOf ||
            function (t) {
              for (var e = 0, r = this.length; e < r; e++)
                if (e in this && this[e] === t) return e;
              return -1;
            },
          __bind = function (t, e) {
            return function () {
              return t.apply(e, arguments);
            };
          };
        for (
          w = {
            className: '',
            catchupTime: 100,
            initialRate: 0.03,
            minTime: 250,
            ghostTime: 100,
            maxProgressPerFrame: 20,
            easeFactor: 1.25,
            startOnPageLoad: !0,
            restartOnPushState: !0,
            restartOnRequestAfter: 500,
            target: 'body',
            elements: { checkInterval: 100, selectors: ['body'] },
            eventLag: { minSamples: 10, sampleCount: 3, lagThreshold: 3 },
            ajax: {
              trackMethods: ['GET'],
              trackWebSockets: !0,
              ignoreURLs: [],
            },
          },
            C = function () {
              var t;
              return null !=
                (t =
                  'undefined' != typeof performance &&
                  null !== performance &&
                  'function' == typeof performance.now
                    ? performance.now()
                    : void 0)
                ? t
                : +new Date();
            },
            D =
              window.requestAnimationFrame ||
              window.mozRequestAnimationFrame ||
              window.webkitRequestAnimationFrame ||
              window.msRequestAnimationFrame,
            x = window.cancelAnimationFrame || window.mozCancelAnimationFrame,
            m = function (t, e, r) {
              return 'function' == typeof t.addEventListener
                ? t.addEventListener(e, r, !1)
                : (function () {
                    if (
                      'function' != typeof t['on' + e] ||
                      'object' != typeof t['on' + e].eventListeners
                    ) {
                      var n = new a();
                      'function' == typeof t['on' + e] && n.on(e, t['on' + e]),
                        (t['on' + e] = function (t) {
                          return n.trigger(e, t);
                        }),
                        (t['on' + e].eventListeners = n);
                    } else n = t['on' + e].eventListeners;
                    n.on(e, r);
                  })();
            },
            null == D &&
              ((D = function (t) {
                return setTimeout(t, 50);
              }),
              (x = function (t) {
                return clearTimeout(t);
              })),
            z = function (t) {
              var e, r;
              return (
                (e = C()),
                (r = function () {
                  var n;
                  return (n = C() - e) >= 33
                    ? ((e = C()),
                      t(n, function () {
                        return D(r);
                      }))
                    : setTimeout(r, 33 - n);
                })()
              );
            },
            R = function () {
              var t, e, r;
              return (
                (r = arguments[0]),
                (e = arguments[1]),
                (t = 3 <= arguments.length ? Q.call(arguments, 2) : []),
                'function' == typeof r[e] ? r[e].apply(r, t) : r[e]
              );
            },
            T = function () {
              var t, e, r, n, i, s, o;
              for (
                e = arguments[0],
                  s = 0,
                  o = (n = 2 <= arguments.length ? Q.call(arguments, 1) : [])
                    .length;
                s < o;
                s++
              )
                if ((r = n[s]))
                  for (t in r)
                    Z.call(r, t) &&
                      ((i = r[t]),
                      null != e[t] &&
                      'object' == typeof e[t] &&
                      null != i &&
                      'object' == typeof i
                        ? T(e[t], i)
                        : (e[t] = i));
              return e;
            },
            v = function (t) {
              var e, r, n, i, s;
              for (r = e = 0, i = 0, s = t.length; i < s; i++)
                (n = t[i]), (r += Math.abs(n)), e++;
              return r / e;
            },
            M = function (t, e) {
              var r, n;
              if (
                (null == t && (t = 'options'),
                null == e && (e = !0),
                (n = document.querySelector('[data-pace-' + t + ']')))
              ) {
                if (((r = n.getAttribute('data-pace-' + t)), !e)) return r;
                try {
                  return JSON.parse(r);
                } catch (i) {
                  return void ('undefined' != typeof console && console);
                }
              }
            },
            o = (function () {
              function Evented() {}
              return (
                (Evented.prototype.on = function (t, e, r, n) {
                  var i;
                  return (
                    null == n && (n = !1),
                    null == this.bindings && (this.bindings = {}),
                    null == (i = this.bindings)[t] && (i[t] = []),
                    this.bindings[t].push({ handler: e, ctx: r, once: n })
                  );
                }),
                (Evented.prototype.once = function (t, e, r) {
                  return this.on(t, e, r, !0);
                }),
                (Evented.prototype.off = function (t, e) {
                  var r, n, i;
                  if (null != (null != (n = this.bindings) ? n[t] : void 0)) {
                    if (null == e) return delete this.bindings[t];
                    for (r = 0, i = []; r < this.bindings[t].length; )
                      this.bindings[t][r].handler === e
                        ? i.push(this.bindings[t].splice(r, 1))
                        : i.push(r++);
                    return i;
                  }
                }),
                (Evented.prototype.trigger = function () {
                  var t, e, r, n, i, s, o, a, u;
                  if (
                    ((r = arguments[0]),
                    (t = 2 <= arguments.length ? Q.call(arguments, 1) : []),
                    null != (o = this.bindings) ? o[r] : void 0)
                  ) {
                    for (i = 0, u = []; i < this.bindings[r].length; )
                      (n = (a = this.bindings[r][i]).handler),
                        (e = a.ctx),
                        (s = a.once),
                        n.apply(null != e ? e : this, t),
                        s ? u.push(this.bindings[r].splice(i, 1)) : u.push(i++);
                    return u;
                  }
                }),
                Evented
              );
            })(),
            l = window.Pace || {},
            window.Pace = l,
            T(l, o.prototype),
            A = l.options = T({}, w, window.paceOptions, M()),
            U = 0,
            j = (V = ['ajax', 'document', 'eventLag', 'elements']).length;
          U < j;
          U++
        )
          !0 === A[(B = V[U])] && (A[B] = w[B]);
        (u = (function (t) {
          function NoTargetError() {
            return NoTargetError.__super__.constructor.apply(this, arguments);
          }
          return __extends(NoTargetError, t), NoTargetError;
        })(Error)),
          (e = (function () {
            function Bar() {
              this.progress = 0;
            }
            return (
              (Bar.prototype.getElement = function () {
                var t;
                if (null == this.el) {
                  if (!(t = document.querySelector(A.target))) throw new u();
                  (this.el = document.createElement('div')),
                    (this.el.className = 'pace pace-active'),
                    (document.body.className = document.body.className.replace(
                      /(pace-done )|/,
                      'pace-running '
                    ));
                  var e = '' !== A.className ? ' ' + A.className : '';
                  (this.el.innerHTML =
                    '<div class="pace-progress' +
                    e +
                    '">\n  <div class="pace-progress-inner"></div>\n</div>\n<div class="pace-activity"></div>'),
                    null != t.firstChild
                      ? t.insertBefore(this.el, t.firstChild)
                      : t.appendChild(this.el);
                }
                return this.el;
              }),
              (Bar.prototype.finish = function () {
                var t;
                return (
                  ((t = this.getElement()).className = t.className.replace(
                    'pace-active',
                    'pace-inactive'
                  )),
                  (document.body.className = document.body.className.replace(
                    'pace-running ',
                    'pace-done '
                  ))
                );
              }),
              (Bar.prototype.update = function (t) {
                return (
                  (this.progress = t), l.trigger('progress', t), this.render()
                );
              }),
              (Bar.prototype.destroy = function () {
                try {
                  this.getElement().parentNode.removeChild(this.getElement());
                } catch (t) {
                  u = t;
                }
                return (this.el = void 0);
              }),
              (Bar.prototype.render = function () {
                var t, e, r, n, i, s, o;
                if (null == document.querySelector(A.target)) return !1;
                for (
                  t = this.getElement(),
                    n = 'translate3d(' + this.progress + '%, 0, 0)',
                    i = 0,
                    s = (o = ['webkitTransform', 'msTransform', 'transform'])
                      .length;
                  i < s;
                  i++
                )
                  (e = o[i]), (t.children[0].style[e] = n);
                return (
                  (!this.lastRenderedProgress ||
                    this.lastRenderedProgress | (0 !== this.progress)) &&
                    (t.children[0].setAttribute(
                      'data-progress-text',
                      (0 | this.progress) + '%'
                    ),
                    this.progress >= 100
                      ? (r = '99')
                      : ((r = this.progress < 10 ? '0' : ''),
                        (r += 0 | this.progress)),
                    t.children[0].setAttribute('data-progress', '' + r)),
                  l.trigger('change', this.progress),
                  (this.lastRenderedProgress = this.progress)
                );
              }),
              (Bar.prototype.done = function () {
                return this.progress >= 100;
              }),
              Bar
            );
          })()),
          (a = (function () {
            function Events() {
              this.bindings = {};
            }
            return (
              (Events.prototype.trigger = function (t, e) {
                var r, n, i, s, o;
                if (null != this.bindings[t]) {
                  for (
                    o = [], n = 0, i = (s = this.bindings[t]).length;
                    n < i;
                    n++
                  )
                    (r = s[n]), o.push(r.call(this, e));
                  return o;
                }
              }),
              (Events.prototype.on = function (t, e) {
                var r;
                return (
                  null == (r = this.bindings)[t] && (r[t] = []),
                  this.bindings[t].push(e)
                );
              }),
              Events
            );
          })()),
          (H = window.XMLHttpRequest),
          (X = window.XDomainRequest),
          (Y = window.WebSocket),
          (k = function (t, e) {
            var r, n;
            for (r in ((n = []), e.prototype))
              try {
                null == t[r] && 'function' != typeof e[r]
                  ? 'function' == typeof Object.defineProperty
                    ? n.push(
                        Object.defineProperty(t, r, {
                          get: (function (t) {
                            return function () {
                              return e.prototype[t];
                            };
                          })(r),
                          configurable: !0,
                          enumerable: !0,
                        })
                      )
                    : n.push((t[r] = e.prototype[r]))
                  : n.push(void 0);
              } catch (i) {}
            return n;
          }),
          (E = []),
          (l.ignore = function () {
            var t, e, r;
            return (
              (e = arguments[0]),
              (t = 2 <= arguments.length ? Q.call(arguments, 1) : []),
              E.unshift('ignore'),
              (r = e.apply(null, t)),
              E.shift(),
              r
            );
          }),
          (l.track = function () {
            var t, e, r;
            return (
              (e = arguments[0]),
              (t = 2 <= arguments.length ? Q.call(arguments, 1) : []),
              E.unshift('track'),
              (r = e.apply(null, t)),
              E.shift(),
              r
            );
          }),
          (I = function (t) {
            var e;
            if ((null == t && (t = 'GET'), 'track' === E[0])) return 'force';
            if (!E.length && A.ajax) {
              if ('socket' === t && A.ajax.trackWebSockets) return !0;
              if (((e = t.toUpperCase()), K.call(A.ajax.trackMethods, e) >= 0))
                return !0;
            }
            return !1;
          }),
          (c = (function (t) {
            function RequestIntercept() {
              var t,
                e = this;
              RequestIntercept.__super__.constructor.apply(this, arguments),
                (t = function (t) {
                  var r;
                  return (
                    (r = t.open),
                    (t.open = function (n, i, s) {
                      return (
                        I(n) &&
                          e.trigger('request', { type: n, url: i, request: t }),
                        r.apply(t, arguments)
                      );
                    })
                  );
                }),
                (window.XMLHttpRequest = function (e) {
                  var r;
                  return (r = new H(e)), t(r), r;
                });
              try {
                k(window.XMLHttpRequest, H);
              } catch (r) {}
              if (null != X) {
                window.XDomainRequest = function () {
                  var e;
                  return (e = new X()), t(e), e;
                };
                try {
                  k(window.XDomainRequest, X);
                } catch (r) {}
              }
              if (null != Y && A.ajax.trackWebSockets) {
                window.WebSocket = function (t, r) {
                  var n;
                  return (
                    (n = null != r ? new Y(t, r) : new Y(t)),
                    I('socket') &&
                      e.trigger('request', {
                        type: 'socket',
                        url: t,
                        protocols: r,
                        request: n,
                      }),
                    n
                  );
                };
                try {
                  k(window.WebSocket, Y);
                } catch (r) {}
              }
            }
            return __extends(RequestIntercept, t), RequestIntercept;
          })(a)),
          ($ = null),
          (L = function (t) {
            var e, r, n, i;
            for (r = 0, n = (i = A.ajax.ignoreURLs).length; r < n; r++)
              if ('string' == typeof (e = i[r])) {
                if (-1 !== t.indexOf(e)) return !0;
              } else if (e.test(t)) return !0;
            return !1;
          }),
          (S = function () {
            return null == $ && ($ = new c()), $;
          })().on('request', function (e) {
            var r, n, i, s, o;
            if (((s = e.type), (i = e.request), (o = e.url), !L(o)))
              return l.running ||
                (!1 === A.restartOnRequestAfter && 'force' !== I(s))
                ? void 0
                : ((n = arguments),
                  'boolean' == typeof (r = A.restartOnRequestAfter || 0) &&
                    (r = 0),
                  setTimeout(function () {
                    var e, r, o, a, u;
                    if (
                      'socket' === s
                        ? i.readyState < 1
                        : 0 < (o = i.readyState) && o < 4
                    ) {
                      for (
                        l.restart(), u = [], e = 0, r = (a = l.sources).length;
                        e < r;
                        e++
                      ) {
                        if ((B = a[e]) instanceof t) {
                          B.watch.apply(B, n);
                          break;
                        }
                        u.push(void 0);
                      }
                      return u;
                    }
                  }, r));
          }),
          (t = (function () {
            function AjaxMonitor() {
              this.complete = __bind(this.complete, this);
              var t = this;
              (this.elements = []),
                S().on('request', function () {
                  return t.watch.apply(t, arguments);
                });
            }
            return (
              (AjaxMonitor.prototype.watch = function (t) {
                var e, r, n, i;
                if (((n = t.type), (e = t.request), (i = t.url), !L(i)))
                  return (
                    (r =
                      'socket' === n
                        ? new d(e, this.complete)
                        : new g(e, this.complete)),
                    this.elements.push(r)
                  );
              }),
              (AjaxMonitor.prototype.complete = function (t) {
                return (this.elements = this.elements.filter(function (e) {
                  return e !== t;
                }));
              }),
              AjaxMonitor
            );
          })()),
          (g = function (t, e) {
            var r,
              n,
              i,
              s,
              o = this;
            if (((this.progress = 0), null != window.ProgressEvent))
              for (
                m(t, 'progress', function (t) {
                  return t.lengthComputable
                    ? (o.progress = (100 * t.loaded) / t.total)
                    : (o.progress = o.progress + (100 - o.progress) / 2);
                }),
                  r = 0,
                  n = (s = ['load', 'abort', 'timeout', 'error']).length;
                r < n;
                r++
              )
                m(t, s[r], function () {
                  return e(o), (o.progress = 100);
                });
            else
              (i = t.onreadystatechange),
                (t.onreadystatechange = function () {
                  var r;
                  return (
                    0 === (r = t.readyState) || 4 === r
                      ? (e(o), (o.progress = 100))
                      : 3 === t.readyState && (o.progress = 50),
                    'function' == typeof i ? i.apply(null, arguments) : void 0
                  );
                });
          }),
          (d = function (t, e) {
            var r,
              n,
              i,
              s = this;
            for (
              this.progress = 0, r = 0, n = (i = ['error', 'open']).length;
              r < n;
              r++
            )
              m(t, i[r], function () {
                return e(s), (s.progress = 100);
              });
          }),
          (n = (function () {
            function ElementMonitor(t) {
              var e, r, n, s;
              for (
                null == t && (t = {}),
                  this.complete = __bind(this.complete, this),
                  this.elements = [],
                  null == t.selectors && (t.selectors = []),
                  r = 0,
                  n = (s = t.selectors).length;
                r < n;
                r++
              )
                (e = s[r]), this.elements.push(new i(e, this.complete));
            }
            return (
              (ElementMonitor.prototype.complete = function (t) {
                return (this.elements = this.elements.filter(function (e) {
                  return e !== t;
                }));
              }),
              ElementMonitor
            );
          })()),
          (i = (function () {
            function ElementTracker(t, e) {
              (this.selector = t),
                (this.completeCallback = e),
                (this.progress = 0),
                this.check();
            }
            return (
              (ElementTracker.prototype.check = function () {
                var t = this;
                return document.querySelector(this.selector)
                  ? this.done()
                  : setTimeout(function () {
                      return t.check();
                    }, A.elements.checkInterval);
              }),
              (ElementTracker.prototype.done = function () {
                return (
                  this.completeCallback(this),
                  (this.completeCallback = null),
                  (this.progress = 100)
                );
              }),
              ElementTracker
            );
          })()),
          (r = (function () {
            function DocumentMonitor() {
              var t,
                e,
                r = this;
              (this.progress =
                null != (e = this.states[document.readyState]) ? e : 100),
                (t = document.onreadystatechange),
                (document.onreadystatechange = function () {
                  return (
                    null != r.states[document.readyState] &&
                      (r.progress = r.states[document.readyState]),
                    'function' == typeof t ? t.apply(null, arguments) : void 0
                  );
                });
            }
            return (
              (DocumentMonitor.prototype.states = {
                loading: 0,
                interactive: 50,
                complete: 100,
              }),
              DocumentMonitor
            );
          })()),
          (s = function () {
            var t,
              e,
              r,
              n,
              i,
              s = this;
            (this.progress = 0),
              (t = 0),
              (i = []),
              (n = 0),
              (r = C()),
              (e = setInterval(function () {
                var o;
                return (
                  (o = C() - r - 50),
                  (r = C()),
                  i.push(o),
                  i.length > A.eventLag.sampleCount && i.shift(),
                  (t = v(i)),
                  ++n >= A.eventLag.minSamples && t < A.eventLag.lagThreshold
                    ? ((s.progress = 100), clearInterval(e))
                    : (s.progress = (3 / (t + 3)) * 100)
                );
              }, 50));
          }),
          (p = (function () {
            function Scaler(t) {
              (this.source = t),
                (this.last = this.sinceLastUpdate = 0),
                (this.rate = A.initialRate),
                (this.catchup = 0),
                (this.progress = this.lastProgress = 0),
                null != this.source &&
                  (this.progress = R(this.source, 'progress'));
            }
            return (
              (Scaler.prototype.tick = function (t, e) {
                var r;
                return (
                  null == e && (e = R(this.source, 'progress')),
                  e >= 100 && (this.done = !0),
                  e === this.last
                    ? (this.sinceLastUpdate += t)
                    : (this.sinceLastUpdate &&
                        (this.rate = (e - this.last) / this.sinceLastUpdate),
                      (this.catchup = (e - this.progress) / A.catchupTime),
                      (this.sinceLastUpdate = 0),
                      (this.last = e)),
                  e > this.progress && (this.progress += this.catchup * t),
                  (r = 1 - Math.pow(this.progress / 100, A.easeFactor)),
                  (this.progress += r * this.rate * t),
                  (this.progress = Math.min(
                    this.lastProgress + A.maxProgressPerFrame,
                    this.progress
                  )),
                  (this.progress = Math.max(0, this.progress)),
                  (this.progress = Math.min(100, this.progress)),
                  (this.lastProgress = this.progress),
                  this.progress
                );
              }),
              Scaler
            );
          })()),
          (q = null),
          (F = null),
          (y = null),
          (N = null),
          (_ = null),
          (b = null),
          (l.running = !1),
          (P = function () {
            if (A.restartOnPushState) return l.restart();
          }),
          null != window.history.pushState &&
            ((W = window.history.pushState),
            (window.history.pushState = function () {
              return P(), W.apply(window.history, arguments);
            })),
          null != window.history.replaceState &&
            ((G = window.history.replaceState),
            (window.history.replaceState = function () {
              return P(), G.apply(window.history, arguments);
            })),
          (h = { ajax: t, elements: n, document: r, eventLag: s }),
          (O = function () {
            var t, r, n, i, s, o, a, u;
            for (
              l.sources = q = [],
                r = 0,
                i = (o = ['ajax', 'elements', 'document', 'eventLag']).length;
              r < i;
              r++
            )
              !1 !== A[(t = o[r])] && q.push(new h[t](A[t]));
            for (
              n = 0, s = (u = null != (a = A.extraSources) ? a : []).length;
              n < s;
              n++
            )
              (B = u[n]), q.push(new B(A));
            return (l.bar = y = new e()), (F = []), (N = new p());
          })(),
          (l.stop = function () {
            return (
              l.trigger('stop'),
              (l.running = !1),
              y.destroy(),
              (b = !0),
              null != _ && ('function' == typeof x && x(_), (_ = null)),
              O()
            );
          }),
          (l.restart = function () {
            return l.trigger('restart'), l.stop(), l.start();
          }),
          (l.go = function () {
            var t;
            return (
              (l.running = !0),
              y.render(),
              (t = C()),
              (b = !1),
              (_ = z(function (e, r) {
                var n, i, s, o, a, u, c, h, d, g, m, _, v, x, w;
                for (
                  y.progress, i = g = 0, s = !0, u = m = 0, v = q.length;
                  m < v;
                  u = ++m
                )
                  for (
                    B = q[u],
                      d = null != F[u] ? F[u] : (F[u] = []),
                      c = _ = 0,
                      x = (a = null != (w = B.elements) ? w : [B]).length;
                    _ < x;
                    c = ++_
                  )
                    (o = a[c]),
                      (s &= (h = null != d[c] ? d[c] : (d[c] = new p(o))).done),
                      h.done || (i++, (g += h.tick(e)));
                return (
                  (n = g / i),
                  y.update(N.tick(e, n)),
                  y.done() || s || b
                    ? (y.update(100),
                      l.trigger('done'),
                      setTimeout(function () {
                        return y.finish(), (l.running = !1), l.trigger('hide');
                      }, Math.max(
                        A.ghostTime,
                        Math.max(A.minTime - (C() - t), 0)
                      )))
                    : r()
                );
              }))
            );
          }),
          (l.start = function (t) {
            T(A, t), (l.running = !0);
            try {
              y.render();
            } catch (e) {
              u = e;
            }
            return document.querySelector('.pace')
              ? (l.trigger('start'), l.go())
              : setTimeout(l.start, 50);
          }),
          (On.exports = l);
      }.call(En.exports)),
    En.exports);
/*!
 * animation.utils 3.8.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */ class AnimationUtils {
  constructor(t) {
    (this.userSettings = (t => {
      const e =
        'undefined' != typeof uniqueSettings ? { ...t, ...uniqueSettings } : t;
      return { ...Sn, ...e };
    })(t)),
      this._init();
  }
  _init() {
    (() => {
      const t = document.querySelector('head'),
        e = document.createElement('style');
      (e.innerHTML =
        "\n.box-animation,.char,.pace-running .container,.text-animation,.thumbnail-animation img,.thumbnail-target{opacity:0}.cover,.pace{top:0;left:0}.pace-done .container{transition:opacity 1s;opacity:1}.char{display:inline-block}.thumbnail-animation{position:relative;overflow:hidden;opacity:1;width:fit-content}.cover{position:absolute;background-color:#0072bc;width:100%;height:100%}.pace{-webkit-pointer-events:none;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;-ms-box-sizing:border-box;-o-box-sizing:border-box;box-sizing:border-box;-webkit-border-radius:10px;-moz-border-radius:10px;border-radius:10px;-webkit-background-clip:padding-box;-moz-background-clip:padding;background-clip:padding-box;z-index:2000;position:fixed;margin:auto;right:0;bottom:0;width:200px;height:50px}.pace .pace-progress{transform:none!important;text-align:center;font-weight:100;font-size:3em;font-family:'Helvetica Neue','Yu Gothic',Meiryo,sans-serif;color:#fff}.pace .pace-progress:after{content:attr(data-progress-text);display:block}.pace-progress-inner{background-color:#0072bc;width:10px;height:10px;margin:0 auto;transform-origin:center 500%;translate:0 -500%;animation:1.5s linear infinite loading}.pace.pace-inactive{display:none}@keyframes loading{0%{scale:0;background-color:#0072bc;border-radius:0}50%{scale:5;translate:0 -100px;background-color:#fff;rotate:180deg;border-radius:100%}100%{scale:0;background-color:#0072bc;rotate:360deg;border-radius:0}}.thumbnail-animation img{vertical-align:top}\n"),
        t.append(e);
    })(),
      Cn.start(),
      this._observe();
  }
  _applyAnimations() {
    var e;
    (async e => {
      await new t('.text-animation'),
        document.querySelectorAll('.text-animation').forEach(t => {
          t.style.opacity = 1;
          const r = t.querySelectorAll('.char'),
            n = getProps(t, e);
          setProps({
            animationItems: r,
            triggerTarget: t,
            props: n,
            settings: e,
          });
        });
    })(this.userSettings),
      (e = this.userSettings),
      document.querySelectorAll('.animation-target').forEach(t => {
        t.querySelectorAll('.box-animation').forEach(r => {
          const n = getProps(r, e);
          setProps({
            animationItems: r,
            triggerTarget: t,
            props: n,
            settings: e,
            isText: !0,
          });
        });
      }),
      setThumbnailAnimation(this.userSettings);
  }
  _delay(t) {
    return new Promise(e => setTimeout(e, t));
  }
  async _done(t) {
    await this._delay(t), this._applyAnimations();
  }
  _observe() {
    const t = document.body;
    new MutationObserver(t => {
      'pace-done' === t[0].target.classList[0] && this._done(100);
    }).observe(t, { attributes: !0 });
  }
}
export { AnimationUtils as A };
